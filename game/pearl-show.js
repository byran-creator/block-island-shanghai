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
 addPart(new THREE.SphereGeometry(5.52,24,16),90,26,42,sphereMat,rawSpheres);
 addPart(new THREE.SphereGeometry(4.98,24,16),90,54,42,sphereMat,rawSpheres);
 addPart(new THREE.SphereGeometry(2.48,16,12),90,67,42,sphereMat,rawSpheres);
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

 // Daytime Photorealistic Oriental Pearl Tower (实景还原: 无白色外框、光滑玫瑰粉球体完全包裹体素、5层暗窗混凝土柱身!)
 const dayGroup=new THREE.Group();dayGroup.name='pearl-day-architecture';dayGroup.userData.sealedHiddenInstances=true;dayGroup.matrixAutoUpdate=false;
 {const u=dayGroup.updateMatrixWorld;let sk=false;dayGroup.updateMatrixWorld=function(f){if(!this.visible){sk=true;return;}u.call(this,f||sk);sk=false;};}
 scene.add(dayGroup);
 const daySphereMat=new THREE.MeshStandardMaterial({color:'#98828c',map:getPearlSphereDayTexture(),roughness:.48,metalness:.34,envMapIntensity:.16,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4});
 const dayDeckMat=new THREE.MeshStandardMaterial({color:'#2e4052',roughness:.36,metalness:.42,envMapIntensity:.22,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4});
 const dayShaftMat=new THREE.MeshStandardMaterial({color:'#9a9690',map:getPearlShaftDayTexture(),roughness:.68,metalness:.10,envMapIntensity:.12,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4});
 const dayConcreteMat=new THREE.MeshStandardMaterial({color:'#94908a',roughness:.70,metalness:.10,envMapIntensity:.12,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2});
 const dayRawSpheres=[],dayRawDeck=[],dayRawShaft=[],dayRawConcrete=[];
 const addDay=(geometry,x,y,z,mat,bucket)=>{
  const m=new THREE.Mesh(geometry,mat);
  m.position.set(x+36.5,y+WORLD_SHIFT+.5,z+.5);
  m.userData.range=420;m.updateMatrix();m.matrixAutoUpdate=false;
  dayGroup.add(m);bucket.push(m);return m;
 };
 // Sleek, tightened real-photo Oriental Pearl spheres (5.38 / 4.62 / 2.28) + slim dark-glass equatorial sightseeing bands cleanly enclosing the 1-voxel deck ledge (ZERO bulging spheres, ZERO poking voxel teeth!)
 addDay(new THREE.SphereGeometry(5.38,28,18),90,26.1,42,daySphereMat,dayRawSpheres);
 addDay(new THREE.SphereGeometry(4.62,28,18),90,53.9,42,daySphereMat,dayRawSpheres);
 addDay(new THREE.SphereGeometry(2.28,18,12),90,67,42,daySphereMat,dayRawSpheres);
 addDay(new THREE.CylinderGeometry(6.14,6.14,1.16,28),90,27,42,dayDeckMat,dayRawDeck);
 addDay(new THREE.CylinderGeometry(5.16,5.16,1.12,28),90,53,42,dayDeckMat,dayRawDeck);
 // Clean unified concrete shaft with 5 dark recessed window bays between lower & upper spheres (NO white outer cage!)
 addDay(new THREE.CylinderGeometry(2.48,2.56,21.5,18),90,40.5,42,dayShaftMat,dayRawShaft);
 // Smooth upper concrete neck + slender mast & tall antenna spire
 addDay(new THREE.CylinderGeometry(1.66,1.76,9.4,14),90,61.0,42,dayConcreteMat,dayRawConcrete);
 addDay(new THREE.CylinderGeometry(.90,1.10,8.4,12),90,73.0,42,dayConcreteMat,dayRawConcrete);
 addDay(new THREE.CylinderGeometry(.16,.30,14.8,8),90,86.4,42,dayConcreteMat,dayRawConcrete);
 for(const a of [0,2.094,4.189]){
  const top=new THREE.Vector3(90+Math.cos(a)*2.2+36.5,23.5+WORLD_SHIFT+.5,42+Math.sin(a)*2.2+.5);
  const bot=new THREE.Vector3(90+Math.cos(a)*8.2+36.5,10.8+WORLD_SHIFT+.5,42+Math.sin(a)*8.2+.5);
  const v=top.clone().sub(bot),leg=new THREE.Mesh(new THREE.CylinderGeometry(.84,1.02,v.length(),10),dayConcreteMat);
  leg.position.copy(bot.add(top).multiplyScalar(.5));
  leg.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),v.normalize());
  leg.userData.range=420;leg.updateMatrix();leg.matrixAutoUpdate=false;
  dayGroup.add(leg);dayRawConcrete.push(leg);
 }
 for(const m of batchMeshes(dayGroup,dayRawSpheres,'pearl-day-spheres',null,false,0)){m.userData.range=420;m.castShadow=true;m.receiveShadow=true;m.matrixAutoUpdate=false;}
 for(const m of batchMeshes(dayGroup,dayRawDeck,'pearl-day-deck',null,false,0)){m.userData.range=420;m.castShadow=true;m.receiveShadow=true;m.matrixAutoUpdate=false;}
 for(const m of batchMeshes(dayGroup,dayRawShaft,'pearl-day-shaft',null,false,0)){m.userData.range=420;m.castShadow=true;m.receiveShadow=true;m.matrixAutoUpdate=false;}
 for(const m of batchMeshes(dayGroup,dayRawConcrete,'pearl-day-concrete',null,false,0)){m.userData.range=420;m.castShadow=true;m.receiveShadow=true;m.matrixAutoUpdate=false;}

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
