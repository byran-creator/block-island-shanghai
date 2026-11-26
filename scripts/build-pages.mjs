import {build} from 'esbuild';
import {cp,readFile,writeFile,mkdir,rm,realpath} from 'node:fs/promises';
import {createHash} from 'node:crypto';import path from 'node:path';import assert from 'node:assert/strict';
import {bundleWorldWorker,worldWorkerReference,worldSnapshotPreload} from './world-worker-build.mjs';
import {inlineLoadingMusic,inlineStartupEntry} from './loading-music-build.mjs';
const root=await realpath('.'),output=path.resolve(root,'dist/pages');assert.equal(path.dirname(output),path.resolve(root,'dist'));
try{assert.equal(await realpath(output),output);}catch(e){if(e.code!=='ENOENT')throw e;}
await rm(output,{recursive:true,force:true});await mkdir(output,{recursive:true});
await cp('game',output,{recursive:true,filter:p=>!path.basename(p).startsWith('__')});
const worker=await bundleWorldWorker();await writeFile(path.join(output,worker.name),worker.code);await writeFile(path.join(output,worker.snapshot.name),worker.snapshot.code);await rm(path.join(output,'world-worker.js'));
const result=await build({entryPoints:['game/game.js'],bundle:true,minify:true,format:'esm',target:'es2022',outdir:output,entryNames:'game-[hash]',metafile:true,legalComments:'inline',plugins:[{name:'world-worker-url',setup(build){build.onLoad({filter:/[\\/]world-generation\.js$/},async args=>({contents:worldWorkerReference(await readFile(args.path,'utf8'),worker.name,worker.buildId,worker.snapshot.manifest),loader:'js',resolveDir:path.dirname(args.path)}));}}]});
const entry=Object.keys(result.metafile.outputs).find(p=>result.metafile.outputs[p].entryPoint==='game/game.js');assert(entry,'Missing bundled entry');
let html=await inlineStartupEntry(await inlineLoadingMusic(await readFile('game/index.html','utf8')));
assert(/data-src="\.\/game\.js(?:\?[^\"]*)?"/.test(html));html=html.replace(/data-src="\.\/game\.js(?:\?[^\"]*)?"/,'data-src="./'+path.basename(entry)+'"');
const styles=[...html.matchAll(/href="\.\/([^"?]+\.css)(?:\?[^\"]*)?"/g)];
for(const match of styles){const data=await readFile(path.join('game',match[1])),hash=createHash('sha256').update(data).digest('hex').slice(0,12),name=match[1].replace(/\.css$/,`-${hash}.css`);await writeFile(path.join(output,name),data);html=html.replace(match[0],`href="./${name}"`);}
html=html.replace('<head>','<head>\n'+worldSnapshotPreload(worker.snapshot.name)+'\n<meta name="block-island-storage" content="browser">');
const perfHtml=html.replace('<head>','<head>\n<script>if(!/[?&]perf=1(?:&|$)/.test(location.search))try{history.replaceState(null,"",location.pathname+"?perf=1"+location.hash)}catch{}</script>');
const pubCredit='<aside id="loading-music-credit" aria-label="加载配乐" hidden></aside>';
const friendCredit='<aside id="loading-music-credit" aria-label="加载配乐">\n <div class="loading-music-copy"><strong>加载配乐 ·《上海滩》</strong><span id="loading-music-state" role="status"></span><a href="https://music.163.com/song?id=5284592" target="_blank" rel="noopener noreferrer">叶丽仪 · 网易云音乐</a></div>\n</aside>';
assert(html.includes(pubCredit),'Public loading credit placeholder missing');
const friendsHtml=html.replace('<html ','<html data-edition="friends" ').replace(pubCredit,friendCredit);
await writeFile(path.join(output,'index.html'),html);await writeFile(path.join(output,'perf.html'),perfHtml);await writeFile(path.join(output,'friends.html'),friendsHtml);await writeFile(path.join(output,'.nojekyll'),'');
console.log('Built Pages with a bundled content-hashed entry, styles and explicit browser-only saves.');
