import * as THREE from './three.module.js';
import {
 getYuyuanSlateTileTexture,
 getYuyuanLatticeWindowTexture,
 getYuyuanWhitewashTexture,
 getYuyuanTimberWallTexture,
 getYuyuanRafterSoffitTexture,
 getYuyuanBalconyFretTexture,
 getYuyuanPlasterReliefTexture,
 getYuyuanSilkLanternTexture
} from './shanghai-textures.js';

// Authentic Shanghai Yuyuan dramatic concave Jiangnan roof surface ("举折" + high-soaring "反宇高翘飞檐")
function evalJiangnanPoint(bl,br,tr,tl,u,v,cornerLift,concavePower=1.30){
 const bx=bl[0]+(br[0]-bl[0])*u;
 const by=bl[1]+(br[1]-bl[1])*u;
 const bz=bl[2]+(br[2]-bl[2])*u;
 const tx=tl[0]+(tr[0]-tl[0])*u;
 const ty=tl[1]+(tr[1]-tl[1])*u;
 const tz=tl[2]+(tr[2]-tl[2])*u;

 // Crisp horizontal middle 50%, then dramatic crescent sword-tip upward flare at all 4 corners!
 const edgeDist=Math.max(0,(Math.abs(u*2-1)-.24)/.76);
 const cornerCurve=cornerLift*Math.pow(edgeDist,2.2)*Math.pow(1-v,1.75);
 const vHeight=Math.pow(v,concavePower);
 return [bx+(tx-bx)*v,by+(ty-by)*vHeight+cornerCurve,bz+(tz-bz)*v];
}

function makeJiangnanRoofFace(bl,br,tr,tl,cornerLift,tileU=1.9,tileV=1.9,concavePower=1.30){
 const segU=8,segV=3;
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
   const p=evalJiangnanPoint(bl,br,tr,tl,u,v,cornerLift,concavePower);
   positions.push(p[0],p[1],p[2]);
   uvs.push((u*uBot)*(1-v)+(uOff+u*uTop)*v,v*vMax);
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

// Angled underside dense carved mahogany rafter soffit (密排红木飞椽 — Photo 2 signature!)
function makeEaveRafterUnderside(bl,br,tr,tl,cornerLift,concavePower=1.30,tileU=2.2){
 const segU=8;
 const positions=[],uvs=[],indices=[];
 const botLen=Math.hypot(br[0]-bl[0],br[2]-bl[2]);
 const uMax=Math.max(.8,botLen/tileU);
 for(let iu=0;iu<=segU;iu++){
  const u=iu/segU;
  const outer=evalJiangnanPoint(bl,br,tr,tl,u,0,cornerLift,concavePower);
  const inner=evalJiangnanPoint(bl,br,tr,tl,u,.44,cornerLift,concavePower);
  positions.push(outer[0],outer[1]-.06,outer[2]);
  uvs.push(u*uMax,1);
  positions.push(inner[0],bl[1]-.24,inner[2]);
  uvs.push(u*uMax,0);
 }
 for(let iu=0;iu<segU;iu++){
  const a=iu*2,b=a+1,c=a+2,d=a+3;
  // Wind faces downward & outward toward street viewers so FrontSide culls hidden roof backs!
  indices.push(a,d,c,a,b,d);
 }
 const g=new THREE.BufferGeometry();
 g.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
 g.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2));
 g.setIndex(indices);
 g.computeVertexNormals();
 return g;
}

export function makeTiledBox(w,h,d,tileU=3.2,tileV=3.2){
 const g=new THREE.BoxGeometry(w,h,d);
 const uv=g.attributes.uv;
 const norm=g.attributes.normal;
 for(let i=0;i<uv.count;i++){
  const nx=Math.abs(norm.getX(i)),ny=Math.abs(norm.getY(i));
  const su=ny>.5?w/tileU:(nx>.5?d/tileU:w/tileU);
  const sv=ny>.5?d/tileV:h/tileV;
  uv.setXY(i,uv.getX(i)*Math.max(.5,su),uv.getY(i)*Math.max(.5,sv));
 }
 return g;
}

