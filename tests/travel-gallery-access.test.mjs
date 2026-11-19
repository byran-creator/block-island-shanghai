import assert from 'node:assert/strict';import * as T from '../game/three.module.js';import {VoxelWorld,overlaps} from '../game/world.js';import {createYuyuan} from '../game/yuyuan.js';import {YUYUAN_BUILDINGS} from '../game/yuyuan-layout.js';import {JOURNEY_ACTORS} from '../game/shanghai-journey-content.js';import {GALLERY_JOURNEY_ROUTE,GALLERY_EXIT_ROUTE,shanghaiJourneyTarget} from '../game/shanghai-journey-targets.js';
const nodes=new Map(),ctx=new Proxy({},{get:()=>()=>{}}),node=()=>({style:{},children:[],appendChild(c){this.children.push(c);},replaceChildren(){this.children=[];},addEventListener(){},showModal(){this.open=true;},close(){this.open=false;},getContext:()=>ctx});globalThis.document={createElement:node,getElementById:id=>{if(!nodes.has(id))nodes.set(id,node());return nodes.get(id);}};
const world=new VoxelWorld(),p={x:-46,y:26,z:256.5},district=createYuyuan({scene:new T.Scene(),world,getPos:()=>p,getState:()=>({}),notify(){}});district.gates.claim();for(const gate of district.gates.gates)district.gates.open(gate);
const bad=[];for(const route of [GALLERY_JOURNEY_ROUTE,GALLERY_EXIT_ROUTE])for(let i=1;i<route.length;i++){const a=route[i-1],b=route[i],n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/.05);for(let j=0;j<=n;j++){const x=a[0]+(b[0]-a[0])*j/n,z=a[1]+(b[1]-a[1])*j/n,roof=YUYUAN_BUILDINGS.find(b=>b.historic&&Math.abs(x-b.x)<b.rx+.3&&Math.abs(z-60-b.z)<b.rz+.3);if(overlaps(world,x,26,z)||district.collides(x,26,z)||!overlaps(world,x,25.9,z)&&district.floorAt(x,z)!==26||roof)bad.push({x,z,roof:roof?.id,collision:district.collides(x,26,z),world:overlaps(world,x,26,z),support:district.floorAt(x,z)});}}
console.log(JSON.stringify({bad:bad.slice(0,12),count:bad.length}));assert.equal(bad.length,0);
for(const [x,z] of [[-112.03,216],[-80.97,232],[3.97,264],[29.03,216],[-23,335.03]]){
 assert(district.collides(x,26,z),'A visible commercial wall must be solid at '+[x,z]);
}
const guide=JOURNEY_ACTORS.guide;assert.equal(district.floorAt(guide.x,guide.z),guide.y);assert(!district.collides(guide.x,guide.y,guide.z));
for(const start of [{x:-73,y:26,z:265},{x:-35,y:26,z:256}]){
 const walker={...start},state={phase:'journey',tracked:true,chapter:{id:'view'}};
 for(let i=0;i<1200;i++){
  const next=shanghaiJourneyTarget(state,{pos:walker});
  if(next.arrivalAction==='talk')break;
  const dx=next.x-walker.x,dz=next.z-walker.z,step=Math.min(1,.12/Math.hypot(dx,dz));
  walker.x+=dx*step;walker.z+=dz*step;
  assert(!overlaps(world,walker.x,26,walker.z)&&!district.collides(walker.x,26,walker.z),'Guide route blocked at '+JSON.stringify(walker));
  assert(overlaps(world,walker.x,25.9,walker.z)||district.floorAt(walker.x,walker.z)===26,'Guide route must stay on walkable ground '+JSON.stringify({walker,next}));
 }
 assert.equal(shanghaiJourneyTarget(state,{pos:walker}).arrivalAction,'talk','Both gates lead to the guide within interaction range');
}
