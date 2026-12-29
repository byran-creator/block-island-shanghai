import {createBundWalkers} from './bund-walkers.js';
import {createStreetSignArt} from './street-sign-art.js';
import {createLujiazuiPeople,createLujiazuiFlow} from './lujiazui-life.js';
import {createBusPassengers} from './bus-passengers.js';
import {createStreetCrowd,moveShopper} from './street-crowd.js';
import {createPedestrianVehicleIndex} from './pedestrian-traffic.js';
import {styleNpc} from './npc-appearance.js';
import {createProduct,SHOP_PRODUCTS,BRAND_PRODUCTS} from './city-products.js';
import {signalPhase} from './city-traffic.js';
import * as THREE from './three.module.js';
import {updateHudHidden,updateHudText} from './hud-text.js';
import {batchMeshes,staticMeshes} from './mesh-batch.js';
import {DENSE_BUILDINGS} from './city-layout.js';
import {riverWestEdge,riverEastEdge,MAGNOLIA} from './shanghai-map.js';
import {overlaps} from './world.js';
import {boatWorld} from './boat-support.js';
import {shopSignAnchor} from './shop-sign-layout.js';
import {getStripedAwningTexture,getShowcaseDisplayTexture,getLuxuryStorefrontTexture,getMetroPortalTexture,getNanjingSteleTexture,getNanjingSteleBackTexture,getNanjingShowcaseAtlas,getNanjingHeroNeonAtlas,getTramBrowSignTexture,getTramWindowTexture,getWarmLampPoolTexture,NANJING_HERO_SIGNS,HERITAGE_BRANDS} from './shanghai-textures.js';

export const SHOP_NAMES=['永安百货','先施公司','沈大成','老凤祥','泰康食品','亨达利钟表','朵云轩','和平饭店','第一食品','培丽丝绸'];
export const NEON_COLORS=['#ff4f9c','#42eaff','#ab71ff','#ffe176','#49efbb'];
export const FERRY_STOPS=[{name:'金陵东路渡口',x:riverWestEdge(185)-11,z:185,y:26},{name:'东昌路渡口',x:riverEastEdge(136)+8,z:136,y:26}];
export function ferryPhase(time){const t=((time%94)+94)%94;if(t<12)return {port:0,u:0};if(t<47)return {port:null,u:(t-12)/35};if(t<59)return {port:1,u:1};return {port:null,u:1-(t-59)/35};}
export function ferryPosition(time){const phase=ferryPhase(time),a={x:riverWestEdge(185)+7,z:185},b={x:riverEastEdge(136)-13,z:136};return {...phase,x:a.x+(b.x-a.x)*phase.u,z:a.z+(b.z-a.z)*phase.u,y:22.3,yaw:Math.atan2(b.x-a.x,b.z-a.z)+(time%94<59?Math.PI:0)};}

