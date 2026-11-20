import assert from 'node:assert/strict';
import * as T from '../game/three.module.js';
import {VoxelWorld} from '../game/world.js';
import {createCityActivity} from '../game/city-activity.js';
import {createYuyuan} from '../game/yuyuan.js';
import {batchDualMaterialSigns,batchSingleMaterialSigns,packSignAtlasPages} from '../game/street-sign-batch.js';

const prevDoc=globalThis.document;
const fakeDrawCalls=[];
function mockElement(kind){
 if(kind==='canvas'){
  const ctx=new Proxy({},{
   get:(_,k)=>k==='measureText'?t=>({width:t.length*16}):k==='createLinearGradient'||k==='createRadialGradient'?()=>({addColorStop(){}}):()=>{},
   set:()=>true
  });
  return {width:0,height:0,getContext:()=>ctx};
 }
 return {
  children:[],style:{},classList:{add(){},remove(){},contains(){return false;},toggle(){}},
  append(){},appendChild(c){this.children.push(c);},replaceChildren(){this.children=[];},
  setAttribute(){},addEventListener(){},showModal(){},close(){}
 };
}
globalThis.document={createElement:mockElement,getElementById:()=>mockElement('div'),body:mockElement('body'),hidden:false};

function makeTestCanvas(w,h){
 const ops=[];
 const canvas={width:w,height:h,ops};
 const ctx={drawImage:(...args)=>{ops.push(args);fakeDrawCalls.push(args);}};
 return {canvas,ctx};
}

try{
 const scene=new T.Scene(),world=new VoxelWorld();
 const activity=createCityActivity({scene,world,getPos:()=>({x:-105,y:26,z:66.5}),getState:()=>({}),notify(){},pause(){},resume(){}});
 const streetRoot=scene.getObjectByName('nanjing-street-life');
 assert.equal(batchDualMaterialSigns(streetRoot,activity.signs),null,'Default browser-only guard leaves non-DOM Node fixtures untouched');

 const nanjingBatch=batchDualMaterialSigns(streetRoot,activity.signs,{makeCanvas:makeTestCanvas});
 assert(nanjingBatch,'Nanjing Road signs pack into a dual day/night atlas');
 assert(nanjingBatch.pageSizes.length<=5&&nanjingBatch.pageSizes.every(([w,h])=>w<=2048&&h<=1024),'Each Nanjing atlas page is bounded to <=2048x1024 (<=8 MiB)');
 assert.equal(nanjingBatch.batchedCount,187,'All 187 DoubleSide boards are batched while the 2 FrontSide stele faces remain separate');
 assert(nanjingBatch.meshes.length>=4&&nanjingBatch.meshes.length<=16,'Signs are partitioned into bounded spatial/page cells');
 assert(nanjingBatch.meshes.every(m=>m.userData.skipLightBake&&!m.matrixAutoUpdate&&m.material.isMeshLambertMaterial));
 assert.equal(activity.signs.filter(s=>s.mesh.layers.isEnabled(0)).length,2,'Only the two FrontSide stele faces stay on layer 0');

 // Verify non-overlapping 8px-aligned slots across all pages
 const uniqueSizes=[];
 const seen=new Set();
 for(const s of activity.signs){
  if(s.day.side!==T.DoubleSide)continue;
  if(seen.has(s.day.map))continue;
  seen.add(s.day.map);
  uniqueSizes.push({key:uniqueSizes.length,w:s.day.map.image.width,h:s.day.map.image.height});
 }
 const packed=packSignAtlasPages(uniqueSizes,8);
 for(const pg of packed.pages){
  const rects=[...pg.placements.values()];
  for(let i=0;i<rects.length;i++){
   const a=rects[i];
   assert(a.slotX>=0&&a.slotY>=0&&a.slotX+a.slotW<=pg.atlasW&&a.slotY+a.slotH<=pg.atlasH);
   assert.equal(a.slotX%8,0);assert.equal(a.slotY%8,0);
   for(let j=i+1;j<rects.length;j++){
    const b=rects[j];
    const overlap=a.slotX<b.slotX+b.slotW&&a.slotX+a.slotW>b.slotX&&a.slotY<b.slotY+b.slotH&&a.slotY+a.slotH>b.slotY;
    assert(!overlap,'Packed padded slots must never overlap');
   }
  }
 }

 // Day/night material switching
 activity.tick(0,{night:true});
 nanjingBatch.sync();
 assert(nanjingBatch.meshes.every(m=>m.material.isMeshBasicMaterial),'Night tick switches atlas meshes to Basic night material');
 activity.tick(0,{night:false});
 nanjingBatch.sync();
 assert(nanjingBatch.meshes.every(m=>m.material.isMeshLambertMaterial),'Day tick restores Lambert day material');

 // UV corner accuracy check on a single quad
 {
  const g=new T.Group();
  const cDay={width:128,height:64},cNight={width:128,height:64};
  const day=new T.MeshLambertMaterial({map:new T.CanvasTexture(cDay),side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4});
  const night=new T.MeshBasicMaterial({map:new T.CanvasTexture(cNight),side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4});
  const items=[];
  for(let i=0;i<4;i++){
   const m=new T.Mesh(new T.PlaneGeometry(2,1),day);
   m.position.set(i*3,28,66);m.updateMatrix();m.matrixAutoUpdate=false;
   g.add(m);items.push({mesh:m,day,night});
  }
  const sub=batchDualMaterialSigns(g,items,{makeCanvas:makeTestCanvas,pad:8});
  const uv=sub.meshes[0].geometry.attributes.uv;
  const [W,H]=sub.pageSizes[0];
  assert(Math.abs(uv.getX(0)-8/W)<1e-6&&Math.abs(uv.getY(0)-(1-8/H))<1e-6,'Top-left UV maps exactly to (dx, dy)');
  assert(Math.abs(uv.getX(3)-(8+128)/W)<1e-6&&Math.abs(uv.getY(3)-(1-(8+64)/H))<1e-6,'Bottom-right UV maps exactly to (dx+w, dy+h)');
  items[0].mesh.material=new T.MeshBasicMaterial();
  sub.sync();
  assert(items.every(s=>s.mesh.layers.isEnabled(0))&&!sub.meshes[0].visible,'Unexpected source mutation falls back cleanly');
  sub.dispose();
 }

 // Yuyuan single-material plaques
 const yuyuan=createYuyuan({scene,world,packStatic:true,getPos:()=>({x:-60,y:26,z:250}),getState:()=>({})});
 const yuyuanBatch=batchSingleMaterialSigns(yuyuan.root,{wallTarget:true,makeCanvas:makeTestCanvas});
 assert(yuyuanBatch,'Yuyuan plaques pack into a static atlas');
 assert(yuyuanBatch.pageSizes.length<=5&&yuyuanBatch.pageSizes.every(([w,h])=>w<=2048&&h<=1024),'Yuyuan plaques fit in bounded <=2048x1024 pages');
 assert(yuyuanBatch.batchedCount>=60);
 assert(yuyuanBatch.meshes.every(m=>m.userData.yuyuanWallTarget&&m.userData.skipLightBake));
 yuyuanBatch.dispose();
 nanjingBatch.dispose();
}finally{
 globalThis.document=prevDoc;
}
console.log('PASS: Nanjing & Yuyuan sign atlases pack without overlap, map UVs accurately, switch day/night and fall back safely.');
