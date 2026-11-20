import {createServer} from 'node:http';
import {createReadStream,existsSync,statSync} from 'node:fs';
import {mkdir,mkdtemp,readFile,rm,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {spawn} from 'node:child_process';
import {setTimeout as delay} from 'node:timers/promises';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const scriptDir=path.dirname(fileURLToPath(import.meta.url));
const repoRoot=path.resolve(scriptDir,'..');
const qaAssetsDir=path.resolve(repoRoot,'..','qa','pages-city-20261116-publish');
const baselineBuildDir=path.resolve(repoRoot,'..','qa','performance-street-art-wrap-build');
const candidateBuildDir=path.join(repoRoot,'dist','pages');
const edgeExe='C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';

function argValue(prefix,fallback=null){
 const found=process.argv.find(a=>a.startsWith(prefix));
 return found?found.slice(prefix.length):fallback;
}

const buildKind=argValue('--build=','candidate');
if(!['baseline','candidate'].includes(buildKind))throw Error('Invalid --build=baseline|candidate');
const unlocked=process.argv.includes('--unlocked');
const outPath=argValue('--out=',path.resolve(repoRoot,'..','gemini-bench',`bench-${buildKind}-${Date.now()}.json`));
const spotNames=argValue('--spots=','bund,nanjing,lujiazui').split(',').filter(Boolean);
const pixelProof=process.argv.includes('--pixel-proof');
const proofDir=argValue('--proof-dir=',path.join(path.dirname(outPath),'proof-'+buildKind));

const SPOTS={
 bund:{
  start:[24.5,26,66.5],target:[24.5,27.62,90],
  walkFrames:40,turnFrames:20,repeatTurnFrames:20,runFrames:30
 },
 nanjing:{
  start:[-105,26,66.5],target:[-130,27.62,66.5],
  walkFrames:40,turnFrames:20,repeatTurnFrames:20,runFrames:30
 },
 lujiazui:{
  start:[195.5,26,48.5],target:[195.5,27.62,67],
  walkFrames:30,turnFrames:20,repeatTurnFrames:20,runFrames:30
 }
};

for(const s of spotNames)if(!Object.hasOwn(SPOTS,s))throw Error('Unknown spot: '+s);
const defaultBuildDir=buildKind==='baseline'?baselineBuildDir:candidateBuildDir;
const customBuildDir=argValue('--build-dir=',null);
const buildDir=customBuildDir?path.resolve(process.cwd(),customBuildDir):defaultBuildDir;
if(!existsSync(path.join(buildDir,'index.html')))throw Error('Missing build directory: '+buildDir);

const MIME={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.mp3':'audio/mpeg','.gz':'application/gzip','.bin':'application/octet-stream'};
const server=createServer((req,res)=>{
 try{
  const url=new URL(req.url,'http://127.0.0.1');
  const rel=decodeURIComponent(url.pathname.slice(1))||'index.html';
  if(rel.split(/[\\/]/).some(part=>part.startsWith('.')))return res.writeHead(404).end();
  const file=[buildDir,qaAssetsDir]
   .map(base=>({base,file:path.resolve(base,rel)}))
   .find(({base,file})=>file.startsWith(base+path.sep)&&statSync(file,{throwIfNoEntry:false})?.isFile())?.file;
  if(!file)return res.writeHead(404).end();
  res.writeHead(200,{'Content-Type':MIME[path.extname(file)]??'application/octet-stream','Cache-Control':'no-store'});
  createReadStream(file).pipe(res);
 }catch{res.writeHead(404).end();}
});

await mkdir(path.dirname(outPath),{recursive:true});
if(pixelProof)await mkdir(proofDir,{recursive:true});
await new Promise((resolve,reject)=>server.once('error',reject).listen(0,'127.0.0.1',resolve));

const profileDir=await mkdtemp(path.join(os.tmpdir(),'block-island-bench-'));
const browser=spawn(edgeExe,[
 '--headless=new',
 '--remote-debugging-port=0',
 '--user-data-dir='+profileDir,
 '--no-first-run',
 '--no-default-browser-check',
 '--mute-audio',
 '--disable-background-timer-throttling',
 '--disable-renderer-backgrounding',
 '--disable-backgrounding-occluded-windows',
 '--enable-webgl',
 '--enable-unsafe-swiftshader',
 'about:blank'
],{windowsHide:true,stdio:'ignore'});

let socket;
try{
 let port=null;
 for(let i=0;i<80&&!port;i++){
  try{port=(await readFile(path.join(profileDir,'DevToolsActivePort'),'utf8')).split('\n')[0];}
  catch{await delay(250);}
 }
 if(!port)throw Error('Headless Edge DevTools port unavailable');
 const targets=await fetch(`http://127.0.0.1:${port}/json/list`).then(r=>r.json());
 socket=new WebSocket(targets.find(t=>t.type==='page').webSocketDebuggerUrl);
 await new Promise((resolve,reject)=>{socket.addEventListener('open',resolve,{once:true});socket.addEventListener('error',reject,{once:true});});
 const pending=new Map();let nextId=0;
 socket.addEventListener('message',event=>{
  const data=JSON.parse(event.data),reply=pending.get(data.id);
  if(reply)reply(data);
 });
 const cdp=(method,params={})=>new Promise((resolve,reject)=>{
  const id=++nextId,timer=setTimeout(()=>{pending.delete(id);reject(Error('CDP timeout: '+method));},100000);
  pending.set(id,data=>{clearTimeout(timer);pending.delete(id);if(data.error)reject(Error(data.error.message));else resolve(data.result);});
  socket.send(JSON.stringify({id,method,params}));
 });
 const evaluate=async expression=>{
  const res=await cdp('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true});
  if(res.exceptionDetails)throw Error(res.exceptionDetails.exception?.description??res.exceptionDetails.text);
  return res.result.value;
 };

 const browserInfo=await cdp('Browser.getVersion');
 await cdp('Page.enable');
 await cdp('Emulation.setFocusEmulationEnabled',{enabled:true});
 await cdp('Emulation.setUserAgentOverride',{userAgent:'Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/139.0.0.0 Mobile Safari/537.36'});
 await cdp('Emulation.setDeviceMetricsOverride',{width:844,height:390,deviceScaleFactor:1.25,mobile:true,screenOrientation:{type:'landscapePrimary',angle:90}});
 await cdp('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:1});
 await cdp('Page.addScriptToEvaluateOnNewDocument',{source:`
  if(new URLSearchParams(location.search).get('test')==='1'){
   Object.defineProperty(HTMLCanvasElement.prototype,'requestPointerLock',{value:undefined,configurable:true});
  }
  {
   const request=window.requestAnimationFrame.bind(window),cancel=window.cancelAnimationFrame.bind(window),step=1000/30;
   const requests=new Map();
   let next=0,locked=false,real=null,virtual=null,deadline=null,lastDecision=null,acceptFrame=true;
   window.qaSetRouteClock=value=>{locked=value;deadline=null;lastDecision=null;};
   window.requestAnimationFrame=function(callback){
    const id=++next;
    function deliver(now){
     if(now!==lastDecision){
      lastDecision=now;
      acceptFrame=!locked||deadline===null||now>=deadline-.5;
      if(acceptFrame){
       virtual=real===null?now:virtual+(locked?step:now-real);
       real=now;
       deadline=locked?(deadline===null||now-deadline>step?now+step:deadline+step):null;
      }
     }
     if(!acceptFrame){requests.set(id,request(deliver));return;}
     requests.delete(id);
     callback(virtual);
    }
    requests.set(id,request(deliver));
    return id;
   };
   window.cancelAnimationFrame=function(id){const native=requests.get(id);if(native!==undefined){requests.delete(id);cancel(native);}};
  }
  let seed=8123;
  Math.random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
  window.AudioContext=undefined;
  window.webkitAudioContext=undefined;
  Storage.prototype.setItem=function(){};
  Storage.prototype.removeItem=function(){};
  window.qaErrors=[];
  window.addEventListener('error',e=>qaErrors.push(e.message));
  window.addEventListener('unhandledrejection',e=>qaErrors.push(String(e.reason)));
 `});

 const origin=`http://127.0.0.1:${server.address().port}`;
 await cdp('Page.navigate',{url:`${origin}/?test=1&silent=1&perf=1`});
 for(let i=0;!(await evaluate("!!document.getElementById('startup-progress')"));i++){
  if(i>=120)throw Error('Missing welcome page');
  await delay(200);
 }

 const setup=await evaluate(`(async()=>{
  const start=performance.now();
  await new Promise((resolve,reject)=>{
   const timer=setTimeout(()=>reject(Error('Boot timeout '+document.getElementById('play').textContent)),65000);
   document.addEventListener('block-island-ready',()=>{clearTimeout(timer);resolve();},{once:true});
   document.getElementById('play').click();
  });
  const boot=performance.now()-start,g=window.__game;
  await document.getElementById('go-bund').onclick();
  document.querySelector('[data-guide-skip]')?.click();
  g.setFlight(false);
  const firstPlayableFrame=await new Promise(resolve=>{
   const render=g.renderer.render;
   g.renderer.render=function(...args){
    const out=render.apply(this,args);
    g.renderer.render=render;
    resolve(performance.now()-start);
    return out;
   };
  });
  const weather=document.getElementById('weather-choice');
  weather.value='clear';
  weather.dispatchEvent(new Event('change'));
  const clock=document.getElementById('time-paused');
  clock.checked=true;
  clock.onchange({target:clock});
  if(${unlocked}){
   const mq=document.getElementById('mobile-quality-choice');
   if(mq){mq.value='clear';mq.dispatchEvent(new Event('change'));}
  }
  g.setTime(720);
  const gl=g.renderer.getContext(),debug=gl.getExtension('WEBGL_debug_renderer_info');
  return {
   boot,firstPlayableFrame,
   canvas:[gl.canvas.width,gl.canvas.height],
   aa:gl.getContextAttributes().antialias,
   far:g.camera.far,
   quality:document.getElementById('mobile-quality-choice')?.value??null,
   gpu:gl.getParameter(debug?.UNMASKED_RENDERER_WEBGL??gl.RENDERER),
   entry:document.getElementById('game-entry').dataset.src,
   locked:!!document.pointerLockElement
  };
 })()`);

 function summarize(values){
  if(!values.length)return {n:0,avgFPS:0,p50:0,p95:0,p99:0,max:0,over100ms:0};
  const s=[...values].sort((a,b)=>a-b);
  const at=p=>s[Math.min(s.length-1,Math.ceil(p*s.length)-1)];
  const total=values.reduce((a,b)=>a+b,0);
  return {
   n:values.length,
   avgFPS:Number((1000*values.length/total).toFixed(2)),
   p50:Number(at(.5).toFixed(2)),
   p95:Number(at(.95).toFixed(2)),
   p99:Number(at(.99).toFixed(2)),
   max:Number(s.at(-1).toFixed(2)),
   over100ms:values.filter(v=>v>100).length
  };
 }

 const results={};
 for(const spotName of spotNames){
  const spec=SPOTS[spotName];
  const raw=await evaluate(`(async()=>{
   const spec=${JSON.stringify(spec)},g=window.__game,gl=g.renderer.getContext();
   let report=null;
   Object.defineProperty(navigator,'clipboard',{value:{writeText:async text=>{report=JSON.parse(text);}},configurable:true});
   const controls=[...document.querySelectorAll('aside button')];
   const reset=controls.find(b=>b.textContent==='重新采样');
   const copy=controls.find(b=>['复制报告','已复制'].includes(b.textContent));

   let subDataCalls=0,subDataBytes=0,recording=false;
   const origSubData=gl.bufferSubData;
   gl.bufferSubData=function(...args){
    if(recording){
     subDataCalls++;
     const data=args[2];
     subDataBytes+=typeof data==='number'?data:((args[4]??0)*(data?.BYTES_PER_ELEMENT??1)||data?.byteLength||0);
    }
    return origSubData.apply(this,args);
   };

   g.setFlight(false);
   g.setTime(720);
   g.setPos(...spec.start);
   g.lookTowards({x:spec.target[0],y:spec.target[1],z:spec.target[2]});
   await new Promise(r=>setTimeout(r,2600));

   const [sx,sy,sz]=spec.start,[tx,ty,tz]=spec.target;
   const totalWalk=spec.walkFrames;
   const totalTurn1=totalWalk+spec.turnFrames;
   const totalTurn2=totalTurn1+spec.repeatTurnFrames;
   const totalFrames=totalTurn2+spec.runFrames;
   const frames=[];
   let count=0,previous=0,shiftDown=false,wDown=false;
   const key=(type,code)=>document.dispatchEvent(new KeyboardEvent(type,{code,bubbles:true,cancelable:true}));
   const origRender=g.renderer.render;
   if(!${unlocked})window.qaSetRouteClock(true);

   await new Promise((resolve,reject)=>{
    const finish=()=>{
     recording=false;
     g.renderer.render=origRender;
     gl.bufferSubData=origSubData;
     window.qaSetRouteClock(false);
     if(wDown){key('keyup','KeyW');wDown=false;}
     if(shiftDown){key('keyup','ShiftLeft');shiftDown=false;}
    };
    const timer=setTimeout(()=>{finish();reject(Error('Route stalled at '+frames.length));},90000);
    g.renderer.render=function(...args){
     const now=performance.now();
     const idx=frames.length;
     const phase=idx<totalWalk?'walk':idx<totalTurn1?'turn':idx<totalTurn2?'repeat-turn':'sustained-run';
     const subBefore=subDataCalls,subBytesBefore=subDataBytes;
     const renderStart=performance.now();
     const out=origRender.apply(this,args);
     const renderMs=performance.now()-renderStart;
     const calls=this.info.render.calls,triangles=this.info.render.triangles;
     count++;
     if(count===10){reset.click();subDataCalls=0;subDataBytes=0;}
     if(count===11){
      recording=true;
      key('keydown','KeyW');wDown=true;
     }
     if(count>10){
      if(previous){
       frames.push({
        phase,
        gap:now-previous,
        renderMs,
        calls,
        triangles,
        subDataCalls:subDataCalls-subBefore,
        subDataBytes:subDataBytes-subBytesBefore,
        pos:[g.pos.x,g.pos.y,g.pos.z]
       });
      }
      previous=now;
     }
     const nextIdx=frames.length;
     if(nextIdx===totalWalk&&wDown){key('keyup','KeyW');wDown=false;}
     if(nextIdx>=totalWalk&&nextIdx<totalTurn1){
      const angle=(nextIdx-totalWalk+1)/spec.turnFrames*2*Math.PI;
      g.lookTowards({x:g.pos.x+(tx-sx)*Math.cos(angle)-(tz-sz)*Math.sin(angle),y:g.pos.y+1.62,z:g.pos.z+(tx-sx)*Math.sin(angle)+(tz-sz)*Math.cos(angle)});
     }else if(nextIdx>=totalTurn1&&nextIdx<totalTurn2){
      const angle=(nextIdx-totalTurn1+1)/spec.repeatTurnFrames*2*Math.PI;
      g.lookTowards({x:g.pos.x+(tx-sx)*Math.cos(angle)-(tz-sz)*Math.sin(angle),y:g.pos.y+1.62,z:g.pos.z+(tx-sx)*Math.sin(angle)+(tz-sz)*Math.cos(angle)});
     }else if(nextIdx>=totalTurn2&&nextIdx<totalFrames){
      if(!shiftDown){key('keydown','ShiftLeft');shiftDown=true;}
      if(!wDown){key('keydown','KeyW');wDown=true;}
      const u=(nextIdx-totalTurn2)/spec.runFrames;
      const angle=Math.sin(u*Math.PI*2)*0.45;
      g.lookTowards({x:g.pos.x+(tx-sx)*Math.cos(angle)-(tz-sz)*Math.sin(angle),y:g.pos.y+1.62,z:g.pos.z+(tx-sx)*Math.sin(angle)+(tz-sz)*Math.cos(angle)});
     }
     if(frames.length>=totalFrames){
      finish();
      clearTimeout(timer);
      resolve();
     }
     return out;
    };
   });

   await copy.onclick();
   const glError=gl.getError();
   if(glError)qaErrors.push('WebGL error '+glError);
   return {frames,report,errors:qaErrors.splice(0)};
  })()`);

  const phases={};
  for(const ph of ['walk','turn','repeat-turn','sustained-run']){
   const pf=raw.frames.filter(f=>f.phase===ph);
   phases[ph]={
    ...summarize(pf.map(f=>f.gap)),
    avgRenderMs:pf.length?Number((pf.reduce((a,f)=>a+f.renderMs,0)/pf.length).toFixed(2)):0,
    avgCalls:pf.length?Math.round(pf.reduce((a,f)=>a+f.calls,0)/pf.length):0,
    avgTris:pf.length?Math.round(pf.reduce((a,f)=>a+f.triangles,0)/pf.length):0,
    avgSubDataCalls:pf.length?Number((pf.reduce((a,f)=>a+f.subDataCalls,0)/pf.length).toFixed(1)):0,
    avgSubDataKB:pf.length?Number((pf.reduce((a,f)=>a+f.subDataBytes,0)/pf.length/1024).toFixed(1)):0
   };
  }
  const cpu=raw.report?.runtime?.cpu??{};
  const topCpu=Object.fromEntries(
   Object.entries(cpu)
    .filter(([,v])=>v.wallMilliseconds.median>=0.05||v.selfMilliseconds.median>=0.05)
    .sort((a,b)=>b[1].selfMilliseconds.median-a[1].selfMilliseconds.median)
    .map(([k,v])=>[k,{selfMed:Number(v.selfMilliseconds.median.toFixed(2)),selfP95:Number(v.selfMilliseconds.p95.toFixed(2)),wallMed:Number(v.wallMilliseconds.median.toFixed(2)),wallP95:Number(v.wallMilliseconds.p95.toFixed(2)),calls:v.calls}])
  );
  results[spotName]={
   overall:summarize(raw.frames.map(f=>f.gap)),
   phases,
   frameWorkMilliseconds:raw.report?.frameWorkMilliseconds,
   gpu:raw.report?.runtime?.gpu,
   topCpu,
   errors:raw.errors,
   frames:raw.frames
  };
  if(raw.errors.length)throw Error(`Errors at ${spotName}: ${JSON.stringify(raw.errors)}`);
 }

 let proofViews=null;
 if(pixelProof){
  const views=[
   ['bund-south-day',[24.5,26,66.5],[24.5,27.62,200],720],
   ['bund-east-day',[24.5,26,66.5],[195,45,66.5],720],
   ['bund-east-night',[24.5,26,66.5],[195,45,66.5],1260],
   ['nanjing-west-day',[-105,26,66.5],[-130,27.62,66.5],720],
   ['nanjing-east-night',[-105,26,66.5],[24,35,66.5],1260],
   ['lujiazui-south-day',[195.5,26,48.5],[195.5,27.62,150],720],
   ['lujiazui-west-night',[195.5,26,48.5],[24.5,45,66.5],1260],
   ['yuyuan-street-day',[-95,26,234],[-97,28,265],720],
   ['yuyuan-garden-night',[-35,26,258],[-43,28,270],1260],
   ['metro2-entrance',[-107.65,25.64,70.65],[-125,19,70.65],720],
   ['metro2-hall',[-115,16,62],[-108,18,69],720],
   ['metro2-platform',[-107,6,67.5],[-94,8,71],720],
   ['metro10-yuyuan-hall',[-100,16,216],[-94,18,216],720]
  ];
  proofViews=[];
  await evaluate("document.querySelectorAll('body > :not(#world)').forEach(el=>el.style.visibility='hidden')");
  for(const [name,pos,target,minutes] of views){
   const info=await evaluate(`(async()=>{
    const g=window.__game,gl=g.renderer.getContext();
    g.setFlight(true);
    g.setPos(${pos[0]},${pos[1]},${pos[2]});
    g.setTime(${minutes});
    g.lookAt(${target[0]},${target[1]},${target[2]});
    await new Promise(r=>setTimeout(r,450));
    g.lookAt(${target[0]},${target[1]},${target[2]});
    const w=gl.drawingBufferWidth,h=gl.drawingBufferHeight,px=new Uint8Array(w*h*4);
    gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,px);
    const err=gl.getError();
    return {calls:g.renderer.info.render.calls,tris:g.renderer.info.render.triangles,err,w,h};
   })()`);
   const shot=await cdp('Page.captureScreenshot',{format:'png',captureBeyondViewport:false});
   const buf=Buffer.from(shot.data,'base64');
   const digest=createHash('sha256').update(buf).digest('hex').slice(0,16);
   await writeFile(path.join(proofDir,`${name}.png`),buf);
   proofViews.push({name,...info,pngHash:digest});
   if(info.err)throw Error('WebGL error in pixel proof '+name+': '+info.err);
  }
 }

 const output={buildKind,buildDir,unlocked,browser:browserInfo.product,setup,results,proofViews};
 await writeFile(outPath,JSON.stringify(output,null,2));
 for(const [name,r] of Object.entries(results)){
  console.log(JSON.stringify({
   spot:name,
   overall:r.overall,
   phases:Object.fromEntries(Object.entries(r.phases).map(([k,v])=>[k,{fps:v.avgFPS,p50:v.p50,p95:v.p95,max:v.max,calls:v.avgCalls,tris:v.avgTris,subData:v.avgSubDataCalls}])),
   workMed:r.frameWorkMilliseconds?.median,
   gpuMed:r.gpu?.milliseconds?.median,
   topCpu:Object.fromEntries(Object.entries(r.topCpu).slice(0,8).map(([k,v])=>[k,v.selfMed]))
  }));
 }
}finally{
 try{socket?.close();}catch{}
 try{browser.kill('SIGKILL');}catch{}
 try{server.close();}catch{}
 for(let i=0;i<10;i++){
  try{await rm(profileDir,{recursive:true,force:true});break;}
  catch{await delay(150);}
 }
}
