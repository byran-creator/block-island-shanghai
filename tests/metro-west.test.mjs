import assert from 'node:assert/strict';
import * as THREE from '../game/three.module.js';
import {createMetroNetwork} from '../game/metro-network.js';
import {CENTURY_PARK_STATION,metroInterior,metroRampFloor} from '../game/metro-layout.js';
import {VoxelWorld,LANDMARKS,overlaps} from '../game/world.js';
import {TRAVEL_POINTS,safeLanding} from '../game/map-travel.js';
import {roadContains} from '../game/city-layout.js';
import {METRO_MAP_ROUTES} from '../game/metro-map-routes.js';
import {METRO_WEST_TRAVEL,WEST_LINE10_PASSAGE,expandedLine10World} from '../game/metro-west-layout.js';
import {questTarget} from '../game/quest-guidance.js';

const originalDocument=globalThis.document;
const ctx=new Proxy({},{get:(_,key)=>key==='measureText'?text=>({width:text.length*16}):()=>{}});
globalThis.document={hidden:false,body:{append(){},classList:{toggle(){}}},createElement:()=>({setAttribute(){},getContext:()=>ctx})};
try{
 const world=new VoxelWorld(),pos={x:180,y:26,z:90},scene=new THREE.Scene(),events=[];
 const network=createMetroNetwork({expanded:true,scene,getPos:()=>pos,place:p=>Object.assign(pos,p),notify(){},setView(){},
  getSound:()=>false,onEvent:e=>events.push(e)});
 const set=p=>Object.assign(pos,p),tick=dt=>network.tick(dt,{playing:true,sound:false});
 const ten=network.lines[10],two=network.lines[2];
 assert.deepEqual(two.stations.map(s=>s.id),['jingan','nanjing','lujiazui','centuryPark']);
 assert.deepEqual(ten.stations.map(s=>s.id),['nanjing10','yuyuan','xintiandi','library']);
 const tread=ten.root.children.find(o=>o.isInstancedMesh),version=tread.instanceMatrix.version;
 const line2Tread=two.root.children.find(o=>o.isInstancedMesh),line2Version=line2Tread.instanceMatrix.version;
 tick(1);tick(1);
 assert.equal(ten.clock,2);
 assert.equal(tread.instanceMatrix.version,version,'Far stations advance time without animating and uploading steps');
 assert.equal(line2Tread.instanceMatrix.version,line2Version,'Line 2 extension keeps distant escalators asleep');
 const headways=[[two,40],[ten,118/3]];
 const stationArrivals=headways.map(()=>({1:[],'-1':[]}));
 const waiting=headways.map(([line])=>({1:!!line.trainAtPlatform(1,1),'-1':!!line.trainAtPlatform(1,-1)}));
 for(let frame=0;frame<1210;frame++){
  tick(.1);
  for(const [i,[line]]of headways.entries())for(const direction of [1,-1]){
   const here=line.trainAtPlatform(1,direction);
   if(here&&!waiting[i][direction])stationArrivals[i][direction].push(line.clock);
   waiting[i][direction]=!!here;
  }
 }
 for(const [i,[line,expected]]of headways.entries()){
  assert.equal(line.trains.length,6);
  assert(line.trains.filter(t=>t.extra).every(t=>!t.root),'Surface travel does not allocate the added train models');
  for(const direction of [1,-1]){
   const arrivals=stationArrivals[i][direction];
   assert(arrivals.length>=3,'Each direction gets three trains per cycle');
   for(let j=1;j<arrivals.length;j++)assert(Math.abs(arrivals[j]-arrivals[j-1]-expected)<.101);
  }
 }
 for(const p of METRO_WEST_TRAVEL)assert.deepEqual(safeLanding(world,p),p);
 const parkExit=CENTURY_PARK_STATION.exits[0],parkTravel=TRAVEL_POINTS.find(p=>p.id==='metro-centuryPark');
 const {x:parkX,z:parkZ}=CENTURY_PARK_STATION;
 assert.deepEqual(METRO_MAP_ROUTES[0][1].at(-1),{x:parkX,z:parkZ});
 assert.deepEqual(safeLanding(world,parkTravel,(x,y,z)=>overlaps(world,x,y,z)||network.collides(x,y,z)),parkTravel);
 const parkWalk=[[parkTravel.x,parkTravel.z],[311.5,43],[314,45],[314,58],[LANDMARKS.centuryPark.x,LANDMARKS.centuryPark.z]];
 for(const [i,b] of parkWalk.entries()){
  if(i===0)continue;
  const a=parkWalk[i-1],steps=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])*4);
  for(let step=0;step<=steps;step++){
   const x=a[0]+(b[0]-a[0])*step/steps,z=a[1]+(b[1]-a[1])*step/steps;
   assert(!roadContains(x,z)&&world.surfaceAt(Math.floor(x),Math.floor(z))===26&&!overlaps(world,x,26,z)&&!network.collides(x,26,z),
    'Clear walk from the station to the park '+[x,z]);
  }
 }
 for(const [x,z,dir] of [[-300,23,-1],[-158,203,-1],[-272,201,1],[parkExit.x,parkExit.z,parkExit.dir]])for(let d=0;d<=19;d+=.25){
  const xx=x+dir*d,h=metroRampFloor(xx,z);
  assert(h!==null&&!overlaps(world,xx,Math.ceil(h),z),'Street ramp has headroom '+[x,z,d]);
  assert(!network.collides(xx,h,z),'The rendered entrance agrees with the collision model '+[x,z,d]);
 }
 for(const [i,b] of WEST_LINE10_PASSAGE.entries()){
  if(i===0)continue;
  const a=WEST_LINE10_PASSAGE[i-1],n=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])*4);
  for(let k=0;k<=n;k++){
   const x=a[0]+(b[0]-a[0])*k/n,z=a[1]+(b[1]-a[1])*k/n;
   assert(metroInterior({x,y:16,z})&&!overlaps(world,x,16,z)&&!network.collides(x,16,z),'The Xintiandi passage stays open '+[x,z]);
  }
 }
 const newHall=ten.stations.find(s=>s.id==='xintiandi');
 function walkHall(from,to,toWorld){
  const q=[from],seen=new Set();
  for(let i=0;i<q.length;i++){
   const [x,z]=q[i],k=x+','+z;
   if(seen.has(k)||Math.abs(x)>34.5||Math.abs(z)>14.5)continue;
   const p=toWorld(x,z);
   if(overlaps(world,p.x,16,p.z)||network.collides(p.x,16,p.z))continue;
   if(x===to[0]&&z===to[1])return p;
   seen.add(k);q.push([x-.5,z],[x+.5,z],[x,z-.5],[x,z+.5]);
  }
  return null;
 }
 const xintiandiWorld=(x,z)=>expandedLine10World({x:newHall.x+x,y:16,z});
 const scan=walkHall([-22,13],[-22,-10],xintiandiWorld);
 assert(scan,'The street passage leads to the unpaid security area');
 set(scan);assert(network.use());tick(3.1);assert(newHall.checked&&!newHall.paid);
 const gate=walkHall([-22,-10],[-15,0],xintiandiWorld);assert(gate,'Security leads to the ticket gate');
 set(gate);assert(network.use());
 set(expandedLine10World({x:newHall.x-13,y:16,z:0}));tick(.1);assert(newHall.paid);
 assert(walkHall([-13,0],[-12,3],xintiandiWorld),'Paid hall leads to the platform escalator');
 const parkHall=two.stations.at(-1),parkWorld=(x,z)=>({x:parkX+x,y:16,z:parkZ+z});
 const parkLanding=[parkExit.x+parkExit.dir*19-parkX,parkExit.z-parkZ];
 network.restore({});
 assert(!parkHall.checked&&!parkHall.paid);
 const parkScan=walkHall(parkLanding,[-22,-10],parkWorld);
 assert(parkScan,'Park street entrance leads to security');
 set(parkScan);tick(.1);
 assert(line2Tread.instanceMatrix.version>line2Version,'Line 2 escalators resume on approach');
 assert(network.use());tick(3.1);assert(parkHall.checked&&!parkHall.paid);
 set(walkHall([-22,-10],[-15,0],parkWorld));assert(network.use());
 set(parkWorld(-13,0));tick(.1);assert(parkHall.paid);
 assert(walkHall([-13,0],[-12,3],parkWorld),'Park fare gate leads to platform escalator');
 function waitFor(done,message){
  for(let i=0;i<980;i++){if(done())return;tick(.15);}
  assert.fail(message);
 }
 set(parkWorld(4,8));
 waitFor(()=>two.trains.some(t=>t.extra&&t.model),'Prewarm a train near the B1 concourse');
 for(const t of two.trains.filter(t=>t.extra&&t.model)){
  assert.equal(t.model.mount.parent,null,'The concourse floor keeps additional trains out of the scene');
  assert.equal(t.doorAmount,0);
 }
 function trip(line,from,direction,via,to,{slot=0}={}){
  const engine=network.lines[line],t=engine.trains.filter(t=>t.direction===direction)[slot];
  const s=engine.stations.find(s=>s.id===from),p={x:s.x+2,y:6,z:s.z-direction*3.7};
  set(line===10?expandedLine10World(p):p);
  network.restore({stations:two.stations.map(s=>({id:s.id,paid:true,checked:true})),line10:{stations:ten.stations.map(s=>({id:s.id,paid:true,checked:true}))}});
  waitFor(()=>engine.stations[t.state.station]?.id===from&&t.state.open&&t.doorAmount>.9,'Board '+from);
  assert.equal(engine.trainAtPlatform(engine.stations.indexOf(s),direction),t);
  assert(s.doors.some(d=>d.side===-direction&&d.amount>.9),'Platform doors synchronize with the actual train');
  assert(s.screens.find(screen=>screen.dir===direction).screen.mesh.userData.signText.front[1].includes('列车已到站'));
  const nearDoor={...p,z:s.z-direction*5.1};
  set(line===10?expandedLine10World(nearDoor):nearDoor);tick(.01);
  assert(!network.isRiding());
  assert(network.use(),'V boards '+from);
  assert.equal(network.ride?.index,t.index,'The boarded train owns the ride');
  const target=questTarget('metro',{pos,ride:network.ride,trains:two.trains,metroNetwork:network});
  assert(target.label.includes(engine.stations[t.state.next].name),'Mission marker follows the train actually boarded');
  let passed=false,changedHeading=false,previous=t.root.rotation.y;
  waitFor(()=>{
   assert(network.isRiding(),'Do not unload riders at intermediate stops');
   if(engine.stations[t.state.station].id===via&&t.state.open)passed=true;
   if(Math.abs(t.root.rotation.y-previous)>.005)changedHeading=true;
   previous=t.root.rotation.y;
   assert(!overlaps(world,pos.x,6.16,pos.z,.2),'Rider stays inside the tunnel '+[line,from,pos.x,pos.z,t.state.phase]);
   return engine.stations[t.state.station].id===to&&t.state.open;
  },'Reach '+to);
  assert(passed&&changedHeading&&t.carriages.length===(line===10?6:8));
  const saved=network.safeSavePoint();
  assert(saved&&!overlaps(world,saved.x,saved.y,saved.z),'Save returns to a safe station platform');
  assert(network.use()&&!network.isRiding());
 }
 trip(10,'yuyuan',1,'xintiandi','library',{slot:1});
 trip(10,'library',-1,'xintiandi','yuyuan',{slot:2});
 trip(2,'lujiazui',-1,'nanjing','jingan',{slot:1});
 trip(2,'nanjing',1,'lujiazui','centuryPark');
 trip(2,'centuryPark',-1,'lujiazui','nanjing',{slot:2});
 assert(tread.instanceMatrix.version>version,'Steps mount immediately near a station');
 assert(events.some(e=>e.type==='metro10'&&e.from==='yuyuan'&&e.to==='library'));
 assert(events.some(e=>e.type==='metro'&&e.from==='lujiazui'&&e.to==='jingan'));
 assert(events.some(e=>e.type==='metro'&&e.from==='nanjing'&&e.to==='centuryPark'));
 for(const [line,engine]of [[2,two],[10,ten]])for(const s of engine.stations){
  const toWorld=p=>line===10?expandedLine10World(p):p;
  set(toWorld({x:s.x,y:6,z:s.z}));
  const climbed=new Set(),reachedHall=new Set();
  for(let frame=0;frame<360;frame++){
   tick(.25);
   const passengers=engine.root.getObjectByName('metro-alighting')?.children??[];
   assert(passengers.length<=12,'Only the nearby station uses the shared alighting pool');
   for(const p of passengers)if(p.visible){
    const {x,y,z}=p.position;
    assert(!overlaps(world,x,Math.ceil(y-.02),z,.22),'Alighting route has headroom '+[s.id,x,y,z]);
    if(y>7&&y<14)climbed.add(p);
    if(y>=16&&climbed.has(p))reachedHall.add(p);
   }
  }
  assert.equal(reachedHall.size,12,'All passengers from both platforms take the escalator at '+s.id);
 }
 set({x:180,y:26,z:90});tick(.1);
 for(const [line]of headways)assert(line.trains.filter(t=>t.extra).every(t=>!t.root),'Added models leave the scene with the player on the surface');
 assert(!network.root.getObjectByName('metro-alighting')&&!two.root.getObjectByName('metro-alighting')&&!ten.root.getObjectByName('metro-alighting'));
 console.log('PASS: 40-second headways, explicit boarding, doors and displays, articulated rides and alighting via the escalators on both lines');
}finally{globalThis.document=originalDocument;}
