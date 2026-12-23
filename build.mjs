import {readFile,writeFile,mkdir} from 'node:fs/promises';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
export async function buildSite(esbuild, options={}){
const root=path.dirname(fileURLToPath(import.meta.url));
await mkdir(path.join(root,'dist'),{recursive:true});
// Concatenate the original gzip streams without re-sampling or transcoding.
const editions=[];
for(const mobile of [false,true]){
 const parts=[],files=[];
 for(const [key,stem] of Object.entries({portrait:'portrait-profile-v5',dog:'dog-particles',corgi:'corgi-charm-particles',butterfly:'butterfly-charm-particles',male:'umbrella-v5',embraceHer:'embrace-her-v5',embraceHim:'embrace-him-v5'})){
  const compact=mobile&&!['portrait','male','embraceHer','embraceHim'].includes(key);
  const url='./assets/'+stem+(compact?'-compact':'')+(mobile?'.mobile':'')+'.qp';
  const part=await readFile(path.join(root,url));
  let checksum=0;
  for(const byte of part)checksum=(Math.imul(checksum,31)+byte)>>>0;
  files.push({key,url,size:part.length,checksum});parts.push(part);
 }
 const pack=Buffer.concat(parts);
 const hash=createHash('sha256').update(pack).digest('hex').slice(0,12);
 const url='./dist/story-'+hash+'.bin';
 await writeFile(path.join(root,url),pack);
 editions.push({url,mobile,files});
 console.log(url,pack.length);
}
// Pack all 11 handwritten card thumbnails (57 KB) and full WebP letters (899 KB)
// into two single-connection streaming bundles for instant mobile loading on GitHub Pages.
const cardPacks={};
for(const [kind,prefix] of [['thumbs','thumb-'],['full','card-']]){
 const parts=[],sizes=[];
 for(let i=1;i<=11;i++){
  const f=await readFile(path.join(root,'assets/cards',`${prefix}${String(i).padStart(2,'0')}.webp`));
  parts.push(f);sizes.push(f.length);
 }
 const pack=Buffer.concat(parts);
 const hash=createHash('sha256').update(pack).digest('hex').slice(0,12);
 const url=`./dist/cards-${kind}-${hash}.bin`;
 await writeFile(path.join(root,url),pack);
 cardPacks[kind]={url,total:pack.length,sizes};
 console.log(url,pack.length);
}
const result=await esbuild.build({
 loader:{'.qp':'binary'},define:{STORY_PACKS:JSON.stringify(editions),CARD_PACKS:JSON.stringify(cardPacks)},
 entryPoints:[path.join(root,'bootstrap.js')],outdir:path.join(root,'dist'),bundle:true,
 splitting:true,format:'esm',target:['es2020'],minify:true,metafile:true,
 entryNames:'[name]-[hash]',chunkNames:'[name]-[hash]',legalComments:'linked',
 alias:{'three':path.join(root,'vendor/build/three.module.js'),'three/addons':path.join(root,'vendor/examples/jsm')},
 nodePaths:options.nodePaths||[],
});
const entry=Object.entries(result.metafile.outputs).find(([,v])=>v.entryPoint&&path.basename(v.entryPoint)==='bootstrap.js')[0];
const bundles=Object.keys(result.metafile.outputs).filter(file=>file.endsWith('.js'));
const urlFor=file=>`./${path.relative(root,path.resolve(file)).replaceAll('\\','/')}`;
let html=await readFile(path.join(root,'index.html'),'utf8');
html=html.replace(/<script type="importmap">[\s\S]*?<\/script>\s*/,'');
html=html.replace(/<script type="module" src="\.\/(?:music|app)\.js[^>]*><\/script>/g,'');
html=html.replace(/<!-- app-entry:start -->[\s\S]*?<!-- app-entry:end -->/,'');
html=html.replace('</body>',`<!-- app-entry:start --><script type="module" src="${urlFor(entry)}"></script><!-- app-entry:end --></body>`);
const preloads=[
 ...editions.map(({url,mobile})=>`<link rel="preload" as="fetch" crossorigin href="${url}" media="${mobile?'(max-width:600px)':'(min-width:601px)'}">`),
 ...bundles.map(file=>`<link rel="modulepreload" href="${urlFor(file)}">`),
];
html=html.replace(/<!-- startup:start -->[\s\S]*?<!-- startup:end -->\s*/,'');
const loading=await readFile(path.join(root,'loading.css'),'utf8');
html=html.replace('</head>',`<!-- startup:start -->\n${preloads.join('\n')}\n<style>${loading}</style>\n<!-- startup:end -->\n</head>`);
html=html.replace(/style\.css\?v=[^"']+/,'style.css?v=winter-light-10');
html=html.replace('preload="auto"','preload="none"').replace('src="./assets/mistletoe.mp3"','src="./assets/mistletoe-lite.mp3"');
html=html.replace('<button id="interact" type="button">','<button id="interact" type="button" disabled>');
await writeFile(path.join(root,'index.html'),html);
if(options.metafilePath)await writeFile(options.metafilePath,JSON.stringify(result.metafile,null,2));
for(const [name,info] of Object.entries(result.metafile.outputs))console.log(name,info.bytes);

return result.metafile;
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){await buildSite(await import('esbuild'));}