export function createCityActivity({scene,world,getPos,getState,teleport,lookAt=()=>{},notify,pause,resume,onProgress,getVehicles=()=>[],onEvent=()=>{},onTramBell=()=>{},extraCrowd=[],otherPeople=[],getTrafficTime=null,transit=null,solidAt=()=>false,simulationInterest=null}){
 const $=id=>document.getElementById(id),root=new THREE.Group(),signs=[],neons=[],vendors=[],tourists=[],stalls=[];root.name='nanjing-street-life';scene.add(root);
 const box=new THREE.BoxGeometry(1,1,1),mats=new Map(),signArt=createStreetSignArt();let clock=0,ride=null,panel=false,cooldown=0,purchases=0,lastSignNight=null,lastLightNight=null;const goods=Object.fromEntries(Object.keys(SHOP_PRODUCTS).map(k=>[k,0]));
 const windowGlassMat=new THREE.MeshLambertMaterial({color:'#e8f4f8',transparent:true,opacity:.17,depthWrite:false,side:THREE.DoubleSide}),caseGlassMat=new THREE.MeshLambertMaterial({color:'#d2eef2',transparent:true,opacity:.16,depthWrite:false}),caseLidMat=new THREE.MeshLambertMaterial({color:'#d2eef2',transparent:true,opacity:.12,depthWrite:false}),awningMats=new Map();
 let showcaseBaseMat=null,tramRide=null;
 function material(color,glow=false){const key=color+glow;if(!mats.has(key))mats.set(key,glow?new THREE.MeshBasicMaterial({color}):new THREE.MeshLambertMaterial({color}));return mats.get(key);}
 function cube(parent,color,x,y,z,sx,sy,sz,glow=false){const m=new THREE.Mesh(box,material(color,glow));m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.userData.range=240;parent.add(m);return m;}
 function board(text,color,x,y,z,w,h,angle=0,graffiti=false,brandIndex=-1,style='horizontal'){
  const {geometry,day,night}=signArt.get(text,color,w,h,graffiti,brandIndex,style);
  const m=new THREE.Mesh(geometry,lastSignNight?night:day);m.position.set(x,y,z);m.rotation.y=angle;m.userData.range=240;m.updateMatrix();m.matrixAutoUpdate=false;root.add(m);signs.push({mesh:m,day,night});return m;
 }
 const fronts=DENSE_BUILDINGS.filter(b=>b.id.startsWith('nanjing-'));
 for(const [index,b]of fronts.entries()){
  const i=b.streetIndex??index;
  const side=b.entranceSide,brand=HERITAGE_BRANDS[i%HERITAGE_BRANDS.length],name=brand.name,color=brand.color,front=shopSignAnchor(b,30.3),{angle}=front;
  // Keep core vista ground floors pure travertine stone arches & bright showcases (compact transom plates tucked cleanly inside doorway frieze)
  const nearMetroCanopy=(wx,sd)=>(sd>0&&wx>=-139.2&&wx<=-133.8)||(sd<0&&wx>=-108.2&&wx<=-102.8);
  const inHeroCorridor=b.x>=-95&&b.x<=-45;
  const signZ=front.z+side*(inHeroCorridor?.17:.24);
  const signVariant=i%3;
  if(signVariant===0){
   // Type A: Compact Heritage Entrance Transom + Dual-Sided Vertical Blade Sign
   const lintelW=inHeroCorridor?1.52:Math.min(b.rx*1.1,2.85),lintelH=inHeroCorridor?.30:.60,lintelY=inHeroCorridor?29.06:29.74;
   cube(root,'#261d14',front.x,lintelY,signZ-side*.04,lintelW+.08,lintelH+.05,.08);
   board(name,color,front.x,lintelY,signZ+side*.02,lintelW,lintelH,angle,false,i,'horizontal');
   const bladeOffset=i===9?(b.rx-2.3):i===18?(-b.rx+.1):(i%2?-b.rx+1.2:b.rx-1.2),bladeX=front.x+bladeOffset;
   // Tuck legacy blades in the hero vista closer to wall so our 7 crisp Art Deco hero lightboxes lead the street cleanly
   const bladeZ=front.z+side*(inHeroCorridor?.94:1.78),bW=inHeroCorridor?.72:1.14,bH=inHeroCorridor?2.35:3.60,bY=inHeroCorridor?32.2:32.4;
   cube(root,'#241e17',bladeX,bY,bladeZ,.11,bH+.05,bW+.04);
   cube(root,'#d4af37',bladeX,bY+bH/2+.06,bladeZ,.14,.12,bW+.10);
   cube(root,'#d4af37',bladeX,bY-bH/2-.06,bladeZ,.14,.12,bW+.10);
   board(name,color,bladeX+.062,bY,bladeZ,bW,bH,Math.PI/2,false,i,'vertical-blade');
   board(name,color,bladeX-.062,bY,bladeZ,bW,bH,-Math.PI/2,false,i,'vertical-blade');
   neons.push(cube(root,color,bladeX,bY+bH/2+.10,bladeZ,.13,.04,bW+.06,true),cube(root,color,bladeX,bY-bH/2-.10,bladeZ,.13,.04,bW+.06,true),cube(root,color,bladeX,bY,bladeZ+side*(bW/2+.04),.13,bH+.08,.04,true));
   const innerZ=bladeZ-side*(bW/2+.02),wallZ=front.z+side*.06,armLen=Math.max(.12,Math.abs(innerZ-wallZ)),armMidZ=(innerZ+wallZ)/2;
   cube(root,'#1a1816',bladeX,bY+bH*.35,armMidZ,.06,.06,armLen);
   cube(root,'#1a1816',bladeX,bY-bH*.35,armMidZ,.06,.06,armLen);
   cube(root,'#2a231b',bladeX,bY,wallZ,.12,bH*.82,.06);
   cube(root,'#1a1816',bladeX,bY,armMidZ,.05,.05,armLen*.85);
   const topBrace=cube(root,'#1a1816',bladeX,bY+bH*.42,armMidZ,.05,.05,armLen*1.12);
   topBrace.rotation.x=side*.42;
   const botBrace=cube(root,'#1a1816',bladeX,bY-bH*.42,armMidZ,.05,.05,armLen*1.12);
   botBrace.rotation.x=-side*.42;
  }else if(signVariant===1){
   // Type B: Sleek Classical Arched Entrance Transom (keeps sandstone arches & upper brickwork dominant)
   const archW=inHeroCorridor?1.52:Math.min(b.rx*1.12,2.85),archH=inHeroCorridor?.32:.64,archY=inHeroCorridor?29.06:29.74;
   cube(root,'#261d14',front.x,archY,signZ-side*.04,archW+.08,archH+.05,.08);
   board(name,color,front.x,archY,signZ+side*.02,archW,archH,angle,false,i,'arch');
   if(!inHeroCorridor)cube(root,'#ded5bc',front.x,30.10,signZ+side*.03,archW+.20,.12,.16);
  }else{
   // Type C: Compact Lacquer Calligraphy Lintel + Flanking Antique Gold Seals
   const boardW=inHeroCorridor?1.50:Math.min(b.rx*1.1,2.80),boardH=inHeroCorridor?.30:.60,boardY=inHeroCorridor?29.06:29.74;
   cube(root,'#261d14',front.x,boardY,signZ-side*.04,boardW+.08,boardH+.05,.08);
   board(name,color,front.x,boardY,signZ+side*.02,boardW,boardH,angle,false,i,'horizontal');
   board(brand.seal,brand.border,front.x-1.22,boardY,signZ+side*.03,.32,.32,angle,true,i,'medallion');
   board(brand.seal,brand.border,front.x+1.22,boardY,signZ+side*.03,.32,.32,angle,true,i,'medallion');
  }
  // Storefront ground floor display glazing & bronze entrance frames (strictly clear of Metro #1/#4 canopies!)
  const storeW=Math.min(b.rx*1.8,5.2);
  // Open walk-through grand entrance with brushed brass architrave, transparent French glass sidelights & warm backlit golden doorway foyer!
  const archX0=front.x-storeW/2-.05,archX1=front.x+storeW/2+.05;
  const clampedX0=(side<0&&archX0<-102.8&&archX1>-102.8)?-102.8:archX0;
  const clampedX1=(side>0&&archX1>-139.2&&archX0<-139.2)?-139.2:archX1;
  if(clampedX1-clampedX0>.4&&!nearMetroCanopy((clampedX0+clampedX1)/2,side))cube(root,'#d8b461',(clampedX0+clampedX1)/2,29.25,front.z+side*.18,clampedX1-clampedX0,.16,.14);
  if(!nearMetroCanopy(front.x-1.3,side))cube(root,'#a88438',front.x-1.3,27.8,front.z+side*.16,.20,2.7,.12);
  if(!nearMetroCanopy(front.x+1.3,side))cube(root,'#a88438',front.x+1.3,27.8,front.z+side*.16,.20,2.7,.12);
  if(!nearMetroCanopy(front.x-1.2,side)&&!nearMetroCanopy(front.x+1.2,side))cube(root,'#d8b461',front.x,26.05,front.z+side*.1,2.5,.08,.25); // Brass threshold
  // Crystal-clear transparent glass doorway sidelights framing the wide walk-in boutique portal (straight view into warm golden shop interior!)
  if(!nearMetroCanopy(front.x-1.15,side)&&!nearMetroCanopy(front.x+1.15,side)){
   for(const sx of [-1.06,1.06]){
    cube(root,'#2b2219',front.x+sx,27.64,front.z+side*.15,.04,2.80,.06);
    const dg=cube(root,'#e8f4f8',front.x+sx+(sx>0?.12:-.12),27.64,front.z+side*.15,.22,2.76,.02);
    dg.material=windowGlassMat;dg.userData.range=120;
   }
  }
  neons.push(cube(root,'#fff3c7',front.x,29.10,front.z-side*.32,2.52,.14,.64,true)); // Radiant warm golden foyer ceiling glow!
  // Architectural storefront variety by streetIndex % 3:
  // 0 = pure transparent doorway into golden shop + flush golden gallery arches (no display box)
  // 1 = flagship 3D transparent luxury display showcases flanking the golden open doorway
  // 2 = original carved historic stone mansion facade (no flanking showcase windows at all!)
  const showcaseCat=/食品|沈大成|冠生园|邵万生|泰康/.test(name)?0:/凤祥|亨达利|亨得利/.test(name)?1:/永安|先施|和平|培丽/.test(name)?2:3;
  if(i%3===1)for(const sideCase of [-1,1]){
   const cx=front.x+sideCase*3.18;
   if(nearMetroCanopy(cx-1.4,side)||nearMetroCanopy(cx+1.4,side))continue;
   const zBack=front.z+side*.05,zMid=front.z+side*.20,zFront=front.z+side*.35;
   // Outer dark-bronze boutique perimeter framing + slim architectural mullions
   cube(root,'#231b14',cx,26.14,zMid,2.74,.18,.34); // polished dark bronze & marble kickplate
   cube(root,'#231b14',cx,29.18,zMid,2.74,.10,.34); // top bronze cornice
   cube(root,'#d8b461',cx,26.25,zFront,2.72,.04,.06); // brushed gold sill trim
   cube(root,'#d8b461',cx,29.11,zFront,2.72,.04,.06); // brushed gold upper valance
   cube(root,'#231b14',cx-1.35,27.68,zMid,.07,2.96,.34);
   cube(root,'#231b14',cx+1.35,27.68,zMid,.07,2.96,.34);
   cube(root,'#2c2219',cx-.44,27.68,zFront,.035,2.84,.04); // slender bronze glass mullions
   cube(root,'#2c2219',cx+.44,27.68,zFront,.035,2.84,.04);
   // Fluted warm champagne-ivory luxury interior backdrop + warm golden cove lighting (glows richly at night!)
   cube(root,'#ede0c5',cx,27.68,zBack,2.60,2.82,.05);
   for(const fx of [-1.05,-.52,0,.52,1.05])cube(root,'#d9c398',cx+fx,27.68,zBack+side*.03,.06,2.78,.04);
   neons.push(cube(root,'#ffefc4',cx,27.68,zBack+side*.045,2.48,2.66,.02,true)); // Warm illuminated satin boutique backdrop!
   // 3 recessed warm halogen track spotlights tucked under the brass top valance
   for(const sx of [-.82,0,.82]){
    cube(root,'#1c1712',cx+sx,29.06,zMid,.12,.09,.12);
    neons.push(cube(root,'#fff9df',cx+sx,29.00,zMid,.09,.04,.09,true));
   }
   // Walnut & marble floor plinth inside the 3D display vitrine
   cube(root,'#342217',cx,26.42,zMid,2.56,.36,.28);
   cube(root,'#f0e5cf',cx,26.62,zMid,2.52,.05,.26);
   cube(root,'#d6b15e',cx,26.64,zFront-side*.03,2.52,.03,.04);
   if(showcaseCat===0){
    // Heritage Patisserie & Confectionery Vitrine: 3-tier gilded marble shelves + 3D cakes, mooncake tins & gift boxes
    for(const sy of [27.18,27.78,28.36]){
     cube(root,'#f4ebd8',cx,sy,zMid-.02*side,2.36,.05,.22);
     cube(root,'#d6b15e',cx,sy-.02,zFront-side*.05,2.36,.03,.03);
     for(let k=-2;k<=2;k++){
      const ix=cx+k*.44;
      if((k+Math.round(sy*3))%3===0){
       cube(root,'#f7efe2',ix,sy+.14,zMid,.22,.18,.18); // layered cream cake
       cube(root,'#c93646',ix,sy+.25,zMid,.16,.05,.14); // berry glaze crown
      }else if((k+Math.round(sy*3))%3===1){
       cube(root,'#8f1f26',ix,sy+.11,zMid,.24,.14,.18); // crimson heritage pastry gift box
       cube(root,'#e2be67',ix,sy+.19,zMid,.25,.03,.19); // gold ribbon
      }else{
       cube(root,'#d4a44a',ix,sy+.10,zMid,.22,.12,.16); // golden mooncake tin
       cube(root,'#5a8a52',ix,sy+.18,zMid,.16,.06,.12); // jade qingtuan box
      }
     }
    }
   }else if(showcaseCat===1){
    // Luxury Jewelry & Swiss Watch Flagship Vitrine: emerald/burgundy velvet busts, gold necklaces, diamond gems & watch stands
    const velvet=name.includes('亨达利')||name.includes('亨得利')?'#153a34':'#691420';
    for(const [dx,ph] of [[-.82,.34],[0,.54],[.82,.34]]){
     cube(root,velvet,cx+dx,26.64+ph/2,zMid,.46,ph,.22);
     cube(root,'#dfb95c',cx+dx,26.64+ph,zMid,.48,.035,.23);
     // Sculpted 3D velvet jewelry bust / luxury watch easel
     cube(root,'#1f1b1a',cx+dx,26.64+ph+.22,zMid,.24,.34,.14);
     cube(root,'#f2cf68',cx+dx,26.64+ph+.25,zMid+side*.07,.16,.14,.04); // gleaming gold necklace / dial
     neons.push(cube(root,'#fffdf0',cx+dx,26.64+ph+.20,zMid+side*.09,.06,.06,.03,true)); // sparkling diamond centerpiece
    }
    // Delicate mini crystal chandelier suspended at center top of jewelry vitrine
    cube(root,'#dfb95c',cx,28.72,zMid,.52,.05,.18);
    neons.push(cube(root,'#fff8dc',cx,28.58,zMid,.36,.16,.14,true));
   }else if(showcaseCat===2){
    // Grand Department Store Haute-Couture Vitrine: sculpted 3D dress/coat mannequins + luxury handbags & perfume flacons
    const gownCols=['#8f1c2b','#1f365c','#c79a44'];
    for(const [mi,dx] of [-.74,.02,.76].entries()){
     const gCol=gownCols[(i+mi)%3];
     cube(root,'#d6b15e',cx+dx,26.74,zMid,.34,.16,.20); // brass mannequin pedestal
     cube(root,'#c9a653',cx+dx,27.04,zMid,.06,.48,.06); // brass stand pole
     cube(root,gCol,cx+dx,27.58,zMid,.36,.74,.18); // tailored 3D coat / evening gown skirt
     cube(root,gCol,cx+dx,28.14,zMid,.30,.44,.16); // sculpted bodice
     cube(root,'#e6c36c',cx+dx,27.92,zMid,.33,.06,.19); // gold waist belt
     cube(root,'#eadbc2',cx+dx,28.48,zMid,.14,.18,.14); // ivory mannequin neck & finial
     // Luxury leather handbag beside mannequin on plinth
     if(mi!==1)cube(root,mi===0?'#5e2b1d':'#1e2329',cx+dx+(mi===0?.28:-.28),26.76,zMid+side*.03,.16,.18,.10);
    }
   }else{
    // Heritage Silk, Porcelain & Tea Crafts Vitrine: celadon & Ming blue-white vases, silk bolts & lacquer tea caddies
    for(const [dx,ph] of [[-.80,.36],[0,.50],[.80,.36]]){
     cube(root,'#3e2216',cx+dx,26.64+ph/2,zMid,.46,ph,.22); // carved rosewood stand
     cube(root,'#d8b461',cx+dx,26.64+ph,zMid,.48,.03,.23);
    }
    // Center Ming blue-white porcelain vase
    cube(root,'#e8eff5',cx,27.44,zMid,.26,.54,.22);cube(root,'#2b558c',cx,27.44,zMid,.28,.16,.23);cube(root,'#e8eff5',cx,27.78,zMid,.14,.16,.14);
    // Flanking celadon vase & vermilion-gold tea caddies
    cube(root,'#8bb09e',cx-.80,27.26,zMid,.22,.44,.20);cube(root,'#d8b461',cx-.80,27.50,zMid,.14,.08,.14);
    cube(root,'#942228',cx+.80,27.18,zMid,.26,.30,.18);cube(root,'#e2be67',cx+.80,27.35,zMid,.27,.04,.19);
    // Upper silk brocade rack
    cube(root,'#d8b461',cx,28.34,zMid,2.10,.04,.04);
    for(const [sx,sc] of [[-.65,'#9e2632'],[0,'#d4a64a'],[.65,'#25546b']])cube(root,sc,cx+sx,28.14,zMid,.42,.38,.12);
   }
   // Real crystal-clear transparent display glass pane enclosing the 3D luxury vitrine!
   const glass=cube(root,'#e8f4f8',cx,27.68,zFront,2.66,2.88,.025);
   glass.material=windowGlassMat;glass.userData.range=140;
  }
  // 3D Warm Golden Luxury Interior Decoration for every shop on Nanjing Road (unified golden champagne tone matching the exterior!)
  cube(root,'#f2e5c9',b.x,26.04,b.z,7.6,.06,7.6);
  cube(root,'#d9be88',b.x,26.06,b.z,6.8,.05,6.8);
  cube(root,'#f8f0dc',b.x,26.08,b.z,6.0,.04,6.0);
  cube(root,'#e2be67',b.x,26.095,b.z,6.05,.015,6.05);
  // Warm golden ceiling cornice cove lights & Art Deco crystal chandelier visible right through the transparent front doorway!
  cube(root,'#e2be67',b.x,29.45,b.z,.90,.08,.90);
  cube(root,'#e2be67',b.x,29.2,b.z,.08,.45,.08);
  neons.push(
   cube(root,'#fff9df',b.x,28.95,b.z,1.38,.18,1.38,true),
   cube(root,'#fff2c4',b.x,28.75,b.z,.88,.22,.88,true),
   cube(root,'#ffe699',b.x,28.55,b.z,.38,.18,.38,true),
   cube(root,'#ffebb5',b.x,29.26,b.z-side*3.3,6.4,.12,.14,true),
   cube(root,'#ffebb5',b.x-3.3,29.26,b.z,.14,.12,6.2,true),
   cube(root,'#ffebb5',b.x+3.3,29.26,b.z,.14,.12,6.2,true)
  );
  // Back-wall warm champagne-gold luxury illuminated display vitrines (replaces dark brown cave!)
  const backZ=b.z-side*3.6;
  cube(root,'#c9ab74',b.x-0.6,27.6,backZ,5.8,3.1,.55);
  neons.push(cube(root,'#fff6d6',b.x-0.6,27.6,backZ+side*.07,5.3,2.72,.38,true));
  for(const sy of [26.9,27.6,28.3])cube(root,'#e2be67',b.x-0.6,sy,backZ+side*.1,5.4,.05,.45);
  // Side-wall champagne-gold luxury vitrines & warm gilded boutique mirrors (no cold blue!)
  cube(root,'#c9ab74',b.x-3.4,27.6,b.z,.55,3.1,5.0);
  cube(root,'#efe1c1',b.x-3.35,27.6,b.z,.42,2.7,4.6);
  neons.push(cube(root,'#ffefc4',b.x-3.30,27.6,b.z,.36,2.4,4.2,true));
  cube(root,'#e2be67',b.x-3.25,27.6,b.z,.45,.04,4.7);
  cube(root,'#e2be67',b.x-3.38,28.3,b.z,.08,1.4,1.8);
  cube(root,'#faefd4',b.x-3.34,28.3,b.z,.04,1.2,1.6);
  // Warm carved champagne-ivory & brass wainscoting matching exterior travertine
  for(const wz of [b.z-3.7,b.z+3.7]){cube(root,'#dfd0ae',b.x,26.6,wz,7.4,1.2,.08);cube(root,'#e2be67',b.x,27.22,wz,7.45,.05,.1);}
  // Central tiered pyramid showcase table (暖金香槟大理石+红丝绒大展台)
  const featBp=BRAND_PRODUCTS[name]??{product:'gift',craft:'海派老字号'};
  cube(root,'#e6d6b5',b.x-1.8,26.45,b.z,2.2,.9,1.4);
  cube(root,'#e2be67',b.x-1.8,26.92,b.z,2.25,.04,1.45);
  cube(root,'#8c1d28',b.x-1.8,26.96,b.z,2.1,.04,1.3);
  cube(root,'#e2be67',b.x-1.8,27.16,b.z,1.25,.36,.75);
  cube(root,'#731620',b.x-1.8,27.36,b.z,1.2,.03,.7);
  const featureUnit=createProduct(featBp.product,{batch:false});featureUnit.scale.setScalar(.52);featureUnit.position.set(b.x-1.8,27.4,b.z);root.add(featureUnit);
  // Surrounding signature goods on lower island tier
  for(const [idx,dx]of [[-0.65,-0.3],[0.65,-0.3],[-0.65,0.3],[0.65,0.3]].entries()){
   const itemKind=idx===0?featBp.product:idx===1?'casket':idx===2?featBp.product:'vase';
   const u=createProduct(itemKind,{batch:false});u.scale.setScalar(.44);u.position.set(b.x-1.8+dx[0],27.02,b.z+dx[1]);root.add(u);
  }
  // Back-wall multi-tier grand vitrine display (背墙通顶多宝格展品)
  for(let col=-1.8;col<=1.8;col+=1.2){
   const bUnit=createProduct(featBp.product,{batch:false});bUnit.scale.setScalar(.42);bUnit.position.set(b.x-.6+col,27.66,backZ+side*.38);root.add(bUnit);
   const tUnit=createProduct(Math.abs(col)<.5?'casket':'vase',{batch:false});tUnit.scale.setScalar(.4);tUnit.position.set(b.x-.6+col,28.36,backZ+side*.38);root.add(tUnit);
   const lUnit=createProduct('gift',{batch:false});lUnit.scale.setScalar(.4);lUnit.position.set(b.x-.6+col,26.96,backZ+side*.38);root.add(lUnit);
  }
  // Side vitrine products (侧墙展柜陈列)
  for(const sz of [-1.2,-.4,.4,1.2]){
   const sUnit=createProduct(featBp.product,{batch:false});sUnit.scale.setScalar(.42);sUnit.position.set(b.x-3.2,27.65,b.z+sz);root.add(sUnit);
  }
  // Window showcase feature items (keep door-side velvet accents subtle)
  for(const sideCase of [-1,1]){
   const cx=front.x+sideCase*1.95;
   const winUnit=createProduct(featBp.product,{batch:false});winUnit.scale.setScalar(.46);winUnit.position.set(cx,26.95,front.z-side*.35);root.add(winUnit);
  }
  // Interior brand lacquer plaque on back wall
  board(name+' · '+(featBp.craft||'老字号品牌'),brand.border,b.x-.6,28.62,backZ+side*.22,3.2,.72,side>0?0:Math.PI,false,i,'horizontal');
  // In-store browsing customer
  const shopper=person(i+150);const shopX=b.x-1.8,shopZ=b.z+side*1.1;
  shopper.root.position.set(shopX,26,shopZ);shopper.root.rotation.y=side>0?0:Math.PI;
  shopper.startX=shopX;shopper.startZ=shopZ;shopper.side=side;
  tourists.push({...shopper,kind:'shop',stationary:true,phase:i+1.5,browse:true});
  // Refined antique bronze vertical pier badges (keeps the 187 batched sign contract without cluttering upper brickwork)
  const brandChars=[...name];
  const badgeDx=b.id==='nanjing-infill-1--74'?(b.rx-.35):(-b.rx+.42);
  for(const [j,letter]of brandChars.entries()){
   const a=shopSignAnchor(b,31.4+j*.55,badgeDx);
   board(letter,NEON_COLORS[(i+j)%5],a.x,a.y,a.z+side*.16,.38,.38,a.angle,true,i+j);
  }
  // Rooftop skyline signs: elevated above roof level on open steel truss towers (frame behind sign)
  if(i%3===0||b.h>=13){
   const crown=shopSignAnchor(b,25.3+b.h);
   const signY=26+b.h+1.45;
   const roofZ=crown.z+side*.38;
   const frameZ=roofZ-side*.28;
   const signW=Math.min(b.rx*1.8,crown.width-.2);
   // Support steel truss frame mounted BEHIND the sign board
   cube(root,'#3b434a',crown.x,signY-.7,frameZ,Math.min(signW+.4,4.2),.12,.28);
   cube(root,'#3b434a',crown.x-1.5,signY-.35,frameZ,.1,.75,.22);
   cube(root,'#3b434a',crown.x+1.5,signY-.35,frameZ,.1,.75,.22);
   cube(root,'#3b434a',crown.x-1.5,signY-.7,frameZ-side*.45,.1,.16,.7);
   cube(root,'#3b434a',crown.x+1.5,signY-.7,frameZ-side*.45,.1,.16,.7);
   board(name,NEON_COLORS[(i+1)%5],crown.x,signY,roofZ,signW,1.4,crown.angle,false,i,'horizontal');
  }
  // Warm champagne-gold architectural corner highlights (no clashing rainbow edge strips!)
  for(let level=1;level<Math.min(b.h,13);level++)for(const dx of [-b.rx+1,b.rx-1]){const a=shopSignAnchor(b,26+level,dx);neons.push(cube(root,'#ffe29e',a.x,a.y,a.z,.05,.86,.04,true));}
 }
 // Iconic Vertical Art Deco Neon Lightboxes (严格校对汉字 & 严格复刻参考图左右视序)
 // Packed into 1 FrontSide alpha-tested atlas mesh (+1 draw call) without altering the 187 DoubleSide nanjingSignBatch count.
 const heroPlacements=[
  // Reference-matched East-looking core vista (Left/North: 南京路步行街 -> 永安百货 -> 第一食品 -> 老凤祥 -> 沈大成)
  {slot:0,x:-83.2,z:62.25,side:1,y:33.0,w:1.22,h:4.35},  // 南京路步行街 (左前景大红阶梯灯箱，完整入框)
  {slot:1,x:-76.4,z:62.25,side:1,y:32.8,w:1.18,h:3.95},  // 永安百货 (左二暖金灯箱)
  {slot:2,x:-69.6,z:62.25,side:1,y:32.6,w:1.16,h:3.75},  // 第一食品 (左三青蓝灯箱)
  {slot:3,x:-62.4,z:62.25,side:1,y:32.5,w:1.12,h:3.55},  // 老凤祥 (左四朱红灯箱，严格三字无错字)
  {slot:4,x:-55.2,z:62.25,side:1,y:32.4,w:1.10,h:3.40},  // 沈大成 (左五暖琥珀灯箱)
  // Right/South right beyond the folded corner pixel-art LED screen (x=-79.7..-70.5): 亨达利 -> 冠生园
  {slot:6,x:-69.2,z:70.75,side:-1,y:33.0,w:1.22,h:4.15}, // 亨达利 (右前景紧邻转角像素大屏，品红青霓虹)
  {slot:5,x:-61.8,z:70.75,side:-1,y:32.8,w:1.16,h:3.85}, // 冠生园 (右二翠绿金霓虹)
  // West-half & East-entry gateway anchors so the full 150m boulevard stays lively
  {slot:0,x:-121.4,z:62.25,side:1,y:33.3,w:1.22,h:4.45}, // 南京路步行街 (西段入口)
  {slot:1,x:-116.8,z:70.75,side:-1,y:33.0,w:1.16,h:4.10},// 永安百货 (南侧西段，避开地铁4号口)
  {slot:4,x:-148.2,z:62.25,side:1,y:32.9,w:1.14,h:3.90}, // 沈大成 (西段北侧)
  {slot:0,x:-44.2,z:62.25,side:1,y:33.3,w:1.22,h:4.45}   // 南京路步行街 (东口外滩方向，紧贴 -48 栋实墙无悬空支架)
 ];
 const hnPos=[],hnNorm=[],hnUv=[],hnIdx=[];
 for(const hp of heroPlacements){
  const cfg=NANJING_HERO_SIGNS[hp.slot],wallZ=hp.side>0?60.56:72.44;
  // Inset 3D bronze lightbox core so stepped Art Deco silhouette corners shine cleanly
  cube(root,'#1e1914',hp.x,hp.y,hp.z,.11,hp.h-.36,hp.w-.16);
  neons.push(
   cube(root,cfg.neon,hp.x,hp.y+hp.h/2-.06,hp.z,.12,.04,hp.w*.68,true),
   cube(root,cfg.neon,hp.x,hp.y-hp.h/2+.06,hp.z,.12,.04,hp.w*.68,true),
   cube(root,cfg.neon,hp.x,hp.y,hp.z+hp.side*(hp.w/2-.02),.12,hp.h*.84,.04,true)
  );
  const innerZ=hp.z-hp.side*(hp.w/2-.04),armLen=Math.abs(innerZ-wallZ),armMidZ=(innerZ+wallZ)/2;
  cube(root,'#1a1917',hp.x,hp.y+hp.h*.32,armMidZ,.06,.06,armLen);
  cube(root,'#1a1917',hp.x,hp.y-hp.h*.32,armMidZ,.06,.06,armLen);
  cube(root,'#1a1917',hp.x,hp.y,armMidZ,.05,.05,armLen*.9);
  cube(root,'#2b251e',hp.x,hp.y,wallZ,.12,hp.h*.78,.07);
  const tb=cube(root,'#1a1917',hp.x,hp.y+hp.h*.40,armMidZ,.05,.05,armLen*1.12);tb.rotation.x=hp.side*.42;
  const bb=cube(root,'#1a1917',hp.x,hp.y-hp.h*.40,armMidZ,.05,.05,armLen*1.12);bb.rotation.x=-hp.side*.42;
  // Two outward-facing FrontSide planes (+X and -X) into single hero atlas geometry
  const u0=(hp.slot*128+1)/1024,u1=((hp.slot+1)*128-1)/1024,v0=1/512,v1=511/512;
  const y0=hp.y-hp.h/2,y1=hp.y+hp.h/2,z0=hp.z-hp.w/2,z1=hp.z+hp.w/2;
  // +X face (visible looking west)
  let base=hnPos.length/3;
  hnPos.push(hp.x+.068,y0,z1, hp.x+.068,y0,z0, hp.x+.068,y1,z0, hp.x+.068,y1,z1);
  hnNorm.push(1,0,0, 1,0,0, 1,0,0, 1,0,0);
  hnUv.push(u0,v0, u1,v0, u1,v1, u0,v1);
  hnIdx.push(base,base+1,base+2, base,base+2,base+3);
  // -X face (visible looking east toward Oriental Pearl)
  base=hnPos.length/3;
  hnPos.push(hp.x-.068,y0,z0, hp.x-.068,y0,z1, hp.x-.068,y1,z1, hp.x-.068,y1,z0);
  hnNorm.push(-1,0,0, -1,0,0, -1,0,0, -1,0,0);
  hnUv.push(u0,v0, u1,v0, u1,v1, u0,v1);
  hnIdx.push(base,base+1,base+2, base,base+2,base+3);
 }
 const heroNeonGeo=new THREE.BufferGeometry();
 heroNeonGeo.setAttribute('position',new THREE.Float32BufferAttribute(hnPos,3));
 heroNeonGeo.setAttribute('normal',new THREE.Float32BufferAttribute(hnNorm,3));
 heroNeonGeo.setAttribute('uv',new THREE.Float32BufferAttribute(hnUv,2));
 heroNeonGeo.setIndex(hnIdx);
 heroNeonGeo.computeBoundingSphere();
 const heroNeonDayMat=new THREE.MeshLambertMaterial({map:getNanjingHeroNeonAtlas(false),alphaTest:.25,side:THREE.FrontSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4});
 const heroNeonNightMat=new THREE.MeshBasicMaterial({map:getNanjingHeroNeonAtlas(true),alphaTest:.25,side:THREE.FrontSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4});
 const heroNeonMesh=new THREE.Mesh(heroNeonGeo,heroNeonDayMat);
 heroNeonMesh.name='nanjing-hero-neon-batch';heroNeonMesh.userData.range=240;heroNeonMesh.userData.skipLightBake=true;heroNeonMesh.matrixAutoUpdate=false;
 root.add(heroNeonMesh);

 // Classic Walkable Hollow Red-and-Cream 2-Car "Dingdang" Sightseeing Tram (叮当观光小火车 - 支持按 V 上下车 + 车厢内自由走动!)
 // Built with length along local Z and rotated Y=PI/2 so vehicleContact matches world X/Z automatically.
 const tramGroup=new THREE.Group();tramGroup.name='nanjing-dingdang-tram';tramGroup.position.set(-78.6,26,66.5);tramGroup.rotation.y=Math.PI/2;root.add(tramGroup);
 const tramSolidSources=[],tramSolidPalette=new Set(),tramGlassSources=[],tramInteriorGlow=[];
 const tramCube=(color,x,y,z,sx,sy,sz)=>{const m=cube(tramGroup,color,x,y,z,sx,sy,sz);tramSolidSources.push(m);tramSolidPalette.add(m.material);return m;};
 const tramGlowCube=(color,x,y,z,sx,sy,sz)=>{const m=cube(tramGroup,color,x,y,z,sx,sy,sz,true);m.visible=false;tramInteriorGlow.push(m);return m;};
 const tramGlassMat=new THREE.MeshLambertMaterial({color:'#e8f4fa',transparent:true,opacity:.15,depthWrite:false,side:THREE.DoubleSide});
 for(const carZ of [-1.85,1.85]){
  // Dark undercarriage chassis, cowcatcher skirts & 4 blocky wheels per car
  tramCube('#202429',0,.24,carZ,1.42,.22,3.44);
  tramCube('#171a1f',0,.19,carZ-1.77,1.40,.18,.14);
  tramCube('#171a1f',0,.19,carZ+1.77,1.40,.18,.14);
  for(const wx of [-.66,.66])for(const wz of [-1.05,1.05])tramCube('#17191d',wx,.20,carZ+wz,.14,.38,.38);
  // Warm varnished oak walkable cabin floor (y=26.36..26.44, wide clear aisle!)
  tramCube('#7b5231',0,.40,carZ,1.46,.08,3.44);
  tramCube('#9c6e44',0,.445,carZ,.88,.02,3.40);
  // HOLLOW lower crimson side walls (y=26.44..27.26) + gold beltline pinstripes (zero solid box blocking cabin!)
  for(const wx of [-.71,.71]){
   tramCube('#8f1d22',wx,.84,carZ,.08,.84,3.42);
   tramCube('#6e151a',wx,.84,carZ,.09,.50,3.12);
   tramCube('#e2bc62',wx,1.26,carZ,.11,.07,3.46);
   tramCube('#d8b056',wx,.44,carZ,.10,.05,3.46);
   // Vintage mahogany & rattan passenger side bench seats tucked along walls (clear 0.86m center aisle!)
   tramCube('#59311a',wx*.78,.68,carZ,.24,.10,2.72);
   tramCube('#c99e63',wx*.84,.96,carZ,.08,.44,2.72);
  }
  // End lower bulkheads (only at outer front +3.55 & outer rear -3.55; inner gangway between cars is OPEN to walk through!)
  const outerZ=carZ>0?carZ+1.69:carZ-1.69;
  tramCube('#8f1d22',0,.84,outerZ,1.48,.84,.09);
  tramCube('#e2bc62',0,1.26,outerZ,1.50,.07,.11);
  // Vintage brass driver's control pedestal inside front & rear cab ends
  tramCube('#4d2b18',0,.86,outerZ-(carZ>0?.22:-.22),.42,.80,.20);
  tramCube('#e0ba60',0,1.28,outerZ-(carZ>0?.22:-.22),.34,.06,.16);
  tramCube('#d4ad52',.12,1.38,outerZ-(carZ>0?.22:-.22),.04,.18,.04);
  // Upper window header & slim cream-ivory pillars creating tall panoramic windows (y=27.26..28.48, eye at 28.06!)
  for(const wx of [-.71,.71]){
   tramCube('#f5ead2',wx,2.50,carZ,.09,.12,3.42);
   for(const wz of [-1.64,-.82,0,.82,1.64]){
    tramCube('#f5ead2',wx,1.88,carZ+wz,.08,1.22,.11);
    tramCube('#8a1d22',wx,1.88,carZ+wz,.095,1.22,.04);
   }
   // Real crystal-clear transparent panoramic glass windows on both sides!
   const sg=new THREE.Mesh(box,tramGlassMat);sg.position.set(wx*.97,1.88,carZ);sg.scale.set(.02,1.16,3.20);sg.userData.range=240;tramGroup.add(sg);tramGlassSources.push(sg);
  }
  // Front & rear 3-pane transparent panoramic windshield + cream mullions
  tramCube('#f5ead2',0,2.50,outerZ,1.48,.12,.09);
  for(const wx of [-.68,-.23,.23,.68])tramCube('#f5ead2',wx,1.88,outerZ,.07,1.22,.08);
  const fg=new THREE.Mesh(box,tramGlassMat);fg.position.set(0,1.88,outerZ);fg.scale.set(1.32,1.16,.02);fg.userData.range=240;tramGroup.add(fg);tramGlassSources.push(fg);
  // Inner car archway posts framing the open walk-through gangway between car 1 & car 2
  const innerZ=carZ>0?carZ-1.68:carZ+1.68;
  for(const wx of [-.56,.56])tramCube('#f5ead2',wx,1.48,innerZ,.26,2.08,.08);
  tramCube('#f5ead2',0,2.50,innerZ,1.48,.12,.08);
  // Brass interior grab stanchions & overhead handrail bars
  for(const wx of [-.46,.46]){
   tramCube('#d8b461',wx,2.34,carZ,.03,.03,3.10);
   for(const wz of [-.90,.90])tramCube('#d8b461',wx,1.42,carZ+wz,.03,1.94,.03);
  }
  // Warm glowing Art Deco brass ceiling dome lamps + interior warm cabin strips (glows warmly out through windows at night!)
  for(const lz of [-.95,0,.95]){
   tramCube('#d8b461',0,2.53,carZ+lz,.28,.05,.28);
   tramCube('#ede2c4',0,2.48,carZ+lz,.22,.07,.22);
   tramGlowCube('#fff6cf',0,2.47,carZ+lz,.24,.09,.24);
  }
  // Subtle warm golden cabin ambiance strips under seat valances & window headers (illuminates cabin beautifully at night!)
  for(const wx of [-.63,.63])tramGlowCube('#ffe399',wx,2.43,carZ,.04,.06,3.06);
  // Stepped vintage crimson clerestory roof (ceiling at y=28.56 — 2.12m airy interior headroom!)
  tramCube('#6d171c',0,2.62,carZ,1.56,.12,3.56);
  tramCube('#f4e8d0',0,2.74,carZ,1.12,.13,3.06);
  tramGlowCube('#ffebb0',0,2.74,carZ,1.15,.07,2.82);
  tramCube('#2c3036',0,2.85,carZ,1.18,.10,3.16);
  tramCube('#dbb55c',0,2.95,carZ,.18,.11,.18);
 }
 // Open walk-through flexible accordion gangway floor & canopy joining the 2 cars seamlessly!
 tramCube('#523925',0,.41,0,1.02,.08,.44);
 tramCube('#25282d',-.58,1.50,0,.08,2.14,.42);
 tramCube('#25282d',.58,1.50,0,.08,2.14,.42);
 tramCube('#25282d',0,2.58,0,1.24,.10,.44);
 tramGroup.updateMatrixWorld(true);
 const tramBatched=batchMeshes(tramGroup,tramSolidSources,'nanjing-tram-body',tramSolidPalette,false,0);
 for(const m of tramBatched){m.userData.range=240;m.userData.skipLightBake=true;m.matrixAutoUpdate=false;}
 const tramGlassMerged=batchMeshes(tramGroup,tramGlassSources,'nanjing-tram-glass',new Set(),false,0);
 for(const m of tramGlassMerged){m.userData.range=240;m.userData.skipLightBake=true;m.matrixAutoUpdate=false;}
 const tramGlowPalette=new Set(tramInteriorGlow.map(m=>m.material));
 const tramGlowMerged=batchMeshes(tramGroup,tramInteriorGlow,'nanjing-tram-lamps',tramGlowPalette,false,0);
 for(const m of tramGlowMerged){m.visible=false;m.userData.range=240;m.userData.skipLightBake=true;m.matrixAutoUpdate=false;}
 tramInteriorGlow.splice(0,tramInteriorGlow.length,...tramGlowMerged);
 // Front (+Z) & Rear (-Z) illuminated destination brow signs ("南京路观光车")
 const tramBrowDayMat=new THREE.MeshLambertMaterial({map:getTramBrowSignTexture(false)});
 const tramBrowNightMat=new THREE.MeshBasicMaterial({map:getTramBrowSignTexture(true)});
 const browGeo=new THREE.PlaneGeometry(1.04,.24);
 const tramBrowFront=new THREE.Mesh(browGeo,tramBrowDayMat);tramBrowFront.position.set(0,2.50,3.60);tramBrowFront.userData.range=240;tramBrowFront.updateMatrix();tramBrowFront.matrixAutoUpdate=false;tramGroup.add(tramBrowFront);
 const tramBrowBack=new THREE.Mesh(browGeo,tramBrowDayMat);tramBrowBack.position.set(0,2.50,-3.60);tramBrowBack.rotation.y=Math.PI;tramBrowBack.userData.range=240;tramBrowBack.updateMatrix();tramBrowBack.matrixAutoUpdate=false;tramGroup.add(tramBrowBack);
 // Leading/trailing 3-lamp headlights & taillights (starts heading West tramDir=-1 so 3 bright headlamps face East-looking viewer!)
 const tramLampEastMat=new THREE.MeshBasicMaterial({color:'#ff3b3b'});
 const tramLampWestMat=new THREE.MeshBasicMaterial({color:'#fff7cc'});
 const tramEastLamps=[],tramWestLamps=[];
 for(const lx of [-.45,0,.45]){
  const sy=lx===0?1.12:.76,sz=lx===0?.15:.18;
  const eLamp=new THREE.Mesh(box,tramLampEastMat);eLamp.position.set(lx,sy,3.62);eLamp.scale.set(sz,sz,.07);eLamp.userData.range=240;eLamp.updateMatrix();eLamp.matrixAutoUpdate=false;tramGroup.add(eLamp);tramEastLamps.push(eLamp);
  const wLamp=new THREE.Mesh(box,tramLampWestMat);wLamp.position.set(lx,sy,-3.62);wLamp.scale.set(sz,sz,.07);wLamp.userData.range=240;wLamp.updateMatrix();wLamp.matrixAutoUpdate=false;tramGroup.add(wLamp);tramWestLamps.push(wLamp);
 }
 // Soft warm additive headlight beam pool + 3 radiant headlamp halos (all sharing tramBeamMat = +0 extra draw calls!)
 const tramBeamMat=new THREE.MeshBasicMaterial({map:getWarmLampPoolTexture(),color:'#ffe8a6',transparent:true,opacity:.68,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-6});
 const tramBeamGroup=new THREE.Group();tramBeamGroup.visible=false;tramGroup.add(tramBeamGroup);
 const tramBeamMesh=new THREE.Mesh(new THREE.PlaneGeometry(2.8,4.2),tramBeamMat);
 tramBeamMesh.rotation.x=-Math.PI/2;tramBeamMesh.position.set(0,.034,-5.4);tramBeamMesh.userData.range=180;tramBeamGroup.add(tramBeamMesh);
 const tramLampHaloGeo=new THREE.PlaneGeometry(.62,.62),tramLampHalos=[];
 for(const lx of [-.45,0,.45]){
  const sy=lx===0?1.12:.76;
  const h=new THREE.Mesh(tramLampHaloGeo,tramBeamMat);
  h.position.set(lx,sy,-3.68);h.userData.range=180;tramBeamGroup.add(h);tramLampHalos.push(h);
 }
 const TRAM_MIN_X=-164.5,TRAM_MAX_X=-47.5,TRAM_CRUISE=2.05;
 let tramX=-78.6,tramDir=-1,tramSpeed=0,tramDwell=0,lastTramDir=-1;
 const tramAgent={root:tramGroup,halfWidth:.76,halfLength:3.75,height:2.96,speed:0,travelSpeed:0,kind:'tram'};
 function person(i,parent=root,role='visitor'){const r=new THREE.Group(),shirt=['#6cd9de','#d66c8e','#eee5d4','#8f9fc9','#dfad5b'][i%5];cube(r,shirt,0,1,0,.45,.64,.28);cube(r,'#dcb08d',0,1.52,0,.34,.35,.33);cube(r,'#40352e',0,1.72,0,.36,.08,.35);const arms=[],legs=[];for(const side of [-1,1]){const arm=cube(r,shirt,side*.29,1.02,0,.15,.55,.18);arms.push(arm);legs.push(cube(r,'#43516b',side*.13,.36,0,.17,.7,.2));}styleNpc({root:r,torso:r.children[0],head:r.children[1],hair:r.children[2],arms,legs},i,role);r.updateMatrixWorld(true);const movingLimbs=new Set([...arms,...legs]);for(const c of r.children)if(!movingLimbs.has(c))c.traverse(o=>{o.matrixAutoUpdate=false;});parent.add(r);return {root:r,arms,legs};}
 for(const [index,b]of fronts.entries()){const i=b.streetIndex??index;if(i%3!==0)continue;const side=b.entranceSide,indoor=i%12!==0,x=b.x+2.4,z=indoor?b.z:side>0?63.1:69.9;
  if(overlaps(world,x,26,z))continue;
  const brand=HERITAGE_BRANDS[i%HERITAGE_BRANDS.length];
  const bp=BRAND_PRODUCTS[brand.name]??(i%2===0?{product:'pastry',name:brand.name+'名点',food:2,craft:'海派老字号'}:{product:'gift',name:brand.name+'礼盒',food:0,craft:'海派老字号'});
  const product=indoor?bp.product:(i%2===0?'bun':'mooncake'),food=indoor?bp.food>0:true;
  const stall=new THREE.Group();stall.name=indoor?'indoor-shop-counter':'street-food-stall';stall.position.set(x,26,z);root.add(stall);
  const counterBase=cube(stall,food?'#42291a':'#2c3236',0,.9,0,2.4,.18,1.2);
  if(indoor){
   showcaseBaseMat??=new THREE.MeshLambertMaterial({map:getShowcaseDisplayTexture(false)});counterBase.material=showcaseBaseMat;
   cube(stall,'#caa54f',0,.98,0,2.45,.04,1.25);
   cube(stall,food?'#7a1d26':'#16382b',0,1.01,0,2.3,.02,1.1);
   cube(stall,'#caa54f',.9,1.68,-.35,.14,.1,.14);
   cube(stall,'#caa54f',-.9,1.82,-.35,.08,.36,.08);
   for(const dx of [-1.05,1.05])cube(stall,'#765c46',dx,.44,0,.12,.88,1);
   for(const dz of [-.59,.59]){const glass=cube(stall,'#b9dde2',0,1.3,dz,2.4,.6,.025);glass.material=caseGlassMat;glass.userData.range=85;}
   const lid=cube(stall,'#d2eef2',0,1.61,0,2.45,.025,1.25);lid.material=caseLidMat;lid.userData.range=85;
   cube(stall,'#fff0ce',0,3.3,0,2.1,.06,.7,true);
  }else{
   let awningMat=awningMats.get(brand.color);if(!awningMat){awningMat=new THREE.MeshLambertMaterial({map:getStripedAwningTexture(brand.color,'#fefcf5')});awningMats.set(brand.color,awningMat);}const awning=cube(stall,brand.color,0,2.5,0,2.6,.16,1.5);awning.material=awningMat;
   for(const dx of [-1.1,1.1])cube(stall,'#7b8e99',dx,1.7,.6,.07,1.5,.07);
  }
  const stock=[];for(let j=0;j<6;j++){const unit=createProduct(product,{batch:false});unit.scale.setScalar(.52);unit.position.set((j%3-1)*.7,1.01,(Math.floor(j/3)-.5)*.5);unit.updateMatrixWorld(true);unit.traverse(o=>{o.matrixAutoUpdate=false;});stall.add(unit);stock.push(unit);}
  stalls.push({x,z,rx:1.5,rz:.9});
  const vendor=person(i,root,'vendor');vendor.root.position.set(x,26,z-side*.95);vendor.root.rotation.y=side>0?Math.PI:0;
  vendors.push({id:b.id,x,z,name:indoor?brand.name+' · '+bp.name:(i%2===0?'老上海生煎摊':'泰康鲜肉月饼摊'),food,product,indoor,building:b,stock,remaining:6,root:vendor.root});
  board(indoor?(brand.name+' · '+bp.craft):(i%2===0?'老上海生煎 · 非遗名点':'泰康名点 · 鲜肉月饼'),brand.border,x,indoor?28.6:28.05,z-side*.78,2.7,.68,side>0?0:Math.PI,false,i,'horizontal');
  const customer=person(i+7);customer.root.position.set(x,26,z+side*1.25);customer.root.rotation.y=side>0?0:Math.PI;
  const parcel=createProduct(product,{batch:false});parcel.scale.setScalar(.5);parcel.position.set(.38,food?1.35:.6,-.1);parcel.updateMatrixWorld(true);parcel.traverse(o=>{if(o!==parcel)o.matrixAutoUpdate=false;});customer.root.add(parcel);
  customer.startX=x;customer.startZ=z+side*1.25;customer.side=side;customer.cycleTime=20+(i*3)%10;
  tourists.push({...customer,kind:food?'eat':'shop',parcel,stationary:true,phase:i});
 }
 // Five of the original forty sightseeing slots are now in the old streets.
 for(let i=0;i<35;i++){const p=person(i+13),bag=cube(p.root,['#fc869b','#50caca','#d4b572'][i%3],.35,.57,0,.3,.38,.2);tourists.push({...p,kind:'walk',bag,t:i*8.1,phase:i*.8});}
 // Last-mile delivery is on foot in the pedestrian street, matching the photographed P+W arrangement.
 for(let i=0;i<3;i++){const p=person(i+80,root,'delivery'),color=i%2?'#55acd4':'#f6c74b';cube(p.root,color,0,1.82,0,.39,.15,.37);cube(p.root,color,0,1.02,.3,.44,.45,.26);const bag=cube(p.root,'#f4eee1',.36,.63,-.05,.3,.4,.23);tourists.push({...p,kind:'delivery-walk',bag,t:75+i*66,phase:i*.8});}
 const bundWalkers=[];
 for(let i=0;i<20;i++){
  const p=person(i+200,root,'visitor'),dir=i%2===0?1:-1;
  const x=-80+i*5.8,baseZ=dir>0?64.05+(i%3)*.45:68.05+(i%3)*.45,isNorth=i%2===0;
  p.root.position.set(x,26,baseZ);
  p.root.rotation.y=dir>0?Math.PI/2:-Math.PI/2;
  const bag=i%3===0?cube(p.root,['#fc869b','#50caca','#d4b572'][i%3],.35,.57,0,.3,.38,.2):null;
  bundWalkers.push({...p,x,baseZ,z:baseZ,dir,speed:0.85+(i%5)*.09,phase:i*1.15,bag,waitTimer:0,isNorth,strollState:'transit',strollTime:0,strollTarget:0});
 }
 const landings=FERRY_STOPS.map(stop=>{for(let r=0;r<=12;r++)for(const [dx,dz]of [[r,0],[-r,0],[0,r],[0,-r]]){const p={...stop,x:Math.floor(stop.x+dx)+.5,z:Math.floor(stop.z+dz)+.5};if(!overlaps(world,p.x,26,p.z)&&overlaps(world,p.x,25.9,p.z))return p;}throw new Error('No safe ferry landing: '+stop.name);});
 for(const [i,p]of landings.entries()){
  board(p.name,'#61daef',p.x,29,p.z,5,1.2,0,true);cube(root,'#718b96',p.x-2,27.3,p.z,.16,2.6,.16);for(let j=0;j<4;j++){const guest=person(60+i*4+j);guest.root.position.set(p.x+(j-1.5)*.7,26,p.z+2);}
 }
 const ferry=new THREE.Group();ferry.name='huangpu-passenger-ferry';scene.add(ferry);cube(ferry,'#e4ebed',0,.45,0,5.4,.9,11);cube(ferry,'#3c91ba',0,.2,0,5.5,.35,11.1);cube(ferry,'#f0ece1',0,1.4,0,4.5,1.35,8.4);cube(ferry,'#d1e7ea',0,2.25,0,4.9,.18,9);cube(ferry,'#f4f3e8',0,2.8,-2.8,3.8,1.1,2.7);
 for(const side of [-1,1]){cube(ferry,'#7bb7cb',side*2.27,1.58,0,.06,.7,7);cube(ferry,'#cedcde',side*2.35,2.65,1,.09,.75,6.2);for(let z=-3;z<=3;z++)cube(ferry,'#e9f2ef',side*2.37,1.58,z,.09,.85,.1);}
 cube(ferry,'#456475',0,3.45,-2.8,4,.16,2.9);for(let i=0;i<6;i++){const guest=person(80+i,ferry);guest.root.position.set(i%2?1.2:-1.2,2.35,i%3*1.4-.4);guest.root.scale.setScalar(.65);}const ferryLamps=[cube(ferry,'#fa8c86',-2.5,1.3,-4.4,.18,.18,.2,true),cube(ferry,'#a8edca',2.5,1.3,-4.4,.18,.18,.2,true)];ferry.updateMatrixWorld(true);for(const c of ferry.children)c.traverse(o=>{o.matrixAutoUpdate=false;});
 // The main tower has a white petal crown around an unobstructed landing pad.
 const heli=new THREE.Group();heli.name='magnolia-parked-helicopter';heli.position.set(MAGNOLIA.x-1.5,83,MAGNOLIA.z-1);root.add(heli);
 cube(heli,'#dfeaf0',0,1.4,0,2,1.55,3.4);cube(heli,'#61a9c0',0,1.55,-1.75,1.8,.9,.1);cube(heli,'#cedce2',0,1.5,3.2,.4,.45,4.2);cube(heli,'#dbad65',0,2.4,5.1,.2,1.6,1.1);for(const side of [-1,1])cube(heli,'#455966',side*1.1,.22,.3,.15,.16,4);cube(heli,'#445764',0,2.55,0,.18,.8,.18);cube(heli,'#657d88',0,2.9,0,9.5,.09,.18);cube(heli,'#657d88',0,2.9,0,.18,.09,9.5);
 for(let i=0;i<7;i++){const a=i*Math.PI*2/7;cube(root,'#eaf1ee',MAGNOLIA.x+Math.cos(a)*8,85,MAGNOLIA.z+Math.sin(a)*7,1.3,4.5,1.4);}
 const pad=new THREE.Mesh(new THREE.PlaneGeometry(10,9),material('#46606a'));pad.rotation.x=-Math.PI/2;pad.position.set(MAGNOLIA.x,83.02,MAGNOLIA.z);root.add(pad);const h=board('H','#f9f2c6',MAGNOLIA.x,83.05,MAGNOLIA.z,3,3,0,true);h.rotation.x=-Math.PI/2;
 // Nanjing Road Pedestrian Street Entrance Monument Stele (南京路步行街入口维罗纳红石碑 - 位于马路靠近步行街侧)
 function createNanjingStele(parent){
  const sx=-35,sz=66;
  cube(parent,'#2b2d30',sx,26.15,sz,1.2,.3,3.6);
  cube(parent,'#caa54f',sx,26.31,sz,1.22,.02,3.62);
  cube(parent,'#3d4044',sx,26.46,sz,.88,.3,3.1);
  cube(parent,'#caa54f',sx,26.62,sz,.9,.02,3.12);
  cube(parent,'#7b2226',sx,27.45,sz,.44,1.62,2.56);
  cube(parent,'#54171a',sx,28.28,sz,.5,.08,2.62);
  cube(parent,'#caa54f',sx,28.33,sz,.52,.02,2.64);
  const frontDay=new THREE.MeshLambertMaterial({map:getNanjingSteleTexture(false),side:THREE.FrontSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4});
  const frontNight=new THREE.MeshBasicMaterial({map:getNanjingSteleTexture(true),side:THREE.FrontSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4});
  const frontMesh=new THREE.Mesh(new THREE.PlaneGeometry(2.48,1.55),frontDay);
  frontMesh.position.set(sx+.225,27.45,sz);frontMesh.rotation.y=Math.PI/2;frontMesh.userData.range=240;frontMesh.updateMatrix();frontMesh.matrixAutoUpdate=false;parent.add(frontMesh);
  signs.push({mesh:frontMesh,day:frontDay,night:frontNight});
  const backDay=new THREE.MeshLambertMaterial({map:getNanjingSteleBackTexture(false),side:THREE.FrontSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4});
  const backNight=new THREE.MeshBasicMaterial({map:getNanjingSteleBackTexture(true),side:THREE.FrontSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4});
  const backMesh=new THREE.Mesh(new THREE.PlaneGeometry(2.48,1.55),backDay);
  backMesh.position.set(sx-.225,27.45,sz);backMesh.rotation.y=-Math.PI/2;backMesh.userData.range=240;backMesh.updateMatrix();backMesh.matrixAutoUpdate=false;parent.add(backMesh);
  signs.push({mesh:backMesh,day:backDay,night:backNight});
  for(const dx of [-.65,.65])for(const dz of [-1.5,1.5]){
   cube(parent,'#1f2124',sx+dx,26.03,sz+dz,.24,.06,.24);
   const lamp=cube(parent,'#ffe49e',sx+dx,26.06,sz+dz,.16,.02,.16,true);
   neons.push(lamp);
  }
 }
 createNanjingStele(root);
 function close(){if(!panel)return;panel=false;$('city-dialog').close();resume();}
 $('city-close').onclick=close;$('city-dialog').addEventListener('cancel',e=>{e.preventDefault();close();});
 function nearestVendor(){const p=getPos();return Math.abs(p.y-26)<2?vendors.find(v=>Math.hypot(p.x-v.x,p.z-v.z)<2.5&&(!v.indoor||Math.abs(p.z-v.building.z)<v.building.rz-.3)):null;}
 function showStock(v){v.stock.forEach((m,i)=>m.visible=i<v.remaining);}
 function nearTram(p){return p&&Math.abs(p.y-26)<2.4&&Math.abs(p.x-tramX)<4.6&&Math.abs(p.z-66.5)<2.9;}
 function tramExitPoint(){
  const px=tramX+(tramRide?.lx??0);
  for(const dz of [-1.75,1.75,-2.1,2.1]){
   const cand={x:px,y:26,z:66.5+dz};
   if(!solidAt(cand.x,26,cand.z,.36)&&!overlaps(world,cand.x,26,cand.z)&&overlaps(world,cand.x,25.9,cand.z))return cand;
  }
  return {x:tramX,y:26,z:64.8};
 }
 function use(){
  if(tramRide){const exit=tramExitPoint();tramRide=null;teleport(exit);notify('已下南京路观光车 · 欢迎继续漫步。');return true;}
  if(ride){notify('轮渡正在过江，抵达后会自动下船。');return true;}
  const p=getPos();
  if(nearTram(p)){
   tramRide={lx:Math.max(-3.0,Math.min(3.0,p.x-tramX)),lz:0};
   teleport({x:tramX+tramRide.lx,y:26.44,z:66.5});
   onTramBell();
   notify('已登上南京路叮当观光车 · WASD 车厢内自由走动观景 · V 下车');
   return true;
  }
  const port=landings.findIndex(s=>Math.hypot(p.x-s.x,p.z-s.z)<3&&Math.abs(p.y-26)<2);
  if(port>=0){if(ferryPhase(clock).port!==port){notify('轮渡还未靠岸，请在渡口候船。');return true;}ride={from:port};notify('已登上轮渡，正在前往'+landings[1-port].name+'。');return true;}
  const v=nearestVendor();if(!v)return false;pause();panel=true;$('city-title').textContent=v.name;$('city-result').textContent='柜台现货 '+v.remaining+' 份 · 购物袋已有 '+(goods[v.product]??0)+' 份'+SHOP_PRODUCTS[v.product].name+'。';$('city-actions').replaceChildren();const button=document.createElement('button');button.className='recipe-card';const label=()=>button.textContent=v.remaining?'购买'+SHOP_PRODUCTS[v.product].name+' · 库存 '+v.remaining:'已售罄';label();button.disabled=!v.remaining;button.onclick=()=>{if(!v.remaining)return;if(cooldown>0){$('city-result').textContent='刚买过一份，稍后再来。';return;}if(v.food){const state=getState();state.food+=2;if(state.hunger<20)state.eat();}v.remaining--;goods[v.product]=(goods[v.product]??0)+1;showStock(v);label();button.disabled=!v.remaining;purchases++;cooldown=30;onEvent({type:'shop'});$('city-result').textContent='已购买'+SHOP_PRODUCTS[v.product].name+'，柜台少一份；购物袋共 '+goods[v.product]+' 份'+(v.food?'，食物已加入背包。':'。');onProgress();};$('city-actions').appendChild(button);$('city-dialog').showModal();return true;
 }
 const busGuests=transit?Array.from({length:2},(_,i)=>{const p={...person(i+250,root,'visitor'),kind:'bus-guest',stationary:true,ready:false,phase:i};p.root.visible=false;p.root.userData.skipHiddenMatrices=true;{const u=p.root.updateMatrixWorld;let sk=false;p.root.updateMatrixWorld=function(f){if(!this.visible){sk=true;return;}u.call(this,f||sk);sk=false;};}tourists.push(p);return p;}):[];
 const sharedWalkers=extraCrowd.map(p=>{p.crowdManaged=true;p.arms=p.limbs.map(l=>l.arm);p.legs=p.limbs.map(l=>l.leg);return p;});
 const financialPeople=createLujiazuiPeople({person,cube});tourists.push(...financialPeople);
 const streetPeople=[...bundWalkers,...tourists,...sharedWalkers,...vendors,...otherPeople];
 const throttledPeople=[...bundWalkers,...tourists,...sharedWalkers];
 for(const v of vendors)v._limbActive=false;
 for(const p of [...throttledPeople,...vendors]){
  const r=p.root;r.userData.sealedHiddenInstances=true;r.userData.sealedActorRadius=2.6;
  if(!r._hasSmartMatrix){
   r._hasSmartMatrix=true;
   const u=THREE.Object3D.prototype.updateMatrixWorld;let sk=false,lx=NaN,ly=NaN,lz=NaN,lry=NaN;
   r._syncDeferredChildren=function(){if(this._deferChildren){this._deferChildren=false;const c=this.children;for(let i=0;i<c.length;i++)c[i].updateMatrixWorld(true);}};
   r.updateMatrixWorld=function(f){
    if(!this.visible||this.userData.skipMatrixFrame){sk=true;return;}
    const pos=this.position,ry=this.rotation.y;
    if(!f&&!sk&&p._limbActive===false){
     if(pos.x===lx&&pos.y===ly&&pos.z===lz&&ry===lry)return;
     lx=pos.x;ly=pos.y;lz=pos.z;lry=ry;
     this.updateMatrix();
     if(this.parent===null)this.matrixWorld.copy(this.matrix);
     else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);
     this.matrixWorldNeedsUpdate=false;this._deferChildren=true;return;
    }
    lx=pos.x;ly=pos.y;lz=pos.z;lry=ry;this._deferChildren=false;
    u.call(this,f||sk);sk=false;
   };
  }
 }
 const rawShopperClear=p=>!solidAt(p.x,p.y,p.z,.36)&&!overlaps(world,p.x,p.y,p.z)&&overlaps(world,p.x,p.y-.1,p.z)&&((p.z>=65.35&&p.z<=67.45)||!stalls.some(s=>Math.abs(p.x-s.x)<s.rx+.29&&Math.abs(p.z-s.z)<s.rz+.29));
 const shopperClear=rawShopperClear;
 const busFlow=transit?createBusPassengers(busGuests,{traffic:transit,clear:shopperClear,neighbours:()=>streetPeople,vehicles:getVehicles}):null;
 // Keep Nanjing strolling shoppers on the wide North (z=64.05..65.10) & South (z=67.90..68.95) promenades flanking the central tram rails!
 const isTramLane=p=>p.x>=-172&&p.x<=-42&&p.z>65.32&&p.z<67.68;
 const spawnSidePromenade=p=>{const r=p.crowd.random,north=r()<.5;p._promNorth=north;return {x:-179+r()*141,y:26,z:north?(64.05+r()*1.05):(67.90+r()*1.05)};};
 const goalSidePromenade=p=>{const r=p.crowd.random,north=p._promNorth??(p.root.position.z<66.5);return {x:-179+r()*141,y:26,z:north?(64.05+r()*1.05):(67.90+r()*1.05)};};
 const crowd=createStreetCrowd([...tourists.filter(p=>p.district!=='lujiazui'),...sharedWalkers],{others:[...financialPeople,...bundWalkers,...otherPeople],clear:p=>shopperClear(p)&&!isTramLane(p),spawnPoint:spawnSidePromenade,pickGoal:goalSidePromenade,interest:simulationInterest});
 const financialFlow=createLujiazuiFlow(financialPeople,{world,others:()=>streetPeople,getPos,interest:simulationInterest});
 const bundFlow=createBundWalkers(bundWalkers,{clear:p=>!solidAt(p.x,p.y,p.z,.36)&&!overlaps(world,p.x,p.y,p.z)&&overlaps(world,p.x,p.y-.1,p.z),people:()=>streetPeople,interest:simulationInterest});
 const nearbyVehicles=createPedestrianVehicleIndex();
 const shopVisitors={tick(dt,vehicles){
  for(const p of tourists){
   if(p.stationary&&p.kind!=='bus-guest'){
    const pos=p.root.position;
    const limbVisible=!simulationInterest||dt<=0||simulationInterest.animatesLimb(pos.x,pos.y,pos.z,48);
    if(!limbVisible){
     if(p._limbActive!==false){
      p._limbActive=false;
      for(let j=0;j<2;j++){p.arms[j].matrixAutoUpdate=false;p.legs[j].matrixAutoUpdate=false;}
     }
     continue;
    }
    if(p._limbActive===false){
     p._limbActive=true;
     for(let j=0;j<2;j++){p.arms[j].matrixAutoUpdate=true;p.legs[j].matrixAutoUpdate=true;}
    }
    if(p.browse){
     p.arms[0].rotation.x=-.4+Math.sin(clock*1.2+p.phase)*.15;p.arms[1].rotation.x=-.2;
     p.root.rotation.y=(p.side>0?0:Math.PI)+Math.sin(clock*0.8+p.phase)*0.25;
    }else if((p.kind==='eat'||p.kind==='shop')&&p.startX!==undefined){
     const cycle=p.cycleTime||22,t=((clock+p.phase*3.7)%cycle);
     if(t<5.5){
      moveShopper(p,{x:p.startX,z:p.startZ},dt,{clear:shopperClear,people:streetPeople,vehicles});
      if(p.parcel)p.parcel.visible=t>3;p.arms[0].rotation.x=-.2;p.legs[0].rotation.x=0;p.legs[1].rotation.x=0;
     }else if(t<cycle-2){
      const walkT=t-5.5,prog=walkT/(cycle-7.5);
      const targetX=p.startX-1.2*Math.sin(prog*Math.PI),curZ=p.startZ+Math.sin(prog*Math.PI*2)*0.25;
      const moving=moveShopper(p,{x:targetX,z:curZ},dt,{clear:shopperClear,people:streetPeople,vehicles});
      if(p.parcel)p.parcel.visible=true;const gait=moving?Math.sin(walkT*5):0;
      p.legs[0].rotation.x=gait*.25;p.legs[1].rotation.x=-gait*.25;
      p.arms[0].rotation.x=p.kind==='eat'?-1.2+Math.sin(walkT*3)*.22:-.35;
     }else{
      if(p.parcel)p.parcel.visible=false;moveShopper(p,{x:p.startX,z:p.startZ},dt,{clear:shopperClear,people:streetPeople,vehicles});
      p.legs[0].rotation.x=0;p.legs[1].rotation.x=0;p.arms[0].rotation.x=-.2;
     }
    }else{p.arms[0].rotation.x=p.kind==='eat'?-1.1+Math.sin(clock*1.5+p.phase)*.2:-.3;}
   }
  }
 }};
 const nanjingDistrictPeople=[...tourists.filter(p=>p.district!=='lujiazui'),...sharedWalkers];
 let highCrowdAccum=0,highCrowdSkip=false,lastSkipNJ=false,lastSkipLJZ=false,lastSkipBund=false;
 function tick(dt,{night=false,dayClock,keys=null,yaw=0}={}){if(getTrafficTime)clock=getTrafficTime();else clock+=dt;cooldown=Math.max(0,cooldown-dt);if(night!==lastSignNight){lastSignNight=night;for(const s of signs)s.mesh.material=night?s.night:s.day;heroNeonMesh.material=night?heroNeonNightMat:heroNeonDayMat;tramBrowFront.material=night?tramBrowNightMat:tramBrowDayMat;tramBrowBack.material=night?tramBrowNightMat:tramBrowDayMat;}if(night!==lastLightNight){lastLightNight=night;for(const m of neons)m.visible=night;for(const m of ferryLamps)m.visible=night;for(const m of tramInteriorGlow)m.visible=night;tramBeamGroup.visible=night;}
  const bPhase=signalPhase(clock,0),ewGreen=bPhase.ew==='green';
  const f=ferryPosition(clock);ferry.position.set(f.x,f.y,f.z);ferry.rotation.y=f.yaw;
  if(ride){if(f.port===null)ride.departed=true;if(f.port===1-ride.from){teleport(landings[f.port]);const trip=ride;ride=null;if(trip.departed)onEvent({type:'ferry',from:trip.from,to:f.port,departed:true});notify('已抵达'+landings[f.port].name+'。');onProgress();}else{const deck=boatWorld(ferry,{x:0,z:1.8});teleport({...deck,y:f.y+2.34});}}
  const viewer=getPos?.();
  // Smooth back-and-forth Dingdang sightseeing tram along central Golden Belt (z=66.5, x=-166..-46)
  if(dt>0){
   let yieldAhead=false;
   if(!tramRide&&viewer&&Math.abs(viewer.y-26)<2.2&&Math.abs(viewer.z-66.5)<1.25){
    const ahead=(viewer.x-tramX)*tramDir;
    if(ahead>3.5&&ahead<5.8)yieldAhead=true;
   }
   if(!yieldAhead){
    for(let i=0;i<streetPeople.length;i++){
     const r=streetPeople[i].root;
     if(!r.visible)continue;
     const rp=r.position;
     if(Math.abs(rp.y-26)>1.8||Math.abs(rp.z-66.5)>1.05)continue;
     const ahead=(rp.x-tramX)*tramDir;
     if(ahead>3.6&&ahead<5.4){yieldAhead=true;break;}
    }
   }
   if(tramDwell>0){
    tramDwell=Math.max(0,tramDwell-dt);
    tramSpeed=0;
    if(tramDwell<=0){tramDir=-tramDir;if(viewer&&Math.hypot(viewer.x-tramX,viewer.z-66.5)<40)onTramBell();}
   }else{
    const distEnd=tramDir>0?(TRAM_MAX_X-tramX):(tramX-TRAM_MIN_X);
    const targetSpd=yieldAhead?0:distEnd<4.5?Math.max(.35,TRAM_CRUISE*(distEnd/4.5)):TRAM_CRUISE;
    tramSpeed+=Math.sign(targetSpd-tramSpeed)*Math.min(Math.abs(targetSpd-tramSpeed),dt*(yieldAhead?4.5:1.6));
    tramX+=tramDir*tramSpeed*dt;
    if(tramDir>0&&tramX>=TRAM_MAX_X){tramX=TRAM_MAX_X;tramSpeed=0;tramDwell=3.5;}
    else if(tramDir<0&&tramX<=TRAM_MIN_X){tramX=TRAM_MIN_X;tramSpeed=0;tramDwell=3.5;}
   }
   tramGroup.position.x=tramX;
   tramAgent.speed=tramSpeed;tramAgent.travelSpeed=tramSpeed;
   if(tramDir!==lastTramDir){
    lastTramDir=tramDir;
    tramLampEastMat.color.set(tramDir>0?'#fff7cc':'#ff3b3b');
    tramLampWestMat.color.set(tramDir<0?'#fff7cc':'#ff3b3b');
    tramBeamMesh.position.z=tramDir>0?5.4:-5.4;
    for(const h of tramLampHalos)h.position.z=tramDir>0?3.68:-3.68;
   }
   // Walkable cabin interior carry: WASD / touch joystick lets player stroll freely through both carriages!
   if(tramRide){
    if(keys?.axes){
     const {forward:fw,side:sd}=keys.axes();
     if(fw||sd){
      const spd=2.25;
      const dx=(-Math.sin(yaw)*fw+Math.cos(yaw)*sd)*spd*dt;
      const dz=(-Math.cos(yaw)*fw-Math.sin(yaw)*sd)*spd*dt;
      tramRide.lx=Math.max(-3.12,Math.min(3.12,tramRide.lx+dx));
      tramRide.lz=Math.max(-.40,Math.min(.40,tramRide.lz+dz));
     }
    }
    teleport({x:tramX+tramRide.lx,y:26.44,z:66.5+tramRide.lz});
   }
  }
  const nanjingDistSq=viewer?(Math.max(-182-viewer.x,viewer.x-15,0)**2+Math.max(50-viewer.z,viewer.z-82,0)**2):0;
  const lujiazuiDistSq=viewer?(Math.max(165-viewer.x,viewer.x-220,0)**2+Math.max(32-viewer.z,viewer.z-126,0)**2):0;
  const bundDistSq=viewer?(Math.max(-38-viewer.x,viewer.x-45,0)**2+Math.max(45-viewer.z,viewer.z-90,0)**2):0;
  const highAlt=dt>0&&Boolean(simulationInterest?.highAltitude?.());
  const nanjingActive=!viewer||dt<=0||nanjingDistSq<=4900||(highAlt&&simulationInterest?.seesPoint({x:Math.max(-180,Math.min(-25,viewer.x)),y:26,z:66.5},24,110));
  const lujiazuiActive=!viewer||dt<=0||lujiazuiDistSq<=5625||(highAlt&&simulationInterest?.seesPoint({x:175,y:26,z:85},34,125));
  const bundActive=!viewer||dt<=0||bundDistSq<=4900||(highAlt&&simulationInterest?.seesPoint({x:18,y:26,z:66.5},28,120));
  let crowdDt=dt,runCrowd=true;
  if(highAlt){highCrowdAccum+=dt;highCrowdSkip=!highCrowdSkip;if(highCrowdSkip)runCrowd=false;else{crowdDt=highCrowdAccum;highCrowdAccum=0;}}
  else if(highCrowdAccum>0){crowdDt=dt+highCrowdAccum;highCrowdAccum=0;highCrowdSkip=false;}
  if(runCrowd)busFlow?.tick(crowdDt);
  const skipNJ=!runCrowd||!nanjingActive,skipLJZ=!runCrowd||!lujiazuiActive,skipBund=!runCrowd||!bundActive;
  if(skipNJ!==lastSkipNJ){lastSkipNJ=skipNJ;for(let i=0;i<nanjingDistrictPeople.length;i++)nanjingDistrictPeople[i].root.userData.skipMatrixFrame=skipNJ;}
  if(skipLJZ!==lastSkipLJZ){lastSkipLJZ=skipLJZ;for(let i=0;i<financialPeople.length;i++)financialPeople[i].root.userData.skipMatrixFrame=skipLJZ;}
  if(skipBund!==lastSkipBund){lastSkipBund=skipBund;for(let i=0;i<bundWalkers.length;i++)bundWalkers[i].root.userData.skipMatrixFrame=skipBund;}
  if(runCrowd){
   const baseVehicles=(nanjingActive||lujiazuiActive||bundActive)?getVehicles():[];
   const vehicles=baseVehicles.includes(tramAgent)?baseVehicles:[...baseVehicles,tramAgent];
   if(nanjingActive||lujiazuiActive||bundActive)nearbyVehicles.refresh(vehicles);
   if(nanjingActive)crowd.tick(crowdDt,nearbyVehicles);
   if(lujiazuiActive)financialFlow.tick(crowdDt,nearbyVehicles,dayClock);
   const crossingAdmission={};
   if(bundActive)bundFlow.tick(crowdDt,clock,nearbyVehicles,c=>crossingAdmission[c.id]??=ewGreen&&bPhase.remaining>=10&&!vehicles.some(v=>{const p=v.root?.position;return p&&Math.abs(p.y-26)<3&&p.z>=56&&p.z<=76&&p.x>=c.west&&p.x<=c.east&&Math.abs(v.travelSpeed??v.speed??0)>.2;}));
   if(nanjingActive)shopVisitors.tick(crowdDt,nearbyVehicles);
  }
  const pNow=getPos(),v=nearestVendor(),onTramNear=!ride&&!tramRide&&nearTram(pNow),port=landings.find(s=>Math.hypot(pNow.x-s.x,pNow.z-s.z)<3&&Math.abs(pNow.y-26)<2),cityPrompt=$('city-prompt');
  updateHudHidden(cityPrompt,!(tramRide||onTramNear||v||port||ride));
  updateHudText(cityPrompt,tramRide?'南京路叮当观光车 · WASD 车厢内自由走动 · V 下车':ride?'轮渡过江中 · 抵达自动下船':onTramNear?'V 搭乘南京路叮当观光车':port?'V 搭乘轮渡 · '+port.name:v?'V '+(v.indoor?'店内购物':'逛摊位')+' · '+v.name:'');
 }
 const moving=new Set([...tourists,...vendors,...bundWalkers].map(p=>p.root).concat(vendors.flatMap(v=>v.stock),heli,tramGroup,heroNeonMesh,signs.map(s=>s.mesh),neons));
 const furniture=staticMeshes(root,moving),solidPalette=new Set();
 for(const m of furniture){const mat=m.material;if(mat&&!mat.transparent&&mat.opacity===1&&!mat.map&&!mat.vertexColors&&(mat.isMeshBasicMaterial||(mat.isMeshLambertMaterial&&mat.emissive.r===0&&mat.emissive.g===0&&mat.emissive.b===0)))solidPalette.add(mat);}
 const productFurniture=furniture.filter(m=>m.userData.range===48),streetFurniture=furniture.filter(m=>m.userData.range!==48);
 const productBatches=batchMeshes(root,productFurniture,'street-products',solidPalette,false,32);
 for(const b of productBatches){if(b.geometry?.attributes?.color)b.userData.skipLightBake=true;b.userData.range=45;}
 const furnitureBatches=batchMeshes(root,streetFurniture,'street-furniture',solidPalette,false,48);
 for(const b of furnitureBatches){if(b.geometry?.attributes?.color)b.userData.skipLightBake=true;b.userData.range=b.material?.transparent?140:160;}
 const neonPalette=new Set(neons.map(m=>m.material).filter(m=>m?.isMeshBasicMaterial&&!m.transparent&&m.opacity===1&&!m.map&&!m.vertexColors));
 const neonBatches=batchMeshes(root,neons,'street-neon',neonPalette,false,64);
 for(const b of neonBatches){if(b.geometry?.attributes?.color)b.userData.skipLightBake=true;b.userData.range=165;}
 neons.splice(0,neons.length,...neonBatches);
 root.updateMatrixWorld(true);
 const movingTop=new Set([...tourists,...vendors,...bundWalkers].map(p=>p.root).concat(heli,tramGroup));
 for(const c of root.children)if(!movingTop.has(c))c.traverse(o=>{o.matrixAutoUpdate=false;});
 for(const v of vendors){v.root.updateMatrixWorld(true);for(const c of v.root.children)c.traverse(o=>{o.matrixAutoUpdate=false;});}
 root.matrixAutoUpdate=false;
 tick(0);return {tick,profileSubjects:[[nearbyVehicles,'refresh','city-vehicle-index'],[busFlow,'tick','city-bus-passengers'],[crowd,'tick','city-nanjing-walkers'],[financialFlow,'tick','city-lujiazui-walkers'],[bundFlow,'tick','city-bund-walkers'],[shopVisitors,'tick','city-shop-visitors']],use,close,signs,neons,vendors,tourists,bundWalkers,stalls,ferry,heli,tramAgent,landings,goods,isPanelOpen:()=>panel,isRiding:()=>!!ride||!!tramRide,cancelRide:()=>{if(tramRide){teleport(tramExitPoint());tramRide=null;}if(ride){teleport(landings[ride.from]);ride=null;}},safeSavePoint:()=>tramRide?tramExitPoint():ride?{...landings[ride.from]}:null,serialize:()=>({cooldown,purchases,goods:{...goods},stock:Object.fromEntries(vendors.map(v=>[v.id,v.remaining]))}),restore:d=>{ride=null;tramRide=null;for(const id of Object.keys(SHOP_PRODUCTS))goods[id]=Math.max(0,Math.min(99999,Math.floor(Number(d?.goods?.[id])||0)));for(const v of vendors){const count=d?.stock?.[v.id];v.remaining=Number.isFinite(count)?Math.max(0,Math.min(6,Math.floor(count))):6;showStock(v);}cooldown=Math.max(0,Math.min(30,Number(d?.cooldown)||0));purchases=Math.max(0,Math.floor(Number(d?.purchases)||0));},collides:(x,y,z)=>y<29.05&&y+1.75>26&&(stalls.some(s=>Math.abs(x-s.x)<s.rx&&Math.abs(z-s.z)<s.rz)||(Math.abs(x-(-35))<.65&&Math.abs(z-66)<1.85)||(!tramRide&&Math.abs(x-tramGroup.position.x)<3.78&&Math.abs(z-66.5)<.80))||!heli.userData.piloted&&y<heli.position.y+2.5&&y+1.75>heli.position.y&&Math.abs(x-heli.position.x)<1.6&&Math.abs(z-heli.position.z)<2.1};
}
