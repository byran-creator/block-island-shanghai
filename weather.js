import * as THREE from './three.module.js';
import {createSkyGradient} from './sky-gradient.js';
export const WEATHER_CYCLE_SECONDS=1200;
export const DAY_CYCLE_SECONDS=1200;
export const WEATHER_TYPES={clear:{name:'晴天',humidity:48,rain:0,fog:0},cloudy:{name:'多云',humidity:73,rain:0,fog:.2},rain:{name:'雨天',humidity:89,rain:1,fog:.48},fog:{name:'江雾',humidity:86,rain:0,fog:1}};
export function setOutdoorFogRange(fog,{fog:amount,rain}){
 const clear=Math.pow(Math.max(0,1-amount),1.6);
 fog.near=135*clear+26*(1-clear);
 fog.far=560*clear+185*(1-clear);
 fog.far-=rain*12;
}
export class WeatherState{
 constructor(){this.mode='auto';this.type='clear';this.elapsed=0;this.cycleSeconds=WEATHER_CYCLE_SECONDS;this.rain=0;this.fog=0;this.cloud=0;this.humidity=48;}
 setMode(mode){if(!['auto','clear','cloudy','rain','fog'].includes(mode))return false;this.mode=mode;if(mode!=='auto')this.type=mode;return true;}
 setCycle(seconds){if(![600,1200,3600].includes(seconds))return false;this.elapsed*=seconds/this.cycleSeconds;this.cycleSeconds=seconds;return true;}
 setFieryTier(tier){this._forcedFieryTier=[0,1,2].includes(tier)?tier:null;}
 tick(dt){this.elapsed+=dt;if(this.mode==='auto'){const t=(this.elapsed%this.cycleSeconds)/this.cycleSeconds*400;this.type=t<130?'clear':t<195?'cloudy':t<285?'rain':t<355?'fog':'cloudy';}const spec=WEATHER_TYPES[this.type],a=1-Math.exp(-dt/(this.mode==='auto'?55:7));this.rain+=(spec.rain-this.rain)*a;this.fog+=(spec.fog-this.fog)*a;this.cloud+=((this.type==='clear'?.08:this.type==='cloudy'?.65:.92)-this.cloud)*a;this.humidity+=(spec.humidity-this.humidity)*a;return {name:spec.name,type:this.type,humidity:Math.round(this.humidity),rain:this.rain,fog:this.fog,cloud:this.cloud};}
 serialize(){return {timing:3,cycleSeconds:this.cycleSeconds,mode:this.mode,elapsed:this.elapsed,type:this.type,rain:this.rain,fog:this.fog,cloud:this.cloud,humidity:this.humidity};}
 restore(d){this.mode=['auto','clear','cloudy','rain','fog'].includes(d?.mode)?d.mode:'auto';this.cycleSeconds=d?.timing===3&&[600,1200,3600].includes(d.cycleSeconds)?d.cycleSeconds:WEATHER_CYCLE_SECONDS;const oldCycle=d?.timing===3?([600,1200,3600].includes(d.cycleSeconds)?d.cycleSeconds:WEATHER_CYCLE_SECONDS):d?.timing===2?3600:400;this.elapsed=Number.isFinite(d?.elapsed)?Math.max(0,d.elapsed)*this.cycleSeconds/oldCycle:0;this.type=Object.hasOwn(WEATHER_TYPES,d?.type)?d.type:'clear';this.rain=Number.isFinite(d?.rain)?Math.max(0,Math.min(1,d.rain)):0;this.fog=Number.isFinite(d?.fog)?Math.max(0,Math.min(1,d.fog)):0;this.cloud=Number.isFinite(d?.cloud)?Math.max(0,Math.min(1,d.cloud)):this.rain;this.humidity=Number.isFinite(d?.humidity)?Math.max(0,Math.min(100,d.humidity)):WEATHER_TYPES[this.type].humidity;this.tick(0);}
}

