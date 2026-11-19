import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createChunkMesher,createChunkQueue} from '../game/chunk-work.js';
import {menuVisibleChunks} from '../game/menu-background.js';
import {createDistantGround} from '../game/distant-ground.js';
import {PerspectiveCamera,Raycaster,Scene,Vector3} from '../game/three.module.js';

// Exercise the production menu branch against the actual yielded mesher/queue.
// Starting play must not be required to finish the background buildings.
const source=readFileSync('game/game.js','utf8');
const body=source.match(/\}else if\(!started\)\{([^\n]+)\}/)?.[1];assert(body);
for(const mobile of [true,false]){
 const loaded=new Map(),world={get:(x,y,z)=>y===0?3:0};let clock=0;
 const queue=createChunkQueue({has:k=>loaded.has(k),create:key=>{
  const [cx,cz]=key.split(',').map(Number);return createChunkMesher({world,cx,cz,chunk:4,height:4});
 },commit:(key,data)=>loaded.set(key,data),now:()=>++clock});
 queue.setDesired(new Set(['0,0','4,0','8,0']),{x:0,z:0},4);
 const idleFrame=new Function('chunkWork','isMobile','camera','elapsed','outline',body);
 for(let i=0;queue.pending&&i<100;i++){
  const before=loaded.size;idleFrame(queue,mobile,{position:{set(){}},lookAt(){}},0,{});
  assert(loaded.size-before<=1,'Menu remains limited to one GPU upload per frame');
 }
 assert.equal(queue.pending,0);assert.equal(loaded.size,3);
 assert([...loaded.values()].every(d=>d.indices.length>0));
}
const camera=new PerspectiveCamera(72,844/390,.35,270);
camera.position.set(32,29.8,69);camera.lookAt(126,52,42);camera.updateMatrixWorld(true);
const all=new Set(['2,4','7,2','11,5','-8,4','30,4']);
const visible=menuVisibleChunks(all,camera,16,160);
assert(visible.has('7,2')&&visible.has('11,5'),'The Pearl and Pudong tower shells must load before showing the mobile menu');
assert(!visible.has('-8,4')&&!visible.has('30,4'),'Do not synchronously load the entire city behind the camera or beyond the far plane');
let time=0;const order=[],queue=createChunkQueue({has:()=>false,now:()=>time++,create:key=>({step:()=>true,data:key}),commit:key=>order.push(key)});
queue.setDesired(all,{x:0,z:0},16);queue.prioritize(visible);
while(queue.pending)queue.process(6);
assert(order.slice(0,visible.size).every(key=>visible.has(key)),'Visible backdrop uploads precede the rest of the city');
assert(source.indexOf('const visible=menuVisibleChunks')<source.indexOf('bootReady=true;'),'Wait for visible shells before enabling play');
const scene=new Scene(),loaded=new Map();let dug=false;
const ground=createDistantGround({scene,chunks:loaded,chunk:2,height:40,minX:0,minZ:0,max:8,water:22.25,range:270,colors:[null,'#77ad42','#956a45'],world:{
 surfaceAt:(x,z)=>x>=0&&x<8&&z>=0&&z<8&&x<4?26:20,
 get:(x,y,z)=>x>=0&&x<4&&z>=0&&z<8&&y>=18&&y<=25&&!(dug&&x===1&&z===1&&y>=22)?1:
  x>=0&&x<2&&z>=2&&z<4&&y>=26&&y<32||x>=2&&x<4&&z>=4&&z<6&&y>=34&&y<36?2:0
}});
const observer={x:1,z:1};ground.plan(observer);
for(let i=0;i<16;i++)ground.process();
const hit=(x,z)=>new Raycaster(new Vector3(x,50,z),new Vector3(0,-1,0)).intersectObjects(scene.children).find(a=>a.object.visible);
assert.equal(hit(1.5,1.5)?.point.y,26,'Unloaded dry land still has a distant surface');
assert(!hit(6.5,1.5),'The proxy never caps a true water column');
assert.equal(hit(1,3)?.point.y,32,'An unloaded building is drawn with the distant ground');
assert.equal(hit(3,5)?.point.y,36,'A roof over an opening is retained');
const through=new Raycaster(new Vector3(4.5,30,5),new Vector3(-1,0,0),0,2.5);
assert.equal(through.intersectObjects(scene.children).length,0,'The gap below a raised roof stays open');
loaded.set('0,1',true);ground.update('0,1');assert(!hit(1,3),'Detailed chunks replace the proxy building and ground together');
loaded.delete('0,1');ground.update('0,1');assert.equal(hit(1,3)?.point.y,32,'Eviction restores the whole distant building');
loaded.set('0,0',true);ground.update('0,0');assert(!hit(1.5,1.5),'The detail mesh owns its terrain as soon as it is ready');
loaded.delete('0,0');ground.update('0,0');assert.equal(hit(1.5,1.5)?.point.y,26,'Eviction restores the distant surface');
dug=true;ground.invalidate('0,0');ground.plan(observer);for(let i=0;i<16;i++)ground.process();
assert(!hit(1.5,1.5)&&hit(2.5,1.5),'Refreshing the sector preserves edited holes and adjoining land');
console.log('PASS: inactive mobile/desktop menu frames finish queued building geometry with bounded uploads.');
