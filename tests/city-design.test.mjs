import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {VoxelWorld,overlaps,LANDMARKS,WORLD_MIN,SIZE} from '../game/world.js';
import {ALL_BUILDINGS,DENSE_BUILDINGS,BUND_STREETS,NANJING_WEST,ROADS,WEST_ROADS,promenadeX,roadX,buildShell,roadContains} from '../game/city-layout.js';
import {XINTIANDI} from '../game/xintiandi-layout.js';
import {WUKANG,PUXI_RESIDENCES,WUKANG_HOUSES,WUKANG_SHOPS,wukangTreeTile} from '../game/wukang-layout.js';
import {TRAVEL_POINTS,safeLanding,mapPosition,mapHit,MAP_VIEW_DEPTH,MAP_VIEW_MIN_Z} from '../game/map-travel.js';
import {layoutCityMapLabels} from '../game/city-map-labels.js';
import {shopSignAnchor,shopPlaqueHalfWidth} from '../game/shop-sign-layout.js';
import {riverCenter,riverWestEdge,riverEastEdge,BRIDGES,migrateWestBankPoint} from '../game/shanghai-map.js';
import {inSuzhou} from '../game/waibaidu-layout.js';
import {buildingStyle} from '../game/city-architecture.js';
import {windowLightGroup,lightGroupVisible} from '../game/city-lighting.js';
import {migrateWestBankSave} from '../game/city-migration.js';
import * as THREE from '../game/three.module.js';
import {createBund} from '../game/bund.js';
const world=new VoxelWorld();
const nanjing=BUND_STREETS.find(s=>s.id==='nanjing');
const nanjingBlocks=[];
for(let z=nanjing.z-14;z<=nanjing.z+14;z++)for(let x=NANJING_WEST;x<=Math.floor(roadX(nanjing.z)-4);x++){
 for(let y=25;y<=48;y++)nanjingBlocks.push(world.get(x,y,z));
}
// Captured on 7e01127, before the western roads cut the north shopfronts.
assert.equal(createHash('sha256').update(Uint8Array.from(nanjingBlocks)).digest('hex'),'18690f16af0fc6e6e28caccf19a2fc965b94e735279545b43b43235f0d319448','Pedestrian paving and both rows of Nanjing Road shopfronts match the original layout');
const nanjingShops=DENSE_BUILDINGS.filter(b=>b.id.startsWith('nanjing-'));
assert.equal(nanjingShops.filter(b=>b.z<nanjing.z).length,11);
assert.equal(nanjingShops.filter(b=>b.z>nanjing.z).length,11);
assert.equal(nanjingShops.find(b=>b.name.startsWith('永安百货')).z,nanjing.z-11);
assert(WEST_ROADS.every(r=>r.samples.every(p=>p.z>=0&&!inSuzhou(p.x,p.z))),'Keep western additions on the south bank of Suzhou Creek');

