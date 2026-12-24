import {readFile,writeFile,mkdir} from 'node:fs/promises';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
export async function buildSite(esbuild, options={}){
const root=path.dirname(fileURLToPath(import.meta.url));
await mkdir(path.join(root,'dist'),{recursive:true});

async function makePack(prefix,entries,mobile){
 const parts=[],files=[];
 for(const [key,stem] of entries){
  const compact=mobile&&!['portrait','male','embraceHer','embraceHim'].includes(key);
  const url='./assets/'+stem+(compact?'-compact':'')+(mobile?'.mobile':'')+'.qp';
  const part=await readFile(path.join(root,url));
  let checksum=0;
  for(const byte of part)checksum=(Math.imul(checksum,31)+byte)>>>0;
  files.push({key,url,size:part.length,checksum});parts.push(part);
 }
 const pack=Buffer.concat(parts);
 const hash=createHash('sha256').update(pack).digest('hex').slice(0,12);
 const url=`./dist/${prefix}-${hash}.bin`;
 await writeFile(path.join(root,url),pack);
 console.log(url,pack.length);
 return {url,mobile,files};
}

// Split startup into two stages:
// 1. opening (~90 KB mobile): ONLY portrait -> Christmas Tree + Qiu open 7.8x faster!
// 2. rest (~610 KB mobile): Chapters 2-8 -> streamed silently in background after first paint!
const editions=[];
for(const mobile of [false,true]){
 const opening=await makePack('opening',[['portrait','portrait-profile-v5']],mobile);
 const rest=await makePack('rest',[
  ['dog','dog-particles'],
  ['corgi','corgi-charm-particles'],
  ['butterfly','butterfly-charm-particles'],
  ['male','umbrella-v5'],
  ['embraceHer','embrace-her-v5'],
  ['embraceHim','embrace-him-v5'],
 ],mobile);
 editions.push({mobile,opening,rest});
}

// Pack all 14 tiny card thumbnails (37 KB total) into one single-request bundle.
// Full cards (19-68 KB each) load with strict on-demand priority preemption + quiet sequential cache.
const thumbParts=[],thumbSizes=[];
for(let i=1;i<=14;i++){
 const f=await readFile(path.join(root,'assets/cards',`thumb-${String(i).padStart(2,'0')}.webp`));
 thumbParts.push(f);thumbSizes.push(f.length);
}
const thumbPack=Buffer.concat(thumbParts);
const thumbHash=createHash('sha256').update(thumbPack).digest('hex').slice(0,12);
const thumbUrl=`./dist/cards-thumbs-${thumbHash}.bin`;
await writeFile(path.join(root,thumbUrl),thumbPack);
console.log(thumbUrl,thumbPack.length);
const cardPacks={thumbs:{url:thumbUrl,total:thumbPack.length,sizes:thumbSizes}};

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
 ...editions.map(({opening,mobile})=>`<link rel="preload" as="fetch" crossorigin href="${opening.url}" media="${mobile?'(max-width:600px)':'(min-width:601px)'}">`),
 ...bundles.map(file=>`<link rel="modulepreload" href="${urlFor(file)}">`),
];
html=html.replace(/<!-- startup:start -->[\s\S]*?<!-- startup:end -->\s*/,'');
const loading=await readFile(path.join(root,'loading.css'),'utf8');
html=html.replace('</head>',`<!-- startup:start -->\n${preloads.join('\n')}\n<style>${loading}</style>\n<!-- startup:end -->\n</head>`);
html=html.replace(/style\.css\?v=[^"']+/,'style.css?v=winter-light-12');
html=html.replace(/preload="(?:auto|none)"/,'preload="metadata"').replace('src="./assets/mistletoe.mp3"','src="./assets/mistletoe-lite.mp3"');
html=html.replace('<button id="interact" type="button">','<button id="interact" type="button" disabled>');
await writeFile(path.join(root,'index.html'),html);
if(options.metafilePath)await writeFile(options.metafilePath,JSON.stringify(result.metafile,null,2));
for(const [name,info] of Object.entries(result.metafile.outputs))console.log(name,info.bytes);

return result.metafile;
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){await buildSite(await import('esbuild'));}
