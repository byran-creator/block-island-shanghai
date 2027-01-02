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
 getShanghaiTowerDayTexture,getJinMaoDayTexture,getSwfcDayTexture,getPudongDayGlassTexture,
 getLujiazuiDuskWindowMap
} from './shanghai-textures.js';
import {sampleLujiazuiPalette} from './lujiazui-show-palette.js';
const $=id=>document.getElementById(id);
// The at-grade Nanpu approaches meet streets and must not carry floating rails.
export function bridgeRailSegmentAllowed(bridge,a,b){return bridge.id!=='nanpu'||Math.min(a.x,b.x)>=136&&Math.max(a.x,b.x)<=275;}
export function createSkyline({scene,getPos,notify,pause,resume,teleport,grantGlider,onProgress,onEvent=()=>{},lookAt=()=>{}}){
 let panel=false,visited=false;const lines=[];
 // Calibrated PBR glass & metallic curtain walls: crisp daytime sheen -> vivid golden-sunset & blue-hour envMap reflections + restrained warm dusk office lights!
 const material=new THREE.MeshBasicMaterial({color:'#e6f3ff',fog:false});
 const duskResponsiveMats=[];
 const registerDuskMat=(mat,dayEnv,duskEnv,duskEmissive=0)=>{duskResponsiveMats.push({mat,dayEnv,duskEnv,duskEmissive});return mat;};
 const skylineDuskUniforms={uSkyDusk:{value:0}};
 // Inject subtle world-space dusk sunset specular sweeps + soft filmic shoulder so golden glass NEVER clips lemon-yellow!
 function attachDuskGlazeShader(mat,mode){
  mat.onBeforeCompile=(shader)=>{
   shader.uniforms.uSkyDusk=skylineDuskUniforms.uSkyDusk;
   shader.vertexShader=shader.vertexShader
    .replace('#include <common>','#include <common>\nvarying vec3 vSkyWorldPos;\nvarying vec3 vSkyWorldN;')
    .replace('#include <project_vertex>','#include <project_vertex>\nvSkyWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;\nvSkyWorldN = normalize(mat3(modelMatrix) * objectNormal);');
   const glazeSnippet=mode==='shanghai'?`
    if(uSkyDusk > 0.005){
     vec3 wn = normalize(vSkyWorldN);
     vec3 vw = normalize(cameraPosition - vSkyWorldPos);
     // Broad, silky warm apricot-champagne sunset sweep gliding across Shanghai Tower's sunlit left-front curved belly!
     vec3 sunW = normalize(vec3(-0.90, 0.14, 0.28));
     vec3 hv = normalize(sunW + vw);
     float rawLum = dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114));
     float paneMask = smoothstep(0.04, 0.16, rawLum);
     float curveSpec = pow(max(dot(wn, hv), 0.0), 5.2);
     float westMask = smoothstep(-0.10, -0.76, wn.x);
     float midHeight = exp(-pow((vSkyWorldPos.y - 64.0) / 36.0, 2.0));
     float floorRib = 0.76 + 0.24 * sin(vSkyWorldPos.y * 1.15);
     float glaze = curveSpec * (0.45 + 0.55 * westMask) * midHeight * floorRib * (0.28 + 0.72 * paneMask);
     vec3 warmSweep = vec3(0.95, 0.52, 0.22) * glaze * 0.74 + vec3(1.0, 0.76, 0.44) * pow(glaze, 2.0) * 0.40;
     gl_FragColor.rgb += warmSweep * uSkyDusk;
     gl_FragColor.rgb = mix(gl_FragColor.rgb, gl_FragColor.rgb / (vec3(1.0) + max(gl_FragColor.rgb - vec3(0.84), vec3(0.0)) * 0.95), uSkyDusk * 0.85);
    }
   `:mode==='cool'?`
    if(uSkyDusk > 0.005){
     vec3 wn = normalize(vSkyWorldN);
     vec3 vw = normalize(cameraPosition - vSkyWorldPos);
     vec3 sunW = normalize(vec3(-0.92, 0.14, 0.26));
     vec3 hv = normalize(sunW + vw);
     float westFace = smoothstep(-0.35, -0.90, wn.x);
     float rawLum = dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114));
     float paneMask = smoothstep(0.04, 0.14, rawLum);
     float viewGlow = pow(max(dot(wn, hv), 0.0), 3.6);
     float midY = exp(-pow((vSkyWorldPos.y - 54.0) / 26.0, 2.0));
     float rim = westFace * paneMask * (0.35 + 0.65 * viewGlow) * midY;
     gl_FragColor.rgb += vec3(0.84, 0.46, 0.22) * rim * 0.24 * uSkyDusk;
    }
   `:`
    if(uSkyDusk > 0.005){
     vec3 wn = normalize(vSkyWorldN);
     vec3 vw = normalize(cameraPosition - vSkyWorldPos);
     vec3 sunW = normalize(vec3(-0.92, 0.14, 0.24));
     vec3 hv = normalize(sunW + vw);
     float westFace = smoothstep(-0.25, -0.88, wn.x);
     // Use unlit texture luminance to isolate glass panes from dark bronze mullions & horizontal floor slabs!
     float rawLum = dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114));
     float paneMask = smoothstep(0.055, 0.145, rawLum);
     // Localized mid-lower warm apricot-champagne sunset glare with razor-sharp mullions cutting right through!
     float spotY = exp(-pow((vSkyWorldPos.y - 50.0) / 14.2, 2.0));
     float viewSpec = 0.52 + 0.48 * pow(max(dot(wn, hv), 0.0), 2.8);
     // Keep upper penthouse, base, and dark mullions deeply grounded so the sunset hotspot looks truly glass-like!
     float baseDamp = mix(0.66, 0.90, spotY * westFace) * mix(0.72, 1.0, paneMask);
     gl_FragColor.rgb *= mix(1.0, baseDamp, uSkyDusk);
     float spot = westFace * spotY * viewSpec * (0.10 + 0.90 * paneMask);
     vec3 champagneGlow = vec3(0.95, 0.46, 0.16) * spot * 0.52 + vec3(1.0, 0.72, 0.36) * pow(spot, 2.1) * 0.32;
     gl_FragColor.rgb += champagneGlow * uSkyDusk;
     // Smooth per-channel filmic shoulder eliminates fluorescent lemon-yellow clipping
     vec3 over = max(gl_FragColor.rgb - vec3(0.64), vec3(0.0));
     gl_FragColor.rgb = mix(gl_FragColor.rgb, gl_FragColor.rgb / (vec3(1.0) + over * 1.65), uSkyDusk * 0.94);
    }
   `;
   shader.fragmentShader=shader.fragmentShader
    .replace('#include <common>','#include <common>\nuniform float uSkyDusk;\nvarying vec3 vSkyWorldPos;\nvarying vec3 vSkyWorldN;')
    .replace('#include <dithering_fragment>',glazeSnippet+'\n#include <dithering_fragment>');
  };
  return mat;
 }

 const shanghaiFaceMat=new THREE.MeshBasicMaterial({color:'#e6f3ff',map:getShanghaiTowerNightTexture(),fog:false,polygonOffset:true,polygonOffsetFactor:-5,polygonOffsetUnits:-12});
 const shanghaiDayMat=attachDuskGlazeShader(registerDuskMat(new THREE.MeshStandardMaterial({color:'#a4bed6',map:getShanghaiTowerDayTexture(),emissive:'#ffe2aa',emissiveMap:getLujiazuiDuskWindowMap('shanghai'),emissiveIntensity:0,roughness:.19,metalness:.56,envMapIntensity:.60,polygonOffset:true,polygonOffsetFactor:-5,polygonOffsetUnits:-12}),.60,1.45,.82),'shanghai');
 const jinmaoFaceMat=new THREE.MeshBasicMaterial({color:'#ffd369',map:getJinMaoNightTexture(),fog:false,polygonOffset:true,polygonOffsetFactor:-5,polygonOffsetUnits:-12});
 const jinmaoDayMat=registerDuskMat(new THREE.MeshStandardMaterial({color:'#c6cacf',map:getJinMaoDayTexture(),emissive:'#ffe4ad',emissiveMap:getLujiazuiDuskWindowMap('jinmao'),emissiveIntensity:0,roughness:.24,metalness:.58,envMapIntensity:.55,polygonOffset:true,polygonOffsetFactor:-5,polygonOffsetUnits:-12}),.55,1.42,.52);
 const jinmaoSpireMat=new THREE.MeshBasicMaterial({color:'#ffe49a',fog:false});
 const jinmaoSpireDayMat=registerDuskMat(new THREE.MeshStandardMaterial({color:'#cacdd2',roughness:.28,metalness:.56,envMapIntensity:.55}),.55,1.35,0);
 const swfcFaceMat=new THREE.MeshBasicMaterial({color:'#3ba8ff',map:getSwfcNightTexture(),fog:false,polygonOffset:true,polygonOffsetFactor:-5,polygonOffsetUnits:-12});
 const swfcDayMat=registerDuskMat(new THREE.MeshStandardMaterial({color:'#8aa6c0',map:getSwfcDayTexture(),emissive:'#ffdca0',emissiveMap:getLujiazuiDuskWindowMap('swfc'),emissiveIntensity:0,roughness:.20,metalness:.56,envMapIntensity:.58,polygonOffset:true,polygonOffsetFactor:-5,polygonOffsetUnits:-12}),.58,1.50,.50);
 const swfcRimMat=new THREE.MeshBasicMaterial({color:'#66ccff',fog:false});
 const swfcRimDayMat=registerDuskMat(new THREE.MeshStandardMaterial({color:'#9ab0c6',roughness:.30,metalness:.54,envMapIntensity:.52}),.52,1.32,0);
 const haloNightMat=new THREE.MeshBasicMaterial({color:'#f0f9ff',fog:false});
 const haloDayMat=new THREE.MeshStandardMaterial({color:'#82909e',roughness:.50,metalness:.32,envMapIntensity:.16});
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
  const m=new THREE.Mesh(g,mat);m.name=name;m.renderOrder=1;m.userData.range=340;m.frustumCulled=false;m.matrixAutoUpdate=false;return m;
 }

 // 1. Shanghai Tower (上海中心): Silky smooth-normal shared-vertex helical curtain wall + exact spiral spine seams + dark upper sky-lobby band!
 {
  const posArr=[],uvArr=[],idxArr=[],segs=32,bands=28;
  const crownTopAt=a=>143.8+Math.cos(a-.55)*2.4;
  // Strictly wraps towerProfile(y, a) smoothly with zero double-twist or voxel bleed!
  const helicalRadius=(y,a)=>towerProfile(Math.min(134,y),a)+1.18;
  for(let bi=0;bi<=bands;bi++){
   const t=bi/bands;
   for(let i=0;i<=segs;i++){
    const a=i/segs*Math.PI*2;
    const top=crownTopAt(a);
    const yy=27+(top-27)*t;
    const rr=helicalRadius(yy,a);
    posArr.push(SHANGHAI.x+Math.cos(a)*rr,yy,SHANGHAI.z+Math.sin(a)*rr);
    uvArr.push(i/segs*2+t*.33,t);
   }
  }
  const row=segs+1;
  for(let bi=0;bi<bands;bi++){
   for(let i=0;i<segs;i++){
    const a=bi*row+i,b=a+1,c=(bi+1)*row+i,d=c+1;
    // Outward winding so smooth vertex normals face strictly outward!
    idxArr.push(b,a,c,b,c,d);
   }
  }
  const shanghaiShell=buildIndexedMesh(posArr,uvArr,idxArr,shanghaiDayMat,'skyline-shanghai-shell');
  shanghaiShell.castShadow=true;shanghaiShell.receiveShadow=true;
  scene.add(shanghaiShell);daySwaps.push([shanghaiShell,shanghaiDayMat,shanghaiFaceMat]);

  // Crisp metallic sky-lobby zone collar rings + 3 sweeping helical structural spine seams aligned to towerProfile's exact 120 deg twist!
  const shCollarGroup=new THREE.Group();
  const shCollarMat=registerDuskMat(new THREE.MeshStandardMaterial({color:'#c2d0de',roughness:.30,metalness:.55,envMapIntensity:.55}),.55,1.25,0);
  const shDarkCrownMat=new THREE.MeshStandardMaterial({color:'#1c2b3c',roughness:.24,metalness:.46,envMapIntensity:.75});
  for(let ti=1;ti<9;ti++){
   const t=ti/9,yy=27+t*113;
   const pts=[];
   for(let i=0;i<segs;i++){
    const a=i/segs*Math.PI*2,rr=helicalRadius(yy,a)+.12;
    pts.push([SHANGHAI.x+Math.cos(a)*rr,yy,SHANGHAI.z+Math.sin(a)*rr]);
   }
   for(let i=0;i<segs;i++){
    const p0=new THREE.Vector3(...pts[i]),p1=new THREE.Vector3(...pts[(i+1)%segs]),v=p1.clone().sub(p0);
    const s=new THREE.Mesh(new THREE.BoxGeometry(.22,.42,v.length()+.14),shCollarMat);
    s.position.copy(p0.add(p1).multiplyScalar(.5));
    s.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),v.normalize());
    shCollarGroup.add(s);
   }
  }
  for(let sIdx=0;sIdx<3;sIdx++){
   const baseAngle=sIdx*(Math.PI*2/3)+Math.PI/3;
   for(let k=0;k<24;k++){
    const t0=k/24,t1=(k+1)/24;
    const y0=27+t0*114,y1=27+t1*114;
    const a0=baseAngle+Math.min(1,(y0-26)/110)*(Math.PI*2/3);
    const a1=baseAngle+Math.min(1,(y1-26)/110)*(Math.PI*2/3);
    const r0=helicalRadius(y0,a0)+.18,r1=helicalRadius(y1,a1)+.18;
    const p0=new THREE.Vector3(SHANGHAI.x+Math.cos(a0)*r0,y0,SHANGHAI.z+Math.sin(a0)*r0);
    const p1=new THREE.Vector3(SHANGHAI.x+Math.cos(a1)*r1,y1,SHANGHAI.z+Math.sin(a1)*r1);
    const v=p1.clone().sub(p0);
    const seg=new THREE.Mesh(new THREE.BoxGeometry(.34,v.length()+.18,.34),shCollarMat);
    seg.position.copy(p0.add(p1).multiplyScalar(.5));
    seg.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),v.normalize());
    shCollarGroup.add(seg);
   }
  }
  // Recessed dark panoramic observatory band near the crown matching top profile radius cleanly!
  const crownBand=new THREE.Mesh(new THREE.CylinderGeometry(6.35,6.42,3.2,28),shDarkCrownMat);
  crownBand.position.set(SHANGHAI.x,136.4,SHANGHAI.z);shCollarGroup.add(crownBand);
  for(const m of batchMeshes(shCollarGroup,[...shCollarGroup.children],'skyline-shanghai-collars',null,false,0)){m.userData.range=360;m.matrixAutoUpdate=false;scene.add(m);dayOnlyNodes.push(m);}
 }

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

 // 2. Jin Mao Tower (金茂大厦): Crisp silver-champagne stepped octagonal pagoda strictly outside ALL 45-deg voxel corners (zero voxel bleed / zero moire!)
 {
  const posArr=[],uvArr=[],idxArr=[];
  const octPts=o=>{const c=o*.48;return [[o,-c],[o,c],[c,o],[-c,o],[-o,c],[-o,-c],[-c,-o],[c,-o]];};
  const fluteGroup=new THREE.Group();
  const fluteMat=registerDuskMat(new THREE.MeshStandardMaterial({color:'#d6d7dc',roughness:.28,metalness:.56,envMapIntensity:.56}),.56,1.32,0);
  const fBox=new THREE.BoxGeometry(1,1,1);
  let y=26;
  while(y<95){
   const tierR=yy=>8-Math.floor((yy-26)/73*8)*.75;
   const isC=yy=>yy%9===7||yy%9===8;
   const outerAt=yy=>tierR(yy)+(isC(yy)?2.35:1.58);
   const o=outerAt(y);
   let y1=y+1;
   while(y1<95&&Math.abs(outerAt(y1)-o)<.02)y1++;
   const pts=octPts(o),v0=(y-26)/69,v1=(y1-26)/69;
   const segH=y1-y,yMid=(y+y1)*.5;
   for(let i=0;i<8;i++){
    const a=pts[i],b=pts[(i+1)%8];
    pushQuad(posArr,uvArr,idxArr,
     [CITY.jinmao.x+b[0],y,CITY.jinmao.z+b[1]],
     [CITY.jinmao.x+a[0],y,CITY.jinmao.z+a[1]],
     [CITY.jinmao.x+a[0],y1,CITY.jinmao.z+a[1]],
     [CITY.jinmao.x+b[0],y1,CITY.jinmao.z+b[1]],
     0,1,v0,v1);
    const corner=new THREE.Mesh(fBox,fluteMat);
    const al=Math.hypot(a[0],a[1])||1;
    corner.position.set(CITY.jinmao.x+a[0]+a[0]/al*.22,yMid,CITY.jinmao.z+a[1]+a[1]/al*.22);
    corner.scale.set(.28,segH-.04,.28);
    fluteGroup.add(corner);
   }
   // Crisp horizontal octagonal silver setback cornice cap sealing each stepped pagoda tier cleanly!
   if(isC(y)){
    const cap=new THREE.Mesh(new THREE.CylinderGeometry(o*1.08,o*1.10,.42,8),fluteMat);
    cap.rotation.y=Math.PI/8;
    cap.position.set(CITY.jinmao.x,y1+.05,CITY.jinmao.z);
    fluteGroup.add(cap);
   }
   y=y1;
  }
  const jinmaoShell=buildIndexedMesh(posArr,uvArr,idxArr,jinmaoDayMat,'skyline-jinmao-shell');
  scene.add(jinmaoShell);daySwaps.push([jinmaoShell,jinmaoDayMat,jinmaoFaceMat]);
  for(const m of batchMeshes(fluteGroup,[...fluteGroup.children],'skyline-jinmao-flutes',null,false,0)){m.userData.range=340;m.matrixAutoUpdate=false;scene.add(m);dayOnlyNodes.push(m);}

  const spireGroup=new THREE.Group();
  for(const [cy,cr,ch] of [[95.8,3.95,1.45],[97.2,2.95,1.45],[98.6,1.95,1.35],[99.8,1.10,1.25]]){
   const m=new THREE.Mesh(new THREE.CylinderGeometry(cr*.86,cr,ch,8),jinmaoSpireDayMat);
   m.position.set(CITY.jinmao.x,cy,CITY.jinmao.z);m.userData.range=340;spireGroup.add(m);
  }
  rod([CITY.jinmao.x,99.5,CITY.jinmao.z],[CITY.jinmao.x,104.2,CITY.jinmao.z],.22,jinmaoSpireDayMat,spireGroup);
  for(const m of batchMeshes(spireGroup,[...spireGroup.children],'skyline-jinmao-spire',null,false,0)){m.userData.range=340;m.matrixAutoUpdate=false;scene.add(m);daySwaps.push([m,jinmaoSpireDayMat,jinmaoSpireMat]);}
 }

 // 3. SWFC (环球金融中心): continuous smooth trapezoidal chisel taper + widened unobstructed inverted-trapezoid sky portal
 {
  const posArr=[],uvArr=[],idxArr=[];
  const swfcHalf=y=>{
   const t=Math.max(0,Math.min(1,(y-26)/85.6));
   return {x:8.18-t*2.75,z:9.88-t*3.15};
  };
  const cx=CITY.swfc.x,cz=CITY.swfc.z;
  for(const [y0,y1] of [[26,44],[44,62],[62,79],[79,95.6]]){
   const h0=swfcHalf(y0),h1=swfcHalf(y1),v0=(y0-26)/85.6,v1=(y1-26)/85.6;
   pushQuad(posArr,uvArr,idxArr,[cx-h0.x,y0,cz-h0.z],[cx-h0.x,y0,cz+h0.z],[cx-h1.x,y1,cz+h1.z],[cx-h1.x,y1,cz-h1.z],0,1,v0,v1);
   pushQuad(posArr,uvArr,idxArr,[cx+h0.x,y0,cz+h0.z],[cx+h0.x,y0,cz-h0.z],[cx+h1.x,y1,cz-h1.z],[cx+h1.x,y1,cz+h1.z],0,1,v0,v1);
   pushQuad(posArr,uvArr,idxArr,[cx+h0.x,y0,cz-h0.z],[cx-h0.x,y0,cz-h0.z],[cx-h1.x,y1,cz-h1.z],[cx+h1.x,y1,cz-h1.z],0,1,v0,v1);
   pushQuad(posArr,uvArr,idxArr,[cx-h0.x,y0,cz+h0.z],[cx+h0.x,y0,cz+h0.z],[cx+h1.x,y1,cz+h1.z],[cx-h1.x,y1,cz+h1.z],0,1,v0,v1);
  }
  const hBot=swfcHalf(95.6),hMid=swfcHalf(108.6),hTop=swfcHalf(111.8);
  const openBot=4.05,openTop=5.25;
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

 // 3b. Pudong Full Skyline — Rich Cool-Steel vs Warm-Gold Material Hierarchy + Restrained Warm Dusk Office Glow!
 const dayRiverfrontGroup=new THREE.Group();
 dayRiverfrontGroup.name='lujiazui-day-curtain-walls';
 dayRiverfrontGroup.matrixAutoUpdate=false;
 {
  const mkTone=(tone,color,roughness,metalness,dayEnv,duskEnv,duskEm)=>registerDuskMat(new THREE.MeshStandardMaterial({
   color,map:getPudongDayGlassTexture(tone),
   emissive:'#ffdda2',emissiveMap:getLujiazuiDuskWindowMap(tone),emissiveIntensity:0,
   roughness,metalness,envMapIntensity:dayEnv,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-8
  }),dayEnv,duskEnv,duskEm);
  const glassMats={
   'glass-sky':attachDuskGlazeShader(mkTone('glass-sky','#9eb6cc',.17,.62,.58,1.68,.78),'cool'),
   'steel-teal':attachDuskGlazeShader(mkTone('steel-teal','#86a6b2',.19,.60,.56,1.58,.74),'cool'),
   'steel-slate':attachDuskGlazeShader(mkTone('steel-slate','#8ca2b8',.19,.60,.56,1.60,.76),'cool'),
   'steel-dark':mkTone('steel-dark','#7c92a8',.21,.58,.52,1.48,.70),
   'stone-white':mkTone('stone-white','#9fa4ac',.78,.08,.28,.46,.34),
   'stone-cream':mkTone('stone-cream','#b4aa9c',.74,.10,.30,.54,.40),
   'warm-gold':attachDuskGlazeShader(mkTone('warm-gold','#c8a87e',.24,.48,.56,.88,.54),'gold'),
   'warm-bronze':mkTone('warm-bronze','#9e928a',.36,.42,.44,1.18,.60)
  };
  const buckets={'glass-sky':{p:[],u:[],i:[]},'steel-teal':{p:[],u:[],i:[]},'steel-slate':{p:[],u:[],i:[]},'steel-dark':{p:[],u:[],i:[]},'stone-white':{p:[],u:[],i:[]},'stone-cream':{p:[],u:[],i:[]},'warm-gold':{p:[],u:[],i:[]},'warm-bronze':{p:[],u:[],i:[]}};
  const ribGroup=new THREE.Group(),roofGroup=new THREE.Group(),aoGroup=new THREE.Group(),goldCrownGroup=new THREE.Group();
  const ribMat=registerDuskMat(new THREE.MeshStandardMaterial({color:'#788390',roughness:.48,metalness:.38,envMapIntensity:.40}),.40,.92,0);
  const roofMat=new THREE.MeshStandardMaterial({color:'#4c5866',roughness:.74,metalness:.16,envMapIntensity:.28});
  const aoMat=new THREE.MeshLambertMaterial({color:'#2c3846'});
  const goldTrimMat=registerDuskMat(new THREE.MeshStandardMaterial({color:'#c9b28a',roughness:.30,metalness:.46,envMapIntensity:.52}),.52,.98,0);
  const goldLobbyMat=registerDuskMat(new THREE.MeshStandardMaterial({color:'#6e583e',emissive:'#ffc878',emissiveIntensity:0,roughness:.35,metalness:.18}),.35,.65,1.15);
  const boxG=new THREE.BoxGeometry(1,1,1);
  const addBox=(grp,m,x,y,z,sx,sy,sz)=>{const o=new THREE.Mesh(boxG,m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);grp.add(o);};

  const riverfrontEast=ALL_BUILDINGS.filter(b=>b.bank==='east'&&b.x<305&&b.z>-125&&b.z<195&&!['convention','mall'].includes(b.kind));
  for(let idx=0;idx<riverfrontEast.length;idx++){
   const b=riverfrontEast[idx],s=buildingStyle(b);
   if(!s.modern||s.height<16)continue;
   const slot=(idx*7+(s.seed&31))%10;
   let tone;
   if(b.id==='pudong-infill-tight-146-76')tone='stone-white';
   else if(b.id==='aurora'||b.kind==='gold'||b.id==='pudong-infill-southeast-2')tone='warm-gold';
   else if(b.id==='pudong-infill-tight-146-58')tone='stone-cream';
   else if(b.id==='pudong-infill-tight-146-67'||b.id==='shangrila-river'||b.id==='shangrila-grand'||b.id==='pudong-infill-tight-155-94'||b.id==='pudong-infill-tight-164-94')tone='warm-bronze';
   else if(b.id==='pudong-infill-tight-155-76'||b.id==='pudong-infill-tight-146-85'||b.id==='pudong-infill-tight-155-58'||b.id==='pudong-infill-tight-164-58'||b.id==='ifc-north'||b.id==='ifc-south'||b.id==='hsbc-pudong')tone='glass-sky';
   else if(b.id==='pudong-infill-tight-155-85'||b.id==='pudong-infill-174-89'||b.id==='bocom')tone='steel-teal';
   else if(b.id==='citi'||b.id==='bea'||b.id==='north-finance')tone='steel-slate';
   else if(b.z<=10)tone=slot<5?'glass-sky':'steel-slate';
   else if(slot<4)tone='glass-sky';
   else if(slot<7)tone='steel-slate';
   else if(slot<9)tone='steel-dark';
   else tone='warm-bronze';
   const bk=buckets[tone];
   const isHeroGold=b.id==='pudong-infill-southeast-2';
   const padX=isHeroGold?1.15:0,padZ=isHeroGold?2.35:0;
   const qBase=buildingSection(b,s,5);
   addBox(aoGroup,aoMat,b.x+.5,31.05,b.z+.5,(qBase.rx+padX)*2+1.24,.45,(qBase.rz+padZ)*2+1.24);
   let lv=5;
   while(lv<s.height){
    const q=buildingSection(b,s,lv);
    let lv1=lv+1;
    while(lv1<s.height){
     const qn=buildingSection(b,s,lv1);
     if(qn.rx!==q.rx||qn.rz!==q.rz||qn.cut!==q.cut||qn.notch!==q.notch)break;
     lv1++;
    }
    // Preserve Tomson Riviera's panoramic west suite window at world y=77..80 (lv=51..54) while expanding hero gold silhouette!
    const bands=isHeroGold?[[lv,Math.min(lv1,50)],[Math.max(lv,55),lv1]].filter(([a,c])=>c>a):[[lv,lv1]];
    for(const [b0,b1] of bands){
     const y0=26+b0,y1=26+b1,vSpan=(b1-b0)/8;
     for(const f of facadeRuns(q)){
      const hw=f.width*.5+.04+(f.axis==='x'?padZ:padX);
      const ox=b.x+.5+f.xx+(f.axis==='x'?f.side*(.22+padX):0);
      const oz=b.z+.5+f.zz+(f.axis==='z'?f.side*(.22+padZ):0);
      const uSpan=(hw*2)/8;
      if(f.axis==='x'){
       if(f.side>0)pushQuad(bk.p,bk.u,bk.i,[ox,y0,oz+hw],[ox,y0,oz-hw],[ox,y1,oz-hw],[ox,y1,oz+hw],0,uSpan,0,vSpan);
       else pushQuad(bk.p,bk.u,bk.i,[ox,y0,oz-hw],[ox,y0,oz+hw],[ox,y1,oz+hw],[ox,y1,oz-hw],0,uSpan,0,vSpan);
      }else{
       if(f.side>0)pushQuad(bk.p,bk.u,bk.i,[ox-hw,y0,oz],[ox+hw,y0,oz],[ox+hw,y1,oz],[ox-hw,y1,oz],0,uSpan,0,vSpan);
       else pushQuad(bk.p,bk.u,bk.i,[ox+hw,y0,oz],[ox-hw,y0,oz],[ox-hw,y1,oz],[ox+hw,y1,oz],0,uSpan,0,vSpan);
      }
     }
    }
    const hSeg=lv1-lv,yMid=26+(lv+lv1)*.5;
    const isGold=tone==='warm-gold';
    const rMat=isGold?goldTrimMat:ribMat;
    const rGrp=isGold?goldCrownGroup:ribGroup;
    const erx=q.rx+padX,erz=q.rz+padZ;
    for(const sx of [-1,1])for(const sz of [-1,1]){
     addBox(rGrp,rMat,b.x+.5+sx*(erx+.45),yMid,b.z+.5+sz*(erz+.45),isHeroGold?.72:.40,hSeg,isHeroGold?.72:.40);
    }
    if(isHeroGold){
     // Sleek champagne vertical architectural mullions & horizontal floor bands framing the wide mirror-glass facade
     for(const mz of [-erz*.36,erz*.36])addBox(rGrp,rMat,b.x+.5-erx-.42,yMid,b.z+.5+mz,.26,hSeg,.30);
     for(let fl=lv;fl<lv1;fl+=6)addBox(rGrp,rMat,b.x+.5,26+fl,b.z+.5,erx*2+1.25,.30,erz*2+1.25);
    }
    addBox(rGrp,rMat,b.x+.5,26+lv1-.15,b.z+.5,erx*2+1.38,.36,erz*2+1.38);
    lv=lv1;
   }
   const qTop=buildingSection(b,s,s.height-1),topY=26+s.height;
   const rw=(qTop.rx+padX)*2+1.65,rd=(qTop.rz+padZ)*2+1.65;
   if(isHeroGold){
    // Monumental hollow-framed cantilevered champagne-gold sky-terrace crown (exact match to right hero gold tower in reference!)
    addBox(goldCrownGroup,goldTrimMat,b.x+.5,topY+.55,b.z+.5,rw+1.35,.85,rd+1.45);
    // Glowing recessed inner terrace core (narrower so sky/sunset light passes cleanly through the hollow crown!)
    addBox(goldCrownGroup,goldLobbyMat,b.x+.5+.8,topY+2.9,b.z+.5,rw*.54,3.8,rd*.62);
    // 4 bold architectural corner piers + mid-span frame columns framing the hollow open crown terrace
    for(const sx of [-1,1])for(const sz of [-1,1]){
     addBox(goldCrownGroup,goldTrimMat,b.x+.5+sx*(rw*.49),topY+3.35,b.z+.5+sz*(rd*.49),.92,5.0,.92);
    }
    for(const sz of [-rd*.18,rd*.18])addBox(goldCrownGroup,goldTrimMat,b.x+.5-rw*.49,topY+3.35,b.z+.5+sz,.42,4.8,.42);
    // Crisp wide cantilevered overhanging crown slab catching warm sunset highlight!
    addBox(goldCrownGroup,goldTrimMat,b.x+.5,topY+6.15,b.z+.5,rw+2.35,1.05,rd+2.55);
    addBox(goldCrownGroup,goldTrimMat,b.x+.5,topY+5.45,b.z+.5,rw+1.1,.32,rd+1.2);
   }else if(b.id==='aurora'){
    addBox(goldCrownGroup,goldTrimMat,b.x+.5,topY+.55,b.z+.5,rw+1.1,.75,rd+1.1);
    addBox(goldCrownGroup,goldLobbyMat,b.x+.5,topY+2.45,b.z+.5,rw*.82,3.1,rd*.82);
    for(const sx of [-1,1])for(const sz of [-1,1]){
     addBox(goldCrownGroup,goldTrimMat,b.x+.5+sx*(rw*.48),topY+2.6,b.z+.5+sz*(rd*.48),.62,3.8,.62);
    }
    addBox(goldCrownGroup,goldTrimMat,b.x+.5,topY+4.75,b.z+.5,rw+1.65,.88,rd+1.65);
   }else{
    // Sleek modern architectural parapet & compact recessed penthouse (eliminates bulky dark rooftop hats!)
    addBox(roofGroup,roofMat,b.x+.5,topY+.62,b.z+.5,rw,1.24,rd);
    addBox(roofGroup,roofMat,b.x+.5,topY+1.75,b.z+.5,rw*.62,1.15,rd*.62);
    if(s.height>=32){
     addBox(ribGroup,ribMat,b.x+.5-rw*.16,topY+3.6,b.z+.5,.16,3.8,.16);
     if(s.seed%2===0)addBox(ribGroup,ribMat,b.x+.5+rw*.16,topY+3.0,b.z+.5,.14,2.8,.14);
    }
   }
   if(b.id==='aurora'&&typeof document!=='undefined'&&document.createElement){
    const c=document.createElement('canvas');c.width=256;c.height=96;
    const ctx=c.getContext('2d');
    ctx.fillStyle='#c4aa6a';ctx.fillRect(0,0,256,96);
    ctx.fillStyle='#967e48';ctx.fillRect(0,0,256,6);ctx.fillRect(0,90,256,6);
    ctx.fillStyle='#9c1e1a';ctx.font='bold 64px "Microsoft YaHei","SimHei",sans-serif';
    ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('震 旦',128,50);
    const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.magFilter=THREE.NearestFilter;t.minFilter=THREE.NearestFilter;
    const signM=new THREE.Mesh(new THREE.PlaneGeometry(qTop.rz*1.65,3.2),new THREE.MeshStandardMaterial({map:t,color:'#b8a47c',roughness:.52,metalness:.26,envMapIntensity:.45,polygonOffset:true,polygonOffsetFactor:-8,polygonOffsetUnits:-16}));
    signM.position.set(b.x+.5-qTop.rx-1.18,topY+2.45,b.z+.5);
    signM.rotation.y=-Math.PI/2;signM.renderOrder=2;signM.userData.range=420;signM.updateMatrix();signM.matrixAutoUpdate=false;
    dayRiverfrontGroup.add(signM);
   }
  }
  for(const [tone,bk] of Object.entries(buckets)){
   if(!bk.i.length)continue;
   const m=buildIndexedMesh(bk.p,bk.u,bk.i,glassMats[tone],`lujiazui-day-glass-${tone}`);
   m.renderOrder=1;m.userData.range=420;m.castShadow=true;m.receiveShadow=true;
   dayRiverfrontGroup.add(m);
  }
  for(const m of batchMeshes(ribGroup,[...ribGroup.children],'lujiazui-day-ribs',null,false,0)){m.renderOrder=1;m.userData.range=420;m.matrixAutoUpdate=false;dayRiverfrontGroup.add(m);}
  for(const m of batchMeshes(roofGroup,[...roofGroup.children],'lujiazui-day-rooftops',null,false,0)){m.renderOrder=1;m.userData.range=420;m.matrixAutoUpdate=false;dayRiverfrontGroup.add(m);}
  for(const m of batchMeshes(aoGroup,[...aoGroup.children],'lujiazui-day-ao',null,false,0)){m.renderOrder=1;m.userData.range=420;m.matrixAutoUpdate=false;dayRiverfrontGroup.add(m);}
  for(const m of batchMeshes(goldCrownGroup,[...goldCrownGroup.children],'lujiazui-day-gold-crowns',null,false,0)){m.renderOrder=1;m.userData.range=420;m.matrixAutoUpdate=false;dayRiverfrontGroup.add(m);}
  scene.add(dayRiverfrontGroup);
 }

 // 3c. Ribbed Stone Floodwall Embankment, White Promenade Rail, Lush Multi-Tier Voxel Greenery & Waterfront Glass Exhibition Pavilion!
 {
  const wallGroup=new THREE.Group(),railGroup=new THREE.Group(),greenGroup=new THREE.Group(),pavSolidGroup=new THREE.Group(),pavGlassGroup=new THREE.Group(),pavLightGroup=new THREE.Group();
  const wallBaseMat=new THREE.MeshStandardMaterial({color:'#83807c',roughness:.84,metalness:.06,envMapIntensity:.28});
  const wallWaterlineMat=new THREE.MeshStandardMaterial({color:'#4c4e50',roughness:.88,metalness:.08,envMapIntensity:.22});
  const wallRibMat=new THREE.MeshStandardMaterial({color:'#a6a29c',roughness:.74,metalness:.08,envMapIntensity:.32});
  const copingMat=new THREE.MeshStandardMaterial({color:'#c2beb6',roughness:.68,metalness:.08,envMapIntensity:.35});
  const railMat=new THREE.MeshStandardMaterial({color:'#e4e8ec',roughness:.46,metalness:.20,envMapIntensity:.45});
  const postMat=new THREE.MeshStandardMaterial({color:'#78808a',roughness:.58,metalness:.22,envMapIntensity:.38});
  const hedgeDarkMat=new THREE.MeshLambertMaterial({color:'#243f20'});
  const hedgeMidMat=new THREE.MeshLambertMaterial({color:'#345c2c'});
  const canopyMat=new THREE.MeshLambertMaterial({color:'#447236'});
  const trunkMat=new THREE.MeshLambertMaterial({color:'#5a3c24'});
  const deckWoodMat=new THREE.MeshStandardMaterial({color:'#8a735a',roughness:.76,metalness:.06,envMapIntensity:.28});
  const pavWhiteMat=registerDuskMat(new THREE.MeshStandardMaterial({color:'#dcded9',roughness:.50,metalness:.14,envMapIntensity:.42}),.42,.80,0);
  const pavFrameMat=new THREE.MeshStandardMaterial({color:'#3a434c',roughness:.40,metalness:.52,envMapIntensity:.58});
  const pavDarkIntMat=new THREE.MeshStandardMaterial({color:'#2e343c',roughness:.78,metalness:.12,envMapIntensity:.20});
  const pavGlassMat=registerDuskMat(new THREE.MeshStandardMaterial({color:'#5a96ad',roughness:.08,metalness:.28,envMapIntensity:.88,transparent:true,opacity:.30,depthWrite:false}),.88,1.38,0);
  const pavInteriorMat=registerDuskMat(new THREE.MeshStandardMaterial({color:'#b8844c',emissive:'#ffa23e',emissiveIntensity:.20,roughness:.66,metalness:.06}),.22,.35,1.55);
  const pavLampMat=registerDuskMat(new THREE.MeshStandardMaterial({color:'#ffd694',emissive:'#ffa942',emissiveIntensity:.28,roughness:.36,metalness:.1}),.2,.4,1.88);
  const boxG=new THREE.BoxGeometry(1,1,1);
  const put=(grp,m,x,y,z,sx,sy,sz)=>{const o=new THREE.Mesh(boxG,m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);grp.add(o);return o;};

  // Continuous ribbed stone floodwall (tight 2.2m vertical concrete ribs + waterline patina + granite coping) from z=-6 to z=166
  for(let z=-6;z<=166;z+=2.2){
   const rx=riverEastEdge(z)+.35;
   const rxN=riverEastEdge(z+2.2)+.35;
   const xm=(rx+rxN)*.5;
   const dz=2.3,dx=rxN-rx,segLen=Math.hypot(dx,dz),ang=Math.atan2(dx,dz);
   const face=put(wallGroup,wallBaseMat,xm+.3,24.2,z+1.1,.85,3.6,segLen+.18);
   face.rotation.y=ang;
   const wl=put(wallGroup,wallWaterlineMat,xm+.24,22.45,z+1.1,.96,1.15,segLen+.20);
   wl.rotation.y=ang;
   const cap=put(wallGroup,copingMat,xm+.20,26.08,z+1.1,1.45,.28,segLen+.22);
   cap.rotation.y=ang;
   const rib=put(wallGroup,wallRibMat,rx-.18,24.25,z,.42,3.45,.42);
   rib.rotation.y=ang;
   const inPav=z>=73&&z<=98,inFerry=z>=132&&z<=140;
   if(!inPav&&!inFerry){
    if(Math.round(z/2.2)%2===0)put(railGroup,postMat,rx+.45,26.62,z,.11,.94,.11);
    if(z<166){
     rod([rx+.45,27.02,z],[rxN+.45,27.02,z+2.2],.052,railMat,railGroup);
     rod([rx+.45,26.60,z],[rxN+.45,26.60,z+2.2],.030,postMat,railGroup);
    }
    if(Math.round(z/2.2)%5===0)put(pavLightGroup,pavLampMat,rx+1.05,26.45,z,.24,.52,.24);
   }
   // Organic low voxel shrub belt + clustered voxel trees tucked on left shoreline & flanking Pearl (keeping Pearl tripod & Convention Center facade crystal clear!)
   if(!inPav&&!inFerry&&z>=-4&&z<=156){
    const gx=rx+2.0,stepIdx=Math.round(z/2.2);
    const inConventionFront=z>=57&&z<=72,inPearlCenterFront=z>=35&&z<=49;
    const leftWoodland=z>=-4&&z<=32,flankRight=z>=50&&z<=57;
    // Low crisp green shrub hedge along entire waterfront promenade
    put(greenGroup,stepIdx%2===0?hedgeDarkMat:hedgeMidMat,gx,26.45,z,1.5,0.95,2.2);
    if(!inConventionFront&&!inPearlCenterFront&&(leftWoodland||flankRight)){
     put(greenGroup,stepIdx%3===0?canopyMat:hedgeMidMat,gx+1.3,26.85,z+.3,1.6,1.3,1.8);
     if(stepIdx%2===0){
      const tx=gx+2.4+(stepIdx%3)*.45,th=(stepIdx%3===0?2.6:1.9);
      put(greenGroup,trunkMat,tx,26.0+th*.5,z,.48,th,.48);
      put(greenGroup,hedgeDarkMat,tx,26.1+th+.85,z,2.4,1.7,2.4);
      put(greenGroup,hedgeMidMat,tx-.3,26.2+th+1.75,z+.2,1.6,1.1,1.6);
      if(stepIdx%4===0)put(greenGroup,canopyMat,tx+.4,26.2+th+2.45,z-.2,1.05,.8,1.05);
     }
    }else if(!inConventionFront&&!inPearlCenterFront&&stepIdx%6===0){
     const tx=gx+2.0;
     put(greenGroup,trunkMat,tx,27.0,z,.45,1.8,.45);
     put(greenGroup,hedgeMidMat,tx,28.5,z,2.0,1.5,2.0);
    }
   }
  }

  // Waterfront Modern Glass Exhibition Pavilion & Viewing Platform (滨江亲水玻璃展馆与观景平台, z=73.5..97.5)
  const pavCenterZ=84.8;
  const pavBaseX=riverEastEdge(pavCenterZ)+2.4;
  const pavYaw=Math.atan2(riverEastEdge(95)-riverEastEdge(74),21);
  const pavRoot=new THREE.Group();
  pavRoot.position.set(pavBaseX,26.0,pavCenterZ);
  pavRoot.rotation.y=pavYaw;
  pavRoot.updateMatrixWorld(true);
  const addPav=(grp,m,lx,ly,lz,sx,sy,sz)=>{
   const o=new THREE.Mesh(boxG,m);
   o.position.set(lx,ly,lz);o.scale.set(sx,sy,sz);
   pavRoot.add(o);o.updateMatrixWorld(true);
   const baked=new THREE.Mesh(boxG,m);
   baked.matrix.copy(o.matrixWorld);
   baked.matrix.decompose(baked.position,baked.quaternion,baked.scale);
   grp.add(baked);
  };
  // 1. Cantilevered waterfront stone & warm timber terrace pier (23.6m along shore x 10.2m deep)
  addPav(wallGroup,wallBaseMat,-1.0,-1.8,0,10.6,3.6,23.6);
  addPav(wallGroup,wallWaterlineMat,-1.0,-3.6,0,10.8,1.1,23.8);
  for(let lz=-10.8;lz<=10.8;lz+=2.16)addPav(wallGroup,wallRibMat,-6.4,-1.8,lz,.46,3.5,.44);
  addPav(wallGroup,copingMat,-1.0,.14,0,11.2,.30,24.2);
  addPav(pavSolidGroup,deckWoodMat,-.6,.32,0,10.0,.12,22.6);
  addPav(railGroup,railMat,-6.05,1.02,0,.09,.09,23.2);
  for(let lz=-11.2;lz<=11.2;lz+=2.24)addPav(railGroup,postMat,-6.05,.60,lz,.09,.84,.09);
  for(let lz=-10.0;lz<=10.0;lz+=2.5)addPav(pavLightGroup,pavLampMat,-5.5,.46,lz,.36,.22,.36);

  // 2. Ground-Floor Open Transparent Glass Pavilion (20.2m long x 6.8m deep, warm lit recessed gallery interior!)
  addPav(pavSolidGroup,pavWhiteMat,-.4,4.28,0,8.2,.38,21.2);
  addPav(pavSolidGroup,pavFrameMat,-.4,4.04,0,7.5,.14,20.4);
  addPav(pavSolidGroup,pavDarkIntMat,-.4,.46,0,7.2,.18,19.8);
  // Recessed warm backlit gallery wall + bright interior warm lighting columns & glowing recessed ceiling strips
  addPav(pavLightGroup,pavInteriorMat,2.25,2.25,0,.85,3.4,18.2);
  for(let lz=-7.8;lz<=7.8;lz+=3.9){
   addPav(pavLightGroup,pavLampMat,.4,2.25,lz,.75,3.2,.75);
   addPav(pavLightGroup,pavLampMat,-1.4,3.84,lz,3.2,.12,1.8);
  }
  addPav(pavLightGroup,pavLampMat,-2.7,3.84,0,.42,.10,19.0);
  // Ultra-clear tinted reflective glass curtain wall + slender vertical steel mullions around ALL THREE facades!
  addPav(pavGlassGroup,pavGlassMat,-3.85,2.22,0,.12,3.58,19.6);
  addPav(pavGlassGroup,pavGlassMat,-.4,2.22,-9.8,6.9,3.58,.12);
  addPav(pavGlassGroup,pavGlassMat,-.4,2.22,9.8,6.9,3.58,.12);
  for(let lz=-9.6;lz<=9.61;lz+=1.6){
   addPav(pavSolidGroup,pavFrameMat,-3.90,2.22,lz,.14,3.62,.14);
  }
  for(let lx=-3.6;lx<=2.8;lx+=1.6){
   addPav(pavSolidGroup,pavFrameMat,lx,2.22,-9.84,.14,3.62,.14);
   addPav(pavSolidGroup,pavFrameMat,lx,2.22,9.84,.14,3.62,.14);
  }
  addPav(pavSolidGroup,pavFrameMat,-3.90,.46,0,.20,.14,19.8);
  addPav(pavSolidGroup,pavFrameMat,-.4,.46,-9.84,7.0,.14,.18);
  addPav(pavSolidGroup,pavFrameMat,-.4,.46,9.84,7.0,.14,.18);

  // 3. Second-Floor Open White Pergola Frame (left/north) + Sleek White Cubic Gallery Annex (right/south)
  addPav(pavSolidGroup,pavWhiteMat,-.6,8.20,-3.8,7.0,.34,11.2);
  for(const lx of [-3.7,2.4])for(const lz of [-9.0,-3.8,1.4]){
   addPav(pavSolidGroup,pavWhiteMat,lx,6.25,lz,.28,3.75,.28);
  }
  addPav(pavGlassGroup,pavGlassMat,-4.0,5.02,-3.8,.10,1.22,11.0);
  addPav(pavSolidGroup,pavFrameMat,-4.0,5.64,-3.8,.12,.10,11.1);
  addPav(pavSolidGroup,pavDarkIntMat,.6,5.55,-4.0,2.8,2.2,5.6);
  addPav(pavLightGroup,pavLampMat,-.6,5.55,-4.0,.32,1.8,4.6);
  addPav(pavLightGroup,pavLampMat,-.8,7.94,-3.8,4.2,.10,9.4);
  // White stone gallery cube on right half of upper deck
  addPav(pavSolidGroup,pavWhiteMat,-.2,6.05,5.5,6.4,3.4,6.8);
  addPav(pavGlassGroup,pavGlassMat,-3.45,5.85,5.5,.12,2.2,4.6);
  addPav(pavLightGroup,pavLampMat,-2.4,5.85,5.5,1.0,1.6,3.8);

  for(const [grp,name] of [
   [wallGroup,'pudong-ribbed-floodwall'],[railGroup,'pudong-embankment-rail'],[greenGroup,'pudong-embankment-greenery'],
   [pavSolidGroup,'pudong-waterfront-pavilion-solid'],[pavGlassGroup,'pudong-waterfront-pavilion-glass'],[pavLightGroup,'pudong-waterfront-pavilion-lights']
  ]){
   for(const m of batchMeshes(grp,[...grp.children],name,null,false,0)){m.userData.range=340;m.matrixAutoUpdate=false;scene.add(m);}
  }
 }

 // 4. Light warm-grey dusk atmospheric base mist veils separating foreground/midground/background tower bases (zero daytime/night visibility!)
 let duskMistMat=null;
 const duskMistGroup=new THREE.Group();duskMistGroup.name='lujiazui-dusk-base-mist';duskMistGroup.visible=false;duskMistGroup.matrixAutoUpdate=false;
 if(typeof document!=='undefined'&&document.createElement){
  const mc=document.createElement('canvas');mc.width=64;mc.height=128;
  const mctx=mc.getContext('2d');
  if(mctx&&typeof mctx.createLinearGradient==='function'){
   const mg=mctx.createLinearGradient(0,0,0,128);
   if(mg){
    mg.addColorStop(0.00,'rgba(216,186,174,0.0)');
    mg.addColorStop(0.28,'rgba(206,178,170,0.22)');
    mg.addColorStop(0.68,'rgba(198,172,168,0.58)');
    mg.addColorStop(0.92,'rgba(186,162,162,0.42)');
    mg.addColorStop(1.00,'rgba(180,158,160,0.0)');
    mctx.fillStyle=mg;mctx.fillRect(0,0,64,128);
   }
  }
  const mTex=new THREE.CanvasTexture(mc);mTex.colorSpace=THREE.SRGBColorSpace;
  duskMistMat=new THREE.MeshBasicMaterial({map:mTex,transparent:true,opacity:0,depthWrite:false,side:THREE.DoubleSide,fog:false});
  for(const [mx,my,mz,mw,mh] of [[162,43,78,240,38],[206,47,96,270,46]]){
   const p=new THREE.Mesh(new THREE.PlaneGeometry(mw,mh),duskMistMat);
   p.position.set(mx,my,mz);p.rotation.y=-Math.PI/2;p.renderOrder=3;p.userData.range=420;p.updateMatrix();p.matrixAutoUpdate=false;
   duskMistGroup.add(p);
  }
  scene.add(duskMistGroup);
 }

 // 5. Subtle authentic red aviation warning beacons atop Lujiazui supertall spires (clean dark Huangpu river — zero fake reflection strips!)
 const beaconMat=new THREE.MeshBasicMaterial({color:'#ff263a',fog:false});
 const beaconGroup=new THREE.Group();
 const bGeo=new THREE.BoxGeometry(.38,.38,.38);
 for(const [bx,by,bz] of [[CITY.jinmao.x,104.5,CITY.jinmao.z],[CITY.swfc.x-4.2,112.1,CITY.swfc.z-6.2],[CITY.swfc.x-4.2,112.1,CITY.swfc.z+6.2],[SHANGHAI.x,146.8,SHANGHAI.z]]){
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
 let lastShow=null,lastDuskQ=-1;
 function tick(dt,{night,festival,time=0,showTime=0,duskFactor=0}){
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
   if(duskMistGroup)duskMistGroup.visible=!show&&lastDuskQ>1;
   for(let i=0;i<lines.length;i++)lines[i].visible=show;
   for(let i=0;i<cityLights.length;i++)cityLights[i].visible=show;
  }
  if(!show){
   const dq=Math.round(Math.max(0,Math.min(1,duskFactor))*40);
   if(dq!==lastDuskQ){
    lastDuskQ=dq;
    const d=dq/40;
    skylineDuskUniforms.uSkyDusk.value=d;
    for(let i=0;i<duskResponsiveMats.length;i++){
     const item=duskResponsiveMats[i];
     item.mat.envMapIntensity=item.dayEnv+(item.duskEnv-item.dayEnv)*d;
     if(item.duskEmissive>0)item.mat.emissiveIntensity=item.duskEmissive*d;
    }
    if(duskMistMat){duskMistMat.opacity=d*.30;duskMistGroup.visible=d>.04;}
   }
  }
  const elevator=currentElevator(),prompt=$('skyline-prompt');updateHudHidden(prompt,!elevator);if(elevator)updateHudText(prompt,near(LANDMARKS.skyDeck)?'V 选择楼层 · P 开伞 / 收伞 · 走向平台边缘滑翔':'V 乘坐'+elevator.name+'观光电梯');
 }
 return {use,close,tick,lines,cityLights,isPanelOpen:()=>panel,serialize:()=>({visited}),restore:d=>{visited=!!d?.visited}};
}
