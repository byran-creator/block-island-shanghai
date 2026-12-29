import * as THREE from './three.module.js';
import {batchMeshes} from './mesh-batch.js';
import {JINGAN,JINGAN_HALLS,JINGAN_ROOFS,JINGAN_TOWER} from './jingan-layout.js';
import {
 getJinganGoldTileTexture,
 getJinganWallTexture,
 getJinganPlaqueTexture,
 getWarmLampPoolTexture
} from './shanghai-textures.js';

function makeColoredBox(hex){
 const g=new THREE.BoxGeometry(1,1,1);
 const c=new THREE.Color(hex);
 const arr=new Float32Array(g.attributes.position.count*3);
 for(let i=0;i<arr.length;i+=3)c.toArray(arr,i);
 g.setAttribute('color',new THREE.BufferAttribute(arr,3));
 return g;
}

function makeColoredCylinder(hex,rt,rb,segs=8){
 const g=new THREE.CylinderGeometry(rt,rb,1,segs);
 const c=new THREE.Color(hex);
 const arr=new Float32Array(g.attributes.position.count*3);
 for(let i=0;i<arr.length;i+=3)c.toArray(arr,i);
 g.setAttribute('color',new THREE.BufferAttribute(arr,3));
 return g;
}

// Authentic Song-dynasty concave catenary roof evaluation ("举折" inward sweep + gentle corner upturn "翘角")
function evalSongRoofPoint(bl,br,tr,tl,u,v,cornerLift,concavePower=1.22){
 const bx=bl[0]+(br[0]-bl[0])*u;
 const by=bl[1]+(br[1]-bl[1])*u;
 const bz=bl[2]+(br[2]-bl[2])*u;
 const tx=tl[0]+(tr[0]-tl[0])*u;
 const ty=tl[1]+(tr[1]-tl[1])*u;
 const tz=tl[2]+(tr[2]-tl[2])*u;

 // Horizontal middle 55% stays crisp & straight; outer 45% glides smoothly upward at the hip corners!
 const edgeDist=Math.max(0,(Math.abs(u*2-1)-.32)/.68);
 const cornerCurve=cornerLift*edgeDist*edgeDist*Math.pow(1-v,1.85);
 // Genuine INWARD CONCAVE catenary roof curve (举折): gentler near eave, steeper climbing to ridge!
 const vHeight=Math.pow(v,concavePower);
 return [
  bx+(tx-bx)*v,
  by+(ty-by)*vHeight+cornerCurve,
  bz+(tz-bz)*v
 ];
}

// Build ONE solid, crisp, concave Song-dynasty golden-copper roof facet + welded underside teak soffit & gilded eave fascia!
function makeSongConcaveRoofFace(bl,br,tr,tl,cornerLift,tileU=2.1,tileV=2.0,concavePower=1.22){
 const segU=8,segV=4;
 const positions=[],uvs=[],indices=[];
 const botLen=Math.hypot(br[0]-bl[0],br[2]-bl[2]);
 const topLen=Math.hypot(tr[0]-tl[0],tr[2]-tl[2]);
 const slopeLen=Math.hypot((tl[0]+tr[0]-bl[0]-br[0])*.5,(tl[1]+tr[1]-bl[1]-br[1])*.5,(tl[2]+tr[2]-bl[2]-br[2])*.5);
 const uBot=Math.max(.6,botLen/tileU);
 const uTop=Math.max(.12,topLen/tileU);
 const uOff=(uBot-uTop)*.5;
 const vMax=Math.max(.75,slopeLen/tileV);

 for(let iv=0;iv<=segV;iv++){
  const v=iv/segV;
  for(let iu=0;iu<=segU;iu++){
   const u=iu/segU;
   const p=evalSongRoofPoint(bl,br,tr,tl,u,v,cornerLift,concavePower);
   positions.push(p[0],p[1],p[2]);
   const uu=(u*uBot)*(1-v)+(uOff+u*uTop)*v;
   uvs.push(uu,v*vMax);
  }
 }
 const stride=segU+1;
 for(let iv=0;iv<segV;iv++){
  for(let iu=0;iu<segU;iu++){
   const a=iv*stride+iu,b=a+1,c=a+stride,d=c+1;
   indices.push(a,b,d,a,d,c);
  }
 }
 const g=new THREE.BufferGeometry();
 g.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
 g.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2));
 g.setIndex(indices);
 g.computeVertexNormals();
 return g;
}

// Build a solid dark-teak eave thickness fascia + underside soffit welded directly beneath the curved eave rim (ZERO gap, ZERO double-shelf!)
function makeEaveRimSkirt(bl,br,tr,tl,cornerLift,thickness=.24,hex='#4b2814'){
 const segU=8;
 const positions=[],colors=[],indices=[];
 const col=new THREE.Color(hex);
 const rimCol=new THREE.Color('#c89228');

 // Front vertical eave edge (following the exact curved bottom lip from y down to y - thickness)
 for(let iu=0;iu<=segU;iu++){
  const u=iu/segU;
  const top=evalSongRoofPoint(bl,br,tr,tl,u,0,cornerLift,1.22);
  positions.push(top[0],top[1]+.02,top[2]);
  colors.push(rimCol.r,rimCol.g,rimCol.b);
  positions.push(top[0],top[1]-thickness,top[2]);
  colors.push(col.r,col.g,col.b);
 }
 for(let iu=0;iu<segU;iu++){
  const a=iu*2,b=a+1,c=a+2,d=a+3;
  indices.push(a,b,d,a,d,c);
 }
 // Horizontal dark-teak soffit ceiling closing underside cleanly back to inner colonnade wall (hides raw voxel step from below!)
 const baseIdx=positions.length/3;
 for(let iu=0;iu<=segU;iu++){
  const u=iu/segU;
  const outer=evalSongRoofPoint(bl,br,tr,tl,u,0,cornerLift,1.22);
  const inner=evalSongRoofPoint(bl,br,tr,tl,u,.62,cornerLift,1.22);
  positions.push(outer[0],outer[1]-thickness,outer[2]);
  colors.push(col.r,col.g,col.b);
  positions.push(inner[0],bl[1]-thickness-.08,inner[2]);
  colors.push(col.r*.78,col.g*.78,col.b*.78);
 }
 for(let iu=0;iu<segU;iu++){
  const a=baseIdx+iu*2,b=a+1,c=a+2,d=a+3;
  indices.push(a,c,d,a,d,b);
 }
 const g=new THREE.BufferGeometry();
 g.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
 g.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
 g.setIndex(indices);
 g.computeVertexNormals();
 return g;
}