const destination=TRAVEL_POINTS.find(p=>p.id==='xintiandi');
assert(destination&&safeLanding(world,destination),'Xingye Road has a safe landing');
const pin=mapPosition(destination,800);
assert.equal(mapHit(pin.x,pin.y,800).id,'xintiandi');
const mapLabels=layoutCityMapLabels({measureText(text){return {width:text.length*parseInt(this.font.split(' ')[1],10)};}},v=>(v-WORLD_MIN)*800/SIZE,800,v=>(v-MAP_VIEW_MIN_Z)*800/SIZE,MAP_VIEW_DEPTH*800/SIZE);
assert(mapLabels.some(label=>label.name==='中共一大会址'&&label.font===25));
const b=XINTIANDI.bounds,f=XINTIANDI.facade;
for(let x=b.minX;x<=b.maxX;x++)for(let z=b.minZ;z<=b.maxZ;z++)assert(!roadContains(x,z),'The district does not touch an existing traffic route');
assert.equal(world.get(f.entryX,26,f.frontZ),0);
assert.equal(world.get(-170,26,f.frontZ),4,'Neighboring black doors retain their solid faces');
assert.equal(world.get(-158,39,169),3,'The original site has a pitched roof');
const toCell=p=>[Math.floor(p.x),Math.floor(p.z)];
const accessible=[toCell(destination)],cells=new Set([accessible[0].join(',')]);
for(const [x,z] of accessible){
 for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1]]){
  const nx=x+dx,nz=z+dz,key=nx+','+nz;
  if(nx<-268||nx>-35||nz<64||nz>223||cells.has(key)||!world.get(nx,25,nz)||overlaps(world,nx+.5,26,nz+.5))continue;
  cells.add(key);accessible.push([nx,nz]);
 }
}
for(const [x,z] of [[-158,169],[-158,195],[-176,190],[-166,137],[-137,137],[-165,152],[-137,152],[-225,162],[-245,150],[-244,134],[-221,138],[-105,66],toCell(LANDMARKS.yuyuan)]){
 assert(cells.has(x+','+z),'The old site, additional Xintiandi lanes, station approach, Nanjing Road and Yuyuan are connected on foot');
}
const jiujiangWest=WEST_ROADS.find(r=>r.id==='west-jiujiang'),hankouWest=WEST_ROADS.find(r=>r.id==='west-hankou');
assert.equal(hankouWest.az-jiujiangWest.az,27);
const betweenRoads=ALL_BUILDINGS.filter(b=>b.id.startsWith('hankou-infill-'));
assert(betweenRoads.length>=3&&betweenRoads.every(b=>b.z-b.rz>jiujiangWest.az+5&&b.z+b.rz<hankouWest.az-5),'The block has a real row of buildings between its road setbacks');
for(const r of WEST_ROADS)for(let i=0;i<r.samples.length;i+=4){
 const p=r.samples[i];
 for(const lane of [-2,0,2]){
  const x=p.x+.5+(r.ax===r.bx?lane:0),z=p.z+.5+(r.az===r.bz?lane:0);
  assert.equal(world.get(Math.floor(x),25,Math.floor(z)),3,r.id+' has continuous pavement in both lanes');
  assert(!overlaps(world,x,26,z,.34),r.id+' has no building across the roadway');
 }
}
for(let x=-246;x<=-243;x++)for(let z=184;z<=189;z++){
 assert(world.get(x,25,z)&&!overlaps(world,x+.5,26,z+.5)&&!roadContains(x,z),'Shanghai Library station retains an unobstructed approach');
}
const wukang=TRAVEL_POINTS.find(p=>p.id==='wukang'),wukangPin=mapPosition(wukang,800);
assert.deepEqual(safeLanding(world,wukang),wukang,'The plaza is a clear Wukang arrival point');
assert.equal(mapHit(wukangPin.x,wukangPin.y,800).id,'wukang');
assert(mapLabels.some(label=>label.name==='武康大楼'));
const court=TRAVEL_POINTS.find(p=>p.id==='puxiResidences'),courtPin=mapPosition(court,800);
assert.deepEqual(safeLanding(world,court),{...PUXI_RESIDENCES.arrival,id:'puxiResidences'});
assert.equal(mapHit(courtPin.x,courtPin.y,800).id,'puxiResidences');
assert(mapLabels.some(label=>label.name==='衡复里'));
assert.equal(world.get(-263,26,131),8,'The residential yard has a brick building on its west side');
assert.equal(wukangTreeTile(-242,26,173,4),15,'Plane bark maps only to tree wood');
assert.equal(wukangTreeTile(-322,26,107,4),undefined,'The cafe wood keeps its original texture');
assert.equal(world.get(-294,48,175),0,'The ship bow tapers to the north and south street edges');
assert.equal(world.get(-293,48,169),8,'The east-facing red-brick bow is present above the arcade');
assert(world.get(-297,61,168),'The stone cornice encloses the top floor');
assert(!overlaps(world,-304.5,26,172.5),'The public arcade below the mansion is walkable');
assert(world.surfaceAt(-330,-35)<22,'West of the old mainland, undeveloped water stays water');
for(const house of WUKANG_HOUSES.filter(h=>h.shop)){
 const front=house.x+house.rx*house.face;
 for(let x=Math.min(front+house.face*3,house.x);x<=Math.max(front+house.face*3,house.x);x++){
  assert(world.get(x,25,house.z)&&!overlaps(world,x+.5,26,house.z+.5),house.shop+' is walkable from its entrance to the keeper');
 }
 const shop=WUKANG_SHOPS[house.shop];
 assert(shop.keeper&&shop.intro&&shop.answer);
}
const promenadeRoad=ROADS.find(r=>r.id==='wukang-road');
assert.equal(promenadeRoad.width,3.5);
assert(promenadeRoad.samples.at(-1).z<=48);
for(let i=0;i<promenadeRoad.samples.length;i+=2){
 const p=promenadeRoad.samples[i],q=promenadeRoad.samples[i+1]??promenadeRoad.samples[i-1],dx=q.x-p.x,dz=q.z-p.z,len=Math.hypot(dx,dz);
 for(const off of [-2.15,0,2.15]){
  const x=p.x+.5+off*dz/len,z=p.z+.5-off*dx/len;
  assert.equal(world.get(Math.floor(x),25,Math.floor(z)),3,'The tree-lined street has continuous asphalt');
  assert(!overlaps(world,x,26,z,.38),'Keep the plane-tree trunks out of the driving lane');
 }
}
const crossStreet=WEST_ROADS.find(r=>r.id==='west-huaihai'),madang=WEST_ROADS.find(r=>r.id==='west-madang');
assert.equal(crossStreet.bx,madang.ax);
assert(crossStreet.bz>=madang.az&&crossStreet.bz<=madang.bz);
const [junctionX,junctionZ]=WUKANG.road[0];
assert(junctionX>=crossStreet.ax&&junctionX<=crossStreet.bx&&junctionZ===crossStreet.az);
assert.equal(world.get(-242,26,173),4,'Plane trees line the connector north of its road');
assert.equal(world.get(-248,26,186),4,'Plane trees also line the south pavement');
// Check the entire excavated strip, not just the old channel's center.
for(let z=-140;z<=234;z++){
 if(z>=187&&z<=213)continue; // Raised bridge approaches and pylons.
 const west=Math.ceil(riverWestEdge(z)),east=Math.floor(riverEastEdge(z));
 assert(east-west+1>=83,'River must be visibly wider than the old 18–19 voxel channel');
 for(let x=west;x<riverCenter(z)-9;x++){
  if(BRIDGES.some(b=>b.samples.some(p=>Math.abs(x-p.x)<=b.width+1&&Math.abs(z-p.z)<=b.width+1)))continue;
  for(let y=18;y<=25;y++)assert.equal(world.get(x,y,z),0,`New river strip obstructed at ${x},${y},${z}`);
 }
 const p=promenadeX(z);if(inSuzhou(Math.floor(p-4.5),z))continue; // New Suzhou mouth: walk across Waibaidu instead.
 assert(!overlaps(world,p-5+.5,26,z+.5)&&overlaps(world,p-5+.5,25.9,z+.5),'West-bank promenade must remain supported and walkable');
}
// Old promenade saves follow the west shore and remain on dry land.
for(const z of [28,60,84,108]){const point={x:Math.round(riverCenter(z)-12)-10.5,z:z+.5};migrateWestBankPoint(point);const x=point.x;assert(!overlaps(world,x,26,z+.5)&&overlaps(world,x,25.9,z+.5));}
// Compare actual generated silhouettes/materials, without moving any plot coordinates.
function shellSignature(b){const cells=new Map(),w={set(x,y,z,id){cells.set(`${x-b.x},${y},${z-b.z}`,id);},fill(x,y,z,xx,yy,zz,id){for(let a=x;a<=xx;a++)for(let c=z;c<=zz;c++)for(let level=y;level<=yy;level++)this.set(a,level,c,id);}};buildShell(w,b);return [...cells].filter(([,id])=>id).map(([key,id])=>key+':'+id).join(';');}
for(const bank of ['west','east']){
 const blocks=ALL_BUILDINGS.filter(b=>b.bank===bank&&/back|infill|front/.test(b.id));
 const sample=blocks.filter(b=>b.rx===5&&b.rz===5).slice(0,25);
 assert(new Set(sample.map(b=>shellSignature({...b,h:24}))).size>=10,`${bank}: repeated generated building shells at the same height`);
 assert(blocks.some(b=>buildingStyle(b).form==='setback'||buildingStyle(b).form==='terrace'));
}
const historic=ALL_BUILDINGS.filter(b=>b.bank==='west'&&/back|infill/.test(b.id)&&b.kind!=='glass');
assert(historic.some(b=>buildingStyle(b).height<=10),'Rear streets need low-rise buildings among the taller blocks');
const rear=ALL_BUILDINGS.filter(b=>b.bank==='west'&&/back|infill/.test(b.id));
const mean=bs=>bs.reduce((n,b)=>n+buildingStyle(b).height,0)/bs.length;
assert(Math.abs(mean(rear.filter(b=>b.z<0))-mean(rear.filter(b=>b.z>=0)))<6,'North and south rear blocks must not split into high-rise and low-rise halves');
for(const north of [true,false])assert(rear.some(b=>(b.z<0)===north&&buildingStyle(b).height>=30));
for(const id of ['ifc-mall','jinmao-podium','swfc-podium','pudong-infill-southeast-1','pudong-infill-southeast-2'])assert(ALL_BUILDINGS.some(b=>b.id===id));
// Test a full old snapshot: construction and chest contents follow the translated shore.
const old={mapRevision:7,pos:{x:32.5,y:26,z:84.5},edits:[['-149,26,-50',7],['260,26,110',4],['45,26,329',7]],life:{furniture:[{type:'chest',x:32.5,y:26,z:84.5,storage:{7:23}}],home:{x:32.5,y:26,z:84.5}}};
const moved=migrateWestBankSave(old);assert.equal(old.pos.x,32.5);assert.equal(moved.pos.x,-23.5);assert.equal(moved.life.home.x,-23.5);assert.equal(moved.life.furniture[0].storage[7],23);assert.deepEqual(moved.edits,[['-205,26,-50',7],['260,26,110',4],['45,26,329',7]]);
assert.equal(migrateWestBankSave({...moved,mapRevision:11}).pos.x,-23.5,'Current saves must not migrate twice');
for(const kind of ['glass','hotel','mall','brick']){
 const groups=Array.from({length:400},(_,i)=>windowLightGroup({id:'test-'+kind,kind,bank:kind==='brick'?'west':'east'},Math.floor(i/10),i%10,'x:1'));
 assert.deepEqual(groups,Array.from({length:400},(_,i)=>windowLightGroup({id:'test-'+kind,kind,bank:kind==='brick'?'west':'east'},Math.floor(i/10),i%10,'x:1')));
 assert(groups.every(g=>!lightGroupVisible(g,false,140)));
 const evening=groups.filter(g=>lightGroupVisible(g,true,140)).length,late=groups.filter(g=>lightGroupVisible(g,true,200)).length;
 assert(evening>60&&evening<320,`${kind}: night windows should have both lit and dark rooms`);assert(late<evening,`${kind}: occupancy should fall after midnight`);
}
const shoppingBuilding={id:'nanjing-test',kind:'baroque',bank:'west',entranceSide:1};
const shoppingGroups=Array.from({length:400},(_,i)=>windowLightGroup(shoppingBuilding,5,i,'z:1:5')),backGroups=Array.from({length:400},(_,i)=>windowLightGroup(shoppingBuilding,5,i,'z:-1:-5'));
for(const [floor,face]of [[9,'z:1:5'],[5,'z:-1:-5'],[5,'x:1:5']])assert(windowLightGroup(shoppingBuilding,floor,1,face).startsWith('home:'),'Upper floors and non-shopping faces retain residential occupancy');
const litAt=t=>shoppingGroups.filter(g=>lightGroupVisible(g,true,t)).length;
assert(litAt(165)>backGroups.filter(g=>lightGroupVisible(g,true,165)).length,'Trading floors need more occupied windows than back-of-building rooms');
assert(litAt(165)>litAt(200)&&litAt(140)<400,'Trading floors quieten after midnight without an identical all-lit grid');
assert(shoppingGroups.every(g=>!lightGroupVisible(g,false,36)));
// Exercise real static batching: dark windows must not join a globally visible night batch.
const savedDocument=globalThis.document;
globalThis.document={createElement:()=>({getContext:()=>({fillRect(){},clearRect(){},save(){},restore(){},translate(){},scale(){},rotate(){},fill(){},closePath(){},fillText(){},beginPath(){},arc(){},stroke(){},moveTo(){},lineTo(){}})})};
try{
 const scene=new THREE.Scene(),civil=createBund({scene,world,getPos:()=>({x:0,y:26,z:84})});
 const example=DENSE_BUILDINGS.find(b=>b.id==='nanjing-infill-1--113'),anchor=shopSignAnchor(example,31),gap=shopPlaqueHalfWidth(example,anchor.width);let checked=0;
 for(const mesh of civil.windows){const p=mesh.geometry.attributes.position;for(let i=0;i+3<p.count;i+=4){let x=0,y=0,z=0;for(let j=0;j<4;j++){x+=p.getX(i+j);y+=p.getY(i+j);z+=p.getZ(i+j);}x/=4;y/=4;z/=4;if(Math.abs(y-31)<.01&&Math.abs(z-(anchor.z+example.entranceSide*.125))<.02&&Math.abs(x-(example.x+.5))<example.rx){assert(Math.abs(x-anchor.x)>=gap+.4,'Upper shop window must not sit behind its plaque');checked++;}}}
 assert(checked>0,'The photographed storefront retains visible windows beside its sign');
 const bounce=new Set();scene.traverse(o=>{if(o.material?.name==='nanjing-stone-bounce')bounce.add(o.material);});
 assert(bounce.size>0&&bounce.size<16,'Shopping bounce must reuse a small set of stone materials');
 assert([...bounce].every(m=>m.map===m.emissiveMap),'Bounce keeps the existing stone texture');
 const groundMaterials=new Set();scene.traverse(o=>{if(o.material?.name==='nanjing-stone-bounce'&&o.geometry?.attributes.position){const p=o.geometry.attributes.position;for(let i=0;i<p.count;i++)if(p.getY(i)>=26&&p.getY(i)<=30){groundMaterials.add(o.material);break;}}});
 assert(groundMaterials.size>0,'Ground-floor shopping walls participate in the night glow');
 const shoppingWash=civil.goldSurfaces.filter(m=>m.material?.name==='nanjing-facade-wash');assert.equal(shoppingWash.length,1,'Street-facing wash remains one merged draw batch');assert(shoppingWash[0].material.transparent&&!shoppingWash[0].material.depthWrite,'Night wash keeps the underlying facade visible');
 assert(civil.windows.length<130,'Occupancy batching must keep draw calls bounded');
 assert(civil.windows.every(m=>m.parent===scene),'Night visibility must control the actual merged meshes');
 civil.tick(0,{night:true,dayClock:140});assert(civil.windows.some(m=>m.visible)&&civil.windows.some(m=>!m.visible));
 assert([...bounce].every(m=>m.emissiveIntensity===.36));
 assert(shoppingWash[0].visible,'Shopping facade wash is on at night');
 const roomCount=()=>civil.windows.filter(m=>m.visible).reduce((n,m)=>n+m.geometry.attributes.position.count/4,0),evening=roomCount();
 civil.tick(0,{night:true,dayClock:200});assert(roomCount()<evening);
 civil.tick(0,{night:false,dayClock:36});assert(civil.windows.every(m=>!m.visible));
 assert([...bounce].every(m=>m.emissiveIntensity===0),'Night bounce must be completely off in daylight');
 assert(!shoppingWash[0].visible,'Shopping facade wash is off in daylight');
}finally{globalThis.document=savedDocument;}
console.log('PASS: broad navigable river, shore/save migration, southeast infill, balanced Bund massing, sparse stable night occupancy and real merged-mesh visibility.');
