import assert from 'node:assert/strict';
import * as THREE from '../game/three.module.js';
import {EXPO,expoBank,addExpoLandmarkChunks} from '../game/expo-layout.js';
import {VoxelWorld,overlaps,CHUNK} from '../game/world.js';
import {createBund} from '../game/bund.js';
import {TRAVEL_POINTS,safeLanding} from '../game/map-travel.js';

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
  if(nx<160||nx>348||nz<90||nz>357||visited.has(key)||!clear(nx,nz))continue;
  visited.add(key);pending.push([nx,nz]);
 }
}
for(const id of ['expo','expoRiver']){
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
const chunks=new Set();
addExpoLandmarkChunks(chunks,{x:33,z:66},CHUNK);
assert.equal(chunks.size,0,'Expo adds no startup terrain requests at the Bund');
addExpoLandmarkChunks(chunks,EXPO.arrival,CHUNK);
assert(chunks.has('20,20')&&chunks.has('19,18'));
console.log('PASS: ground navigation from Lujiazui, three waterfront lanes, safe arrival, collision and bounded terrain prefetch.');