export function createYuyuanArchitectMaterials(){
 const hasDoc=typeof document!=='undefined';
 const slateDayTex=hasDoc?getYuyuanSlateTileTexture(false):null;
 const slateNightTex=hasDoc?getYuyuanSlateTileTexture(true):null;
 const winDayTex=hasDoc?getYuyuanLatticeWindowTexture('day'):null;
 const winNightDarkTex=hasDoc?getYuyuanLatticeWindowTexture('night-dark'):null;
 const winNightWarmTex=hasDoc?getYuyuanLatticeWindowTexture('night-warm'):null;
 const whitewashTex=hasDoc?getYuyuanWhitewashTexture():null;
 const timberCrimsonTex=hasDoc?getYuyuanTimberWallTexture('crimson'):null;
 const timberWalnutTex=hasDoc?getYuyuanTimberWallTexture('walnut'):null;
 const timberOchreTex=hasDoc?getYuyuanTimberWallTexture('ochre'):null;
 const rafterDayTex=hasDoc?getYuyuanRafterSoffitTexture(false):null;
 const rafterNightTex=hasDoc?getYuyuanRafterSoffitTexture(true):null;
 const fretDayTex=hasDoc?getYuyuanBalconyFretTexture(false):null;
 const fretNightTex=hasDoc?getYuyuanBalconyFretTexture(true):null;
 const reliefDayTex=hasDoc?getYuyuanPlasterReliefTexture(false):null;
 const reliefNightTex=hasDoc?getYuyuanPlasterReliefTexture(true):null;
 const lanternCrimDay=hasDoc?getYuyuanSilkLanternTexture('crimson',false):null;
 const lanternCrimNight=hasDoc?getYuyuanSilkLanternTexture('crimson',true):null;
 const lanternAmbDay=hasDoc?getYuyuanSilkLanternTexture('amber',false):null;
 const lanternAmbNight=hasDoc?getYuyuanSilkLanternTexture('amber',true):null;
 const lanternLotusDay=hasDoc?getYuyuanSilkLanternTexture('lotus',false):null;
 const lanternLotusNight=hasDoc?getYuyuanSilkLanternTexture('lotus',true):null;
 const lanternJadeDay=hasDoc?getYuyuanSilkLanternTexture('jade',false):null;
 const lanternJadeNight=hasDoc?getYuyuanSilkLanternTexture('jade',true):null;

 return {
  slateRoofDay:new THREE.MeshLambertMaterial({color:'#dce4e8',map:slateDayTex}),
  slateRoofNight:new THREE.MeshBasicMaterial({
   color:'#d4e0e8',
   map:slateNightTex,
   transparent:true,
   opacity:.34,
   depthWrite:false,
   blending:THREE.AdditiveBlending,
   toneMapped:false
  }),
  rafterDay:new THREE.MeshLambertMaterial({color:'#ffffff',map:rafterDayTex}),
  rafterNight:new THREE.MeshBasicMaterial({color:'#f2b57c',map:rafterNightTex,toneMapped:false}),
  fretDay:new THREE.MeshLambertMaterial({color:'#ffffff',map:fretDayTex,alphaTest:.42,side:THREE.DoubleSide}),
  fretNight:new THREE.MeshBasicMaterial({color:'#ffdca8',map:fretNightTex,alphaTest:.42,side:THREE.DoubleSide,toneMapped:false}),
  reliefDay:new THREE.MeshLambertMaterial({color:'#ffffff',map:reliefDayTex}),
  reliefNight:new THREE.MeshBasicMaterial({color:'#fff3d6',map:reliefNightTex,toneMapped:false}),
  winDay:new THREE.MeshLambertMaterial({color:'#ffffff',map:winDayTex}),
  winNightDark:new THREE.MeshBasicMaterial({color:'#d8c2a6',map:winNightDarkTex,toneMapped:false}),
  winNightWarm:new THREE.MeshBasicMaterial({color:'#ffeac0',map:winNightWarmTex,toneMapped:false}),
  whitewash:new THREE.MeshLambertMaterial({color:'#ffffff',map:whitewashTex}),
  timberCrimson:new THREE.MeshLambertMaterial({color:'#ffffff',map:timberCrimsonTex}),
  timberWalnut:new THREE.MeshLambertMaterial({color:'#ffffff',map:timberWalnutTex}),
  timberOchre:new THREE.MeshLambertMaterial({color:'#ffffff',map:timberOchreTex}),
  lanternCrimDay:new THREE.MeshLambertMaterial({color:'#ffffff',map:lanternCrimDay}),
  lanternCrimNight:new THREE.MeshBasicMaterial({color:'#fff0d6',map:lanternCrimNight,toneMapped:false}),
  lanternAmbDay:new THREE.MeshLambertMaterial({color:'#ffffff',map:lanternAmbDay}),
  lanternAmbNight:new THREE.MeshBasicMaterial({color:'#fff4d2',map:lanternAmbNight,toneMapped:false}),
  lanternLotusDay:new THREE.MeshLambertMaterial({color:'#ffffff',map:lanternLotusDay}),
  lanternLotusNight:new THREE.MeshBasicMaterial({color:'#ffe8f4',map:lanternLotusNight,toneMapped:false}),
  lanternJadeDay:new THREE.MeshLambertMaterial({color:'#ffffff',map:lanternJadeDay}),
  lanternJadeNight:new THREE.MeshBasicMaterial({color:'#e4fff8',map:lanternJadeNight,toneMapped:false})
 };
}

// Sculpted High-End Tapered Hexagonal Silk & Carved Rosewood Palace Lantern (非遗六角飞檐丝绸宫灯!)
const sharedLanternBodyGeo=new THREE.CylinderGeometry(.21,.16,.42,6,1,true);
const sharedLanternCrownGeo=new THREE.CylinderGeometry(.12,.26,.085,6);
const sharedLanternBaseGeo=new THREE.CylinderGeometry(.18,.11,.065,6);
export function addSilkPalaceLantern({root,x,y,z,archMats,cube,lights,variant='crimson',scale=1.0}){
 const dayMat=variant==='amber'?archMats.lanternAmbDay:variant==='lotus'?archMats.lanternLotusDay:variant==='jade'?archMats.lanternJadeDay:archMats.lanternCrimDay;
 const nightMat=variant==='amber'?archMats.lanternAmbNight:variant==='lotus'?archMats.lanternLotusNight:variant==='jade'?archMats.lanternJadeNight:archMats.lanternCrimNight;
 // Suspension cord + flared hexagonal carved rosewood pagoda crown + gilded lotus rims + golden bead + crimson silk tassel
 cube('#2a180d',x,y+.32*scale,z,.022*scale,.22*scale,.022*scale);
 const crown=new THREE.Mesh(sharedLanternCrownGeo,archMats.timberWalnut);
 crown.position.set(x,y+.235*scale,z);crown.scale.setScalar(scale);root.add(crown);
 cube('#dfa844',x,y+.195*scale,z,.31*scale,.026*scale,.31*scale);
 cube('#dfa844',x,y-.20*scale,z,.24*scale,.026*scale,.24*scale);
 const base=new THREE.Mesh(sharedLanternBaseGeo,archMats.timberWalnut);
 base.position.set(x,y-.235*scale,z);base.scale.setScalar(scale);root.add(base);
 cube('#e6b64c',x,y-.285*scale,z,.055*scale,.055*scale,.055*scale);
 cube('#a81c16',x,y-.40*scale,z,.034*scale,.20*scale,.034*scale);

 const dayM=new THREE.Mesh(sharedLanternBodyGeo,dayMat);
 dayM.position.set(x,y,z);dayM.scale.setScalar(scale);root.add(dayM);

 const nightM=new THREE.Mesh(sharedLanternBodyGeo,nightMat);
 nightM.position.set(x,y,z);nightM.scale.set(scale*1.02,scale*1.01,scale*1.02);root.add(nightM);
 lights.push(nightM);
}

