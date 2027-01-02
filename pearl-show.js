import * as THREE from './three.module.js';
import {createDroneShow} from './drone-show.js';
import {WORLD_SHIFT} from './world.js';
import {createHarbourFireworks} from './harbour-fireworks.js';
import {SHOW_DURATION} from './show-cues.js';
import {batchMeshes} from './mesh-batch.js';
import {getPearlSphereTexture} from './shanghai-textures.js';
import {sampleLujiazuiPalette} from './lujiazui-show-palette.js';
export function createPearlShow(scene){
 const drones=createDroneShow(scene),leds=[],fireworks=createHarbourFireworks(scene);let remaining=0,clock=0,elapsed=0,lastVis=null;
 const ledGroup=new THREE.Group();ledGroup.name='pearl-show-leds';ledGroup.userData.sealedHiddenInstances=true;ledGroup.matrixAutoUpdate=false;
 {const u=ledGroup.updateMatrixWorld;let sk=false;ledGroup.updateMatrixWorld=function(f){if(!this.visible){sk=true;return;}u.call(this,f||sk);sk=false;};}
 scene.add(ledGroup);
 // Architectural dark-glass geodesic spheres + crisp structural light ribs (ZERO opaque/blurry plastic tube sleeves!)
 const sphereMat=new THREE.MeshBasicMaterial({color:'#ff489e',map:getPearlSphereTexture(),fog:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4});
 const accentMat=new THREE.MeshBasicMaterial({color:'#ff489e',fog:false});
 const spireMat=new THREE.MeshBasicMaterial({color:'#a6ecff',fog:false});
 const rawSpheres=[],rawAccents=[],rawSpire=[];
 function addPart(geometry,x,y,z,mat,bucket){
  const mesh=new THREE.Mesh(geometry,mat);
  mesh.position.set(x+36,y+WORLD_SHIFT,z);
  mesh.userData.range=420;mesh.updateMatrix();mesh.matrixAutoUpdate=false;
  ledGroup.add(mesh);bucket.push(mesh);return mesh;
 }
 // 1. Glossy dark-glass geodesic spheres with sparkling diamond LED bead clusters (lower orb, upper orb, space capsule)
 addPart(new THREE.SphereGeometry(5.52,24,16),90,26,42,sphereMat,rawSpheres);
 addPart(new THREE.SphereGeometry(4.98,24,16),90,54,42,sphereMat,rawSpheres);
 addPart(new THREE.SphereGeometry(2.48,16,12),90,67,42,sphereMat,rawSpheres);
 // 2. Crisp architectural horizontal floor-collar rings & slender column accent ribs
 for(let y=31.5;y<=49.5;y+=3.6){
  const ring=addPart(new THREE.TorusGeometry(2.15,.13,5,28),90,y,42,accentMat,rawAccents);
  ring.rotation.x=Math.PI/2;ring.updateMatrix();
 }
 for(const a of [0,2.094,4.189]){
  addPart(new THREE.BoxGeometry(.22,19.5,.22),90+Math.cos(a)*2.05,40.5,42+Math.sin(a)*2.05,accentMat,rawAccents);
 }
 // Slender architectural light ribs along the outer faces of the 3 diagonal tripod legs
 for(const a of [0,2.094,4.189]){
  const top=new THREE.Vector3(90+Math.cos(a)*2.4+36,23.2+WORLD_SHIFT,42+Math.sin(a)*2.4);
  const bot=new THREE.Vector3(90+Math.cos(a)*9.2+36,10.6+WORLD_SHIFT,42+Math.sin(a)*9.2);
  const v=top.clone().sub(bot),rib=new THREE.Mesh(new THREE.CylinderGeometry(.18,.26,v.length(),6),accentMat);
  rib.position.copy(bot.add(top).multiplyScalar(.5));
  rib.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),v.normalize());
  rib.userData.range=420;rib.updateMatrix();rib.matrixAutoUpdate=false;
  ledGroup.add(rib);rawAccents.push(rib);
 }
 // Upper neck ring & slender illuminated antenna stem + cyan-white broadcast spire tip
 for(const y of [71.5,75.5,79.5]){
  const r=addPart(new THREE.TorusGeometry(.78,.10,5,20),90,y,42,accentMat,rawAccents);
  r.rotation.x=Math.PI/2;r.updateMatrix();
 }
 addPart(new THREE.CylinderGeometry(.13,.26,12.8,8),90,86.2,42,spireMat,rawSpire);
 // Merge into 3 draw calls while preserving live palette animation!
 for(const m of batchMeshes(ledGroup,rawSpheres,'pearl-show-spheres',null,false,0)){m.userData.range=420;m.matrixAutoUpdate=false;leds.push(m);}
 for(const m of batchMeshes(ledGroup,rawAccents,'pearl-show-accents',null,false,0)){m.userData.range=420;m.matrixAutoUpdate=false;leds.push(m);}
 for(const m of batchMeshes(ledGroup,rawSpire,'pearl-show-spire',null,false,0)){m.userData.range=420;m.matrixAutoUpdate=false;leds.push(m);}

 // Daytime & Golden-Dusk Pure-Voxel Architectural Oriental Pearl Tower
 // (阶梯体素灰白斜撑带球节 + 银灰白/酒红双环暗窗体素下球 + 三根独立镂空细立柱与横环 + 饱满酒红体素上球 + 太空舱顶球与利落收分尖塔)
 const dayGroup=new THREE.Group();dayGroup.name='pearl-day-architecture';dayGroup.userData.sealedHiddenInstances=true;dayGroup.matrixAutoUpdate=false;
 {const u=dayGroup.updateMatrixWorld;let sk=false;dayGroup.updateMatrixWorld=function(f){if(!this.visible){sk=true;return;}u.call(this,f||sk);sk=false;};}
 scene.add(dayGroup);

 const matStoneLight=new THREE.MeshStandardMaterial({color:'#c8c4be',roughness:.66,metalness:.14,envMapIntensity:.45});
 const matStoneDark=new THREE.MeshStandardMaterial({color:'#7a7b80',roughness:.74,metalness:.14,envMapIntensity:.38});
 const matSilver=new THREE.MeshStandardMaterial({color:'#d2d8e2',roughness:.34,metalness:.38,envMapIntensity:.78});
 const matSilverLower=new THREE.MeshStandardMaterial({color:'#a4aeb9',roughness:.44,metalness:.32,envMapIntensity:.65});
 const matSpireSilver=new THREE.MeshStandardMaterial({color:'#e6ebf2',roughness:.26,metalness:.46,envMapIntensity:.85});
 const matBurgundy=new THREE.MeshStandardMaterial({color:'#822446',roughness:.34,metalness:.30,envMapIntensity:.82});
 const matGlass=new THREE.MeshStandardMaterial({color:'#1d2b3c',roughness:.18,metalness:.62,envMapIntensity:1.25});
 const matObsGlass=new THREE.MeshStandardMaterial({color:'#182536',roughness:.16,metalness:.62,envMapIntensity:1.25,side:THREE.FrontSide});
 const matDuskAccent=new THREE.MeshStandardMaterial({color:'#48382e',emissive:'#ffcf88',emissiveIntensity:0,roughness:.5,metalness:.2});
 const dynamicDuskMats=[
  [matSilver,.55,1.18],[matSilverLower,.48,1.02],[matSpireSilver,.70,1.25],[matBurgundy,.58,1.20],[matGlass,.80,1.55],[matObsGlass,.80,1.55],[matStoneLight,.35,.68]
 ];

 const unitBox=new THREE.BoxGeometry(1,1,1);
 const buckets={stoneLight:[],stoneDark:[],silver:[],silverLower:[],spireSilver:[],burgundy:[],glass:[],obsGlass:[],accent:[]};
 const matByBucket={stoneLight:matStoneLight,stoneDark:matStoneDark,silver:matSilver,silverLower:matSilverLower,spireSilver:matSpireSilver,burgundy:matBurgundy,glass:matGlass,obsGlass:matObsGlass,accent:matDuskAccent};
 const cx=126.5,cz=42.5;
 function vBox(bucket,x,y,z,sx,sy,sz){
  const m=new THREE.Mesh(unitBox,matByBucket[bucket]);
  m.position.set(x,y,z);m.scale.set(sx,sy,sz);
  m.userData.range=420;m.updateMatrix();m.matrixAutoUpdate=false;
  dayGroup.add(m);buckets[bucket].push(m);return m;
 }
 // Finer stepped pixel-voxel disc layer (supports hollow exterior-only shell & outward-facing glass ring so Pearl observation deck is 100% clear inside AND crisp outside!)
 function addVoxelDiscLayer(bucket,x,y,z,r,h,hollowInner=0){
  if(r<.25)return;
  if(hollowInner===2){
   const cyl=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,24,1,true),matByBucket[bucket]);
   cyl.position.set(x,y,z);cyl.userData.range=420;cyl.updateMatrix();cyl.matrixAutoUpdate=false;
   dayGroup.add(cyl);buckets[bucket].push(cyl);
   return;
  }
  if(hollowInner>0){
   const segs=Math.max(14,Math.round(r*5.2));
   const arcW=Math.max(.52,(2*Math.PI*r/segs)*1.12);
   for(let i=0;i<segs;i++){
    const a=i/segs*Math.PI*2;
    const px=x+Math.cos(a)*(r-.18),pz=z+Math.sin(a)*(r-.18);
    const m=vBox(bucket,px,y,pz,.44,h,arcW);
    m.rotation.y=-a;m.updateMatrix();
   }
   return;
  }
  const q=v=>Math.max(.44,Math.round(v*5)/5);
  if(r<1.05){vBox(bucket,x,y,z,q(r*2),h,q(r*2));return;}
  vBox(bucket,x,y,z,q(r*1.44),h,q(r*1.44));
  vBox(bucket,x,y,z,q(r*2.0),h,q(r*.84));
  vBox(bucket,x,y,z,q(r*.84),h,q(r*2.0));
  if(r>2.0){
   vBox(bucket,x,y,z,q(r*1.78),h,q(r*1.20));
   vBox(bucket,x,y,z,q(r*1.20),h,q(r*1.78));
  }
 }
 function addVoxelSphere(x,cy,z,radius,step,classify){
  const n=Math.floor(radius/step);
  for(let k=-n;k<=n;k++){
   const dy=k*step;
   const rr=Math.sqrt(Math.max(0,radius*radius-dy*dy));
   if(rr<.32)continue;
   const info=classify(dy,radius);
   if(!info)continue;
   const bucket=typeof info==='string'?info:info.bucket;
   const rScale=typeof info==='string'?1:(info.rScale??1);
   const hollow=typeof info==='string'?0:(info.hollow??0);
   addVoxelDiscLayer(bucket,x,cy+dy,z,rr*rScale,step+.025,hollow);
  }
 }

 // 1. Clean stepped dark-granite base podium tucked neatly into shoreline trees
 addVoxelDiscLayer('stoneDark',cx,26.30,cz,9.8,.64);
 addVoxelDiscLayer('stoneLight',cx,26.82,cz,8.2,.46);
 addVoxelDiscLayer('stoneDark',cx,27.24,cz,6.4,.42);
 for(let i=0;i<10;i++){
  const a=i/10*Math.PI*2;
  vBox('accent',cx+Math.cos(a)*9.1,26.92,cz+Math.sin(a)*9.1,.30,.46,.30);
 }

 // 2. Three sturdy stepped-voxel diagonal tripod legs + crisp bead spheres + clean hollow interior (removed cluttered triple inner pillars!)
 const legAngles=[0,2.094,4.189];
 for(const a of legAngles){
  const ca=Math.cos(a),sa=Math.sin(a);
  const steps=15,yBot=26.6,yTop=38.8;
  for(let i=0;i<=steps;i++){
   const t=i/steps;
   const rad=9.5+(2.3-9.5)*t;
   const sy=yBot+(yTop-yBot)*t;
   const w=1.42-t*.20;
   vBox(i%4===0?'stoneDark':'stoneLight',cx+ca*rad,sy,cz+sa*rad,w,1.06,w);
  }
  // Crisp stepped-voxel node bead sphere mid-way along each diagonal strut!
  const beadT=.45,beadR=9.5+(2.3-9.5)*beadT,beadY=yBot+(yTop-yBot)*beadT;
  addVoxelSphere(cx+ca*beadR,beadY,cz+sa*beadR,1.28,.44,(dy)=>dy>0?'silver':'silverLower');
 }
 // Single slender central core shaft tucked discreetly under the lower sphere (keeps the entire A-frame tripod open & airy!)
 vBox('stoneDark',cx,32.6,cz,.84,12.0,.84);
 vBox('stoneLight',cx,31.0,cz,1.04,.38,1.04);
 vBox('stoneLight',cx,34.4,cz,1.04,.38,1.04);

 // 3. Lower Sphere (world y=42.2, R=5.48, finer 0.50m voxel tiers): predominantly silver-white with twin deep wine-burgundy rings & sleek dark panoramic glass band!
 addVoxelSphere(cx,42.2,cz,5.48,.50,(dy)=>{
  if(dy>1.65)return 'silver';
  if(dy>0.52)return {bucket:'burgundy',rScale:1.015};
  if(dy>=-0.32)return {bucket:'glass',rScale:.99};
  if(dy>=-1.35)return {bucket:'burgundy',rScale:1.015};
  return 'silverLower';
 });
 addVoxelDiscLayer('silver',cx,42.2+1.68,cz,5.32,.16);
 addVoxelDiscLayer('silver',cx,42.2-1.38,cz,5.32,.16);

 // 4. Middle Shaft (world y=47.2..65.6): THREE slender independent vertical voxel columns + 5 sleek thin horizontal link rings (maximum see-through airiness!)
 for(const a of legAngles){
  const px=cx+Math.cos(a)*2.04,pz=cz+Math.sin(a)*2.04;
  vBox('stoneLight',px,56.4,pz,.94,18.6,.94);
  vBox('stoneDark',cx+Math.cos(a)*1.60,56.4,cz+Math.sin(a)*1.60,.34,18.4,.34);
 }
 for(const ry of [50.2,53.5,56.8,60.1,63.4]){
  for(let i=0;i<3;i++){
   const a0=legAngles[i],a1=legAngles[(i+1)%3];
   const x0=cx+Math.cos(a0)*2.04,z0=cz+Math.sin(a0)*2.04;
   const x1=cx+Math.cos(a1)*2.04,z1=cz+Math.sin(a1)*2.04;
   const mx=(x0+x1)*.5,mz=(z0+z1)*.5;
   const spanX=Math.abs(x1-x0)+.62,spanZ=Math.abs(z1-z0)+.62;
   vBox('stoneLight',mx,ry+.18,mz,Math.max(.92,spanX*.80),.22,Math.max(.92,spanZ*.80));
   vBox('burgundy',mx,ry-.04,mz,Math.max(.98,spanX*.84),.22,Math.max(.98,spanZ*.84));
   vBox('stoneLight',mx,ry-.24,mz,Math.max(.92,spanX*.80),.18,Math.max(.92,spanZ*.80));
  }
 }

 // 5. Upper Sphere (world y=69.8, R=4.64, hollow interior across y=66.2..72.8 + FrontSide outward dark glass ring so outside is crisp & inside PEARL_DECK has 100% unobstructed 360° view!)
 addVoxelSphere(cx,69.8,cz,4.64,.46,(dy)=>{
  if(dy>3.10)return 'silver';
  if(dy>1.98)return {bucket:'burgundy',rScale:1.01,hollow:1};
  if(dy>=0.22)return {bucket:'obsGlass',rScale:1.00,hollow:2}; // Outward-only FrontSide dark sightseeing glass ring (y=70.0..71.8)
  if(dy>=-1.55)return {bucket:'burgundy',rScale:1.01,hollow:1}; // Hollow below glass floor so downward skywalk view stays clear!
  return {bucket:'silverLower',rScale:1.00,hollow:1};
 });
 addVoxelDiscLayer('silver',cx,69.8+3.12,cz,3.45,.16);
 addVoxelDiscLayer('stoneDark',cx,69.8-1.58,cz,4.36,.18,1);

 // 6. Slender Upper Neck (y=74.4..80.8), Space Capsule Top Sphere (y=82.8, R=2.22) & Crisp Stepped Needle Spire (y=85.0..112.8)!
 for(const a of legAngles){
  vBox('stoneLight',cx+Math.cos(a)*.62,77.6,cz+Math.sin(a)*.62,.62,6.6,.62);
 }
 addVoxelDiscLayer('stoneDark',cx,76.4,cz,1.42,.30);
 addVoxelDiscLayer('stoneDark',cx,79.2,cz,1.32,.30);

 addVoxelSphere(cx,82.8,cz,2.22,.44,(dy)=>{
  if(dy>0.95)return 'silver';
  if(dy>0.22)return 'burgundy';
  if(dy>=-0.28)return 'glass';
  if(dy>=-0.95)return 'burgundy';
  return 'silverLower';
 });

 // Crisp silver-white metallic stepped broadcast mast & slender needle spire (利落银白色天线尖塔!)
 vBox('spireSilver',cx,87.4,cz,1.16,4.6,1.16);
 vBox('silverLower',cx,90.2,cz,1.28,.42,1.28);
 vBox('spireSilver',cx,93.2,cz,.86,5.6,.86);
 vBox('silverLower',cx,96.4,cz,.94,.36,.94);
 vBox('spireSilver',cx,99.5,cz,.58,6.0,.58);
 vBox('spireSilver',cx,104.4,cz,.38,4.8,.38);
 vBox('spireSilver',cx,108.6,cz,.24,4.2,.24);
 vBox('spireSilver',cx,111.9,cz,.14,2.8,.14);

 // Batch all voxel parts into 8 crisp static meshes (total ~8 draw calls, zero per-frame matrix churn!)
 for(const [key,list] of Object.entries(buckets)){
  if(!list.length)continue;
  for(const m of batchMeshes(dayGroup,list,`pearl-day-${key}`,null,false,0)){
   m.userData.range=420;
   if(key!=='obsGlass'&&key!=='accent'){m.castShadow=true;m.receiveShadow=true;}
   m.matrixAutoUpdate=false;
  }
 }

 function start(){remaining=SHOW_DURATION;elapsed=0;drones.start();fireworks.start();return true;}
 let lastDuskQ=-1;
 function tick(dt,night=false,time=null,duskFactor=0){
  clock+=dt;const active=remaining>0;if(active)elapsed=Math.min(SHOW_DURATION,elapsed+dt);drones.tick(dt,active);fireworks.tick(dt);
  const vis=night||active;
  if(vis!==lastVis){lastVis=vis;ledGroup.visible=vis;dayGroup.visible=!vis;for(let i=0;i<leds.length;i++)leds[i].visible=vis;}
  if(vis){
   const pal=sampleLujiazuiPalette(time??clock,{festival:active,showTime:elapsed});
   sphereMat.color.copy(pal.pearl);
   accentMat.color.copy(pal.pearl);
   spireMat.color.copy(pal.pearlSpire);
  }else{
   const dq=Math.round(Math.max(0,Math.min(1,duskFactor))*40);
   if(dq!==lastDuskQ){
    lastDuskQ=dq;
    const d=dq/40;
    for(let i=0;i<dynamicDuskMats.length;i++){
     const [mat,dayEnv,duskEnv]=dynamicDuskMats[i];
     mat.envMapIntensity=dayEnv+(duskEnv-dayEnv)*d;
    }
    matDuskAccent.emissiveIntensity=d*1.15;
   }
  }
  if(active)remaining=Math.max(0,remaining-dt);
 }
 return {start,tick,drones,leds,fireworks,get elapsed(){return elapsed},get active(){return remaining>0},get lightCount(){return leds.length}};
}
