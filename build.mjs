import {readFile,writeFile,mkdir} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
export async function buildSite(esbuild, options={}){
const root=path.dirname(fileURLToPath(import.meta.url));
await mkdir(path.join(root,'dist'),{recursive:true});
const result=await esbuild.build({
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
 '<link rel="preload" as="fetch" crossorigin href="./assets/portrait-profile-v5.mobile.qp" media="(max-width:600px)">',
 '<link rel="preload" as="fetch" crossorigin href="./assets/portrait-profile-v5.qp" media="(width > 600px)">',
 ...bundles.map(file=>`<link rel="modulepreload" href="${urlFor(file)}">`),
];
html=html.replace(/<!-- startup:start -->[\s\S]*?<!-- startup:end -->\s*/,'');
html=html.replace('</head>',`<!-- startup:start -->\n${preloads.join('\n')}\n<!-- startup:end -->\n</head>`);
html=html.replace(/style\.css\?v=[^"']+/,'style.css?v=winter-light-5');
html=html.replace('preload="auto"','preload="none"').replace('src="./assets/mistletoe.mp3"','src="./assets/mistletoe-lite.mp3"');
html=html.replace('<button id="interact" type="button">','<button id="interact" type="button" disabled>');
await writeFile(path.join(root,'index.html'),html);
if(options.metafilePath)await writeFile(options.metafilePath,JSON.stringify(result.metafile,null,2));
for(const [name,info] of Object.entries(result.metafile.outputs))console.log(name,info.bytes);

return result.metafile;
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){await buildSite(await import('esbuild'));}
