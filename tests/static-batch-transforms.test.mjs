import assert from 'node:assert/strict';
import * as T from '../game/three.module.js';
import {batchMeshes} from '../game/mesh-batch.js';
import {createSceneInstances} from '../game/scene-instancing.js';
import {createStaticWallCull,createVoxelWallOcclusion} from '../game/voxel-wall-occlusion.js';

const root=new T.Scene(),parent=new T.Group(),geometry=new T.BoxGeometry(),material=new T.MeshBasicMaterial();root.add(parent);
const sources=[];for(let i=0;i<3;i++){const o=new T.Mesh(geometry,material);o.position.set(i,2*i,3*i);o.rotation.set(.1*i,.2*i,.3*i);parent.add(o);sources.push(o);}
const [batch]=batchMeshes(parent,sources);assert.equal(batch.matrixAutoUpdate,false);assert.equal(batch.matrixWorldAutoUpdate,true);assert.deepEqual(batch.matrix.elements,new T.Matrix4().elements);
let composes=0;const update=batch.updateMatrix;batch.updateMatrix=function(){composes++;return update.call(this);};
const expected=new T.Matrix4(),point=new T.Vector3();
for(let i=0;i<60;i++){
 parent.position.set(i*.2,-i*.1,i*.3);parent.rotation.set(i*.03,i*.05,-i*.01);parent.scale.set(1+i*.01,.8,1.4);
 root.updateMatrixWorld(true);expected.multiplyMatrices(parent.matrixWorld,batch.matrix);assert.deepEqual(batch.matrixWorld.elements,expected.elements);
 parent.position.x+=.25;batch.getWorldPosition(point);assert.equal(point.x,parent.getWorldPosition(new T.Vector3()).x,'Explicit coordinate queries follow a changed parent immediately');
 batch.visible=i%2===0;batch.material.color.set(i%2?'#ffffff':'#ffeebb');
}
assert.equal(composes,0,'Owned identity batches do not recompose on every world update');
const single=new T.Mesh(geometry,material);parent.add(single);assert.equal(batchMeshes(parent,[single])[0],single);assert.equal(single.matrixAutoUpdate,true,'Unmerged source meshes keep their existing automatic-transform interface');

const scene=new T.Scene();for(let i=0;i<4;i++){const o=new T.Mesh(geometry,material);o.position.set(i-2,0,0);scene.add(o);}
const instances=createSceneInstances(scene),carrier=instances.batches[0].mesh;assert.equal(carrier.matrixAutoUpdate,false);assert.equal(carrier.matrixWorldAutoUpdate,true);
scene.position.set(3,2,1);scene.rotation.y=.4;scene.updateMatrixWorld(true);assert.deepEqual(carrier.matrixWorld.elements,scene.matrixWorld.elements,'Instance carriers retain moving-scene world transforms');instances.dispose();
console.log('PASS: owned batch identity locals, zero repeated composition, moving/nonuniform parent world matrices, explicit queries, day/night controls, original single-source behavior and transformed instance carriers.');
const district=new T.Group(),brick=new T.MeshLambertMaterial({color:'#b57d59'}),wood=new T.MeshLambertMaterial({color:'#553322'});
const a=new T.Mesh(geometry,brick),b=new T.Mesh(geometry,wood),far=new T.Mesh(geometry,wood);
a.position.set(1,0,1);b.position.set(2,0,1);far.position.set(50,0,1);district.add(a,b,far);
const merged=batchMeshes(district,[a,b,far],'colored-tiles',new Set([brick,wood]));
assert.equal(merged.length,2,'Only objects in the same area batch together');
assert.equal(merged[1],far,'A separated source retains its culling bounds');
assert(merged[0].material.vertexColors&&merged[0].userData.rgbColors);
const tint=merged[0].geometry.attributes.color,count=geometry.attributes.position.count;
for(const [i,original] of [brick,wood].entries()){
 for(const [channel,get] of [['r','getX'],['g','getY'],['b','getZ']]){
  assert.equal(tint[get](i*count),Math.fround(original.color[channel]));
 }
}
assert.equal(merged[0].geometry.index.count,geometry.index.count*2);

