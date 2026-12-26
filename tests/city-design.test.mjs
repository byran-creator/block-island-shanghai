import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {VoxelWorld,overlaps,LANDMARKS,WORLD_MIN,SIZE} from '../game/world.js';
import {ALL_BUILDINGS,DENSE_BUILDINGS,BUND_STREETS,NANJING_WEST,ROADS,WEST_ROADS,promenadeX,roadX,buildShell,roadContains} from '../game/city-layout.js';
import {XINTIANDI} from '../game/xintiandi-layout.js';
import {WUKANG,PUXI_RESIDENCES,WUKANG_HOUSES,WUKANG_SHOPS,wukangTreeTile} from '../game/wukang-layout.js';
import {FUXING_PARK} from '../game/puxi-south-layout.js';
import {SIHANG} from '../game/sihang-layout.js';
import {JINGAN,JINGAN_AVENUE_TREES,JINGAN_HALLS,JINGAN_OFFICES,JINGAN_TOWER} from '../game/jingan-layout.js';
import {createJinganNight} from '../game/jingan-night.js';
import {NANJING_WEST as NANJING_WEST_DISTRICT,nanjingWestTile} from '../game/nanjing-west-layout.js';
import {BEIJING_EAST_NORTH_LANES,BEIJING_EAST_SOUTH_LANES,beijingEastQuay,beijingEastTile} from '../game/beijing-east-layout.js';
import {JIUJIANG_HANKOU_PASSAGES,HANKOU_SOUTH_PASSAGES,jiujiangHankouTile} from '../game/jiujiang-hankou-layout.js';
import {TRAVEL_POINTS,safeLanding,mapPosition,mapHit,MAP_VIEW_DEPTH,MAP_VIEW_MIN_Z} from '../game/map-travel.js';
import {layoutCityMapLabels} from '../game/city-map-labels.js';
import {shopSignAnchor,shopPlaqueHalfWidth} from '../game/shop-sign-layout.js';
import {riverCenter,riverWestEdge,riverEastEdge,BRIDGES,migrateWestBankPoint} from '../game/shanghai-map.js';
import {inSuzhou,suzhouCenter,suzhouHalfWidth,SUZHOU_WEST,WAIBAIDU} from '../game/waibaidu-layout.js';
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
// Updated after widening Nanjing East Road metro exits #1/#4 to full 2-voxel clearances (z=61..62, 70..71).
assert.equal(createHash('sha256').update(Uint8Array.from(nanjingBlocks)).digest('hex'),'d5374816190fcb03a31a1278f3d519d3fbff85693a244b89f109a8f71b69e49c','Pedestrian paving and both rows of Nanjing Road shopfronts match the layout');
const nanjingShops=DENSE_BUILDINGS.filter(b=>b.id.startsWith('nanjing-'));
assert.equal(nanjingShops.filter(b=>b.z<nanjing.z).length,11);
assert.equal(nanjingShops.filter(b=>b.z>nanjing.z).length,11);
assert.equal(nanjingShops.find(b=>b.name.startsWith('永安百货')).z,nanjing.z-11);
assert(WEST_ROADS.every(r=>r.samples.every(p=>!inSuzhou(p.x,p.z)&&(r.id.startsWith('jingan-')||p.z>=0))),'Keep streets on solid ground south of Suzhou Creek');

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
for(const [x,z] of [[-158,169],[-158,195],[-176,190],[-166,137],[-166,129],[-137,137],[-165,152],[-137,152],[-225,162],[-245,150],[-244,134],[-245,114],[-245,90],[-245,105],[-221,138],[-105,66],toCell(LANDMARKS.yuyuan),toCell(FUXING_PARK.arrival)]){
 assert(cells.has(x+','+z),'The old site, additional Xintiandi lanes, station approach, Nanjing Road and Yuyuan are connected on foot');
}
const jiujiangWest=WEST_ROADS.find(r=>r.id==='west-jiujiang'),hankouWest=WEST_ROADS.find(r=>r.id==='west-hankou');
for(const [columns,from,to] of [[JIUJIANG_HANKOU_PASSAGES,jiujiangWest.az,hankouWest.az],[HANKOU_SOUTH_PASSAGES,hankouWest.az,140]]){
 for(const x of columns)for(let z=from;z<=to;z++){
  assert(world.get(x,25,z)&&!overlaps(world,x+.5,26,z+.5,.36),'The lanes between the south-side streets remain connected');
 }
}
for(const [x,z,walkZ] of [[-155,93,95],[-159,105,103],[-98,120,122],[-98,133,131]]){
 assert(overlaps(world,x+.5,26,z+.5),'The frontage has solid collision');
 assert.equal(jiujiangHankouTile(x,28,z,world.get(x,28,z)),26);
 assert(world.get(x,25,walkZ)&&!overlaps(world,x+.5,26,walkZ+.5,.36),'Leave the sidewalk clear in front of each row');
}
assert.equal(world.get(-133,38,105),6,'The former banking street has a stone parapet');
assert.equal(world.get(-82,39,120),8,'The press row has its own stepped brick gable');
assert.equal(world.get(-156,33,93),6,'Bank frontages have pale stone pilasters');
assert.equal(world.get(-104,38,121),6,'Press shops also get a street-facing stepped gable outside the anchor block');
assert.equal(world.get(-66,30,161),4,'The bookshop row has lower display canopies');
assert.equal(jiujiangHankouTile(-66,28,160,world.get(-66,28,160)),27,'The book lane has book displays');
for(const x of [22,32,43]){
 assert.equal(jiujiangHankouTile(x,28,160,world.get(x,28,160)),27,'The east end has a book-lane frontage on the north side');
 assert(!overlaps(world,x+.5,26,162.5,.36),'The sidewalk in front of the new frontage remains open');
}
for(const x of [22,33,46]){
 assert.equal(jiujiangHankouTile(x,28,168,world.get(x,28,168)),27,'The south side of the east book lane also has a real frontage');
 assert(!overlaps(world,x+.5,26,166.5,.36),'Keep the south sidewalk open');
}
for(let z=164;z<=186;z++)assert(world.get(39,25,z)&&!overlaps(world,39.5,26,z+.5,.36),'Retain the north–south lane toward the island bridge');
for(let x=-116;x<=48;x++)assert(world.get(x,25,164)&&!overlaps(world,x+.5,26,164.5,.36),'The new lane remains open end to end');
for(const x of HANKOU_SOUTH_PASSAGES)for(let z=140;z<=165;z++){
 assert(world.get(x,25,z)&&!overlaps(world,x+.5,26,z+.5,.36),'Keep the book lane connected to Hankou Road');
}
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
assert.equal(world.get(-225,26,116),8,'The courtyard continues into the empty northern parcel');
assert.equal(world.get(-252,30,91),8,'Additional villas define the western street frontage');
assert.equal(world.get(-226,26,103),8,'The opposite side gains residential frontage');
assert(ALL_BUILDINGS.some(b=>b.id==='west-infill--228-80'),'Keep the existing tower beyond the infilled parcel');
const park=TRAVEL_POINTS.find(p=>p.id==='fuxingPark'),parkPin=mapPosition(park,800);
assert.deepEqual(safeLanding(world,park),{...FUXING_PARK.arrival,id:'fuxingPark'});