// Option C: Rich Multi-Color Jewel-Tone Silk Palace Lantern & Festive Star-Light Canopy Arch (豫园灯会多彩丝绸宫灯华盖)
export function addGatewayLanternArch({root,x1,x2,y,z,sag=.88,archMats,cube,mat,lights,box,pattern=0}){
 const zAxis=new THREE.Vector3(0,0,1),tmpDir=new THREE.Vector3();
 const ptAt=u=>[x1+(x2-x1)*u,y-sag*4*u*(1-u),z];
 // 1. Ultra-fine bronze-gold catenary wire (8 smooth segments)
 let prev=ptAt(0);
 for(let i=1;i<=8;i++){
  const cur=ptAt(i/8);
  tmpDir.set(cur[0]-prev[0],cur[1]-prev[1],cur[2]-prev[2]);
  const len=tmpDir.length();
  const wire=new THREE.Mesh(box,mat('#6e4a22'));
  wire.position.set((prev[0]+cur[0])*.5,(prev[1]+cur[1])*.5,(prev[2]+cur[2])*.5);
  wire.quaternion.setFromUnitVectors(zAxis,tmpDir.normalize());
  wire.scale.set(.022,.022,len+.02);
  root.add(wire);
  prev=cur;
 }
 // 2. Sparkling jewel-tone warm fairy-light micro-beads along the graceful arc (night-only glow)
 const span=Math.abs(x2-x1),beadCount=Math.max(13,Math.round(span/.55));
 const beadCols=['#ffe8a6','#ffbe5c','#ff6e9c','#6ef2d6'];
 for(let i=1;i<beadCount;i++){
  const u=i/beadCount,p=ptAt(u);
  const b=cube(beadCols[(i+pattern)%4],p[0],p[1]-.045,p[2],.075,.075,.075,true);
  lights.push(b);
 }
 // 3. 5 Sculpted Jewel-Tone Tapered Hexagonal Silk Palace Lanterns alternating crimson / amber / lotus / jade!
 const schemes=[
  [['crimson',.94],['amber',1.04],['lotus',1.18],['amber',1.04],['crimson',.94]],
  [['amber',.92],['lotus',1.04],['jade',1.16],['lotus',1.04],['amber',.92]],
  [['jade',.92],['crimson',1.06],['amber',1.20],['crimson',1.06],['jade',.92]]
 ];
 const chosen=schemes[pattern%schemes.length];
 const us=[.14,.32,.50,.68,.86];
 for(let i=0;i<5;i++){
  const [variant,scale]=chosen[i],p=ptAt(us[i]);
  addSilkPalaceLantern({root,x:p[0],y:p[1]-.42*scale,z:p[2],archMats,cube,lights,variant,scale});
 }
}