const packedParent=new T.Group(),legacyParent=new T.Group(),repeated=[],original=[];
for(let i=0;i<16;i++){
 const source=new T.Mesh(geometry,i%2?brick:wood);
 source.position.set(2+i*.3,28,5);
 source.rotation.y=i*.07;
 source.scale.set(.5+i*.02,1.2,.9);
 packedParent.add(source);repeated.push(source);
 const legacy=source.clone();legacyParent.add(legacy);original.push(legacy);
}
// Mirrors stay in the baked path. Separate small groups must still preserve
// every decoded attribute after interleaving.
for(let i=0;i<2;i++){
 const mirror=new T.Mesh(geometry,brick);mirror.position.set(i,27,8);mirror.scale.x=-1;
 packedParent.add(mirror);repeated.push(mirror);
}
packedParent.updateWorldMatrix(true,true);
const transforms=repeated.slice(0,16).map(source=>source.matrix.clone());
const palette=new Set([brick,wood]);
const legacyBatch=batchMeshes(legacyParent,original,'legacy',palette)[0];
const [packedInstances,baked]=batchMeshes(packedParent,repeated,'packed',palette,true);
assert.equal(packedInstances.geometry,geometry);
assert.equal(packedInstances.count,16);
assert(packedInstances.frustumCulled&&packedInstances.boundingSphere);
assert.equal(packedInstances.matrixAutoUpdate,false);
const instanceMatrix=new T.Matrix4(),instanceColor=new T.Color();
for(let i=0;i<packedInstances.count;i++){
 packedInstances.getMatrixAt(i,instanceMatrix);packedInstances.getColorAt(i,instanceColor);
 assert.deepEqual(instanceMatrix.elements,transforms[i].elements.map(Math.fround));
 assert.deepEqual(instanceColor.toArray(),(i%2?brick:wood).color.toArray().map(Math.fround));
}
assert.equal(packedInstances.count*packedInstances.geometry.index.count,legacyBatch.geometry.index.count);
assert.equal(baked.geometry.index.count,2*geometry.index.count);
assert.equal(baked.geometry.attributes.uv,undefined);
assert.equal(baked.geometry.attributes.position.data,baked.geometry.attributes.color.data);
assert.equal(baked.geometry.attributes.position.data,baked.geometry.attributes.normal.data);
const mirroredLegacy=new T.Group();
for(const mesh of repeated.slice(16))mirroredLegacy.add(mesh.clone());
const mirrorReference=batchMeshes(mirroredLegacy,[...mirroredLegacy.children],'legacy-mirrors',palette)[0].geometry;
for(const key of ['position','normal','color']){
 const actual=baked.geometry.attributes[key],expectedAttribute=mirrorReference.attributes[key];
 for(let i=0;i<actual.count;i++)assert.deepEqual(
  [actual.getX(i),actual.getY(i),actual.getZ(i)],
  [expectedAttribute.getX(i),expectedAttribute.getY(i),expectedAttribute.getZ(i)]
 );
}
assert.deepEqual(baked.geometry.index.array,mirrorReference.index.array);

const eye=new T.Vector3(.5,27.5,.5);
const occludedBox=new T.Box3(new T.Vector3(-3,26,25),new T.Vector3(3,29,30));
let gap=false,loaded=true;
const wallFace=(x,y,z)=>loaded&&z===4&&x>=-1&&x<=1&&y===27&&!(gap&&x===0);
const wall=createVoxelWallOcclusion(wallFace);
wall.begin(eye);
assert(wall.occludes(occludedBox));
gap=true;wall.begin(eye);
assert(!wall.occludes(occludedBox),'A freshly removed voxel restores the view on the same frame');
gap=false;loaded=false;wall.begin(eye);
assert(!wall.occludes(occludedBox),'Unloaded terrain provides no occlusion');

loaded=true;
const view=new T.PerspectiveCamera(70,1.6,.06,100),wallTarget=new T.Mesh(geometry,brick.clone()),nearTarget=wallTarget.clone();
view.position.copy(eye);view.lookAt(0,27,40);view.updateMatrixWorld();
wallTarget.position.set(0,27,40);wallTarget.updateMatrixWorld();
nearTarget.position.set(0,27,6);nearTarget.updateMatrixWorld();
const culler=createStaticWallCull([nearTarget,wallTarget],wallFace);
culler.prepare(view);assert.equal(wallTarget.visible,false);
assert(nearTarget.visible,'Nearby props in the same district do not prevent culling farther geometry');
culler.restore();assert.equal(wallTarget.visible,true,'Render-only visibility does not overwrite game state');
wallTarget.material.depthTest=false;culler.prepare(view);assert(wallTarget.visible);
wallTarget.material.depthTest=true;
wallTarget.position.x=25;wallTarget.updateMatrixWorld();
culler.prepare(view);assert(wallTarget.visible,'A transformed box is tested in its new position');
wallTarget.position.x=0;wallTarget.updateMatrixWorld();
view.position.y+=10;view.lookAt(0,27,26);view.updateMatrixWorld();
culler.prepare(view);assert(wallTarget.visible,'A view over the wall cannot be culled');