function makeUvWall(w,h,repU,repV){
 const g=new THREE.PlaneGeometry(w,h);
 const uv=g.attributes.uv;
 for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*repU,uv.getY(i)*repV);
 return g;
}

export function addJinganSculpted3D(parent){
 const root=new THREE.Group();
 root.name='jingan-sculpted-3d';
 const nightGroup=new THREE.Group();
 nightGroup.name='jingan-night-sculpted';
 nightGroup.visible=false;

 const hasDoc=typeof document!=='undefined';
 const goldTileDay=hasDoc?getJinganGoldTileTexture(false):null;
 const goldTileNight=hasDoc?getJinganGoldTileTexture(true):null;
 const teakTex=hasDoc?getJinganWallTexture('teak'):null;
 const ochreTex=hasDoc?getJinganWallTexture('ochre'):null;
 const vermilionTex=hasDoc?getJinganWallTexture('vermilion'):null;
 const poolTex=hasDoc?getWarmLampPoolTexture():null;

 const roofMat=new THREE.MeshLambertMaterial({color:'#fae8bb',map:goldTileDay,side:THREE.DoubleSide});
 const roofNightGlowMat=new THREE.MeshBasicMaterial({
  color:'#ffde73',
  map:goldTileNight,
  transparent:true,
  opacity:.64,
  depthWrite:false,
  blending:THREE.AdditiveBlending,
  side:THREE.DoubleSide,
  toneMapped:false
 });
 const teakMat=new THREE.MeshLambertMaterial({color:'#ffffff',map:teakTex});
 const ochreMat=new THREE.MeshLambertMaterial({color:'#ffffff',map:ochreTex});
 const vermilionMat=new THREE.MeshLambertMaterial({color:'#ffffff',map:vermilionTex});
 const sculptMat=new THREE.MeshLambertMaterial({vertexColors:true});
 const nightGoldMat=new THREE.MeshBasicMaterial({color:'#ffe27a',toneMapped:false});
 const nightLanternMat=new THREE.MeshBasicMaterial({color:'#ff5a2e',toneMapped:false});
 const poolMat=new THREE.MeshBasicMaterial({
  color:'#ffb84d',
  map:poolTex,
  transparent:true,
  opacity:.40,
  depthWrite:false,
  blending:THREE.AdditiveBlending,
  side:THREE.DoubleSide,
  toneMapped:false
 });

 // 0: imperial burnished gold (#e8b642), 1: antique bronze gold (#b57e1e), 2: deep Burmese teak (#4b2814),
 // 3: vermilion lacquer (#8f2419), 4: carved white marble (#eae4d5), 5: granite shadow (#b8b09c),
 // 6: patinated temple bronze (#3c5c4b), 7: radiant gilded highlight (#ffdf78), 8: silk red lantern (#c4261c),
 // 9: dark teak rafter wood (#381d0d)
 const tones=['#e8b642','#b57e1e','#4b2814','#8f2419','#eae4d5','#b8b09c','#3c5c4b','#ffdf78','#c4261c','#381d0d'];
 const boxGeoms=tones.map(makeColoredBox);
 const cylVermilion=makeColoredCylinder('#8f2419',.70,.72,8);
 const cylTeak=makeColoredCylinder('#4b2814',.66,.68,8);
 const cylMarble=makeColoredCylinder('#eae4d5',.78,.84,8);
 const cylGold=makeColoredCylinder('#e8b642',.74,.76,8);
 const cylGranite=makeColoredCylinder('#c6bfb0',.56,.62,8);

 const roofTemp=new THREE.Group(),roofParts=[];
 const roofGlowTemp=new THREE.Group(),roofGlowParts=[];
 const teakTemp=new THREE.Group(),teakParts=[];
 const ochreTemp=new THREE.Group(),ochreParts=[];
 const vermTemp=new THREE.Group(),vermParts=[];
 const sculptTemp=new THREE.Group(),sculptParts=[];
 const nightEmissiveTemp=new THREE.Group(),nightEmissiveParts=[];
 const nightLanternTemp=new THREE.Group(),nightLanternParts=[];
 const poolTemp=new THREE.Group(),poolParts=[];

 function addBox(tone,x,y,z,w,h,d,rx=0,ry=0,rz=0){
  const m=new THREE.Mesh(boxGeoms[tone],sculptMat);
  m.position.set(x,y,z);
  m.scale.set(w,h,d);
  if(rx)m.rotation.x=rx;
  if(ry)m.rotation.y=ry;
  if(rz)m.rotation.z=rz;
  sculptTemp.add(m);
  sculptParts.push(m);
 }

 function addBeamBetween(tone,pA,pB,thickW,thickH){
  const dx=pB[0]-pA[0],dy=pB[1]-pA[1],dz=pB[2]-pA[2];
  const horiz=Math.hypot(dx,dz),len=Math.hypot(horiz,dy);
  if(len<.05)return;
  const m=new THREE.Mesh(boxGeoms[tone],sculptMat);
  m.position.set((pA[0]+pB[0])*.5,(pA[1]+pB[1])*.5,(pA[2]+pB[2])*.5);
  m.rotation.order='YXZ';
  m.rotation.y=Math.atan2(dx,dz);
  m.rotation.x=-Math.atan2(dy,horiz);
  m.scale.set(thickW,thickH,len+.08);
  sculptTemp.add(m);
  sculptParts.push(m);
 }

 function addNightGold(x,y,z,w,h,d,rz=0){
  const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),nightGoldMat);
  m.position.set(x,y,z);
  if(rz)m.rotation.z=rz;
  nightEmissiveTemp.add(m);
  nightEmissiveParts.push(m);
 }

 function addTempleLantern(x,y,z){
  addBox(0,x,y+.36,z,.06,.30,.06);
  addBox(0,x,y+.20,z,.38,.08,.38);
  addBox(8,x,y,z,.34,.36,.34);
  addBox(0,x,y-.20,z,.36,.08,.36);
  addBox(7,x,y-.36,z,.08,.24,.08);
  const ln=new THREE.Mesh(new THREE.BoxGeometry(.38,.40,.38),nightLanternMat);
  ln.position.set(x,y,z);
  nightLanternTemp.add(ln);
  nightLanternParts.push(ln);
 }

 function addCyl(geom,x,y,z,rScale,h){
  const m=new THREE.Mesh(geom,sculptMat);
  m.position.set(x,y,z);
  m.scale.set(rScale,h,rScale);
  sculptTemp.add(m);
  sculptParts.push(m);
 }

 function addWall(temp,parts,mat,x,y,z,w,h,ry,repU=1,repV=1){
  const m=new THREE.Mesh(makeUvWall(w,h,repU,repV),mat);
  m.position.set(x,y,z);
  m.rotation.y=ry;
  temp.add(m);
  parts.push(m);
 }

 function addBalustrade(x1,z1,x2,z2,baseY,steps){
  const mx=(x1+x2)*.5,mz=(z1+z2)*.5,dx=x2-x1,dz=z2-z1,len=Math.hypot(dx,dz);
  if(len<.4)return;
  const alongX=Math.abs(dx)>=Math.abs(dz);
  addBox(4,mx,baseY+.58,mz,alongX?len:.14,.12,alongX?.14:len);
  addBox(5,mx,baseY+.18,mz,alongX?len:.10,.08,alongX?.10:len);
  for(let i=0;i<steps;i++){
   const t=steps===1?.5:i/(steps-1);
   addBox(4,x1+dx*t,baseY+.40,z1+dz*t,.20,.80,.20);
  }
 }

 function addPillar(x,yBot,yTop,z,isVermilion=true){
  const h=yTop-yBot;
  addBox(4,x,yBot+.16,z,1.38,.32,1.38);
  addCyl(cylMarble,x,yBot+.42,z,1.0,.28);
  addCyl(isVermilion?cylVermilion:cylTeak,x,yBot+.50+(h-.64)*.5,z,1.0,Math.max(.4,h-.64));
  addCyl(cylGold,x,yBot+.56,z,1.0,.12);
  addCyl(cylGold,x,yTop-.22,z,1.02,.14);
  addBox(2,x,yTop-.08,z,1.30,.20,1.30);
 }

 // 1. AUTHENTIC SINGLE-EAVE CONCAVE SONG-DYNASTY GILDED-COPPER ROOFS ("宋式举折" + 斗拱 + 连续垂脊翘角)
 // ZERO mushroom bulge, ZERO double-layered eave gap, ZERO floating corner blocks!
 function addSongConcaveRoof(roof){
  const {y,rx,rz,layers=2,style='xieshan',chiwen=false,eaveDetail=true,id=''}=roof;
  const cx=roof.x+.5,cz=roof.z+.5;
  const isPagoda=id.startsWith('pagoda-');
  const isSquare=style==='square'||isPagoda;

  // Deep stately Song overhanging eave sitting FLUSH right on top of the Dougong bracket belt (y+0.14)!
  const overhang=isPagoda?1.25:(layers>=4?1.95:1.78);
  const eaveRx=rx+overhang,eaveRz=rz+overhang;
  const eaveY=y+.16;
  // Refined, dignified corner upturn (subtle 12-16° Song flying eave sweep, NEVER bloated!)
  const cornerLift=isPagoda?.36:(isSquare?.52:.60);
  // Stately tall concave Song ridge cleanly clearing ALL stepped inner voxels (including 5-layer Mahavira upper roof!)
  const ridgeY=y+layers+(isPagoda?1.35:(layers>=4?3.15:2.35));
  const ridgeRx=isSquare?.24:Math.max(1.35,rx-layers+.55);
  const ridgeRz=isSquare?.24:.24;
  const concavePower=isPagoda?1.16:(layers>=4?1.14:1.20);

  const sw=[cx-eaveRx,eaveY,cz+eaveRz],se=[cx+eaveRx,eaveY,cz+eaveRz];
  const ne=[cx+eaveRx,eaveY,cz-eaveRz],nw=[cx-eaveRx,eaveY,cz-eaveRz];
  const tsw=[cx-ridgeRx,ridgeY,cz+ridgeRz],tse=[cx+ridgeRx,ridgeY,cz+ridgeRz];
  const tne=[cx+ridgeRx,ridgeY,cz-ridgeRz],tnw=[cx-ridgeRx,ridgeY,cz-ridgeRz];

  const faces=[[sw,se,tse,tsw],[ne,nw,tnw,tne],[se,ne,tne,tse],[nw,sw,tsw,tnw]];
  for(const [p0,p1,p2,p3] of faces){
   // Concave gilded-copper tile surface
   const g=makeSongConcaveRoofFace(p0,p1,p2,p3,cornerLift,isPagoda?1.7:2.2,2.0,concavePower);
   const m=new THREE.Mesh(g,roofMat);
   roofTemp.add(m);
   roofParts.push(m);

   // Welded dark-teak eave fascia & underside soffit directly bonded to the curved eave rim (ZERO gap!)
   const sk=makeEaveRimSkirt(p0,p1,p2,p3,cornerLift,isPagoda?.16:.24,'#4a2813');
   const mSk=new THREE.Mesh(sk,sculptMat);
   sculptTemp.add(mSk);
   sculptParts.push(mSk);

   // Luminous golden-palace night sheen hugging the exact concave roof
   const gN=makeSongConcaveRoofFace(
    [p0[0],p0[1]+.04,p0[2]],
    [p1[0],p1[1]+.04,p1[2]],
    [p2[0],p2[1]+.05,p2[2]],
    [p3[0],p3[1]+.05,p3[2]],
    cornerLift,isPagoda?1.7:2.2,2.0,concavePower
   );
   const mN=new THREE.Mesh(gN,roofNightGlowMat);
   roofGlowTemp.add(mN);
   roofGlowParts.push(mN);
  }

  // Sculpted Burmese-Teak & Gilded Song-Dynasty Dougong Bracket Sets (宋式重栱斗拱 + 额枋) directly supporting the eave!
  if(eaveDetail&&(!isPagoda||id==='pagoda-0')){
   for(const axis of ['x','z']){
    const across=axis==='x'?rx:rz,depth=axis==='x'?rz:rx;
    for(const side of [-1,1]){
     const beamDist=depth-.32;
     // Continuous dark-teak architrave tie beam (额枋) + subtle gold frieze fillet
     if(axis==='x'){
      addBox(2,cx,y-.22,cz+beamDist*side,across*2+.3,.32,.30);
      addBox(1,cx,y-.03,cz+(beamDist+.16)*side,across*2+.4,.10,.12);
     }else{
      addBox(2,cx+beamDist*side,y-.22,cz,.30,.32,across*2+.3);
      addBox(1,cx+(beamDist+.16)*side,y-.03,cz,.12,.10,across*2+.4);
     }
     // Multi-tiered Song Dougong bracket clusters stepping gracefully outward to meet the eave soffit!
     const count=isPagoda?2:Math.max(2,Math.round((across*2-1)/2.8));
     const span=Math.max(0,across-.95);
     for(let i=0;i<count;i++){
      const off=count===1?0:span*(2*i/(count-1)-1);
      const setB=(hOff,reach,w,h,d,tone)=>{
       if(axis==='x')addBox(tone,cx+off,y+hOff,cz+(beamDist+reach)*side,w,h,d);
       else addBox(tone,cx+(beamDist+reach)*side,y+hOff,cz+off,d,h,w);
      };
      setB(-.56,.12,.34,.22,.34,2);
      setB(-.36,.34,.76,.18,.62,9);
      setB(-.18,.62,.42,.18,.88,1);
     }
    }
   }
  }

  // Sculpted Continuous Curved Gilded Hip Ridges (连续弯曲鎏金垂脊 — hugs all 4 concave roof corners smoothly!)
  const hipConfigs=[
   [sw,se,tse,tsw,0], // SW corner (u=0 on south face)
   [sw,se,tse,tsw,1], // SE corner (u=1 on south face)
   [ne,nw,tnw,tne,0], // NE corner (u=0 on north face)
   [ne,nw,tnw,tne,1]  // NW corner (u=1 on north face)
  ];
  const hipSegs=4;
  for(const [bl,br,tr,tl,uCorner] of hipConfigs){
   let prev=evalSongRoofPoint(bl,br,tr,tl,uCorner,1,cornerLift,concavePower);
   prev=[prev[0],prev[1]+.10,prev[2]];
   for(let s=1;s<=hipSegs;s++){
    const v=1-s/hipSegs;
    const pt=evalSongRoofPoint(bl,br,tr,tl,uCorner,v,cornerLift,concavePower);
    const cur=[pt[0],pt[1]+.10,pt[2]];
    addBeamBetween(0,prev,cur,isPagoda?.18:.24,isPagoda?.18:.26);
    prev=cur;
   }
   // Sleek seamless gilded upturned corner finial horn welded directly to the hip ridge tip (ZERO floating gap!)
   const sx=prev[0]>cx?1:-1,sz=prev[2]>cz?1:-1;
   const hornEnd=[prev[0]+sx*(isPagoda?.22:.34),prev[1]+(isPagoda?.18:.28),prev[2]+sz*(isPagoda?.22:.34)];
   addBeamBetween(7,prev,hornEnd,isPagoda?.14:.18,isPagoda?.14:.18);
  }

  // Crisp Majestic Sculpted Golden Main Ridge Beam (鎏金正脊)
  const ridgeSpanX=Math.max(.52,ridgeRx*2+.42);
  addBox(0,cx,ridgeY+.14,cz,ridgeSpanX,.36,.40);
  addBox(7,cx,ridgeY+.36,cz,ridgeSpanX+.10,.14,.24);

  // Sculpted Dragon-Fish Chiwen Finials (鎏金龙尾鸱吻) & Center Lotus Flame Finial (火焰宝顶)
  if(chiwen){
   for(const sx of [-1,1]){
    const fx=cx+sx*(ridgeRx+.06);
    addBox(0,fx,ridgeY+.54,cz,.48,.62,.34);
    addBox(7,fx-sx*.12,ridgeY+.98,cz,.36,.48,.26);
    addBox(7,fx-sx*.22,ridgeY+1.32,cz,.24,.30,.20);
    addNightGold(fx-sx*.10,ridgeY+.94,cz,.38,.52,.28);
   }
   addBox(0,cx,ridgeY+.52,cz,.52,.40,.38);
   addBox(7,cx,ridgeY+.94,cz,.30,.58,.30);
   addNightGold(cx,ridgeY+.94,cz,.32,.60,.32);
  }else if(id==='bell-upper'||id==='drum-upper'){
   addBox(0,cx,ridgeY+.52,cz,.68,.42,.68);
   addBox(7,cx,ridgeY+1.16,cz,.34,.96,.34);
   addNightGold(cx,ridgeY+1.16,cz,.36,.98,.36);
  }
 }

 for(const roof of JINGAN_ROOFS)addSongConcaveRoof(roof);

 // 2. IMPERIAL GOLDEN-OCHRE PERIMETER ENCLOSURE WALLS (including capped south end faces — ZERO raw red brick!)
 const b=JINGAN.temple;
 const sideLen=(b.maxZ-1)-b.minZ+1;
 const sideCenterZ=(b.minZ+b.maxZ-1)*.5+.5;
 addWall(ochreTemp,ochreParts,ochreMat,b.minX-.045,28.0,sideCenterZ,sideLen,4.0,-Math.PI/2,sideLen*.25,1);
 addWall(ochreTemp,ochreParts,ochreMat,b.minX+1.045,28.0,sideCenterZ,sideLen,4.0,Math.PI/2,sideLen*.25,1);
 addWall(ochreTemp,ochreParts,ochreMat,b.maxX+1.045,28.0,sideCenterZ,sideLen,4.0,Math.PI/2,sideLen*.25,1);
 addWall(ochreTemp,ochreParts,ochreMat,b.maxX-.045,28.0,sideCenterZ,sideLen,4.0,-Math.PI/2,sideLen*.25,1);
 addWall(ochreTemp,ochreParts,ochreMat,b.minX+.5,28.0,b.maxZ+.045,1.08,4.0,0,.35,1);
 addWall(ochreTemp,ochreParts,ochreMat,b.maxX+.5,28.0,b.maxZ+.045,1.08,4.0,0,.35,1);
 const northLen=b.maxX-b.minX+1;
 const northCenterX=(b.minX+b.maxX)*.5+.5;
 addWall(ochreTemp,ochreParts,ochreMat,northCenterX,28.0,b.minZ-.045,northLen,4.0,Math.PI,northLen*.25,1);
 addWall(ochreTemp,ochreParts,ochreMat,northCenterX,28.0,b.minZ+1.045,northLen,4.0,0,northLen*.25,1);

 for(const wx of [b.minX+.5,b.maxX+.5]){
  addBox(2,wx,30.12,sideCenterZ,1.24,.24,sideLen+.4);
  addBox(0,wx,30.38,sideCenterZ,1.44,.28,sideLen+.6);
  addBox(7,wx,30.62,sideCenterZ,.34,.22,sideLen+.7);
 }
 addBox(2,northCenterX,30.12,b.minZ+.5,northLen+.4,.24,1.24);
 addBox(0,northCenterX,30.38,b.minZ+.5,northLen+.6,.28,1.44);
 addBox(7,northCenterX,30.62,b.minZ+.5,northLen+.7,.22,.34);

 // 3. ALL HALLS: BURMESE TEAK WALLS, CARVED VERMILION DOORS, FULL VERMILION COLUMNS & TEMPLE PROPS!
 for(const h of JINGAN_HALLS){
  const cx=h.x+.5,cz=h.z+.5;
  const left=h.x-h.rx,right=h.x+h.rx,north=h.z-h.rz,south=h.z+h.rz;

  if(h.id==='shanmen'){
   const uw=(h.rx-1)*2+1,ud=(h.rz-1)*2+1;
   addWall(teakTemp,teakParts,teakMat,cx,31.5,south+.05,uw,3.0,0,uw*.35,1);
   addWall(teakTemp,teakParts,teakMat,cx,31.5,north+.95,uw,3.0,Math.PI,uw*.35,1);
   addWall(teakTemp,teakParts,teakMat,left+.95,31.5,cz,ud,3.0,-Math.PI/2,1.5,1);
   addWall(teakTemp,teakParts,teakMat,right+.05,31.5,cz,ud,3.0,Math.PI/2,1.5,1);

   for(let xx=left+1;xx<=right-1;xx+=2){
    for(const zz of [north+.5,south+.5])addPillar(xx+.5,30.0,33.0,zz,true);
   }
   addBox(4,cx,29.96,south+1.04,h.rx*2+1.2,.24,.24);
   addBox(4,cx,29.96,north-.04,h.rx*2+1.2,.24,.24);
   for(const ax of [-4,0,4]){
    const px=cx+ax;
    addBox(4,px,29.06,south+1.05,3.28,.26,.24);
    addBox(5,px,29.26,south+1.08,3.46,.14,.18);
    for(const s of [-1,1]){
     addBox(4,px+s*1.58,27.5,south+1.05,.24,3.0,.24);
     addBox(4,px+s*1.22,28.76,south+1.04,.52,.44,.22,0,0,s*.55);
    }
    addTempleLantern(px,28.55,south+1.38);
    if(ax!==0){
     addWall(vermTemp,vermParts,vermilionMat,px,27.5,cz+.56,2.85,2.95,0,1,1);
     addWall(vermTemp,vermParts,vermilionMat,px,27.5,cz-.56,2.85,2.95,Math.PI,1,1);
    }
   }
   // Ceremonial White-Marble Royal Dragon Ramp (丹陛御道) & Paired Golden Guardian Lions
   addBox(4,cx,26.18,south+2.45,3.6,.34,1.65);
   addBox(5,cx,26.36,south+2.45,1.4,.12,1.45);
   for(const sx of [-1,1]){
    const lx=cx+sx*2.55,lz=south+2.55;
    addBox(4,lx,26.35,lz,1.05,.70,1.15);
    addBox(5,lx,26.74,lz,.88,.14,.98);
    addBox(1,lx,27.18,lz-.08,.62,.74,.74);
    addBox(0,lx,27.46,lz+.16,.58,.64,.52);
    addBox(7,lx,27.94,lz+.20,.48,.48,.46);
    addBox(1,lx,27.14,lz-.46,.20,.54,.20);
   }
  }else if(h.id==='bell'||h.id==='drum'){
   const mw=3.10;
   addWall(teakTemp,teakParts,teakMat,cx,31.5,cz+1.55,mw,3.0,0,1.2,1);
   addWall(teakTemp,teakParts,teakMat,cx,31.5,cz-1.55,mw,3.0,Math.PI,1.2,1);
   addWall(teakTemp,teakParts,teakMat,cx+1.55,31.5,cz,mw,3.0,Math.PI/2,1.2,1);
   addWall(teakTemp,teakParts,teakMat,cx-1.55,31.5,cz,mw,3.0,-Math.PI/2,1.2,1);
   addBox(4,cx,29.96,cz,5.24,.24,5.24);
   for(const ox of [-1,1])for(const oz of [-1,1])addPillar(cx+ox,35.0,38.0,cz+oz,true);
   // Upper belfry/drum gallery marble balustrades + Bronze Bell / Great Temple Drum!
   addBalustrade(cx-1.55,cz-1.55,cx+1.55,cz-1.55,34.5,3);
   addBalustrade(cx-1.55,cz+1.55,cx+1.55,cz+1.55,34.5,3);
   addBalustrade(cx-1.55,cz-1.55,cx-1.55,cz+1.55,34.5,3);
   addBalustrade(cx+1.55,cz-1.55,cx+1.55,cz+1.55,34.5,3);
   if(h.id==='bell'){
    addBox(6,cx,36.2,cz,1.15,1.65,1.15);
    addBox(0,cx,37.2,cz,.45,.40,.45);
   }else{
    addBox(2,cx,35.2,cz,1.45,.58,1.05);
    addBox(3,cx,36.2,cz,1.28,1.22,1.42);
    addBox(0,cx,36.2,cz,1.34,1.25,.24);
   }
  }else if(h.id==='west-cloister'||h.id==='east-cloister'){
   const innerSide=h.id==='west-cloister'?1:-1;
   const spanZ=h.rz*2+1;
   addWall(teakTemp,teakParts,teakMat,cx+innerSide*1.55,28.5,cz,spanZ,5.0,innerSide>0?Math.PI/2:-Math.PI/2,spanZ*.3,1.2);
   addWall(teakTemp,teakParts,teakMat,cx-innerSide*1.55,28.5,cz,spanZ,5.0,innerSide>0?-Math.PI/2:Math.PI/2,spanZ*.3,1.2);
   for(let zz=north;zz<=south;zz+=3)addPillar(cx+innerSide,26.0,31.0,zz+.5,true);
   addBalustrade(cx+innerSide*1.05,-22,cx+innerSide*1.05,-4,28.6,7);
  }else if(h.id==='mahavira'){
   const lw=(h.rx-1)*2+1,ld=(h.rz-1)*2+1;
   addWall(teakTemp,teakParts,teakMat,left+.95,30.5,cz,ld,5.0,-Math.PI/2,ld*.3,1.2);
   addWall(teakTemp,teakParts,teakMat,right+.05,30.5,cz,ld,5.0,Math.PI/2,ld*.3,1.2);
   addWall(teakTemp,teakParts,teakMat,cx,30.5,north+.95,lw,5.0,Math.PI,lw*.3,1.2);
   addWall(vermTemp,vermParts,vermilionMat,cx-5.5,30.5,south+.05,6.8,5.0,0,2,1);
   addWall(vermTemp,vermParts,vermilionMat,cx+5.5,30.5,south+.05,6.8,5.0,0,2,1);
   // Clad both front doorway edge piers (x=-305 & x=-302 facing +z) AND interior jamb walls in Burmese teak!
   addWall(teakTemp,teakParts,teakMat,h.x-1.5,30.5,south+.06,1.12,5.0,0,.4,1.2);
   addWall(teakTemp,teakParts,teakMat,h.x+2.5,30.5,south+.06,1.12,5.0,0,.4,1.2);
   addWall(teakTemp,teakParts,teakMat,h.x-1.0+.04,30.5,cz,ld,5.0,Math.PI/2,ld*.3,1.2);
   addWall(teakTemp,teakParts,teakMat,h.x+2.0-.04,30.5,cz,ld,5.0,-Math.PI/2,ld*.3,1.2);

   for(let xx=left;xx<=right;xx+=3){
    if(xx!==h.x){
     addPillar(xx+.5,28.0,33.0,south+.5,true);
     addPillar(xx+.5,28.0,33.0,north+.5,true);
    }
   }
   for(const sx of [-2.2,2.2])addTempleLantern(cx+sx,31.6,south+1.15);

   // White-marble Sumeru terrace balustrades & Seated Golden Shakyamuni Buddha inside sanctuary!
   addBalustrade(cx-h.rx-1.15,cz+h.rz+1.25,cx-2.3,cz+h.rz+1.25,27.5,4);
   addBalustrade(cx+2.3,cz+h.rz+1.25,cx+h.rx+1.15,cz+h.rz+1.25,27.5,4);
   addBalustrade(cx-h.rx-1.15,cz-h.rz-1.25,cx-h.rx-1.15,cz+h.rz+1.25,27.5,5);
   addBalustrade(cx+h.rx+1.15,cz-h.rz-1.25,cx+h.rx+1.15,cz+h.rz+1.25,27.5,5);
   addBox(0,cx,28.9,cz-1.2,2.6,.75,2.4);
   addBox(7,cx,30.2,cz-1.2,1.65,2.0,1.45);
   addBox(7,cx,31.65,cz-1.2,.92,.92,.92);
   addBox(0,cx,31.0,cz-2.1,2.6,2.8,.20);

   const upRx=h.rx-2,upRz=h.rz-1;
   const uw=upRx*2+1,ud=upRz*2+1;
   addWall(teakTemp,teakParts,teakMat,cx,37.5,cz+ud*.5+.05,uw,3.0,0,uw*.35,1);
   addWall(teakTemp,teakParts,teakMat,cx,37.5,cz-ud*.5-.05,uw,3.0,Math.PI,uw*.35,1);
   addWall(teakTemp,teakParts,teakMat,cx-uw*.5-.05,37.5,cz,ud,3.0,-Math.PI/2,ud*.35,1);
   addWall(teakTemp,teakParts,teakMat,cx+uw*.5+.05,37.5,cz,ud,3.0,Math.PI/2,ud*.35,1);
   for(let xx=h.x-upRx;xx<=h.x+upRx;xx+=3)addPillar(xx+.5,36.0,39.0,cz+ud*.5+.15,true);

   addBox(4,cx,27.95,south+1.58,h.rx*2+3.3,.22,.26);
   const pSanct=new THREE.Mesh(new THREE.PlaneGeometry(8.8,8.8),poolMat);
   pSanct.rotation.x=-Math.PI/2;
   pSanct.position.set(cx,28.04,south+1.2);
   poolTemp.add(pSanct);
   poolParts.push(pSanct);
  }else if(h.id==='dharma'){
   const lw=(h.rx-1)*2+1,ld=(h.rz-1)*2+1;
   addWall(teakTemp,teakParts,teakMat,cx,30.5,south+.05,lw,5.0,0,lw*.3,1.2);
   addWall(teakTemp,teakParts,teakMat,left+.95,30.5,cz,ld,5.0,-Math.PI/2,ld*.3,1.2);
   addWall(teakTemp,teakParts,teakMat,right+.05,30.5,cz,ld,5.0,Math.PI/2,ld*.3,1.2);
   const uw=(h.rx-3)*2+1,ud=(h.rz-2)*2+1;
   addWall(teakTemp,teakParts,teakMat,cx,38.0,cz+ud*.5+.05,uw,4.0,0,uw*.35,1);
   addWall(teakTemp,teakParts,teakMat,cx,38.0,cz-ud*.5-.05,uw,4.0,Math.PI,uw*.35,1);
  }
 }

 // 4. NORTHWEST 7-STORY JING'AN PAGODA + 5 SCULPTED TIBETAN GOLD-LEAF STUPAS (五座藏式鎏金塔 — Day & Night!)
 {
  const px=JINGAN_TOWER.x+.5,pz=JINGAN_TOWER.z+.5;
  let py=JINGAN_TOWER.firstTier;
  for(let s=0;s<JINGAN_TOWER.tiers;s++){
   const r=s<2?3:2,h=s<3?3:2;
   const wSpan=r*2+1.08;
   addWall(teakTemp,teakParts,teakMat,px,py+h*.5,pz+r+.54,wSpan,h,0,1.6,1);
   addWall(teakTemp,teakParts,teakMat,px,py+h*.5,pz-r-.54,wSpan,h,Math.PI,1.6,1);
   addWall(teakTemp,teakParts,teakMat,px+r+.54,py+h*.5,pz,wSpan,h,Math.PI/2,1.6,1);
   addWall(teakTemp,teakParts,teakMat,px-r-.54,py+h*.5,pz,wSpan,h,-Math.PI/2,1.6,1);
   addBox(0,px,py+h*.52,pz+r+.58,.86,h*.64,.14);
   addBox(7,px,py+h*.52,pz+r+.64,.48,h*.42,.08);
   addBox(0,px+r+.58,py+h*.52,pz,.14,h*.64,.86);
   addBox(7,px+r+.64,py+h*.52,pz,.08,h*.42,.48);
   py+=h+1;
  }
  const zCrown=py+2;
  const addStupa=(sx,sz,sc)=>{
   addBox(0,sx,zCrown+.5*sc,sz,1.48*sc,1.0*sc,1.48*sc);
   addBox(0,sx,zCrown+1.7*sc,sz,1.14*sc,1.45*sc,1.14*sc);
   addNightGold(sx,zCrown+.5*sc,sz,1.50*sc,1.02*sc,1.50*sc);
   addNightGold(sx,zCrown+1.7*sc,sz,1.16*sc,1.48*sc,1.16*sc);
   for(let ring=0;ring<3;ring++){
    const rw=(.94-ring*.18)*sc;
    addBox(7,sx,zCrown+(2.75+ring*.68)*sc,sz,rw,.42*sc,rw);
    addNightGold(sx,zCrown+(2.75+ring*.68)*sc,sz,rw+.02,.44*sc,rw+.02);
   }
   addBox(7,sx,zCrown+5.05*sc,sz,.28*sc,1.52*sc,.28*sc);
   addNightGold(sx,zCrown+5.05*sc,sz,.30*sc,1.56*sc,.30*sc);
  };
  addStupa(px,pz,1.38);
  for(const [ox,oz] of [[-1.65,-1.65],[1.65,-1.65],[-1.65,1.65],[1.65,1.65]])addStupa(px+ox,pz+oz,.72);
 }

 // 5. MUSEUM-GRADE SOUTHEAST ASHOKA PILLAR (正法久住梵幢)
 {
  const ax=-289.5,az=7.5;
  addBox(4,ax,26.32,az,3.25,.64,3.25);
  addBox(5,ax,26.78,az,2.95,.28,2.95);
  addBox(4,ax,27.24,az,3.18,.64,3.18);
  addBalustrade(ax-1.35,az-1.35,ax+1.35,az-1.35,27.5,3);
  addBalustrade(ax-1.35,az-1.35,ax-1.35,az+1.35,27.5,3);
  addBox(0,ax,27.64,az,2.25,.24,2.25);
  addCyl(cylGranite,ax,34.4,az,1.08,13.2);
  for(const ry of [28.4,39.8,41.0])addCyl(cylGold,ax,ry,az,1.42,.32);
  addCyl(cylGold,ax,41.65,az,1.88,.82);
  addBox(0,ax,42.16,az,1.82,.26,1.82);

  for(const [lx,lz] of [[0,.52],[0,-.52],[.52,0],[-.52,0]]){
   addBox(0,ax+lx,42.68,az+lz,.54,.76,.54);
   addBox(7,ax+lx*1.22,43.02,az+lz*1.22,.38,.42,.38);
   addNightGold(ax+lx,42.68,az+lz,.56,.78,.56);
  }
  const wy=43.85;
  for(let a=0;a<6;a++){
   const rad=a*Math.PI/6;
   const spoke=new THREE.Mesh(boxGeoms[7],sculptMat);
   spoke.position.set(ax,wy,az);
   spoke.rotation.z=rad;
   spoke.scale.set(1.65,.12,.16);
   sculptTemp.add(spoke);
   sculptParts.push(spoke);
   addNightGold(ax,wy,az,1.68,.13,.18,rad);
  }
  for(let a=0;a<8;a++){
   const ang=a*Math.PI/4;
   const sx=ax+Math.cos(ang)*.78,sy=wy+Math.sin(ang)*.78;
   const seg=new THREE.Mesh(boxGeoms[0],sculptMat);
   seg.position.set(sx,sy,az);
   seg.rotation.z=ang+Math.PI/2;
   seg.scale.set(.68,.16,.20);
   sculptTemp.add(seg);
   sculptParts.push(seg);
   addNightGold(sx,sy,az,.70,.17,.22,ang+Math.PI/2);
  }
  const pAshoka=new THREE.Mesh(new THREE.PlaneGeometry(7.2,7.2),poolMat);
  pAshoka.rotation.x=-Math.PI/2;
  pAshoka.position.set(ax,26.03,az);
  poolTemp.add(pAshoka);
  poolParts.push(pAshoka);
 }

 // 6. COURTYARD WHITE-BRONZE PEACE CAULDRON (和平宝鼎) & FOUR CARVED STONE LANTERNS
 {
  const bx=-303.5,bz=-1.5;
  addBox(4,bx,26.22,bz,2.35,.44,2.35);
  for(const [ox,oz] of [[-.52,-.48],[.52,-.48],[0,.54]])addBox(6,bx+ox,26.78,bz+oz,.26,.78,.26);
  addBox(6,bx,27.55,bz,1.52,.98,1.52);
  addBox(0,bx,28.08,bz,1.66,.18,1.66);
  for(const sx of [-1,1]){
   addBox(6,bx+sx*.96,28.08,bz,.22,.92,.24);
   addBox(0,bx+sx*.96,28.58,bz,.28,.22,.28);
  }
  for(const lz of [-4.5,1.5])for(const sx of [-1,1]){
   const lx=bx+sx*3.5;
   addBox(4,lx,26.5,lz,.42,1.0,.42);
   addBox(7,lx,27.2,lz,.40,.42,.40);
   addBox(0,lx,27.6,lz,.62,.34,.62);
   const pl=new THREE.Mesh(new THREE.PlaneGeometry(5.5,5.5),poolMat);
   pl.rotation.x=-Math.PI/2;
   pl.position.set(lx,26.03,lz);
   poolTemp.add(pl);
   poolParts.push(pl);
  }
 }

 // 7. HIGH-RES CARVED GOLD-LEAF PLAQUES (静安古寺 / 大雄宝殿 / 正法久住)
 const dayPlaques=[];
 function addPlaque(text,vertical,x,y,z,w,h,ry,slimFrame=false){
  const q=new THREE.PlaneGeometry(w,h);
  const dMat=new THREE.MeshLambertMaterial({color:'#ffffff',map:hasDoc?getJinganPlaqueTexture(text,vertical,false):null});
  const nMat=new THREE.MeshBasicMaterial({color:'#fff4d2',map:hasDoc?getJinganPlaqueTexture(text,vertical,true):null,toneMapped:false});
  const depth=slimFrame?.06:.16;
  const pad=slimFrame?.08:.24;
  addBox(2,x,y,z,Math.abs(Math.sin(ry))>.5?depth:w+pad,h+pad,Math.abs(Math.sin(ry))>.5?w+pad:depth);
  if(!slimFrame)addBox(0,x,y,z,Math.abs(Math.sin(ry))>.5?.10:w+.32,h+.32,Math.abs(Math.sin(ry))>.5?w+.32:.10);

  const nx=Math.sin(ry),nz=Math.cos(ry);
  const off=depth*.5+.025;
  const md=new THREE.Mesh(q,dMat);
  md.position.set(x+nx*off,y,z+nz*off);
  md.rotation.y=ry;
  md.matrixAutoUpdate=false;md.updateMatrix();
  root.add(md);dayPlaques.push(md);

  const mn=new THREE.Mesh(q.clone(),nMat);
  mn.position.set(x+nx*(off+.008),y,z+nz*(off+.008));
  mn.rotation.y=ry;
  mn.matrixAutoUpdate=false;mn.updateMatrix();
  nightGroup.add(mn);
 }

 addPlaque('静安古寺',false,-303.5,31.58,9.32,4.45,1.58,0);
 addPlaque('大雄宝殿',false,-303.5,38.05,-8.52,5.00,1.72,0);
 addPlaque('正法久住',true,-289.5,34.2,8.12,.76,4.55,0,true);
 addPlaque('正法久住',true,-290.12,34.2,7.5,.76,4.55,-Math.PI/2,true);

 const finalize=(temp,parts,label,target)=>{
  if(!parts.length)return null;
  const batches=batchMeshes(temp,parts,label);
  for(const m of batches){
   m.matrixAutoUpdate=false;
   m.updateMatrix();
   temp.remove(m);
   target.add(m);
  }
  return batches[0]||null;
 };

 finalize(roofTemp,roofParts,'jingan-gold-roofs',root);
 finalize(teakTemp,teakParts,'jingan-teak-walls',root);
 finalize(ochreTemp,ochreParts,'jingan-ochre-walls',root);
 finalize(vermTemp,vermParts,'jingan-vermilion-doors',root);
 const trimMesh=finalize(sculptTemp,sculptParts,'jingan-sculpted-trim',root);

 finalize(roofGlowTemp,roofGlowParts,'jingan-gold-roof-night',nightGroup);
 finalize(nightEmissiveTemp,nightEmissiveParts,'jingan-finial-night-gold',nightGroup);
 finalize(nightLanternTemp,nightLanternParts,'jingan-lantern-night',nightGroup);
 finalize(poolTemp,poolParts,'jingan-courtyard-night-pools',nightGroup);

 for(const g of boxGeoms)g.dispose();
 for(const g of [cylVermilion,cylTeak,cylMarble,cylGold,cylGranite])g.dispose();

 root.add(nightGroup);
 parent.add(root);

 return {
  root,
  trimMesh,
  nightGroup,
  setNight(isNight){
   const n=Boolean(isNight);
   nightGroup.visible=n;
   for(const p of dayPlaques)p.visible=!n;
  }
 };
}
