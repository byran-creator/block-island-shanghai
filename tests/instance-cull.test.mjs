import assert from 'node:assert/strict';
import * as T from '../game/three.module.js';
import {createSceneInstances} from '../game/scene-instancing.js';

const scene=new T.Scene(),camera=new T.PerspectiveCamera(60,1,.1,100),geometry=new T.BoxGeometry(),material=new T.MeshBasicMaterial(),sources=[];
camera.position.z=10;camera.updateMatrixWorld();
for(let i=0;i<1000;i++){const o=new T.Mesh(geometry,material);o.position.set(i<10?(i%5-2)*.5:200+i,Math.floor(i%10/5)*.5,0);scene.add(o);sources.push(o);}
const instances=createSceneInstances(scene);let checks=0;
for(const o of sources)o.matrixWorld.determinant=function(){checks++;return T.Matrix4.prototype.determinant.call(this);};
function update(){checks=0;scene.updateMatrixWorld(true);instances.update(camera);}
update();assert.equal(instances.batches[0].mesh.count,10);assert.equal(checks,10,'Culled sources must not perform determinant checks');

const mirrored=sources[10],sheared=sources[11],holder=new T.Group();scene.add(holder);holder.add(sheared);holder.scale.y=2;holder.position.x=250;sheared.position.set(0,0,0);sheared.rotation.z=.5;mirrored.scale.x=-1;
update();assert.equal(checks,10);
mirrored.position.x=0;holder.position.x=0;update();assert.equal(checks,12);assert.equal(instances.batches[0].mesh.count,10);assert(mirrored.layers.isEnabled(0)&&sheared.layers.isEnabled(0),'Unsupported transforms fall back in the same frame they become visible');
mirrored.position.x=500;mirrored.frustumCulled=false;holder.position.x=250;update();assert.equal(checks,11);assert(mirrored.layers.isEnabled(0),'Explicit culling opt-out still validates unsupported transforms');
const replaced=sources[12];replaced.material=new T.MeshBasicMaterial();update();assert(replaced.layers.isEnabled(0),'Offscreen replacements retain their original draw path');
replaced.material=material;replaced.geometry=new T.SphereGeometry();update();assert(replaced.layers.isEnabled(0));
holder.scale.y=1;sheared.rotation.z=0;holder.position.x=0;mirrored.frustumCulled=true;mirrored.position.x=0;mirrored.scale.x=1;update();assert.equal(instances.batches[0].mesh.count,12,'Supported objects rejoin immediately on return');
instances.dispose();assert(sources.every(o=>o.layers.isEnabled(0)));
// A fully offscreen batch has no visible member to invalidate an aggregate
// bound. Parent motion, manual matrices and runtime culling opt-outs must still
// recover immediately; a creation-time batch AABB is insufficient.
for(const frozen of [false,true]){
 const s=new T.Scene(),holder=new T.Group(),parts=[];s.add(holder);holder.position.x=500;
 for(let i=0;i<3;i++){const p=new T.Mesh(geometry,material);p.position.x=i*.2;if(frozen){p.updateMatrix();p.matrixAutoUpdate=false;}holder.add(p);parts.push(p);}
 if(frozen){holder.updateMatrix();holder.matrixAutoUpdate=false;}
 const shared=createSceneInstances(s),refresh=()=>{s.updateMatrixWorld(true);shared.update(camera);};refresh();assert.equal(shared.batches[0].mesh.count,0);
 holder.position.x=0;holder.updateMatrix();refresh();assert.equal(shared.batches[0].mesh.count,3,'Parent motion returns an entirely culled batch');
 holder.visible=false;refresh();assert.equal(shared.batches[0].mesh.count,0);holder.visible=true;refresh();assert.equal(shared.batches[0].mesh.count,3);
 holder.position.x=500;holder.updateMatrix();parts[0].frustumCulled=false;refresh();assert.equal(shared.batches[0].mesh.count,1,'Runtime opt-out restores an originally culled batch');
 holder.removeFromParent();refresh();assert(parts.every(p=>p.layers.isEnabled(0)),'Detached sources recover their original draw paths');s.add(holder);refresh();assert.equal(shared.batches[0].mesh.count,1);
 shared.dispose();
}
{
 const scene=new T.Scene(),parts=[];
 for(let i=0;i<3;i++){
  const part=new T.Mesh(geometry,material);
  part.position.x=500+i*.2;
  part.updateMatrix();
  part.matrixAutoUpdate=false;
  scene.add(part);
  parts.push(part);
 }
 const shared=createSceneInstances(scene,{mergeSolidColors:true});
 const {mesh}=shared.batches[0];
 const refresh=()=>{scene.updateMatrixWorld(true);shared.update(camera);};
 refresh();
 assert.equal(mesh.count,3,'The static instance data is cached even when the cell is offscreen');
 assert.equal(mesh.visible,false);
 parts[0].frustumCulled=false;
 refresh();
 assert(mesh.visible||parts[0].layers.isEnabled(0),'A cached static cell honors a runtime culling opt-out immediately');
 parts[0].frustumCulled=true;
 refresh();
 assert.equal(mesh.visible,false,'Re-enabling culling hides the offscreen cell again');
 shared.dispose();
}
for(const groupedByAncestor of [false,true]){
 const scene=new T.Scene(),hidden=new T.Group(),visible=new T.Group(),parts=[];
 scene.add(hidden,visible);
 const parent=groupedByAncestor?new T.Group():hidden;
 if(groupedByAncestor){
  hidden.userData.skipHiddenMatrices=true;
  hidden.add(parent);
 }
 for(let i=0;i<6;i++){
  const part=new T.Mesh(geometry,new T.MeshBasicMaterial({color:0xff8800+i}));
  part.position.x=i*.5;
  parent.add(part);
  parts.push(part);
 }
 const shared=createSceneInstances(scene,{mergeSolidColors:true});
 const [batch]=shared.batches;
 const refresh=()=>{scene.updateMatrixWorld(true);shared.update(camera);};
 assert(batch.useColor&&!batch.isStatic,'The fixture exercises the dynamic palette path');
 assert.equal(batch.ownerRuns[0].owner,hidden);
 refresh();
 assert.equal(batch.mesh.count,parts.length);
 hidden.visible=false;
 refresh();
 assert.equal(batch.mesh.count,0);

 const [unchanged,detached,reparented,transparent,replaced,reshaped]=parts;
 detached.removeFromParent();
 visible.add(reparented);
 transparent.material.transparent=true;
 replaced.material=new T.MeshBasicMaterial();
 reshaped.geometry=new T.SphereGeometry();
 refresh();
 assert(detached.layers.isEnabled(0),'Detaching from a hidden owner restores the original layer');
 assert.equal(batch.mesh.count,1,'Reparenting to a visible owner draws the instance in the same update');
 assert(!reparented.layers.isEnabled(0),'The reparented instance is drawn only once');
 assert(transparent.layers.isEnabled(0),'A non-first transparent palette member falls back');
 assert(replaced.layers.isEnabled(0),'A material replacement falls back while the owner is hidden');
 assert(reshaped.layers.isEnabled(0),'A geometry replacement falls back while the owner is hidden');
 assert(!unchanged.layers.isEnabled(0),'Unchanged hidden entries stay in the batch');
 hidden.visible=true;
 refresh();
 assert.equal(batch.mesh.count,2,'Showing the owner draws valid members and leaves replacements on the original path');
 shared.dispose();
}
{
 const scene=new T.Scene(),sealed=new T.Group(),parts=[];
 sealed.userData.sealedHiddenInstances=true;
 scene.add(sealed);
 for(let i=0;i<5;i++){
  const part=new T.Mesh(geometry,new T.MeshBasicMaterial({color:0x336600+i}));
  part.position.x=i*.4;
  sealed.add(part);
  parts.push(part);
 }
 const shared=createSceneInstances(scene,{mergeSolidColors:true});
 const [batch]=shared.batches;
 let parentReads=0;
 for(const part of parts){
  let cur=part.parent;
  Object.defineProperty(part,'parent',{get(){parentReads++;return cur;},set(v){cur=v;},configurable:true});
 }
 const refresh=()=>{scene.updateMatrixWorld(true);parentReads=0;shared.update(camera);};
 refresh();
 assert.equal(batch.mesh.count,5);
 sealed.visible=false;
 refresh();
 assert.equal(batch.mesh.count,0);
 assert.equal(batch.ownerRuns[0].hiddenSynced,true);
 refresh();
 assert.equal(parentReads,0,'Already synced sealed hidden runs skip per-entry traversal in O(1)');
 sealed.visible=true;
 refresh();
 assert.equal(batch.mesh.count,5,'Showing a sealed owner immediately restores all valid instances');
 assert.equal(batch.ownerRuns[0].hiddenSynced,false);
 shared.dispose();
}
console.log(JSON.stringify({passed:true,sourceCount:1000,visibleTransformChecks:10,hiddenMirrorAndShearReturn:true,cullingOptOut:true,staticCullingOptOut:true,offscreenReplacement:true,dynamicHiddenOwnerChanges:true,sealedHiddenFastSkip:true}));
