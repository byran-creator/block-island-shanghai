import * as THREE from './three.module.js';
import {batchMeshes} from './mesh-batch.js';
import {
 getWukangBrickTexture,
 getWukangStuccoTexture,
 getWukangWindowTexture,
 getBundNightFloodTexture,
 getWarmLampPoolTexture
} from './shanghai-textures.js';

const MANSION_OFFSET={x:-3,z:13};
const PROW_X=-293,STERN_X=-326;

function hull(x,z){
 const u=PROW_X-x;
 if(u<0||x<STERN_X)return false;
 const north=162-Math.floor(u*.5)+(u===0?2:u===1?1:0);
 const south=168+Math.floor(u/12)-(u===0?2:0);
 return z>=north&&z<=south;
}

function makeColoredBox(hex){
 const g=new THREE.BoxGeometry(1,1,1);
 const c=new THREE.Color(hex);
 const arr=new Float32Array(g.attributes.position.count*3);
 for(let i=0;i<arr.length;i+=3)c.toArray(arr,i);
 g.setAttribute('color',new THREE.BufferAttribute(arr,3));
 return g;
}

function makeUvQuad(w,h,repU=1,repV=1){
 const g=new THREE.PlaneGeometry(w,h);
 const uv=g.attributes.uv;
 for(let i=0;i<uv.count;i++){
  uv.setXY(i,uv.getX(i)*repU,uv.getY(i)*repV);
 }
 return g;
}

function hullNorthWorldZ(wx){
 const x=wx-MANSION_OFFSET.x,u=PROW_X-x;
 return 162-Math.floor(u*.5)+(u===0?2:u===1?1:0)+MANSION_OFFSET.z;
}
function hullSouthWorldZ(wx){
 const x=wx-MANSION_OFFSET.x,u=PROW_X-x;
 return 168+Math.floor(u/12)-(u===0?2:0)+MANSION_OFFSET.z;
}