// Dramatic Soaring Jiangnan Crescent Flying-Eave Roof (深墨黛瓦 + 密排暖光红木飞椽 + 高挑卷翘戗角 + 极细香槟白灯带)
export function buildJiangnanRoof({root,b,y,scale=1,archMats,roofCells,cube,mat,lights,box,withLanterns=true,grand=false}){
 const cx=b.x,cz=b.z;
 const eaveRx=(b.rx+1.52)*scale,eaveRz=(b.rz+1.52)*scale;
 const isSquare=Math.abs(eaveRx-eaveRz)<.9;
 const ridgeRx=isSquare?.20:Math.max(.85,eaveRx-eaveRz*.78);
 const ridgeRz=isSquare?.20:.18;
 const eaveY=y+.06;
 const ridgeY=y+(isSquare?2.85:2.75)*Math.min(1.18,Math.max(.86,scale));
 // Dramatic authentic Shanghai Yuyuan soaring crescent flying-eave corner sweep (Photo 1 & Photo 2!)
 const cornerLift=(grand?.98:.82)*Math.min(1.12,scale);
 const concavePower=1.30;

 const sw=[cx-eaveRx,eaveY,cz+eaveRz],se=[cx+eaveRx,eaveY,cz+eaveRz];
 const ne=[cx+eaveRx,eaveY,cz-eaveRz],nw=[cx-eaveRx,eaveY,cz-eaveRz];
 const tsw=[cx-ridgeRx,ridgeY,cz+ridgeRz],tse=[cx+ridgeRx,ridgeY,cz+ridgeRz];
 const tne=[cx+ridgeRx,ridgeY,cz-ridgeRz],tnw=[cx-ridgeRx,ridgeY,cz-ridgeRz];

 const faces=[[sw,se,tse,tsw],[ne,nw,tnw,tne],[se,ne,tne,tse],[nw,sw,tsw,tnw]];
 const roofCellKey=`${Math.floor(cx/84)}:${Math.floor(cz/84)}`;
 let cellRoofs=roofCells.get(roofCellKey);
 if(!cellRoofs)roofCells.set(roofCellKey,cellRoofs=[]);

 const zAxis=new THREE.Vector3(0,0,1),tmpDir=new THREE.Vector3();
 const addBeam=(color,pA,pB,tw,th,glow=false)=>{
  tmpDir.set(pB[0]-pA[0],pB[1]-pA[1],pB[2]-pA[2]);
  const len=tmpDir.length();
  if(len<.03)return;
  const m=new THREE.Mesh(box,mat(color,glow));
  m.position.set((pA[0]+pB[0])*.5,(pA[1]+pB[1])*.5,(pA[2]+pB[2])*.5);
  m.quaternion.setFromUnitVectors(zAxis,tmpDir.normalize());
  m.scale.set(tw,th,len+.04);
  root.add(m);
  if(glow)lights.push(m);
 };

 for(const [p0,p1,p2,p3] of faces){
  // 1. Glossy ink-black clay barrel tiles on top
  const g=makeJiangnanRoofFace(p0,p1,p2,p3,cornerLift,1.8,1.8,concavePower);
  const m=new THREE.Mesh(g,archMats.slateRoofDay);
  root.add(m);cellRoofs.push(m);

  // Subtle glossy moonlit specular sheen at night (keeps roof sleek ink-dark like Photo 1 & 2!)
  const gN=makeJiangnanRoofFace(
   [p0[0],p0[1]+.025,p0[2]],[p1[0],p1[1]+.025,p1[2]],
   [p2[0],p2[1]+.03,p2[2]],[p3[0],p3[1]+.03,p3[2]],
   cornerLift,1.8,1.8,concavePower
  );
  const mN=new THREE.Mesh(gN,archMats.slateRoofNight);
  root.add(mN);lights.push(mN);

  // 2. Dense carved redwood/mahogany rafter underside (Photo 2 fiery amber-mahogany under-eave glow!)
  const gR=makeEaveRafterUnderside(p0,p1,p2,p3,cornerLift,concavePower,2.1);
  const mR=new THREE.Mesh(gR,archMats.rafterDay);
  root.add(mR);cellRoofs.push(mR);

  const gRN=makeEaveRafterUnderside(
   [p0[0],p0[1]-.015,p0[2]],[p1[0],p1[1]-.015,p1[2]],
   [p2[0],p2[1]-.015,p2[2]],[p3[0],p3[1]-.015,p3[2]],
   cornerLift,concavePower,2.1
  );
  const mRN=new THREE.Mesh(gRN,archMats.rafterNight);
  root.add(mRN);lights.push(mRN);

  // 3. Razor-fine warm champagne-gold micro-LED edge contour hugging all 8 curved eave segments seamlessly!
  let prevEdge=evalJiangnanPoint(p0,p1,p2,p3,0,0,cornerLift,concavePower);
  for(let iu=1;iu<=8;iu++){
   const curEdge=evalJiangnanPoint(p0,p1,p2,p3,iu/8,0,cornerLift,concavePower);
   addBeam('#ffe29c',[prevEdge[0],prevEdge[1]-.006,prevEdge[2]],[curEdge[0],curEdge[1]-.006,curEdge[2]],.024,.024,true);
   prevEdge=curEdge;
  }
 }

 // Main dark-slate ridge beam + subtle champagne-white ridge LED contour + upturned Jiangnan Chiwen finials
 const ridgeSpan=Math.max(.50,ridgeRx*2+.36);
 cube('#3d484c',cx,ridgeY+.10,cz,ridgeSpan,.20,.24);
 cube('#b89248',cx,ridgeY+.22,cz,ridgeSpan+.06,.07,.14);
 const ridgeGlow=cube('#fff0cb',cx,ridgeY+.26,cz,ridgeSpan,.038,.05,true);lights.push(ridgeGlow);
 if(!isSquare){
  for(const sx of [-1,1]){
   cube('#2c3538',cx+sx*(ridgeRx+.06),ridgeY+.34,cz,.24,.38,.20);
   cube('#d4a84e',cx+sx*(ridgeRx-.04),ridgeY+.60,cz,.16,.28,.14);
  }
 }else{
  cube('#d4a84e',cx,ridgeY+.42,cz,.32,.52,.32);
 }

 // 4 Dramatic Sweeping Crescent Hip Ridges (高挑弧形垂脊与刀锋翘角) + Fine Champagne LED Spine + Silk Palace Lanterns!
 const hipConfigs=[[sw,se,tse,tsw,0],[sw,se,tse,tsw,1],[ne,nw,tnw,tne,0],[ne,nw,tnw,tne,1]];
 for(const [bl,br,tr,tl,uCorner] of hipConfigs){
  let prev=evalJiangnanPoint(bl,br,tr,tl,uCorner,1,cornerLift,concavePower);
  prev=[prev[0],prev[1]+.05,prev[2]];
  for(let s=1;s<=3;s++){
   const pt=evalJiangnanPoint(bl,br,tr,tl,uCorner,1-s/3,cornerLift,concavePower);
   const cur=[pt[0],pt[1]+.05,pt[2]];
   addBeam('#2e383c',prev,cur,.14,.15,false);
   // Crisp, razor-thin champagne-gold micro-LED architectural highlight along the curving hip ridge (Photo 1 & 2!)
   addBeam('#ffe4a0',[prev[0],prev[1]+.075,prev[2]],[cur[0],cur[1]+.075,cur[2]],.025,.025,true);
   prev=cur;
  }
  // Soaring tapered crescent sword-tip wing horn (江南高耸卷翘翼角)
  const sx=prev[0]>cx?1:-1,sz=prev[2]>cz?1:-1;
  const midHorn=[prev[0]+sx*.26,prev[1]+.20,prev[2]+sz*.26];
  const tipHorn=[prev[0]+sx*.46,prev[1]+.50,prev[2]+sz*.46];
  addBeam('#252e32',prev,midHorn,.12,.12,false);
  addBeam('#252e32',midHorn,tipHorn,.08,.09,false);
  addBeam('#ffe6a6',[prev[0],prev[1]+.07,prev[2]],[midHorn[0],midHorn[1]+.06,midHorn[2]],.024,.024,true);
  addBeam('#ffe6a6',[midHorn[0],midHorn[1]+.06,midHorn[2]],[tipHorn[0],tipHorn[1]+.04,tipHorn[2]],.021,.021,true);

  if(withLanterns){
   // Refined silk-textured palace lantern tucked gracefully under the upturned wing corner (elevated cleanly above 1F shop lanterns)
   addSilkPalaceLantern({
    root,x:prev[0]-sx*.16,y:prev[1]-.34,z:prev[2]-sz*.16,
    archMats,cube,lights,variant:'crimson',scale:.88
   });
  }
 }
}

