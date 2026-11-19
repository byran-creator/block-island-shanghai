import assert from 'node:assert/strict';
import * as T from '../game/three.module.js';
import {createMetroNetwork} from '../game/metro-network.js';
import {createMetro} from '../game/metro.js';
import {createMetroVisuals} from '../game/metro-visuals.js';
import {createMetroPanelOcclusion} from '../game/metro-panel-occlusion.js';
import {createMetroRoofOcclusion} from '../game/metro-roof-occlusion.js';
const previous=globalThis.document,ctx=new Proxy({},{get:(_,k)=>k==='measureText'?t=>({width:t.length*15}):()=>{}}),node=()=>({children:[],appendChild(c){this.children.push(c);},append(){},setAttribute(){},getContext:()=>ctx,classList:{toggle(){}}});
globalThis.document={createElement:node,body:node(),hidden:false};
const visible=o=>{for(;o;o=o.parent)if(!o.visible)return false;return true;};
try{
 const scene=new T.Scene(),pos={x:10,y:26,z:170};let edits=false;
 const network=createMetroNetwork({scene,getPos:()=>pos,place:q=>Object.assign(pos,q),setView(){},notify(){},getSound:()=>false,canCullInteriors:()=>!edits});
 const passageRoot=scene.getObjectByName('nanjing-paid-transfer-passage'),passage=passageRoot?.getObjectByName('occluded-metro-interior');assert(passage);assert(!visible(passage),'The late transfer passage belongs to an underground visibility owner');assert(passage.children.length>10);
 const lines=[network.lines[2],network.lines[10]],screens=lines.flatMap(line=>line.stations.flatMap(s=>s.screens.map(v=>v.screen))),routes=lines.flatMap(line=>line.trains.map(t=>t.route)),boards=[...screens,...routes];
 assert(boards.length>4);assert(boards.every(b=>!visible(b.mesh)));
 const versions=boards.map(b=>b.texture.version),texts=boards.map(b=>JSON.stringify(b.mesh.userData.signText));
 for(let n=0;n<300;n++)network.tick(.1,{night:false});
 assert.deepEqual(boards.map(b=>b.texture.version),versions,'Hidden screens do not redraw or mark their private textures for upload');assert(boards.some((b,i)=>JSON.stringify(b.mesh.userData.signText)!==texts[i]),'Service clocks/arrival text continue while hidden');
 pos.y=16;network.tick(0,{night:false});assert(visible(passage));assert(boards.every(b=>visible(b.mesh)));assert(boards.some((b,i)=>b.texture.version>versions[i]),'Reentry flushes the latest pending content in the same simulation second');
 const versionsAfter=boards.map(b=>b.texture.version);network.tick(0,{night:false});assert.deepEqual(boards.map(b=>b.texture.version),versionsAfter,'An unchanged visible display does not upload again');
 pos.y=26;network.tick(0,{night:false});assert(!visible(passage));edits=true;network.tick(0,{night:false});assert(visible(passage),'Player edits retain the occlusion opt-out');
 const sign=lines[0].addSign(['测试换乘'],{x:0,y:16,z:0},4,1);assert(sign.mesh.parent.name==='occluded-metro-interior','Late addSign registers below-ground signs');edits=false;network.tick(0,{night:false});assert(!visible(sign.mesh));sign.paint(['立即绘制']);assert.deepEqual(sign.mesh.userData.signText.front,['立即绘制'],'The public paint API remains immediate');
 const street=lines[0].addSign(['地面入口'],{x:0,y:27,z:0},4,1);assert(visible(street.mesh),'A late street entrance is never classified as underground');
 const root=new T.Group();root.position.set(100,0,10);scene.add(root);const v=createMetroVisuals(root,{getPos:()=>pos,exits:[]}),late=new T.Mesh(new T.BoxGeometry(1,1,1));late.position.set(2,16,3);root.add(late);assert(v.register(late));assert.deepEqual(late.getWorldPosition(new T.Vector3()).toArray(),[102,16,13],'Registration preserves world transforms');assert(!v.register(late),'A child cannot be registered twice or moved from another owner');

 const walker={x:-107,y:26,z:70.65};
 const makeLine=batchStationDetails=>createMetro({scene:new T.Scene(),getPos:()=>walker,place(){},setView(){},notify(){},getSound:()=>false,config:{pauseHiddenDynamics:true,batchStationDetails}});
 const unbatched=makeLine(false),batched=makeLine(true);
 function counts(line){let objects=0,indices=0;line.root.traverse(o=>{if(o.isMesh){objects++;indices+=(o.geometry.index?.count??o.geometry.attributes.position.count)*(o.isInstancedMesh?o.count:1);}});return {objects,indices};}
 const old=counts(unbatched),updated=counts(batched);
 assert.equal(updated.indices,old.indices,'Each authored triangle is retained');
 assert(updated.objects<old.objects-600,'Static station floors use independent batches');
 const slats=batched.root.getObjectByName('occluded-metro-interior').children.filter(o=>o.name==='station-interior'&&o.material.color.getHexString()==='303537');
 assert.equal(slats.length,4,'Each station and floor has its own slat batch');
 for(const mesh of slats){mesh.geometry.computeBoundingBox();const {min,max}=mesh.geometry.boundingBox;assert.equal(min.y,max.y,'A ceiling batch spans only one floor');assert(max.x-min.x<70,'A ceiling batch spans only one station');}
 function slatTriangles(line){
  const triangles=[];
  line.root.traverse(mesh=>{
   if(!mesh.isMesh||mesh.material.color.getHexString()!=='303537')return;
   const {index,attributes:{position,uv}}=mesh.geometry;
   for(let i=0;i<(index?.count??position.count);i+=3){
    triangles.push([0,1,2].map(n=>{const v=index?index.getX(i+n):i+n;return [position.getX(v),position.getY(v),position.getZ(v),uv.getX(v),uv.getY(v)].join(',');}).join('/'));
   }
  });
  return triangles.sort();
 }
 assert.deepEqual(slatTriangles(batched),slatTriangles(unbatched),'Ceiling slats preserve vertex positions, UVs and triangle winding');
 for(const station of batched.stations){
  assert(station.bag.parent&&station.gateMesh.parent);
  assert(station.screens.every(({screen})=>screen.mesh.parent));
  assert(station.doors.every(door=>door.leaves.every(({mesh})=>mesh.parent)));
 }

 const room=new T.Group(),panel=new T.Mesh(new T.PlaneGeometry(4,1),new T.MeshBasicMaterial({map:new T.Texture()}));
 panel.userData.panel=true;panel.position.set(.5,19.75,14.5);panel.rotation.y=Math.PI;room.add(panel);
 const entrance=panel.clone();entrance.position.y=27;room.add(entrance);
 const camera=new T.PerspectiveCamera(70,1.6,.06,100);
 function view(y){camera.position.set(.5,y,.5);camera.lookAt(.5,19.75,14.5);camera.updateMatrixWorld(true);}
 let loaded=true,open=false,roofY=25;
 const renderCull=createMetroPanelOcclusion([room],(x,y,z)=>loaded&&y===roofY&&!(open&&x===0&&z===3));
 view(27.62);renderCull.prepare(camera);assert(!panel.visible&&entrance.visible);
 renderCull.restore();assert(panel.visible,'Simulation and explicit queries retain normal panel visibility');
 open=true;renderCull.prepare(camera);assert(panel.visible,'An opening through the roof keeps the sign drawable');
 open=false;loaded=false;renderCull.prepare(camera);assert(panel.visible,'An unloaded roof cannot occlude signs');
 loaded=true;roofY=22;renderCull.prepare(camera);assert(!panel.visible,'The lower concourse roof can prove coverage independently of paving');
 view(23.8);renderCull.prepare(camera);assert(panel.visible,'The render uses full artwork down the ramp');
 view(27.62);
 const throughRamp=createMetroPanelOcclusion([room],()=>false,[{minX:-2,maxX:2,minZ:2,maxZ:12}]);
 throughRamp.prepare(camera);assert(panel.visible,'An entrance opening must be tested at both levels');
 const roofSealed=createMetroPanelOcclusion([room],()=>false,[{minX:-2,maxX:2,minZ:2,maxZ:4}]);
 roofSealed.prepare(camera);assert(!panel.visible,'The open lip does not expose signs behind the lower roof');
 roofSealed.restore();assert(panel.visible);
 let wallGap=false;
 const wallCull=createMetroPanelOcclusion([room],()=>false,[],(x,y,z,adjacentX,adjacentZ)=>
  z===7&&adjacentZ===6&&x===adjacentX&&!(wallGap&&x===0&&y===19));
 view(20);wallCull.prepare(camera);assert(!panel.visible,'A complete rendered tunnel wall hides the sign');
 wallCull.restore();assert(panel.visible,'Wall culling is scoped to one render');
 wallGap=true;wallCull.prepare(camera);assert(panel.visible,'An opening in the tunnel wall retains the sign');
 let floorGap=false;
 const floorCull=createMetroPanelOcclusion([room],()=>false,[],null,(x,y,z,adjacentX,adjacentY,adjacentZ)=>
  x===adjacentX&&z===adjacentZ&&!(floorGap&&x===0)&&
  (y===21&&adjacentY===22||y===18&&adjacentY===17));
 view(23.8);floorCull.prepare(camera);assert(!panel.visible,'A rendered floor hides a sign below');
 floorCull.restore();view(16);floorCull.prepare(camera);assert(!panel.visible,'A rendered ceiling hides a sign above');
 floorCull.restore();floorGap=true;floorCull.prepare(camera);assert(panel.visible,'A hole in the horizontal face keeps the sign drawable');
 view(20);
 const originalMaterial=panel.material,fog=new T.Fog(0x303030,1,10);
 renderCull.prepare(camera,fog);
 assert(panel.visible&&panel.material!==originalMaterial&&panel.material.depthWrite&&!panel.material.map,
  'A fully fogged opaque sign retains its depth without binding the artwork');
 renderCull.restore();assert.equal(panel.material,originalMaterial);
 originalMaterial.alphaTest=.5;renderCull.prepare(camera,fog);assert.equal(panel.material,originalMaterial);
 originalMaterial.alphaTest=0;
 fog.far=20;renderCull.prepare(camera,fog);assert.equal(panel.material,originalMaterial);
 camera.position.set(.5,20,26);camera.lookAt(.5,19.75,14.5);camera.updateMatrixWorld(true);
 renderCull.prepare(camera);assert(!panel.visible,'A one-sided panel cannot contribute from behind');
 renderCull.restore();panel.material.side=T.DoubleSide;
 renderCull.prepare(camera);assert(panel.visible,'A double-sided panel remains visible from behind');
 view(27.62);panel.geometry=new T.PlaneGeometry(8,4);renderCull.prepare(camera);assert(panel.visible,'A replaced panel geometry must fail open');

 const outdoor=new T.Group(),outdoorSign=new T.Mesh(new T.PlaneGeometry(2,1),new T.MeshBasicMaterial({map:new T.Texture()}));
 outdoorSign.position.set(.5,28,16.5);outdoor.add(outdoorSign);
 camera.position.set(.5,17.62,.5);camera.lookAt(.5,28,16.5);camera.updateMatrixWorld(true);
 let roofLoaded=true,stairOpening=false;
 const roof=createMetroRoofOcclusion([outdoor],(x,y,z)=>roofLoaded&&y===22&&!(stairOpening&&x===0&&z===7));
 roof.prepare(camera);assert(!outdoorSign.visible,'An intact rendered ceiling blocks the whole outdoor sign');
 roof.restore();assert(outdoorSign.visible);
 stairOpening=true;roof.prepare(camera);assert(outdoorSign.visible,'Any ray through an opening retains the sign');
 stairOpening=false;roofLoaded=false;roof.prepare(camera);assert(outdoorSign.visible,'Missing terrain can never certify a roof');
 roofLoaded=true;outdoorSign.geometry.attributes.position.needsUpdate=true;
 roof.prepare(camera);assert(outdoorSign.visible,'Changed geometry fails open');
}finally{globalThis.document=previous;}
console.log('PASS: underground ownership, private display updates, street/edit opt-outs, and station/floor static batching with identical authored triangles.');
