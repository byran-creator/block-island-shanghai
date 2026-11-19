import assert from 'node:assert/strict';
import * as THREE from '../game/three.module.js';
import {EXPO,expoBank,addExpoLandmarkChunks} from '../game/expo-layout.js';
import {addScenicLandmarkChunks} from '../game/scenic-chunks.js';
import {CENTURY_PARK,addCenturyParkApproachChunks} from '../game/century-park.js';
import {NANPU_PYLONS,NANPU_LEGS,nanpuSurfaceAt} from '../game/bridge-road.js';
import {VoxelWorld,overlaps,CHUNK,COURSES,SIZE,WATER_LEVEL,WORLD_MIN} from '../game/world.js';
import {createBund,routePose} from '../game/bund.js';
import {EXPO_ROADS,promenadeX,roadContains} from '../game/city-layout.js';
import {createParkLife} from '../game/park-life.js';
import {TRAVEL_POINTS,safeLanding} from '../game/map-travel.js';
import {migrateSouthIslandsSave} from '../game/city-migration.js';
import {layoutCityMapLabels} from '../game/city-map-labels.js';
import {PADDOCK_ANIMALS,insidePaddockGrass,paddockSpawn} from '../game/survival-paddock.js';
import {creatureStep} from '../game/creature-movement.js';

const ctx=new Proxy({}, {get:(_,key)=>key==='measureText'?text=>({width:text.length*16}):
 key==='createLinearGradient'||key==='createRadialGradient'?()=>({addColorStop(){}}):()=>{}});
globalThis.document={createElement:()=>({getContext:()=>ctx,addEventListener(){}})};
const world=new VoxelWorld();
const city=createBund({scene:new THREE.Scene(),world,getPos:()=>({x:215,y:26,z:174})});
const blocked=(x,y,z,radius)=>overlaps(world,x,y,z,radius)||city.staticCollides(x,y,z,radius);
const clear=(x,z,radius)=>world.get(x,25,z)&&!blocked(x+.5,26,z+.5,radius);
const localCars=city.cars.filter(car=>['expo-local','puxi-local','wukang-local','historic-local'].includes(car.kind));
assert.equal(localCars.length,14);
for(const car of localCars)for(let d=0;d<car.route.lengthMeters;d+=.35){
 const p=routePose(car.route,d,car.lane,car.dir);
 const cx=Math.cos(p.yaw),sx=Math.sin(p.yaw);
 for(const dx of [-car.halfWidth,0,car.halfWidth])for(const dz of [-car.halfLength,0,car.halfLength]){
  const x=p.x+.5+dx*cx+dz*sx,z=p.z+.5-dx*sx+dz*cx;
  assert(roadContains(x,z)&&world.get(Math.floor(x),25,Math.floor(z))===3&&!blocked(x,p.y,z,0),
   car.kind+' stays on clear asphalt at '+[x,z]);
 }
}
const start=localCars.map(car=>car.t);
for(let i=0;i<300;i++)city.traffic.tick(.1);
assert(localCars.every((car,i)=>Math.abs(car.t-start[i])>25),'Each new route moves cars through shared traffic');
for(let i=0;i<PADDOCK_ANIMALS;i++){
 const [x,z]=paddockSpawn(i);
 assert(insidePaddockGrass(world,x,26,z)&&!roadContains(x,z)&&!blocked(x,26,z,.45));
}
assert(clear(127,334,.35),'People can enter through the paddock gate');
assert(world.get(125,26,334)&&world.get(129,26,334),'Wood fence borders the gate');
const animal={x:127.5,y:26,z:338.5};
creatureStep(animal,6,1,0,{ground:()=>26,water:WATER_LEVEL,bounds:{min:-400,max:400},
 blocked:(x,y,z)=>!insidePaddockGrass(world,x,Math.floor(y),z)||overlaps(world,x,y,z)});