// True 3D Projecting Pierced Carved Mahogany Balcony Gallery + Hanging Lotus Pendants + White Plaster Frieze & Relief Bays (Photo 1 & Photo 2!)
export function addYuyuanGalleryFacade({root,b,archMats,cube,lights,outerWalls,side,isSideX,level,seed=0}){
 const baseY=26+(level-1)*4; // 30 for 2F, 34 for 3F
 const span=isSideX?(b.rz*2-.3):(b.rx*2-.3);
 const wallPos=isSideX?(b.x+side*(b.rx-.14)):(b.z+side*(b.rz-.14));
 const proj=.74; // Real 3D projecting balcony walkway!
 const rot=isSideX?(side>0?Math.PI/2:-Math.PI/2):(side>0?0:Math.PI);

 const place=(offAlong,y,outDist,w,h,d,colorOrMat,isGlow=false,isOuter=true)=>{
  const px=isSideX?(wallPos+side*outDist):(b.x+offAlong);
  const pz=isSideX?(b.z+offAlong):(wallPos+side*outDist);
  const sx=isSideX?d:w,sz=isSideX?w:d;
  let m;
  if(typeof colorOrMat==='string'){
   m=cube(colorOrMat,px,y,pz,sx,h,sz,isGlow);
  }else{
   m=new THREE.Mesh(makeTiledBox(sx,h,sz,2.6,2.6),colorOrMat);
   m.position.set(px,y,pz);root.add(m);
  }
  if(isGlow)lights.push(m);
  else if(isOuter)outerWalls.push(m);
  return m;
 };

 // 1. Crisp 3D projecting carved mahogany balcony floor slab + warm-lit creamy white plaster fascia apron below!
 place(0,baseY+.06,proj*.52,span+.35,.16,proj+.12,'#4a2210');
 place(0,baseY-.12,proj*.30,span+.20,.26,proj*.45,'#eae3d2'); // Creamy white plaster cornice beam (Photo 2!)
 place(0,baseY-.12,proj*.54,span+.18,.24,.03,'#e8c480',true,false); // Warm night cornice wash on balcony white plaster apron!
 place(0,baseY-.01,proj*.55,span+.16,.045,.045,'#ffdfa0',true,false); // Crisp cove uplight grazing the plaster & carved woodwork!

 // 2. Carved wooden corbel brackets (牛腿托架) + vertical gilded hanging lotus pendants (垂莲柱/挂落) under eave!
 const bCount=Math.max(3,Math.round(span/2.6));
 for(let i=0;i<=bCount;i++){
  const off=(i/bCount-.5)*(span-.35);
  // Under-balcony carved mahogany bracket
  place(off,baseY-.26,proj*.42,.14,.28,proj*.65,'#4a2210');
  // Balcony corner/bay vertical carved mahogany railing post + golden finial cap
  place(off,baseY+.62,proj,.13,1.02,.13,'#4a2010');
  place(off,baseY+1.16,proj,.17,.09,.17,'#d8a446');
  // Hanging carved mahogany & gold lotus drop-pendant (垂莲柱) suspended from the eave above (Photo 1 right!)
  place(off,baseY+3.55,proj+.08,.12,.58,.12,'#5c2612');
  place(off,baseY+3.24,proj+.08,.16,.12,.16,'#dfa948');
 }

 // 3. TRUE 3D PIERCED CARVED ROSEWOOD BALCONY FRETWORK RAILING (真镂空万字纹雕花护栏 — alphaTest cutout!)
 const repU=Math.max(2,Math.round(span/2.2));
 const fGeo=new THREE.PlaneGeometry(span,1.02);
 const fUv=fGeo.attributes.uv;
 for(let i=0;i<fUv.count;i++)fUv.setXY(i,fUv.getX(i)*repU,fUv.getY(i));
 const fx=isSideX?(wallPos+side*proj):b.x;
 const fz=isSideX?b.z:(wallPos+side*proj);
 const fDay=new THREE.Mesh(fGeo,archMats.fretDay);
 fDay.position.set(fx,baseY+.62,fz);fDay.rotation.y=rot;root.add(fDay);outerWalls.push(fDay);
 const fNight=new THREE.Mesh(fGeo.clone(),archMats.fretNight);
 fNight.position.set(fx+(isSideX?side*.016:0),baseY+.62,fz+(isSideX?0:side*.016));fNight.rotation.y=rot;root.add(fNight);lights.push(fNight);

 // 4. HIGH-CONTRAST ALTERNATING UPPER WALL BAYS BEHIND THE 3D BALCONY (NO ALL-YELLOW WINDOWS!!):
 //    - Recessed warm-lit white plaster frieze right under the glowing mahogany rafters (Photo 2!)
 place(0,baseY+3.55,.22,span-.1,.52,.10,'#f0e9db');
 place(0,baseY+3.55,.28,span-.14,.48,.025,'#d9b172',true,false); // Warm architectural wash eliminating cold blue-grey plaster band at night!
 place(0,baseY+3.31,.29,span-.2,.055,.045,'#ffe2a0',true,false); // Soft warm uplight strip washing the white plaster & mahogany rafters above!

 //    - Split the facade into 3 rich architectural bays: flanking White Plaster + Gilded Wood Relief Panels (Photo 1!) + central Carved Dark-Glass Rosewood Windows!
 const winSpan=span*.62,flankW=Math.max(1.1,(span-winSpan)*.48);
 const isWarmAccent=((seed*37+level*13)%100)<24; // ONLY ~24% of upper bays softly warm-lit; 76% classy dark reflective carved casements!
 const wRepU=Math.max(2,Math.round(winSpan/1.05));
 const wGeo=new THREE.PlaneGeometry(winSpan,2.15);
 const wUv=wGeo.attributes.uv;
 for(let i=0;i<wUv.count;i++)wUv.setXY(i,wUv.getX(i)*wRepU,wUv.getY(i)*1.4);
 const wx=isSideX?(wallPos+side*.24):b.x;
 const wz=isSideX?b.z:(wallPos+side*.24);
 const wDay=new THREE.Mesh(wGeo,archMats.winDay);
 wDay.position.set(wx,baseY+2.05,wz);wDay.rotation.y=rot;root.add(wDay);outerWalls.push(wDay);
 const wNight=new THREE.Mesh(wGeo.clone(),isWarmAccent?archMats.winNightWarm:archMats.winNightDark);
 wNight.position.set(wx+(isSideX?side*.018:0),baseY+2.05,wz+(isSideX?0:side*.018));wNight.rotation.y=rot;root.add(wNight);lights.push(wNight);

 // Flanking Creamy White Plaster + Vertical Carved Golden Wood Relief Panels (Photo 1 center-left!)
 if(flankW>=1.0){
  for(const s of [-1,1]){
   const off=s*(winSpan*.5+flankW*.5);
   const rGeo=new THREE.PlaneGeometry(flankW-.08,2.55);
   const rx=isSideX?(wallPos+side*.25):(b.x+off);
   const rz=isSideX?(b.z+off):(wallPos+side*.25);
   const rDay=new THREE.Mesh(rGeo,archMats.reliefDay);
   rDay.position.set(rx,baseY+2.02,rz);rDay.rotation.y=rot;root.add(rDay);outerWalls.push(rDay);
   const rNight=new THREE.Mesh(rGeo.clone(),archMats.reliefNight);
   rNight.position.set(rx+(isSideX?side*.018:0),baseY+2.02,rz+(isSideX?0:side*.018));rNight.rotation.y=rot;root.add(rNight);lights.push(rNight);
  }
 }
}

