import assert from 'node:assert/strict';
import * as THREE from '../game/three.module.js';
import {EXPO,expoBank,addExpoLandmarkChunks} from '../game/expo-layout.js';
import {VoxelWorld,overlaps,CHUNK} from '../game/world.js';
import {createBund} from '../game/bund.js';
import {TRAVEL_POINTS,safeLanding} from '../game/map-travel.js';
import {migrateSouthIslandsSave} from '../game/city-migration.js';

const ctx=new Proxy({}, {get:(_,key)=>key==='measureText'?text=>({width:text.length*16}):
 key==='createLinearGradient'||key==='createRadialGradient'?()=>({addColorStop(){}}):()=>{}});
globalThis.document={createElement:()=>({getContext:()=>ctx,addEventListener(){}})};
const world=new VoxelWorld();
const city=createBund({scene:new THREE.Scene(),world,getPos:()=>({x:215,y:26,z:174})});
const blocked=(x,y,z,radius)=>overlaps(world,x,y,z,radius)||city.staticCollides(x,y,z,radius);
const clear=(x,z,radius)=>world.get(x,25,z)&&!blocked(x+.5,26,z+.5,radius);

for(let z=174;z<=357;z++){
 const bank=expoBank(z);
 for(const lane of z<214?[2,3]:[2,4,5,7,8,9]){
  assert(clear(bank+lane,z,lane>=7?.42:.29),`Lane at z=${z}, offset=${lane}`);
 }
}
const visited=new Set(['188,103']);
const pending=[[188,103]];
for(let i=0;i<pending.length;i++){
 const [x,z]=pending[i];
 for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1]]){
  const nx=x+dx,nz=z+dz,key=nx+','+nz;
  if(nx<160||nx>398||nz<90||nz>357||visited.has(key)||!clear(nx,nz))continue;
  visited.add(key);pending.push([nx,nz]);
 }
}
for(const id of ['expo','expoRiver','expoArena']){
 const destination=TRAVEL_POINTS.find(point=>point.id===id);
 assert(destination&&safeLanding(world,destination,blocked));
 assert(visited.has(Math.floor(destination.x)+','+Math.floor(destination.z)));
}
assert(visited.has('215,174'),'Existing Pudong waterfront stays connected');
assert(visited.has(EXPO.palace.x+','+EXPO.palace.z),'Open courtyard beneath the Crown');
assert(visited.has(EXPO.arena.x+',312'),'Arena plaza is reachable');
assert(visited.has('319,351'),'Station surface pavilion is reachable');
assert(world.protected(EXPO.palace.x,52,EXPO.palace.z));
assert(world.get(EXPO.palace.x,52,EXPO.palace.z));
assert(!world.get(EXPO.palace.x,27,EXPO.palace.z));
for(let z=EXPO.arena.z;z<=Math.floor(EXPO.concert.z);z++)assert(clear(EXPO.arena.x,z),'Arena floor has a continuous entrance');
assert(visited.has(EXPO.arena.x+','+EXPO.arena.z),'Walk into the arena from Lujiazui');
assert(world.get(EXPO.arena.x,40,EXPO.arena.z),'Arena has a closed roof');
assert(world.get(EXPO.arena.x+14,29,EXPO.arena.z+3),'Raised spectator tiers');
for(let z=15;z<357;z++)for(const x of [350,375,397])assert.equal(world.surfaceAt(x,z),26,'East city is continuous mainland');
const old={version:6,mapRevision:11,pos:{x:331,y:35,z:240},edits:[['331,35,240',4],['350,30,355',7],['70,26,329',8]],life:{furniture:[{x:330,y:35,z:250,storage:{7:4}}],home:{x:330,y:34,z:75}}};
const moved=migrateSouthIslandsSave(old);
assert.deepEqual(moved.pos,{x:224,y:35,z:343});
assert.deepEqual(moved.edits,[['224,35,343',4],['367,30,378',7],['70,26,329',8]]);
assert.equal(moved.life.furniture[0].storage[7],4);
assert.equal(moved.life.home.z,383);
assert.equal(old.pos.z,240);
assert.equal(migrateSouthIslandsSave({...moved,mapRevision:12}).pos.z,343);
const chunks=new Set();
addExpoLandmarkChunks(chunks,{x:33,z:66},CHUNK);
assert.equal(chunks.size,0,'Expo adds no startup terrain requests at the Bund');
addExpoLandmarkChunks(chunks,EXPO.arrival,CHUNK);
assert(chunks.has('21,20')&&chunks.has('20,18'));
console.log('PASS: ground navigation from Lujiazui, three waterfront lanes, safe arrival, collision and bounded terrain prefetch.');