export function addWukangSculpted3D(parent){
 const root=new THREE.Group();
 root.name='wukang-sculpted-3d';
 const nightGroup=new THREE.Group();
 nightGroup.name='wukang-night-3d';
 nightGroup.visible=false;

 const hasDoc=typeof document!=='undefined';
 const brickTex=hasDoc?getWukangBrickTexture():null;
 const stuccoTex=hasDoc?getWukangStuccoTexture():null;
 const winDayTex=hasDoc?getWukangWindowTexture(false):null;
 const winLitTex=hasDoc?getWukangWindowTexture(true,false):null;
 const winDimTex=hasDoc?getWukangWindowTexture(true,true):null;
 const floodTex=hasDoc?getBundNightFloodTexture():null;
 const poolTex=hasDoc?getWarmLampPoolTexture():null;

 const brickMat=new THREE.MeshLambertMaterial({color:'#ffffff',map:brickTex});
 const stuccoMat=new THREE.MeshLambertMaterial({color:'#ffffff',map:stuccoTex});
 const trimMat=new THREE.MeshLambertMaterial({vertexColors:true});
 const winDayMat=new THREE.MeshLambertMaterial({color:'#ffffff',map:winDayTex});
 const winLitMat=new THREE.MeshBasicMaterial({color:'#fff3d4',map:winLitTex,toneMapped:false});
 const winDimMat=new THREE.MeshLambertMaterial({color:'#8b9bb0',map:winDimTex});
 const bulbMat=new THREE.MeshBasicMaterial({color:'#ffdf96',toneMapped:false});
 const washMat=new THREE.MeshBasicMaterial({
  color:'#ffbe68',
  map:floodTex,
  transparent:true,
  opacity:.34,
  depthWrite:false,
  blending:THREE.AdditiveBlending,
  toneMapped:false
 });
 const poolMat=new THREE.MeshBasicMaterial({
  color:'#ffc46b',
  map:poolTex,
  transparent:true,
  opacity:.44,
  depthWrite:false,
  blending:THREE.AdditiveBlending,
  side:THREE.DoubleSide,
  toneMapped:false
 });

 // 0: cream pebble-dash stone (水刷石), 1: warm shadow stone, 2: matte-black wrought iron,
 // 3: antique bronze/gold accent, 4: terracotta brick pilaster, 5: walnut café frame, 6: deep arcade arch shadow
 const tones=['#dfd5be','#bcb199','#23201e','#cca054','#914432','#5a3620','#2e2620'];
 const toneGeoms=tones.map(makeColoredBox);
 const brickParts=[],stuccoParts=[],trimParts=[],winDayParts=[],winLitParts=[],winDimParts=[],washParts=[],poolParts=[],bulbParts=[];

 const trimTemp=new THREE.Group();
 const brickTemp=new THREE.Group();
 const stuccoTemp=new THREE.Group();
 const winDayTemp=new THREE.Group();
 const winLitTemp=new THREE.Group();
 const winDimTemp=new THREE.Group();
 const washTemp=new THREE.Group();
 const poolTemp=new THREE.Group();
 const bulbTemp=new THREE.Group();

 function addTrim(tone,x,y,z,w,h,d,ry=0,rz=0){
  const m=new THREE.Mesh(toneGeoms[tone],trimMat);
  m.position.set(x,y,z);
  m.scale.set(w,h,d);
  if(ry)m.rotation.y=ry;
  if(rz)m.rotation.z=rz;
  trimTemp.add(m);
  trimParts.push(m);
 }

 function addWallPanel(targetTemp,targetParts,mat,wx,y0,y1,wz,dir,inset=.045,tileScale=.25){
  const h=y1-y0,cy=(y0+y1)*.5;
  const g=makeUvQuad(1,h,tileScale,h*tileScale);
  const m=new THREE.Mesh(g,mat);
  if(dir==='+x'){m.position.set(wx+1+inset,cy,wz+.5);m.rotation.y=Math.PI/2;}
  else if(dir==='-x'){m.position.set(wx-inset,cy,wz+.5);m.rotation.y=-Math.PI/2;}
  else if(dir==='+z'){m.position.set(wx+.5,cy,wz+1+inset);m.rotation.y=0;}
  else{m.position.set(wx+.5,cy,wz-inset);m.rotation.y=Math.PI;}
  targetTemp.add(m);
  targetParts.push(m);
 }

 // Flush per-wall vertical architectural warm floodlight wash (NEVER juts out into open sky!)
 function addFlushWash(wx,y0,y1,wz,dir){
  const h=y1-y0,cy=(y0+y1)*.5;
  const g=new THREE.PlaneGeometry(1.02,h);
  const m=new THREE.Mesh(g,washMat);
  const inset=.072;
  if(dir==='+x'){m.position.set(wx+1+inset,cy,wz+.5);m.rotation.y=Math.PI/2;}
  else if(dir==='-x'){m.position.set(wx-inset,cy,wz+.5);m.rotation.y=-Math.PI/2;}
  else if(dir==='+z'){m.position.set(wx+.5,cy,wz+1+inset);m.rotation.y=0;}
  else{m.position.set(wx+.5,cy,wz-inset);m.rotation.y=Math.PI;}
  washTemp.add(m);
  washParts.push(m);
 }

 // Refined French Casement Window + slim classical reveals (lets rich Hudec red brick shine!)
 function addFrenchWindow(cx,cy,cz,dir,winW,winH,pedimentStyle,seed,isArcade=false){
  const q=new THREE.PlaneGeometry(winW,winH);
  const rot=dir==='+x'?Math.PI/2:dir==='-x'?-Math.PI/2:dir==='+z'?0:Math.PI;
  const nx=dir==='+x'?1:dir==='-x'?-1:0;
  const nz=dir==='+z'?1:dir==='-z'?-1:0;

  const md=new THREE.Mesh(q,winDayMat);
  md.position.set(cx+nx*.075,cy,cz+nz*.075);
  md.rotation.y=rot;
  winDayTemp.add(md);
  winDayParts.push(md);

  const hsh=Math.abs((seed*2654435761)>>>0)%100;
  const isLit=isArcade||hsh<54;
  const mn=new THREE.Mesh(q.clone(),isLit?winLitMat:winDimMat);
  mn.position.set(cx+nx*.082,cy,cz+nz*.082);
  mn.rotation.y=rot;
  if(isLit){winLitTemp.add(mn);winLitParts.push(mn);}
  else{winDimTemp.add(mn);winDimParts.push(mn);}

  const alongX=nz!==0;
  const px=cx+nx*.09,pz=cz+nz*.09;
  // Crisp projecting limestone sill + slim classical reveal jambs
  addTrim(0,px+nx*.04,cy-winH*.5-.06,pz+nz*.04,alongX?winW+.20:.18,.12,alongX?.18:winW+.20);
  for(const s of [-1,1]){
   const ox=alongX?s*(winW*.5+.04):0,oz=alongX?0:s*(winW*.5+.04);
   addTrim(0,px+ox,cy,pz+oz,alongX?.075:.12,winH+.04,alongX?.12:.075);
  }
  // Moulded window header + classical triangular / segmental pediment
  addTrim(0,px+nx*.05,cy+winH*.5+.08,pz+nz*.05,alongX?winW+.26:.22,.13,alongX?.22:winW+.26);
  if(pedimentStyle==='triangle'){
   addTrim(0,px+nx*.06,cy+winH*.5+.20,pz+nz*.06,alongX?winW*.66:.18,.12,alongX?.18:winW*.66);
   addTrim(0,px+nx*.06,cy+winH*.5+.30,pz+nz*.06,alongX?winW*.32:.16,.10,alongX?.16:winW*.32);
  }else if(pedimentStyle==='arch'){
   addTrim(0,px+nx*.06,cy+winH*.5+.21,pz+nz*.06,alongX?winW*.76:.19,.13,alongX?.19:winW*.76);
   addTrim(1,px+nx*.09,cy+winH*.5+.22,pz+nz*.09,alongX?.18:.22,.22,alongX?.22:.18);
  }
 }

 // Sculpted French Wrought-Iron Balcony (lean picket count for crisp look & low tris)
 function addWroughtBalcony(cx,baseY,cz,spanW,projD,dir,withCorbels=true){
  const alongX=dir==='+z'||dir==='-z';
  const nx=dir==='+x'?1:dir==='-x'?-1:0;
  const nz=dir==='+z'?1:dir==='-z'?-1:0;
  const bx=cx+nx*(projD*.5),bz=cz+nz*(projD*.5);
  addTrim(0,bx,baseY+.08,bz,alongX?spanW:projD,.20,alongX?projD:spanW);
  addTrim(1,bx-nx*.08,baseY-.06,bz-nz*.08,alongX?spanW-.12:projD-.12,.10,alongX?projD-.12:spanW-.12);
  if(withCorbels){
   const cCount=spanW>=2.4?3:2;
   for(let i=0;i<cCount;i++){
    const t=cCount===1?.5:i/(cCount-1),off=(t-.5)*(spanW-.42);
    const kx=cx+nx*(projD*.40)+(alongX?off:0),kz=cz+nz*(projD*.40)+(alongX?0:off);
    addTrim(0,kx,baseY-.24,kz,alongX?.15:projD*.65,.24,alongX?projD*.65:.15);
   }
  }
  const railH=.88;
  const fx=cx+nx*(projD-.05),fz=cz+nz*(projD-.05);
  addTrim(2,fx,baseY+railH+.12,fz,alongX?spanW:.06,.06,alongX?.06:spanW);
  addTrim(2,fx,baseY+.26,fz,alongX?spanW:.05,.045,alongX?.05:spanW);
  for(const s of [-1,1]){
   const sx=bx+(alongX?s*(spanW*.5-.03):0),sz=bz+(alongX?0:s*(spanW*.5-.03));
   addTrim(2,sx,baseY+railH+.12,sz,alongX?.06:projD,.06,alongX?projD:.06);
   addTrim(2,sx,baseY+.56,sz,.05,railH-.08,.05);
  }
  const pickets=Math.max(3,Math.round(spanW*2.8));
  for(let i=1;i<pickets;i++){
   const off=(i/pickets-.5)*(spanW-.08);
   addTrim(2,fx+(alongX?off:0),baseY+.18+railH*.5,fz+(alongX?0:off),.04,railH-.08,.04);
  }
  addTrim(3,fx+nx*.02,baseY+.18+railH*.52,fz+nz*.02,alongX?.20:.05,.20,alongX?.05:.20);
 }

 // 1. Wrap exterior hull faces with 512px Brick & Water-Washed Stone + Curved Arcade Arches + Refined Cornices
 for(let x=STERN_X;x<=PROW_X;x++){
  const u=PROW_X-x;
  const wx=x+MANSION_OFFSET.x;
  const north=162-Math.floor(u*.5)+(u===0?2:u===1?1:0);
  const south=168+Math.floor(u/12)-(u===0?2:0);
  const arcadeBay=(u+8)%7;
  const widePier=arcadeBay===0||arcadeBay===6;
  const nextToStreet=u<=3;

  for(let z=north;z<=south;z++){
   if(!hull(x,z))continue;
   const wz=z+MANSION_OFFSET.z;
   const dirs=[];
   if(!hull(x+1,z))dirs.push('+x');
   if(!hull(x-1,z))dirs.push('-x');
   if(!hull(x,z+1))dirs.push('+z');
   if(!hull(x,z-1))dirs.push('-z');
   if(!dirs.length)continue;

   const onStreetEdge=nextToStreet||z<=151||z>=165;
   const windowBay=u<=3?z%2===0:[1,2,4].includes(u%6);

   for(const dir of dirs){
    const nx=dir==='+x'?1:dir==='-x'?-1:0;
    const nz=dir==='+z'?1:dir==='-z'?-1:0;
    const alongX=nz!==0;

    // 1F Ground Arcade Colonnade (y=26..32) — sculpted semicircular vaulted arches!
    if(widePier||!onStreetEdge){
     addWallPanel(stuccoTemp,stuccoParts,stuccoMat,wx,26,32,wz,dir,.045,.26);
     if(onStreetEdge&&widePier){
      addTrim(0,wx+.5+nx*.54,26.42,wz+.5+nz*.54,alongX?1.08:.16,.84,alongX?.16:1.08);
      addTrim(1,wx+.5+nx*.56,31.38,wz+.5+nz*.56,alongX?1.12:.18,.26,alongX?.18:1.12);
     }
    }else{
     // Spandrel stone band above semicircular arch opening (completely above y=29.2 so 100% walkable!)
     addWallPanel(stuccoTemp,stuccoParts,stuccoMat,wx,31,32,wz,dir,.045,.26);
     if(arcadeBay===1||arcadeBay===5)addWallPanel(stuccoTemp,stuccoParts,stuccoMat,wx,30,31,wz,dir,.045,.26);
     const archOffset=Math.abs(arcadeBay-3);
     const archY=archOffset===0?31.56:archOffset===1?31.02:30.05;
     const archTilt=alongX?(arcadeBay<3?.44:(arcadeBay>3?-.44:0)):0;
     // Stepped semicircular archivolt moulding + dark soffit reveal
     addTrim(0,wx+.5+nx*.56,archY,wz+.5+nz*.56,alongX?1.14:.22,.28,alongX?.22:1.14,0,archOffset===1?archTilt:0);
     addTrim(6,wx+.5+nx*.44,archY-.12,wz+.5+nz*.44,alongX?1.06:.16,.14,alongX?.16:1.06,0,archOffset===1?archTilt:0);
     if(archOffset===0){
      // Carved projecting Keystone (拱心石) at crown of every semicircular arcade arch!
      addTrim(0,wx+.5+nx*.64,31.66,wz+.5+nz*.64,alongX?.38:.28,.62,alongX?.28:.38);
      addTrim(3,wx+.5+nx*.76,31.70,wz+.5+nz*.76,alongX?.14:.08,.20,alongX?.08:.14);
     }
    }

    // 2F Rusticated Stone Entresol (y=32..36), 3F-7F Hudec Red Brick (y=36..56), 8F Stone Attic (y=56..62)
    addWallPanel(stuccoTemp,stuccoParts,stuccoMat,wx,32,36,wz,dir,.045,.26);
    addWallPanel(brickTemp,brickParts,brickMat,wx,36,56,wz,dir,.045,.28);
    addWallPanel(stuccoTemp,stuccoParts,stuccoMat,wx,56,62,wz,dir,.045,.26);

    // Flush warm architectural night grazing wash directly hugging the brick & stone facade (ZERO sky overhang!)
    if(dir==='+x'||dir==='+z'||dir==='-z'){
     addFlushWash(wx,32,60,wz,dir);
    }

    // 1F entablature cornice (y=31.95)
    addTrim(0,wx+.5+nx*.56,31.95,wz+.5+nz*.56,alongX?1.06:.20,.20,alongX?.20:1.06);

    // 2F Grand Continuous Balcony Cornice (y=35.0..36.12) sheathing raw protruding voxel cubes cleanly!
    addTrim(0,wx+.5+nx*1.02,35.52,wz+.5+nz*1.02,alongX?1.08:1.12,1.04,alongX?1.12:1.08);
    addTrim(0,wx+.5+nx*1.12,36.04,wz+.5+nz*1.12,alongX?1.12:1.24,.18,alongX?1.24:1.12);
    addTrim(2,wx+.5+nx*1.56,36.96,wz+.5+nz*1.56,alongX?1.06:.06,.07,alongX?.06:1.06);
    if((x+z)%2===0){
     addTrim(0,wx+.5+nx*1.03,36.52,wz+.5+nz*1.03,alongX?1.04:1.06,1.02,alongX?1.06:1.04);
    }else{
     addTrim(2,wx+.5+nx*1.54,36.50,wz+.5+nz*1.54,.045,.84,.045);
    }

    // 7F Grand Dentil Cornice (y=55.0..56.12)
    addTrim(0,wx+.5+nx*1.02,55.52,wz+.5+nz*1.02,alongX?1.08:1.12,1.04,alongX?1.12:1.08);
    addTrim(0,wx+.5+nx*1.14,56.04,wz+.5+nz*1.14,alongX?1.12:1.28,.18,alongX?1.28:1.12);
    if((x+z)%2===0){
     addTrim(1,wx+.5+nx*.82,54.82,wz+.5+nz*.82,alongX?.32:.28,.22,alongX?.28:.32);
     addTrim(0,wx+.5+nx*1.03,56.52,wz+.5+nz*1.03,alongX?1.04:1.06,1.02,alongX?1.06:1.04);
    }else{
     addTrim(2,wx+.5+nx*1.56,56.96,wz+.5+nz*1.56,alongX?1.06:.06,.07,alongX?.06:1.06);
    }

    // 8F Crown Cornice & Classical Skyline Parapet (y=60.0..62.3)
    addTrim(0,wx+.5+nx*1.04,60.56,wz+.5+nz*1.04,alongX?1.08:1.16,1.08,alongX?1.16:1.08);
    addTrim(0,wx+.5+nx*1.14,61.14,wz+.5+nz*1.14,alongX?1.12:1.30,.18,alongX?1.30:1.12);
    addTrim(0,wx+.5+nx*.52,62.14,wz+.5+nz*.52,alongX?1.04:.30,.36,alongX?.30:1.04);
    if((x+z)%5===0){
     addTrim(0,wx+.5+nx*.54,62.60,wz+.5+nz*.54,.34,.52,.34);
     addTrim(1,wx+.5+nx*.54,62.94,wz+.5+nz*.54,.22,.20,.22);
    }

    // 3D Sculpted French Windows & Selective Cantilevered Balconies (keeps Hudec red brick crisp & uncluttered!)
    if(windowBay){
     addFrenchWindow(wx+.5+nx*.5,33.9,wz+.5+nz*.5,dir,.84,1.65,'flat',x*31+z*17+2);
     for(let fi=0;fi<5;fi++){
      const fy=36+fi*4;
      const ped=fi===0?'triangle':fi===2?'arch':'flat';
      addFrenchWindow(wx+.5+nx*.5,fy+2.55,wz+.5+nz*.5,dir,.84,2.45,ped,x*53+z*29+fi*11);
      if(alongX&&fi>=1&&fi<=4){
       // Cleanly sheath the raw protruding 1-voxel sill at y=fy into cream stone
       addTrim(0,wx+.5+nx*1.02,fy+.52,wz+.5+nz*1.02,1.08,1.04,1.08);
       // Full wrought-iron French balconies on 5F & 7F (or prow-adjacent bays); sleek iron guard bar on 4F/6F!
       if(fi===2||fi===4||u<=8){
        addWroughtBalcony(wx+.5+nx*.5,fy+1.02,wz+.5+nz*.5,1.12,1.10,dir,fi===2||fi===4);
       }else{
        addTrim(2,wx+.5+nx*1.52,fy+1.45,wz+.5+nz*1.52,1.06,.06,.06);
        addTrim(2,wx+.5+nx*1.52,fy+1.22,wz+.5+nz*1.52,.04,.46,.04);
       }
      }
     }
     addFrenchWindow(wx+.5+nx*.5,58.2,wz+.5+nz*.5,dir,.82,1.95,'arch',x*71+z*13+8);
    }
   }
  }
 }

 // 2. Recessed 1F Arcade French Café / Boutique Storefronts + Warm Night Arcade Ceiling Pools
 for(let x=STERN_X+3;x<=PROW_X-3;x++){
  const u=PROW_X-x,wx=x+MANSION_OFFSET.x;
  if((u+8)%7!==3)continue;
  const nzTop=hullNorthWorldZ(wx)+3;
  const szBot=hullSouthWorldZ(wx)-3;
  addFrenchWindow(wx+.5,28.5,szBot+1.02,'+z',2.55,2.85,'flat',x*19+1,true);
  addTrim(5,wx+.5,28.5,szBot+1.04,2.78,3.05,.10);
  addFrenchWindow(wx+.5,28.5,nzTop-.02,'-z',2.55,2.85,'flat',x*19+2,true);
  addTrim(5,wx+.5,28.5,nzTop-.04,2.78,3.05,.10);
  // Warm golden arcade walkway spill pool at night
  const ps=new THREE.Mesh(new THREE.PlaneGeometry(4.8,4.2),poolMat);
  ps.rotation.x=-Math.PI/2;ps.position.set(wx+.5,26.03,szBot+2.4);
  poolTemp.add(ps);poolParts.push(ps);
 }
 const prowWx=PROW_X+MANSION_OFFSET.x;
 addFrenchWindow(prowWx-2.0,28.5,178.5,'+x',2.2,2.85,'flat',999,true);
 const pBow=new THREE.Mesh(new THREE.PlaneGeometry(5.2,5.2),poolMat);
 pBow.rotation.x=-Math.PI/2;pBow.position.set(prowWx+.2,26.03,178.5);
 poolTemp.add(pBow);poolParts.push(pBow);

 // 3. ICONIC 30° SHIP-PROW STACKED CANTILEVERED BALCONIES & CLASSICAL ATTIC CROWN (船头挑阳台 + 拱顶山花)
 const prowFrontX=prowWx+1.0;
 const prowCenterZ=178.5;
 for(const by of [36.0,44.0,52.0]){
  addWroughtBalcony(prowFrontX,by,prowCenterZ,3.35,1.35,'+x',true);
  for(const sz of [-1,1]){
   addTrim(0,prowFrontX+.42,by+.08,prowCenterZ+sz*1.78,.86,.22,.44,sz*.42);
   addTrim(2,prowFrontX+.86,by+1.02,prowCenterZ+sz*1.74,.78,.06,.06,sz*.42);
  }
 }
 // Classical Ship-Prow Attic Pediment Crest & Stone Urn Finials
 addTrim(0,prowFrontX+.22,62.35,prowCenterZ,.56,1.45,3.25);
 addTrim(0,prowFrontX+.26,63.35,prowCenterZ,.52,.82,2.15);
 addTrim(0,prowFrontX+.28,64.05,prowCenterZ,.48,.62,1.18);
 addTrim(3,prowFrontX+.52,63.15,prowCenterZ,.12,.68,.68);
 for(const sz of [-1.55,1.55]){
  addTrim(0,prowFrontX+.28,62.85,prowCenterZ+sz,.46,.92,.46);
  addTrim(0,prowFrontX+.28,63.52,prowCenterZ+sz,.34,.44,.34);
  addTrim(3,prowFrontX+.28,63.84,prowCenterZ+sz,.18,.22,.18);
 }
 // Shanghai Heritage Building Bronze Plaque mounted cleanly on prow column (优秀历史建筑 · 武康大楼)
 addTrim(3,prowFrontX+.14,28.1,177.5,.08,.56,.44);
 addTrim(2,prowFrontX+.11,28.1,177.5,.06,.64,.52);

 // 4. Vintage French Concession Matte-Black Double-Globe Cast-Iron Streetlamps (strictly on corner sidewalk!)
 const lampSpots=[
  [-289.2,184.6],
  [-290.5,172.6],
  [-299.5,186.0],
  [-312.5,186.4]
 ];
 for(const [lx,lz] of lampSpots){
  addTrim(2,lx,26.35,lz,.42,.70,.42);
  addTrim(2,lx,28.55,lz,.16,3.80,.16);
  addTrim(3,lx,27.15,lz,.22,.12,.22);
  addTrim(2,lx,30.50,lz,1.25,.10,.12);
  addTrim(3,lx,30.78,lz,.14,.32,.14);
  for(const sx of [-.56,.56]){
   addTrim(2,lx+sx,30.62,lz,.22,.08,.22);
   addTrim(2,lx+sx,31.14,lz,.24,.08,.24);
   addTrim(0,lx+sx,30.88,lz,.30,.36,.30);
   const b=new THREE.Mesh(new THREE.BoxGeometry(.34,.40,.34),bulbMat);
   b.position.set(lx+sx,30.88,lz);
   bulbTemp.add(b);
   bulbParts.push(b);
  }
  const pl=new THREE.Mesh(new THREE.PlaneGeometry(7.2,7.2),poolMat);
  pl.rotation.x=-Math.PI/2;
  pl.position.set(lx,26.03,lz);
  poolTemp.add(pl);
  poolParts.push(pl);
 }

 const finalizeBatch=(temp,parts,label,target)=>{
  if(!parts.length)return;
  const batches=batchMeshes(temp,parts,label);
  for(const m of batches){
   m.matrixAutoUpdate=false;
   m.updateMatrix();
   temp.remove(m);
   target.add(m);
  }
 };

 finalizeBatch(brickTemp,brickParts,'wukang-brick-skin',root);
 finalizeBatch(stuccoTemp,stuccoParts,'wukang-stucco-skin',root);
 finalizeBatch(trimTemp,trimParts,'wukang-trim-3d',root);
 finalizeBatch(winDayTemp,winDayParts,'wukang-win-day',root);

 finalizeBatch(winLitTemp,winLitParts,'wukang-win-night-lit',nightGroup);
 finalizeBatch(winDimTemp,winDimParts,'wukang-win-night-dim',nightGroup);
 finalizeBatch(washTemp,washParts,'wukang-night-wash',nightGroup);
 finalizeBatch(poolTemp,poolParts,'wukang-night-pools',nightGroup);
 finalizeBatch(bulbTemp,bulbParts,'wukang-lamp-bulbs',nightGroup);

 for(const g of toneGeoms)g.dispose();

 root.add(nightGroup);
 parent.add(root);

 const dayWinMesh=root.children.find(c=>c.name==='wukang-win-day')||null;
 return {
  root,
  nightGroup,
  setNight(isNight){
   nightGroup.visible=Boolean(isNight);
   if(dayWinMesh)dayWinMesh.visible=!isNight;
  }
 };
}
