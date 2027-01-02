import {NANJING_CONNECTOR_LAMPS} from './nanjing-connector-lamps.js';
import {shopPlaqueHalfWidth} from './shop-sign-layout.js';
import {addLandmarkFinish} from './landmark-finish.js';
import {createStaticSolids} from './static-solids.js';
import {batchMeshes} from './mesh-batch.js';
import {bundStaticGeometry,partitionBundStaticSources} from './bund-static-batch.js';
import {posePhotographer} from './photographer-pose.js';
import {cityCarAppearance,createCitySpecialCar,luxuryTrafficStyle} from './city-car-appearance.js';
import {createHuangpuCruises} from './huangpu-cruises.js';
import {tickWorkboat} from './river-navigation.js';
import {BUND_CROSSWALKS,crosswalkContains} from './crosswalk-layout.js';
import {createCruiseService,CRUISE_DOCK} from './huangpu-cruise-service.js';
import {createWorldCaption} from './world-caption.js';
import {styleNpc} from './npc-appearance.js';
import {createCustomsClock} from './customs-clock.js';
import {roadSegmentOrientation} from './road-orientation.js';
import * as THREE from './three.module.js';
import {WINTER_HOLIDAY_DECOR,getBundGraniteTexture,getPeaceCopperRoofTexture,getHistoricWindowTexture,getRusticatedGraniteTexture,getCurtainWallTexture,getNanjingPavingTexture,getWarmLampPoolTexture,getNanjingBrickTexture,getClassicClockFaceTexture,getNanjingLeafTexture,getNanjingTravertineTexture,getNanjingWindowTexture,getPudongInteriorTexture,getPudongLightWashTexture,getBundNightFloodTexture,getBundDomeTexture,getBundArchWindowTexture,getConventionStoneTexture} from './shanghai-textures.js';
import {sampleLujiazuiPalette} from './lujiazui-show-palette.js';
import {riverCenter,CITY,NORTH_BANK_END,BUND_SHIFT} from './shanghai-map.js';
import {windowLightGroup,lightGroupVisible} from './city-lighting.js';
import {createCityTraffic,trafficSeed} from './city-traffic.js';
import {createPedestrianVehicleIndex,pedestrianBlocked,pedestrianStepClear} from './pedestrian-traffic.js';
import {createStreetCrowd} from './street-crowd.js';
import {overlaps} from './world.js';
import {buildingStyle,buildingSection,facadeRuns} from './city-architecture.js';
import {nanpuFloor,nanpuSurfaceAt} from './bridge-road.js';
import {showCue} from './show-cues.js';
import {bundShowLevel} from './bund-show-lighting.js';
import {createWaibaidu} from './waibaidu.js';
import {inSuzhou} from './waibaidu-layout.js';
import {westRoadAt} from './west-streets.js';
import {promenadeX,roadX,westSpine,roadContains,BUND_BUILDINGS,BUND_STREETS,ALL_BUILDINGS,CITY_BUILDINGS,buildingEntrance,AVENUE,AVENUE_POINTS,CENTURY,ROADS,WEST_ROADS,EXPO_ROADS,CAR_ROUTES,routeSamples,layoutProtected,buildCity} from './city-layout.js';
export {promenadeX,roadX,BUND_BUILDINGS,BUND_STREETS,ALL_BUILDINGS,CITY_BUILDINGS,buildingEntrance,AVENUE,AVENUE_POINTS,CENTURY,CAR_ROUTES};
export const bundProtected=layoutProtected;
const promenadeStart=NORTH_BANK_END+2;
export function buildBund(w){
 for(let z=promenadeStart;z<=242;z++){const p=promenadeX(z),r=Math.round(roadX(z));for(let x=r-5;x<=p+2;x++){w.fill(x,18,z,x,24,z,3);w.set(x,25,z,x>=p-10?9:x>=r-3&&x<=r+3?3:1);w.fill(x,26,z,x,38,z,0);}}
 buildCity(w);
 w.fill(258,25,214,262,25,218,7);w.fill(258,26,214,262,30,230,0);w.fill(258,24,219,262,24,220,7);w.fill(258,23,221,262,23,222,7);w.fill(258,22,223,262,22,230,7);
 for(let x=178;x<=214;x++)for(let z=40;z<=58;z++)if(Math.abs(x-195)<2||Math.abs(z-49)<2)w.set(x,25,z,6);
 w.fill(200,21,43,208,24,47,0);w.fill(200,20,43,208,20,47,6);
 for(const [x,z]of [[120,308],[137,304],[140,314],[117,315],[132,315],[124,313]]){w.fill(x,26,z,x,30,z,4);for(let dx=-2;dx<=2;dx++)for(let dz=-2;dz<=2;dz++)if(Math.abs(dx)+Math.abs(dz)<4)w.fill(x+dx,30,z+dz,x+dx,32,z+dz,5);}
}
function sampleRouteCenter(samples,length,d,out){
 d=((d%length)+length)%length;let lo=0,hi=samples.length-1;
 while(lo+1<hi){const m=(lo+hi)>>1;if(samples[m].d<=d)lo=m;else hi=m;}
 const a=samples[lo],b=samples[hi],t=(d-a.d)/(b.d-a.d||1);
 out.x=a.x+(b.x-a.x)*t;out.z=a.z+(b.z-a.z)*t;out.y=a.y+(b.y-a.y)*t;
}
const _rpP={x:0,y:0,z:0},_rpA={x:0,y:0,z:0},_rpB={x:0,y:0,z:0};
export function routePose(samples,d,lane=0,out=null){
 const length=samples.lengthMeters;
 sampleRouteCenter(samples,length,d,_rpP);
 sampleRouteCenter(samples,length,d-1.3,_rpA);
 sampleRouteCenter(samples,length,d+1.3,_rpB);
 const dx=_rpB.x-_rpA.x,dz=_rpB.z-_rpA.z,n=Math.hypot(dx,dz)||1;
 const res=out||{x:0,y:0,z:0,yaw:0};
 res.x=_rpP.x+dz/n*lane;res.z=_rpP.z-dx/n*lane;res.y=Math.round(_rpP.y);res.yaw=Math.atan2(dx,dz)+Math.PI;
 return res;
}
export function bridgeRoadFloor(world,x,z){return nanpuFloor(world,x,z)??26;}
// Cut both the cruise entrance and the at-grade Nanpu bridge crossing out
// of the visual parapet and its matching collision boxes.
export function waterfrontParapetSpans(z,x,dockZ){
 let spans=[[z-3.25,z+4.25]];const gaps=[[dockZ-1.15,dockZ+1.15]];
 if(nanpuSurfaceAt(x,206.5)!==null)gaps.push([202.5,210.5]);
 for(const [lo,hi]of gaps){const next=[];for(const [a,b]of spans){if(hi<=a||lo>=b)next.push([a,b]);else{if(lo>a)next.push([a,lo]);if(hi<b)next.push([hi,b]);}}spans=next;}return spans;
}
export function createBund({scene,world,getPos,getObstacles=()=>[],notify=()=>{},place=()=>{},setView=()=>{},onEvent=()=>{},staticBatchCell=0,batchProof=false,simulationInterest=null}){
 const existingObjects=new Set(scene.children),fixtures=createStaticSolids();
 const waibaidu=createWaibaidu(scene,fixtures);existingObjects.add(scene.children.at(-1));
 const box=new THREE.BoxGeometry(1,1,1),materials=new Map(),cars=[],boats=[],lamps=[],windows=[],facadeLights=[],goldSurfaces=[],pedestrians=[],skylineLEDs=[],shoppingStone=[],benches=[],dayOnlyBatches=[];let clock=0,seatedBench=null;
 const skylineMaterial=new THREE.MeshBasicMaterial({color:'#2668d8',map:getPudongLightWashTexture(0),transparent:true,opacity:.34,blending:THREE.AdditiveBlending,depthWrite:false,fog:false,polygonOffset:true,polygonOffsetFactor:-8,polygonOffsetUnits:-16});
 const skylineWashMatB=new THREE.MeshBasicMaterial({color:'#e8a444',map:getPudongLightWashTexture(1),transparent:true,opacity:.56,blending:THREE.AdditiveBlending,depthWrite:false,fog:false,polygonOffset:true,polygonOffsetFactor:-8,polygonOffsetUnits:-16});
 const skylineCrownMatA=new THREE.MeshBasicMaterial({color:'#6cb8ff',fog:false});
 const skylineCrownMatB=new THREE.MeshBasicMaterial({color:'#ffda82',fog:false});
 const aviationBeaconMat=new THREE.MeshBasicMaterial({color:'#ff2a3c',fog:false});
 const pudongInteriorMat0=new THREE.MeshBasicMaterial({map:getPudongInteriorTexture(0),fog:false,polygonOffset:true,polygonOffsetFactor:-6,polygonOffsetUnits:-12});
 const pudongInteriorMat1=new THREE.MeshBasicMaterial({map:getPudongInteriorTexture(1),fog:false,polygonOffset:true,polygonOffsetFactor:-6,polygonOffsetUnits:-12});
 const pudongInteriorMat2=new THREE.MeshBasicMaterial({map:getPudongInteriorTexture(2),fog:false,polygonOffset:true,polygonOffsetFactor:-6,polygonOffsetUnits:-12});
 // Outer Pudong horizon ring reuses the exact same GPU textures with natural atmospheric fog:true so distant city lights fade organically!
 const pudongOuterMat0=new THREE.MeshBasicMaterial({map:getPudongInteriorTexture(0),fog:true,polygonOffset:true,polygonOffsetFactor:-6,polygonOffsetUnits:-12});
 const pudongOuterMat1=new THREE.MeshBasicMaterial({map:getPudongInteriorTexture(1),fog:true,polygonOffset:true,polygonOffsetFactor:-6,polygonOffsetUnits:-12});
 let auroraScreenMat=null;
 const showColumns=[];let showWasActive=false;
 function mat(color,glow=false){const key=color+glow;if(!materials.has(key))materials.set(key,glow?new THREE.MeshBasicMaterial({color}):new THREE.MeshLambertMaterial({color}));return materials.get(key);}
 function markingMat(color){const key='mark:'+color;if(!materials.has(key))materials.set(key,new THREE.MeshBasicMaterial({color,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-6,polygonOffsetUnits:-12}));return materials.get(key);}
 function facadeMat(color){const key='facade:'+color;if(!materials.has(key))materials.set(key,new THREE.MeshLambertMaterial({color,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2}));return materials.get(key);}
 function cube(root,color,x,y,z,sx,sy,sz,glow=false){const m=new THREE.Mesh(box,mat(color,glow));m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.userData.range=285;root.add(m);return m;}
 function label(text,x,y,z){const m=createWorldCaption(text);m.position.set(x,y,z);scene.add(m);}
 const roadMat=new THREE.MeshPhongMaterial({color:'#34424b',shininess:22,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4});
 // With the plane tipped onto XZ, positive Z rotation follows the sampled
 // road tangent. Negating it mirrors bends and leaves cars outside the asphalt.
 function roadSegment(ax,az,bx,bz,y,width=7.1){const a=new THREE.Vector3(ax,y,az),b=new THREE.Vector3(bx,y,bz),v=b.clone().sub(a),m=new THREE.Mesh(new THREE.PlaneGeometry(width,v.length()+.2),roadMat);m.rotation.set(-Math.PI/2,0,Math.atan2(v.x,v.z));m.position.copy(a.add(b).multiplyScalar(.5));m.userData.range=170;scene.add(m);}
 for(const r of ROADS)if(!r.westGrid&&!r.regionalVoxels)for(let i=4;i<r.samples.length;i+=4){const a=r.samples[i-4],b=r.samples[i];roadSegment(a.x+.5,a.z+.5,b.x+.5,b.z+.5,26.03,r.width*2+.5);if(i%16===0&&!BUND_CROSSWALKS.some(c=>crosswalkContains(c,b.x+.5,b.z+.5))){const stripe=new THREE.Mesh(new THREE.PlaneGeometry(.12,1.2),markingMat('#f8df8c'));stripe.rotation.set(-Math.PI/2,0,Math.atan2(b.x-a.x,b.z-a.z));stripe.position.set(b.x+.5,26.07,b.z+.5);stripe.renderOrder=2;stripe.userData.range=285;scene.add(stripe);}}
 // Small, spatially bounded batches for painted markings on the voxel roads.
 const roadPaint=new Map(),voxelRoads=[...WEST_ROADS,...EXPO_ROADS];
 for(const r of voxelRoads)for(let d=8;d<r.samples.lengthMeters-6;d+=8){
  const p=r.samples[d*2];
  if(voxelRoads.some(other=>other!==r&&westRoadAt(other,p.x,p.z,2)))continue;
  const key=Math.floor(p.x/192)+','+Math.floor(p.z/192);
  if(!roadPaint.has(key))roadPaint.set(key,[]);
  const vertices=roadPaint.get(key),x=p.x+.5,z=p.z+.5,y=26.07;
  const w=r.ax===r.bx?.09:.74,l=r.az===r.bz?.09:.74;
  vertices.push(x-w,y,z-l,x+w,y,z+l,x+w,y,z-l,x-w,y,z-l,x-w,y,z+l,x+w,y,z+l);
 }
 const voxelMarkings=[];
 for(const vertices of roadPaint.values()){
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
  geometry.computeBoundingBox();
  const mesh=new THREE.Mesh(geometry,markingMat('#f3e6c2'));
  mesh.name='voxel-street-markings';mesh.renderOrder=2;mesh.userData.range=170;mesh.matrixAutoUpdate=false;scene.add(mesh);
  existingObjects.add(mesh);
  voxelMarkings.push(mesh);
 }
 for(const s of BUND_STREETS)label(s.name+' · '+(s.kind==='pedestrian'?'步行':'车行'),roadX(s.z)-6,29,s.z);
 // One crossing surface per road: bars follow the roadway, repeated across it.
 for(const c of BUND_CROSSWALKS)for(const x of c.stripes){const m=new THREE.Mesh(new THREE.PlaneGeometry(.65,c.depth),markingMat('#faf4df'));m.rotation.x=-Math.PI/2;m.position.set(x,26.085,c.z);m.renderOrder=2;m.userData.range=285;scene.add(m);}
 const bridgeFloor=(x,z=206)=>bridgeRoadFloor(world,x,z);
 const bridgeDeck=new THREE.Group();bridgeDeck.name='nanpu-continuous-carriageway';scene.add(bridgeDeck);
 function slopeSegment(ax,ay,az,bx,by,bz,width,material,thickness=.08){const a=new THREE.Vector3(ax,ay,az),b=new THREE.Vector3(bx,by,bz),direction=b.clone().sub(a),m=new THREE.Mesh(new THREE.BoxGeometry(width,thickness,direction.length()+.015),material);m.position.copy(a.add(b).multiplyScalar(.5));m.quaternion.copy(roadSegmentOrientation(direction));m.userData.range=300;bridgeDeck.add(m);return m;}
 for(let x=120;x<282.5;x+=.5){const y=nanpuSurfaceAt(x,206.5),yy=nanpuSurfaceAt(x+.5,206.5);slopeSegment(x,y-.34,206.5,x+.5,yy-.34,206.5,7,mat('#899599'),.7);slopeSegment(x,y+.025,206.5,x+.5,yy+.025,206.5,6.35,roadMat,.015);if(Math.floor(x)%4===0)slopeSegment(x,y+.055,206.5,x+.5,yy+.055,206.5,.13,markingMat('#fff0a7'),.006);}
 roadSegment(120.5,187.5,120.5,206.5,26.025,6.35);

 function buildExquisiteBench(root){
  const ironMat='#1c2b24',ironTrim='#2a3d34';
  for(const dz of [-.92,0,.92]){
   cube(root,ironMat,-.66,.24,dz,.08,.48,.08);
   cube(root,ironTrim,-.66,.03,dz,.12,.06,.12);
   cube(root,ironMat,-1.22,.24,dz,.08,.48,.08);
   cube(root,ironTrim,-1.22,.03,dz,.12,.06,.12);
   cube(root,ironMat,-.94,.47,dz,.62,.06,.07);
   cube(root,ironMat,-1.24,.82,dz,.07,.68,.07);
   if(dz!==0){
    cube(root,ironTrim,-.92,.72,dz,.52,.05,.06);
    cube(root,ironMat,-.66,.59,dz,.06,.24,.06);
    cube(root,ironMat,-1.18,.59,dz,.06,.24,.06);
   }
  }
  cube(root,ironMat,-.94,.14,0,.06,.06,1.88);
  const teakWood='#965e38',teakWarm='#aa6f45',teakDark='#7e4c2b';
  for(let i=0;i<5;i++){
   const sx=-.68-i*.125,sy=.52+Math.sin(i*.4)*.015;
   cube(root,i%2?teakWarm:teakWood,sx,sy,0,.1,.032,1.94);
   for(const dz of [-.92,0,.92])cube(root,'#d4af37',sx,sy+.02,dz,.025,.01,.025);
  }
  cube(root,teakDark,-.63,.505,0,.04,.045,1.94);
  for(let i=0;i<4;i++){
   const bx=-1.19-i*.035,by=.68+i*.125;
   cube(root,i%2?teakWarm:teakWood,bx,by,0,.032,.1,1.94);
   for(const dz of [-.92,0,.92])cube(root,'#d4af37',bx+.018,by,dz,.01,.025,.025);
  }
  cube(root,teakDark,-1.33,1.14,0,.06,.05,1.96);
  cube(root,'#e5c158',-1.3,1.14,0,.02,.035,.35);
 }

 for(let z=-140;z<=234;z+=14){
  if(inSuzhou(promenadeX(z),z))continue;
  const root=new THREE.Group();
  root.position.set(promenadeX(z)+.5,26,z+.5);
  buildExquisiteBench(root);
  fixtures.add(root.position.x-1.30,26.45,root.position.z-1.06,root.position.x-.60,26.56,root.position.z+1.06,'bench');
  fixtures.add(root.position.x-1.37,26.45,root.position.z-1.06,root.position.x-1.15,27.19,root.position.z+1.06,'bench');
  for(const side of [-1,1])fixtures.add(root.position.x-1.30,26.50,root.position.z+side*.92-.06,root.position.x-.60,26.76,root.position.z+side*.92+.06,'bench');
  // Light the space between seats; leave the river view in front of each seat open.
  const lampZ=z+7,lamp=new THREE.Group();
  lamp.position.set(promenadeX(lampZ)+1.5,26,lampZ+.5);
  if(!inSuzhou(lamp.position.x,lamp.position.z)){
   cube(lamp,'#687879',0,1.6,0,.15,3.2,.15);
   lamps.push(cube(lamp,'#ffe2a1',0,3.25,0,.45,.5,.45,true));
   scene.add(lamp);
   fixtures.add(lamp.position.x-.075,26,lamp.position.z-.075,lamp.position.x+.075,29.2,lamp.position.z+.075,'lamp');
  }
  scene.add(root);
  benches.push({
   x:promenadeX(z)-.45,
   y:26,
   z:z+.5,
   seatX:promenadeX(z)-.42,
   seatY:26.54,
   facingYaw:-Math.PI/2
  });
 }
 const warmWash=new THREE.MeshBasicMaterial({color:'#ffd684',map:getBundNightFloodTexture(),transparent:true,opacity:.54,blending:THREE.AdditiveBlending,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-6}),coolWash=new THREE.MeshBasicMaterial({color:'#88c5dc',transparent:true,opacity:.09,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-6}),warmWindow=new THREE.MeshBasicMaterial({color:'#ffce73',polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),coolWindow=new THREE.MeshBasicMaterial({color:'#b9efff',polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4});
 function westGraniteMat(color){const key='granite:'+color;if(!materials.has(key))materials.set(key,new THREE.MeshLambertMaterial({color:color||'#dfd5bd',map:getBundGraniteTexture('warm'),polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2}));return materials.get(key);}
 const historicWinDay=new THREE.MeshLambertMaterial({map:getHistoricWindowTexture(false),polygonOffset:true,polygonOffsetFactor:-1.5,polygonOffsetUnits:-3}),historicWinNight=new THREE.MeshBasicMaterial({map:getHistoricWindowTexture(true),color:'#e6cfa0',polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4});
 const bundArchWinDay=new THREE.MeshLambertMaterial({map:getBundArchWindowTexture(false),polygonOffset:true,polygonOffsetFactor:-1.5,polygonOffsetUnits:-3}),bundArchWinNight=new THREE.MeshBasicMaterial({map:getBundArchWindowTexture(true),polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),bundArchWinDim=new THREE.MeshBasicMaterial({map:getBundArchWindowTexture(true),color:'#b59668',polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),bundRectWinDim=new THREE.MeshBasicMaterial({map:getHistoricWindowTexture(true),color:'#b2956a',polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4});
 const nanjingWinDay=new THREE.MeshLambertMaterial({map:getNanjingWindowTexture(false),polygonOffset:true,polygonOffsetFactor:-1.5,polygonOffsetUnits:-3}),nanjingWinNight=new THREE.MeshBasicMaterial({map:getNanjingWindowTexture(true),polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4});
 const rusticatedMat=new THREE.MeshLambertMaterial({map:getRusticatedGraniteTexture('warm'),polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2});
 // Bund heritage warm architectural night-bounce materials (preserves real 3D carved relief & stone chisel joints at night!)
 const bundStoneMats=[];
 const registerBundMat=(m,nightEmissive)=>{m.userData.nightEmissive=nightEmissive;bundStoneMats.push(m);return m;};
 const bundGraniteMat=registerBundMat(new THREE.MeshLambertMaterial({color:'#e5dbc4',map:getBundGraniteTexture('warm'),emissive:'#dc9f44',emissiveIntensity:0,emissiveMap:getBundGraniteTexture('warm'),polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),.35);
 const bundPlinthMat=registerBundMat(new THREE.MeshLambertMaterial({color:'#d8ccb2',map:getRusticatedGraniteTexture('warm'),emissive:'#d4963c',emissiveIntensity:0,emissiveMap:getRusticatedGraniteTexture('warm'),polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),.32);
 const bundBrickMat=registerBundMat(new THREE.MeshLambertMaterial({map:getNanjingBrickTexture(),emissive:'#cf783e',emissiveIntensity:0,emissiveMap:getNanjingBrickTexture(),polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),.32);
 const bundCopperMat=registerBundMat(new THREE.MeshLambertMaterial({map:getPeaceCopperRoofTexture(),color:'#5bc8a0',emissive:'#389476',emissiveIntensity:0,emissiveMap:getPeaceCopperRoofTexture()}),.56);
 const bundDomeMat=registerBundMat(new THREE.MeshLambertMaterial({map:getBundDomeTexture(),color:'#e6dab8',emissive:'#dea448',emissiveIntensity:0,emissiveMap:getBundDomeTexture()}),.48);
 const bundTrimCache=new Map();
 function bundTrim(color){
  if(!bundTrimCache.has(color)){
   const dark=color==='#252930'||color==='#433b31';
   const m=registerBundMat(new THREE.MeshLambertMaterial({color,emissive:dark?'#2e2418':'#dca046',emissiveIntensity:0}),dark?.12:.39);
   bundTrimCache.set(color,m);
  }
  return bundTrimCache.get(color);
 }
 function bhCube(parent,color,x,y,z,sx,sy,sz){const m=new THREE.Mesh(box,bundTrim(color));m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.userData.range=285;parent.add(m);return m;}
 const shoppingWash=new THREE.MeshBasicMaterial({color:'#ffdc8a',transparent:true,opacity:.28,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-6});
 shoppingWash.name='nanjing-facade-wash';
 function shoppingBounce(base){const key='shopping-bounce:'+base.uuid;if(!materials.has(key)){const m=base.clone();m.name='nanjing-stone-bounce';m.emissive.set('#ffe094');m.emissiveIntensity=0;m.emissiveMap=m.map;materials.set(key,m);shoppingStone.push(m);}return materials.get(key);}
 // Warm golden night-lit champagne sandstone trim materials for Nanjing pilasters/cornices/arches/balustrades/towers (4 merged tones!)
 const njTrimMats=[];
 function njTrim(color){const key='nj-trim:'+color;if(!materials.has(key)){const m=new THREE.MeshLambertMaterial({color,emissive:'#ffd985',emissiveIntensity:0});materials.set(key,m);njTrimMats.push(m);}return materials.get(key);}
 function njCube(parent,color,x,y,z,sx,sy,sz){const m=new THREE.Mesh(box,njTrim(color));m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.userData.range=285;parent.add(m);return m;}
 const nanjingTravertineMat=shoppingBounce(new THREE.MeshLambertMaterial({map:getNanjingTravertineTexture(),polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2}));
 const nanjingBrickMat=shoppingBounce(new THREE.MeshLambertMaterial({map:getNanjingBrickTexture(),polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2}));
 const nanjingLeafMat=new THREE.MeshLambertMaterial({map:getNanjingLeafTexture(),emissive:'#cfb75a',emissiveIntensity:0,emissiveMap:getNanjingLeafTexture()});
 shoppingStone.push(nanjingLeafMat);
 const nearMetroCanopy=(wx,side)=>(side>0&&wx>=-139.2&&wx<=-133.8)||(side<0&&wx>=-108.2&&wx<=-102.8);
 const clockFaceDayMat=new THREE.MeshLambertMaterial({map:getClassicClockFaceTexture(false),polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4});
 const clockFaceNightMat=new THREE.MeshBasicMaterial({map:getClassicClockFaceTexture(true),polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-8});
 function panel(root,width,height,x,y,z,angle,material){const m=new THREE.Mesh(new THREE.PlaneGeometry(width,height),material);m.position.set(x,y,z);m.rotation.y=angle;m.userData.range=285;root.add(m);return m;}
 function architecturalFacade(r,b,s){
  const west=b.bank==='west',isNanjing=b.id.startsWith('nanjing-'),effModern=s.modern&&!isNanjing;
  const palColor=isNanjing?['#efe3c4','#e6d7b5','#f2e6ca'][(b.streetIndex??0)%3]:s.color;
  let dayGlass=effModern?null:west?westGraniteMat(palColor):facadeMat(palColor);if(effModern){const key='curtain:'+s.color;if(!materials.has(key))materials.set(key,new THREE.MeshLambertMaterial({color:s.color,map:getCurtainWallTexture(),polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2}));dayGlass=materials.get(key);}
  // All 22 East Nanjing Road buildings share the unified warm golden Neo-Classical heritage palace look.
  const shopping=isNanjing;if(shopping)dayGlass=shoppingBounce(dayGlass);
  const plinth=shopping?nanjingTravertineMat:west?rusticatedMat:dayGlass;
  const glow=effModern?'#b8d9dc':'#ffe39c',nightMaterial=effModern?coolWindow:west?historicWinNight:warmWindow;
  // Group consecutive levels with the same outline so glass follows the actual setbacks.
  let start=effModern?5:0;
  while(start<s.height){
   const q=buildingSection(b,s,start);let end=start+1;
   while(end<s.height&&JSON.stringify(buildingSection(b,s,end))===JSON.stringify(q))end++;
   for(const face of facadeRuns(q)){
    const {xx,zz,angle,width,axis,side}=face;
    if(shopping&&(b.entranceAxis||'z')===axis&&(b.entranceSide??1)===side){
     // Behind the window planes, but just ahead of the stone wall.
     const wx=axis==='x'?xx+side*.025:xx,wz=axis==='z'?zz+side*.025:zz;
     if(end>4){const base=Math.max(start,4);goldSurfaces.push(panel(r,width,end-base,wx,26+(base+end)/2,wz,angle,shoppingWash));}
     if(start<4){const height=Math.min(end,4)-start;for(const [a,c]of [[face.from,Math.min(-1.45,face.to)],[Math.max(1.45,face.from),face.to]])if(c>a){const u=(a+c)/2;goldSurfaces.push(panel(r,c-a,height,axis==='z'?u:wx,26+start+height/2,axis==='x'?u:wz,angle,shoppingWash));}}
     // Subtle golden architectural corner highlight on upper piers
     if(b.streetIndex%3!==0&&start<=5&&end>5){const bottom=31.5,top=Math.min(26+end-.3,39),u=face.from+.28;if(top>bottom)facadeLights.push(cube(r,'#ffe5a5',axis==='z'?u:wx+side*.11,(bottom+top)/2,axis==='x'?u:wz+side*.11,axis==='x'?.07:.10,top-bottom,axis==='z'?.07:.10,true));}
    }
    if(!effModern){
     // Ground-floor rusticated stone plinth (levels 0..4)
     if(start<4){
      const plinthH=Math.min(end,4)-start;
      const isEntrance=(b.entranceAxis||'z')===axis&&(b.entranceSide??1)===side;
      if(isEntrance){
       const doorHalf=1.45;
       if(face.from<-doorHalf){
        const wLeft=-doorHalf-face.from,posLeft=(face.from-doorHalf)/2;
        panel(r,wLeft,plinthH,axis==='z'?posLeft:xx,26+start+plinthH/2,axis==='x'?posLeft:zz,angle,plinth);
       }
       if(face.to>doorHalf){
        const wRight=face.to-doorHalf,posRight=(doorHalf+face.to)/2;
        panel(r,wRight,plinthH,axis==='z'?posRight:xx,26+start+plinthH/2,axis==='x'?posRight:zz,angle,plinth);
       }
       if(26+plinthH>29.25){
        const lintelH=(26+plinthH)-29.25,lintelY=29.25+lintelH/2;
        panel(r,doorHalf*2,lintelH,axis==='z'?0:xx,lintelY,axis==='x'?0:zz,angle,plinth);
       }
      }else{
       panel(r,width,plinthH,xx,26+start+plinthH/2,zz,angle,plinth);
      }
     }
     // Upper classical granite facade
     if(end>4){const base=Math.max(start,4);panel(r,width,end-base,xx,26+(base+end)/2,zz,angle,dayGlass);}
     // Projecting stone entablature cornice at y=30.15 (ground floor roofline)
     const stoneBox=shopping?njCube:cube;
     if(start<=4&&end>=4){stoneBox(r,shopping?'#e4d7ba':'#ded6be',axis==='x'?xx+side*.12:xx,30.15,axis==='z'?zz+side*.12:zz,axis==='x'?.28:width+.3,.3,axis==='z'?.28:width+.3);}
     // Projecting intermediate string courses
     for(let level=Math.max(start,5);level<end;level++)if(level%s.floor===0){stoneBox(r,shopping?'#e4d7ba':'#dfd7c2',axis==='x'?xx+side*.08:xx,26+level+.1,axis==='z'?zz+side*.08:zz,axis==='x'?.18:width+.15,.16,axis==='z'?.18:width+.15);}
     // Vertical classical pilasters framing window bays
     if(end>4){for(let u=face.from;u<=face.to;u+=s.spacing){const px=axis==='x'?xx+side*.08:u,pz=axis==='z'?zz+side*.08:u;stoneBox(r,shopping?'#e4d7ba':'#ddd5c0',px,26+(Math.max(start,4)+end)/2,pz,axis==='x'?.16:.34,end-Math.max(start,4),axis==='z'?.16:.34);}}
     // Roof parapet balustrade along top eave
     if(end===s.height){stoneBox(r,shopping?'#d7c7a5':'#d5cbad',axis==='x'?xx+side*.16:xx,26+end+.18,axis==='z'?zz+side*.16:zz,axis==='x'?.36:width+.4,.35,axis==='z'?.36:width+.4);stoneBox(r,shopping?'#efe6cf':'#e0d7c2',axis==='x'?xx+side*.12:xx,26+end+.56,axis==='z'?zz+side*.12:zz,axis==='x'?.2:width+.25,.42,axis==='z'?.2:width+.25);}
     // Nanjing East Road enhanced historic facade articulation (bundled into 4 warm golden sandstone trims + static batch!)
     if(shopping&&(b.entranceAxis||'z')===axis&&(b.entranceSide??1)===side){
      const streetIdx=b.streetIndex??0;
      const isCornerLedFace=b.id==='nanjing-infill-1--74';
      // Ground-floor rusticated ashlar stone piers, stepped semicircular arch spandrels & keystones (strictly clear of Metro #1/#4 canopies!)
      // Varied ground-floor typology by streetIndex%3: 0=warm golden gallery arches, 1=flagship 3D vitrine arches, 2=pure original historic stone facade!
      if(start<4){
       const frontStyle=streetIdx%3;
       for(const pu of [-4.85,-1.55,1.55,4.85]){
        if(pu<face.from-.1||pu>face.to+.1||nearMetroCanopy(b.x+.5+pu,side))continue;
        njCube(r,'#d7c7a5',pu,26.32,zz+side*.17,.48,.64,.32);
        njCube(r,'#e4d7ba',pu,28.12,zz+side*.13,.38,3.0,.24);
        // Alternating rusticated ashlar quoin stone blocks along pier
        for(const qy of [27.0,27.7,28.4,29.1])njCube(r,'#d7c7a5',pu,qy,zz+side*.18,.44,.34,.28);
        njCube(r,'#efe6cf',pu,29.74,zz+side*.18,.50,.28,.34);
       }
       // Stepped blocky stone arch spandrels, keystones & warm glowing interior soffits (pure stone mansions keep center doorway arch only!)
       const archBays=frontStyle===2?[[0,2.7]]:[[0,2.7],[-3.2,2.7],[3.2,2.7]];
       for(const [au,aw] of archBays){
        if(au-aw/2<face.from-.2||au+aw/2>face.to+.2)continue;
        if(nearMetroCanopy(b.x+.5+au-aw/2,side)||nearMetroCanopy(b.x+.5+au+aw/2,side))continue;
        const archHalf=aw/2;
        njCube(r,'#e4d7ba',au,29.52,zz+side*.16,aw+.08,.24,.24);
        njCube(r,'#efe6cf',au,29.62,zz+side*.22,.44,.38,.30);
        // Warm golden light washing the underside of every ground-floor stone arch!
        facadeLights.push(cube(r,'#ffecad',au,29.36,zz+side*.13,aw-.34,.09,.14,true));
        // Sculpted semicircular stepped stone arch voussoirs curving cleanly around top corners of doorway & showcase bays
        for(const as of [-1,1]){
         njCube(r,'#efe6cf',au+as*(archHalf-.44),29.36,zz+side*.17,.46,.24,.24);
         njCube(r,'#e4d7ba',au+as*(archHalf-.18),29.18,zz+side*.17,.38,.38,.24);
         njCube(r,'#d7c7a5',au+as*(archHalf-.07),28.86,zz+side*.17,.22,.34,.22);
        }
        // Style 0 ('transparent-interior'): clean flush warm golden arched boutique gallery windows on flanks (zero protruding boxes!)
        if(frontStyle===0&&au!==0){
         njCube(r,'#e4d7ba',au,26.32,zz+side*.16,aw-.04,.64,.22);
         panel(r,2.24,2.42,au,27.86,zz+side*.12,angle,nanjingWinDay);
         facadeLights.push(panel(r,2.20,2.38,au,27.86,zz+side*.135,angle,nanjingWinNight));
        }
       }
      }
      // Enhanced stepped entablature cornice with classical dentils + warm uplight rhythm at y=30.3
      if(start<=4&&end>=4){
       njCube(r,'#efe6cf',xx,30.36,zz+side*.24,width+.46,.22,.44);
       for(let du=face.from+.5;du<=face.to-.5;du+=1.1){
        if(nearMetroCanopy(b.x+.5+du,side))continue;
        njCube(r,'#d7c7a5',du,29.96,zz+side*.18,.22,.16,.24);
       }
       // Warm architectural uplight strips tucked cleanly under the main stone cornice
       for(const lu of [-4.6,-2.4,0,2.4,4.6]){
        if(lu<face.from||lu>face.to)continue;
        facadeLights.push(cube(r,'#ffeba8',lu,30.22,zz+side*.28,.55,.06,.12,true));
       }
      }
      // Rich warm Shanghai red-brick upper walls on 2/3 of buildings (incl. both foregrounds!) & bold golden sandstone pilasters
      if(end>4){
       const base=Math.max(start,4),spanH=end-base;
       if(streetIdx%3!==2||isCornerLedFace){
        const bp=panel(r,width-.06,spanH-.06,xx,26+base+spanH/2,zz+side*.03,angle,nanjingBrickMat);
        const uv=bp.geometry.attributes.uv;
        for(let k=0;k<uv.count;k++)uv.setXY(k,uv.getX(k)*width/2.1,uv.getY(k)*spanH/2.1);
       }
       for(let u=face.from;u<=face.to;u+=s.spacing){
        if(isCornerLedFace&&u>-5.2&&u<4.4&&base<10)continue;
        njCube(r,'#e4d7ba',u,26+base+.22,zz+side*.15,.50,.36,.26);
        njCube(r,'#efe6cf',u,26+end-.2,zz+side*.16,.52,.30,.28);
       }
       // Dense paired tall rectangular warm-glowing 6-pane European French windows across EVERY upper bay!
       for(let level=Math.max(base,5);level<end-1;level+=3){
        const wy=26+level+.78;
        if(isCornerLedFace&&wy>30.5&&wy<36.4)continue;
        for(const bayU of [-3.15,0,3.15]){
         if(bayU-1.1<face.from||bayU+1.1>face.to)continue;
         // Ornate sandstone window lintel hood + sill spanning the twin-window bay
         njCube(r,'#efe6cf',bayU,wy+1.00,zz+side*.15,2.24,.16,.24);
         njCube(r,'#e4d7ba',bayU,wy-.98,zz+side*.16,2.26,.14,.26);
         facadeLights.push(cube(r,'#ffe8a6',bayU,wy-1.08,zz+side*.19,.62,.05,.08,true));
         for(const pairOff of [-.52,.52]){
          const wu=bayU+pairOff;
          panel(r,.84,1.80,wu,wy,zz+side*.12,angle,nanjingWinDay);
          // ~94% of palace windows warmly glowing at night (golden cohesive street canyon, zero black holes!)
          if(((streetIdx*7+level*3+Math.round(wu*2))&15)!==0){
           facadeLights.push(panel(r,.82,1.76,wu,wy,zz+side*.135,angle,nanjingWinNight));
          }
         }
        }
       }
      }
      // Continuous carved cream-stone balustrades (2F) & thin black wrought-iron French balconies (3F+)
      for(let level=Math.max(start,4);level<end-1;level++){
       if((level-4)%3!==0)continue;
       const balY=26+level+.76;
       if(isCornerLedFace&&balY>30.4&&balY<36.5)continue;
       for(const u of [-3.15,0,3.15]){
        if(u-1.15<face.from||u+1.15>face.to)continue;
        const bw=2.12,projZ=zz+side*.36;
        // Projecting sandstone balcony slab + brackets
        njCube(r,'#e4d7ba',u,balY,zz+side*.22,bw+.18,.15,.44);
        njCube(r,'#d7c7a5',u-bw*.36,balY-.15,zz+side*.17,.16,.18,.26);
        njCube(r,'#d7c7a5',u+bw*.36,balY-.15,zz+side*.17,.16,.18,.26);
        if(level===4){
         // 2nd floor: classical carved cream stone balustrade
         njCube(r,'#efe6cf',u,balY+.60,projZ,bw+.08,.10,.13);
         for(let k=-3;k<=3;k++)njCube(r,'#e4d7ba',u+k*.32,balY+.32,projZ,.11,.48,.11);
        }else{
         // Upper floors: thin black wrought-iron Juliet balcony railing & pickets
         cube(r,'#171a1f',u,balY+.62,projZ,bw,.05,.05);
         cube(r,'#171a1f',u,balY+.14,projZ,bw,.04,.04);
         cube(r,'#171a1f',u-bw/2,balY+.38,zz+side*.21,.05,.50,.34);
         cube(r,'#171a1f',u+bw/2,balY+.38,zz+side*.21,.05,.50,.34);
         for(let k=-4;k<=4;k++)cube(r,'#1c2026',u+k*(bw/8.6),balY+.38,projZ,.034,.48,.034);
        }
       }
      }
      // Crown roof eave dentils, warm parapet uplights & corner pedestals
      if(end===s.height){
       njCube(r,'#efe6cf',xx,26+end+.42,zz+side*.25,width+.52,.22,.46);
       facadeLights.push(cube(r,'#ffe7a3',xx,26+end+.28,zz+side*.26,width+.2,.07,.10,true));
       for(const pu of [face.from,0,face.to])njCube(r,'#efe6cf',pu,26+end+.94,zz+side*.16,.54,.68,.42);
      }
     }
    }
    if(effModern&&!(!west&&b.x<305&&b.z>-125&&b.z<195&&!['convention','mall'].includes(b.kind)&&s.height>=16)){
     const skin=panel(r,width,end-start,xx,26+(start+end)/2,zz,angle,dayGlass),uv=skin.geometry.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*width/4,uv.getY(i)*(end-start)/4);
     if(!west)skin.userData.eastDayOnly=true;
     // Intersecting façade strips can share depth at their joints.
     for(let level=start;level<end;level++)if(level%s.floor===0){
      const mb=cube(r,s.seed%2?'#a8b7b8':'#67787e',xx,26+level+.12,zz,axis==='x'?.08:width,.18,axis==='z'?.08:width);mb.userData.keepBatchOrder=true;if(!west)mb.userData.eastDayOnly=true;}
     for(let u=face.from;u<=face.to;u+=s.spacing){
      const mv=cube(r,'#87989a',axis==='x'?xx:u,26+(start+end)/2,axis==='z'?zz:u,axis==='x'?.08:.1,end-start,axis==='z'?.08:.1);mv.userData.keepBatchOrder=true;if(!west)mv.userData.eastDayOnly=true;}
    }
    for(let level=start;level<end-1;level++)if(level%s.floor===1){
     // Nanjing street-front bays already have our crisp paired 6-pane French windows above;
     // preserve only the single audited floor on nanjing-infill-1--113 so zero legacy black boxes overlap the paired grid!
     const isShoppingFront=shopping&&(b.entranceAxis||'z')===axis&&(b.entranceSide??1)===side;
     if(isShoppingFront&&!(b.id==='nanjing-infill-1--113'&&level===4))continue;
     const placed=[];
     for(let u=face.from;u<=face.to;u++){
      if((u+s.seed)%s.spacing!==0||Math.abs(u)<=1&&level<4)continue;
      const windowOffset=isShoppingFront ? .15 : .015;
      let drawU=u;const windowY=27+level;
      // Projecting lintels can cover nearby upper windows from street level.
      // Reserve space on both sides using the actual shop plaque dimensions.
      if(windowOffset===.15&&windowY>=29&&windowY<=32){const edge=shopPlaqueHalfWidth(b,width)+.85;if(Math.abs(drawU)<edge)drawU=drawU<0?-edge:edge;if(drawU<face.from+.4||drawU>face.to-.4)continue;}
      if(placed.some(q=>Math.abs(q-drawU)<.85))continue;placed.push(drawU);
      const px=axis==='x'?xx+side*windowOffset:drawU,pz=axis==='z'?zz+side*windowOffset:drawU;
      if(!effModern&&!isShoppingFront)panel(r,.8,1.7,px,windowY,pz,angle,west?historicWinDay:facadeMat('#58747a'));
      // Occupied rooms vary per building and floor, avoiding identical luminous grids.
      // East-bank modern towers use full high-res volumetric interior-lit glass facades instead of single square patches.
      if(west||!effModern){const window=panel(r,.7,1.35,axis==='x'?px+side*.02:px,windowY,axis==='z'?pz+side*.02:pz,angle,nightMaterial);window.userData.lightGroup=windowLightGroup(b,level,u,`${axis}:${side}:${face.at}`);windows.push(window);}
      // Warmly light Nanjing side-return upper windows exposed at height transitions (prevents stray black side windows!)
      if(shopping&&!isShoppingFront&&axis==='x'&&level>=5&&((u+level)&3)!==0)facadeLights.push(panel(r,.74,1.55,px+side*.025,windowY,pz,angle,nanjingWinNight));
     }
    }
    if((start===0||end===s.height)&&(!/back|infill|front|density/.test(b.id)||s.seed%4===0))facadeLights.push(cube(r,glow,xx,26+end+.12,zz,axis==='x'?.12:width,.12,axis==='z'?.12:width,true));
   }
   start=end;
  }
  if((s.form==='lantern'||s.form==='deco')&&s.seed%3===0)facadeLights.push(cube(r,glow,0,28+s.height,0,2.15,3,2.15,true));
 }
 for(const b of ALL_BUILDINGS){const {x,z,rx,rz,h}=b,r=new THREE.Group(),west=b.bank==='west',gold=b.kind==='gold',side=b.entranceSide??1,front=side>0?rx+.515:-rx-.515;r.position.set(x+.5,0,z+.5);
  const lightStart=[windows.length,facadeLights.length,goldSurfaces.length];
  if(!/back|infill|front|density/.test(b.id)||b.id==='pudong-infill-187-89'||b.id.startsWith('nanjing-')&&b.name!=='南京东路沿街商厦')label(b.name,buildingEntrance(b,2).x,30,buildingEntrance(b,2).z);
  const style=buildingStyle(b);
  if(b.bank==='east'&&style.modern){
   const isCoreLujiazui=b.z>=-46&&b.z<=185&&b.x<=288;
   // 1. Ultra-crisp 512x1024 dark-glass architectural interior facades across ALL Pudong skyscrapers
   //    (Lujiazui core = fog:false razor clarity; outer horizon ring = fog:true organic distance depth!)
   const isTomson=b.id==='pudong-infill-southeast-2';
   const interiorMat=!isCoreLujiazui?((style.seed&1)?pudongOuterMat1:pudongOuterMat0)
    :isTomson||b.id.startsWith('shangrila')||b.id==='ifc-north'?pudongInteriorMat0
    :b.id==='boc-pudong'||b.id==='ifc-south'||b.id==='bocom'||b.id==='citi'?pudongInteriorMat1
    :[pudongInteriorMat0,pudongInteriorMat1,pudongInteriorMat2][style.seed%3];
   // 2. Real-Shanghai restrained light-show on Lujiazui Core Peninsula only (zero outer floating washes!)
   const isFlagshipMedia=isCoreLujiazui&&b.id!=='aurora'&&!isTomson&&(['shangrila-river','ifc-north','boc-pudong','bank-shanghai','citi'].includes(b.id)||(b.id.startsWith('pudong-front-')&&(style.seed%4===0)));
   const hasCrownWash=isCoreLujiazui&&b.id!=='aurora'&&!isTomson&&(isFlagshipMedia||['ifc-south','shangrila-grand','bocom','bea'].includes(b.id)||b.id.startsWith('pudong-front-')||(b.x<260&&style.height>=22));
   const washMat=isFlagshipMedia?skylineWashMatB:skylineMaterial;
   const crownMat=(['shangrila-river','shangrila-grand','ifc-north','bank-shanghai'].includes(b.id)||(style.seed&1)===0)?skylineCrownMatB:skylineCrownMatA;
   let st=4;
   while(st<style.height){
    const q=buildingSection(b,style,st);let en=st+1;
    while(en<style.height&&JSON.stringify(buildingSection(b,style,en))===JSON.stringify(q))en++;
    // Keep Tomson Riviera's real walkable panoramic private suite window (world y=76..81) 100% open & unobstructed!
    const bands=isTomson?[[st,Math.min(en,50)],[Math.max(st,55),en]].filter(([a,c])=>c>a):[[st,en]];
    for(const [bSt,bEn] of bands){
     const spanH=bEn-bSt,cy=26+(bSt+bEn)/2;
     const vBot=Math.max(0,(bSt-4)/(style.height-4||1)),vTop=Math.min(1,(bEn-4)/(style.height-4||1));
     for(const face of facadeRuns(q)){
      const {xx,zz,angle,width,axis,side}=face;
      const off=isTomson?.14:.36;
      const p=panel(r,width-.04,spanH-.04,axis==='x'?xx+side*off:xx,cy,axis==='z'?zz+side*off:zz,angle,interiorMat);
      const uv=p.geometry.attributes.uv,uOff=((style.seed%7)/7),vOff=((style.seed%5)/5);
      const uRep=Math.max(.65,width/11.5),vRep=Math.max(.35,spanH/32);
      for(let k=0;k<uv.count;k++)uv.setXY(k,uv.getX(k)*uRep+uOff,uv.getY(k)*vRep+vOff);
      p.userData.range=520;facadeLights.push(p);
      if(hasCrownWash&&!(face.axis==='x'&&face.side===1)){
       const wp=panel(r,width+.08,spanH+.08,axis==='x'?xx+side*.50:xx,cy,axis==='z'?zz+side*.50:zz,angle,washMat);
       const wuv=wp.geometry.attributes.uv;
       for(let k=0;k<wuv.count;k++)wuv.setY(k,wuv.getY(k)>.5?vTop:vBot);
       wp.userData.range=520;skylineLEDs.push(wp);
      }
     }
    }
    st=en;
   }
   // 3. Sculptural 3D architectural rooftop crowns, steel parapet collars, spires & red aviation warning beacons!
   const qTop=buildingSection(b,style,style.height-1),topY=26+style.height;
   if(b.id==='ifc-north'||b.id==='ifc-south'){
    // Iconic Shanghai IFC faceted crystalline glass diamond crown with dark architectural steel ridges (zero flat pastel cone!)
    const collar=cube(r,'#16202e',0,topY+.75,0,qTop.rx*2+.7,1.5,qTop.rz*2+.7);collar.userData.range=520;
    const crownRim=cube(r,'#6cb8ff',0,topY+1.55,0,qTop.rx*2+.82,.24,qTop.rz*2+.82,true);crownRim.material=crownMat;crownRim.userData.range=520;skylineLEDs.push(crownRim);
    const crR=Math.min(qTop.rx,qTop.rz)*1.04;
    const crystal=new THREE.Mesh(new THREE.CylinderGeometry(.55,crR,5.2,4),crownMat);
    crystal.rotation.y=Math.PI/4;crystal.position.set(0,topY+4.2,0);crystal.userData.range=520;r.add(crystal);skylineLEDs.push(crystal);
    for(const [ry,rr] of [[2.8,crR*.88],[4.2,crR*.62],[5.5,crR*.36]]){
     const cage=cube(r,'#121b28',0,topY+ry,0,rr*1.46,.22,rr*1.46);cage.userData.range=520;
    }
    const beacon=cube(r,'#ff2a3c',0,topY+7.1,0,.32,.32,.32,true);beacon.material=aviationBeaconMat;beacon.userData.range=520;facadeLights.push(beacon);
   }else if(b.id==='boc-pudong'){
    const cap=cube(r,'#1a2636',0,topY+1.1,0,qTop.rx*2+.6,2.2,qTop.rz*2+.6);cap.userData.range=520;
    const rim=cube(r,'#6cb8ff',0,topY+2.25,0,qTop.rx*2+.72,.30,qTop.rz*2+.72,true);rim.material=crownMat;rim.userData.range=520;skylineLEDs.push(rim);
    for(const sz of [-1.8,1.8]){
     const spire=cube(r,'#8ea4b8',0,topY+6.2,sz,.22,8.0,.22);spire.userData.range=520;
     const tip=cube(r,'#ff2a3c',0,topY+10.4,sz,.30,.30,.30,true);tip.material=aviationBeaconMat;tip.userData.range=520;facadeLights.push(tip);
    }
   }else if(isCoreLujiazui&&style.height>=22&&b.id!=='aurora'){
    const collar=cube(r,'#151f2d',0,topY+.55,0,qTop.rx*2+.5,1.1,qTop.rz*2+.5);collar.userData.range=520;
    const band=cube(r,'#ffda82',0,topY+1.15,0,qTop.rx*2+.64,.24,qTop.rz*2+.64,true);band.material=crownMat;band.userData.range=520;skylineLEDs.push(band);
    if(style.height>=32){
     const pent=cube(r,'#121a26',0,topY+2.05,0,qTop.rx*1.35,1.7,qTop.rz*1.35);pent.userData.range=520;
     const pBand=cube(r,'#ffda82',0,topY+2.95,0,qTop.rx*1.44,.22,qTop.rz*1.44,true);pBand.material=crownMat;pBand.userData.range=520;skylineLEDs.push(pBand);
     if(style.height>=38&&(style.seed%2===0)){
      const mast=cube(r,'#7e92a6',0,topY+5.8,0,.18,5.6,.18);mast.userData.range=520;
      const bcn=cube(r,'#ff2a3c',0,topY+8.8,0,.28,.28,.28,true);bcn.material=aviationBeaconMat;bcn.userData.range=520;facadeLights.push(bcn);
     }
    }
   }
  }
  // Aurora Plaza (震旦大厦) iconic blazing red "震旦" rooftop lightbox + luminous west-facing Bund media screen!
  if(b.id==='aurora'){
   const qAu=buildingSection(b,style,Math.min(20,style.height-1)),qAuTop=buildingSection(b,style,style.height-1);
   const aCanvas=document.createElement('canvas');aCanvas.width=256;aCanvas.height=128;
   const aCtx=aCanvas.getContext('2d');
   if(aCtx){
    aCtx.fillStyle='#a80c1c';aCtx.fillRect(0,0,256,128);
    aCtx.fillStyle='#f01e34';aCtx.fillRect(6,6,244,116);
    aCtx.fillStyle='#ffffff';aCtx.textAlign='center';aCtx.textBaseline='middle';
    if(aCtx.fillText){aCtx.font='bold 64px "Microsoft YaHei",sans-serif';aCtx.fillText('震 旦',128,48);aCtx.font='bold 28px sans-serif';aCtx.fillText('AURORA',128,98);}
   }
   const aTex=new THREE.CanvasTexture(aCanvas);aTex.colorSpace=THREE.SRGBColorSpace;
   const sW=Math.max(10.0,qAuTop.rz*2.15),mW=Math.max(8.4,qAu.rz*1.85);
   const aBack=cube(r,'#1e181c',-qAuTop.rx-.58,26+style.height+4.2,0,.44,5.6,sW+.4);aBack.userData.isPudongNight=true;facadeLights.push(aBack);
   const aSign=new THREE.Mesh(new THREE.PlaneGeometry(sW,5.2),new THREE.MeshBasicMaterial({map:aTex,fog:false,polygonOffset:true,polygonOffsetFactor:-8,polygonOffsetUnits:-16}));
   aSign.rotation.y=-Math.PI/2;aSign.position.set(-qAuTop.rx-1.10,26+style.height+4.2,0);aSign.renderOrder=4;aSign.userData.range=420;aSign.userData.isPudongNight=true;r.add(aSign);facadeLights.push(aSign);
   const scCanvas=document.createElement('canvas');scCanvas.width=128;scCanvas.height=256;
   const scCtx=scCanvas.getContext('2d');
   if(scCtx){
    const g=scCtx.createLinearGradient?.(0,0,0,256);
    if(g){g.addColorStop(0,'#bfe4ff');g.addColorStop(.25,'#effaff');g.addColorStop(.65,'#ffffff');g.addColorStop(1,'#cdeaff');scCtx.fillStyle=g;}
    else scCtx.fillStyle='#e6f6ff';
    scCtx.fillRect(0,0,128,256);
    scCtx.fillStyle='rgba(80,140,210,0.14)';for(let y=12;y<256;y+=16)scCtx.fillRect(0,y,128,2);
    scCtx.fillStyle='#1d2b3b';scCtx.fillRect(0,0,128,4);scCtx.fillRect(0,252,128,4);scCtx.fillRect(0,0,4,256);scCtx.fillRect(124,0,4,256);
   }
   const scTex=new THREE.CanvasTexture(scCanvas);scTex.colorSpace=THREE.SRGBColorSpace;
   auroraScreenMat=new THREE.MeshBasicMaterial({map:scTex,color:'#e2f4ff',fog:false,polygonOffset:true,polygonOffsetFactor:-8,polygonOffsetUnits:-16});
   const aScreen=new THREE.Mesh(new THREE.PlaneGeometry(mW,24.5),auroraScreenMat);
   aScreen.rotation.y=-Math.PI/2;aScreen.position.set(-qAu.rx-1.04,26+style.height*.56,0);aScreen.renderOrder=4;aScreen.userData.range=420;aScreen.userData.isPudongNight=true;r.add(aScreen);facadeLights.push(aScreen);
  }
  if(b.id==='pudong-infill-southeast-2'){
   // Warm stone piers, recessed glazing and deep horizontal residential balconies.
   for(let level=4;level<58;level+=4){const y=26+level;
    for(const zz of [-rz-.55,rz+.55])cube(r,'#c9bc97',0,y,zz,rx*2+1.1,.28,.36);
    for(const xx of [-rx-.55,rx+.55])if(xx>0||y<77||y>80)cube(r,'#c9bc97',xx,y,0,.36,.28,rz*2+1.1);
   }
   for(const xx of [-rx+.5,rx-.5])for(const zz of [-rz-.55,rz+.55])cube(r,'#d2c5a3',xx,56,zz,.4,59,.25);
   for(const xx of [-rx-.55,rx+.55])for(const zz of [-rz+.5,rz-.5])cube(r,'#d2c5a3',xx,56,zz,.25,59,.4);
   cube(r,'#c5b68e',0,86.7,0,rx*2+2,1.1,rz*2+2);
  }
  if(style.form!=='landmark'){
   architecturalFacade(r,b,style);
   if(b.id.startsWith('nanjing-')){
    const si=b.streetIndex??0,topY=26+style.height,tz=(b.entranceSide??1)*2.55;
    if(si===0||si===20||si===21){
     // 永安百货「绮云阁」阶梯式柱廊角亭 (Wing On Qiyunge tiered pavilion cupola — street-edge silhouette on right vista!)
     njCube(r,'#d7c7a5',0,topY+1.1,tz,5.0,2.2,5.0);
     njCube(r,'#efe6cf',0,topY+2.35,tz,5.5,.36,5.5);
     njCube(r,'#e4d7ba',0,topY+3.2,tz,4.3,1.35,4.3);
     cube(r,'#241e18',0,topY+5.4,tz,2.8,3.2,2.8);
     facadeLights.push(cube(r,'#ffe094',0,topY+5.4,tz,2.95,2.75,2.95,true));
     for(const px of [-1.75,0,1.75])for(const pz of [-1.75,1.75])njCube(r,'#efe6cf',px,topY+5.4,tz+pz,.42,3.4,.42);
     for(const px of [-1.75,1.75])njCube(r,'#efe6cf',px,topY+5.4,tz,.42,3.4,.42);
     njCube(r,'#efe6cf',0,topY+7.25,tz,4.5,.44,4.5);
     njCube(r,'#e4d7ba',0,topY+8.3,tz,3.2,1.7,3.2);
     facadeLights.push(cube(r,'#ffe49e',0,topY+8.3,tz,3.28,.40,3.28,true));
     njCube(r,'#d7c7a5',0,topY+9.75,tz,2.2,1.35,2.2);
     njCube(r,'#c8b691',0,topY+10.9,tz,1.35,1.0,1.35);
     njCube(r,'#efe6cf',0,topY+12.5,tz,.22,2.5,.22);
     facadeLights.push(cube(r,'#ffeba8',0,topY+7.48,tz,4.62,.10,4.62,true),cube(r,'#ffeda8',0,topY+13.8,tz,.28,.50,.28,true));
    }else if(si===1||si===9){
     // 先施风格圆形大钟楼 (Sincere-style stepped clock tower on street-edge of tall si=9 h=19 — soaring cleanly into left vista!)
     njCube(r,'#d7c7a5',0,topY+1.2,tz,5.2,2.4,5.2);
     njCube(r,'#efe6cf',0,topY+2.55,tz,5.6,.36,5.6);
     njCube(r,'#e4d7ba',0,topY+4.55,tz,4.2,3.7,4.2);
     for(const [cx,cz] of [[1.95,1.95],[-1.95,1.95],[1.95,-1.95],[-1.95,-1.95]])njCube(r,'#efe6cf',cx,topY+4.55,tz+cz,.50,3.8,.50);
     // 4-sided crisp circular clock faces (day + glowing night texture panels, 0 crude blocks!)
     for(const [dx,dz,rot] of [[0,2.14,0],[0,-2.14,Math.PI],[2.14,0,Math.PI/2],[-2.14,0,-Math.PI/2]]){
      panel(r,2.25,2.25,dx,topY+4.6,tz+dz,rot,clockFaceDayMat);
      facadeLights.push(panel(r,2.25,2.25,dx*1.03,topY+4.6,tz+dz*1.03,rot,clockFaceNightMat));
     }
     njCube(r,'#efe6cf',0,topY+6.55,tz,4.65,.38,4.65);
     njCube(r,'#d7c7a5',0,topY+7.75,tz,3.1,2.0,3.1);
     facadeLights.push(cube(r,'#ffe39b',0,topY+7.75,tz,3.18,.45,3.18,true));
     njCube(r,'#c8b691',0,topY+9.4,tz,2.1,1.4,2.1);
     njCube(r,'#efe6cf',0,topY+11.2,tz,.22,2.4,.22);
     facadeLights.push(cube(r,'#ffeba8',0,topY+12.45,tz,.26,.44,.26,true));
    }else if(si===10){
     // 东口绿顶古典角亭 (Green-copper domed corner turret peeking behind left Sincere clock tower, exact reference silhouette!)
     njCube(r,'#e4d7ba',0,topY+1.0,tz,4.4,2.0,4.4);
     njCube(r,'#efe6cf',0,topY+2.15,tz,4.8,.32,4.8);
     njCube(r,'#d7c7a5',0,topY+3.35,tz,3.4,2.1,3.4);
     facadeLights.push(cube(r,'#ffe29c',0,topY+3.35,tz,3.48,.48,3.48,true));
     cube(r,'#4e7a68',0,topY+4.95,tz,2.6,1.3,2.6);
     cube(r,'#5c8e7a',0,topY+5.95,tz,1.7,.9,1.7);
     njCube(r,'#efe6cf',0,topY+7.0,tz,.18,1.5,.18);
    }
   }
   scene.add(r);continue;
  }
  const tiledPanel=(w,ht,px,py,pz,ang,material,tile=4.4)=>{
   const m=panel(r,w,ht,px,py,pz,ang,material),uv=m.geometry.attributes.uv;
   const uRep=Math.max(.5,w/tile),vRep=Math.max(.5,ht/tile);
   for(let k=0;k<uv.count;k++)uv.setXY(k,uv.getX(k)*uRep,uv.getY(k)*vRep);
   return m;
  };
  const isBrickBund=west&&b.kind==='brick';
  const isPeace=b.id==='peace',isHsbc=b.id==='hsbc',isCustoms=b.id==='customs',isBank=b.id==='bank';
  const upperWallMat=isBrickBund?bundBrickMat:bundGraniteMat;
  const plinthWallMat=isBrickBund?bundBrickMat:bundPlinthMat;
  for(const [xx,zz,angle,width,fAxis,fSide]of [[rx+.516,0,Math.PI/2,rz*2+1,'x',1],[-rx-.516,0,-Math.PI/2,rz*2+1,'x',-1],[0,rz+.516,0,rx*2+1,'z',1],[0,-rz-.516,Math.PI,rx*2+1,'z',-1]]){
   if(!west)continue;
   const isFront=fAxis==='x'&&fSide===side;
   const isBack=fAxis==='x'&&fSide===-side;
   const isSide=fAxis==='z';
   // Helper to offset cleanly along face normal & tangent u
   const facePos=(u,off)=>fAxis==='x'?[xx+fSide*off,u]:[u,zz+fSide*off];
   const faceBox=(col,u,y,off,depth,ht,span)=>fAxis==='x'?bhCube(r,col,xx+fSide*off,y,u,depth,ht,span):bhCube(r,col,u,y,zz+fSide*off,span,ht,depth);
   const faceGlow=(col,u,y,off,depth,ht,span)=>fAxis==='x'?cube(r,col,xx+fSide*off,y,u,depth,ht,span,true):cube(r,col,u,y,zz+fSide*off,span,ht,depth,true);

   // 1. Ground-floor rusticated stone plinth (keep front central doorway dz in [-1.45,1.45], y=26..29.25 100% OPEN & WALKABLE!)
   if(isFront){
    const dH=1.45,halfW=width/2,wSide=halfW-dH,posSide=(dH+halfW)/2;
    if(wSide>0){
     tiledPanel(wSide,4,xx,28,-posSide,angle,plinthWallMat,4.2);
     tiledPanel(wSide,4,xx,28,posSide,angle,plinthWallMat,4.2);
    }
    tiledPanel(dH*2,.75,xx,29.625,0,angle,plinthWallMat,4.2);
    // Grand sculpted semicircular granite entrance portal arch, stepped voussoirs, keystone & twin classic bronze lanterns
    for(const ds of [-1,1]){
     faceBox('#cbbda0',ds*1.76,26.36,.24,.44,.72,.52);
     faceBox('#dfd5bc',ds*1.76,28.15,.20,.36,2.88,.44);
     for(const qy of [27.05,27.78,28.50,29.18])faceBox('#ebe2cc',ds*1.76,qy,.25,.42,.30,.48);
     faceBox('#ebe2cc',ds*1.76,29.64,.26,.48,.28,.54);
     // Stepped semicircular voussoirs framing the open arched portal
     faceBox('#ebe2cc',ds*1.32,29.34,.22,.32,.26,.42);
     faceBox('#dfd5bc',ds*.96,29.52,.22,.32,.24,.44);
     faceBox('#ebe2cc',ds*.52,29.62,.22,.32,.24,.46);
     // Flanking warm Bund bronze architectural wall lanterns (strictly outside doorway!)
     const lz=ds*Math.min(halfW-.55,2.28);
     faceBox('#252930',lz,28.48,.24,.34,.08,.12);
     faceBox('#252930',lz,28.86,.36,.20,.14,.20);
     faceBox('#252930',lz,28.34,.36,.18,.10,.18);
     facadeLights.push(faceGlow('#ffecaa',lz,28.60,.36,.18,.38,.18));
    }
    // Protruding central stone keystone + warm recessed arch soffit light
    faceBox('#ebe2cc',0,29.68,.28,.38,.44,.48);
    facadeLights.push(faceGlow('#ffecaa',0,29.36,.18,.22,.09,2.45));
    // HSBC iconic triple-arch entrance & bronze Stephen & Stitt lion statues on granite plinths (clear of doorway!)
    if(isHsbc){
     for(const ds of [-1,1]){
      const lz=ds*2.55;
      bhCube(r,'#cbbda0',front+side*.72,26.44,lz,.74,.88,.54);
      bhCube(r,'#ebe2cc',front+side*.72,26.92,lz,.82,.12,.62);
      bhCube(r,'#433b31',front+side*.72,27.28,lz,.66,.58,.36);
      bhCube(r,'#433b31',front+side*.94,27.54,lz,.30,.34,.30);
     }
    }
   }else{
    tiledPanel(width,4,xx,28,zz,angle,plinthWallMat,4.2);
   }

   // 2. Upper carved masonry wall (leave Peace Hotel's real walkable dining loggia y=42.6..44.8, dz in [-4.4,4.4] 100% OPEN!)
   if(isPeace&&isFront){
    tiledPanel(width,12.6,xx,36.3,zz,angle,upperWallMat,4.4);
    tiledPanel(width,1.2,xx,45.4,zz,angle,upperWallMat,4.4);
    for(const ds of [-1,1])tiledPanel(2.1,2.2,xx,43.7,ds*5.45,angle,upperWallMat,4.4);
    // Art Deco stone sill & header framing Peace Restaurant's open river window
    faceBox('#ebe2cc',0,42.68,.22,.38,.22,8.9);
    faceBox('#ebe2cc',0,44.82,.22,.38,.26,8.9);
    for(const du of [-3.0,-1.0,1.0,3.0])faceBox('#dfd5bc',du,43.74,.14,.22,2.1,.24);
   }else{
    tiledPanel(width,h-4,xx,30+(h-4)/2,zz,angle,upperWallMat,4.4);
   }

   // 3. Heavy multi-stepped entablature cornice + 3D dentils at y=30.0..30.55 & rooftop dentil cornice + balustrade at y=26+h
   faceBox('#dfd5bc',0,30.16,.16,.34,.26,width+.36);
   faceBox('#ebe2cc',0,30.46,.24,.48,.24,width+.52);
   if(!isBack){
    for(let du=-width/2+.65;du<=width/2-.65;du+=1.15)faceBox('#cbbda0',du,29.96,.19,.24,.15,.22);
    // Tucked warm architectural cornice cove uplight (replaces flat yellow box wireframe!)
    facadeLights.push(faceGlow('#ffe292',0,30.29,.26,.10,.08,width-.5));
   }
   // Rooftop projecting classical entablature cornice cleanly sheathing the raw +/-1 block voxel overhang (y=26+h..27+h) in carved granite!
   faceBox('#cbbda0',0,26+h+.52,.52,1.12,1.14,width+2.24);
   faceBox('#ebe2cc',0,26+h+1.14,.62,1.32,.24,width+2.48);
   if(!isBack){
    for(let du=-width/2-.35;du<=width/2+.35;du+=1.15)faceBox('#dfd5bc',du,26+h-.10,.58,.46,.22,.26);
    facadeLights.push(faceGlow('#ffe292',0,26+h+.04,.82,.10,.08,width+1.4));
   }
   if(!(isPeace&&isFront)){
    // Carved cream-stone rooftop parapet balustrade + corner pedestals sitting cleanly atop the sheathed cornice
    faceBox('#ebe2cc',0,26+h+1.94,.48,.24,.14,width+1.72);
    for(let du=-width/2-.4;du<=width/2+.4;du+=1.1){
     const isCorner=Math.abs(du)>=width/2-.55||Math.abs(du)<.6;
     faceBox(isCorner?'#ebe2cc':'#dfd5bc',du,26+h+1.60,.48,isCorner?.38:.14,isCorner?.82:.58,isCorner?.42:.14);
    }
   }else{
    for(const ds of [-1,1])faceBox('#ebe2cc',ds*(width/2+.25),26+h+1.64,.48,.50,.90,.74);
   }

   // 4. Directional grazing night floodlight map (AdditiveBlending chiaroscuro — NEVER flat opaque yellow!)
   if(!isBack){
    const washH=(isPeace&&isFront)?16.4:h;
    const washX=fAxis==='x'?xx+fSide*.075:0,washZ=fAxis==='z'?zz+fSide*.075:0;
    const wp=panel(r,width,washH,washX,26+washH/2,washZ,angle,warmWash);
    goldSurfaces.push(wp);
   }

   const isArtDecoBund=isPeace||isBank||b.id==='avenue-2';
   const isHotelBund=isPeace||b.id==='peace-south';
   // Realistic Shanghai Bund night occupancy (~28% bank/office, ~42% hotel on front; quieter ~18% on side walls) + 2 warm brightness tiers!
   const bundRoomHash=(fl,col)=>Math.imul((style.seed>>>0)^Math.imul(fl+17,2246822519)^Math.imul(col+31,3266489917),668265263)>>>0;
   const bundWinLit=(fl,col,frontFace)=>{
    const r=(bundRoomHash(fl,col)%100);
    const pct=frontFace?(isHotelBund?(fl===0?52:40):(fl===0?38:28)):(isHotelBund?26:16);
    if(r>=pct)return 0; // dark recessed glass (real Bund floodlit chiaroscuro!)
    return r<pct*.46?2:1; // 2=warm chandelier, 1=soft subdued study lamp
   };
   const placeBundWindow=(cu,wy,winW,winH,useArch,flIdx,colIdx,frontFace)=>{
    const [wx,wz]=facePos(cu,.055);
    panel(r,winW,winH,wx,wy,wz,angle,useArch?bundArchWinDay:historicWinDay);
    const lit=bundWinLit(flIdx,colIdx,frontFace);
    if(lit>0){
     const nMat=useArch?(lit===2?bundArchWinNight:bundArchWinDim):(lit===2?historicWinNight:bundRectWinDim);
     const nw=panel(r,winW-.04,winH-.05,fAxis==='x'?wx+fSide*.018:wx,wy,fAxis==='z'?wz+fSide*.018:wz,angle,nMat);
     nw.userData.lightGroup=windowLightGroup(b,Math.round(wy-26),Math.round(cu),fAxis+fSide);windows.push(nw);
    }
   };

   // 5. Articulated architectural bays: Victorian red-brick colonial veranda (kind='brick') vs Neoclassical / Art Deco colonnade!
   if(isBrickBund&&!isBack){
    // Cream sandstone colonial veranda colonnade & semicircular arches across 1F & 2F (British Consulate & China Merchants #9)
    const bayStep=isFront?2.6:3.2;
    const bayCount=Math.max(2,Math.floor((width-1.6)/bayStep));
    const usableW=bayCount*bayStep;
    const startU=-usableW/2;
    for(let i=0;i<=bayCount;i++){
     const pu=startU+i*bayStep;
     if(isFront&&Math.abs(pu)<1.55)continue;
     faceBox('#ebe2cc',pu,28.0,.24,.34,3.8,.34);
     faceBox('#ebe2cc',pu,30.5+(h-4.6)/2,.22,.32,h-4.6,.32);
    }
    for(let i=0;i<bayCount;i++){
     const cu=startU+(i+.5)*bayStep;
     if(!(isFront&&Math.abs(cu)<1.6)){
      faceBox('#ebe2cc',cu,29.52,.22,.28,.26,bayStep-.22);
      placeBundWindow(cu,27.85,1.02,2.10,true,0,i,isFront);
      facadeLights.push(faceGlow('#ffe292',cu,29.36,.18,.14,.07,bayStep-.7));
     }
     let flIdx=1;
     for(let wy=32.4;wy<26+h-1.2;wy+=3.4,flIdx++){
      faceBox('#ebe2cc',cu,wy+1.16,.22,.26,.24,bayStep-.24);
      faceBox('#dfd5bc',cu,wy-1.08,.24,.28,.16,bayStep-.12);
      for(const k of [-.65,0,.65])faceBox('#ebe2cc',cu+k,wy-.76,.26,.10,.52,.10);
      faceBox('#ebe2cc',cu,wy-.48,.26,.14,.09,bayStep-.32);
      placeBundWindow(cu,wy,1.02,1.98,true,flIdx,i,isFront);
     }
    }
   }else if(!isBack){
    // Neoclassical / Beaux-Arts / Art Deco sculpted pilasters, style-authentic windows, carved pediments & wrought-iron balconies!
    const bayStep=isFront?(rz>=6?2.65:2.55):3.55;
    const bayCount=Math.max(2,Math.floor((width-1.4)/bayStep));
    const usableW=bayCount*bayStep,startU=-usableW/2;
    const colH=h-5.0;
    const colW=isFront?(isHsbc?.56:isCustoms?.48:isPeace||isBank?.42:.38):.28;
    // Vertical fluted classical pilasters / columns framing EVERY bay cleanly (ZERO columns crossing windows!)
    for(let i=0;i<=bayCount;i++){
     const pu=startU+i*bayStep;
     const isEdge=i===0||i===bayCount;
     const wCol=isEdge?colW+.10:colW;
     const proj=isFront?.24:.14;
     if(!(isFront&&Math.abs(pu)<1.55)){
      faceBox('#cbbda0',pu,28.0,proj-.04,wCol*.78,3.7,wCol+.08);
     }
     if(!(isPeace&&isFront&&Math.abs(pu)<4.4)){
      faceBox('#ebe2cc',pu,30.72,proj,wCol+.16,.40,wCol+.18);
      faceBox('#dfd5bc',pu,30.72+colH/2,proj,wCol,colH,wCol);
      faceBox('#ebe2cc',pu,30.72+colH-.16,proj,wCol+.18,.24,wCol+.22);
      faceBox('#ebe2cc',pu,30.72+colH+.10,proj,wCol+.26,.22,wCol+.28);
      if(isFront)facadeLights.push(faceGlow('#ffe292',pu,30.98,proj+wCol/2+.02,.08,.10,wCol*.75));
     }else{
      const finH=11.9;
      faceBox('#ebe2cc',pu,30.72,proj,wCol+.14,.38,wCol+.16);
      faceBox('#dfd5bc',pu,30.72+finH/2,proj,wCol*.9,finH,wCol*.9);
      faceBox('#ebe2cc',pu,42.54,proj,wCol+.16,.24,wCol+.20);
      facadeLights.push(faceGlow('#ffe292',pu,30.96,proj+wCol/2+.02,.08,.10,wCol*.72));
     }
    }
    for(let ly=34.2;ly<26+h-1.8;ly+=3.4){
     if(isPeace&&isFront&&ly>=41.5)continue;
     faceBox('#cbbda0',0,ly,.11,.18,.15,width+.12);
    }
    // Style-authentic windows: Art Deco = tall rectangular; Neoclassical = arched 1F/2F + rectangular 3F+; Baroque = arched!
    const hasBalconies=isFront&&['baroque','dome','steps'].includes(b.kind)&&!isPeace&&!isBank&&!isCustoms;
    for(let i=0;i<bayCount;i++){
     const cu=startU+(i+.5)*bayStep;
     // Ground-floor flanking rusticated windows (arched on Neoclassical/Baroque, tall rectangular on Art Deco)
     if(!(isFront&&Math.abs(cu)<1.95)){
      const gfArch=!isArtDecoBund;
      placeBundWindow(cu,27.95,1.12,2.24,gfArch,0,i,isFront);
      faceBox('#ebe2cc',cu,29.22,.16,.24,.22,1.28);
      if(gfArch)faceBox('#ebe2cc',cu,29.36,.20,.26,.24,.36);
      faceBox('#dfd5bc',cu,26.76,.16,.24,.16,1.32);
     }
     let flIdx=0;
     for(let wy=32.5;wy<26+h-1.15;wy+=3.4,flIdx++){
      if(isPeace&&isFront&&wy>=41.8)continue;
      const winW=isFront?(isArtDecoBund?1.00:1.08):.92,winH=isArtDecoBund?2.10:2.04;
      const useArch=b.kind==='baroque'||(!isArtDecoBund&&flIdx===0&&isFront);
      placeBundWindow(cu,wy,winW,winH,useArch,flIdx+1,i,isFront);
      faceBox('#ebe2cc',cu,wy-1.08,.16,.26,.15,winW+.32);
      faceBox('#ebe2cc',cu,wy+1.10,.17,.26,.17,winW+.34);
      if(isFront&&flIdx===0&&!isArtDecoBund){
       faceBox('#dfd5bc',cu,wy+1.26,.18,.24,.16,winW*.72);
       faceBox('#ebe2cc',cu,wy+1.38,.19,.22,.12,winW*.36);
      }
      if(isFront&&flIdx===0)facadeLights.push(faceGlow('#ffe292',cu,wy-1.18,.20,.08,.06,.56));
      if(hasBalconies&&flIdx===0){
       faceBox('#dfd5bc',cu,wy-1.14,.28,.40,.14,winW+.42);
       faceBox('#ebe2cc',cu,wy-.62,.42,.12,.09,winW+.36);
       for(const bu of [-.46,-.16,.16,.46])faceBox('#dfd5bc',cu+bu,wy-.88,.42,.10,.44,.10);
      }else if(hasBalconies&&flIdx===1&&i%2===0){
       faceBox('#252930',cu,wy-.58,.32,.06,.05,winW+.26);
       faceBox('#252930',cu,wy-1.02,.32,.05,.04,winW+.26);
       for(const bu of [-.52,-.26,0,.26,.52])faceBox('#252930',cu+bu,wy-.80,.32,.04,.44,.04);
      }
     }
    }
   }
  }
  // 6. Monumental building-specific front porticos & bespoke Bund rooftop crowns!
  if(west){
   if(isHsbc||isCustoms){
    // Grand 4-column projecting Greek Doric / Ionic front portico + carved triangular classical pediment
    const pCols=isHsbc?[-4.0,-1.8,1.8,4.0]:[-3.6,-1.7,1.7,3.6];
    const portW=isHsbc?8.8:8.0;
    bhCube(r,'#dfd5bc',front+side*.58,30.35,0,.64,.46,portW);
    bhCube(r,'#ebe2cc',front+side*.62,30.82,0,.56,.32,portW-.8);
    bhCube(r,'#ebe2cc',front+side*.64,31.24,0,.46,.32,portW-2.6);
    bhCube(r,'#ebe2cc',front+side*.64,31.60,0,.40,.28,portW-4.4);
    for(const dz of pCols){
     bhCube(r,'#ebe2cc',front+side*.58,26.32,dz,.62,.64,.62);
     bhCube(r,'#dfd5bc',front+side*.58,28.18,dz,.48,3.2,.48);
     bhCube(r,'#ebe2cc',front+side*.58,29.96,dz,.64,.36,.64);
     facadeLights.push(cube(r,'#ffe292',front+side*.86,26.70,dz,.08,.12,.34,true));
    }
    // Monumental roofline triangular pediment over the central colonnade (sitting cleanly atop sheathed cornice!)
    const pedW=Math.min(rz*2-1.2,7.6);
    bhCube(r,'#dfd5bc',front+side*.72,26+h+1.62,0,.54,.72,pedW);
    bhCube(r,'#ebe2cc',front+side*.75,26+h+2.28,0,.46,.62,pedW-2.0);
    bhCube(r,'#ebe2cc',front+side*.77,26+h+2.84,0,.38,.50,pedW-4.2);
   }else if(!isPeace&&!isBrickBund&&!isBank){
    // Classical central rooftop pediment crowning Bund mansions
    const pedW=Math.min(rz*2-1.0,6.2);
    bhCube(r,'#dfd5bc',front+side*.64,26+h+1.56,0,.48,.76,pedW);
    bhCube(r,'#ebe2cc',front+side*.67,26+h+2.16,0,.38,.48,Math.max(2.0,pedW-2.0));
   }

   if(b.kind==='dome'){
    // HSBC #12 & Union Bank #3: Octagonal attic + illuminated 12-column circular rotunda + 16-rib carved classical dome
    // Sized cleanly outside the y=27+h..32+h (r=5.5) raw voxel dome so ZERO grey voxels bleed through!
    const drumR=isHsbc?5.62:5.52,domeR=isHsbc?5.85:5.72,baseY=26+h;
    bhCube(r,'#cbbda0',0,baseY+1.35,0,Math.max(rx*1.45,11.4),2.5,Math.max(rz*1.38,11.2));
    bhCube(r,'#ebe2cc',0,baseY+2.68,0,Math.max(rx*1.52,11.8),.30,Math.max(rz*1.44,11.6));
    // Warm recessed glowing rotunda drum core (reuses shared mat('#ffe292',true) -> zero extra draw calls!)
    const drumCore=new THREE.Mesh(new THREE.CylinderGeometry(drumR-.30,drumR-.30,2.5,18),mat('#ffe292',true));
    drumCore.position.set(0,baseY+3.90,0);drumCore.userData.range=285;r.add(drumCore);facadeLights.push(drumCore);
    for(let i=0;i<12;i++){
     const a=(i/12)*Math.PI*2;
     bhCube(r,'#ebe2cc',Math.cos(a)*drumR,baseY+3.90,Math.sin(a)*drumR,.54,2.65,.54);
    }
    const drumCap=new THREE.Mesh(new THREE.CylinderGeometry(domeR+.22,domeR+.12,.48,24),bundTrim('#ebe2cc'));
    drumCap.position.set(0,baseY+5.30,0);drumCap.userData.range=285;r.add(drumCap);
    // Sculpted 16-rib classical granite-bronze hemisphere dome with subtle warm emissiveMap grazing (ZERO cheese-ball!)
    const dome=new THREE.Mesh(new THREE.SphereGeometry(domeR,24,14,0,Math.PI*2,0,Math.PI*.52),bundDomeMat);
    dome.position.set(0,baseY+5.34,0);dome.userData.range=285;r.add(dome);
    const oculus=new THREE.Mesh(new THREE.CylinderGeometry(1.55,1.75,.48,12),bundTrim('#ebe2cc'));
    oculus.position.set(0,baseY+5.34+domeR*.95,0);oculus.userData.range=285;r.add(oculus);
    const lantY=baseY+5.55+domeR*.98;
    const lantCore=cube(r,'#ffecaa',0,lantY+.9,0,1.12,1.65,1.12,true);facadeLights.push(lantCore);
    for(const dx of [-.68,.68])for(const dz of [-.68,.68])bhCube(r,'#ebe2cc',dx,lantY+.9,dz,.24,1.8,.24);
    const lantCap=new THREE.Mesh(new THREE.ConeGeometry(1.32,1.4,8),bundCopperMat);
    lantCap.position.set(0,lantY+2.4,0);lantCap.userData.range=285;r.add(lantCap);
    facadeLights.push(cube(r,'#ffecaa',0,lantY+3.8,0,.24,2.0,.24,true));
   }

   if(b.kind==='copper'){
    // Peace Hotel North (#20): Art Deco granite penthouse cladding on sides/back (keeping Peace Suite river terrace y=46..50 100% OPEN!) + luminous verdigris-copper pyramid!
    const topY=26+h;
    for(const dx of [-rx+.4,rx-.4])for(const dz of [-rz+.4,rz-.4]){
     bhCube(r,'#dfd5bc',dx,topY+2.7,dz,1.15,4.2,1.15);
     bhCube(r,'#ebe2cc',dx,topY+4.92,dz,1.35,.38,1.35);
    }
    // Clad the raw grey Peace Suite penthouse side & back walls in warm carved granite (leaving east +x riverfront balcony 100% clear!)
    for(const ds of [-1,1])tiledPanel(12.2,4.6,0,topY+3.1,ds*5.56,ds>0?0:Math.PI,bundGraniteMat,4.4);
    tiledPanel(10.8,4.6,-6.56,topY+3.1,0,-Math.PI/2,bundGraniteMat,4.4);
    bhCube(r,'#ebe2cc',0,topY+5.20,0,13.6,.50,11.6);
    facadeLights.push(cube(r,'#ffe292',0,topY+4.96,0,13.7,.14,11.7,true));
    // Luminous oxidized emerald-verdigris copper pyramid roof cleanly encasing raw y=52..56 voxels!
    const pyrBaseY=topY+5.45,pyrH=10.6,pyrR=7.7;
    const pyramid=new THREE.Mesh(new THREE.ConeGeometry(pyrR,pyrH,4),bundCopperMat);
    pyramid.rotation.y=Math.PI/4;pyramid.position.set(0,pyrBaseY+pyrH/2,0);pyramid.userData.range=285;r.add(pyramid);
    const halfBase=pyrR*Math.SQRT1_2;
    for(const [sx,sz] of [[-1,-1],[-1,1],[1,-1],[1,1]]){
     const hipLen=Math.hypot(halfBase,pyrH);
     const rib=new THREE.Mesh(box,bundTrim('#ebe2cc'));
     rib.position.set(sx*halfBase*.5,pyrBaseY+pyrH*.5,sz*halfBase*.5);
     rib.scale.set(.20,hipLen,.20);
     rib.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),new THREE.Vector3(-sx*halfBase,pyrH,-sz*halfBase).normalize());
     rib.userData.range=285;r.add(rib);
    }
    for(const f of [.26,.60]){
     const span=(1-f)*halfBase*2+.16;
     facadeLights.push(cube(r,'#ffe292',0,pyrBaseY+pyrH*f,0,span,.12,span,true));
    }
    bhCube(r,'#ebe2cc',0,pyrBaseY+pyrH+.45,0,.85,.9,.85);
    facadeLights.push(cube(r,'#ffecaa',0,pyrBaseY+pyrH+2.4,0,.26,3.4,.26,true));
   }

   if(b.kind==='clock'){
    // Customs House (#13): PERFECTLY ALIGNED 4-Tier Big Ching Clock Tower matching customs-clock.js (y=49.0, +/-3.56m)
    const baseY=26+h; // 41
    // Tier 1 (y=41.0..45.6): Stepped granite base pedestal with corner fluted pilasters & dentil cornice
    bhCube(r,'#cbbda0',0,baseY+2.30,0,8.0,4.6,8.0);
    bhCube(r,'#ebe2cc',0,baseY+4.66,0,8.5,.38,8.5);
    for(const dx of [-3.85,3.85])for(const dz of [-3.85,3.85])bhCube(r,'#ebe2cc',dx,baseY+2.30,dz,.76,4.6,.76);
    facadeLights.push(cube(r,'#ffe292',0,baseY+4.44,0,8.58,.12,8.58,true));
    // Tier 2 (y=45.7..54.8): 512px carved granite ashlar clock chamber sheathing +/-3.50m voxels cleanly behind +/-3.56m dials!
    bhCube(r,'#dfd5bc',0,baseY+9.25,0,7.04,9.0,7.04);
    for(const [tx,tz,tAng] of [[3.535,0,Math.PI/2],[-3.535,0,-Math.PI/2],[0,3.535,0],[0,-3.535,Math.PI]]){
     tiledPanel(6.9,8.8,tx,baseY+9.25,tz,tAng,bundGraniteMat,3.8);
    }
    // Carved chamfered stone corner quoins & horizontal frieze bands framing all 4 illuminated Big Ching dials!
    for(const dx of [-3.28,3.28])for(const dz of [-3.28,3.28])bhCube(r,'#ebe2cc',dx,baseY+9.25,dz,.78,9.0,.78);
    bhCube(r,'#ebe2cc',0,baseY+11.45,0,7.24,.24,7.24);
    bhCube(r,'#ebe2cc',0,baseY+13.90,0,7.8,.44,7.8);
    facadeLights.push(cube(r,'#ffe292',0,baseY+13.66,0,7.88,.12,7.88,true));
    // Tier 3 (y=55.1..58.9): Classical Doric Belfry Colonnade surrounding a warm glowing bronze bell chamber!
    const bellGlow=cube(r,'#ffe292',0,baseY+16.0,0,5.12,3.4,5.12,true);facadeLights.push(bellGlow);
    for(const dx of [-2.85,0,2.85])for(const dz of [-2.85,2.85])bhCube(r,'#ebe2cc',dx,baseY+16.0,dz,.58,3.8,.58);
    for(const dz of [-1.4,1.4])for(const dx of [-2.85,2.85])bhCube(r,'#ebe2cc',dx,baseY+16.0,dz,.54,3.8,.54);
    bhCube(r,'#dfd5bc',0,baseY+18.10,0,6.6,.64,6.6);
    bhCube(r,'#ebe2cc',0,baseY+18.50,0,7.0,.28,7.0);
    facadeLights.push(cube(r,'#ffe292',0,baseY+18.28,0,7.06,.12,7.06,true));
    // Tier 4 (y=59.6..64.2): Luminous oxidized verdigris-copper ribbed lantern pyramid + tall gilded spire!
    const cupBase=baseY+18.62,cupH=4.6,cupR=3.5;
    const cupola=new THREE.Mesh(new THREE.ConeGeometry(cupR,cupH,4),bundCopperMat);
    cupola.rotation.y=Math.PI/4;cupola.position.set(0,cupBase+cupH/2,0);cupola.userData.range=285;r.add(cupola);
    const cHalf=cupR*Math.SQRT1_2;
    for(const [sx,sz] of [[-1,-1],[-1,1],[1,-1],[1,1]]){
     const rib=new THREE.Mesh(box,bundTrim('#ebe2cc'));
     rib.position.set(sx*cHalf*.5,cupBase+cupH*.5,sz*cHalf*.5);
     rib.scale.set(.15,Math.hypot(cHalf,cupH),.15);
     rib.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),new THREE.Vector3(-sx*cHalf,cupH,-sz*cHalf).normalize());
     rib.userData.range=285;r.add(rib);
    }
    facadeLights.push(cube(r,'#ffecaa',0,cupBase+cupH+1.8,0,.28,3.6,.28,true));
   }

   if(isBank){
    // Bank of China (#23): Iconic Shanghai Chinese-Art-Deco stepped granite crown cleanly encasing y=27+h..30+h raw voxel steps + four-slope Chinese hip roof!
    const topY=26+h;
    bhCube(r,'#dfd5bc',0,topY+2.05,0,rx*2-.8,3.9,rz*2-.8);
    bhCube(r,'#ebe2cc',0,topY+4.10,0,rx*2-.2,.36,rz*2-.2);
    facadeLights.push(cube(r,'#ffe292',0,topY+3.88,0,rx*2-.1,.12,rz*2-.1,true));
    const cnRoof=new THREE.Mesh(new THREE.CylinderGeometry(2.6,Math.min(rx,rz)*1.55,3.4,4),bundCopperMat);
    cnRoof.rotation.y=Math.PI/4;cnRoof.position.set(0,topY+5.95,0);cnRoof.userData.range=285;r.add(cnRoof);
    bhCube(r,'#ebe2cc',0,topY+7.72,0,3.6,.36,3.6);
    facadeLights.push(cube(r,'#ffecaa',0,topY+7.98,0,3.4,.14,3.4,true));
   }else if(b.kind==='baroque'){
    // Baroque Bund Mansions (Peace Hotel South #19, Russo-Asiatic #15, Great Northern #7): Warm carved attic sheathing y=27+h..30+h voxels + twin copper-domed corner turrets!
    const topY=26+h;
    bhCube(r,'#cbbda0',0,topY+2.05,0,rx*2-.7,3.9,Math.max(5.2,rz*1.35));
    bhCube(r,'#ebe2cc',0,topY+4.10,0,rx*2-.1,.32,Math.max(5.6,rz*1.42));
    facadeLights.push(cube(r,'#ffe292',0,topY+3.88,0,rx*2,.11,Math.max(5.65,rz*1.44),true));
    const turX=rx-.95,turZ=Math.max(1.2,rz-1.15);
    const turScale=rz>=5?1.0:.74;
    for(const dz of [-turZ,turZ]){
     bhCube(r,'#dfd5bc',turX,topY+2.25*turScale,dz,2.5*turScale,4.3*turScale,2.5*turScale);
     bhCube(r,'#ebe2cc',turX,topY+4.48*turScale,dz,2.8*turScale,.28*turScale,2.8*turScale);
     facadeLights.push(cube(r,'#ffecaa',turX,topY+2.7*turScale,dz,2.58*turScale,.62*turScale,1.1*turScale,true));
     const cap=new THREE.Mesh(new THREE.SphereGeometry(1.42*turScale,12,8,0,Math.PI*2,0,Math.PI*.52),bundCopperMat);
     cap.position.set(turX,topY+4.58*turScale,dz);cap.userData.range=285;r.add(cap);
     facadeLights.push(cube(r,'#ffecaa',turX,topY+6.45*turScale,dz,.18*turScale,1.1*turScale,.18*turScale,true));
    }
   }else if(b.kind==='steps'){
    // Renaissance / Neoclassical stepped attic pavilions cleanly sheathing y=27+h..30+h raw voxel steps!
    const topY=26+h;
    bhCube(r,'#cbbda0',0,topY+2.0,0,rx*2-.8,3.8,rz*2-.8);
    bhCube(r,'#ebe2cc',0,topY+4.0,0,rx*2-.2,.30,rz*2-.2);
    facadeLights.push(cube(r,'#ffe292',0,topY+3.78,0,rx*2-.1,.11,rz*2-.1,true));
    for(const dz of [-rz+.6,rz-.6])bhCube(r,'#ebe2cc',rx-.5,topY+1.5,dz,.64,1.3,.64);
   }
  }
  if(!west){
   for(let y=29;y<26+h;y+=4)for(let dz=-rz+2;dz<=rz-1;dz+=3){
    const window=panel(r,.78,1.5,front+.04*side,y,dz,side*Math.PI/2,gold?warmWindow:coolWindow);
    window.userData.lightGroup=windowLightGroup(b,y-26,dz,'front');
    windows.push(window);
   }
   const glow=gold?'#ffd183':'#88daed';for(const y of [26.15,30,26+h+.15]){for(const zz of [-rz-.53,rz+.53])facadeLights.push(cube(r,glow,0,y,zz,rx*2+1.3,.18,.14,true));for(const xx of [-rx-.53,rx+.53])facadeLights.push(cube(r,glow,xx,y,0,.14,.18,rz*2+1.3,true));}
  }
  if(BUND_BUILDINGS.includes(b)){
   const band=Math.min(2,Math.max(0,Math.floor((b.z-5)/224*3)))*2;
   for(const [index,lights] of [windows,facadeLights,goldSurfaces].entries())for(let i=lightStart[index];i<lights.length;i++)lights[i].userData.showBand=index===0?-1:band;
  }
  scene.add(r);
 }
 // Nanjing East Road streetscape: Golden Belt matte granite paving, twin cast-iron lamps,
 // additive warm ground glow pools, stone planters with blocky plane trees & warm fairy lights, benches & fixtures.
 {
  const njGroup=new THREE.Group();njGroup.name='nanjing-streetscape-static';scene.add(njGroup);
  // 1. Matte dry granite + Golden Belt paving strip (z=61..72, x=-183..-37), leaving metro exits #1/#4 open
  const pPos=[],pNorm=[],pUv=[],pIdx=[];
  const addQuad=(x0,x1,z0,z1)=>{
   const base=pPos.length/3,y=26.012;
   const u0=(x0+183)/8,u1=(x1+183)/8,v0=1-(z0-61)/11,v1=1-(z1-61)/11;
   pPos.push(x0,y,z0, x0,y,z1, x1,y,z1, x1,y,z0);
   pNorm.push(0,1,0, 0,1,0, 0,1,0, 0,1,0);
   pUv.push(u0,v0, u0,v1, u1,v1, u1,v0);
   pIdx.push(base,base+1,base+2, base,base+2,base+3);
  };
  const zBands=[[61.0,63.35,'north'],[63.35,69.65,'center'],[69.65,72.0,'south']];
  for(const [z0,z1,band] of zBands){
   for(let x=-183;x<-37;x+=4){
    const x1=Math.min(-37,x+4);
    // Keep metro exit #1 (north x=-135..-129, canopy -137.8..-135) and #4 (south x=-113..-107, canopy -107..-104.2) openings completely clear
    if(band==='north'&&x1>-138&&x<-128)continue;
    if(band==='south'&&x1>-114&&x<-104)continue;
    addQuad(x,x1,z0,z1);
   }
  }
  const pavingGeo=new THREE.BufferGeometry();
  pavingGeo.setAttribute('position',new THREE.Float32BufferAttribute(pPos,3));
  pavingGeo.setAttribute('normal',new THREE.Float32BufferAttribute(pNorm,3));
  pavingGeo.setAttribute('uv',new THREE.Float32BufferAttribute(pUv,2));
  pavingGeo.setIndex(pIdx);
  const pavingMat=new THREE.MeshLambertMaterial({map:getNanjingPavingTexture(),polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2});
  const pavingMesh=new THREE.Mesh(pavingGeo,pavingMat);
  pavingMesh.userData.range=260;pavingMesh.userData.disposeAfterStaticBatch=true;
  njGroup.add(pavingMesh);
  // Subtle 3D dark-steel tram track rails along the Golden Belt (z=66.05 & 66.95, x=-172..-42)
  for(const rz of [66.05,66.95])cube(njGroup,'#32363b',-107,26.024,rz,130,.024,.065);

  // 2. Retro twin-lantern cast-iron streetlamps + shared additive warm glow ground pools, lantern halos & shopfront spill!
  const lampPoolGeo=new THREE.PlaneGeometry(5.6,5.6),lanternHaloGeo=new THREE.PlaneGeometry(1.48,1.48),shopSpillGeo=new THREE.PlaneGeometry(8.8,3.6);
  const lampPoolMat=new THREE.MeshBasicMaterial({map:getWarmLampPoolTexture(),color:'#ffd98a',transparent:true,opacity:.58,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4});
  // Warm golden sidewalk glow pools spilling from every luminous ground-floor showcase window (+0 extra draw calls!)
  for(const b of ALL_BUILDINGS){
   if(!b.id.startsWith('nanjing-'))continue;
   const side=b.entranceSide??1,sz=side>0?62.1:70.9;
   // Skip right over Metro #1 and #4 stair wells
   if(side>0&&b.x>=-140&&b.x<=-125)continue;
   if(side<0&&b.x>=-116&&b.x<=-102)continue;
   const spill=new THREE.Mesh(shopSpillGeo,lampPoolMat);
   spill.rotation.x=-Math.PI/2;spill.position.set(b.x+.5,26.026,sz);spill.userData.range=180;
   njGroup.add(spill);facadeLights.push(spill);
  }
  const addTwinLamp=(px,pz,crossAxis='z')=>{
   cube(njGroup,'#181b20',px,26.18,pz,.28,.36,.28);
   cube(njGroup,'#23272d',px,26.52,pz,.18,.34,.18);
   cube(njGroup,'#1d2127',px,28.36,pz,.085,3.38,.085);
   cube(njGroup,'#2a2f36',px,30.16,pz,.11,.24,.11);
   const spanX=crossAxis==='z'?.075:1.02,spanZ=crossAxis==='z'?1.02:.075;
   cube(njGroup,'#181b20',px,29.78,pz,spanX,.07,spanZ);
   // Delicate vintage iron scroll knees under cross-arm
   for(const s of [-1,1]){
    const bx=crossAxis==='z'?px:px+s*.24,bz=crossAxis==='z'?pz+s*.24:pz;
    cube(njGroup,'#181b20',bx,29.66,bz,crossAxis==='z'?.05:.20,.15,crossAxis==='z'?.20:.05);
   }
   for(const s of [-1,1]){
    const lx=crossAxis==='z'?px:px+s*.43,lz=crossAxis==='z'?pz+s*.43:pz;
    cube(njGroup,'#1f2329',lx,29.88,lz,.17,.07,.17);
    cube(njGroup,'#e6dcbe',lx,30.12,lz,.22,.40,.22);
    facadeLights.push(cube(njGroup,'#fff8d6',lx,30.12,lz,.24,.42,.24,true));
    // Slender dark cast-iron lantern corner ribs framing the warm glass
    for(const cx of [-.12,.12])for(const cz of [-.12,.12])cube(njGroup,'#171a1f',lx+cx,30.12,lz+cz,.025,.42,.025);
    cube(njGroup,'#171a1f',lx,30.36,lz,.30,.08,.30);
    cube(njGroup,'#24282e',lx,30.45,lz,.11,.09,.11);
    // Crossed vertical additive warm lantern halos (merged into exact same lampPoolMat batch = +0 draw calls!)
    for(const ry of [0,Math.PI/2]){
     const halo=new THREE.Mesh(lanternHaloGeo,lampPoolMat);
     halo.position.set(lx,30.12,lz);halo.rotation.y=ry;halo.userData.range=165;
     njGroup.add(halo);facadeLights.push(halo);
    }
   }
   const pool=new THREE.Mesh(lampPoolGeo,lampPoolMat);
   pool.rotation.x=-Math.PI/2;pool.position.set(px,26.028,pz);pool.userData.range=180;
   njGroup.add(pool);facadeLights.push(pool);
   if(WINTER_HOLIDAY_DECOR&&crossAxis==='z'){
    // Tasteful miniature evergreen & champagne-gold holiday wreath with ruby bow tucked cleanly under the lamp cross-arm!
    const wy=29.38;
    for(const [dx,dy,dz] of [[0,.20,.14],[0,-.20,.14],[0,.20,-.14],[0,-.20,-.14],[.14,.14,0],[.14,-.14,0],[-.14,.14,0],[-.14,-.14,0]]){
     cube(njGroup,'#214d30',px+dx,wy+dy,pz+dz,.11,.11,.11);
    }
    // Ruby velvet ribbon bow & trailing tails + 4 jewel-toned colorful micro-fairy lights!
    cube(njGroup,'#b81d2b',px,wy+.24,pz,.22,.10,.26);
    cube(njGroup,'#d8b461',px,wy+.24,pz,.08,.09,.28);
    cube(njGroup,'#9e1724',px-.06,wy+.10,pz+.16,.06,.16,.04);
    cube(njGroup,'#9e1724',px+.06,wy+.10,pz-.16,.06,.16,.04);
    const wreathCols=['#ff4d63','#ffe066','#52e3ff','#56f092'];
    for(const [wi,[lx,ly,lz]] of [[.17,wy+.06,0],[-.17,wy-.06,0],[0,wy+.06,.17],[0,wy-.06,-.17]].entries()){
     facadeLights.push(cube(njGroup,wreathCols[wi],px+lx,ly,pz+lz,.068,.068,.068,true));
    }
   }
   fixtures.add(px-.16,26,pz-.16,px+.16,30.4,pz+.16,'lamp');
  };
  for(const p of NANJING_CONNECTOR_LAMPS)addTwinLamp(p.x,p.z,'x');
  const northLampXs=[-171.5,-158.5,-145.5,-119.5,-106.5,-96.0,-84.0,-73.0,-61.5,-50.0];
  const southLampXs=[-171.5,-158.5,-145.5,-132.5,-119.5,-96.0,-84.0,-73.0,-61.5,-50.0];
  for(const lx of northLampXs)addTwinLamp(lx,62.95,'z');
  for(const lx of southLampXs)addTwinLamp(lx,69.95,'z');

  // 3. Stone square planters + organic rounded pixel-leaf voxel plane trees + 32 twinkling warm fairy lights + benches
  const voxelCluster=[
   [0,28.72,0,1.26,.74,1.26],[-.52,28.70,-.36,.68,.64,.68],[.52,28.72,.38,.68,.64,.68],
   [-.50,28.78,.42,.66,.64,.66],[.50,28.76,-.42,.66,.62,.66],[0,29.24,0,1.46,.78,1.46],
   [-.66,29.20,0,.64,.66,.78],[.66,29.22,.04,.64,.66,.76],[0,29.20,-.66,.78,.64,.62],
   [0,29.24,.66,.76,.66,.62],[-.46,29.72,-.36,.68,.58,.68],[.46,29.74,.36,.68,.58,.68],
   [-.42,29.76,.40,.64,.56,.64],[.42,29.70,-.38,.62,.56,.62],[0,29.92,0,1.02,.62,1.02],
   [-.30,30.22,-.20,.56,.44,.56],[.30,30.24,.20,.54,.44,.54],[0,30.38,0,.62,.38,.62],
   [-.74,28.90,.26,.42,.42,.42],[.74,28.94,-.26,.42,.42,.42],[.26,28.92,.74,.42,.42,.42],
   [-.28,28.88,-.74,.42,.42,.42],[-.56,29.48,.52,.44,.42,.44],[.58,29.52,-.50,.44,.42,.44]
  ];
  const addPlanterTreeBench=(px,pz,withBench=true)=>{
   // Warm golden-cream limestone square planter box + dappled pixel-leaf voxel shrub bed
   njCube(njGroup,'#d7c7a5',px,26.22,pz,1.00,.44,1.00);
   njCube(njGroup,'#efe6cf',px,26.48,pz,1.10,.10,1.10);
   cube(njGroup,'#443627',px,26.52,pz,.82,.06,.82);
   for(const [sx,sz] of [[-.18,-.14],[.18,.16],[.12,-.18]]){
    const sh=new THREE.Mesh(box,nanjingLeafMat);sh.position.set(px+sx,26.64,pz+sz);sh.scale.set(.38,.20,.38);sh.userData.range=240;njGroup.add(sh);
   }
   if(WINTER_HOLIDAY_DECOR&&px>=-96&&px<=-55){
    // Tasteful miniature champagne-gold & crimson wrapped holiday gift boxes nestled cleanly inside the foreground stone planters!
    cube(njGroup,'#9e1b26',px-.24,26.72,pz+.24,.24,.22,.24);cube(njGroup,'#e6c36c',px-.24,26.73,pz+.24,.26,.04,.06);cube(njGroup,'#e6c36c',px-.24,26.73,pz+.24,.06,.24,.26);
    cube(njGroup,'#e2c06e',px+.24,26.69,pz-.22,.20,.18,.20);cube(njGroup,'#9e1b26',px+.24,26.70,pz-.22,.22,.04,.05);
   }
   // Slim mottled plane-tree trunk (clear headroom to y=28.3)
   cube(njGroup,'#7e745c',px,27.48,pz,.24,1.92,.24);
   cube(njGroup,'#b0a489',px+.09,27.18,pz+.06,.09,.48,.13);
   cube(njGroup,'#9e9379',px-.09,27.82,pz-.06,.09,.52,.13);
   // Organic rounded voxel plane-tree canopy (y=28.3..30.55, sits cleanly below LED screen & neon blades!)
   for(const [dx,dy,dz,sx,sy,sz] of voxelCluster){
    const lm=new THREE.Mesh(box,nanjingLeafMat);
    lm.position.set(px+dx,dy,pz+dz);lm.scale.set(sx,sy,sz);lm.userData.range=260;
    njGroup.add(lm);
   }
   // 32 crisp warm-gold pixel fairy light cubes evenly twinkling across every face of the voxel canopy
   const fairyOffsets=[
    [-.92,28.72,-.38],[.92,28.88,.36],[-.98,29.22,.20],[.98,29.24,-.20],
    [-.38,28.76,.92],[.40,29.16,.98],[-.36,28.80,-.92],[.44,29.20,-.98],
    [-.82,29.50,.54],[.82,29.54,-.52],[.76,29.70,.42],[-.74,29.72,-.44],
    [-.52,30.02,.40],[.52,30.04,-.38],[.60,29.96,.16],[-.60,29.94,-.18],
    [-.32,30.36,.30],[.32,30.38,-.28],[0,30.58,.14],[-.42,28.48,.44],
    [.44,28.50,-.42],[.66,28.62,.58],[-.64,28.60,-.56],[0,29.40,.98],
    [0,29.42,-.98],[-.98,29.38,-.14],[.98,29.44,.18],[-.24,29.66,.84],
    [-.96,28.94,.46],[-.96,29.56,-.32],[.96,28.96,-.46],[.96,29.58,.32]
   ];
   for(let fi=0;fi<fairyOffsets.length;fi++){
    const [fx,fy,fz]=fairyOffsets[fi];
    facadeLights.push(cube(njGroup,fi%2?'#fff9cf':'#ffe06e',px+fx,fy,pz+fz,.105,.105,.105,true));
   }
   fixtures.add(px-.52,26,pz-.52,px+.52,28.5,pz+.52,'planter');
   if(withBench){
    const bx=px+1.52;
    njCube(njGroup,'#d7c7a5',bx-.46,26.22,pz,.16,.44,.44);
    njCube(njGroup,'#d7c7a5',bx+.46,26.22,pz,.16,.44,.44);
    cube(njGroup,'#8c623d',bx,26.47,pz,1.24,.09,.46);
    cube(njGroup,'#282c31',bx-.58,26.52,pz,.06,.12,.44);
    cube(njGroup,'#282c31',bx+.58,26.52,pz,.06,.12,.44);
    fixtures.add(bx-.64,26,pz-.24,bx+.64,26.64,pz+.24,'bench');
   }
  };
  const northPlanterXs=[-161.5,-148.5,-109.5,-92.5,-81.8,-70.0,-58.5];
  const southPlanterXs=[-174.5,-148.5,-135.5,-122.5,-92.5,-81.8,-70.0,-58.5];
  for(const [i,px] of northPlanterXs.entries())addPlanterTreeBench(px,62.95,i%2===0);
  for(const [i,px] of southPlanterXs.entries())addPlanterTreeBench(px,69.95,i%2===1);

  // 4. Optional Seasonal "Winter New Year & Luxury Gold Lighting Season" (single flag WINTER_HOLIDAY_DECOR = true/false!)
  if(WINTER_HOLIDAY_DECOR){
   // A. Graceful High-Overhead Jewel-Toned Colorful & Warm-Gold Starlight Arch Festoons spanning cleanly across East Nanjing Road (y=34.2..35.4)
   const jewelBulbs=['#fff6cc','#ff4d66','#ffd859','#54dcff','#5ef098','#ff9d4d','#ff70c8'];
   const archXs=[-145.0,-118.0,-81.5,-68.5,-55.5,-43.0];
   for(const [ai,ax] of archXs.entries()){
    const steps=14;
    for(let s=0;s<=steps;s++){
     const t=s/steps,z=61.3+t*10.4,sag=Math.sin(t*Math.PI)*.95,y=35.35-sag;
     // Slender dark suspension cable segment
     if(s<steps){
      const t2=(s+1)/steps,z2=61.3+t2*10.4,y2=35.35-Math.sin(t2*Math.PI)*.95;
      cube(njGroup,'#1d2128',ax,(y+y2)/2,(z+z2)/2,.035,.035,Math.hypot(z2-z,y2-y)+.02);
     }
     // Alternating warm gold & refined jewel-toned colorful festive bulbs along the arch!
     const bCol=s%2===0?'#fff6cc':jewelBulbs[(s+ai*2)%jewelBulbs.length];
     facadeLights.push(cube(njGroup,bCol,ax,y-.08,z,.10,.10,.10,true));
     if(s>1&&s<steps-1&&s%2===0){
      const dropLen=(s===steps/2)?.85:(s%4===0?.55:.36);
      const dropTip=jewelBulbs[(s/2+ai)%jewelBulbs.length];
      facadeLights.push(cube(njGroup,'#ffe89e',ax,y-dropLen*.5,z,.045,dropLen,.045,true));
      facadeLights.push(cube(njGroup,dropTip,ax,y-dropLen-.06,z,.12,.12,.12,true));
     }
    }
    // Radiant 3D champagne-gold 8-point pixel star emblem suspended right over the Golden Belt centerline (z=66.5)!
    const sy=34.02;
    facadeLights.push(
     cube(njGroup,'#fff8d4',ax,sy,66.5,.10,.62,.14,true),
     cube(njGroup,'#fff8d4',ax,sy,66.5,.10,.14,.62,true),
     cube(njGroup,'#ffdd73',ax,sy,66.5,.12,.38,.38,true)
    );
   }

   // B. Hero Sculpted Luxury Champagne-Gold & Emerald Voxel Holiday Trees at East Entrance (-40.2) & West Plaza (-170.5)
   // Strictly clear of Dingdang tram (-164.5..-47.5), Monument Stele (-35), Metro #1/#4, and North/South walker promenades!
   const addHolidayTree=(tx,tz,scale=1.0)=>{
    const s=scale;
    // Carved warm champagne-travertine octagonal-look pedestal plinth (strictly <= +/-0.90m footprint!)
    njCube(njGroup,'#d7c7a5',tx,26.32,tz,1.76,.64,1.76);
    njCube(njGroup,'#efe6cf',tx,26.70,tz,1.86,.14,1.86);
    cube(njGroup,'#e0ba60',tx,26.78,tz,1.88,.04,1.88);
    // Wrapped luxury champagne-gold, velvet-crimson & emerald gift boxes nestled around the pedestal top corners
    const gifts=[
     [-.56,.46,.34,.34,.32,'#9e1a26','#edd07e'],[.54,.48,.32,.28,.34,'#e2be68','#8f1822'],
     [-.52,-.50,.36,.30,.32,'#1e5236','#edd07e'],[.56,-.48,.30,.36,.30,'#b82230','#fff3c4'],
     [0,.58,.28,.24,.26,'#edd07e','#9e1a26'],[0,-.58,.30,.26,.28,'#9e1a26','#fff3c4']
    ];
    for(const [gx,gz,gw,gh,gd,col,rib] of gifts){
     cube(njGroup,col,tx+gx,26.80+gh/2,tz+gz,gw,gh,gd);
     cube(njGroup,rib,tx+gx,26.80+gh/2,tz+gz,gw+.03,.05,gd+.03);
     cube(njGroup,rib,tx+gx,26.80+gh/2,tz+gz,.05,gh+.03,gd+.03);
     cube(njGroup,rib,tx+gx,26.80+gh/2,tz+gz,gw+.03,gh+.03,.05);
    }
    // Sturdy dark-bark cedar trunk
    cube(njGroup,'#4a3220',tx,26.80+3.2*s,tz,.44,6.4*s,.44);
    // 8 tiered sculpted voxel pine bough layers (tapered, organic stepped corners, dense glowing champagne-gold spiral lights strictly OUTSIDE boughs!)
    const tiers=[
     [27.65,1.62,.88],[28.50,1.42,.86],[29.32,1.22,.84],[30.12,1.04,.80],
     [30.88,.86,.76],[31.60,.68,.72],[32.28,.50,.66],[32.90,.32,.60]
    ];
    for(let ti=0;ti<tiers.length;ti++){
     const [baseY,rad,th]=tiers[ti];
     const y=26.8+(baseY-26.8)*s,r=rad*s,h=th*s;
     // Core lush pixel-leaf voxel block + cross-stepped organic outer boughs
     const core=new THREE.Mesh(box,nanjingLeafMat);core.position.set(tx,y,tz);core.scale.set(r*1.58,h,r*1.58);core.userData.range=260;njGroup.add(core);
     const armX=new THREE.Mesh(box,nanjingLeafMat);armX.position.set(tx,y-.06*s,tz);armX.scale.set(r*1.92,h*.78,r*1.06);armX.userData.range=260;njGroup.add(armX);
     const armZ=new THREE.Mesh(box,nanjingLeafMat);armZ.position.set(tx,y-.06*s,tz);armZ.scale.set(r*1.06,h*.78,r*1.92);armZ.userData.range=260;njGroup.add(armZ);
     // Dense spiraling jewel-toned colorful fairy lights (ruby, gold, ice-blue, emerald, peach-amber, rose) strictly proud of outer pine silhouette!
     const treeLightCols=['#ffe066','#ff475e','#54deff','#5ef298','#ff9d47','#ff6ec7','#fff7d1'];
     const nPts=Math.max(9,20-ti);
     for(let k=0;k<nPts;k++){
      const ang=(k/nPts)*Math.PI*2+ti*.42;
      // Follow the cross-stepped outer envelope so EVERY colorful bulb & bauble sits visibly OUTSIDE the leaves!
      const cA=Math.abs(Math.cos(ang)),sA=Math.abs(Math.sin(ang));
      const env=Math.max(Math.min(1.02/(cA+.001),.58/(sA+.001)),Math.min(.58/(cA+.001),1.02/(sA+.001)),Math.min(.84/(cA+.001),.84/(sA+.001)));
      const rr=r*Math.min(1.07,env+.08),ox=Math.cos(ang)*rr,oz=Math.sin(ang)*rr;
      const ly=y+(k/nPts-.5)*h*.68;
      const lCol=treeLightCols[(ti*3+k)%treeLightCols.length];
      if(k%3===0){
       // Sparkling jewel-toned colorful spiral fairy bulb
       facadeLights.push(cube(njGroup,lCol,tx+ox,ly,tz+oz,.16*s,.16*s,.16*s,true));
      }else if(k%3===1){
       // Gleaming colored luxury bauble ornament + bright matching jewel light sparkle
       const bCol=['#d92338','#f0d47d','#2898d4','#d94898'][(ti+k)%4];
       cube(njGroup,bCol,tx+ox,ly-.04*s,tz+oz,.17*s,.17*s,.17*s);
       facadeLights.push(cube(njGroup,lCol,tx+ox*1.06,ly+.05*s,tz+oz*1.06,.12*s,.12*s,.12*s,true));
      }else{
       // Warm snow-frosted pine tip + twinkling colorful starlight bulb
       cube(njGroup,'#f5f1e6',tx+ox,ly+.12*s,tz+oz,.17*s,.07*s,.17*s);
       facadeLights.push(cube(njGroup,treeLightCols[(ti*2+k+3)%treeLightCols.length],tx+ox*1.05,ly-.07*s,tz+oz*1.05,.13*s,.13*s,.13*s,true));
      }
     }
    }
    // Radiant 3D Golden Star Topper + additive warm starlight halo (reuses lampPoolMat = +0 extra draw calls!)
    const starY=26.8+6.95*s;
    facadeLights.push(
     cube(njGroup,'#fffbe2',tx,starY,tz,.20*s,1.15*s,.20*s,true),
     cube(njGroup,'#fffbe2',tx,starY,tz,1.15*s,.20*s,.20*s,true),
     cube(njGroup,'#fffbe2',tx,starY,tz,.20*s,.20*s,1.15*s,true),
     cube(njGroup,'#ffd966',tx,starY,tz,.52*s,.52*s,.52*s,true)
    );
    const starHaloGeo=new THREE.PlaneGeometry(3.2*s,3.2*s);
    for(const ry of [0,Math.PI/2]){
     const sh=new THREE.Mesh(starHaloGeo,lampPoolMat);
     sh.position.set(tx,starY,tz);sh.rotation.y=ry;sh.userData.range=240;njGroup.add(sh);facadeLights.push(sh);
    }
    const basePool=new THREE.Mesh(new THREE.PlaneGeometry(7.2*s,7.2*s),lampPoolMat);
    basePool.rotation.x=-Math.PI/2;basePool.position.set(tx,26.03,tz);basePool.userData.range=220;njGroup.add(basePool);facadeLights.push(basePool);
    // Register plinth collision strictly within +/-0.90m (clear of walkers at z<=65.10 / z>=67.90 and height < 40!)
    fixtures.add(tx-.90,26,tz-.90,tx+.90,26.8+7.2*s,tz+.90,'tree');
   };
   addHolidayTree(-40.2,66.5,1.15); // Grand ~9.5m East Nanjing Road Holiday Tree centerpiece!
   addHolidayTree(-170.5,66.5,.98); // ~8.0m West Plaza Holiday Tree anchor!
  }
 }
 const cc=CITY_BUILDINGS.find(b=>b.id==='convention');
 // Shanghai International Convention Center: warm sandstone architectural shell + iconic translucent cyan-teal ribbed glass geodesic dome!
 {
  const ccGrp=new THREE.Group();ccGrp.name='convention-center-architecture';
  const ccStoneTex=getConventionStoneTexture();ccStoneTex.repeat.set(2,1);
  const ccWallMat=new THREE.MeshStandardMaterial({color:'#ceb89c',map:ccStoneTex,roughness:.74,metalness:.06,envMapIntensity:.40,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-8});
  const ccCorniceMat=new THREE.MeshStandardMaterial({color:'#d6c4aa',roughness:.68,metalness:.06,envMapIntensity:.40});
  const ccDomeGlassMat=new THREE.MeshStandardMaterial({color:'#5cc0d0',roughness:.14,metalness:.34,envMapIntensity:1.45,transparent:true,opacity:.72,depthWrite:false});
  const ccDomeRibMat=new THREE.MeshStandardMaterial({color:'#365868',roughness:.36,metalness:.54,envMapIntensity:.85});
  const ccDomeCoreMat=new THREE.MeshStandardMaterial({color:'#3b7280',emissive:'#98d8e0',emissiveIntensity:.22,roughness:.45,metalness:.18});
  const ccW=cc.rx*2+1.24,ccD=cc.rz*2+1.24,ccH=cc.h+.25;
  const ccBody=new THREE.Mesh(new THREE.BoxGeometry(ccW,ccH,ccD),ccWallMat);
  ccBody.position.set(cc.x+.5,26+ccH*.5,cc.z+.5);ccBody.userData.range=420;ccGrp.add(ccBody);
  const ccTopCornice=new THREE.Mesh(new THREE.BoxGeometry(ccW+.85,.72,ccD+.85),ccCorniceMat);
  ccTopCornice.position.set(cc.x+.5,26+cc.h+.48,cc.z+.5);ccTopCornice.userData.range=420;ccGrp.add(ccTopCornice);
  const ccMidBelt=new THREE.Mesh(new THREE.BoxGeometry(ccW+.32,.36,ccD+.32),ccCorniceMat);
  ccMidBelt.position.set(cc.x+.5,26+cc.h*.52,cc.z+.5);ccMidBelt.userData.range=420;ccGrp.add(ccMidBelt);
  const addGeoDome=(dx,r,yBase)=>{
   const cx=cc.x+.5+dx,cz=cc.z+.5;
   const drum=new THREE.Mesh(new THREE.CylinderGeometry(r+.18,r+.26,.65,24),ccCorniceMat);
   drum.position.set(cx,yBase+.22,cz);drum.userData.range=420;ccGrp.add(drum);
   const core=new THREE.Mesh(new THREE.SphereGeometry(r*.90,20,12,0,Math.PI*2,0,Math.PI*.52),ccDomeCoreMat);
   core.position.set(cx,yBase+.42,cz);core.userData.range=420;ccGrp.add(core);
   const glass=new THREE.Mesh(new THREE.SphereGeometry(r,24,14,0,Math.PI*2,0,Math.PI*.54),ccDomeGlassMat);
   glass.position.set(cx,yBase+.42,cz);glass.userData.range=420;glass.renderOrder=2;ccGrp.add(glass);
   for(let i=0;i<6;i++){
    const arch=new THREE.Mesh(new THREE.TorusGeometry(r+.03,.07,5,24,Math.PI),ccDomeRibMat);
    arch.position.set(cx,yBase+.42,cz);arch.rotation.y=i*Math.PI/6;arch.userData.range=420;ccGrp.add(arch);
   }
   for(const lat of [.32,.66]){
    const lr=r*Math.cos(lat)+.03,ly=yBase+.42+r*Math.sin(lat);
    const ring=new THREE.Mesh(new THREE.TorusGeometry(lr,.06,5,24),ccDomeRibMat);
    ring.position.set(cx,ly,cz);ring.rotation.x=Math.PI/2;ring.userData.range=420;ccGrp.add(ring);
   }
   const orbGlow=new THREE.Mesh(new THREE.SphereGeometry(r+.12,18,12,0,Math.PI*2,0,Math.PI*.54),new THREE.MeshBasicMaterial({color:'#ffdf96',transparent:true,opacity:.28,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));
   orbGlow.position.set(cx,yBase+.42,cz);orbGlow.userData.range=420;scene.add(orbGlow);facadeLights.push(orbGlow);
  };
  addGeoDome(-1.2,4.15,26+cc.h+.58);
  addGeoDome(3.8,2.45,26+cc.h+.58);
  for(const m of batchMeshes(ccGrp,[...ccGrp.children],'convention-center-batched',null,false,0)){m.userData.range=420;m.matrixAutoUpdate=false;scene.add(m);}
 }
 // Warm golden architectural gallery lighting along Shanghai International Convention Center waterfront facade!
 {
  const ccGlow=new THREE.Mesh(new THREE.PlaneGeometry(cc.rz*2+.4,cc.h-1.6),pudongInteriorMat0);
  ccGlow.rotation.y=-Math.PI/2;ccGlow.position.set(cc.x+.5-cc.rx-.68,26+cc.h*.5,cc.z+.5);
  const uv=ccGlow.geometry.attributes.uv;for(let k=0;k<uv.count;k++)uv.setXY(k,uv.getX(k)*.85,uv.getY(k)*.24+.72);
  ccGlow.userData.range=420;scene.add(ccGlow);facadeLights.push(ccGlow);
 }
 // Keep the Pudong waterfront glass pavilion solid while preserving the waterfront promenade walkway!
 fixtures.add(132.2,26,75.5,139.2,34.5,93.5,'pavilion');
 { // Upgraded 3D Lujiazui Central Green (陆家嘴中心绿地): tensile pavilion, lake & fountain, bronze spring sculpture, pergola & botanical grove.
  const g=new THREE.Group();scene.add(g);
  const gCyl=new THREE.CylinderGeometry(1,1,1,10),gSph=new THREE.SphereGeometry(1,10,7),gRock=new THREE.IcosahedronGeometry(1,0),gCone=new THREE.ConeGeometry(1,1,8);
  const gp=(geo,c,x,y,z,sx,sy,sz,glow=false)=>{const m=new THREE.Mesh(geo,mat(c,glow));m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.userData.range=285;g.add(m);return m;};
  // 1. Southeast White Tensile Membrane Pavilion Stage (x:201.4..211.8, z:51.8..57.0)
  const px=206.6,pz=54.4;
  cube(g,'#cfd3cb',px,26.06,pz,10.4,.12,5.2);cube(g,'#dfe2da',px,26.18,pz,9.2,.14,4.4);
  cube(g,'#ebeae2',px,27.35,56.25,6.4,2.1,.28);cube(g,'#c8a862',px,28.1,56.08,4.6,.12,.08);facadeLights.push(cube(g,'#ffe29e',px,28.35,56.08,5.8,.08,.06,true));
  for(const dz of [53.2,54.2,55.2])cube(g,'#7b5336',px,26.42,dz,6.2,.26,.42);
  for(const mx of [202.2,206.6,211.0])for(const mz of [52.2,56.6]){
   const outZ=mz<pz?-0.35:0.35,pole=gp(gCyl,'#8c96a0',mx,27.85,mz+outZ*.3,.09,3.5,.09);pole.rotation.x=mz<pz?.16:-.16;
   cube(g,'#59626a',mx,26.28,mz,.28,.36,.28);
  }
  const mxGrid=16,mzGrid=8,mw=9.8,md=4.6,mPos=[],mIdx=[],mUv=[],mVert=(u,v)=>{
   const x=px+u*mw/2,z=pz+v*md/2;
   const p1=Math.exp(-((u+.58)**2)*5-v*v*2.2)*1.55,p2=Math.exp(-(u*u)*5-v*v*2.2)*1.85,p3=Math.exp(-((u-.58)**2)*5-v*v*2.2)*1.55;
   const sag=(v*v-0.25)*0.45+0.12*Math.cos(u*Math.PI*2);
   return [x,28.95+p1+p2+p3+sag,z];
  };
  for(const dy of [.08,-.05])for(let iz=0;iz<=mzGrid;iz++)for(let ix=0;ix<=mxGrid;ix++){
   const u=ix/mxGrid*2-1,v=iz/mzGrid*2-1,[x,y,z]=mVert(u,v);mPos.push(x,y+dy,z);mUv.push(ix/mxGrid,iz/mzGrid);
  }
  const stride=mxGrid+1,layer=(mzGrid+1)*stride;
  for(let iz=0;iz<mzGrid;iz++)for(let ix=0;ix<mxGrid;ix++){
   const a=iz*stride+ix,b=a+1,c=a+stride,d=c+1;
   mIdx.push(a,c,b,b,c,d,layer+a,layer+b,layer+c,layer+b,layer+d,layer+c);
  }
  for(let ix=0;ix<mxGrid;ix++){const t=ix,bt=(mzGrid)*stride+ix;mIdx.push(t,t+1,layer+t,t+1,layer+t+1,layer+t,bt,layer+bt,bt+1,bt+1,layer+bt,layer+bt+1);}
  for(let iz=0;iz<mzGrid;iz++){const l=iz*stride,r=l+mxGrid;mIdx.push(l,layer+l,l+stride,l+stride,layer+l,layer+l+stride,r,r+stride,layer+r,r+stride,layer+r+stride,layer+r);}
  const mGeo=new THREE.BufferGeometry();mGeo.setAttribute('position',new THREE.Float32BufferAttribute(mPos,3));mGeo.setAttribute('uv',new THREE.Float32BufferAttribute(mUv,2));mGeo.setIndex(mIdx);mGeo.computeVertexNormals();
  const membrane=new THREE.Mesh(mGeo,mat('#f6f8fa'));membrane.userData.range=285;membrane.userData.disposeAfterStaticBatch=true;g.add(membrane);
  facadeLights.push(cube(g,'#ffdfa2',px,29.1,pz,7.8,.05,.09,true));
  fixtures.add(202.2,26,52.4,211.0,29.8,56.6,'pavilion');

  // 2. Northeast Lake, Cedar Boardwalk Pier, 3-Tier Fountain, Taihu Rockery & Lotuses (x:198.6..209.4, z:42.6..47.9)
  cube(g,'#c7cbc4',204.5,26.05,42.75,9.6,.14,.5);cube(g,'#c7cbc4',204.5,26.05,47.75,9.6,.14,.5);cube(g,'#c7cbc4',209.15,26.05,45.25,.5,.14,5.4);
  cube(g,'#8c5e3b',199.4,26.15,45.25,1.5,.18,4.9);
  for(const bz of [43.0,44.1,45.25,46.4,47.5]){cube(g,'#5d3c25',199.85,23.5,bz,.22,5.0,.22);cube(g,'#6a462b',200.08,26.6,bz,.1,.88,.1);}
  cube(g,'#7b5336',200.08,27.02,45.25,.14,.08,4.9);
  fixtures.add(199.98,26,42.8,200.28,27.15,47.7,'parapet');
  const fx=204.4,fz=45.2;
  gp(gCyl,'#b8beb5',fx,21.5,fz,.9,3.0,.9);gp(gCyl,'#d7dbd2',fx,22.95,fz,1.35,.22,1.35);gp(gCyl,'#e2e5dd',fx,23.58,fz,.88,.18,.88);gp(gCyl,'#c8a64e',fx,24.15,fz,.42,.2,.42);
  gp(gSph,'#e8f8fb',fx,24.95,fz,.18,.65,.18);facadeLights.push(gp(gCyl,'#7de2f0',fx,22.42,fz,1.55,.04,1.55,true));
  for(let i=0;i<8;i++){const a=i*Math.PI/4,jet=gp(gCyl,'#c8f4fa',fx+Math.cos(a)*.8,23.85,fz+Math.sin(a)*.8,.06,1.65,.06);jet.rotation.y=-a;jet.rotation.z=.72;}
  fixtures.add(203.0,22,43.8,205.8,25.5,46.6,'fountain');
  for(const [rx,ry,rz,sx,sy,sz,c] of [[208.1,24.4,44.3,1.15,3.2,1.1,'#82877e'],[207.4,25.6,44.9,.75,2.2,.8,'#969b91'],[208.4,26.8,43.9,.65,1.8,.7,'#8d9288']]){
   const rk=gp(gRock,c,rx,ry,rz,sx,sy,sz);rk.rotation.set(.2,rx,.15);
  }
  cube(g,'#4b7540',207.7,26.9,44.6,.95,.22,.8);cube(g,'#c6f2f9',207.3,24.6,44.8,.35,3.8,.5);
  fixtures.add(206.9,22,43.2,208.9,28.5,45.8,'rock');
  for(let i=0;i<10;i++){
   const lx=201.3+((i*1.9)%5.6),lz=43.5+((i*1.3)%3.4);if(Math.hypot(lx-fx,lz-fz)<1.7)continue;
   gp(gCyl,'#3f703d',lx,22.36,lz,.38,.03,.38);
   if(i%3===0){gp(gSph,'#f497b6',lx,22.44,lz,.14,.11,.14);gp(gSph,'#f7d354',lx,22.49,lz,.06,.06,.06);}
  }

  // 3. Southwest "Spring of Lujiazui" Floral Carpet & Golden Ribbon Sculpture Plaza (x:184.4..188.6, z:51.9..56.1)
  const sx=186.5,sz=54.0;
  gp(gCyl,'#cdd2c9',sx,26.1,sz,2.15,.2,2.15);gp(gCyl,'#dfe3dc',sx,26.26,sz,1.55,.18,1.55);gp(gCyl,'#3e3631',sx,26.65,sz,.56,.75,.56);
  for(let i=0;i<12;i++){
   const a=i*Math.PI/6,flCol=['#d94862','#f2b830','#9c6bb8','#f27a96'][i%4];
   gp(gSph,'#45733e',sx+Math.cos(a)*1.75,26.3,sz+Math.sin(a)*1.75,.34,.18,.34);gp(gSph,flCol,sx+Math.cos(a)*1.75,26.42,sz+Math.sin(a)*1.75,.2,.14,.2);
  }
  for(let i=0;i<5;i++){
   const a=i*Math.PI*2/5,rb=gp(gCone,'#e6ba42',sx+Math.cos(a)*.28,28.55,sz+Math.sin(a)*.28,.16,3.4,.16);
   rb.rotation.set(Math.sin(a)*.28,a,Math.cos(a)*.28);
  }
  gp(gSph,'#e8bf4d',sx,29.95,sz,.24,.36,.24);facadeLights.push(cube(g,'#ffdfa2',sx,26.4,sz,1.3,.06,1.3,true));
  fixtures.add(184.4,26,51.9,188.6,30.4,56.1,'sculpture');

  // 4. Northwest Timber Pergola Rest Court & Stepped Garden Walkways (x:183.8..187.8, z:42.5..45.1)
  const gx=185.8,gz=43.8;
  cube(g,'#d5d9d0',gx,26.03,gz,4.8,.06,3.2);
  for(const dx of [-1.7,0,1.7])for(const dz of [-1.1,1.1])cube(g,'#6a4228',gx+dx,27.35,gz+dz,.16,2.7,.16);
  cube(g,'#7b4d2f',gx,28.76,gz,3.9,.14,2.5);
  for(let bx=-1.6;bx<=1.6;bx+=.64)cube(g,'#8c5a37',gx+bx,28.9,gz,.12,.14,2.7);
  for(const bx of [-1.2,1.2])gp(gSph,'#8a6ca8',gx+bx,29.02,gz,.85,.28,.95);
  cube(g,'#7c5438',gx,26.42,gz,.26,.18,.62);
  cube(g,'#8c6244',gx-1.05,26.38,gz,1.3,.24,.48);cube(g,'#8c6244',gx+1.05,26.38,gz,1.3,.24,.48);
  facadeLights.push(cube(g,'#ffe09c',gx,28.65,gz,3.1,.05,.08,true));
  fixtures.add(183.8,26,42.5,187.8,29.0,45.1,'pergola');

  // Stepping stone links, specimen trees (Camphor, Golden Ginkgo, Sakura), and courtyard bollard lamps
  for(const [tx,tz] of [[186,46.0],[186,47.1],[186.5,51.6],[197.6,45.2],[201.4,51.5],[204.5,51.5]])cube(g,'#cfd3ca',tx,26.02,tz,.85,.04,.65);
  const parkTrees=[
   [181.2,42.2,'#447349',1.15],[181.0,46.2,'#e3b530',1.05],[190.8,42.0,'#f2a7bb',1.0],[191.2,46.4,'#4f8553',1.1],
   [181.2,52.6,'#e3b530',1.1],[181.2,56.2,'#47784c',1.05],[191.2,52.4,'#f2a7bb',.98],[191.4,56.2,'#497d50',1.1],
   [211.6,42.2,'#e3b530',1.05],[211.8,46.8,'#45784b',1.05],[212.5,54.2,'#f2a7bb',.95],[199.4,55.2,'#497b4f',1.0]
  ];
  for(const [tx,tz,fol,sc] of parkTrees){
   cube(g,'#63462f',tx,26+1.15*sc,tz,.28*sc,2.3*sc,.28*sc);
   cube(g,'#846f56',tx+.09*sc,26+1.3*sc,tz+.06*sc,.10*sc,.65*sc,.14*sc);
   const darkFol=fol==='#e3b530'?'#b98e1e':fol==='#f2a7bb'?'#c97b93':'#315735';
   const lightFol=fol==='#e3b530'?'#f3cc52':fol==='#f2a7bb'?'#f9c3d2':'#619758';
   for(const [dx,dy,dz,sx,sy,sz,c] of [
    [0,2.65,0,1.65,.95,1.65,darkFol],[-.65,2.55,-.45,.95,.80,.95,fol],[.68,2.58,.42,.95,.80,.95,fol],
    [-.58,2.62,.52,.90,.76,.90,fol],[.58,2.60,-.50,.90,.76,.90,fol],[0,3.22,0,1.35,.82,1.35,fol],
    [-.45,3.35,.25,.82,.68,.82,lightFol],[.48,3.38,-.22,.82,.68,.82,lightFol],[0,3.72,0,.92,.56,.92,lightFol]
   ])cube(g,c,tx+dx*sc,26+dy*sc,tz+dz*sc,sx*sc,sy*sc,sz*sc);
   fixtures.add(tx-.2,26,tz-.2,tx+.2,28.8,tz+.2,'tree');
  }
  for(const [bx,bz] of [[193.2,43.0],[196.8,43.0],[193.2,55.2],[196.8,55.2],[183.0,47.3],[189.5,50.8],[201.5,47.3],[210.5,50.8]]){
   cube(g,'#3b4248',bx,26.32,bz,.16,.64,.16);cube(g,'#d9d2be',bx,26.72,bz,.18,.18,.18);facadeLights.push(cube(g,'#ffe29e',bx,26.72,bz,.2,.14,.2,true));
  }
  label('陆家嘴中心绿地 · 都市绿肺',202.5,31.4,49.0);
 }
 // A broad continuous observation deck, with seats and warm riverside edge lights.
 for(let z=promenadeStart;z<=240;z+=8){if(Math.abs(z-185)<9||inSuzhou(promenadeX(z),z))continue;const p=promenadeX(z),r=new THREE.Group();r.position.set(p+2.4,26,z+.5);const cuts=waterfrontParapetSpans(z,r.position.x,CRUISE_DOCK.z);for(const [start,b]of cuts){const a=Math.max(promenadeStart,start);if(b<=a)continue;const dz=(a+b)/2-(z+.5);cube(r,'#deded5',0,.62,dz,.2,1.2,b-a);fixtures.add(r.position.x-.10,26.02,a,r.position.x+.10,27.22,b,'parapet');facadeLights.push(cube(r,'#ffdea0',0,.08,dz,.3,.12,b-a,true));}scene.add(r);}
 label('外滩大观景台 · 对岸陆家嘴',promenadeX(86)-15,29.2,86);
 const customsClock=createCustomsClock(scene,BUND_BUILDINGS.find(b=>b.kind==='clock'));
 function carModel(i,route){const appearance=cityCarAppearance(route,i)??luxuryTrafficStyle(route,i);const car=createCitySpecialCar(appearance);scene.add(car.root);return car;}
 for(const [routeIndex,route]of CAR_ROUTES.entries()){const count=route.cars??(route.id==='bund'?8:route.id==='bridge'?12:6);const span=route.id==='bridge'?route.samples.find(p=>p.x>=185&&p.x<=188&&Math.abs(p.z-206)<.1):null;for(let i=0;i<count;i++){const dir=route.oneWay||i%2?1:-1;cars.push({...carModel(i,route.id),kind:route.id,route:route.samples,t:route.id==='bridge'&&i<4?span.d+[0,17,39,61][i]:route.samples.lengthMeters*(i+.1+trafficSeed(i,routeIndex)*.72)/count,dir,lane:dir*(route.lane??2.2),speed:2.2+trafficSeed(i,routeIndex+30)*3.2});}}
 function person(i,kind,route,point){const root=new THREE.Group();root.userData.skipHiddenMatrices=true;{const u=root.updateMatrixWorld;let sk=false;root.updateMatrixWorld=function(f){if(!this.visible){sk=true;return;}u.call(this,f||sk);sk=false;};}const shirt=['#ecb447','#759ecd','#d68179','#73a895','#eee4c9','#967caf'][i%6];const torso=cube(root,shirt,0,1,0,.46,.62,.26),head=cube(root,'#e6b995',0,1.53,0,.35,.37,.33),hair=cube(root,'#3e342d',0,1.72,0,.36,.08,.34);const limbs=[];for(const side of [-1,1]){const leg=new THREE.Group();leg.position.set(side*.12,.7,0);cube(leg,'#485770',0,-.34,0,.16,.68,.18);cube(leg,'#e8e9e3',0,-.66,-.04,.19,.13,.3);root.add(leg);const arm=new THREE.Group();arm.position.set(side*.3,1.23,0);cube(arm,shirt,0,-.17,0,.14,.34,.17);cube(arm,'#e6b995',0,-.4,0,.12,.2,.14);root.add(arm);limbs.push({leg,arm,side});}styleNpc({root,torso,head,hair,arms:limbs.map(l=>l.arm),legs:limbs.map(l=>l.leg)},i,'visitor');let camera=null,flash=null;if(kind==='photo'){camera=new THREE.Group();camera.position.set(0,1.32,-.48);cube(camera,'#1c2228',0,0,0,.26,.18,.14);cube(camera,'#382a20',.09,0,0,.08,.17,.15);cube(camera,'#252b33',-.04,0,-.1,.13,.13,.12);cube(camera,'#b8c4ce',-.04,0,-.11,.14,.14,.025);cube(camera,'#38aec5',-.04,0,-.165,.09,.09,.015,true);cube(camera,'#1c2228',-.04,.11,0,.1,.05,.1);flash=cube(camera,'#ffffff',.08,.09,-.075,.05,.035,.015,true);flash.visible=false;cube(camera,'#142232',-.02,0,.074,.2,.13,.01,true);root.add(camera);}root.updateMatrixWorld(true);hair.matrixAutoUpdate=false;for(const {leg,arm}of limbs){for(const c of leg.children)c.matrixAutoUpdate=false;for(const c of arm.children)c.matrixAutoUpdate=false;}if(camera)for(const c of camera.children)c.matrixAutoUpdate=false;scene.add(root);pedestrians.push({root,torso,limbs,lArm:limbs[0]?.arm,rArm:limbs[1]?.arm,kind,route,t:route?route.lengthMeters*(i*.137%1):0,point,phase:i*1.7,speed:.65+(i%4)*.1,camera,flash,head,armLX:0,armLY:0,armLZ:0,armRX:0,armRY:0,armRZ:0,crouch:0});}
 const walkXs=new Map();function walkX(z,offset){const key=z+':'+offset;if(!walkXs.has(key)){let x=promenadeX(z)-offset;while(roadContains(x-.4,z)&&x<promenadeX(z)+.5)x+=.25;walkXs.set(key,x);}return walkXs.get(key);}
 // The north bridge approach and the widened bend cross the former walking loop.
 for(let i=0;i<24;i++){const start=24+(i%4)*44,end=start+41,points=[];for(let z=start;z<=end;z++)points.push([walkX(z,2+i%3),z]);for(let z=end;z>=start;z--)points.push([walkX(z,3+i%3),z]);points.push(points[0]);person(i,'walk',routeSamples(points));}
 for(let i=0;i<9;i++){const z=24+i*24;person(i+24,i%3?'photo':'view',null,{x:promenadeX(z)-2,y:26,z});}
 const landmarkPhotos=[
  [-275.5,184.5,-296,178,'周葵 · 武康路摄影游客','我在等路口清一点，好把武康大楼的船首拍全。'],
  [-300.5,10.5,-304,4,'徐言 · 静安寺摄影游客','我在拍山门和屋檐，等晚上亮灯了再拍一张。'],
  [-240.5,-61.5,-225,-63,'沈遥 · 四行仓库参观者','我想拍一张纪念广场和西墙的全景，放进上海旅行手账。']
 ];
 for(const [i,[x,z,tx,tz,name,intro]] of landmarkPhotos.entries()){
  person(i+210,'photo',null,{x,y:26,z,photoTarget:{x:tx,z:tz}});
  Object.assign(pedestrians.at(-1),{npcRole:name,guide:{intro,choices:[['这里适合拍照吗？','站在人行道或广场上，给往来的人留出道就好。']]}});
 }
 for(let i=0;i<12;i++){const x=-90+i%3*14,z0=i%2===0?64.15:67.95,z1=i%2===0?65.05:68.85;person(i+33,'shop',routeSamples([[x,z0],[x+11,z0],[x+11,z1],[x,z1],[x,z0]]));}
 // Sculptural Shanghai Bund French Plane Trees (外滩法桐：花岗岩树池 + 铸铁树箅子 + 斑驳树皮 + 分叉主枝 + 多层次体素冠层，自动静态合批零额外 Draw Call!)
 const bundPlaneCrown=[
  [0,3.12,0,1.62,.82,1.62,'#2c4d26'],[-.82,3.04,-.52,.98,.74,.96,'#396130'],[.84,3.08,.48,.98,.74,.96,'#3d6733'],
  [-.76,3.10,.62,.94,.72,.92,'#365d2d'],[.78,3.06,-.58,.92,.72,.92,'#3f6a34'],[-1.12,3.44,.08,.82,.68,.92,'#447138'],
  [1.10,3.48,-.06,.82,.68,.92,'#49773c'],[0,3.56,-.98,.94,.68,.84,'#426e37'],[.04,3.54,1.02,.96,.68,.84,'#47743a'],
  [0,3.72,0,1.76,.86,1.76,'#4b7a3d'],[-.72,3.96,-.46,.98,.72,.96,'#568643'],[.74,4.00,.42,.98,.72,.96,'#5b8b46'],
  [-.62,4.02,.56,.90,.68,.90,'#4f7e3f'],[.64,3.98,-.54,.92,.68,.90,'#639149'],[0,4.34,0,1.34,.74,1.34,'#5e8d47'],
  [-.42,4.68,-.28,.82,.56,.82,'#6f994d'],[.46,4.72,.26,.80,.56,.80,'#769e4e'],[0,4.94,.04,.88,.48,.88,'#81a04c']
 ];
 for(let z=-132;z<234;z+=12){
  if(BUND_STREETS.some(s=>Math.abs(s.z-z)<s.width+3)||inSuzhou(riverCenter(z)-33-BUND_SHIFT,z))continue;
  const r=new THREE.Group();r.position.set(riverCenter(z)-33-BUND_SHIFT,26,z);
  const seed=Math.abs(Math.imul(z+197,2654435761))>>>0;
  const yawTree=((seed&7)*Math.PI)/4,sc=.92+((seed>>4)&7)*.028;
  // 1. Bund Granite Sidewalk Tree Pit Curb & Recessed Cast-Iron Grate
  cube(r,'#9b958c',0,.07,0,1.34,.14,1.34);
  cube(r,'#383d42',0,.11,0,1.04,.09,1.04);
  cube(r,'#525960',0,.155,0,1.02,.02,.08);
  cube(r,'#525960',0,.155,0,.08,.02,1.02);
  // 2. Flared Root Collar & Mottled London-Plane Sycamore Trunk (clear headroom below y=2.65!)
  cube(r,'#5e4d3c',0,.28,0,.40,.34,.40);
  cube(r,'#6e5c48',0,1.52,0,.29,2.32,.29);
  cube(r,'#9e917a',.11,1.15,.07,.10,.58,.15);
  cube(r,'#887a64',-.11,1.88,-.06,.10,.62,.14);
  cube(r,'#a69982',-.05,2.34,.11,.13,.42,.09);
  // 3. Four Sculptural Angled Forked Boughs reaching into the layered crown
  const boughGroup=new THREE.Group();boughGroup.rotation.y=yawTree;r.add(boughGroup);
  for(const [bx,bz,rx,rz] of [[.36,.24,.38,-.48],[-.38,.20,.34,.50],[.22,-.38,-.48,-.32],[-.26,-.34,-.44,.42]]){
   const br=cube(boughGroup,'#625140',bx*sc,2.78*sc,bz*sc,.14*sc,1.18*sc,.14*sc);
   br.rotation.set(rx,0,rz);
  }
  // 4. Multi-Cluster Layered Asymmetric Voxel Foliage Canopy (0 smooth green spheres!)
  for(const [dx,dy,dz,sx,sy,sz,col] of bundPlaneCrown){
   const c2=(col==='#81a04c'&&(seed&1))?'#699449':col;
   cube(boughGroup,c2,dx*sc,dy*sc,dz*sc,sx*sc,sy*sc,sz*sc);
  }
  fixtures.add(r.position.x-.15,26,r.position.z-.15,r.position.x+.15,28.2,r.position.z+.15,'tree');
  scene.add(r);
 }
 for(let i=0;i<3;i++){const root=new THREE.Group();cube(root,['#dbeced','#a88652','#6e9fb1'][i],0,.35,0,2.3,.7,5.4);cube(root,'#4f7884',0,.78,0,2.15,.2,4.8);cube(root,'#f3e7c9',0,1.32,.1,1.75,.95,2.6);cube(root,'#7ab8cf',0,1.46,-1.22,1.5,.4,.08);cube(root,'#e4b985',0,1.95,0,1.9,.12,2.85);for(const x of [-.9,.9])cube(root,'#ffdea4',x,.92,-2.1,.14,.2,.14,true);const wake=new THREE.Mesh(new THREE.PlaneGeometry(2.8,3),new THREE.MeshBasicMaterial({color:'#d5f4ed',transparent:true,opacity:.3,side:THREE.DoubleSide,depthWrite:false}));wake.rotation.x=-Math.PI/2;wake.position.set(0,.04,4.2);root.add(wake);root.updateMatrixWorld(true);for(const c of root.children)c.matrixAutoUpdate=false;scene.add(root);boats.push({root,navigationIndex:i,z:64+i*21,dir:i%2?-1:1,lane:i%2?-2.5:2.5});}
 boats.push(...createHuangpuCruises(scene));
 let lastBundNight=null,lastWindowRegime=-1,lastRain=-1,lastSkylineShow=null,highPedAccum=0,highPedSkip=false,lastSkipPedMatrix=false,farPedAccum=0,farPedCount=0;const flowVehicles=[],bundVehicles=createPedestrianVehicleIndex(),pedPoseScratch={x:0,y:26,z:0,yaw:0},pedNextScratch={x:0,y:26,z:0};
 function tick(dt,{night=false,rain=0,dayClock=36,festival=false,showTime=0,time}={}){clock+=dt;
  const p=getPos(),skylineShow=night||festival,pal=sampleLujiazuiPalette(time??clock,{festival,showTime});
  if(night!==lastBundNight||showWasActive){lastBundNight=night;for(const m of shoppingStone)m.emissiveIntensity=night?.36:0;for(const m of njTrimMats)m.emissiveIntensity=night?.56:0;for(const m of bundStoneMats)m.emissiveIntensity=night?(m.userData.nightEmissive??.32):0;for(const m of facadeLights)m.visible=night;for(const m of goldSurfaces)m.visible=night;for(const m of dayOnlyBatches)m.visible=!night;for(const l of lamps)l.material.color.set(night?'#ffe2a1':'#c5bda5');}
  skylineMaterial.color.copy(pal.washA);skylineMaterial.opacity=pal.washOpacity;
  skylineWashMatB.color.copy(pal.washB);skylineWashMatB.opacity=pal.mediaOpacity;
  skylineCrownMatA.color.copy(pal.crownA);
  skylineCrownMatB.color.copy(pal.crownB);
  pudongInteriorMat0.color.copy(pal.interiorTint0);
  pudongInteriorMat1.color.copy(pal.interiorTint1);
  pudongInteriorMat2.color.copy(pal.interiorTint1);
  pudongOuterMat0.color.copy(pal.interiorTint0);
  pudongOuterMat1.color.copy(pal.interiorTint1);
  if(auroraScreenMat)auroraScreenMat.color.copy(pal.aurora);
  if(skylineShow!==lastSkylineShow){lastSkylineShow=skylineShow;for(const m of skylineLEDs)m.visible=skylineShow;}
  customsClock.tick(dayClock,night);
  const hour=(dayClock/10+6)%24,windowRegime=night?(hour<6?1:(hour<22&&hour>=16?2:3)):0;
  if(windowRegime!==lastWindowRegime||showWasActive){lastWindowRegime=windowRegime;for(const m of windows)m.visible=lightGroupVisible(m.userData.lightGroup,night,dayClock);}
  if(rain!==lastRain){lastRain=rain;roadMat.shininess=22+rain*90;roadMat.color.set(rain>.3?'#293b46':'#34424b');}
  if(festival||showWasActive)for(const m of showColumns){const level=festival?bundShowLevel(showTime,m.userData.showBand):1,material=m.material;if(material.transparent)material.opacity=m.userData.showOpacity*level;else material.color.copy(m.userData.showColor).multiplyScalar(level);if(festival)m.visible=true;}showWasActive=festival;
  waibaidu.tick(night);traffic.tick(dt,{night,rain});cruises.tick(dt,{night});
  if(!p||simulationInterest?.highAltitude?.()||(p.z>=140&&p.x>=40))for(const car of cars){const at=car.root.position;if(at.z>=195&&at.z<=220&&at.x>=90&&at.x<=320){const a=car.root.rotation.y,front=nanpuFloor(world,at.x-Math.sin(a),at.z-Math.cos(a)),back=nanpuFloor(world,at.x+Math.sin(a),at.z+Math.cos(a));car.root.rotation.x=front!==null&&back!==null?Math.atan2(front-back,2):0;}else if(car.root.rotation.x!==0)car.root.rotation.x=0;}
  const highAlt=dt>0&&Boolean(simulationInterest?.highAltitude?.());
  let pedDt=dt,runPed=true;
  if(highAlt){highPedAccum+=dt;highPedSkip=!highPedSkip;if(highPedSkip)runPed=false;else{pedDt=highPedAccum;highPedAccum=0;}}
  else if(highPedAccum>0){pedDt=dt+highPedAccum;highPedAccum=0;highPedSkip=false;}
  const skipM=!runPed;if(skipM!==lastSkipPedMatrix){lastSkipPedMatrix=skipM;for(const person of pedestrians)person.root.userData.skipMatrixFrame=skipM;}
  if(runPed){
   const nearPromenade=!p||pedDt<=0||(!(p.z>=212&&p.y<32)&&(Math.max(10-p.x,p.x-38,0)**2+Math.max(18-p.z,p.z-208,0)**2)<=2025)||(highAlt&&simulationInterest?.seesPoint({x:24,y:26,z:Math.max(24,Math.min(200,p.z))},24,125));
   let effPedDt=pedDt;
   if(nearPromenade){
    farPedAccum=0;farPedCount=0;
    flowVehicles.length=0;for(const a of traffic.agents)flowVehicles.push(a);for(const o of getObstacles())if(!o.person)flowVehicles.push(o);
    bundVehicles.refresh(flowVehicles);
    promenadeFlow.tick(pedDt,bundVehicles);
   }else{
    farPedAccum+=pedDt;
    if((++farPedCount&3)!==0)effPedDt=-1;
    else{effPedDt=farPedAccum;farPedAccum=0;}
   }
   if(effPedDt>=0)for(const person of pedestrians){if(person.crowdManaged)continue;if(person.point?.photoTarget&&(p.x-person.point.x)**2+(p.y-26)**2+(p.z-person.point.z)**2>(highAlt?240:160)**2){person.root.visible=false;continue;}const close=Math.hypot(p.x-person.root.position.x,p.z-person.root.position.z)<1.1&&Math.abs(p.y-26)<2;if(person.route){const next=close?person.t:(person.t+effPedDt*person.speed)%person.route.lengthMeters,at=routePose(person.route,next,0,pedPoseScratch);pedNextScratch.x=at.x;pedNextScratch.z=at.z;if(pedestrianStepClear(person.root.position,pedNextScratch,bundVehicles)){person.t=next;person.root.position.set(at.x,26,at.z);person.root.rotation.y=at.yaw;}const posP=person.root.position;if(!simulationInterest||effPedDt<=0||simulationInterest.animatesLimb(posP.x,26,posP.z,56)){if(person._limbActive===false){person._limbActive=true;for(const limb of person.limbs){limb.leg.matrixAutoUpdate=true;limb.arm.matrixAutoUpdate=true;}}for(const limb of person.limbs){limb.leg.rotation.x=Math.sin(clock*4+person.phase)*.34*limb.side;limb.arm.rotation.x=-limb.leg.rotation.x*.6;}}else if(person._limbActive!==false){person._limbActive=false;for(const limb of person.limbs){limb.leg.matrixAutoUpdate=false;limb.arm.matrixAutoUpdate=false;}}}else{person.root.position.set(person.point.x,26,person.point.z);const target=person.point.photoTarget??CITY.shanghai,baseYaw=Math.atan2(target.x-person.point.x,target.z-person.point.z)+Math.PI;if(!simulationInterest||effPedDt<=0||simulationInterest.animatesLimb(person.point.x,26,person.point.z,56)){person._limbActive=true;const lArm=person.lArm,rArm=person.rArm;if(person.kind==='photo'){posePhotographer(person,clock,effPedDt,baseYaw);}else{const cycleTime=16,t=((clock*.75+person.phase)%cycleTime);let tTorsoX=0,headTurn=Math.sin(clock*.6+person.phase)*.16;if(t>=4.0&&t<=8.5){if(rArm)rArm.rotation.set(-1.4,.22,-.15);if(lArm)lArm.rotation.set(-.15,0,-.05);headTurn=.24;}else{tTorsoX=.08;if(lArm)lArm.rotation.set(-.76,0,-.12);if(rArm)rArm.rotation.set(-.76,0,.12);}if(person.torso)person.torso.rotation.x=tTorsoX;if(person.head)person.head.rotation.y=headTurn;person.root.rotation.y=baseYaw+headTurn*.3;}}else{person._limbActive=false;}}person.root.visible=!pedestrianBlocked(person.root.position,bundVehicles)&&(Math.hypot(p.x-person.root.position.x,p.z-person.root.position.z)>1||Math.abs(p.y-26)>2);}
  }
  for(const boat of boats){if(boat.kind==='luxury-cruise'){continue;}tickWorkboat(boat,clock);}
 }
 addLandmarkFinish(scene,world,mat('#a8b7b8'));
 function canonicalWinGroup(g){
  if(!g||typeof g!=='string'||!g.includes(':'))return g;
  return 'w:'+((lightGroupVisible(g,true,180)?4:0)|(lightGroupVisible(g,true,120)?2:0)|(lightGroupVisible(g,true,170)?1:0));
 }
 // Merge static streets, windows and facade details by material. Moving people/cars stay animated.
 const animated=new Set([...cars,...boats,...pedestrians].map(o=>o.root).concat(customsClock.root)),nightSet=new Map([...windows.map(m=>[m,'window']),...facadeLights.map(m=>[m,'facade']),...goldSurfaces.map(m=>[m,'wash']),...skylineLEDs.map(m=>[m,'skyline-led'])]),batches=new Map();
 scene.updateMatrixWorld(true);
 for(const root of [...scene.children]){if(existingObjects.has(root)||animated.has(root)||root.isSprite)continue;
  root.traverse(o=>{if(!o.isMesh||o.userData.panel)return;const kind=nightSet.get(o),rawGroup=o.userData.lightGroup,group=kind==='window'?canonicalWinGroup(rawGroup):rawGroup,band=o.userData.showBand,key=o.material.uuid+':'+kind+':'+(group??'')+':'+(band??'');let batch=batches.get(key);if(!batch){batch={material:band===undefined?o.material:o.material.clone(),kind,group,rawGroup,band,sources:[]};batches.set(key,batch);}batch.sources.push(o);});scene.remove(root);
 }
 windows.length=0;facadeLights.length=0;goldSurfaces.length=0;skylineLEDs.length=0;const staticBatches=[...voxelMarkings];
 function addStaticBatch(sources,material,useVertexColor=false){
  const mesh=new THREE.Mesh(bundStaticGeometry(sources,useVertexColor),material);
  mesh.name='bund-static-batch';
  mesh.geometry.computeBoundingBox();
  let maxRange=285;for(const s of sources)if((s.userData?.range||0)>maxRange)maxRange=s.userData.range;
  mesh.matrixAutoUpdate=false;mesh.userData.range=maxRange;if(material===roadMat)mesh.renderOrder=1;else if(material?.depthWrite===false&&!material?.transparent)mesh.renderOrder=2;scene.add(mesh);staticBatches.push(mesh);
  return mesh;
 }
 const batchVariants=batchProof?[]:null;
 const dynamicBundMats=new Set([...shoppingStone,...njTrimMats,...bundStoneMats,skylineMaterial,skylineWashMatB,skylineCrownMatA,skylineCrownMatB,aviationBeaconMat,pudongInteriorMat0,pudongInteriorMat1,pudongInteriorMat2,pudongOuterMat0,pudongOuterMat1,roadMat,...lamps.map(l=>l.material)]);
 const warmGraniteMap=getBundGraniteTexture('warm'),curtainMap=getCurtainWallTexture();
 const solidBundSources=[],solidBundPalette=new Set(),mullionSolidSources=[],mullionSolidPalette=new Set(),facadeSolidSources=[],facadeSolidPalette=new Set(),facadeNoFogSources=[],windowSolidGroups=new Map(),showBandGroups=new Map();
 const westGraniteSources=[],curtainSources=[],shoppingGraniteSources=[];
 for(const b of batches.values()){
  // Keep small draws, translucent overlays and all lighting controls grouped as authored.
  const keepOrder=b.sources.some(source=>source.userData.keepBatchOrder);
  if(!batchProof&&b.kind===undefined&&b.band===undefined&&!keepOrder&&!b.material.transparent&&b.material.opacity===1&&b.material.isMeshLambertMaterial&&!b.material.vertexColors){
   if(b.material.name==='nanjing-stone-bounce'&&b.material.map===warmGraniteMap){
    for(const s of b.sources)shoppingGraniteSources.push(s);
    continue;
   }
   if(!dynamicBundMats.has(b.material)&&b.material.map===warmGraniteMap&&(!b.material.emissive||b.material.emissive.getHex()===0)){
    for(const s of b.sources)westGraniteSources.push(s);
    continue;
   }
   if(!dynamicBundMats.has(b.material)&&b.material.map===curtainMap&&(!b.material.emissive||b.material.emissive.getHex()===0)){
    for(const s of b.sources)curtainSources.push(s);
    continue;
   }
  }
  if(!batchProof&&!dynamicBundMats.has(b.material)&&!b.material.transparent&&b.material.opacity===1&&!b.material.map&&!b.material.vertexColors&&b.material.depthWrite!==false){
   const isPlainBasic=b.material.isMeshBasicMaterial;
   const isPlainLambert=b.material.isMeshLambertMaterial&&(!b.material.emissive||b.material.emissive.getHex()===0);
   if(keepOrder&&b.kind===undefined&&b.band===undefined&&isPlainLambert){
    mullionSolidPalette.add(b.material);
    for(const s of b.sources)mullionSolidSources.push(s);
    continue;
   }
   if(!keepOrder&&b.band!==undefined&&isPlainBasic){
    const key=`${b.kind??''}:${b.group??''}:${b.band}`;
    let entry=showBandGroups.get(key);
    if(!entry){entry={kind:b.kind,group:b.group,band:b.band,sources:[],palette:new Set()};showBandGroups.set(key,entry);}
    entry.palette.add(b.material);
    for(const s of b.sources)entry.sources.push(s);
    continue;
   }
   if(!keepOrder&&b.kind==='facade'&&b.band===undefined&&isPlainBasic){
    if(b.material.fog===false){for(const s of b.sources)facadeNoFogSources.push(s);continue;}
    facadeSolidPalette.add(b.material);
    for(const s of b.sources)facadeSolidSources.push(s);
    continue;
   }
   if(!keepOrder&&b.kind==='window'&&b.band===undefined&&isPlainBasic){
    const wKey=String(b.group??'');
    let entry=windowSolidGroups.get(wKey);
    if(!entry){entry={group:b.rawGroup??b.group,canonical:b.group,sources:[],palette:new Set()};windowSolidGroups.set(wKey,entry);}
    entry.palette.add(b.material);
    for(const s of b.sources)entry.sources.push(s);
    continue;
   }
   if(!keepOrder&&b.kind===undefined&&b.band===undefined&&(isPlainBasic||isPlainLambert)){
    solidBundPalette.add(b.material);
    for(const s of b.sources)solidBundSources.push(s);
    continue;
   }
  }
  const vertCount=b.sources.reduce((count,source)=>count+source.geometry.attributes.position.count,0);
  const canSplit=staticBatchCell&&b.kind===undefined&&b.band===undefined&&!b.material.transparent&&b.material.opacity===1&&!keepOrder&&vertCount>=32768;
  const canSplitGrid=!canSplit&&!batchProof&&b.kind===undefined&&b.band===undefined&&!keepOrder&&!b.material.transparent&&b.material.opacity===1&&vertCount>=2400;
  const canSplitSkyLed=!canSplit&&!batchProof&&b.kind==='skyline-led'&&b.band===undefined&&!b.material.transparent&&b.material.opacity===1&&vertCount>=3200;
  const canSplitNightFacade=!batchProof&&b.kind==='facade'&&b.band===undefined&&!b.material.transparent&&b.material.opacity===1&&vertCount>=2400;
  const canSplitNightWin=!batchProof&&b.kind==='window'&&b.band===undefined&&b.group!=='w:0'&&!b.material.transparent&&b.material.opacity===1&&vertCount>=1200;
  const groups=canSplit?partitionBundStaticSources(b.sources,staticBatchCell)
    :canSplitGrid?partitionBundStaticSources(b.sources,160)
    :canSplitSkyLed?partitionBundStaticSources(b.sources,192)
    :canSplitNightFacade?partitionBundStaticSources(b.sources,192)
    :canSplitNightWin?partitionBundStaticSources(b.sources,240)
    :[b.sources];
  if(canSplit&&groups.length>1){
   const cells=groups.map(sources=>addStaticBatch(sources,b.material));
   if(batchVariants){
    const original=addStaticBatch(b.sources,b.material);original.visible=false;
    batchVariants.push({original,cells});
   }
  }else{
   for(const sources of groups){
    const m=addStaticBatch(sources,b.material);
    if(b.band!==undefined){m.userData.showBand=b.band;m.userData.showColor=m.material.color.clone();m.userData.showOpacity=m.material.opacity;showColumns.push(m);}
    if(b.kind==='window'){m.userData.lightGroup=b.rawGroup??b.group;windows.push(m);}
    else if(b.kind==='facade'){if(b.material===pudongInteriorMat0||b.material===pudongInteriorMat1||b.material===pudongInteriorMat2||b.material===pudongOuterMat0||b.material===pudongOuterMat1||sources.some(s=>s.userData?.isPudongNight)){m.userData.isPudongNight=true;m.frustumCulled=false;m.renderOrder=sources.some(s=>s.renderOrder>=4)?4:2;}facadeLights.push(m);}
    else if(b.kind==='wash'){m.geometry.computeBoundingBox();m.userData.washRange=b.material?.name==='nanjing-facade-wash'?115:145;m.userData.range=m.userData.washRange;goldSurfaces.push(m);}
    else if(b.kind==='skyline-led'){m.renderOrder=3;m.userData.isPudongNight=true;m.frustumCulled=false;skylineLEDs.push(m);}
   }
  }
  for(const source of b.sources)if(source.userData.disposeAfterStaticBatch)source.geometry.dispose();
 }
 if(westGraniteSources.length){
  const sharedWestMat=new THREE.MeshLambertMaterial({map:warmGraniteMap,vertexColors:true,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2});
  for(const cell of partitionBundStaticSources(westGraniteSources,160))addStaticBatch(cell,sharedWestMat,true);
  for(const source of westGraniteSources)if(source.userData.disposeAfterStaticBatch)source.geometry.dispose();
 }
 if(curtainSources.length){
  const sharedCurtainMat=new THREE.MeshLambertMaterial({map:curtainMap,vertexColors:true,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2});
  const westCurtain=curtainSources.filter(s=>!s.userData?.eastDayOnly),eastCurtain=curtainSources.filter(s=>s.userData?.eastDayOnly);
  if(westCurtain.length)for(const cell of partitionBundStaticSources(westCurtain,160))addStaticBatch(cell,sharedCurtainMat,true);
  if(eastCurtain.length)for(const cell of partitionBundStaticSources(eastCurtain,160))dayOnlyBatches.push(addStaticBatch(cell,sharedCurtainMat,true));
  for(const source of curtainSources)if(source.userData.disposeAfterStaticBatch)source.geometry.dispose();
 }
 if(shoppingGraniteSources.length){
  const shoppingGraniteMat=new THREE.MeshLambertMaterial({name:'nanjing-stone-bounce',map:warmGraniteMap,emissive:'#f2c77d',emissiveIntensity:0,emissiveMap:warmGraniteMap,vertexColors:true,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2});
  shoppingStone.push(shoppingGraniteMat);
  for(const cell of partitionBundStaticSources(shoppingGraniteSources,160))addStaticBatch(cell,shoppingGraniteMat,true);
  for(const source of shoppingGraniteSources)if(source.userData.disposeAfterStaticBatch)source.geometry.dispose();
 }
 if(solidBundSources.length){
  for(const s of solidBundSources)s.userData.range=285;
  const mergedSolid=batchMeshes(scene,solidBundSources,'bund-solid-static',solidBundPalette,false,144);
  for(const m of mergedSolid){
   if(m.parent!==scene){addStaticBatch([m],m.material);}
   else{m.geometry.computeBoundingBox();m.matrixAutoUpdate=false;m.userData.range=285;if(m.geometry?.attributes?.color)m.userData.skipLightBake=true;staticBatches.push(m);}
  }
  for(const source of solidBundSources)if(source.userData.disposeAfterStaticBatch)source.geometry.dispose();
 }
 if(facadeSolidSources.length){
  for(const s of facadeSolidSources)s.userData.range=285;
  const mergedFacade=batchMeshes(scene,facadeSolidSources,'bund-facade-lights',facadeSolidPalette,false,192);
  for(const m of mergedFacade){
   let out;
   if(m.parent!==scene){out=addStaticBatch([m],m.material);}
   else{m.geometry.computeBoundingBox();m.matrixAutoUpdate=false;m.userData.range=285;if(m.geometry?.attributes?.color)m.userData.skipLightBake=true;staticBatches.push(m);out=m;}
   if(out.geometry?.boundingBox?.max?.x>=90){out.userData.isPudongNight=true;out.frustumCulled=false;out.renderOrder=2;}
   facadeLights.push(out);
  }
  for(const source of facadeSolidSources)if(source.userData.disposeAfterStaticBatch)source.geometry.dispose();
 }
 if(facadeNoFogSources.length){
  const noFogMat=new THREE.MeshBasicMaterial({color:'#ffffff',vertexColors:true,fog:false});
  const m=addStaticBatch(facadeNoFogSources,noFogMat,true);
  m.name='bund-facade-nofog';m.renderOrder=2;m.userData.range=420;m.userData.isPudongNight=true;m.frustumCulled=false;facadeLights.push(m);
  for(const source of facadeNoFogSources)if(source.userData.disposeAfterStaticBatch)source.geometry.dispose();
 }
 if(mullionSolidSources.length){
  for(const s of mullionSolidSources)s.userData.range=285;
  const westMul=mullionSolidSources.filter(s=>!s.userData?.eastDayOnly),eastMul=mullionSolidSources.filter(s=>s.userData?.eastDayOnly);
  for(const [list,isEast] of [[westMul,false],[eastMul,true]]){
   if(!list.length)continue;
   const mergedMullions=batchMeshes(scene,list,isEast?'bund-mullions-east-day':'bund-mullions-static',mullionSolidPalette,false,144);
   for(const m of mergedMullions){
    let out;
    if(m.parent!==scene){out=addStaticBatch([m],m.material);}
    else{m.geometry.computeBoundingBox();m.matrixAutoUpdate=false;m.userData.range=285;if(m.geometry?.attributes?.color)m.userData.skipLightBake=true;staticBatches.push(m);out=m;}
    if(isEast)dayOnlyBatches.push(out);
   }
  }
  for(const source of mullionSolidSources)if(source.userData.disposeAfterStaticBatch)source.geometry.dispose();
 }
 for(const entry of windowSolidGroups.values()){
  const darkGroup=entry.canonical==='w:0';
  for(const s of entry.sources)s.userData.range=285;
  const mergedWin=batchMeshes(scene,entry.sources,'bund-windows-'+(entry.canonical??'all'),entry.palette,false,darkGroup?0:220);
  for(const m of mergedWin){
   let out;
   if(m.parent!==scene){out=addStaticBatch([m],m.material);}
   else{m.geometry.computeBoundingBox();m.matrixAutoUpdate=false;m.userData.range=285;if(m.geometry?.attributes?.color)m.userData.skipLightBake=true;staticBatches.push(m);out=m;}
   out.userData.lightGroup=entry.group;windows.push(out);
  }
  for(const source of entry.sources)if(source.userData.disposeAfterStaticBatch)source.geometry.dispose();
 }
 for(const entry of showBandGroups.values()){
  const mergedBand=batchMeshes(scene,entry.sources,'bund-show-band-'+entry.band,entry.palette,false,0);
  for(const m of mergedBand){
   let out;
   if(m.parent!==scene){out=addStaticBatch([m],m.material);}
   else{m.geometry.computeBoundingBox();m.matrixAutoUpdate=false;m.userData.range=285;if(m.geometry?.attributes?.color)m.userData.skipLightBake=true;staticBatches.push(m);out=m;}
   out.userData.showBand=entry.band;out.userData.showColor=out.material.color.clone();out.userData.showOpacity=out.material.opacity;showColumns.push(out);
   if(entry.kind==='window'){out.userData.lightGroup=entry.group;windows.push(out);}
   else if(entry.kind==='facade')facadeLights.push(out);
   else if(entry.kind==='skyline-led')skylineLEDs.push(out);
  }
  for(const source of entry.sources)if(source.userData.disposeAfterStaticBatch)source.geometry.dispose();
 }
 for(const p of pedestrians){if(!p.route)for(let i=0;i<8&&fixtures.collides(p.point.x,26,p.point.z,.36);i++)p.point.x-=.25;const at=p.route?routePose(p.route,p.t):p.point;p.root.position.set(at.x,26,at.z);}
 for(const p of pedestrians){
  const r=p.root;r.userData.sealedHiddenInstances=true;r.userData.sealedActorRadius=2.6;
  if(!r._hasSmartMatrix){
   r._hasSmartMatrix=true;
   const u=THREE.Object3D.prototype.updateMatrixWorld;let sk=false,lx=NaN,ly=NaN,lz=NaN,lry=NaN;
   r._syncDeferredChildren=function(){if(this._deferChildren){this._deferChildren=false;const c=this.children;for(let i=0;i<c.length;i++)c[i].updateMatrixWorld(true);}};
   r.updateMatrixWorld=function(f){
    if(!this.visible||this.userData.skipMatrixFrame){sk=true;return;}
    const pos=this.position,ry=this.rotation.y;
    if(!f&&!sk&&p._limbActive===false){
     if(pos.x===lx&&pos.y===ly&&pos.z===lz&&ry===lry)return;
     lx=pos.x;ly=pos.y;lz=pos.z;lry=ry;
     this.updateMatrix();
     if(this.parent===null)this.matrixWorld.copy(this.matrix);
     else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);
     this.matrixWorldNeedsUpdate=false;this._deferChildren=true;return;
    }
    lx=pos.x;ly=pos.y;lz=pos.z;lry=ry;this._deferChildren=false;
    u.call(this,f||sk);sk=false;
   };
  }
 }
 const pedestrianObstacles=pedestrians.map(p=>({root:p.root,person:true})),stationaryPedestrians=pedestrians.filter(p=>!p.route),trafficObstacles=[],bundCrowdOthers=[];
 const traffic=createCityTraffic({scene,world,getPos,routePose,cars,solids:fixtures,interest:simulationInterest,getObstacles:()=>{trafficObstacles.length=0;for(const o of getObstacles())trafficObstacles.push(o);for(const p of pedestrianObstacles)trafficObstacles.push(p);return trafficObstacles;}});
 const promenadePeople=pedestrians.filter(p=>p.kind==='walk');
 for(const p of promenadePeople){p.crowdManaged=true;p.arms=p.limbs.map(l=>l.arm);p.legs=p.limbs.map(l=>l.leg);}
 const promenadeFlow=createStreetCrowd(promenadePeople,{
  area:{x1:22,x2:145,z1:22,z2:202},seedOffset:100,interest:simulationInterest,
  clear:q=>!fixtures.collides(q.x,q.y,q.z,.36)&&!overlaps(world,q.x,q.y,q.z)&&overlaps(world,q.x,q.y-.1,q.z)&&![-.45,.45].some(dx=>[-.45,.45].some(dz=>roadContains(q.x+dx,q.z+dz))),
  others:()=>{bundCrowdOthers.length=0;for(const o of getObstacles())if(o.person)bundCrowdOthers.push(o);for(const p of stationaryPedestrians)bundCrowdOthers.push(p);for(const o of traffic.officers)bundCrowdOthers.push(o);return bundCrowdOthers;},
  pickGoal:p=>{p.t=(p.t+2)%p.route.lengthMeters;return {...routePose(p.route,p.t),y:26};},
  spawnPoint:p=>{p.t=p.crowd.random()*p.route.lengthMeters;return {...routePose(p.route,p.t),y:26};}
 });
 function getNearBench(p=getPos()){return benches.find(b=>Math.hypot(p.x-b.x,p.z-b.z)<1.8&&Math.abs(p.y-26)<1.8)||null;}
 function isSeated(){return !!seatedBench;}
 function leaveSeat(){seatedBench=null;}
 function sit(b){seatedBench=b;place({x:b.seatX,y:b.seatY,z:b.z});setView(b.facingYaw,-.04);notify('已在外滩长椅坐下 · 临江欣赏陆家嘴天际线 · 按 V 或 WASD 起身');return true;}
 function standUp(){if(!seatedBench)return false;const b=seatedBench,point=[{x:b.seatX+.85,y:26,z:b.z},{x:b.seatX,y:26,z:b.z+1.55},{x:b.seatX,y:26,z:b.z-1.55},{x:b.seatX-1,y:26,z:b.z}].find(p=>!fixtures.collides(p.x,p.y,p.z)&&!overlaps(world,p.x,p.y,p.z));if(!point){notify('椅边暂时被挡住了，请稍后再起身');return false;}seatedBench=null;place(point);notify('已起身 · 继续漫步外滩');return true;}
 function use(){if(cruises.use())return true;if(seatedBench)return standUp();const b=getNearBench();if(b)return sit(b);return false;}
 function getPrompt(p=getPos()){const cruisePrompt=cruises.getPrompt(p);if(cruisePrompt)return cruisePrompt;if(seatedBench)return 'V / WASD 起身';const b=getNearBench(p);if(b)return 'V 坐在长椅上欣赏外滩与江景';return '';}
 const cruises=createCruiseService({scene,ships:boats.filter(b=>b.kind==='luxury-cruise'),getPos,place,setView,notify,onEvent});
 tick(0,{});
 return {tick,batchVariants,staticBatches,cruises,cruisePorts:cruises.ports,cruisePeople:cruises.people,customsClock,cars,boats,pedestrians,windows,facadeLights,goldSurfaces,skylineLEDs,traffic,benches,getNearBench,isSeated,sit,standUp,leaveSeat,use,getPrompt,vehicleCollides:fixtures.vehicleCollides,staticCollides:fixtures.collides,fixtures:fixtures.boxes,collides:(x,y,z)=>fixtures.collides(x,y,z)||traffic.collides(x,y,z)||cars.some(c=>{if(y>=c.root.position.y+1.3||y+1.75<=c.root.position.y)return false;const dx=x-c.root.position.x,dz=z-c.root.position.z,a=c.root.rotation.y;return Math.abs(dx*Math.cos(a)-dz*Math.sin(a))<.9&&Math.abs(dx*Math.sin(a)+dz*Math.cos(a))<1.55;})};
}
