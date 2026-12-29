import * as THREE from './three.module.js';
import {EXPO} from './expo-layout.js';
import {batchMeshes} from './mesh-batch.js';
import {getChinaRedLouversTexture} from './shanghai-textures.js';

// Sculpted 3D Architectural Upgrade for China Art Museum ("中华艺术宫 · 东方之冠")
export function addExpoSculpted3D(parent){
 const root=new THREE.Group();
 root.name='expo-china-art-museum-3d';
 parent.add(root);

 const nightGroup=new THREE.Group();
 nightGroup.name='expo-china-art-museum-night';
 nightGroup.visible=false;
 root.add(nightGroup);

 const hasDoc=typeof document!=='undefined';
 const redDayTex=hasDoc?getChinaRedLouversTexture(false):null;
 const redNightTex=hasDoc?getChinaRedLouversTexture(true):null;

 const redLouverDay=new THREE.MeshLambertMaterial({color:'#ffffff',map:redDayTex,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2});
 const redLouverNight=new THREE.MeshBasicMaterial({color:'#ff7a5c',map:redNightTex,transparent:true,opacity:.68,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false});
 const deepCrimsonMat=new THREE.MeshLambertMaterial({color:'#7a1110'});
 const darkBronzeMat=new THREE.MeshLambertMaterial({color:'#2c2e33'});
 const glassCurtainMat=new THREE.MeshLambertMaterial({color:'#22384c',emissive:'#0d1c2a',emissiveIntensity:.35});
 const warmGlowMat=new THREE.MeshBasicMaterial({color:'#ffbb66',toneMapped:false});
 const rubyUplightMat=new THREE.MeshBasicMaterial({color:'#ff5838',transparent:true,opacity:.72,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false});

 const box=new THREE.BoxGeometry(1,1,1);
 const dayRed=[],dayDeep=[],dayBronze=[],dayGlass=[],nightGlow=[],nightRuby=[],nightRedWash=[];

 const add=(bucket,mat,x,y,z,sx,sy,sz,target=root)=>{
  const m=new THREE.Mesh(box,mat);
  m.position.set(x,y,z);m.scale.set(sx,sy,sz);
  m.updateMatrix();m.matrixAutoUpdate=false;
  target.add(m);bucket.push(m);return m;
 };

 // Voxel center of EXPO.palace is (x+0.5, z+0.5)
 const cx=EXPO.palace.x+.5,cz=EXPO.palace.z+.5;

 // 1. 4 Monumental Structural Core Piers (dx=±9, dz=±7, y=26..39) clad in crisp China-Red ribbed aluminum + recessed bronze glass slits
 for(const dx of [-9,9])for(const dz of [-7,7]){
  const px=cx+dx,pz=cz+dz;
  add(dayRed,redLouverDay,px,32.5,pz,5.24,13.2,5.24);
  add(nightRedWash,redLouverNight,px,32.5,pz,5.30,13.2,5.30,nightGroup);
  // Recessed dark-bronze architectural vertical reveals & glass strips on N/S pier faces
  add(dayGlass,glassCurtainMat,px,31.8,pz-2.66,1.25,10.2,.10);
  add(dayGlass,glassCurtainMat,px,31.8,pz+2.66,1.25,10.2,.10);
  add(dayBronze,darkBronzeMat,px,26.35,pz,5.55,.72,5.55);
  // Warm architectural base uplight strip grazing the 4 giant red piers at night!
  add(nightGlow,warmGlowMat,px,26.82,pz-2.68,4.6,.12,.08,nightGroup);
  add(nightGlow,warmGlowMat,px,26.82,pz+2.68,4.6,.12,.08,nightGroup);
 }

 // 2. Sculpted 7-Tier Inverted-Pyramid "Oriental Crown" (东方之冠 7层挑出斗拱结构)
 const tiers=[[37,11,9],[39,13,11],[41,15,13],[43,17,15],[45,19,16],[47,21,18],[49,23,19]];
 for(let ti=0;ti<tiers.length;ti++){
  const [y,rx,rz]=tiers[ti];
  const w=rx*2+1.26,d=rz*2+1.26,cy=y+1.0;
  // Smooth louvered China-Red exterior fascia wrapping each cantilevered Dougong tier
  add(dayRed,redLouverDay,cx,cy,cz-rz-.64,w,1.88,.18);
  add(dayRed,redLouverDay,cx,cy,cz+rz+.64,w,1.88,.18);
  add(dayRed,redLouverDay,cx-rx-.64,cy,cz,.18,1.88,d);
  add(dayRed,redLouverDay,cx+rx+.64,cy,cz,.18,1.88,d);
  // Deep crimson shadow soffit rim under each outward-stepping cantilever
  add(dayDeep,deepCrimsonMat,cx,y+.04,cz,w-.2,.16,d-.2);

  // Projecting 3D Dougong structural bracket ends (挑梁端头) protruding subtly past each fascia
  for(const bx of [-9,-5,-1,4,8]){
   if(Math.abs(bx)>=rx)continue;
   add(dayDeep,deepCrimsonMat,cx+bx+.5,y+.75,cz-rz-.82,1.15,1.25,.38);
   add(dayDeep,deepCrimsonMat,cx+bx+.5,y+.75,cz+rz+.82,1.15,1.25,.38);
  }
  for(const bz of [-7,-3,2,6]){
   if(Math.abs(bz)>=rz)continue;
   add(dayDeep,deepCrimsonMat,cx-rx-.82,y+.75,cz+bz+.5,.38,1.25,1.15);
   add(dayDeep,deepCrimsonMat,cx+rx+.82,y+.75,cz+bz+.5,.38,1.25,1.15);
  }

  // Night architectural ruby-amber uplighting grazing every cantilevered Dougong tier!
  add(nightRedWash,redLouverNight,cx,cy,cz-rz-.68,w,1.82,.08,nightGroup);
  add(nightRedWash,redLouverNight,cx,cy,cz+rz+.68,w,1.82,.08,nightGroup);
  add(nightRedWash,redLouverNight,cx-rx-.68,cy,cz,.08,1.82,d,nightGroup);
  add(nightRedWash,redLouverNight,cx+rx+.68,cy,cz,.08,1.82,d,nightGroup);
  // Crisp warm-gold horizontal cornice under-glow accentuating the 7 inverted steps at night!
  add(nightRuby,rubyUplightMat,cx,y+.02,cz-rz-.52,w-.4,.14,.28,nightGroup);
  add(nightRuby,rubyUplightMat,cx,y+.02,cz+rz+.52,w-.4,.14,.28,nightGroup);
  add(nightRuby,rubyUplightMat,cx-rx-.52,y+.02,cz,.28,.14,d-.4,nightGroup);
  add(nightRuby,rubyUplightMat,cx+rx+.52,y+.02,cz,.28,.14,d-.4,nightGroup);
 }

 // 3. Sleek Architectural Dark-Bronze Crown Parapet & Skylight Grid atop y=51.8
 add(dayBronze,darkBronzeMat,cx,52.15,cz,47.6,.42,39.6);
 add(dayRed,redLouverDay,cx,51.45,cz,47.4,1.10,39.4);
 add(dayBronze,darkBronzeMat,cx,52.75,cz,36.8,.62,30.8);

 // 4. Monumental Sculpted "中华艺术宫" Calligraphy Plaque on North Entrance Axis
 if(hasDoc&&document.createElement){
  const c=document.createElement('canvas');c.width=512;c.height=128;
  const ctx=c.getContext('2d');
  ctx.fillStyle='#8c1412';ctx.fillRect(0,0,512,128);
  ctx.strokeStyle='#e8be62';ctx.lineWidth=4;ctx.strokeRect(8,8,496,112);
  ctx.fillStyle='#fff4d2';ctx.font='bold 54px "STKaiti","KaiTi","Microsoft YaHei",serif';
  ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.fillText('中 华 艺 术 宫',256,56);
  ctx.fillStyle='#f0c978';ctx.font='600 18px sans-serif';
  ctx.fillText('CHINA ART MUSEUM · SHANGHAI',256,100);
  const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;
  const plaque=new THREE.Mesh(new THREE.PlaneGeometry(8.8,2.2),new THREE.MeshBasicMaterial({map:tex,side:THREE.DoubleSide}));
  plaque.position.set(cx,34.4,cz-22.35);plaque.rotation.y=Math.PI;
  plaque.updateMatrix();plaque.matrixAutoUpdate=false;root.add(plaque);
 }

 // Batch static meshes into ~7 lean draw calls!
 batchMeshes(root,dayRed,'expo-palace-red',null,false,0);
 batchMeshes(root,dayDeep,'expo-palace-deep',null,false,0);
 batchMeshes(root,dayBronze,'expo-palace-bronze',null,false,0);
 batchMeshes(root,dayGlass,'expo-palace-glass',null,false,0);
 batchMeshes(nightGroup,nightRedWash,'expo-palace-night-red',null,false,0);
 batchMeshes(nightGroup,nightRuby,'expo-palace-night-ruby',null,false,0);
 batchMeshes(nightGroup,nightGlow,'expo-palace-night-glow',null,false,0);

 let lastNight=false;
 function setNight(night){
  const n=Boolean(night);
  if(n===lastNight)return;
  lastNight=n;
  nightGroup.visible=n;
 }
 return {root,nightGroup,setNight};
}