// Build Iconic Two-Tier Octagonal Huxinting Teahouse (湖心亭 · 重檐八角攒尖顶 · 密排红木飞椽 + 丝绸雕花宫灯)
export function buildHuxintingOctagonal({root,b,archMats,roofCells,cube,mat,lights,box,fixtureBounds,outerWalls}){
 const cx=b.x,cz=b.z;
 cube('#dfd9ca',cx,25.92,cz,8.0,.24,8.0);
 cube('#9e9b8e',cx,25.70,cz,8.25,.18,8.25);

 const colGeo=new THREE.CylinderGeometry(.17,.19,3.8,8);
 const colMat=mat('#8c2219');
 const plinthMat=mat('#e4dfd2');
 for(let i=0;i<8;i++){
  const ang=(i+.5)*Math.PI/4;
  const px=cx+Math.cos(ang)*2.95,pz=cz+Math.sin(ang)*2.95;
  cube('#7c8279',px,23.5,pz,.50,4.8,.50);
  const plinth=new THREE.Mesh(new THREE.CylinderGeometry(.25,.30,.34,8),plinthMat);
  plinth.position.set(px,26.17,pz);root.add(plinth);
  const col=new THREE.Mesh(colGeo,colMat);
  col.position.set(px,28.05,pz);root.add(col);
  cube('#d6a442',px,29.72,pz,.40,.12,.40);
 }
 for(const sx of [-1,1])for(const sz of [-1,1]){
  fixtureBounds.push({x:cx+sx*(b.rx-.35),z:cz+sz*(b.rz-.35),rx:.28,rz:.28,y:26,h:3.6});
 }
 for(const side of [-1,1]){
  cube('#6e3a20',cx,26.55,cz+side*(b.rz-.22),b.rx*2-.7,.46,.14);
  cube('#4c2614',cx,26.86,cz+side*(b.rz-.22),b.rx*2-.5,.09,.18);
  fixtureBounds.push({x:cx,z:cz+side*(b.rz-.22),rx:b.rx-.35,rz:.18,y:26,h:1.1});
 }
 for(let i=0;i<8;i++){
  const a1=(i+.5)*Math.PI/4,a2=(i+1.5)*Math.PI/4;
  const x1=cx+Math.cos(a1)*2.95,z1=cz+Math.sin(a1)*2.95;
  const x2=cx+Math.cos(a2)*2.95,z2=cz+Math.sin(a2)*2.95;
  const len=Math.hypot(x2-x1,z2-z1);
  const beam=cube('#4a2614',(x1+x2)*.5,29.88,(z1+z2)*.5,len+.15,.30,.26);
  beam.rotation.y=-Math.atan2(z2-z1,x2-x1);
  const goldTrim=cube('#d8a642',(x1+x2)*.5,29.70,(z1+z2)*.5,len+.10,.08,.30);
  goldTrim.rotation.y=-Math.atan2(z2-z1,x2-x1);
 }

 const roofCellKey=`${Math.floor(cx/84)}:${Math.floor(cz/84)}`;
 let cellRoofs=roofCells.get(roofCellKey);
 if(!cellRoofs)roofCells.set(roofCellKey,cellRoofs=[]);
 const zAx=new THREE.Vector3(0,0,1),dV=new THREE.Vector3();

 function addOctagonalRoof(yBase,rOuter,rInner,height,cornerLift,withCornerLanterns){
  const addOctBeam=(color,pA,pB,tw,th,glow=false)=>{
   dV.set(pB[0]-pA[0],pB[1]-pA[1],pB[2]-pA[2]);
   const len=dV.length();
   if(len<.03)return;
   const bm=new THREE.Mesh(box,mat(color,glow));
   bm.position.set((pA[0]+pB[0])*.5,(pA[1]+pB[1])*.5,(pA[2]+pB[2])*.5);
   bm.quaternion.setFromUnitVectors(zAx,dV.normalize());
   bm.scale.set(tw,th,len+.04);root.add(bm);
   if(glow)lights.push(bm);
  };
  for(let i=0;i<8;i++){
   // Counter-clockwise angle order (a0 -> a1) makes FrontSide face outward/upward for slate & downward for rafters!
   const a0=(i+1.5)*Math.PI/4,a1=(i+.5)*Math.PI/4;
   const bl=[cx+Math.cos(a0)*rOuter,yBase,cz+Math.sin(a0)*rOuter];
   const br=[cx+Math.cos(a1)*rOuter,yBase,cz+Math.sin(a1)*rOuter];
   const tl=[cx+Math.cos(a0)*rInner,yBase+height,cz+Math.sin(a0)*rInner];
   const tr=[cx+Math.cos(a1)*rInner,yBase+height,cz+Math.sin(a1)*rInner];

   const g=makeJiangnanRoofFace(bl,br,tr,tl,cornerLift,1.6,1.6,1.30);
   const m=new THREE.Mesh(g,archMats.slateRoofDay);
   root.add(m);cellRoofs.push(m);

   const gN=makeJiangnanRoofFace(
    [bl[0],bl[1]+.025,bl[2]],[br[0],br[1]+.025,br[2]],
    [tr[0],tr[1]+.03,tr[2]],[tl[0],tl[1]+.03,tl[2]],
    cornerLift,1.6,1.6,1.30
   );
   const mN=new THREE.Mesh(gN,archMats.slateRoofNight);
   root.add(mN);lights.push(mN);

   // Carved glowing redwood rafter underside under octagonal flying eaves!
   const gR=makeEaveRafterUnderside(bl,br,tr,tl,cornerLift,1.30,1.9);
   const mR=new THREE.Mesh(gR,archMats.rafterDay);
   root.add(mR);cellRoofs.push(mR);
   const gRN=makeEaveRafterUnderside(
    [bl[0],bl[1]-.015,bl[2]],[br[0],br[1]-.015,br[2]],
    [tr[0],tr[1]-.015,tr[2]],[tl[0],tl[1]-.015,tl[2]],
    cornerLift,1.30,1.9
   );
   const mRN=new THREE.Mesh(gRN,archMats.rafterNight);
   root.add(mRN);lights.push(mRN);

   let prev=evalJiangnanPoint(bl,br,tr,tl,0,1,cornerLift,1.30);
   prev=[prev[0],prev[1]+.05,prev[2]];
   for(let s=1;s<=3;s++){
    const pt=evalJiangnanPoint(bl,br,tr,tl,0,1-s/3,cornerLift,1.30);
    const cur=[pt[0],pt[1]+.05,pt[2]];
    addOctBeam('#2e383c',prev,cur,.13,.14,false);
    addOctBeam('#fff1cf',[prev[0],prev[1]+.07,prev[2]],[cur[0],cur[1]+.07,cur[2]],.032,.032,true);
    prev=cur;
   }
   // Continuous sculpted upturned crescent wing horn (no detached floating cube!)
   const ux=Math.cos(a0),uz=Math.sin(a0);
   const midHorn=[prev[0]+ux*.20,prev[1]+.16,prev[2]+uz*.20];
   const tipHorn=[prev[0]+ux*.38,prev[1]+.42,prev[2]+uz*.38];
   addOctBeam('#252e32',prev,midHorn,.11,.11,false);
   addOctBeam('#252e32',midHorn,tipHorn,.075,.085,false);
   addOctBeam('#fff2d2',[prev[0],prev[1]+.06,prev[2]],[midHorn[0],midHorn[1]+.05,midHorn[2]],.028,.028,true);
   addOctBeam('#fff2d2',[midHorn[0],midHorn[1]+.05,midHorn[2]],[tipHorn[0],tipHorn[1]+.04,tipHorn[2]],.024,.024,true);

   if(withCornerLanterns){
    addSilkPalaceLantern({
     root,x:cx+ux*(rOuter-.14),y:prev[1]-.46,z:cz+uz*(rOuter-.14),
     archMats,cube,lights,variant:'crimson',scale:.92
    });
   }
  }
 }

 addOctagonalRoof(29.95,4.95,2.20,1.72,.82,true);

 // 2F Octagonal Tea Chamber with 3D Pierced Carved Rosewood Balustrade + Subdued Warm Carved Lattice Windows!
 const upperR=2.22;
 for(let i=0;i<8;i++){
  const a0=(i+.5)*Math.PI/4,a1=(i+1.5)*Math.PI/4;
  const x0=cx+Math.cos(a0)*upperR,z0=cz+Math.sin(a0)*upperR;
  const x1=cx+Math.cos(a1)*upperR,z1=cz+Math.sin(a1)*upperR;
  const mx=(x0+x1)*.5,mz=(z0+z1)*.5,faceW=Math.hypot(x1-x0,z1-z0);
  const yaw=Math.atan2(mx-cx,mz-cz);
  const nx=Math.sin(yaw),nz=Math.cos(yaw);

  const uCol=new THREE.Mesh(new THREE.CylinderGeometry(.13,.14,3.1,8),colMat);
  uCol.position.set(x0,32.95,z0);root.add(uCol);

  const wDay=new THREE.Mesh(new THREE.PlaneGeometry(faceW-.12,2.45),archMats.winDay);
  wDay.position.set(mx,32.95,mz);wDay.rotation.y=yaw;root.add(wDay);outerWalls.push(wDay);

  // Huxinting is the glowing crown jewel on the lake — warm subdued rosewood latticework + 3D pierced balcony railing!
  const wNight=new THREE.Mesh(new THREE.PlaneGeometry(faceW-.12,2.45),archMats.winNightWarm);
  wNight.position.set(mx+nx*.03,32.95,mz+nz*.03);wNight.rotation.y=yaw;root.add(wNight);lights.push(wNight);

  const rDay=new THREE.Mesh(new THREE.PlaneGeometry(faceW+.12,.82),archMats.fretDay);
  rDay.position.set(mx+nx*.34,31.95,mz+nz*.34);rDay.rotation.y=yaw;root.add(rDay);outerWalls.push(rDay);
  const rNight=new THREE.Mesh(new THREE.PlaneGeometry(faceW+.12,.82),archMats.fretNight);
  rNight.position.set(mx+nx*.36,31.95,mz+nz*.36);rNight.rotation.y=yaw;root.add(rNight);lights.push(rNight);
 }
 const coreCyl=new THREE.Mesh(new THREE.CylinderGeometry(upperR-.16,upperR-.16,3.0,8),mat('#26150c'));
 coreCyl.position.set(cx,32.95,cz);root.add(coreCyl);

 addOctagonalRoof(34.35,4.15,.16,3.25,.88,true);
 cube('#cfa040',cx,37.75,cz,.68,.38,.68);
 cube('#f0c658',cx,38.22,cz,.48,.58,.48);
 cube('#ffe68a',cx,38.76,cz,.24,.56,.24);
 const finialGlow=cube('#ffe88a',cx,38.40,cz,.34,.88,.34,true);lights.push(finialGlow);

 // Center silk palace lantern inside 1F open tea gallery
 addSilkPalaceLantern({root,x:cx,y:29.15,z:cz,archMats,cube,lights,variant:'amber',scale:1.15});
}

