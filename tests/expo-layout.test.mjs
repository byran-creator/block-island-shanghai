import assert from 'node:assert/strict';
import * as THREE from '../game/three.module.js';
import {EXPO,expoBank,addExpoLandmarkChunks} from '../game/expo-layout.js';
import {CENTURY_PARK} from '../game/century-park.js';
import {NANPU_PYLONS,NANPU_LEGS} from '../game/bridge-road.js';
import {VoxelWorld,overlaps,CHUNK,COURSES,SIZE,WATER_LEVEL,WORLD_MIN} from '../game/world.js';
import {createBund,routePose} from '../game/bund.js';
import {promenadeX} from '../game/city-layout.js';
import {createParkLife} from '../game/park-life.js';
import {TRAVEL_POINTS,safeLanding} from '../game/map-travel.js';
import {migrateSouthIslandsSave} from '../game/city-migration.js';
import {layoutCityMapLabels} from '../game/city-map-labels.js';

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
const park=CENTURY_PARK.bounds;
for(let z=15;z<357;z++)for(const x of [350,375,397]){
 if(x<=park.maxX&&z>=park.minZ&&z<=park.maxZ)continue;
 assert.equal(world.surfaceAt(x,z),26,'East city outside the park is continuous mainland');
}
const skyRace=COURSES.find(course=>course.id==='cliff'),skyCourse=skyRace.bounds;
assert(park.minX<skyCourse.x1&&park.maxX>skyCourse.x2&&park.minZ<skyCourse.z1&&park.maxZ>skyCourse.z2);
for(const {x,y,z} of skyRace.platforms)assert.equal(world.get(Math.floor(x),y-1,Math.floor(z)),12,'Park terrain preserves every airborne race platform');
const parkArrival=TRAVEL_POINTS.find(point=>point.id==='centuryPark');
assert(parkArrival&&safeLanding(world,parkArrival,blocked));
assert(world.surfaceAt(342,85)<WATER_LEVEL&&world.surfaceAt(364,88)<WATER_LEVEL,'Main lake and wetland have actual water basins');
assert.equal(world.get(370,25,88),1,'Bird island has a dry planted core');
assert.equal(world.get(356,26,88),9,'The side of Yunfan Bridge is solid');
const parkRoute=[[308,58]],parkVisits=new Set(['308,58']);
for(const [x,z] of parkRoute){
 for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1]]){
  const nx=x+dx,nz=z+dz,key=nx+','+nz;
  if(nx<305||nx>386||nz<43||nz>127||parkVisits.has(key)||!clear(nx,nz))continue;
  parkVisits.add(key);parkRoute.push([nx,nz]);
 }
}
for(const [x,z] of [[321,58],[341,70],[358,88],[370,58],[353,115],[352,127]]){
 assert(parkVisits.has(x+','+z),'Park entrance, dock, bridge, fields and south path are walkable');
}
assert(!parkVisits.has('370,88'),'Bird island remains separated from walking paths');
assert(parkVisits.has('306,58'),'The park path connects to the Pudong street');
let visitor={x:306,y:26,z:58};
const parkLife=createParkLife({scene:new THREE.Scene(),world,getPos:()=>visitor});
const bikers=parkLife.people.filter(actor=>actor.pedaling);
const riverRunners=parkLife.people.filter(actor=>actor.kind==='park-run'&&actor.district==='expo');
assert.equal(bikers.length,2);
assert.equal(parkLife.people.filter(actor=>actor.kind==='park-run'&&actor.district==='century-park').length,2);
assert.equal(riverRunners.length,8);
for(const actor of parkLife.people){
 assert(actor.npcRole&&actor.guide.choices.length,'Every park and waterfront actor can be greeted');
 if(!actor.route)continue;
 for(let t=0;t<actor.route.lengthMeters;t+=.15){
  const at=routePose(actor.route,t);
  for(const offset of actor.pedaling?[-.76,0,.76]:[0]){
   const x=at.x+Math.sin(at.yaw)*offset,z=at.z+Math.cos(at.yaw)*offset;
   assert(!blocked(x,26,z,.29)&&world.get(Math.floor(x),25,Math.floor(z)),'Authored routes have solid footing and clear scenery, including bike wheel positions');
   if(actor.kind==='park-run'&&actor.district==='expo')assert.equal(world.get(Math.floor(x),25,Math.floor(z)),8,'Expo runners stay on the red running lane');
  }
 }
}
const first=bikers[0],angle=first.pedaling.phase,distance=first.distance;
parkLife.tick(.05);
assert(first.root.visible&&first.pedaling.phase!==angle&&first.distance>distance);
visitor={x:33,y:26,z:66};
const offscreen=first.distance;
parkLife.tick(1);
assert(!first.root.visible&&first.distance===offscreen,'Park movement and rendering stop outside the region');
const walker=parkLife.people.find(actor=>actor.district==='expo'),walkDistance=walker.distance;
visitor={x:EXPO.river.x,y:26,z:EXPO.river.z};
const runnerPositions=riverRunners.map(actor=>actor.distance);
parkLife.tick(.05);
assert(walker.root.visible&&walker.distance>walkDistance,'Expo waterfront walkers move in their own region');
assert(riverRunners.every((actor,i)=>actor.root.visible&&actor.distance!==runnerPositions[i]),'All eight runners move around the waterfront');
for(const [x,z] of [[369,-89],[331,12],[391,56],[354,142],[333,259]])assert(world.get(x,28,z),'The park is surrounded by developed parcels');
for(const x of [-180,370]){
 assert(world.surfaceAt(x,-140)>=WATER_LEVEL,'The northern city still has land near the road loop');
 assert(world.surfaceAt(x,-180)<WATER_LEVEL,'The exposed flat north edge has been replaced by water');
}
assert(world.ground(promenadeX(-180),-180)<WATER_LEVEL,'The old promenade does not extend into the trimmed north shoreline');
for(const z of NANPU_LEGS){
 for(const x of [208,255,267])assert(!world.get(x,45,z),'Old pylon positions are clear');
 for(const x of NANPU_PYLONS){
  for(let dx=-2;dx<=2;dx++)assert(world.surfaceAt(x+dx,z)<WATER_LEVEL,'Every leg has water around it');
  assert(world.get(x,22,z)&&world.get(x,45,z),'Each pylon reaches below the water line');
 }
}
const labels=layoutCityMapLabels({measureText(name){return {width:name.length*parseInt(this.font.split(' ')[1],10)};}},v=>(v-WORLD_MIN)*800/SIZE,800);
for(const name of ['南京路步行街','豫园','外滩','陆家嘴','中华艺术宫','梅赛德斯-奔驰文化中心','世纪公园','南浦大桥','外白渡桥','黄浦江']){
 assert(labels.some(label=>label.name===name&&label.font===25),name+' remains visible alongside other landmarks');
}
for(const name of ['东方明珠','上海中心','朵云书院','金茂大厦','环球金融中心']){
 assert(labels.some(label=>label.name===name&&label.font===20),name+' remains visible around the dense Lujiazui skyline');
}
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
console.log('PASS: Pudong waterfront and park walking routes, safe map destinations, park lakes and sky race, bridge tower placement and bounded terrain prefetch.');
