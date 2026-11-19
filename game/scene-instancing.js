import * as THREE from './three.module.js';

// Three's instance normal transform supports rotation and scale, but not shear.
export function supportedTransform(m){
 const e=m.elements,a=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],b=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],c=e[8]*e[8]+e[9]*e[9]+e[10]*e[10],ab=e[0]*e[4]+e[1]*e[5]+e[2]*e[6],ac=e[0]*e[8]+e[1]*e[9]+e[2]*e[10],bc=e[4]*e[8]+e[5]*e[9]+e[6]*e[10];
 return m.determinant()>=0&&ab*ab<=1e-12*a*b&&ac*ac<=1e-12*a*c&&bc*bc<=1e-12*b*c;
}

let globalFrame=0;

// Share draw submissions for identical opaque parts. Source scene objects remain
// intact for walking, doors, dialogue, seats, collision and save logic.
export function createSceneInstances(scene){
 const candidates=new Map(),batches=[],frustum=new THREE.Frustum(),projection=new THREE.Matrix4(),inverse=new THREE.Matrix4(),matrix=new THREE.Matrix4();
 let frame=0;
 function hierarchy(o){
  if(!o)return 0;
  if(o===scene)return scene.visible?3:1;
  if(o._siFrame===frame)return o._siFlags;
  const parent=hierarchy(o.parent),flags=(parent&1)|((parent&2)&&o.visible?2:0);
  o._siFrame=frame;o._siFlags=flags;
  return flags;
 }
 scene.updateMatrixWorld(true);
 scene.traverse(o=>{
  if(!o.isMesh||o.isInstancedMesh||o.isSkinnedMesh||o.morphTargetInfluences||o.castShadow||Array.isArray(o.material)||!o.geometry?.attributes.position||o.geometry.isInstancedBufferGeometry||o.material.isShaderMaterial||o.material.transparent||o.material.opacity!==1||o.layers.mask!==1||o.onBeforeRender!==THREE.Object3D.prototype.onBeforeRender||o.matrixWorld.determinant()<=0)return;
  const key=[o.geometry.uuid,o.material.uuid,o.layers.mask,o.renderOrder,o.castShadow,o.receiveShadow,o.userData.range??65,!!o.userData.panel].join(':');
  if(!candidates.has(key))candidates.set(key,[]);candidates.get(key).push(o);
 });
 for(const sources of candidates.values()){
  if(sources.length<3)continue;
  const first=sources[0],mesh=new THREE.InstancedMesh(first.geometry,first.material,sources.length);mesh.name='scene-shared-parts';mesh.frustumCulled=false;mesh.renderOrder=first.renderOrder;mesh.castShadow=first.castShadow;mesh.receiveShadow=first.receiveShadow;mesh.layers.mask=first.layers.mask;mesh.userData.range=first.userData.range??65;mesh.userData.panel=!!first.userData.panel;mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);mesh.count=0;scene.add(mesh);
  // Generated carrier transforms stay identity; all motion is in instance
  // matrices. Keep world updates enabled for a transformed scene parent.
  mesh.matrixAutoUpdate=false;
  if(!first.geometry.boundingSphere)first.geometry.computeBoundingSphere();
  const entries=sources.map(source=>({source,mask:source.layers.mask}));for(const e of entries)e.source.layers.mask=e.mask&~1;
  const batch={mesh,entries,uploaded:false,gpuSyncedCount:0,dirtyCount:0,pendingUploadCount:0};
  const syncUploaded=()=>{
   if(batch.pendingUploadCount>0){
    if(batch.pendingUploadCount>=batch.dirtyCount){batch.gpuSyncedCount=Math.max(batch.gpuSyncedCount,batch.pendingUploadCount);batch.dirtyCount=0;}
    else{batch.gpuSyncedCount=batch.pendingUploadCount;batch.dirtyCount=0;}
    batch.pendingUploadCount=0;
   }else{
    batch.gpuSyncedCount=entries.length;batch.dirtyCount=0;
   }
  };
  mesh.instanceMatrix.onUpload(()=>{syncUploaded();mesh.instanceMatrix.clearUpdateRanges();});
  batches.push(batch);
 }
 function update(camera){
  frame=++globalFrame;
  projection.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);frustum.setFromProjectionMatrix(projection);
  const planes=frustum.planes,p0=planes[0],p1=planes[1],p2=planes[2],p3=planes[3],p4=planes[4],p5=planes[5];
  const p0n=p0.normal,p1n=p1.normal,p2n=p2.normal,p3n=p3.normal,p4n=p4.normal,p5n=p5.normal;
  const p0nx=p0n.x,p0ny=p0n.y,p0nz=p0n.z,p0c=p0.constant,p1nx=p1n.x,p1ny=p1n.y,p1nz=p1n.z,p1c=p1.constant;
  const p2nx=p2n.x,p2ny=p2n.y,p2nz=p2n.z,p2c=p2.constant,p3nx=p3n.x,p3ny=p3n.y,p3nz=p3n.z,p3c=p3.constant;
  const p4nx=p4n.x,p4ny=p4n.y,p4nz=p4n.z,p4c=p4.constant,p5nx=p5n.x,p5ny=p5n.y,p5nz=p5n.z,p5c=p5.constant;
  const se=scene.matrixWorld.elements;
  const sceneIdentity=se[0]===1&&se[5]===1&&se[10]===1&&se[15]===1&&se[1]===0&&se[2]===0&&se[3]===0&&se[4]===0&&se[6]===0&&se[7]===0&&se[8]===0&&se[9]===0&&se[11]===0&&se[12]===0&&se[13]===0&&se[14]===0;
  if(!sceneIdentity)inverse.copy(scene.matrixWorld).invert();
  const camMask=camera.layers.mask;
  for(let b=0;b<batches.length;b++){
   const batch=batches[b],{mesh,entries}=batch,attr=mesh.instanceMatrix,arr=attr.array;
   const bs=mesh.geometry.boundingSphere,bscx=bs.center.x,bscy=bs.center.y,bscz=bs.center.z,bsr=bs.radius;
   const initialPopulate=!batch.uploaded;
   if(batch.pendingUploadCount>0&&attr.updateRanges.length===0){
    if(batch.pendingUploadCount>=batch.dirtyCount){batch.gpuSyncedCount=Math.max(batch.gpuSyncedCount,batch.pendingUploadCount);batch.dirtyCount=0;}
    else{batch.gpuSyncedCount=batch.pendingUploadCount;batch.dirtyCount=0;}
    batch.pendingUploadCount=0;
   }
   let count=0,dirty=batch.dirtyCount>0;
   for(let i=0;i<entries.length;i++){
    const {source,mask}=entries[i];
    const flags=hierarchy(source.parent),attached=!!(flags&1),visible=!!(flags&2)&&source.visible;
    if(attached&&!visible&&source.geometry===mesh.geometry&&source.material===mesh.material){source.layers.mask=mask&~1;continue;}
    if(!attached||source.geometry!==mesh.geometry||source.material!==mesh.material||source.material.transparent||source.material.opacity!==1){source.layers.mask=mask;continue;}
    source.layers.mask=mask&~1;
    if(!visible||!(mask&camMask))continue;
    const e=source.matrixWorld.elements;
    if(source.frustumCulled){
     const wx=e[0]*bscx+e[4]*bscy+e[8]*bscz+e[12],wy=e[1]*bscx+e[5]*bscy+e[9]*bscz+e[13],wz=e[2]*bscx+e[6]*bscy+e[10]*bscz+e[14];
     const sx2=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],sy2=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],sz2=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];
     const negR=-bsr*Math.sqrt(sx2>=sy2?(sx2>=sz2?sx2:sz2):(sy2>=sz2?sy2:sz2));
     if(wx*p0nx+wy*p0ny+wz*p0nz+p0c<negR||wx*p1nx+wy*p1ny+wz*p1nz+p1c<negR||wx*p2nx+wy*p2ny+wz*p2nz+p2c<negR||wx*p3nx+wy*p3ny+wz*p3nz+p3c<negR||wx*p4nx+wy*p4ny+wz*p4nz+p4c<negR||wx*p5nx+wy*p5ny+wz*p5nz+p5c<negR)continue;
    }
    if(!supportedTransform(source.matrixWorld)){source.layers.mask=mask;continue;}
    const me=sceneIdentity?e:matrix.multiplyMatrices(inverse,source.matrixWorld).elements;
    const off=count*16;count++;
    if(initialPopulate||dirty){
     arr[off]=me[0];arr[off+1]=me[1];arr[off+2]=me[2];arr[off+3]=me[3];
     arr[off+4]=me[4];arr[off+5]=me[5];arr[off+6]=me[6];arr[off+7]=me[7];
     arr[off+8]=me[8];arr[off+9]=me[9];arr[off+10]=me[10];arr[off+11]=me[11];
     arr[off+12]=me[12];arr[off+13]=me[13];arr[off+14]=me[14];arr[off+15]=me[15];
    }else if(
     arr[off]!==me[0]||arr[off+1]!==me[1]||arr[off+2]!==me[2]||arr[off+3]!==me[3]||
     arr[off+4]!==me[4]||arr[off+5]!==me[5]||arr[off+6]!==me[6]||arr[off+7]!==me[7]||
     arr[off+8]!==me[8]||arr[off+9]!==me[9]||arr[off+10]!==me[10]||arr[off+11]!==me[11]||
     arr[off+12]!==me[12]||arr[off+13]!==me[13]||arr[off+14]!==me[14]||arr[off+15]!==me[15]
    ){
     dirty=true;
     arr[off]=me[0];arr[off+1]=me[1];arr[off+2]=me[2];arr[off+3]=me[3];
     arr[off+4]=me[4];arr[off+5]=me[5];arr[off+6]=me[6];arr[off+7]=me[7];
     arr[off+8]=me[8];arr[off+9]=me[9];arr[off+10]=me[10];arr[off+11]=me[11];
     arr[off+12]=me[12];arr[off+13]=me[13];arr[off+14]=me[14];arr[off+15]=me[15];
    }
   }
   if(!initialPopulate&&!dirty&&count>batch.gpuSyncedCount)dirty=true;
   mesh.count=count;mesh.visible=count>0;
   attr.clearUpdateRanges();
   if(count>0&&initialPopulate){batch.uploaded=true;batch.gpuSyncedCount=entries.length;batch.dirtyCount=0;batch.pendingUploadCount=0;}
   else if(count>0&&dirty){batch.dirtyCount=Math.max(batch.dirtyCount,count);batch.pendingUploadCount=count;attr.addUpdateRange(0,count*16);attr.needsUpdate=true;}
   else if(count===0){batch.pendingUploadCount=0;}
  }
 }
 const before=scene.onBeforeRender,hook=function(renderer,renderScene,camera,...rest){before?.call(this,renderer,renderScene,camera,...rest);update(camera);};scene.onBeforeRender=hook;
 return {batches,update,dispose(){if(scene.onBeforeRender===hook)scene.onBeforeRender=before;for(const {mesh,entries}of batches){for(const e of entries)e.source.layers.mask=e.mask;mesh.removeFromParent();mesh.dispose();}}};
}