assert(animal.z<338.5&&animal.z>335.9,'Animals walk on grass but cannot leave through the gate');
for(const road of EXPO_ROADS)for(const p of road.samples)for(const offset of [-1.5,0,1.5]){
 const x=p.x+.5+(road.ax===road.bx?offset:0),z=p.z+.5+(road.az===road.bz?offset:0);
 const floor=world.get(Math.floor(x),25,Math.floor(z));
 assert(roadContains(x,z)&&(floor===3||floor===9&&Math.abs(nanpuSurfaceAt(x,z)-26)<.1)&&!blocked(x,26,z,.38),
  road.id+' has a continuous, clear carriageway at '+[x,z]);
}
for(const [x,z] of [[326.5,310.5],[332.5,313.5],[377.5,303.5]]){
 assert(!roadContains(x,z),'The arena, art museum and map arrival stay clear of the road');
}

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
let terrainReady=true;
const parkLife=createParkLife({scene:new THREE.Scene(),world,getPos:()=>visitor,hasTerrainAt:()=>terrainReady});
const bikers=parkLife.people.filter(actor=>actor.pedaling);
const riverRunners=parkLife.people.filter(actor=>actor.kind==='park-run'&&actor.district==='expo');
const streetActors=parkLife.people.filter(actor=>actor.kind==='street-walk');
assert.equal(streetActors.length,33);
assert.equal(streetActors.filter(actor=>actor.district==='wukang').length,5);
assert.equal(streetActors.filter(actor=>actor.district==='xintiandi').length,5);
assert.equal(streetActors.filter(actor=>actor.district==='jingan-temple').length,4);
assert.equal(streetActors.filter(actor=>actor.district==='sihang-plaza').length,2);
assert(streetActors.every(actor=>!actor.root.visible&&!actor.root.children.length),'Street models mount only near their block');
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
   if(actor.kind==='street-walk')assert(!roadContains(x,z),'Street actors stay off the carriageway');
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
assert(walker.arms.every(arm=>arm.children.length===1),'Walking animations retain their original arm model');
const runner=riverRunners[0],shoulder=runner.arms[0],swing=shoulder.rotation.x;
parkLife.tick(.19);
assert.notEqual(shoulder.rotation.x,swing,'Runners swing their arms from the shoulder');
for(const actor of riverRunners)for(const arm of actor.arms){
 assert.equal(arm.children[1].rotation.x,1.45);
 assert(arm.children[1].position.z<0,'The bent forearm points forward');
}
const spot=runner.root.position.clone();
visitor={x:spot.x-70,y:26,z:spot.z};parkLife.tick(0);
assert(runner.root.visible,'A waterfront runner appears well before the old 34-block shore cutoff');
visitor.x=spot.x-96;parkLife.tick(0);assert(runner.root.visible,'Small retreats keep the runner visible');
visitor.x=spot.x-106;parkLife.tick(0);assert(!runner.root.visible,'A far runner is hidden');
visitor.x=spot.x-96;parkLife.tick(0);assert(!runner.root.visible,'The outer edge does not flicker as the player returns');
const bookLane=streetActors.filter(actor=>actor.district==='book-lane');
const bookVisitor=bookLane[0],bookSpot=bookVisitor.root.position.clone();
visitor={x:bookSpot.x,y:26,z:bookSpot.z-54};
terrainReady=false;
parkLife.tick(0);
assert(bookLane.every(actor=>!actor.root.visible&&!actor.root.children.length),'Street models wait for visible ground');
terrainReady=true;
parkLife.tick(0);
assert(bookVisitor.root.visible&&bookVisitor.root.children.length,'A street visitor appears well before the old district boundary');
assert(!bookLane[3].root.visible,'A distant visitor on the same long street stays hidden');
visitor.z=bookSpot.z-65;
parkLife.tick(0);
assert(bookVisitor.root.visible,'Small retreats do not make street visitors flicker');
visitor.z=bookSpot.z-74;
const bookDistance=bookVisitor.distance;
parkLife.tick(.05);
assert(!bookVisitor.root.visible&&bookVisitor.distance===bookDistance,'Street visitors stop updating outside their visibility range');
visitor.z=bookSpot.z-65;
parkLife.tick(0);
assert(!bookVisitor.root.visible,'Visitors stay hidden at the outer edge when approaching');
visitor={x:bookSpot.x,y:12,z:bookSpot.z};
parkLife.tick(0);
assert(!bookVisitor.root.visible,'Street visitors stay hidden from the subway');
for(const [x,z] of [[369,-89],[331,12],[391,56],[354,142],[333,259]])assert(world.get(x,28,z),'The park is surrounded by developed parcels');
for(let z=-26;z<=-16;z++)for(const x of [386,387]){
 assert.equal(world.get(x,26,z),0,'The outer lane by the northern residential plot has full vehicle clearance');
}
assert(world.get(395,28,-21),'The relocated northern residential plot is still built');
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
for(const name of ['南京路步行街','豫园','外滩','陆家嘴','中华艺术宫','世纪公园','南浦大桥','外白渡桥','黄浦江']){
 assert(labels.some(label=>label.name===name&&label.font===25),name+' remains visible alongside other landmarks');
}
assert.equal(labels.find(label=>label.name==='梅赛德斯-奔驰文化中心')?.font,21,'The longer arena label remains visible at a lighter size');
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
for(const position of [TRAVEL_POINTS.find(point=>point.id==='forest'),{x:248,z:343},{x:208,z:355},{x:236.5,y:46,z:206.5}]){
 const sightline=new Set();
 addExpoLandmarkChunks(sightline,position,CHUNK);
 assert(sightline.size<=24,'Keep the distant request confined to the two venue footprints');
 for(const [venue,front,back] of [[EXPO.arena,15,17],[EXPO.palace,22,20]]){
  for(let x=Math.floor((venue.x-venue.rx)/CHUNK);x<=Math.floor((venue.x+venue.rx)/CHUNK);x++){
   for(let z=Math.floor((venue.z-front)/CHUNK);z<=Math.floor((venue.z+back)/CHUNK);z++)assert(sightline.has(`${x},${z}`),'All venue silhouette chunks are requested from the forest island');
  }
 }
}
const approach=new Set();
addCenturyParkApproachChunks(approach,{x:33,z:66},CHUNK,4);
assert.equal(approach.size,0,'The park adds no terrain to Bund startup');
addCenturyParkApproachChunks(approach,{x:216,z:66},CHUNK,4);
assert.deepEqual([...approach],['18,3','18,4','18,5','19,3','19,4','19,5','20,3','20,4','20,5']);
approach.clear();
addCenturyParkApproachChunks(approach,{x:270,z:66},CHUNK,4);
assert.equal(approach.size,0,'Normal near terrain already includes the whole approach strip');
const parkView=new Set();
addScenicLandmarkChunks(parkView,{x:230,y:26,z:70},CHUNK);
assert.equal(parkView.size,30,'The west approach requests the complete park instead of a short strip');
const farView=new Set();
addScenicLandmarkChunks(farView,{x:33,y:26,z:66},CHUNK);
assert.equal(farView.size,0,'No scenic request from an unrelated camera');
const warehouseEdge=new Set(['-14,-4']);
addScenicLandmarkChunks(warehouseEdge,{x:-138,y:26,z:61},CHUNK);
assert.deepEqual([...warehouseEdge].sort(),['-14,-4','-14,-5','-15,-4','-15,-5'],'An existing edge chunk keeps the complete warehouse');
const highView=new Set();
addScenicLandmarkChunks(highView,{x:189.5,y:66,z:106.5},CHUNK);
assert.deepEqual(highView,parkView,'The park is also complete from a high city viewpoint');
const streetJingan=new Set(),airJingan=new Set(),beyondJingan=new Set(),airPriority=new Set();
addScenicLandmarkChunks(streetJingan,{x:-188,y:26,z:-15},CHUNK);
addScenicLandmarkChunks(airJingan,{x:-188,y:60,z:-15},CHUNK,airPriority);
addScenicLandmarkChunks(beyondJingan,{x:-177,y:60,z:-15},CHUNK);
const templeTiles=set=>[...set].filter(key=>{
 const [x,z]=key.split(',').map(Number);
 return x>=-21&&x<=-18&&z>=-3&&z<=0;
});
assert.equal(templeTiles(streetJingan).length,0,'Jingan keeps the ground-level request range');
assert.equal(templeTiles(airJingan).length,16,'The overhead approach requests both edges of the temple');
assert.deepEqual([...airPriority].sort(),templeTiles(airJingan).sort(),'Only the temple footprint receives elevated approach priority');
assert.equal(templeTiles(beyondJingan).length,0,'The extra elevated request remains bounded');
console.log('PASS: Pudong waterfront and park walking routes, safe map destinations, park lakes and sky race, bridge tower placement and bounded terrain prefetch.');