function createMoonTexture(){
 if(typeof document==='undefined')return null;
 const c=document.createElement('canvas');c.width=512;c.height=512;
 const ctx=c.getContext('2d');if(!ctx)return null;
 const cx=256,cy=256,r=240;
 const grad=ctx.createRadialGradient(cx,cy,r*.35,cx,cy,r);
 grad.addColorStop(0,'#e4edf7');grad.addColorStop(.82,'#cfdcee');grad.addColorStop(1,'#b0c1d6');
 ctx.fillStyle=grad;ctx.beginPath();ctx.arc(cx,cy,r,0,Math.PI*2);ctx.fill();
 function mare(x,y,rx,ry,rot,alpha){
  ctx.save();ctx.translate(cx+x,cy+y);ctx.rotate(rot);
  const mg=ctx.createRadialGradient(0,0,Math.min(rx,ry)*.15,0,0,Math.max(rx,ry));
  mg.addColorStop(0,`rgba(105,122,142,${alpha})`);mg.addColorStop(.7,`rgba(125,142,162,${alpha*.7})`);mg.addColorStop(1,'rgba(135,152,172,0)');
  ctx.fillStyle=mg;ctx.beginPath();ctx.ellipse(0,0,rx,ry,0,0,Math.PI*2);ctx.fill();ctx.restore();
 }
 mare(-70,-35,75,105,-.2,.68);mare(-40,-95,58,52,.1,.62);
 mare(42,-65,48,42,.3,.58);mare(55,-15,52,44,-.1,.64);
 mare(130,-48,26,20,-.3,.75);mare(95,30,42,34,.2,.52);mare(58,62,32,28,-.2,.50);
 mare(-38,62,45,38,.1,.58);mare(-95,48,32,28,-.1,.54);
 ctx.save();const tx=cx+35,ty=cy+118;
 ctx.strokeStyle='rgba(255,255,255,0.22)';ctx.lineWidth=1.5;
 for(let a=0;a<Math.PI*2;a+=Math.PI/6){
  ctx.beginPath();ctx.moveTo(tx,ty);
  ctx.lineTo(tx+Math.cos(a)*(130+(Math.sin(a*3)*35)),ty+Math.sin(a)*(130+(Math.cos(a*3)*35)));
  ctx.stroke();
 }
 const tg=ctx.createRadialGradient(tx,ty,1,tx,ty,10);
 tg.addColorStop(0,'rgba(255,255,255,0.85)');tg.addColorStop(.4,'rgba(240,248,255,0.4)');tg.addColorStop(1,'rgba(255,255,255,0)');
 ctx.fillStyle=tg;ctx.beginPath();ctx.arc(tx,ty,10,0,Math.PI*2);ctx.fill();ctx.restore();
 const tex=new THREE.CanvasTexture(c);tex.needsUpdate=true;return tex;
}

// Photorealistic continuous smooth bloom glow without artificial hard rings or spikes
function createSunBloomTexture(){
 if(typeof document==='undefined')return null;
 const c=document.createElement('canvas');c.width=256;c.height=256;
 const ctx=c.getContext('2d');if(!ctx)return null;
 const cx=128,cy=128,r=120;
 const grad=ctx.createRadialGradient(cx,cy,2,cx,cy,r);
 grad.addColorStop(0,'rgba(255,255,255,1.0)');
 grad.addColorStop(0.08,'rgba(255,252,225,0.92)');
 grad.addColorStop(0.20,'rgba(255,238,165,0.52)');
 grad.addColorStop(0.42,'rgba(255,205,100,0.20)');
 grad.addColorStop(0.68,'rgba(255,170,55,0.05)');
 grad.addColorStop(0.92,'rgba(255,140,25,0.0)');
 grad.addColorStop(1.0,'rgba(255,140,25,0.0)');
 ctx.fillStyle=grad;ctx.fillRect(0,0,256,256);
 const tex=new THREE.CanvasTexture(c);tex.needsUpdate=true;return tex;
}

