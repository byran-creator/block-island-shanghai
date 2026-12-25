import {NANJING_CONNECTOR_LAMPS} from './nanjing-connector-lamps.js';
import {shopPlaqueHalfWidth} from './shop-sign-layout.js';
import {addLandmarkFinish} from './landmark-finish.js';
import {createStaticSolids} from './static-solids.js';
import {batchMeshes} from './mesh-batch.js';
import {bundStaticGeometry,partitionBundStaticSources} from './bund-static-batch.js';
import {posePhotographer} from './photographer-pose.js';
import {cityCarAppearance,createCitySpecialCar} from './city-car-appearance.js';
import {createHuangpuCruises} from './huangpu-cruises.js';
import {tickWorkboat} from './river-navigation.js';
import {BUND_CROSSWALKS,crosswalkContains} from './crosswalk-layout.js';
import {createCruiseService,CRUISE_DOCK} from './huangpu-cruise-service.js';
import {createWorldCaption} from './world-caption.js';
import {styleNpc} from './npc-appearance.js';
import {createCustomsClock} from './customs-clock.js';
import {roadSegmentOrientation} from './road-orientation.js';
import * as THREE from './three.module.js';
import {getBundGraniteTexture,getPeaceCopperRoofTexture,getHistoricWindowTexture,getRusticatedGraniteTexture,getCurtainWallTexture} from './shanghai-textures.js';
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
 const box=new THREE.BoxGeometry(1,1,1),materials=new Map(),cars=[],boats=[],lamps=[],windows=[],facadeLights=[],goldSurfaces=[],pedestrians=[],skylineLEDs=[],shoppingStone=[],benches=[];let clock=0,seatedBench=null;
 const skylineMaterial=new THREE.MeshBasicMaterial({color:'#68bddf'}),showColumns=[];let showWasActive=false;
 function mat(color,glow=false){const key=color+glow;if(!materials.has(key))materials.set(key,glow?new THREE.MeshBasicMaterial({color}):new THREE.MeshLambertMaterial({color}));return materials.get(key);}
 function markingMat(color){const key='mark:'+color;if(!materials.has(key))materials.set(key,new THREE.MeshBasicMaterial({color,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4}));return materials.get(key);}
 function facadeMat(color){const key='facade:'+color;if(!materials.has(key))materials.set(key,new THREE.MeshLambertMaterial({color,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2}));return materials.get(key);}
 function cube(root,color,x,y,z,sx,sy,sz,glow=false){const m=new THREE.Mesh(box,mat(color,glow));m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.userData.range=285;root.add(m);return m;}
 function label(text,x,y,z){const m=createWorldCaption(text);m.position.set(x,y,z);scene.add(m);}
 const roadMat=new THREE.MeshPhongMaterial({color:'#34424b',shininess:22,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2});
 // With the plane tipped onto XZ, positive Z rotation follows the sampled
 // road tangent. Negating it mirrors bends and leaves cars outside the asphalt.
 function roadSegment(ax,az,bx,bz,y,width=7.1){const a=new THREE.Vector3(ax,y,az),b=new THREE.Vector3(bx,y,bz),v=b.clone().sub(a),m=new THREE.Mesh(new THREE.PlaneGeometry(width,v.length()+.2),roadMat);m.rotation.set(-Math.PI/2,0,Math.atan2(v.x,v.z));m.position.copy(a.add(b).multiplyScalar(.5));m.userData.range=170;scene.add(m);}
 for(const r of ROADS)if(!r.westGrid&&!r.regionalVoxels)for(let i=4;i<r.samples.length;i+=4){const a=r.samples[i-4],b=r.samples[i];roadSegment(a.x+.5,a.z+.5,b.x+.5,b.z+.5,26.015,r.width*2+.5);if(i%16===0&&!BUND_CROSSWALKS.some(c=>crosswalkContains(c,b.x+.5,b.z+.5))){const stripe=new THREE.Mesh(new THREE.PlaneGeometry(.12,1.2),markingMat('#f8df8c'));stripe.rotation.set(-Math.PI/2,0,Math.atan2(b.x-a.x,b.z-a.z));stripe.position.set(b.x+.5,26.04,b.z+.5);stripe.userData.range=285;scene.add(stripe);}}
 // Small, spatially bounded batches for painted markings on the voxel roads.
 const roadPaint=new Map(),voxelRoads=[...WEST_ROADS,...EXPO_ROADS];
 for(const r of voxelRoads)for(let d=8;d<r.samples.lengthMeters-6;d+=8){
  const p=r.samples[d*2];
  if(voxelRoads.some(other=>other!==r&&westRoadAt(other,p.x,p.z,2)))continue;
  const key=Math.floor(p.x/192)+','+Math.floor(p.z/192);
  if(!roadPaint.has(key))roadPaint.set(key,[]);
  const vertices=roadPaint.get(key),x=p.x+.5,z=p.z+.5,y=26.035;
  const w=r.ax===r.bx?.09:.74,l=r.az===r.bz?.09:.74;
  vertices.push(x-w,y,z-l,x+w,y,z+l,x+w,y,z-l,x-w,y,z-l,x-w,y,z+l,x+w,y,z+l);
 }
 const voxelMarkings=[];
 for(const vertices of roadPaint.values()){
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
  geometry.computeBoundingBox();
  const mesh=new THREE.Mesh(geometry,markingMat('#f3e6c2'));
  mesh.name='voxel-street-markings';mesh.userData.range=170;mesh.matrixAutoUpdate=false;scene.add(mesh);
  existingObjects.add(mesh);
  voxelMarkings.push(mesh);
 }
 for(const s of BUND_STREETS)label(s.name+' · '+(s.kind==='pedestrian'?'步行':'车行'),roadX(s.z)-6,29,s.z);
 // One crossing surface per road: bars follow the roadway, repeated across it.
 for(const c of BUND_CROSSWALKS)for(const x of c.stripes){const m=new THREE.Mesh(new THREE.PlaneGeometry(.65,c.depth),markingMat('#faf4df'));m.rotation.x=-Math.PI/2;m.position.set(x,26.06,c.z);m.userData.range=285;scene.add(m);}
 const bridgeFloor=(x,z=206)=>bridgeRoadFloor(world,x,z);
 const bridgeDeck=new THREE.Group();bridgeDeck.name='nanpu-continuous-carriageway';scene.add(bridgeDeck);
 function slopeSegment(ax,ay,az,bx,by,bz,width,material,thickness=.08){const a=new THREE.Vector3(ax,ay,az),b=new THREE.Vector3(bx,by,bz),direction=b.clone().sub(a),m=new THREE.Mesh(new THREE.BoxGeometry(width,thickness,direction.length()+.015),material);m.position.copy(a.add(b).multiplyScalar(.5));m.quaternion.copy(roadSegmentOrientation(direction));m.userData.range=300;bridgeDeck.add(m);return m;}
 for(let x=120;x<282.5;x+=.5){const y=nanpuSurfaceAt(x,206.5),yy=nanpuSurfaceAt(x+.5,206.5);slopeSegment(x,y-.34,206.5,x+.5,yy-.34,206.5,7,mat('#899599'),.7);slopeSegment(x,y+.009,206.5,x+.5,yy+.009,206.5,6.35,roadMat,.015);if(Math.floor(x)%4===0)slopeSegment(x,y+.02,206.5,x+.5,yy+.02,206.5,.13,markingMat('#fff0a7'),.006);}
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
 const warmWash=new THREE.MeshBasicMaterial({color:'#ffdc8b',transparent:true,opacity:.68,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-6}),coolWash=new THREE.MeshBasicMaterial({color:'#88c5dc',transparent:true,opacity:.09,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-6}),warmWindow=new THREE.MeshBasicMaterial({color:'#ffce73',polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),coolWindow=new THREE.MeshBasicMaterial({color:'#b9efff',polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4});
 function westGraniteMat(color){const key='granite:'+color;if(!materials.has(key))materials.set(key,new THREE.MeshLambertMaterial({color:color||'#dfd5bd',map:getBundGraniteTexture('warm'),polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2}));return materials.get(key);}
 const historicWinDay=new THREE.MeshLambertMaterial({map:getHistoricWindowTexture(false),polygonOffset:true,polygonOffsetFactor:-1.5,polygonOffsetUnits:-3}),historicWinNight=new THREE.MeshBasicMaterial({map:getHistoricWindowTexture(true),polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4});
 const rusticatedMat=new THREE.MeshLambertMaterial({map:getRusticatedGraniteTexture('warm'),polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2});
 const shoppingWash=new THREE.MeshBasicMaterial({color:'#ffcf8a',transparent:true,opacity:.28,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-6});
 shoppingWash.name='nanjing-facade-wash';
 function shoppingBounce(base){const key='shopping-bounce:'+base.uuid;if(!materials.has(key)){const m=base.clone();m.name='nanjing-stone-bounce';m.emissive.set('#a28259');m.emissiveIntensity=0;m.emissiveMap=m.map;materials.set(key,m);shoppingStone.push(m);}return materials.get(key);}
 function panel(root,width,height,x,y,z,angle,material){const m=new THREE.Mesh(new THREE.PlaneGeometry(width,height),material);m.position.set(x,y,z);m.rotation.y=angle;m.userData.range=285;root.add(m);return m;}
 function architecturalFacade(r,b,s){
  const west=b.bank==='west';
  let dayGlass=s.modern?null:west?westGraniteMat(s.color):facadeMat(s.color);if(s.modern){const key='curtain:'+s.color;if(!materials.has(key))materials.set(key,new THREE.MeshLambertMaterial({color:s.color,map:getCurtainWallTexture(),polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2}));dayGlass=materials.get(key);}
  // A small baked bounce term makes the shopping street legible beyond the
  // nearest four lamps. Reuse textures and batches; no extra real-time lights.
  const shopping=b.id.startsWith('nanjing-')&&!s.modern;if(shopping)dayGlass=shoppingBounce(dayGlass);
  const plinth=west?(shopping?shoppingBounce(rusticatedMat):rusticatedMat):dayGlass;
  const glow=s.modern?'#b8d9dc':'#e8c68e',nightMaterial=s.modern?coolWindow:west?historicWinNight:warmWindow;
  // Group consecutive levels with the same outline so glass follows the actual setbacks.
  let start=s.modern?5:0;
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
     // Avoid the tall blade signs and letter signs: the accent begins above
     // the horizontal plaque and stays at the opposite edge of the facade.
     if(b.streetIndex%3!==0&&start<=5&&end>5){const bottom=31.5,top=Math.min(26+end-.3,39),u=face.from+.28;if(top>bottom)facadeLights.push(cube(r,'#ffe5a5',axis==='z'?u:wx+side*.11,(bottom+top)/2,axis==='x'?u:wz+side*.11,axis==='x'?.08:.13,top-bottom,axis==='z'?.08:.13,true));}
    }
    if(!s.modern){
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
     if(start<=4&&end>=4){cube(r,'#ded6be',axis==='x'?xx+side*.12:xx,30.15,axis==='z'?zz+side*.12:zz,axis==='x'?.28:width+.3,.3,axis==='z'?.28:width+.3);}
     // Projecting intermediate string courses
     for(let level=Math.max(start,5);level<end;level++)if(level%s.floor===0){cube(r,'#dfd7c2',axis==='x'?xx+side*.08:xx,26+level+.1,axis==='z'?zz+side*.08:zz,axis==='x'?.18:width+.15,.16,axis==='z'?.18:width+.15);}
     // Vertical classical pilasters framing window bays
     if(end>4){for(let u=face.from;u<=face.to;u+=s.spacing){const px=axis==='x'?xx+side*.08:u,pz=axis==='z'?zz+side*.08:u;cube(r,'#ddd5c0',px,26+(Math.max(start,4)+end)/2,pz,axis==='x'?.16:.34,end-Math.max(start,4),axis==='z'?.16:.34);}}
     // Roof parapet balustrade along top eave
     if(end===s.height){cube(r,'#d5cbad',axis==='x'?xx+side*.16:xx,26+end+.18,axis==='z'?zz+side*.16:zz,axis==='x'?.36:width+.4,.35,axis==='z'?.36:width+.4);cube(r,'#e0d7c2',axis==='x'?xx+side*.12:xx,26+end+.56,axis==='z'?zz+side*.12:zz,axis==='x'?.2:width+.25,.42,axis==='z'?.2:width+.25);}
    }
    if(s.modern){
     const skin=panel(r,width,end-start,xx,26+(start+end)/2,zz,angle,dayGlass),uv=skin.geometry.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*width/4,uv.getY(i)*(end-start)/4);
     // Intersecting façade strips can share depth at their joints.
     for(let level=start;level<end;level++)if(level%s.floor===0)
      cube(r,s.seed%2?'#a8b7b8':'#67787e',xx,26+level+.12,zz,axis==='x'?.08:width,.18,axis==='z'?.08:width).userData.keepBatchOrder=true;
     for(let u=face.from;u<=face.to;u+=s.spacing)
      cube(r,'#87989a',axis==='x'?xx:u,26+(start+end)/2,axis==='z'?zz:u,axis==='x'?.08:.1,end-start,axis==='z'?.08:.1).userData.keepBatchOrder=true;
    }
    for(let level=start;level<end-1;level++)if(level%s.floor===1){const placed=[];
     for(let u=face.from;u<=face.to;u++){
      if((u+s.seed)%s.spacing!==0||Math.abs(u)<=1&&level<4)continue;
      const windowOffset=shopping&&(b.entranceAxis||'z')===axis&&(b.entranceSide??1)===side ? .15 : .015;
      let drawU=u;const windowY=27+level;
      // Projecting lintels can cover nearby upper windows from street level.
      // Reserve space on both sides using the actual shop plaque dimensions.
      if(windowOffset===.15&&windowY>=29&&windowY<=32){const edge=shopPlaqueHalfWidth(b,width)+.85;if(Math.abs(drawU)<edge)drawU=drawU<0?-edge:edge;if(drawU<face.from+.4||drawU>face.to-.4)continue;}
      if(placed.some(q=>Math.abs(q-drawU)<.85))continue;placed.push(drawU);
      const px=axis==='x'?xx+side*windowOffset:drawU,pz=axis==='z'?zz+side*windowOffset:drawU;
      if(!s.modern)panel(r,.8,1.7,px,windowY,pz,angle,west?historicWinDay:facadeMat('#58747a'));
      // Occupied rooms vary per building and floor, avoiding identical luminous grids.
      const window=panel(r,.7,1.35,axis==='x'?px+side*.02:px,windowY,axis==='z'?pz+side*.02:pz,angle,nightMaterial);window.userData.lightGroup=windowLightGroup(b,level,u,`${axis}:${side}:${face.at}`);windows.push(window);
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
   for(let level=6;level<=style.height;level+=6){const q=buildingSection(b,style,Math.min(level,style.height-1));for(const face of facadeRuns(q)){const {xx,zz,axis,width}=face,m=cube(r,'#68bddf',xx*1.007,26+level+.18,zz*1.007,axis==='x'?.12:width,.15,axis==='z'?.12:width,true);m.material=skylineMaterial;skylineLEDs.push(m);}}
   for(let level=6;level<style.height;level+=2){const q=buildingSection(b,style,level);for(const side of [-1,1]){const m=cube(r,'#68bddf',-q.rx-.55,27+level,side*(q.rz-q.cut),.12,1.85,.13,true);m.material=skylineMaterial;skylineLEDs.push(m);}}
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
  if(style.form!=='landmark'){architecturalFacade(r,b,style);scene.add(r);continue;}
  for(const [xx,zz,angle,width]of [[rx+.516,0,Math.PI/2,rz*2+1],[-rx-.516,0,-Math.PI/2,rz*2+1],[0,rz+.516,0,rx*2+1],[0,-rz-.516,Math.PI,rx*2+1]]){
   if(west&&b.kind!=='brick'){
    const isEnt=(b.entranceAxis==='x'&&(angle===Math.PI/2&&(b.entranceSide??1)===1||angle===-Math.PI/2&&(b.entranceSide??1)===-1))||((b.entranceAxis||'z')==='z'&&(angle===0&&(b.entranceSide??1)===1||angle===Math.PI&&(b.entranceSide??1)===-1));
    if(isEnt){
     const dH=1.45,halfW=width/2,wSide=halfW-dH,posSide=(dH+halfW)/2;
     if(wSide>0){
      panel(r,wSide,4,xx?xx:-posSide,28,zz?zz:-posSide,angle,rusticatedMat);
      panel(r,wSide,4,xx?xx:posSide,28,zz?zz:posSide,angle,rusticatedMat);
     }
     panel(r,dH*2,.75,xx,29.625,zz,angle,rusticatedMat);
    }else{
     panel(r,width,4,xx,28,zz,angle,rusticatedMat);
    }
    panel(r,width,h-4,xx,30+(h-4)/2,zz,angle,westGraniteMat(style.color));
    cube(r,'#ded6be',xx?xx*1.012:0,30.15,zz?zz*1.012:0,xx?.3:width+.3,.32,zz?.3:width+.3);
    cube(r,'#d5cbad',xx?xx*1.018:0,26+h+.18,zz?zz*1.018:0,xx?.42:width+.4,.38,zz?.42:width+.4);
    cube(r,'#e0d7c2',xx?xx*1.014:0,26+h+.58,zz?zz*1.014:0,xx?.22:width+.3,.45,zz?.22:width+.3);
    for(let y=33;y<26+h;y+=4)for(let u=-width/2+2;u<width/2-1;u+=3)panel(r,.8,1.7,xx?xx*1.002:u,y,zz?zz*1.002:u,angle,historicWinDay);
    const washX=xx?(xx>0?xx+.07:xx-.07):0,washZ=zz?(zz>0?zz+.07:zz-.07):0;
    goldSurfaces.push(panel(r,width,h,washX,26+h/2,washZ,angle,west||gold?warmWash:coolWash));
   }
  }
  if(west&&b.kind!=='brick'){
   // 1. Monumental Neoclassical Colonnade (宏伟古典柱廊 - 还原图3核心风貌)
   const colH=h-5.2;
   for(let dz=-rz+1.8;dz<=rz-1.2;dz+=2.5){
    // Column base plinth
    const columnWidth=b.id==='hsbc'?.58:b.id==='customs'?.46:.36;
    cube(r,'#dfd6be',front+side*.22,30.38,dz,columnWidth+.18,.45,columnWidth+.18);
    // Monumental pillars remain visible at ordinary street distance.
    cube(r,'#ddd4bd',front+side*.22,30.38+colH/2,dz,columnWidth,colH,columnWidth);
    cube(r,'#e6dec8',front+side*.22,30.38+colH,dz,columnWidth+.24,.42,columnWidth+.24);
    // Night vertical column warm-gold lighting (图3核心视觉特征：每根立柱在夜间泛出璀璨金光)
    // Keep the near face clear of the stone for every column width; coplanar
    // or embedded surfaces shimmer as the camera moves (depth fighting).
    const columnLight=cube(r,'#ffe699',front+side*(.22+columnWidth/2+.09),30.38+colH/2,dz,.12,colH*.88,.22,true);
    
    facadeLights.push(columnLight);
   }
   // Building-specific stone profiles use the existing static material batches.
   if(b.id==='hsbc'||b.id==='customs'){
    const y=30.2;cube(r,'#ded5bc',front+side*.5,y,0,.48,.42,7.2);
    cube(r,'#e4dcbf',front+side*.53,y+.48,0,.35,.35,5.7);
    for(const dz of [-3,3])cube(r,'#ddd4bd',front+side*.42,28.35,dz,.45,3.9,.45);
   }
   if(b.id==='peace'){
    for(const dz of [-5,-3,3,5])cube(r,'#e0d7c2',front+side*.17,38.2,dz,.20,15.1,.27);
    for(const y of [33.4,39.4,45.4])cube(r,'#d5cbad',front+side*.2,y,0,.24,.20,rz*2-.4);
   }
   // 2. Classical Pediment above roofline (中心古典三角山花与重檐)
   cube(r,'#ded5bc',front+side*.25,26+h+.6,0,.45,.9,Math.min(rz*2-1,6.4));
   cube(r,'#e4dcbf',front+side*.28,26+h+1.18,0,.35,.45,Math.min(rz*2-2.5,4.6));
   // Heavy dentil entablature
   cube(r,'#dfd6bd',front+side*.2,26+h-.25,0,.42,.38,rz*2+1.2);
  }
  for(let y=29;y<26+h;y+=4)for(let dz=-rz+2;dz<=rz-1;dz+=3){
   const window=panel(r,.78,1.5,front+.04*side,y,dz,side*Math.PI/2,west?historicWinNight:gold?warmWindow:coolWindow);
   window.userData.lightGroup=windowLightGroup(b,y-26,dz,'front');
   windows.push(window);
  }
  const glow=west||gold?'#ffd183':'#88daed';for(const y of [26.15,30,26+h+.15]){for(const zz of [-rz-.53,rz+.53])facadeLights.push(cube(r,glow,0,y,zz,rx*2+1.3,.18,.14,true));for(const xx of [-rx-.53,rx+.53])facadeLights.push(cube(r,glow,xx,y,0,.14,.18,rz*2+1.3,true));}
  if(west){for(const dz of [-rz+.2,-rz/2,rz/2,rz-.2])facadeLights.push(cube(r,'#ffdfa0',front+.055,26+h/2,dz,.12,h-.5,.19,true));for(const dx of [-rx+.2,rx-.2])for(const zz of [-rz-.54,rz+.54])facadeLights.push(cube(r,'#ffd795',dx,26+h/2,zz,.18,h,.13,true));
   for(const dz of [-rz+1,rz-1]){cube(r,'#c5b8a1',rx+1,27.6,dz,.55,3.2,.6);facadeLights.push(cube(r,'#ffe4a4',rx+1.32,27.6,dz,.055,3.2,.4,true));}
   if(b.kind==='dome'){
    // Stepped attic base
    cube(r,'#cfc4ab',0,26+h+1.2,0,rx*1.3,2.2,rz*1.3);
    // Circular colonnade drum
    for(let a=0;a<Math.PI*2;a+=Math.PI/4){
     cube(r,'#ded5bc',Math.cos(a)*4.6,26+h+2.5,Math.sin(a)*4.6,.45,2.2,.45);
     facadeLights.push(cube(r,'#ffe699',Math.cos(a)*4.9,26+h+2.5,Math.sin(a)*4.9,.15,2.0,.15,true));
    }
    // Glowing Roman Dome
    const crown=new THREE.Mesh(new THREE.SphereGeometry(5.2,24,16),new THREE.MeshLambertMaterial({color:'#e8dcba'}));
    crown.position.set(0,27+h+2.5,0);crown.userData.range=285;r.add(crown);
    // Dome night illumination wash
    const domeWash=new THREE.Mesh(new THREE.SphereGeometry(5.26,20,12),new THREE.MeshBasicMaterial({color:'#ffd97d'}));
    domeWash.position.set(0,27+h+2.5,0);domeWash.userData.range=285;r.add(domeWash);facadeLights.push(domeWash);
    // Crowning lantern cupola & finial
    cube(r,'#eed590',0,32+h+3.0,0,1.4,1.8,1.4,true);
    facadeLights.push(cube(r,'#ffebaa',0,33.5+h+3.0,0,.25,2.2,.25,true));
   }
   if(b.kind==='copper'){
    const copperMat=new THREE.MeshLambertMaterial({map:getPeaceCopperRoofTexture(),color:'#5bc8a0'});
    const pyramid=new THREE.Mesh(new THREE.ConeGeometry(7.2,9.6,4),copperMat);
    pyramid.rotation.y=Math.PI/4;pyramid.position.set(0,31+h+4.8,0);pyramid.userData.range=285;r.add(pyramid);
    const spire=cube(r,'#f0cf74',0,31+h+9.6+1.5,0,.26,3.2,.26,true);facadeLights.push(spire);
    for(let i=0;i<4;i++)facadeLights.push(cube(r,'#ffdc85',0,32+h+i,-4+i,9-i*2,.17,.15,true));
   }
   if(b.kind==='clock'){
    // Tier 1: Tower pedestal with fluted stone piers
    cube(r,'#ded5bc',0,26+h+2.2,0,7.8,4.2,7.8);
    facadeLights.push(cube(r,'#ffd573',front+side*.08,26+h+2.2,0,.25,4.0,7.2,true));
    // Tier 2: Clock chamber with illuminated Big Ching clock faces
    cube(r,'#ddd4ba',0,26+h+6.4,0,6.4,4.2,6.4);
    for(const [cx,cz] of [[0,3.25],[0,-3.25],[3.25,0],[-3.25,0]]){
     facadeLights.push(cube(r,'#ffea9e',cx,26+h+6.4,cz,cx?.2:3.8,3.8,cz?.2:3.8,true));
    }
    // Tier 3: Belfry arcade with classical Doric columns
    for(const dx of [-2.2,0,2.2])for(const dz of [-2.2,2.2]){
     cube(r,'#ded5bc',dx,26+h+10.2,dz,.55,3.6,.55);
     facadeLights.push(cube(r,'#ffe699',dx,26+h+10.2,dz,.2,3.2,.2,true));
    }
    cube(r,'#dcd3b8',0,26+h+12.2,0,5.4,.8,5.4);
    // Tier 4: Stepped copper lantern cupola
    const cupola=new THREE.Mesh(new THREE.ConeGeometry(2.4,3.2,4),new THREE.MeshLambertMaterial({color:'#53be99'}));
    cupola.rotation.y=Math.PI/4;cupola.position.set(0,26+h+14.2,0);cupola.userData.range=285;r.add(cupola);
    // Spire
    const spire=cube(r,'#f0d178',0,26+h+17.2,0,.3,3.2,.3,true);
    facadeLights.push(spire);
   }
  }
  if(BUND_BUILDINGS.includes(b)){
   const band=Math.min(2,Math.max(0,Math.floor((b.z-5)/224*3)))*2;
   for(const [index,lights] of [windows,facadeLights,goldSurfaces].entries())for(let i=lightStart[index];i<lights.length;i++)lights[i].userData.showBand=index===0?-1:band;
  }
  scene.add(r);
 }
 for(const p of NANJING_CONNECTOR_LAMPS){
  const lamp=new THREE.Group();lamp.position.set(p.x,26,p.z);scene.add(lamp);
  cube(lamp,'#687879',0,1.6,0,.15,3.2,.15);
  cube(lamp,'#ffe2a1',0,3.25,0,.45,.5,.45,true);
  fixtures.add(p.x-.075,26,p.z-.075,p.x+.075,29.2,p.z+.075,'lamp');
 }
 const cc=CITY_BUILDINGS.find(b=>b.id==='convention');for(const dx of [-4,4]){const orb=new THREE.Mesh(new THREE.SphereGeometry(3.2,20,12),new THREE.MeshPhongMaterial({color:'#9bcbd3',shininess:85}));orb.position.set(cc.x+dx,26+cc.h+1,cc.z);orb.userData.range=285;scene.add(orb);const ring=new THREE.Mesh(new THREE.TorusGeometry(3.25,.06,4,28),mat('#dbe5d7',true));ring.position.copy(orb.position);ring.rotation.x=Math.PI/2;ring.userData.range=285;scene.add(ring);}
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
   gp(gCyl,'#63462f',tx,26+1.35*sc,tz,.14*sc,2.7*sc,.14*sc);
   gp(gSph,fol,tx,26+2.85*sc,tz,1.45*sc,1.15*sc,1.4*sc);
   gp(gSph,fol,tx+.45*sc,26+2.5*sc,tz-.35*sc,1.0*sc,.85*sc,1.0*sc);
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
 function carModel(i,route){const appearance=cityCarAppearance(route,i);if(appearance){const car=createCitySpecialCar(appearance);scene.add(car.root);return car;}const root=new THREE.Group(),body=['#e7b44d','#75b7b2','#dc7274','#7395c6','#f0ecdb','#607181'][i%6];cube(root,body,0,.48,0,1.2,.7,2.5);cube(root,'#b5dde2',0,1,.1,1.04,.5,1.3);for(const x of [-.62,.62])for(const z of [-.78,.78])cube(root,'#263137',x,.25,z,.18,.48,.48);const lights=[];for(const x of [-.39,.39])lights.push(cube(root,'#fff5b8',x,.55,-1.28,.22,.16,.08,true));root.updateMatrixWorld(true);for(const c of root.children)c.matrixAutoUpdate=false;scene.add(root);return {root,lights};}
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
 for(let i=0;i<12;i++){const x=-90+i%3*14;person(i+33,'shop',routeSamples([[x,64],[x+11,64],[x+11,68],[x,68],[x,64]]));}
 const canopy=new THREE.SphereGeometry(1,10,7);for(let z=-132;z<234;z+=12){if(BUND_STREETS.some(s=>Math.abs(s.z-z)<s.width+3)||inSuzhou(riverCenter(z)-33-BUND_SHIFT,z))continue;const r=new THREE.Group();r.position.set(riverCenter(z)-33-BUND_SHIFT,26,z);cube(r,'#6d5037',0,1.1,0,.25,2.2,.25);fixtures.add(r.position.x-.125,26,r.position.z-.125,r.position.x+.125,28.2,r.position.z+.125,'tree');const leaves=new THREE.Mesh(canopy,mat('#588d50'));leaves.position.y=2.6;leaves.scale.set(1.2,1.25,1.15);leaves.userData.range=285;r.add(leaves);scene.add(r);}
 for(let i=0;i<3;i++){const root=new THREE.Group();cube(root,['#dbeced','#a88652','#6e9fb1'][i],0,.35,0,2.3,.7,5.4);cube(root,'#4f7884',0,.78,0,2.15,.2,4.8);cube(root,'#f3e7c9',0,1.32,.1,1.75,.95,2.6);cube(root,'#7ab8cf',0,1.46,-1.22,1.5,.4,.08);cube(root,'#e4b985',0,1.95,0,1.9,.12,2.85);for(const x of [-.9,.9])cube(root,'#ffdea4',x,.92,-2.1,.14,.2,.14,true);const wake=new THREE.Mesh(new THREE.PlaneGeometry(2.8,3),new THREE.MeshBasicMaterial({color:'#d5f4ed',transparent:true,opacity:.3,side:THREE.DoubleSide,depthWrite:false}));wake.rotation.x=-Math.PI/2;wake.position.set(0,.04,4.2);root.add(wake);root.updateMatrixWorld(true);for(const c of root.children)c.matrixAutoUpdate=false;scene.add(root);boats.push({root,navigationIndex:i,z:64+i*21,dir:i%2?-1:1,lane:i%2?-2.5:2.5});}
 boats.push(...createHuangpuCruises(scene));
 let lastBundNight=null,lastWindowRegime=-1,lastRain=-1,lastSkylineShow=null,highPedAccum=0,highPedSkip=false,lastSkipPedMatrix=false,farPedAccum=0,farPedCount=0;const flowVehicles=[],bundVehicles=createPedestrianVehicleIndex(),pedPoseScratch={x:0,y:26,z:0,yaw:0},pedNextScratch={x:0,y:26,z:0};
 function tick(dt,{night=false,rain=0,dayClock=36,festival=false,showTime=0}={}){clock+=dt;
  const p=getPos(),cue=showCue(showTime),skylineShow=night||festival;
  if(night!==lastBundNight||showWasActive){lastBundNight=night;for(const m of shoppingStone)m.emissiveIntensity=night?.36:0;for(const m of facadeLights)m.visible=night;for(const m of goldSurfaces)m.visible=night;for(const l of lamps)l.material.color.set(night?'#ffe2a1':'#c5bda5');}
  skylineMaterial.color.setHSL(festival?cue.hue:.55,festival?.82:.5,festival?.57*cue.brightness:.45);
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
  mesh.matrixAutoUpdate=false;mesh.userData.range=285;scene.add(mesh);staticBatches.push(mesh);
  return mesh;
 }
 const batchVariants=batchProof?[]:null;
 const dynamicBundMats=new Set([...shoppingStone,skylineMaterial,roadMat,...lamps.map(l=>l.material)]);
 const warmGraniteMap=getBundGraniteTexture('warm'),curtainMap=getCurtainWallTexture();
 const solidBundSources=[],solidBundPalette=new Set(),mullionSolidSources=[],mullionSolidPalette=new Set(),facadeSolidSources=[],facadeSolidPalette=new Set(),windowSolidGroups=new Map(),showBandGroups=new Map();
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
  if(!batchProof&&!dynamicBundMats.has(b.material)&&!b.material.transparent&&b.material.opacity===1&&!b.material.map&&!b.material.vertexColors){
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
    else if(b.kind==='facade')facadeLights.push(m);
    else if(b.kind==='wash'){m.geometry.computeBoundingBox();m.userData.washRange=b.material?.name==='nanjing-facade-wash'?115:145;m.userData.range=m.userData.washRange;goldSurfaces.push(m);}
    else if(b.kind==='skyline-led')skylineLEDs.push(m);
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
  for(const cell of partitionBundStaticSources(curtainSources,160))addStaticBatch(cell,sharedCurtainMat,true);
  for(const source of curtainSources)if(source.userData.disposeAfterStaticBatch)source.geometry.dispose();
 }
 if(shoppingGraniteSources.length){
  const shoppingGraniteMat=new THREE.MeshLambertMaterial({name:'nanjing-stone-bounce',map:warmGraniteMap,emissive:'#a28259',emissiveIntensity:0,emissiveMap:warmGraniteMap,vertexColors:true,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2});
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
   if(m.parent!==scene){facadeLights.push(addStaticBatch([m],m.material));}
   else{m.geometry.computeBoundingBox();m.matrixAutoUpdate=false;m.userData.range=285;if(m.geometry?.attributes?.color)m.userData.skipLightBake=true;staticBatches.push(m);facadeLights.push(m);}
  }
  for(const source of facadeSolidSources)if(source.userData.disposeAfterStaticBatch)source.geometry.dispose();
 }
 if(mullionSolidSources.length){
  for(const s of mullionSolidSources)s.userData.range=285;
  const mergedMullions=batchMeshes(scene,mullionSolidSources,'bund-mullions-static',mullionSolidPalette,false,144);
  for(const m of mergedMullions){
   if(m.parent!==scene){addStaticBatch([m],m.material);}
   else{m.geometry.computeBoundingBox();m.matrixAutoUpdate=false;m.userData.range=285;if(m.geometry?.attributes?.color)m.userData.skipLightBake=true;staticBatches.push(m);}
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