const furtherWall=createVoxelWallOcclusion((x,y,z,neighborX,neighborZ)=>
 z===28&&neighborZ===27&&neighborX===x&&y>=25&&y<=29&&x>=-3&&x<=3,{width:64,depth:42});
furtherWall.begin(eye);
assert(furtherWall.occludes(new T.Box3(new T.Vector3(-3,26,65),new T.Vector3(3,29,70))),
 'A complete street face still blocks the rays beyond the original short search');

let eastGap=false;
const eastWall=createVoxelWallOcclusion((x,y,z,neighborX,neighborZ)=>
 x===4&&neighborX===3&&neighborZ===z&&y===27&&z>=-1&&z<=1&&!(eastGap&&z===0),{axis:'x'});
const eastBox=new T.Box3(new T.Vector3(40,26,-3),new T.Vector3(45,29,3));
eastWall.begin(eye);
assert(eastWall.occludes(eastBox),'East-facing rays check the occupied cell and the open face to its west');
eastGap=true;eastWall.begin(eye);
assert(!eastWall.occludes(eastBox),'An opening in the west-facing wall restores the target');

let westOpening=false;
const westWall=createVoxelWallOcclusion((x,y,z,nextX,nextZ)=>
 !westOpening&&x===-1&&nextX===0&&nextZ===z&&y===27&&z===0,{axis:'x',direction:-1});
const westBox=new T.Box3(new T.Vector3(-45,26,-2),new T.Vector3(-40,29,2));
westWall.begin(eye,.1);
assert(westWall.occludes(westBox),'A close west wall uses the positive face of the correct reflected cell');
westOpening=true;westWall.begin(eye,.1);
assert(!westWall.occludes(westBox),'A reflected opening preserves the target');

const westTarget=new T.Mesh(geometry,brick);
westTarget.position.set(-40,27,0);westTarget.updateMatrixWorld();
view.position.copy(eye);view.lookAt(-40,27,0);view.updateMatrixWorld();
view.userData.probeYuyuanExpandedCull=true;
const westCull=createStaticWallCull([westTarget],(x,y,z,nextX,nextZ)=>
 !westOpening&&x===-5&&nextX===-4&&nextZ===z&&y>=26&&y<=28&&z>=-1&&z<=1);
westOpening=false;westCull.prepare(view);assert(!westTarget.visible);
westOpening=true;westCull.prepare(view);assert(westTarget.visible);
westOpening=false;westTarget.geometry=geometry.clone();
westCull.prepare(view);assert(westTarget.visible,'A replaced geometry keeps its normal drawing path');

const offscreen=new T.Mesh(new T.BoxGeometry(100,1,1),brick);
offscreen.position.set(0,27,-12);offscreen.updateMatrixWorld();
view.lookAt(0,27,40);view.updateMatrixWorld();
const tightCull=createStaticWallCull([offscreen],()=>false);
tightCull.prepare(view);assert(!offscreen.visible,'A long box wholly outside the view needs no drawing');
tightCull.restore();offscreen.frustumCulled=false;
tightCull.prepare(view);assert(offscreen.visible,'An explicit frustum override retains the original draw');
delete view.userData.probeYuyuanExpandedCull;

const branch=new T.Group(),leaves=new T.Mesh(geometry,brick);
branch.position.set(0,27,40);leaves.position.y=-.4;branch.add(leaves);
const branchCull=createStaticWallCull([branch],wallFace);
view.position.copy(eye);view.lookAt(0,27,40);view.updateMatrixWorld();
branch.rotation.z=.05;branch.updateMatrixWorld(true);
branchCull.prepare(view);
assert(!branch.visible&&leaves.visible,'A rigid branch is culled as a subtree without changing its leaves');
branchCull.restore();
assert(branch.visible);
branch.position.x=24;branch.updateMatrixWorld(true);
branchCull.prepare(view);
assert(branch.visible,'Moving the entire branch into a gap invalidates the cached world bounds');