function createLunarGlowTexture(){
 if(typeof document==='undefined')return null;
 const c=document.createElement('canvas');c.width=256;c.height=256;
 const ctx=c.getContext('2d');if(!ctx)return null;
 const cx=128,cy=128,r=120;
 const grad=ctx.createRadialGradient(cx,cy,12,cx,cy,r);
 grad.addColorStop(0,'rgba(210,235,255,0.72)');
 grad.addColorStop(.35,'rgba(165,205,255,0.30)');
 grad.addColorStop(.7,'rgba(130,175,250,0.08)');
 grad.addColorStop(.92,'rgba(100,150,245,0)');
 grad.addColorStop(1,'rgba(100,150,245,0)');
 ctx.fillStyle=grad;ctx.fillRect(0,0,256,256);
 const tex=new THREE.CanvasTexture(c);tex.needsUpdate=true;return tex;
}

export function createWeather({scene,camera,world,sunBlock,clouds,cloudMat,bellyMat,water,terrainMaterial}){
 const skyGradient=createSkyGradient(scene,camera),state=new WeatherState();
 const moon=new THREE.Group(),moonTex=createMoonTexture();
 const moonMat=new THREE.MeshBasicMaterial({color:'#d8e5f5',map:moonTex,transparent:true,opacity:.62,depthWrite:false,fog:false});
 const moonBody=new THREE.Mesh(new THREE.CircleGeometry(2.3,48),moonMat);
 moon.name='distant-moon';moon.add(moonBody);
 const craterMat=new THREE.MeshBasicMaterial({color:'#8295b0',transparent:true,opacity:.13,depthWrite:false,fog:false});
 for(const [x,y,r] of [[-.65,.45,.36],[.55,-.5,.3],[.2,.75,.23],[-.5,-.8,.16],[-.25,-.15,.45],[.4,-.2,.32],[-.7,.1,.25]]){
  const m=new THREE.Mesh(new THREE.CircleGeometry(r,18),craterMat);m.position.set(x,y,.015);moon.add(m);
 }
 const lunarGlowTex=createLunarGlowTexture();
 const lunarHaloMat=new THREE.MeshBasicMaterial({color:'#b8d8ff',map:lunarGlowTex,transparent:true,opacity:.16,depthWrite:false,fog:false});
 const lunarInnerHalo=new THREE.Mesh(new THREE.CircleGeometry(5.6,36),lunarHaloMat);lunarInnerHalo.position.z=-.01;moon.add(lunarInnerHalo);
 const lunarOuterHaloMat=new THREE.MeshBasicMaterial({color:'#8ab4f8',map:lunarGlowTex,transparent:true,opacity:.07,depthWrite:false,fog:false});
 const lunarOuterHalo=new THREE.Mesh(new THREE.CircleGeometry(12.8,36),lunarOuterHaloMat);lunarOuterHalo.position.z=-.02;moon.add(lunarOuterHalo);
 scene.add(moon);moon.children.forEach(m=>m.userData.range=320);

 // Clean, realistic sun core and broad radiant sunset bloom rays (matching Reference 2)
 sunBlock.scale.setScalar(0.60);sunBlock.material.fog=false;sunBlock.material.depthWrite=false;sunBlock.renderOrder=11;sunBlock.userData.range=280;
 const sunGlowTex=createSunBloomTexture();
 let flareMesh=null;
 if(sunGlowTex){
  const flareMat=new THREE.MeshBasicMaterial({map:sunGlowTex,transparent:true,opacity:.85,depthWrite:false,fog:false,blending:THREE.AdditiveBlending});
  flareMesh=new THREE.Mesh(new THREE.PlaneGeometry(108,108),flareMat);flareMesh.renderOrder=12;flareMesh.userData.range=280;sunBlock.add(flareMesh);
 }

 const starGeo=new THREE.BoxGeometry(.32,.32,.32),starMat=new THREE.MeshBasicMaterial({color:'#d9e9ff',fog:false}),stars=new THREE.Group();for(let i=0;i<38;i++){const m=new THREE.Mesh(starGeo,starMat);const a=i*2.399,y=30+(i*37%115),r=Math.sqrt(180*180-y*y);m.position.set(Math.cos(a)*r,y,Math.sin(a)*r);m.userData.range=280;m.updateMatrix();m.matrixAutoUpdate=false;stars.add(m);}{const u=stars.updateMatrixWorld;let sk=false;stars.updateMatrixWorld=function(f){if(!this.visible){sk=true;return;}u.call(this,f||sk);sk=false;};}scene.add(stars);
 const count=180,positions=new Float32Array(count*18),geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.BufferAttribute(positions,3));const rainMat=new THREE.MeshBasicMaterial({color:'#c7e6ed',transparent:true,opacity:.4,side:THREE.DoubleSide,depthWrite:false});const rainMesh=new THREE.Mesh(geometry,rainMat);rainMesh.frustumCulled=false;rainMesh.userData.range=50;scene.add(rainMesh);
 let seed=1731;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};const drops=Array.from({length:count},()=>({x:0,y:-100,z:0,roof:0}));
 function reset(d){d.x=camera.position.x+(rand()-.5)*38;d.z=camera.position.z+(rand()-.5)*38;d.y=camera.position.y+5+rand()*18;d.roof=world.ground(Math.floor(d.x),Math.floor(d.z));}
 const sunDir=new THREE.Vector3(),moonDir=new THREE.Vector3();
 const C_WHITE=new THREE.Color('#ffffff'),C_DAY_BELLY=new THREE.Color('#eef5fc'),C_RAIN_SUN=new THREE.Color('#c2c6b4');
 const C_DUSK_SUN_FIERY=new THREE.Color('#ffe29a'),C_DUSK_SUN_SET=new THREE.Color('#ffe4b2'),C_DUSK_SUN_RISE=new THREE.Color('#fff1cc');
 const C_FLARE_BASE=new THREE.Color('#fff4d0'),C_FLARE_FIERY=new THREE.Color('#ff8c38'),C_FLARE_ROSE=new THREE.Color('#ffa048');
 const C_FIERY_BODY_A=new THREE.Color('#313b56'),C_FIERY_BODY_B=new THREE.Color('#263049');
 const C_ROSE_BODY_A=new THREE.Color('#36405c'),C_ROSE_BODY_B=new THREE.Color('#2b3550');
 const C_FIERY_BELLY_A=new THREE.Color('#f0a46e'),C_FIERY_BELLY_B=new THREE.Color('#da865e');
 const C_ROSE_BELLY_A=new THREE.Color('#eba676'),C_ROSE_BELLY_B=new THREE.Color('#cf8868');
 const C_BODY_NIGHT=new THREE.Color('#788ca0'),C_BODY_CLOUD_N=new THREE.Color('#394754'),C_BODY_CLOUD_D=new THREE.Color('#94a2ae');
 const C_BELLY_NIGHT=new THREE.Color('#8aa0b6'),C_BELLY_CLOUD_N=new THREE.Color('#35424e'),C_BELLY_CLOUD_D=new THREE.Color('#8e9ca8');
 const C_MIST_FIERY=new THREE.Color('#9c8c90'),C_MIST_ROSE=new THREE.Color('#948892'),C_MIST_NIGHT=new THREE.Color('#3b4a59'),C_MIST_DAY=new THREE.Color('#b5c5cc');
 const C_WATER_NIGHT=new THREE.Color('#13243b'),C_WATER_DAY=new THREE.Color('#246278'),C_WATER_FIERY=new THREE.Color('#16243a'),C_WATER_ROSE=new THREE.Color('#142236'),C_WATER_RAIN=new THREE.Color('#3b5260');
 const tmpA=new THREE.Color(),tmpB=new THREE.Color(),tmpC=new THREE.Color();
 function tick(dt,dayClock){const info=state.tick(dt),phase=dayClock/240*Math.PI*2,sinPhase=Math.sin(phase),night=sinPhase<0,alt=Math.abs(sinPhase),cloudiness=Math.max(info.cloud,info.rain,info.fog*.75);const moonDist=Math.min(190,(camera.far||270)*.92);sunDir.set(Math.cos(phase)*125,18+alt*50,-90);const elevation=.22+alt*.67,azimuth=phase-Math.PI;moonDir.set(Math.cos(azimuth)*Math.cos(elevation),Math.sin(elevation),Math.sin(azimuth)*Math.cos(elevation)).multiplyScalar(moonDist);
  // Place the sun behind the visible city while preserving its apparent size and direction.
  const sunDistance=Math.max(1,(camera.far||270)*.96),sunScale=sunDistance/sunDir.length();
  sunBlock.position.copy(camera.position).add(sunDir.multiplyScalar(sunScale));sunBlock.scale.setScalar(.60*sunScale);sunBlock.lookAt(camera.position);sunBlock.visible=!night&&cloudiness<.8;
  const isSunset=dayClock>68&&dayClock<165;
  const duskFactor=(1-THREE.MathUtils.smoothstep(alt,.03,.38))*(sinPhase>-.2?1:0);
  // Dramatic "火烧云" (Fiery Sunset, matching user reference photos 1, 2, 3):
  const dayCycle=Math.floor((state.elapsed+180)/(state.cycleSeconds||1200));
  const fieryTier=isSunset?(state._forcedFieryTier??(dayCycle%3)):-1;
  const isFierySunset=isSunset&&(fieryTier!==2);
  const duskSunColor=isFierySunset?C_DUSK_SUN_FIERY:isSunset?C_DUSK_SUN_SET:C_DUSK_SUN_RISE;
  tmpA.copy(C_WHITE).lerp(duskSunColor,duskFactor*.88);
  sunBlock.material.color.copy(info.rain>.35?C_RAIN_SUN:tmpA);
  if(flareMesh){
   flareMesh.material.color.copy(C_FLARE_BASE).lerp(isFierySunset?C_FLARE_FIERY:C_FLARE_ROSE,duskFactor*.88);
   flareMesh.material.opacity=(.85+.22*duskFactor)*(1-cloudiness*.85);
  }

  moon.position.copy(camera.position).add(moonDir);moon.scale.setScalar(moonDist/190);moon.lookAt(camera.position);moon.visible=night&&cloudiness<.85;
  const moonAltSmooth=THREE.MathUtils.smoothstep(alt,0,.4);
  moonMat.opacity=(.35+.27*moonAltSmooth)*(1-cloudiness*.75);
  craterMat.opacity=moonMat.opacity*.22;
  lunarHaloMat.opacity=(.16+.08*moonAltSmooth)*(1-cloudiness*.8);
  lunarOuterHaloMat.opacity=(.07+.04*moonAltSmooth)*(1-cloudiness*.88);
  stars.position.copy(camera.position);stars.visible=night&&dayClock>=125&&dayClock<235&&cloudiness<.35;

  const tintPhase=THREE.MathUtils.smoothstep(dayClock,110,120);
  const daySmooth=THREE.MathUtils.smoothstep(sinPhase,-.12,.45);
  // Sunset "晚霞" & "火烧云" dual-tone lighting (zero-allocation)
  tmpA.copy(isFierySunset?C_FIERY_BODY_A:C_ROSE_BODY_A).lerp(isFierySunset?C_FIERY_BODY_B:C_ROSE_BODY_B,tintPhase);
  tmpB.copy(C_BODY_NIGHT).lerp(C_WHITE,daySmooth).lerp(tmpA,duskFactor*0.95);
  tmpC.copy(C_BODY_CLOUD_N).lerp(C_BODY_CLOUD_D,daySmooth);
  cloudMat.color.copy(tmpB).lerp(tmpC,cloudiness);
  cloudMat.transparent=true;cloudMat.depthWrite=false;
  const baseBodyOpacity=THREE.MathUtils.lerp(0.36,0.34,duskFactor);
  cloudMat.opacity=Math.max(.16,(baseBodyOpacity-info.fog*.10)*(1-info.rain*.08));

  if(bellyMat){
   tmpA.copy(isFierySunset?C_FIERY_BELLY_A:C_ROSE_BELLY_A).lerp(isFierySunset?C_FIERY_BELLY_B:C_ROSE_BELLY_B,tintPhase);
   tmpB.copy(C_BELLY_NIGHT).lerp(C_DAY_BELLY,daySmooth).lerp(tmpA,duskFactor*0.98);
   tmpC.copy(C_BELLY_CLOUD_N).lerp(C_BELLY_CLOUD_D,daySmooth);
   bellyMat.color.copy(tmpB).lerp(tmpC,cloudiness);
   bellyMat.transparent=true;bellyMat.depthWrite=false;
   const baseBellyOpacity=THREE.MathUtils.lerp(0.26,isFierySunset?0.46:0.38,duskFactor);
   bellyMat.opacity=Math.max(.16,(baseBellyOpacity-info.fog*.10)*(1-info.rain*.08));
  }
  clouds.position.y=info.rain*-8;

  const underwater=camera.position.y<22.25;skyGradient.tick(dayClock,cloudiness,info.fog,!underwater,isFierySunset);if(!underwater){
   tmpA.copy(night?C_MIST_NIGHT:C_MIST_DAY).lerp(isFierySunset?C_MIST_FIERY:C_MIST_ROSE,duskFactor*0.85);
   scene.background.copy(skyGradient.horizon).lerp(tmpA,info.fog*.32+info.rain*.13);
   scene.fog.color.copy(scene.background);setOutdoorFogRange(scene.fog,info);
  }
  terrainMaterial.color.setScalar(1-info.rain*.16);
  tmpA.copy(C_WATER_NIGHT).lerp(C_WATER_DAY,daySmooth);
  water.material.color.copy(tmpA).lerp(isFierySunset?C_WATER_FIERY:C_WATER_ROSE,duskFactor*0.62).lerp(C_WATER_RAIN,info.rain*.75+info.fog*.15);
  rainMesh.visible=info.rain>.04&&!underwater;rainMat.opacity=info.rain*.5;
  if(rainMesh.visible){
   const camX=camera.position.x,camY=camera.position.y,camZ=camera.position.z,rainLim=count*info.rain;
   for(let i=0;i<count;i++){
    const d=drops[i];d.y-=dt*17;d.x-=dt*.8;
    const dx=d.x-camX,dz=d.z-camZ;
    if(d.y<Math.max(d.roof,camY-14)||dx*dx+dz*dz>729)reset(d);
    const vis=d.y>d.roof&&i<rainLim,x=vis?d.x:0,y=vis?d.y:-200,z=vis?d.z:0,a=i*18;
    positions[a]=x;positions[a+1]=y;positions[a+2]=z;
    positions[a+3]=x+.045;positions[a+4]=y;positions[a+5]=z;
    positions[a+6]=x+.2;positions[a+7]=y+1.3;positions[a+8]=z;
    positions[a+9]=x;positions[a+10]=y;positions[a+11]=z;
    positions[a+12]=x+.2;positions[a+13]=y+1.3;positions[a+14]=z;
    positions[a+15]=x+.15;positions[a+16]=y+1.3;positions[a+17]=z;
   }
   geometry.attributes.position.needsUpdate=true;
  }
  return {...info,night,moonVisible:moon.visible,isFierySunset,fieryTier,duskFactor,isSunset:Boolean(isSunset)};
 }
 return {state,tick,sun:sunBlock,moon,stars,rainMesh,serialize:()=>state.serialize(),restore:d=>state.restore(d),setFieryTier:tier=>state.setFieryTier(tier)};
}
