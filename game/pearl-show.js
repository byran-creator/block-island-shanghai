import * as THREE from './three.module.js';
import {createDroneShow} from './drone-show.js';
import {WORLD_SHIFT} from './world.js';
import {createHarbourFireworks} from './harbour-fireworks.js';
import {SHOW_DURATION} from './show-cues.js';
import {batchMeshes} from './mesh-batch.js';
import {getPearlSphereTexture,getPearlSphereDayTexture,getPearlShaftDayTexture} from './shanghai-textures.js';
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
 addPart(new THREE.SphereGeometry(5.08,24,16),90,26,42,sphereMat,rawSpheres);
 addPart(new THREE.SphereGeometry(4.53,24,16),90,54,42,sphereMat,rawSpheres);
 addPart(new THREE.SphereGeometry(1.85,16,12),90,67,42,sphereMat,rawSpheres);
 // 2. Crisp architectural horizontal floor-collar rings & slender column accent ribs (keeps real voxel concrete structure visible!)
 for(let y=31.5;y<=49.5;y+=3.6){
  const ring=addPart(new THREE.TorusGeometry(1.88,.12,5,28),90,y,42,accentMat,rawAccents);
  ring.rotation.x=Math.PI/2;ring.updateMatrix();
 }
 for(const a of [0,Math.PI/2,Math.PI,Math.PI*1.5]){
  addPart(new THREE.BoxGeometry(.18,19.5,.18),90+Math.cos(a)*1.74,40.5,42+Math.sin(a)*1.74,accentMat,rawAccents);
 }
 // Slender architectural light ribs along the outer faces of the 3 diagonal tripod legs (zero plastic cylinder sleeve!)
 for(const a of [0,2.094,4.189]){
  const top=new THREE.Vector3(90+Math.cos(a)*2.2+36,23.5+WORLD_SHIFT,42+Math.sin(a)*2.2);
  const bot=new THREE.Vector3(90+Math.cos(a)*8.2+36,11.2+WORLD_SHIFT,42+Math.sin(a)*8.2);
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

 // Daytime Photorealistic Hollow 3-Column Oriental Pearl Tower (严格对照实景图: 三柱镂空+5道粉边横梁、细金属颈、实景银白+玫瑰粉菱形球!)
 const dayGroup=new THREE.Group();dayGroup.name='pearl-day-architecture';dayGroup.userData.sealedHiddenInstances=true;dayGroup.matrixAutoUpdate=false;
 {const u=dayGroup.updateMatrixWorld;let sk=false;dayGroup.updateMatrixWorld=function(f){if(!this.visible){sk=true;return;}u.call(this,f||sk);sk=false;};}
 scene.add(dayGroup);
 const dayLowerSphereMat=new THREE.MeshStandardMaterial({color:'#ffffff',map:getPearlSphereDayTexture('lower'),roughness:.42,metalness:.26,envMapIntensity:.22,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4});
 const dayUpperSphereMat=new THREE.MeshStandardMaterial({color:'#ffffff',map:getPearlSphereDayTexture('upper'),roughness:.42,metalness:.26,envMapIntensity:.22,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4});
 const dayNeckMat=new THREE.MeshStandardMaterial({color:'#d0d6de',map:getPearlShaftDayTexture(),roughness:.52,metalness:.24,envMapIntensity:.18,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4});
 const dayConcreteMat=new THREE.MeshStandardMaterial({color:'#ccc6be',roughness:.72,metalness:.08,envMapIntensity:.14});
 const dayMetalMat=new THREE.MeshStandardMaterial({color:'#cfd6de',roughness:.44,metalness:.30,envMapIntensity:.20});
 const dayBayGlassMat=new THREE.MeshStandardMaterial({color:'#263444',roughness:.36,metalness:.35,envMapIntensity:.22});
 const dayRoseTrimMat=new THREE.MeshStandardMaterial({color:'#bd3f72',roughness:.46,metalness:.20,envMapIntensity:.16});
 const dayRawLower=[],dayRawUpper=[],dayRawNeck=[],dayRawConcrete=[],dayRawMetal=[],dayRawBay=[],dayRawRose=[];
 const addDay=(geometry,x,y,z,mat,bucket)=>{
  const m=new THREE.Mesh(geometry,mat);
  m.position.set(x+36.5,y+WORLD_SHIFT+.5,z+.5);
  m.userData.range=420;m.updateMatrix();m.matrixAutoUpdate=false;
  dayGroup.add(m);bucket.push(m);return m;
 };
 // 1. True real-photo Oriental Pearl spheres (5.00 / 4.45 / 1.78) with dedicated silver-pearl + rose diamond-lattice textures
 addDay(new THREE.SphereGeometry(5.00,32,20),90,26.2,42,dayLowerSphereMat,dayRawLower);
 addDay(new THREE.SphereGeometry(4.45,32,20),90,53.9,42,dayUpperSphereMat,dayRawUpper);
 addDay(new THREE.SphereGeometry(1.78,20,14),90,67.2,42,dayUpperSphereMat,dayRawUpper);
 // 2. Hollow 3-column sculpted main shaft between lower & upper spheres + 5 recessed dark bays & rose-trimmed horizontal bridges
 for(const a of [0,2.094,4.189]){
  addDay(new THREE.CylinderGeometry(.68,.72,24.4,14),90+Math.cos(a)*1.52,40.2,42+Math.sin(a)*1.52,dayConcreteMat,dayRawConcrete);
 }
 for(let i=0;i<5;i++){
  const by=32.4+i*3.75;
  addDay(new THREE.CylinderGeometry(1.12,1.12,2.15,12),90,by,42,dayBayGlassMat,dayRawBay);
  addDay(new THREE.CylinderGeometry(1.42,1.42,.42,14),90,by+1.15,42,dayConcreteMat,dayRawConcrete);
  addDay(new THREE.CylinderGeometry(1.46,1.46,.24,14),90,by+.86,42,dayRoseTrimMat,dayRawRose);
 }
 // 3. Slender fluted metallic upper neck between upper sphere & space capsule (ZERO fat beige voxel block!)
 addDay(new THREE.CylinderGeometry(.94,1.04,9.8,14),90,61.6,42,dayNeckMat,dayRawNeck);
 addDay(new THREE.CylinderGeometry(1.36,1.48,.65,14),90,58.2,42,dayMetalMat,dayRawMetal);
 addDay(new THREE.CylinderGeometry(1.14,1.22,.50,14),90,65.4,42,dayMetalMat,dayRawMetal);
 // 4. Stepped 3-tier metallic broadcast antenna mast & spire tip
 addDay(new THREE.CylinderGeometry(.56,.66,7.8,12),90,72.4,42,dayNeckMat,dayRawNeck);
 addDay(new THREE.CylinderGeometry(.82,.82,.42,12),90,76.3,42,dayMetalMat,dayRawMetal);
 addDay(new THREE.CylinderGeometry(.34,.44,8.4,10),90,80.6,42,dayMetalMat,dayRawMetal);
 addDay(new THREE.CylinderGeometry(.54,.54,.36,10),90,84.8,42,dayMetalMat,dayRawMetal);
 addDay(new THREE.CylinderGeometry(.12,.24,13.6,8),90,91.6,42,dayMetalMat,dayRawMetal);
 // 5. Hollow, airy 3 diagonal tripod struts + 3 slender inner base columns (ZERO solid stone block clutter between legs!)
 for(const a of [0,2.094,4.189]){
  addDay(new THREE.CylinderGeometry(.62,.70,13.5,12),90+Math.cos(a)*1.65,17.0,42+Math.sin(a)*1.65,dayConcreteMat,dayRawConcrete);
  const top=new THREE.Vector3(90+Math.cos(a)*2.25+36.5,23.2+WORLD_SHIFT+.5,42+Math.sin(a)*2.25+.5);
  const bot=new THREE.Vector3(90+Math.cos(a)*8.25+36.5,10.5+WORLD_SHIFT+.5,42+Math.sin(a)*8.25+.5);
  const v=top.clone().sub(bot),leg=new THREE.Mesh(new THREE.CylinderGeometry(.72,.90,v.length(),12),dayConcreteMat);
  leg.position.copy(bot.add(top).multiplyScalar(.5));
  leg.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),v.normalize());
  leg.userData.range=420;leg.updateMatrix();leg.matrixAutoUpdate=false;
  dayGroup.add(leg);dayRawConcrete.push(leg);
 }
 for(const [list,name] of [
  [dayRawLower,'pearl-day-lower-sphere'],
  [dayRawUpper,'pearl-day-upper-spheres'],
  [dayRawNeck,'pearl-day-neck'],
  [dayRawConcrete,'pearl-day-columns'],
  [dayRawMetal,'pearl-day-metal'],
  [dayRawBay,'pearl-day-bays'],
  [dayRawRose,'pearl-day-rose-trim']
 ]){
  for(const m of batchMeshes(dayGroup,list,name,null,false,0)){m.userData.range=420;m.castShadow=true;m.receiveShadow=true;m.matrixAutoUpdate=false;}
 }

 function start(){remaining=SHOW_DURATION;elapsed=0;drones.start();fireworks.start();return true;}
 function tick(dt,night=false,time=null){
  clock+=dt;const active=remaining>0;if(active)elapsed=Math.min(SHOW_DURATION,elapsed+dt);drones.tick(dt,active);fireworks.tick(dt);
  const vis=night||active;
  if(vis!==lastVis){lastVis=vis;ledGroup.visible=vis;dayGroup.visible=!vis;for(let i=0;i<leds.length;i++)leds[i].visible=vis;}
  if(vis){
   const pal=sampleLujiazuiPalette(time??clock,{festival:active,showTime:elapsed});
   sphereMat.color.copy(pal.pearl);
   accentMat.color.copy(pal.pearl);
   spireMat.color.copy(pal.pearlSpire);
  }
  if(active)remaining=Math.max(0,remaining-dt);
 }
 return {start,tick,drones,leds,fireworks,get elapsed(){return elapsed},get active(){return remaining>0},get lightCount(){return leds.length}};
}
