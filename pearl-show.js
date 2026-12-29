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
 function start(){remaining=SHOW_DURATION;elapsed=0;drones.start();fireworks.start();return true;}
 function tick(dt,night=false,time=null){
  clock+=dt;const active=remaining>0;if(active)elapsed=Math.min(SHOW_DURATION,elapsed+dt);drones.tick(dt,active);fireworks.tick(dt);
  const vis=night||active;
  if(vis!==lastVis){lastVis=vis;ledGroup.visible=vis;for(let i=0;i<leds.length;i++)leds[i].visible=vis;}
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