// Stepped Whitewashed Huizhou Horse-Head Gable Firewalls (徽派三叠马头墙)
export function addHuizhouMatouqiang({root,b,archMats,cube,outerWalls}){
 const topY=26+b.levels*4;
 const matWhite=archMats.whitewash;
 const alongZ=b.rz>=b.rx;
 for(const side of [-1,1]){
  for(let t=0;t<3;t++){
   const span=(alongZ?b.rx:b.rz)*2*(1-t*.26);
   const h=1.05+t*.75;
   const y=topY+h*.5-.2;
   const thick=.36;
   if(alongZ){
    const wz=b.z+side*(b.rz+.06);
    const m=new THREE.Mesh(makeTiledBox(span,h,thick,3,3),matWhite);
    m.position.set(b.x,y,wz);root.add(m);outerWalls.push(m);
    cube('#1e2629',b.x,topY+h-.14,wz,span+.34,.14,.58);
    cube('#3d494d',b.x,topY+h-.04,wz,span+.44,.08,.24);
   }else{
    const wx=b.x+side*(b.rx+.06);
    const m=new THREE.Mesh(makeTiledBox(thick,h,span,3,3),matWhite);
    m.position.set(wx,y,b.z);root.add(m);outerWalls.push(m);
    cube('#1e2629',wx,topY+h-.14,b.z,.58,.14,span+.34);
    cube('#3d494d',wx,topY+h-.04,b.z,.24,.08,span+.44);
   }
  }
 }
}