const memorial=TRAVEL_POINTS.find(p=>p.id==='sihang');
assert.deepEqual(safeLanding(world,memorial),{...SIHANG.arrival,id:'sihang'});
assert(mapLabels.some(label=>label.name==='四行仓库'));
const walk=[[-206,14]],walked=new Set(['-206,14']);
for(const [x,z] of walk)for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1]]){
 const a=x+dx,b=z+dz,key=a+','+b;
 if(a<-245||a>-185||b<-76||b>16||walked.has(key)||!world.get(a,25,b)||overlaps(world,a+.5,26,b+.5))continue;
 walked.add(key);walk.push([a,b]);
}
for(const point of [[SIHANG.bridge.x,-31],toCell(memorial),[-226,-66],[-219,-50]]){
 assert(walked.has(point.join(',')),'The river crossing, memorial square and both entries connect on foot');
}
const {west,south}=SIHANG.warehouse;
assert(world.protected(west,42,-63)&&!world.get(west,42,-63)&&world.get(west+1,42,-63)===8,'The west wall has a protected shallow recess');
assert(!world.get(-219,26,south)&&world.get(-222,30,south),'The south elevation has a distinct public entry and pilasters');
assert(SIHANG.bridge.x>SIHANG.warehouse.east,'The warehouse sits on the west side of the north bridgehead');
for(let x=-240;x<west;x++)assert(!overlaps(world,x+.5,26,-65.5),'The square has an unobstructed approach to the west elevation');
assert(!world.get(-250,29,-65)&&world.get(-262,29,-93),'The ordinary office is set back to clear the memorial square');
assert(!world.get(-234,29,-78)&&world.get(-234,29,-86),'The northwest side of the viewing square stays open');
const rearBuilding=ALL_BUILDINGS.find(b=>b.id==='bund-infill-tight--207--92');
assert(rearBuilding?.z<-105&&!world.get(-210,33,-91),'The rear building is set north of the memorial sightline');
assert.equal(mapHit(parkPin.x,parkPin.y,800).id,'fuxingPark');
assert(mapLabels.some(label=>label.name==='复兴公园'));
for(let z=212;z<=245;z++)assert(world.get(-229,25,z)&&!overlaps(world,-228.5,26,z+.5),'Park entrances and central walk are continuous');
assert.equal(world.get(-197,27,225),0,'The southern residential lobby is hollow');
assert.equal(world.get(-187,27,225),8,'The new residential facade has solid collision');
assert.equal(world.surfaceAt(-190,322),26,'The southernmost block is supported by mainland terrain');
assert.equal(world.get(-220,25,231),11,'The formal garden has a shallow stone-edged water basin');
assert.equal(world.get(-222,27,231),9,'The fountain has a visible stone centerpiece');
let roseCells=0;
for(let x=-243;x<=-216;x++)for(let z=221;z<=242;z++)if(world.get(x,25,z)===10)roseCells++;
assert(roseCells>=45,'The mirrored parterres contain substantial planted areas');
const jingan=TRAVEL_POINTS.find(p=>p.id==='jingan'),jinganPin=mapPosition(jingan,800);
assert.deepEqual(safeLanding(world,jingan),{...JINGAN.arrival,id:'jingan'});
assert.equal(mapHit(jinganPin.x,jinganPin.y,800).id,'jingan');
assert(mapLabels.some(label=>label.name==='静安寺'&&label.font===25));
const exhibition=TRAVEL_POINTS.find(p=>p.id==='exhibition'),exhibitionPin=mapPosition(exhibition,800);
assert.deepEqual(safeLanding(world,exhibition),{...NANJING_WEST_DISTRICT.arrival,id:'exhibition'});
assert.equal(mapHit(exhibitionPin.x,exhibitionPin.y,800).id,'exhibition');
assert(mapLabels.some(label=>label.name==='上海展览中心'));
for(let z=18;z<=38;z++){
 assert(world.get(-268,25,z)&&!overlaps(world,-267.5,26,z+.5),'Walk from the avenue through the exhibition portico');
}
assert.equal(world.get(-268,58,36),7,'The spire is built above the hall');
assert(overlaps(world,-273.5,26,29.5),'The portico columns are solid');
for(const [door,display] of [[-258,-260],[-241,-243],[-222,-225]]){
 assert(!overlaps(world,door+.5,26,7.5),'Every commercial frontage has an open entrance');
 assert(overlaps(world,display+.5,26,7.5),'Display windows have solid storefront collision');
 assert.equal(nanjingWestTile(display,28,7,world.get(display,28,7)),26);
}
for(let z=JINGAN.temple.minZ+6;z<=Math.floor(JINGAN.arrival.z)+4;z++){
 assert(world.get(-304,25,z)&&!overlaps(world,-303.5,26,z+.5),'The temple axis stays open from the street to the rear hall');
}
const avenue=WEST_ROADS.find(r=>r.id==='jingan-nanjing-west'),junction=WEST_ROADS.find(r=>r.id==='west-xizang-middle');
assert(avenue.bx===junction.ax&&avenue.az===avenue.bz&&avenue.bz===junction.az,'The straight avenue reaches the existing eastern junction');
for(let x=avenue.ax;x<=avenue.bx;x++)for(let z=avenue.az-2;z<=avenue.az+2;z++){
 assert.equal(world.get(x,25,z),3,'Every lane stays paved along the straight avenue');
 assert(!overlaps(world,x+.5,26,z+.5,.34),'The full street is clear of buildings and tree trunks');
}
const eastAvenue=WEST_ROADS.find(r=>r.id==='west-beijing');
for(let x=eastAvenue.ax+6;x<=eastAvenue.bx-17;x++){
 for(const z of [9,10,18,19]){
  assert(world.get(x,25,z)&&!overlaps(world,x+.5,26,z+.5,.36),'Both Beijing East Road sidewalks stay walkable');
 }
 for(let z=12;z<=16;z++){
  assert.equal(world.get(x,25,z),3);
  assert(!overlaps(world,x+.5,26,z+.5,.36),'The new shopfronts stay out of the driving lanes');
 }
}
for(const x of BEIJING_EAST_NORTH_LANES)for(let z=beijingEastQuay(x);z<=10;z++){
 assert.equal(world.get(x,25,z),9);
 assert(!overlaps(world,x+.5,26,z+.5,.36),'The shop row leaves open access to the creek');
}
for(const x of BEIJING_EAST_SOUTH_LANES)for(let z=18;z<=39;z++){
 assert(world.get(x,25,z)&&!overlaps(world,x+.5,26,z+.5,.36),'Keep the southern block passages open');
}
for(const [x,z] of [[-192,7],[-197,21]]){
 assert(overlaps(world,x+.5,26,z+.5),'Shopfronts are solid at foot level');
 assert.equal(world.get(x,28,z),11);
 assert.equal(beijingEastTile(x,28,z,11),26);
}
for(const x of [-320,-311,-297,-288])assert.equal(world.get(x,26,avenue.az-4),0,'The four trees on the temple frontage are gone');
for(const z of [avenue.az-4,avenue.az+5]){
 assert(JINGAN_AVENUE_TREES.some(([x,row])=>x>=junction.ax-6&&z===row),'Both tree rows reach the eastern junction');
 assert.equal(world.get(junction.ax-6,26,z),4);
}
for(const [x,z] of [[-255,26],[-235,30]])assert(ALL_BUILDINGS.some(b=>b.id===`west-infill-${x}-${z}`&&b.x===x&&b.z===z),'Keep both existing corner buildings in place');
for(const {x,z,roof} of JINGAN_HALLS)assert.equal(world.get(x,roof,z),7,'Every temple building keeps its gold roof');
assert.equal(world.get(JINGAN_TOWER.x,55,JINGAN_TOWER.z),7,'The gilded tower rises above the rear hall');
for(const {x,z,height} of JINGAN_OFFICES)assert.equal(world.get(x,25+height,z),9,'Both anchor shops and the stepped office skyline are constructed');
const rearOffice=JINGAN_OFFICES.find(office=>office.style==='ribbon');
const rearX=rearOffice.x-rearOffice.rx,rearZ=rearOffice.z-rearOffice.rz;
assert.equal(world.get(rearX,29,rearZ),9,'The modern office keeps its podium within the relocated plot');
assert.equal(world.get(rearX,48,rearZ),0,'The tower above the podium has chamfered, recessed corners');
for(let x=rearX;x<=rearOffice.x+rearOffice.rx;x++){
 assert(rearZ-suzhouCenter(x)-suzhouHalfWidth(x)>=2,'The relocated tower leaves space for the river walk');
}
assert(suzhouCenter(-280)<suzhouCenter(-308)&&suzhouCenter(-308)>suzhouCenter(-333),'The upper reach has bends in both directions');
assert.equal(suzhouHalfWidth(-300),6.5);
assert.equal(suzhouHalfWidth(WAIBAIDU.x),9);
assert.equal(suzhouCenter(WAIBAIDU.x),-21+.035*(WAIBAIDU.x-62));
for(let x=SUZHOU_WEST.start;x<SUZHOU_WEST.join;x++){
 const z=Math.round(suzhouCenter(x));
 assert(world.get(x,14,z)&&!world.get(x,23,z)&&world.surfaceAt(x,z)<22,'The western channel remains connected under the bridge');
}
for(let z=-84;z<=-33;z++)assert(world.get(-326,25,z)&&!overlaps(world,-325.5,26,z+.5),'The new bridge connects both quays on foot');
assert(world.get(-328,26,Math.round(suzhouCenter(-328))),'The bridge has a collision rail over the water');
for(const side of [-1,1]){
 const x=-291,edge=Math.round(suzhouCenter(x)+side*suzhouHalfWidth(x));
 assert(Array.from({length:13},(_,i)=>edge+side*i).some(z=>world.get(x,29,z)), 'Buildings line both banks near the quay');
}
const jinganLights=createJinganNight(new THREE.Group(),world);
assert(!jinganLights.visible&&jinganLights.children.length<=4,'District lighting has a bounded daylight-hidden rendering cost');
assert(!jinganLights.children.some(node=>node.isLight));
assert.equal(jinganLights.children.find(node=>node.isPoints).geometry.attributes.position.count,2204);
assert.equal(world.get(-198,36,123),3,'An additional pitched-roof row stands behind Taicang Road');
assert.equal(wukangTreeTile(-242,26,173,4),15,'Plane bark maps only to tree wood');
assert.equal(wukangTreeTile(-322,26,107,4),undefined,'The cafe wood keeps its original texture');
const {x:bowX,z:bowZ}=WUKANG.mansion.bow;
assert.equal(world.get(bowX-1,48,bowZ+6),0,'The ship bow tapers to the north and south street edges');
assert.equal(world.get(bowX,48,bowZ),8,'The east-facing red-brick bow is present above the arcade');
assert(world.get(bowX-4,61,bowZ-1),'The stone cornice encloses the top floor');
assert(!overlaps(world,bowX-11.5,26,bowZ+3.5),'The public arcade below the mansion is walkable');
assert.equal(world.surfaceAt(-330,-35),26,'The former west edge supports the Jing’an district');
assert(world.surfaceAt(-330,-120)<22,'West of the old mainland, land ends north of the new district');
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
assert(Math.abs(crossStreet.az-(bowZ+.5))<=1,'The Huaihai approach faces the bow head on');
for(let x=bowX+2;x<=-260;x++)assert(!world.get(x,42,bowZ),'The facade is visible directly along the road axis');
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
