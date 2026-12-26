import * as THREE from './three.module.js';
import {createDroneShow} from './drone-show.js';
import {WORLD_SHIFT,LANDMARKS} from './world.js';
import {createHarbourFireworks} from './harbour-fireworks.js';
import {SHOW_DURATION,showCue} from './show-cues.js';
export function createPearlShow(scene){
 const drones=createDroneShow(scene),leds=[],fireworks=createHarbourFireworks(scene);let remaining=0,clock=0,elapsed=0,lastVis=null,lastHue=-1,lastLight=-1;
 const ledGroup=new THREE.Group();ledGroup.name='pearl-show-leds';ledGroup.userData.sealedHiddenInstances=true;ledGroup.matrixAutoUpdate=false;
 {const u=ledGroup.updateMatrixWorld;let sk=false;ledGroup.updateMatrixWorld=function(f){if(!this.visible){sk=true;return;}u.call(this,f||sk);sk=false;};}
 scene.add(ledGroup);
 const ledMat=new THREE.MeshBasicMaterial({color:'#ff69bc'});
 function light(geometry,x,y,z){const mesh=new THREE.Mesh(geometry,ledMat);mesh.position.set(x+36,y+WORLD_SHIFT,z);mesh.userData.range=150;mesh.updateMatrix();mesh.matrixAutoUpdate=false;ledGroup.add(mesh);leds.push(mesh);return mesh;}
 for(const [y,r] of [[22,3.2],[24,4.8],[26,5.2],[28,4.8],[30,3.2],[50,2.3],[52,4.2],[54,4.7],[56,4.2],[58,2.3],[67,2.3]]){
  const ring=light(new THREE.TorusGeometry(r,.17,4,48),90,y,42);ring.rotation.x=Math.PI/2;ring.updateMatrix();
 }
 const bar=new THREE.BoxGeometry(.32,1.25,.32);
 for(let y=34;y<50;y+=1.5)for(let a=0;a<8;a++){const angle=a*Math.PI/4;light(bar,90+Math.cos(angle)*1.65,y,42+Math.sin(angle)*1.65);}
 for(let y=70;y<=82;y+=1.4)light(bar,90,y,42);
 function start(){remaining=SHOW_DURATION;elapsed=0;drones.start();fireworks.start();return true;}
 function tick(dt,night=false){
  clock+=dt;const active=remaining>0;if(active)elapsed=Math.min(SHOW_DURATION,elapsed+dt);drones.tick(dt,active);fireworks.tick(dt);
  const vis=night||active;
  if(vis!==lastVis){lastVis=vis;ledGroup.visible=vis;for(let i=0;i<leds.length;i++)leds[i].visible=vis;}
  if(vis){
   const cue=active?showCue(elapsed):null,hue=active?cue.hue:.92,lightness=active?.62*cue.brightness:.62;
   if(hue!==lastHue||lightness!==lastLight){lastHue=hue;lastLight=lightness;ledMat.color.setHSL(hue,.88,lightness);}
  }
  if(active)remaining=Math.max(0,remaining-dt);
 }
 return {start,tick,drones,leds,fireworks,get elapsed(){return elapsed},get active(){return remaining>0},get lightCount(){return leds.length}};
}
