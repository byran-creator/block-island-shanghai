import * as THREE from './three.module.js';

// Procedural equirectangular ultra-smooth cinematic diagonal twilight stratocumulus cloud banks
// (2048x1024 丝滑高分辨率写实暮色斜向霞云：彻底移除全部像素小方块与颗粒噪点，保留深灰蓝云顶与暖杏粉霞底!)
function createDuskCloudBandTexture(){
 if(typeof document==='undefined')return null;
 const w=2048,h=1024,c=document.createElement('canvas');c.width=w;c.height=h;
 const ctx=c.getContext('2d');if(!ctx)return null;
 ctx.clearRect(0,0,w,h);
 let seed=4219;const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};

 // Silky 6-stop atmospheric puff wrapping seamlessly across 0..w (zero grain, zero hard edge rings!)
 function softPuff(cx,cy,rx,ry,angle,r,g,b,alpha){
  for(const ox of [-w,0,w]){
   const x=cx+ox;
   if(x+rx<-48||x-rx>w+48)continue;
   ctx.save();
   ctx.translate(x,cy);
   ctx.rotate(angle);
   ctx.scale(1,ry/rx);
   const gr=ctx.createRadialGradient(0,0,0,0,0,rx);
   gr.addColorStop(0,`rgba(${r},${g},${b},${alpha.toFixed(3)})`);
   gr.addColorStop(0.24,`rgba(${r},${g},${b},${(alpha*.86).toFixed(3)})`);
   gr.addColorStop(0.48,`rgba(${r},${g},${b},${(alpha*.56).toFixed(3)})`);
   gr.addColorStop(0.72,`rgba(${r},${g},${b},${(alpha*.24).toFixed(3)})`);
   gr.addColorStop(0.89,`rgba(${r},${g},${b},${(alpha*.06).toFixed(3)})`);
   gr.addColorStop(1,`rgba(${r},${g},${b},0)`);
   ctx.fillStyle=gr;
   ctx.beginPath();ctx.arc(0,0,rx,0,Math.PI*2);ctx.fill();
   ctx.restore();
  }
 }

 // Sculpted organic billowing diagonal twilight stratocumulus bank (soft natural gaps & billowing tops, zero straight ruler stripes, zero squares/grain!)
 function drawTwilightBank(cx,cy,len,thick,slope,warmth,billowScale=1.0){
  const ang=Math.atan(slope);
  const puffs=Math.max(18,Math.round(len/28));
  for(let i=0;i<puffs;i++){
   const u=i/(puffs-1)*2-1;
   const env=Math.pow(Math.max(0,1-u*u),0.75);
   // Natural cloud-cluster density modulation so banks break organically into wispy cumulus puffs rather than uniform beams
   const clusterMod=0.45+0.55*Math.pow(0.5+0.5*Math.sin(u*6.8+cx*.025),1.2);
   const billowWave=Math.sin(u*4.2+cx*.018)*thick*.42+Math.cos(u*7.6+cy*.02)*thick*.22;
   const px=(cx+u*len*.5+(rnd()-.5)*38+w)%w;
   const py=cy+u*len*.5*slope+billowWave+(rnd()-.5)*thick*.44;
   const prx=(54+rnd()*58)*(.46+.54*env)*billowScale;
   const pry=thick*(.56+.52*env)*(.74+rnd()*.46)*billowScale;
   const alphaScale=clusterMod;
   // 1. Warm dusky apricot-salmon sunset glow hugging the lower underbelly
   if(warmth>.08&&env>.06){
    softPuff(px+10,py+pry*.46,prx*1.02,pry*.66,ang,234,154,118,(.10+.18*env)*warmth*alphaScale);
    softPuff(px-6,py+pry*.32,prx*.74,pry*.48,ang,244,178,136,(.06+.11*env)*warmth*alphaScale);
   }
   // 2. Sculpted mid-body smoky twilight violet-slate cloud billows (layered asymmetric cumulus puffs)
   softPuff(px,py,prx,pry*1.08,ang,56,66,96,(.17+.23*env)*alphaScale);
   softPuff(px+(rnd()-.5)*34,py-pry*.28,prx*.76,pry*.86,ang,46,56,84,(.15+.20*env)*alphaScale);
   // 3. Deeper dramatic indigo-charcoal cloud upper dome
   softPuff(px+(rnd()-.5)*24,py-pry*.38,prx*.58,pry*.66,ang,34,44,70,(.12+.16*env)*alphaScale);
  }
 }

 try{if('filter' in ctx)ctx.filter='blur(5px)';}catch{}

 // Right & upper-right organic billowing diagonal twilight stratocumulus banks (behind Shanghai Tower & right champagne-gold tower)
 drawTwilightBank(1340,210,640,68,-0.22,0.72,1.14);
 drawTwilightBank(1425,292,720,64,-0.19,0.92,1.10);
 drawTwilightBank(1265,368,580,50,-0.15,1.00,1.02);
 drawTwilightBank(1495,416,540,38,-0.11,1.00,0.94);
 drawTwilightBank(1205,148,460,52,-0.20,0.40,1.02);

 // Left & center-left sculpted organic twilight wisps (behind Oriental Pearl & Jin Mao)
 drawTwilightBank(760,264,520,48,0.16,0.80,1.00);
 drawTwilightBank(665,340,580,44,0.14,0.94,0.98);
 drawTwilightBank(885,396,440,34,0.11,0.98,0.92);
 drawTwilightBank(560,212,400,40,0.18,0.52,0.94);

 // Wrap-around 360-degree organic twilight cloud banks (silky sky over Puxi Bund as well)
 drawTwilightBank(1835,272,540,52,-0.15,0.86,1.00);
 drawTwilightBank(196,304,560,48,0.15,0.88,0.98);
 drawTwilightBank(1690,378,460,36,-0.11,0.95,0.92);
 drawTwilightBank(340,390,480,34,0.11,0.95,0.92);

 try{if('filter' in ctx)ctx.filter='none';}catch{}

 const tex=new THREE.CanvasTexture(c);
 tex.colorSpace=THREE.SRGBColorSpace;
 tex.wrapS=THREE.RepeatWrapping;tex.wrapT=THREE.ClampToEdgeWrapping;
 tex.magFilter=THREE.LinearFilter;tex.minFilter=THREE.LinearMipmapLinearFilter;
 tex.needsUpdate=true;
 return tex;
}