// Grand 3-Tier Imperial Ming-Qing North Entrance Paifang (豫园 · 海上名园 三楼冲天大牌坊)
export function buildYuyuanGrandPaifang({root,gateX,gateZ,archMats,roofCells,cube,mat,board,lights,box,fixtureBounds,outerWalls}){
 for(const [x1,x2] of [[-62,-48.6],[-44.4,-31]]){
  const w=x2-x1,cx=(x1+x2)*.5;
  const wallN=new THREE.Mesh(makeTiledBox(w,3.12,1.16,3.4,3.1),archMats.whitewash);
  wallN.position.set(cx,27.56,146.5);root.add(wallN);outerWalls.push(wallN);
  cube('#1e2629',cx,29.22,146.5,w+.24,.24,1.42);
  cube('#3b474b',cx,29.40,146.5,w+.30,.14,.46);
 }
 for(const px of [-48.6,-44.4]){
  cube('#ded8c8',px,27.7,146.5,.92,3.4,1.28);
  cube('#1e2629',px,29.52,146.5,1.22,.24,1.52);
  cube('#cfa24c',px,29.74,146.5,.36,.24,.36);
 }

 const colMat=mat('#8c2219');
 for(const [idx,px] of [gateX-3.8,gateX-1.6,gateX+1.6,gateX+3.8].entries()){
  const isInner=idx===1||idx===2;
  const h=isInner?6.3:5.1;
  cube('#e4dfd2',px,26.32,gateZ,.64,.64,.64);
  cube('#d2cbb8',px,26.46,gateZ,.44,.88,1.26);
  const col=new THREE.Mesh(new THREE.CylinderGeometry(.24,.26,h,8),colMat);
  col.position.set(px,26.5+h*.5,gateZ);root.add(col);
  cube('#d6a442',px,26.82,gateZ,.54,.12,.54);
  cube('#d6a442',px,26.3+h,gateZ,.56,.14,.56);
  fixtureBounds.push({x:px,z:gateZ,rx:.28,rz:.28,y:26,h:5.2});
 }
 cube('#6b1c15',gateX,31.7,gateZ,3.9,.42,.42);
 cube('#d8a642',gateX,31.46,gateZ,3.8,.08,.48);
 cube('#d8a642',gateX,31.94,gateZ,3.8,.08,.48);
 cube('#5a2c18',gateX,30.0,gateZ,8.6,.34,.36);
 cube('#d8a642',gateX,29.82,gateZ,8.5,.07,.42);
 for(const sx of [-2.85,2.85]){
  cube('#6b1c15',gateX+sx,30.7,gateZ,2.3,.34,.34);
  cube('#d8a642',gateX+sx,30.52,gateZ,2.2,.06,.40);
 }

 buildJiangnanRoof({
  root,b:{x:gateX,z:gateZ,rx:2.2,rz:.35},y:32.35,scale:.92,
  archMats,roofCells,cube,mat,lights,box,withLanterns:false,grand:true
 });
 for(const sx of [-2.9,2.9]){
  buildJiangnanRoof({
   root,b:{x:gateX+sx,z:gateZ,rx:1.25,rz:.30},y:31.15,scale:.88,
   archMats,roofCells,cube,mat,lights,box,withLanterns:true,grand:false
  });
 }
 board('豫园 · 海上名园',gateX,30.72,gateZ-.34,3.65,.82,Math.PI);
 board('豫园 · 海上名园',gateX,30.72,gateZ+.34,3.65,.82,0);
}
