import {createWorldCaption} from './world-caption.js';
import * as THREE from './three.module.js';
import {LANDMARKS,SHANGHAI,towerProfile} from './world.js';
import {CITY,BRIDGES} from './shanghai-map.js';
import {nanpuSurfaceAt,NANPU_PYLONS,NANPU_LEGS} from './bridge-road.js';
import {batchMeshes} from './mesh-batch.js';
import {updateHudHidden,updateHudText} from './hud-text.js';
import {getJinMaoNightTexture,getSwfcNightTexture,getShanghaiTowerNightTexture} from './shanghai-textures.js';
import {sampleLujiazuiPalette} from './lujiazui-show-palette.js';
const $=id=>document.getElementById(id);
// The at-grade Nanpu approaches meet streets and must not carry floating rails.
export function bridgeRailSegmentAllowed(bridge,a,b){return bridge.id!=='nanpu'||Math.min(a.x,b.x)>=136&&Math.max(a.x,b.x)<=275;}
export function createSkyline({scene,getPos,notify,pause,resume,teleport,grantGlider,onProgress,onEvent=()=>{},lookAt=()=>{}}){
 let panel=false,visited=false;const lines=[];
 // Volumetric illuminated architectural surface materials ("面 + 高级内透 + 全局同步灯光秀", fog:false)
 const material=new THREE.MeshBasicMaterial({color:'#e6f3ff',fog:false});
 const shanghaiFaceMat=new THREE.MeshBasicMaterial({color:'#e6f3ff',map:getShanghaiTowerNightTexture(),fog:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4});
 const jinmaoFaceMat=new THREE.MeshBasicMaterial({color:'#ffd369',map:getJinMaoNightTexture(),fog:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-6});
 const jinmaoSpireMat=new THREE.MeshBasicMaterial({color:'#ffe49a',fog:false});
 const swfcFaceMat=new THREE.MeshBasicMaterial({color:'#3ba8ff',map:getSwfcNightTexture(),fog:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4});
 const swfcRimMat=new THREE.MeshBasicMaterial({color:'#66ccff',fog:false});
 function sign(text,p){const root=createWorldCaption(text,{color:'#c2f1ff',width:5.7});root.position.set(p.x,p.y+3,p.z);root.updateMatrix();root.matrixAutoUpdate=false;scene.add(root);}
 sign('上海中心大厦 · V 乘电梯',LANDMARKS.shanghai);sign('空中花园 · V 换楼层',LANDMARKS.skyGarden);sign('巅峰观景台 · P 展开滑翔伞',LANDMARKS.skyDeck);
 for(const [id,text] of [['jinmao','金茂大厦 · V 乘电梯'],['jinmaoDeck','金茂观景台 · V 返回'],['swfc','环球金融中心 · V 乘电梯'],['swfcDeck','环球 · 云端天桥 · V 返回'],['nanpu','南浦风格斜拉桥 · 双向车道']])sign(text,LANDMARKS[id]);

 // Helper to push a quad (facing outward along normal (b-a) x (0,1,0)) into raw vertex buffers
 function pushQuad(posArr,uvArr,idxArr,p0,p1,p2,p3,u0,u1,v0,v1){
  const s=posArr.length/3;
  posArr.push(...p0,...p1,...p2,...p3);
  uvArr.push(u0,v0,u1,v0,u1,v1,u0,v1);
  idxArr.push(s,s+1,s+2,s,s+2,s+3);
 }
 function buildIndexedMesh(posArr,uvArr,idxArr,mat,name){
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(posArr,3));
  g.setAttribute('uv',new THREE.Float32BufferAttribute(uvArr,2));
  g.setIndex(idxArr);g.computeVertexNormals();g.computeBoundingSphere();
  const m=new THREE.Mesh(g,mat);m.name=name;m.userData.range=340;m.matrixAutoUpdate=false;return m;
 }

 // 1. Shanghai Tower (上海中心): continuous volumetric twisted glass interior-lit facade shell + crown halo (1 draw call!)
 {
  const posArr=[],uvArr=[],idxArr=[],segs=28;
  for(let y=28;y<134;y+=3){
   const yTop=Math.min(134,y+3),v0=(y-28)/106,v1=(yTop-28)/106;
   for(let i=0;i<segs;i++){
    const a0=i/segs*Math.PI*2,a1=(i+1)/segs*Math.PI*2;
    const r00=towerProfile(y,a0)+.56,r10=towerProfile(y,a1)+.56;
    const r01=towerProfile(yTop,a0)+.56,r11=towerProfile(yTop,a1)+.56;
    // Outward winding for counter-clockwise around Y
    pushQuad(posArr,uvArr,idxArr,
     [SHANGHAI.x+Math.cos(a1)*r10,y,SHANGHAI.z+Math.sin(a1)*r10],
     [SHANGHAI.x+Math.cos(a0)*r00,y,SHANGHAI.z+Math.sin(a0)*r00],
     [SHANGHAI.x+Math.cos(a0)*r01,yTop,SHANGHAI.z+Math.sin(a0)*r01],
     [SHANGHAI.x+Math.cos(a1)*r11,yTop,SHANGHAI.z+Math.sin(a1)*r11],
     (i+1)/segs*2,i/segs*2,v0,v1);
   }
  }
  const shanghaiShell=buildIndexedMesh(posArr,uvArr,idxArr,shanghaiFaceMat,'skyline-shanghai-shell');
  scene.add(shanghaiShell);lines.push(shanghaiShell);
 }
 const halo=new THREE.Mesh(new THREE.TorusGeometry(5.5,.16,5,40),new THREE.MeshBasicMaterial({color:'#f0f9ff',fog:false}));halo.rotation.x=Math.PI/2;halo.position.set(SHANGHAI.x,136.6,SHANGHAI.z);halo.userData.range=340;halo.updateMatrix();halo.matrixAutoUpdate=false;scene.add(halo);

 const cityLights=[];
 function rod(a,b,width,mat,target=scene){const from=new THREE.Vector3(...a),to=new THREE.Vector3(...b),v=to.clone().sub(from),m=new THREE.Mesh(new THREE.CylinderGeometry(width,width,v.length(),4),mat);m.position.copy(from.add(to).multiplyScalar(.5));m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),v.normalize());m.userData.range=340;target.add(m);return m;}
 const cableMat=new THREE.MeshLambertMaterial({color:'#e3eadf'}),cool=new THREE.MeshBasicMaterial({color:'#85e9ff',fog:false});
 const nanpuCableGroup=new THREE.Group();
 for(const x of NANPU_PYLONS)for(const z of NANPU_LEGS)for(const side of [-1,1])for(let reach=7;reach<=28;reach+=7){
  const end=x+side*reach;
  const edge=z<206?203.1:209.9;
  rod([x+.5,55,z+.5],[end+.5,nanpuSurfaceAt(end+.5,206.5)+.25,edge],.085,cableMat,nanpuCableGroup);
 }
 for(const m of batchMeshes(nanpuCableGroup,[...nanpuCableGroup.children],'skyline-bridge-cables'))scene.add(m);
 // Low rails and edge lighting follow every bridge, away from the walking lane.
 for(const b of BRIDGES){if(b.id==='city'||b.id==='bund')continue;const points=b.samples,bridgeCableGroup=new THREE.Group(),bridgeLightGroup=new THREE.Group();for(let i=0;i<points.length-1;i+=6){const a=points[i],n=points[Math.min(i+6,points.length-1)],dx=n.x-a.x,dz=n.z-a.z,l=Math.hypot(dx,dz);if(!l||!bridgeRailSegmentAllowed(b,a,n))continue;const nx=-dz/l*(b.width+.8),nz=dx/l*(b.width+.8),ay=b.id==='nanpu'?nanpuSurfaceAt(a.x+.5,a.z+.5):a.y,ny=b.id==='nanpu'?nanpuSurfaceAt(n.x+.5,n.z+.5):n.y;for(const side of [-1,1]){rod([a.x+.5+nx*side,ay+.6,a.z+.5+nz*side],[n.x+.5+nx*side,ny+.6,n.z+.5+nz*side],.08,cableMat,bridgeCableGroup);rod([a.x+.5+nx*side,ay-.1,a.z+.5+nz*side],[n.x+.5+nx*side,ny-.1,n.z+.5+nz*side],.06,cool,bridgeLightGroup);}}for(const m of batchMeshes(bridgeCableGroup,[...bridgeCableGroup.children],'skyline-bridge-cables'))scene.add(m);for(const m of batchMeshes(bridgeLightGroup,[...bridgeLightGroup.children],'skyline-bridge-lights')){scene.add(m);cityLights.push(m);}}

 // 2. Jin Mao Tower (金茂大厦): exact stepped octagonal golden pagoda facade shell aligned to y%9===7||8 cornices (zero grey voxel bleed!)
 {
  const posArr=[],uvArr=[],idxArr=[];
  const octPts=o=>{const c=o*.45;return [[o,-c],[o,c],[c,o],[-c,o],[-o,c],[-o,-c],[-c,-o],[c,-o]];};
  // Group consecutive levels with matching outer radius so every cornice ledge (y%9===7||8) is wrapped cleanly outside!
  let y=26;
  while(y<95){
   const tierR=yy=>8-Math.floor((yy-26)/73*8)*.75;
   const isC=yy=>yy%9===7||yy%9===8;
   const outerAt=yy=>tierR(yy)+(isC(yy)?1.68:.85);
   const o=outerAt(y);
   let y1=y+1;
   while(y1<95&&Math.abs(outerAt(y1)-o)<.02)y1++;
   const pts=octPts(o),v0=(y-26)/69,v1=(y1-26)/69;
   for(let i=0;i<8;i++){
    const a=pts[i],b=pts[(i+1)%8];
    pushQuad(posArr,uvArr,idxArr,
     [CITY.jinmao.x+b[0],y,CITY.jinmao.z+b[1]],
     [CITY.jinmao.x+a[0],y,CITY.jinmao.z+a[1]],
     [CITY.jinmao.x+a[0],y1,CITY.jinmao.z+a[1]],
     [CITY.jinmao.x+b[0],y1,CITY.jinmao.z+b[1]],
     0,1,v0,v1);
   }
   y=y1;
  }
  const jinmaoShell=buildIndexedMesh(posArr,uvArr,idxArr,jinmaoFaceMat,'skyline-jinmao-shell');
  scene.add(jinmaoShell);cityLights.push(jinmaoShell);

  const spireGroup=new THREE.Group();
  for(const [cy,cr,ch] of [[95.8,3.6,1.4],[97.2,2.7,1.4],[98.6,1.8,1.3],[99.8,1.0,1.2]]){
   const m=new THREE.Mesh(new THREE.CylinderGeometry(cr*.86,cr,ch,8),jinmaoSpireMat);
   m.position.set(CITY.jinmao.x,cy,CITY.jinmao.z);m.userData.range=340;spireGroup.add(m);
  }
  rod([CITY.jinmao.x,99.5,CITY.jinmao.z],[CITY.jinmao.x,103.5,CITY.jinmao.z],.24,jinmaoSpireMat,spireGroup);
  for(const m of batchMeshes(spireGroup,[...spireGroup.children],'skyline-jinmao-spire',null,false,0)){m.userData.range=340;m.matrixAutoUpdate=false;scene.add(m);cityLights.push(m);}
 }

 // 3. SWFC (环球金融中心): full-height illuminated tapered glass facade shell (portal cut open!) + sleek thin portal rim (2 draw calls!)
 {
  const posArr=[],uvArr=[],idxArr=[];
  const swfcHalf=y=>{const st=Math.floor(Math.max(0,Math.min(85,y-26))/85*4);return {x:(7-st)+.58,z:(9-st)+.58};};
  const cx=CITY.swfc.x,cz=CITY.swfc.z;
  // Main tapering shaft below the opening (y=26..95.6) on all 4 sides
  for(const [y0,y1] of [[26,47],[47,68],[68,90],[90,95.6]]){
   const h=swfcHalf(y0+.5),v0=(y0-26)/85.6,v1=(y1-26)/85.6;
   // West (-X) facing The Bund
   pushQuad(posArr,uvArr,idxArr,[cx-h.x,y0,cz-h.z],[cx-h.x,y0,cz+h.z],[cx-h.x,y1,cz+h.z],[cx-h.x,y1,cz-h.z],0,1,v0,v1);
   // East (+X)
   pushQuad(posArr,uvArr,idxArr,[cx+h.x,y0,cz+h.z],[cx+h.x,y0,cz-h.z],[cx+h.x,y1,cz-h.z],[cx+h.x,y1,cz+h.z],0,1,v0,v1);
   // North (-Z)
   pushQuad(posArr,uvArr,idxArr,[cx+h.x,y0,cz-h.z],[cx-h.x,y0,cz-h.z],[cx-h.x,y1,cz-h.z],[cx+h.x,y1,cz-h.z],0,1,v0,v1);
   // South (+Z)
   pushQuad(posArr,uvArr,idxArr,[cx-h.x,y0,cz+h.z],[cx+h.x,y0,cz+h.z],[cx+h.x,y1,cz+h.z],[cx-h.x,y1,cz+h.z],0,1,v0,v1);
  }
  // Crown left/right piers framing the open trapezoidal sky portal (y=95.6..108.4) + top crown lintel (y=108.4..111.6)
  const th=swfcHalf(100);
  // West & East crown side piers (trapezoid opening stays 100% hollow!)
  for(const xSign of [-1,1]){
   const x=cx+xSign*th.x,v0=(95.6-26)/85.6,v1=(108.4-26)/85.6,v2=1;
   if(xSign<0){
    pushQuad(posArr,uvArr,idxArr,[x,95.6,cz-th.z],[x,95.6,cz-3.45],[x,108.4,cz-4.5],[x,108.4,cz-th.z],0,.25,v0,v1);
    pushQuad(posArr,uvArr,idxArr,[x,95.6,cz+3.45],[x,95.6,cz+th.z],[x,108.4,cz+th.z],[x,108.4,cz+4.5],.75,1,v0,v1);
    pushQuad(posArr,uvArr,idxArr,[x,108.4,cz-th.z],[x,108.4,cz+th.z],[x,111.6,cz+th.z],[x,111.6,cz-th.z],0,1,v1,v2);
   }else{
    pushQuad(posArr,uvArr,idxArr,[x,95.6,cz-3.45],[x,95.6,cz-th.z],[x,108.4,cz-th.z],[x,108.4,cz-4.5],0,.25,v0,v1);
    pushQuad(posArr,uvArr,idxArr,[x,95.6,cz+th.z],[x,95.6,cz+3.45],[x,108.4,cz+4.5],[x,108.4,cz+th.z],.75,1,v0,v1);
    pushQuad(posArr,uvArr,idxArr,[x,108.4,cz+th.z],[x,108.4,cz-th.z],[x,111.6,cz-th.z],[x,111.6,cz+th.z],0,1,v1,v2);
   }
  }
  // North & South narrow crown sides (y=95.6..111.6)
  pushQuad(posArr,uvArr,idxArr,[cx+th.x,95.6,cz-th.z],[cx-th.x,95.6,cz-th.z],[cx-th.x,111.6,cz-th.z],[cx+th.x,111.6,cz-th.z],0,1,(95.6-26)/85.6,1);
  pushQuad(posArr,uvArr,idxArr,[cx-th.x,95.6,cz+th.z],[cx+th.x,95.6,cz+th.z],[cx+th.x,111.6,cz+th.z],[cx-th.x,111.6,cz+th.z],0,1,(95.6-26)/85.6,1);
  const swfcShell=buildIndexedMesh(posArr,uvArr,idxArr,swfcFaceMat,'skyline-swfc-shell');
  scene.add(swfcShell);cityLights.push(swfcShell);

  // Razor-clean thin electric portal edge frame only (zero chunky horizontal stick cage!)
  const rimGroup=new THREE.Group();
  for(const side of [-1,1]){
   const x=cx+side*(th.x+.06);
   rod([x,111.6,cz-th.z],[x,111.6,cz+th.z],.14,swfcRimMat,rimGroup);
   rod([x,108.4,cz-4.5],[x,108.4,cz+4.5],.13,swfcRimMat,rimGroup);
   rod([x,95.6,cz-3.45],[x,95.6,cz+3.45],.13,swfcRimMat,rimGroup);
   rod([x,95.6,cz-3.45],[x,108.4,cz-4.5],.13,swfcRimMat,rimGroup);
   rod([x,95.6,cz+3.45],[x,108.4,cz+4.5],.13,swfcRimMat,rimGroup);
   for(const zSide of [-1,1])rod([x,95.6,cz+zSide*th.z],[x,111.6,cz+zSide*th.z],.13,swfcRimMat,rimGroup);
  }
  for(const m of batchMeshes(rimGroup,[...rimGroup.children],'skyline-swfc-rim',null,false,0)){m.userData.range=340;m.matrixAutoUpdate=false;scene.add(m);cityLights.push(m);}
 }

 // 4. Subtle authentic red aviation warning beacons atop Lujiazui supertall spires (clean dark Huangpu river — zero fake reflection strips!)
 const beaconMat=new THREE.MeshBasicMaterial({color:'#ff263a',fog:false});
 const beaconGroup=new THREE.Group();
 const bGeo=new THREE.BoxGeometry(.38,.38,.38);
 for(const [bx,by,bz] of [[CITY.jinmao.x,103.8,CITY.jinmao.z],[CITY.swfc.x-4.2,112.1,CITY.swfc.z-6.2],[CITY.swfc.x-4.2,112.1,CITY.swfc.z+6.2],[SHANGHAI.x,141.8,SHANGHAI.z]]){
  const bm=new THREE.Mesh(bGeo,beaconMat);bm.position.set(bx,by,bz);bm.userData.range=420;beaconGroup.add(bm);
 }
 for(const m of batchMeshes(beaconGroup,[...beaconGroup.children],'skyline-aviation-beacons',null,false,0)){m.userData.range=420;m.matrixAutoUpdate=false;scene.add(m);cityLights.push(m);}

 function near(p){const me=getPos();return Math.hypot(me.x-p.x,me.z-p.z)<4.2&&Math.abs(me.y-p.y)<3;}
 const elevators=[{name:'白玉兰广场',stops:['magnolia','helipad'],labels:['北外滩大厅','楼顶直升机平台'],description:'白玉兰塔冠与 H 停机坪。平台停有直升机，沿中央步道看两岸天际线。'}, {name:'上海中心',stops:['shanghai','towerOffice','duoyun','skyGarden','skyDeck'],labels:['1F · 电梯大厅','办公体验层','52F · 朵云书院','空中花园','巅峰观景台'],description:'在大厅、办公层、52F朵云书院与观景楼层间选层；朵云书院可翻阅原创短读、临窗看江景。登顶免费领取滑翔伞，P 开伞，WASD 控制方向；Shift 加快下降。'}, {name:'金茂大厦',stops:['jinmao','jinmaoDeck'],labels:['地面大厅','金茂观景台'],description:'层层收台的塔冠，登上金茂观景台欣赏陆家嘴与黄浦江湾。'}, {name:'环球金融中心',stops:['swfc','swfcDeck'],labels:['地面大厅','云端天桥'],description:'穿过顶部的开瓶器形天门，在云端天桥俯瞰黄浦江。靠近平台中心按 V 返回地面。'}];
 const currentElevator=()=>elevators.find(e=>e.stops.some(id=>near(LANDMARKS[id])));
 function canUse(){return !!currentElevator()}
 function close(){if(!panel)return;$('elevator-dialog').close();panel=false;resume();}
 function renderStops(e){$('elevator-title').textContent=e.name+' · 观光电梯';$('elevator-description').textContent=e.description;$('elevator-options').replaceChildren();e.stops.forEach((id,i)=>{const b=document.createElement('button');b.className='recipe-card';b.textContent=e.name==='上海中心'?e.labels[i]:e.labels[i]+' · 高度 '+LANDMARKS[id].y;b.onclick=()=>{close();teleport(LANDMARKS[id]);if(['shanghai','towerOffice','duoyun'].includes(id))lookAt({x:CITY.shanghai.x,y:LANDMARKS[id].y+1.5,z:CITY.shanghai.z+2});if(id==='skyDeck'){grantGlider();const firstVisit=!visited;visited=true;onEvent({type:'sky'});if(firstVisit)onProgress();notify('欢迎登顶上海中心！已领取滑翔伞。走向平台边缘，按 P 开伞，WASD 控制方向。')}else notify('电梯已到达：'+e.labels[i])};$('elevator-options').appendChild(b);});}
 function use(){const e=currentElevator();if(!e)return false;pause();panel=true;renderStops(e);$('elevator-dialog').showModal();return true;}
 renderStops(elevators[0]);
 $('elevator-close').onclick=close;$('elevator-dialog').addEventListener('cancel',e=>{e.preventDefault();close()});
 const WHITE_COL=new THREE.Color('#ffffff');
 function tick(dt,{night,festival,time=0,showTime=0}){
  const show=night||festival,pal=sampleLujiazuiPalette(time,{festival,showTime});
  material.color.copy(pal.shanghai);
  shanghaiFaceMat.color.copy(pal.shanghai);
  jinmaoFaceMat.color.copy(pal.jinmao);
  jinmaoSpireMat.color.copy(pal.jinmao).lerp(WHITE_COL,.26);
  swfcFaceMat.color.copy(pal.swfc);
  swfcRimMat.color.copy(pal.swfcRim);
  for(let i=0;i<lines.length;i++)lines[i].visible=show;
  for(let i=0;i<cityLights.length;i++)cityLights[i].visible=show;
  halo.visible=show;halo.material.color.copy(pal.shanghai);
  const elevator=currentElevator(),prompt=$('skyline-prompt');updateHudHidden(prompt,!elevator);if(elevator)updateHudText(prompt,near(LANDMARKS.skyDeck)?'V 选择楼层 · P 开伞 / 收伞 · 走向平台边缘滑翔':'V 乘坐'+elevator.name+'观光电梯');
 }
 return {use,close,tick,lines,cityLights,isPanelOpen:()=>panel,serialize:()=>({visited}),restore:d=>{visited=!!d?.visited}};
}