export function createSkyGradient(scene,camera){
 const geometry=new THREE.SphereGeometry(220,64,48),colors=new THREE.Float32BufferAttribute(new Float32Array(geometry.attributes.position.count*3),3);geometry.setAttribute('color',colors);
 const material=new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.BackSide,fog:false,depthWrite:false}),dome=new THREE.Mesh(geometry,material);dome.name='graduated-sky';dome.userData.skyGradient=true;dome.renderOrder=-1000;dome.frustumCulled=false;scene.add(dome);
 // Subtle diagonal pixel-voxel twilight cloud-band canopy layered right inside the sky dome (dusk-only, zero daytime/night impact!)
 const duskBandTex=createDuskCloudBandTexture();
 let duskBandMesh=null,duskBandMat=null;
 if(duskBandTex){
  duskBandMat=new THREE.MeshBasicMaterial({map:duskBandTex,transparent:true,opacity:0,side:THREE.BackSide,fog:false,depthWrite:false});
  duskBandMesh=new THREE.Mesh(new THREE.SphereGeometry(216,48,32),duskBandMat);
  duskBandMesh.name='graduated-sky-dusk-bands';duskBandMesh.renderOrder=-999;duskBandMesh.frustumCulled=false;duskBandMesh.visible=false;
  dome.add(duskBandMesh);
 }
 const horizon=new THREE.Color(),zenith=new THREE.Color(),sample=new THREE.Color();
 const dayZenith=new THREE.Color('#1e78e8'),dayHorizon=new THREE.Color('#d4e9fc');
 const nightZenith=new THREE.Color('#071020'),nightHorizon=new THREE.Color('#142236');
 const sunsetHorFiery=new THREE.Color('#ebb084'),sunsetHorRose=new THREE.Color('#e4b08c'),sunriseHor=new THREE.Color('#f0b67e');
 const sunsetZenFiery=new THREE.Color('#1a2d52'),sunsetZenRose=new THREE.Color('#1e335a'),sunriseZen=new THREE.Color('#354b7a');
 const cloudDark=new THREE.Color('#243447'),cloudLight=new THREE.Color('#8092a4');
 const fogDark=new THREE.Color('#2d3c4e'),fogLight=new THREE.Color('#bac6cd');
 // Cinematic blue-hour golden dusk gradient (上方深灰蓝暮色天穹 -> 钢蓝中天 -> 柔和暖橘粉霞光地平线)
 const fireGold=new THREE.Color('#f0b482');
 const fireVermilion=new THREE.Color('#dc9474');
 const fireCoral=new THREE.Color('#a47c86');
 const fireAmethyst=new THREE.Color('#5a6a8c');
 const fireBlueHour=new THREE.Color('#2e456e');
 const fireZenith=new THREE.Color('#182948');
 const gold=new THREE.Color('#edb688');
 const coral=new THREE.Color('#d2927c');
 const rose=new THREE.Color('#967a8a');
 const violet=new THREE.Color('#526588');
 const blueHour=new THREE.Color('#21365e');
 const sunsetGrad=new THREE.Color();
 const styleCache={zenith:'',horizon:''};
 let pZr=-1,pZg=-1,pZb=-1,pHr=-1,pHg=-1,pHb=-1,pDusk=-1,pFiery=-1,pSunset=-1;

 function tick(dayClock,cloud,fog,visible,isFiery=false){
  dome.visible=visible;dome.position.copy(camera.position);
  const skyScale=camera?.far?(camera.far*.975)/220:1;
  dome.scale.setScalar(skyScale);
  const alt=Math.sin(dayClock/240*Math.PI*2);
  const day=THREE.MathUtils.smoothstep(alt,-.08,.42);
  const isSunset=dayClock>68&&dayClock<165;
  const dusk=(1-THREE.MathUtils.smoothstep(Math.abs(alt),.02,.38))*(alt>-.2?1:0);
  if(duskBandMesh&&duskBandMat){
   const bandOp=isSunset&&dusk>.04?dusk*(1-fog*.65)*.86:0;
   duskBandMesh.visible=visible&&bandOp>.02;
   duskBandMat.opacity=bandOp;
  }

  const sunsetHorizon=isSunset?(isFiery?sunsetHorFiery:sunsetHorRose):sunriseHor;
  const sunsetZenith=isSunset?(isFiery?sunsetZenFiery:sunsetZenRose):sunriseZen;

  zenith.copy(nightZenith).lerp(dayZenith,day);
  if(dusk>0.01)zenith.lerp(sunsetZenith,dusk*0.92);
  zenith.lerp(alt<0?cloudDark:cloudLight,cloud*0.78);

  horizon.copy(nightHorizon).lerp(dayHorizon,day);
  if(dusk>0.01)horizon.lerp(sunsetHorizon,dusk*0.95);
  horizon.lerp(alt<0?fogDark:fogLight,Math.max(fog*0.7,cloud*0.55));

  const zr=Math.round(zenith.r*1000),zg=Math.round(zenith.g*1000),zb=Math.round(zenith.b*1000);
  const hr=Math.round(horizon.r*1000),hg=Math.round(horizon.g*1000),hb=Math.round(horizon.b*1000);
  const dq=Math.round(dusk*100),fq=isFiery?1:0,sq=isSunset?1:0;
  if(zr!==pZr||zg!==pZg||zb!==pZb||hr!==pHr||hg!==pHg||hb!==pHb||dq!==pDusk||fq!==pFiery||sq!==pSunset){
   pZr=zr;pZg=zg;pZb=zb;pHr=hr;pHg=hg;pHb=hb;pDusk=dq;pFiery=fq;pSunset=sq;
   const normAttr=geometry.attributes.normal;
   for(let i=0;i<colors.count;i++){
    const y=Math.max(0,normAttr.getY(i));
    const t=Math.pow(y,0.72);
    if(dusk>0.02&&isSunset){
     if(isFiery){
      if(y<0.08){
       sunsetGrad.copy(fireGold).lerp(fireVermilion,y/0.08);
      }else if(y<0.18){
       sunsetGrad.copy(fireVermilion).lerp(fireCoral,(y-0.08)/0.10);
      }else if(y<0.28){
       sunsetGrad.copy(fireCoral).lerp(fireAmethyst,(y-0.18)/0.10);
      }else if(y<0.48){
       sunsetGrad.copy(fireAmethyst).lerp(fireBlueHour,(y-0.28)/0.20);
      }else{
       sunsetGrad.copy(fireBlueHour).lerp(fireZenith,(y-0.48)/0.52);
      }
     }else{
      if(y<0.10){
       sunsetGrad.copy(gold).lerp(coral,y/0.10);
      }else if(y<0.22){
       sunsetGrad.copy(coral).lerp(rose,(y-0.10)/0.12);
      }else if(y<0.36){
       sunsetGrad.copy(rose).lerp(violet,(y-0.22)/0.14);
      }else{
       sunsetGrad.copy(violet).lerp(blueHour,(y-0.36)/0.64);
      }
     }
     sample.copy(horizon).lerp(zenith,t).lerp(sunsetGrad,dusk);
    }else{
     sample.copy(horizon).lerp(zenith,t);
    }
    colors.setXYZ(i,sample.r,sample.g,sample.b);
   }
   colors.needsUpdate=true;
   styleCache.zenith=zenith.getStyle();styleCache.horizon=horizon.getStyle();
  }
  scene.userData.skyGradient=visible?styleCache:null;
 }
 return {tick,horizon,dome};
}
