import {createWorldCaption} from './world-caption.js';
import * as THREE from './three.module.js';
import {LANDMARKS,SHANGHAI,towerProfile} from './world.js';
import {CITY,BRIDGES,riverEastEdge} from './shanghai-map.js';
import {ALL_BUILDINGS} from './city-layout.js';
import {buildingStyle,buildingSection,facadeRuns} from './city-architecture.js';
import {nanpuSurfaceAt,NANPU_PYLONS,NANPU_LEGS} from './bridge-road.js';
import {batchMeshes} from './mesh-batch.js';
import {updateHudHidden,updateHudText} from './hud-text.js';
import {
 getJinMaoNightTexture,getSwfcNightTexture,getShanghaiTowerNightTexture,
 getShanghaiTowerDayTexture,getJinMaoDayTexture,getSwfcDayTexture,getPudongDayGlassTexture
} from './shanghai-textures.js';
import {sampleLujiazuiPalette} from './lujiazui-show-palette.js';
const $=id=>document.getElementById(id);
// The at-grade Nanpu approaches meet streets and must not carry floating rails.
export function bridgeRailSegmentAllowed(bridge,a,b){return bridge.id!=='nanpu'||Math.min(a.x,b.x)>=136&&Math.max(a.x,b.x)<=275;}
export function createSkyline({scene,getPos,notify,pause,resume,teleport,grantGlider,onProgress,onEvent=()=>{},lookAt=()=>{}}){
 let panel=false,visited=false;const lines=[];
 // Calibrated PBR MeshStandardMaterial: metalness 0.24, roughness 0.58, envMapIntensity 0.22 — grounded dark-steel realism + bright 10AM sun contrast!
 const material=new THREE.MeshBasicMaterial({color:'#e6f3ff',fog:false});
 const shanghaiFaceMat=new THREE.MeshBasicMaterial({color:'#e6f3ff',map:getShanghaiTowerNightTexture(),fog:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4});
 const shanghaiDayMat=new THREE.MeshStandardMaterial({color:'#c4d2de',map:getShanghaiTowerDayTexture(),roughness:.48,metalness:.32,envMapIntensity:.20,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4});
 const jinmaoFaceMat=new THREE.MeshBasicMaterial({color:'#ffd369',map:getJinMaoNightTexture(),fog:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-6});
 const jinmaoDayMat=new THREE.MeshStandardMaterial({color:'#ccd4dc',map:getJinMaoDayTexture(),roughness:.48,metalness:.32,envMapIntensity:.20,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-6});
 const jinmaoSpireMat=new THREE.MeshBasicMaterial({color:'#ffe49a',fog:false});
 const jinmaoSpireDayMat=new THREE.MeshStandardMaterial({color:'#bfc8d0',roughness:.48,metalness:.32,envMapIntensity:.20});
 const swfcFaceMat=new THREE.MeshBasicMaterial({color:'#3ba8ff',map:getSwfcNightTexture(),fog:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4});
 const swfcDayMat=new THREE.MeshStandardMaterial({color:'#b4c6d6',map:getSwfcDayTexture(),roughness:.46,metalness:.34,envMapIntensity:.20,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4});
 const swfcRimMat=new THREE.MeshBasicMaterial({color:'#66ccff',fog:false});
 const swfcRimDayMat=new THREE.MeshStandardMaterial({color:'#a4b4c2',roughness:.50,metalness:.30,envMapIntensity:.20});
 const haloNightMat=new THREE.MeshBasicMaterial({color:'#f0f9ff',fog:false});
 const haloDayMat=new THREE.MeshStandardMaterial({color:'#aebcc8',roughness:.50,metalness:.30,envMapIntensity:.20});
 const daySwaps=[],dayOnlyNodes=[];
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

 // 1. Shanghai Tower (上海中心): 9 stepped rotational spiral segments (阶梯式旋转分段螺旋体) + slanted open crown!
 {
  const posArr=[],uvArr=[],idxArr=[],segs=18,tiers=9;
  const crownTopAt=a=>143.6+Math.cos(a-.55)*2.8;
  for(let ti=0;ti<tiers;ti++){
   const t0=ti/tiers,t1=(ti+1)/tiers;
   // Each stepped tier rotates +13° (0.227 rad) to create unmistakable physical stepped helical facets!
   const twist=ti*.227;
   const stepInset=ti*.14;
   for(let i=0;i<segs;i++){
    const a0=i/segs*Math.PI*2+twist,a1=(i+1)/segs*Math.PI*2+twist;
    const top0=crownTopAt(a0),top1=crownTopAt(a1);
    const y00=28+(top0-28)*t0,y01=28+(top0-28)*t1;
    const y10=28+(top1-28)*t0,y11=28+(top1-28)*t1;
    const r00=towerProfile(Math.min(134,y00),a0)+.95-stepInset*.32;
    const r10=towerProfile(Math.min(134,y10),a1)+.95-stepInset*.32;
    const r01=towerProfile(Math.min(134,y01),a0)+.88-stepInset*.32;
    const r11=towerProfile(Math.min(134,y11),a1)+.88-stepInset*.32;
    pushQuad(posArr,uvArr,idxArr,
     [SHANGHAI.x+Math.cos(a1)*r10,y10,SHANGHAI.z+Math.sin(a1)*r10],
     [SHANGHAI.x+Math.cos(a0)*r00,y00,SHANGHAI.z+Math.sin(a0)*r00],
     [SHANGHAI.x+Math.cos(a0)*r01,y01,SHANGHAI.z+Math.sin(a0)*r01],
     [SHANGHAI.x+Math.cos(a1)*r11,y11,SHANGHAI.z+Math.sin(a1)*r11],
     (i+1)/segs*2,i/segs*2,t0,t1);
   }
  }
  const shanghaiShell=buildIndexedMesh(posArr,uvArr,idxArr,shanghaiDayMat,'skyline-shanghai-shell');
  shanghaiShell.castShadow=true;shanghaiShell.receiveShadow=true;
  scene.add(shanghaiShell);daySwaps.push([shanghaiShell,shanghaiDayMat,shanghaiFaceMat]);

  // Protruding metallic refuge-floor collar rings between the 9 stepped spiral tiers (daytime only so night light show stays clean!)
  const shCollarGroup=new THREE.Group();
  const shCollarMat=new THREE.MeshStandardMaterial({color:'#aab8c4',roughness:.60,metalness:.22,envMapIntensity:.22});
  for(let ti=1;ti<tiers;ti++){
   const yy=28+ti*(110/tiers),rad=towerProfile(yy,0)+1.02-ti*.045;
   const rM=new THREE.Mesh(new THREE.CylinderGeometry(rad,rad,.55,18),shCollarMat);
   rM.position.set(SHANGHAI.x,yy,SHANGHAI.z);shCollarGroup.add(rM);
  }
  for(const m of batchMeshes(shCollarGroup,[...shCollarGroup.children],'skyline-shanghai-collars',null,false,0)){m.userData.range=360;m.matrixAutoUpdate=false;scene.add(m);dayOnlyNodes.push(m);}
 }
 const halo=new THREE.Mesh(new THREE.TorusGeometry(5.2,.18,5,40),haloDayMat);halo.rotation.set(Math.PI/2+.22,0,-.15);halo.position.set(SHANGHAI.x,143.6,SHANGHAI.z);halo.userData.range=340;halo.updateMatrix();halo.matrixAutoUpdate=false;scene.add(halo);
 daySwaps.push([halo,haloDayMat,haloNightMat]);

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
  const jinmaoShell=buildIndexedMesh(posArr,uvArr,idxArr,jinmaoDayMat,'skyline-jinmao-shell');
  scene.add(jinmaoShell);daySwaps.push([jinmaoShell,jinmaoDayMat,jinmaoFaceMat]);

  const spireGroup=new THREE.Group();
  for(const [cy,cr,ch] of [[95.8,3.6,1.4],[97.2,2.7,1.4],[98.6,1.8,1.3],[99.8,1.0,1.2]]){
   const m=new THREE.Mesh(new THREE.CylinderGeometry(cr*.86,cr,ch,8),jinmaoSpireDayMat);
   m.position.set(CITY.jinmao.x,cy,CITY.jinmao.z);m.userData.range=340;spireGroup.add(m);
  }
  rod([CITY.jinmao.x,99.5,CITY.jinmao.z],[CITY.jinmao.x,103.5,CITY.jinmao.z],.24,jinmaoSpireDayMat,spireGroup);
  for(const m of batchMeshes(spireGroup,[...spireGroup.children],'skyline-jinmao-spire',null,false,0)){m.userData.range=340;m.matrixAutoUpdate=false;scene.add(m);daySwaps.push([m,jinmaoSpireDayMat,jinmaoSpireMat]);}
 }

 // 3. SWFC (环球金融中心): continuous smooth trapezoidal chisel taper + widened inverted-trapezoid sky portal (削弱方盒子感!)
 {
  const posArr=[],uvArr=[],idxArr=[];
  const swfcHalf=y=>{
   const t=Math.max(0,Math.min(1,(y-26)/85.6));
   // Smooth continuous chisel taper strictly outside voxel core (zero green voxel bleed!)
   return {x:8.18-t*2.75,z:9.88-t*3.15};
  };
  const cx=CITY.swfc.x,cz=CITY.swfc.z;
  // Main continuous smoothly tapering shaft below the opening (y=26..95.6)
  for(const [y0,y1] of [[26,44],[44,62],[62,79],[79,95.6]]){
   const h0=swfcHalf(y0),h1=swfcHalf(y1),v0=(y0-26)/85.6,v1=(y1-26)/85.6;
   // West (-X) facing The Bund
   pushQuad(posArr,uvArr,idxArr,[cx-h0.x,y0,cz-h0.z],[cx-h0.x,y0,cz+h0.z],[cx-h1.x,y1,cz+h1.z],[cx-h1.x,y1,cz-h1.z],0,1,v0,v1);
   // East (+X)
   pushQuad(posArr,uvArr,idxArr,[cx+h0.x,y0,cz+h0.z],[cx+h0.x,y0,cz-h0.z],[cx+h1.x,y1,cz-h1.z],[cx+h1.x,y1,cz+h1.z],0,1,v0,v1);
   // North (-Z)
   pushQuad(posArr,uvArr,idxArr,[cx+h0.x,y0,cz-h0.z],[cx-h0.x,y0,cz-h0.z],[cx-h1.x,y1,cz-h1.z],[cx+h1.x,y1,cz-h1.z],0,1,v0,v1);
   // South (+Z)
   pushQuad(posArr,uvArr,idxArr,[cx-h0.x,y0,cz+h0.z],[cx+h0.x,y0,cz+h0.z],[cx+h1.x,y1,cz+h1.z],[cx-h1.x,y1,cz+h1.z],0,1,v0,v1);
  }
  // Crown left/right piers framing the widened inverted-trapezoid sky portal (y=95.6..108.6) + sleek top bridge (y=108.6..111.8)
  const hBot=swfcHalf(95.6),hMid=swfcHalf(108.6),hTop=swfcHalf(111.8);
  const openBot=3.95,openTop=5.15; // Widened inverted-trapezoid aperture!
  for(const xSign of [-1,1]){
   const xB=cx+xSign*hBot.x,xM=cx+xSign*hMid.x,xT=cx+xSign*hTop.x;
   const v0=(95.6-26)/85.6,v1=(108.6-26)/85.6,v2=1;
   if(xSign<0){
    pushQuad(posArr,uvArr,idxArr,[xB,95.6,cz-hBot.z],[xB,95.6,cz-openBot],[xM,108.6,cz-openTop],[xM,108.6,cz-hMid.z],0,.22,v0,v1);
    pushQuad(posArr,uvArr,idxArr,[xB,95.6,cz+openBot],[xB,95.6,cz+hBot.z],[xM,108.6,cz+hMid.z],[xM,108.6,cz+openTop],.78,1,v0,v1);
    pushQuad(posArr,uvArr,idxArr,[xM,108.6,cz-hMid.z],[xM,108.6,cz+hMid.z],[xT,111.8,cz+hTop.z],[xT,111.8,cz-hTop.z],0,1,v1,v2);
   }else{
    pushQuad(posArr,uvArr,idxArr,[xB,95.6,cz-openBot],[xB,95.6,cz-hBot.z],[xM,108.6,cz-hMid.z],[xM,108.6,cz-openTop],0,.22,v0,v1);
    pushQuad(posArr,uvArr,idxArr,[xB,95.6,cz+hBot.z],[xB,95.6,cz+openBot],[xM,108.6,cz+openTop],[xM,108.6,cz+hMid.z],.78,1,v0,v1);
    pushQuad(posArr,uvArr,idxArr,[xM,108.6,cz+hMid.z],[xM,108.6,cz-hMid.z],[xT,111.8,cz-hTop.z],[xT,111.8,cz+hTop.z],0,1,v1,v2);
   }
  }
  pushQuad(posArr,uvArr,idxArr,[cx+hBot.x,95.6,cz-hBot.z],[cx-hBot.x,95.6,cz-hBot.z],[cx-hTop.x,111.8,cz-hTop.z],[cx+hTop.x,111.8,cz-hTop.z],0,1,(95.6-26)/85.6,1);
  pushQuad(posArr,uvArr,idxArr,[cx-hBot.x,95.6,cz+hBot.z],[cx+hBot.x,95.6,cz+hBot.z],[cx+hTop.x,111.8,cz+hTop.z],[cx-hTop.x,111.8,cz+hTop.z],0,1,(95.6-26)/85.6,1);
  const swfcShell=buildIndexedMesh(posArr,uvArr,idxArr,swfcDayMat,'skyline-swfc-shell');
  scene.add(swfcShell);daySwaps.push([swfcShell,swfcDayMat,swfcFaceMat]);

  const rimGroup=new THREE.Group();
  for(const side of [-1,1]){
   const xB=cx+side*(hBot.x+.06),xM=cx+side*(hMid.x+.06),xT=cx+side*(hTop.x+.06);
   rod([xT,111.8,cz-hTop.z],[xT,111.8,cz+hTop.z],.14,swfcRimDayMat,rimGroup);
   rod([xM,108.6,cz-openTop],[xM,108.6,cz+openTop],.13,swfcRimDayMat,rimGroup);
   rod([xB,95.6,cz-openBot],[xB,95.6,cz+openBot],.13,swfcRimDayMat,rimGroup);
   rod([xB,95.6,cz-openBot],[xM,108.6,cz-openTop],.13,swfcRimDayMat,rimGroup);
   rod([xB,95.6,cz+openBot],[xM,108.6,cz+openTop],.13,swfcRimDayMat,rimGroup);
   for(const zSide of [-1,1])rod([xB,95.6,cz+zSide*hBot.z],[xT,111.8,cz+zSide*hTop.z],.13,swfcRimDayMat,rimGroup);
  }
  for(const m of batchMeshes(rimGroup,[...rimGroup.children],'skyline-swfc-rim',null,false,0)){m.userData.range=340;m.matrixAutoUpdate=false;scene.add(m);daySwaps.push([m,swfcRimDayMat,swfcRimMat]);}
 }

 // 3b. Pudong Full Skyline — Exact Real-Photo Building-by-Building Palette Match (ONLY ONE white grid building in center!)
 const dayRiverfrontGroup=new THREE.Group();
 dayRiverfrontGroup.name='lujiazui-day-curtain-walls';
 dayRiverfrontGroup.matrixAutoUpdate=false;
 {
  const glassMats={
   'glass-sky':new THREE.MeshStandardMaterial({color:'#c4d2de',map:getPudongDayGlassTexture('glass-sky'),roughness:.46,metalness:.32,envMapIntensity:.20,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),
   'steel-teal':new THREE.MeshStandardMaterial({color:'#b4ccd4',map:getPudongDayGlassTexture('steel-teal'),roughness:.48,metalness:.34,envMapIntensity:.20,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),
   'steel-slate':new THREE.MeshStandardMaterial({color:'#bac8d6',map:getPudongDayGlassTexture('steel-slate'),roughness:.48,metalness:.34,envMapIntensity:.20,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),
   'steel-dark':new THREE.MeshStandardMaterial({color:'#b0becb',map:getPudongDayGlassTexture('steel-dark'),roughness:.50,metalness:.34,envMapIntensity:.18,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),
   'stone-white':new THREE.MeshStandardMaterial({color:'#cfd4da',map:getPudongDayGlassTexture('stone-white'),roughness:.72,metalness:.08,envMapIntensity:.18,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),
   'stone-cream':new THREE.MeshStandardMaterial({color:'#ccc6bc',map:getPudongDayGlassTexture('stone-cream'),roughness:.74,metalness:.08,envMapIntensity:.18,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),
   'warm-gold':new THREE.MeshStandardMaterial({color:'#d0be88',map:getPudongDayGlassTexture('warm-gold'),roughness:.46,metalness:.34,envMapIntensity:.22,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),
   'warm-bronze':new THREE.MeshStandardMaterial({color:'#c2b0a0',map:getPudongDayGlassTexture('warm-bronze'),roughness:.64,metalness:.18,envMapIntensity:.18,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4})
  };
  const buckets={'glass-sky':{p:[],u:[],i:[]},'steel-teal':{p:[],u:[],i:[]},'steel-slate':{p:[],u:[],i:[]},'steel-dark':{p:[],u:[],i:[]},'stone-white':{p:[],u:[],i:[]},'stone-cream':{p:[],u:[],i:[]},'warm-gold':{p:[],u:[],i:[]},'warm-bronze':{p:[],u:[],i:[]}};
  const ribGroup=new THREE.Group(),roofGroup=new THREE.Group(),aoGroup=new THREE.Group();
  const ribMat=new THREE.MeshStandardMaterial({color:'#94a0ac',roughness:.58,metalness:.26,envMapIntensity:.20});
  const roofMat=new THREE.MeshStandardMaterial({color:'#48525c',roughness:.76,metalness:.12,envMapIntensity:.18});
  const aoMat=new THREE.MeshLambertMaterial({color:'#2c3846'});
  const boxG=new THREE.BoxGeometry(1,1,1);
  const addBox=(grp,m,x,y,z,sx,sy,sz)=>{const o=new THREE.Mesh(boxG,m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);grp.add(o);};

  // Exact building-by-building assignment matching real Lujiazui daytime photo:
  // ONLY ONE white grid building in front-center (pudong-infill-tight-146-76), flanked by sky-silver IFC glass, emerald-teal Mirae Asset, warm-tan Shangri-La, and bright champagne-gold Aurora Plaza!
  const riverfrontEast=ALL_BUILDINGS.filter(b=>b.bank==='east'&&b.x<305&&b.z>-125&&b.z<195&&!['convention','mall'].includes(b.kind));
  for(let idx=0;idx<riverfrontEast.length;idx++){
   const b=riverfrontEast[idx],s=buildingStyle(b);
   if(!s.modern||s.height<16)continue;
   const slot=(idx*7+(s.seed&31))%10;
   let tone;
   if(b.id==='pudong-infill-tight-146-76')tone='stone-white';                                  // THE ONE white grid building in front-center!
   else if(b.id==='aurora'||b.kind==='gold')tone='warm-gold';                                  // Iconic champagne-gold Aurora Plaza (震旦)!
   else if(b.id==='pudong-infill-tight-146-58')tone='stone-cream';                             // Stepped cream stone next to Convention Center!
   else if(b.id==='pudong-infill-tight-146-67'||b.id==='shangrila-river'||b.id==='shangrila-grand'||b.id==='pudong-infill-tight-155-94'||b.id==='pudong-infill-tight-164-94')tone='warm-bronze'; // Warm bronze & Shangri-La tan!
   else if(b.id==='pudong-infill-tight-155-76'||b.id==='pudong-infill-tight-146-85'||b.id==='pudong-infill-tight-155-58'||b.id==='pudong-infill-tight-164-58'||b.id==='ifc-north'||b.id==='ifc-south'||b.id==='hsbc-pudong')tone='glass-sky'; // Bright reflective sky-silver IFC & center glass!
   else if(b.id==='pudong-infill-tight-155-85'||b.id==='pudong-infill-174-89'||b.id==='bocom')tone='steel-teal'; // Emerald-teal glass below Shanghai Tower (Mirae Asset)!
   else if(b.id==='citi'||b.id==='bea'||b.id==='north-finance')tone='steel-slate';             // Crisp steel-blue bank towers!
   else if(b.z<=10)tone=slot<5?'glass-sky':'steel-slate';                                      // Harmonious cool silver-blue & steel-slate for far-left cluster!
   else if(slot<4)tone='glass-sky';
   else if(slot<7)tone='steel-slate';
   else if(slot<9)tone='steel-dark';
   else tone='warm-bronze';
   const bk=buckets[tone];
   // Base AO seam band grounding tower into its stone podium!
   const qBase=buildingSection(b,s,5);
   addBox(aoGroup,aoMat,b.x+.5,31.05,b.z+.5,qBase.rx*2+1.24,.45,qBase.rz*2+1.24);
   // Uniform pixel density UV scale (1 tile = 8m = 64px -> 8px/m matching voxel terrain density!)
   let lv=5;
   while(lv<s.height){
    const q=buildingSection(b,s,lv);
    let lv1=lv+1;
    while(lv1<s.height){
     const qn=buildingSection(b,s,lv1);
     if(qn.rx!==q.rx||qn.rz!==q.rz||qn.cut!==q.cut||qn.notch!==q.notch)break;
     lv1++;
    }
    const y0=26+lv,y1=26+lv1,vSpan=(lv1-lv)/8;
    for(const f of facadeRuns(q)){
     const hw=f.width*.5+.04,ox=b.x+.5+f.xx+(f.axis==='x'?f.side*.06:0),oz=b.z+.5+f.zz+(f.axis==='z'?f.side*.06:0);
     const uSpan=f.width/8;
     if(f.axis==='x'){
      if(f.side>0)pushQuad(bk.p,bk.u,bk.i,[ox,y0,oz+hw],[ox,y0,oz-hw],[ox,y1,oz-hw],[ox,y1,oz+hw],0,uSpan,0,vSpan);
      else pushQuad(bk.p,bk.u,bk.i,[ox,y0,oz-hw],[ox,y0,oz+hw],[ox,y1,oz+hw],[ox,y1,oz-hw],0,uSpan,0,vSpan);
     }else{
      if(f.side>0)pushQuad(bk.p,bk.u,bk.i,[ox-hw,y0,oz],[ox+hw,y0,oz],[ox+hw,y1,oz],[ox-hw,y1,oz],0,uSpan,0,vSpan);
      else pushQuad(bk.p,bk.u,bk.i,[ox+hw,y0,oz],[ox-hw,y0,oz],[ox-hw,y1,oz],[ox+hw,y1,oz],0,uSpan,0,vSpan);
     }
    }
    // Real 3D protruding corner vertical pilasters & horizontal setback belt ledges!
    const hSeg=y1-y0,yMid=(y0+y1)*.5;
    for(const sx of [-1,1])for(const sz of [-1,1]){
     addBox(ribGroup,ribMat,b.x+.5+sx*(q.rx+.45),yMid,b.z+.5+sz*(q.rz+.45),.38,hSeg,.38);
    }
    addBox(ribGroup,ribMat,b.x+.5,y1-.15,b.z+.5,q.rx*2+1.38,.36,q.rz*2+1.38);
    lv=lv1;
   }
   // Solid medium-dark grey (#5b6774) full rooftop parapet + tall mechanical penthouse cleanly enclosing ALL dark voxel roof blocks (ZERO pure-black roofs!)
   const qTop=buildingSection(b,s,s.height-1),topY=26+s.height;
   const rw=qTop.rx*2+1.65,rd=qTop.rz*2+1.65;
   addBox(roofGroup,roofMat,b.x+.5,topY+1.30,b.z+.5,rw,2.60,rd);
   addBox(roofGroup,roofMat,b.x+.5,topY+3.35,b.z+.5,rw*.82,2.40,rd*.82);
   if(s.height>=28){
    addBox(ribGroup,ribMat,b.x+.5-rw*.16,topY+4.8,b.z+.5,.20,4.8,.20);
    if(s.seed%2===0)addBox(ribGroup,ribMat,b.x+.5+rw*.16,topY+4.0,b.z+.5,.16,3.4,.16);
   }
   // Iconic daytime rooftop golden crown + physical non-emissive red "震旦" architectural sign blending seamlessly into champagne-gold facade (night switches to lit LED!)
   if(b.id==='aurora'&&typeof document!=='undefined'&&document.createElement){
    const c=document.createElement('canvas');c.width=256;c.height=96;
    const ctx=c.getContext('2d');
    ctx.fillStyle='#b89e5e';ctx.fillRect(0,0,256,96);
    ctx.fillStyle='#967e48';ctx.fillRect(0,0,256,6);ctx.fillRect(0,90,256,6);
    ctx.fillStyle='#9c1e1a';ctx.font='bold 64px "Microsoft YaHei","SimHei",sans-serif';
    ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('震 旦',128,50);
    const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.magFilter=THREE.NearestFilter;t.minFilter=THREE.NearestFilter;
    const crownBox=new THREE.Mesh(new THREE.BoxGeometry(rw+.3,5.2,rd+.3),new THREE.MeshStandardMaterial({color:'#c2ae7a',roughness:.52,metalness:.28,envMapIntensity:.22}));
    crownBox.position.set(b.x+.5,topY+2.6,b.z+.5);crownBox.userData.range=420;crownBox.updateMatrix();crownBox.matrixAutoUpdate=false;
    dayRiverfrontGroup.add(crownBox);
    const signM=new THREE.Mesh(new THREE.PlaneGeometry(qTop.rz*1.95,4.8),new THREE.MeshStandardMaterial({map:t,color:'#d4c6a4',roughness:.58,metalness:.20,envMapIntensity:.20,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4}));
    signM.position.set(b.x+.5-qTop.rx-1.08,topY+2.6,b.z+.5);
    signM.rotation.y=-Math.PI/2;signM.userData.range=420;signM.updateMatrix();signM.matrixAutoUpdate=false;
    dayRiverfrontGroup.add(signM);
   }
  }
  for(const [tone,bk] of Object.entries(buckets)){
   if(!bk.i.length)continue;
   const m=buildIndexedMesh(bk.p,bk.u,bk.i,glassMats[tone],`lujiazui-day-glass-${tone}`);
   m.userData.range=420;m.castShadow=true;m.receiveShadow=true;
   dayRiverfrontGroup.add(m);
  }
  for(const m of batchMeshes(ribGroup,[...ribGroup.children],'lujiazui-day-ribs',null,false,0)){m.userData.range=420;m.matrixAutoUpdate=false;dayRiverfrontGroup.add(m);}
  for(const m of batchMeshes(roofGroup,[...roofGroup.children],'lujiazui-day-rooftops',null,false,0)){m.userData.range=420;m.matrixAutoUpdate=false;dayRiverfrontGroup.add(m);}
  for(const m of batchMeshes(aoGroup,[...aoGroup.children],'lujiazui-day-ao',null,false,0)){m.userData.range=420;m.matrixAutoUpdate=false;dayRiverfrontGroup.add(m);}
  scene.add(dayRiverfrontGroup);
 }

 // 3c. Clean Pudong Waterfront Promenade Handrail + Low Voxel Greenery Transition Belt (滨江护栏 + 低矮体素绿植过渡带!)
 {
  const railGroup=new THREE.Group(),greenGroup=new THREE.Group();
  const railMat=new THREE.MeshStandardMaterial({color:'#b8c2ca',roughness:.62,metalness:.15,envMapIntensity:.28});
  const postMat=new THREE.MeshStandardMaterial({color:'#5a626a',roughness:.70,metalness:.15,envMapIntensity:.26});
  const hedgeMat=new THREE.MeshLambertMaterial({color:'#43743c'});
  const canopyMat=new THREE.MeshLambertMaterial({color:'#528c46'});
  const trunkMat=new THREE.MeshLambertMaterial({color:'#6e4c30'});
  const boxG=new THREE.BoxGeometry(1,1,1);
  for(let z=12;z<=126;z+=6){
   const rx=Math.ceil(riverEastEdge(z))+1.4;
   const post=new THREE.Mesh(boxG,postMat);post.position.set(rx,26.55,z);post.scale.set(.14,1.05,.14);railGroup.add(post);
   if(z<126){
    const rxNext=Math.ceil(riverEastEdge(z+6))+1.4;
    rod([rx,26.98,z],[rxNext,26.98,z+6],.055,railMat,railGroup);
    rod([rx,26.56,z],[rxNext,26.56,z+6],.035,postMat,railGroup);
   }
   // Low voxel hedge & occasional compact voxel tree tucked neatly behind the waterfront promenade rail!
   const gx=rx+3.2;
   const hedge=new THREE.Mesh(boxG,hedgeMat);hedge.position.set(gx,26.45,z);hedge.scale.set(1.2,.9,3.8);greenGroup.add(hedge);
   if(z%12===0){
    const tr=new THREE.Mesh(boxG,trunkMat);tr.position.set(gx+1.4,27.2,z);tr.scale.set(.5,2.4,.5);greenGroup.add(tr);
    const cn=new THREE.Mesh(boxG,canopyMat);cn.position.set(gx+1.4,29.1,z);cn.scale.set(2.4,2.0,2.4);greenGroup.add(cn);
   }
  }
  for(const m of batchMeshes(railGroup,[...railGroup.children],'pudong-embankment-rail',null,false,0)){m.userData.range=260;m.matrixAutoUpdate=false;scene.add(m);}
  for(const m of batchMeshes(greenGroup,[...greenGroup.children],'pudong-embankment-greenery',null,false,0)){m.userData.range=260;m.matrixAutoUpdate=false;scene.add(m);}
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
 let lastShow=null;
 function tick(dt,{night,festival,time=0,showTime=0}){
  const show=Boolean(night||festival),pal=sampleLujiazuiPalette(time,{festival,showTime});
  material.color.copy(pal.shanghai);
  if(show){
   shanghaiFaceMat.color.copy(pal.shanghai);
   jinmaoFaceMat.color.copy(pal.jinmao);
   jinmaoSpireMat.color.copy(pal.jinmao).lerp(WHITE_COL,.26);
   swfcFaceMat.color.copy(pal.swfc);
   swfcRimMat.color.copy(pal.swfcRim);
   haloNightMat.color.copy(pal.shanghai);
  }
  if(show!==lastShow){
   lastShow=show;
   for(let i=0;i<daySwaps.length;i++){const [mesh,dayM,nightM]=daySwaps[i];mesh.material=show?nightM:dayM;}
   for(let i=0;i<dayOnlyNodes.length;i++)dayOnlyNodes[i].visible=!show;
   dayRiverfrontGroup.visible=!show;
   for(let i=0;i<lines.length;i++)lines[i].visible=show;
   for(let i=0;i<cityLights.length;i++)cityLights[i].visible=show;
  }
  const elevator=currentElevator(),prompt=$('skyline-prompt');updateHudHidden(prompt,!elevator);if(elevator)updateHudText(prompt,near(LANDMARKS.skyDeck)?'V 选择楼层 · P 开伞 / 收伞 · 走向平台边缘滑翔':'V 乘坐'+elevator.name+'观光电梯');
 }
 return {use,close,tick,lines,cityLights,isPanelOpen:()=>panel,serialize:()=>({visited}),restore:d=>{visited=!!d?.visited}};
}
