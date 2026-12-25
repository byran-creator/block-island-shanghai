import * as THREE from './three.module.js';

export function createSkyGradient(scene,camera){
 const geometry=new THREE.SphereGeometry(220,64,48),colors=new THREE.Float32BufferAttribute(new Float32Array(geometry.attributes.position.count*3),3);geometry.setAttribute('color',colors);
 const material=new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.BackSide,fog:false,depthWrite:false}),dome=new THREE.Mesh(geometry,material);dome.name='graduated-sky';dome.userData.skyGradient=true;dome.renderOrder=-1000;dome.frustumCulled=false;scene.add(dome);
 const horizon=new THREE.Color(),zenith=new THREE.Color(),sample=new THREE.Color();
 const dayZenith=new THREE.Color('#1e78e8'),dayHorizon=new THREE.Color('#d4e9fc');
 const nightZenith=new THREE.Color('#071020'),nightHorizon=new THREE.Color('#142236');
 const sunsetHorFiery=new THREE.Color('#ffa442'),sunsetHorRose=new THREE.Color('#ffa850'),sunriseHor=new THREE.Color('#ffaa58');
 const sunsetZenFiery=new THREE.Color('#1c3876'),sunsetZenRose=new THREE.Color('#223a78'),sunriseZen=new THREE.Color('#35487a');
 const cloudDark=new THREE.Color('#243447'),cloudLight=new THREE.Color('#8092a4');
 const fogDark=new THREE.Color('#2d3c4e'),fogLight=new THREE.Color('#bac6cd');
 const fireGold=new THREE.Color('#ffa644');
 const fireVermilion=new THREE.Color('#f85e36');
 const fireCoral=new THREE.Color('#e23b6c');
 const fireAmethyst=new THREE.Color('#643a88');
 const fireBlueHour=new THREE.Color('#224494');
 const fireZenith=new THREE.Color('#162a64');
 const gold=new THREE.Color('#ffa848');
 const coral=new THREE.Color('#f05e52');
 const rose=new THREE.Color('#d83e74');
 const violet=new THREE.Color('#583e84');
 const blueHour=new THREE.Color('#1e3a7c');
 const sunsetGrad=new THREE.Color();
 const styleCache={zenith:'',horizon:''};
 let pZr=-1,pZg=-1,pZb=-1,pHr=-1,pHg=-1,pHb=-1,pDusk=-1,pFiery=-1,pSunset=-1;

 function tick(dayClock,cloud,fog,visible,isFiery=false){
  dome.visible=visible;dome.position.copy(camera.position);
  const skyScale=camera?.far&&camera.far<230?(camera.far*.92)/220:1;
  dome.scale.setScalar(skyScale);
  const alt=Math.sin(dayClock/240*Math.PI*2);
  const day=THREE.MathUtils.smoothstep(alt,-.08,.42);
  const isSunset=dayClock>68&&dayClock<165;
  const dusk=(1-THREE.MathUtils.smoothstep(Math.abs(alt),.02,.38))*(alt>-.2?1:0);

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
