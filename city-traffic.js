import {createBusStopSign} from './bus-stop-sign.js';
import {PEDESTRIAN_CROSSINGS} from './pedestrian-crossings.js';
import {styleNpc} from './npc-appearance.js';
import {createBicyclePedaling} from './bicycle-pedaling.js';
import * as THREE from './three.module.js';
import {BUND_STREETS,roadX,westSpine,CAR_ROUTES,roadContains} from './city-layout.js';
import {vehicleContact} from './vehicle-dynamics.js';
import {batchMeshes,staticMeshes} from './mesh-batch.js';
import {createTrafficContactGrid} from './traffic-contacts.js';
import {nanpuFloor} from './bridge-road.js';
import {createTrafficDetour} from './traffic-detour.js';
import {createJunctionControl} from './traffic-junctions.js';

// Photo-inspired street furniture; phases and bus routes use the game's compressed scale.
const SIGNAL_COLORS=['#ff514c','#ffc85b','#51fba9'],SIGNAL_INDEX={red:0,amber:1,green:2};
export function signalPhase(time,offset=0){const t=((time+offset)%46+46)%46;return {ns:t<18?'green':t<21?'amber':'red',ew:t>=23&&t<41?'green':t>=41&&t<44?'amber':'red',remaining:Math.ceil(t<18?18-t:t<21?21-t:t<23?23-t:t<41?41-t:t<44?44-t:46-t)};}
export function routeCrossings(samples,signals){const out=[];for(const signal of signals){let cluster=[];const flush=()=>{if(!cluster.length)return;const p=cluster.reduce((a,b)=>a.dist<b.dist?a:b);const i=p.index,a=samples[Math.max(0,i-2)],b=samples[Math.min(samples.length-1,i+2)];out.push({signal,d:p.d,axis:Math.abs(b.z-a.z)>Math.abs(b.x-a.x)?'ns':'ew'});cluster=[];};for(let i=0;i<samples.length;i++){const p=samples[i],dist=Math.hypot(p.x-signal.x,p.z-signal.z);if(dist<3)cluster.push({...p,index:i,dist});else flush();}flush();}return out;}
export function forwardDistance(from,to,length,dir=1){return ((to-from)*dir%length+length)%length;}
export function pedestrianCrossingOccupied(point,signalId){
 if(!point||point.y<25||point.y>28)return false;
 const c=PEDESTRIAN_CROSSINGS.find(c=>c.id===signalId);
 // The admission lines include pavement and cycle-lane approaches. Only
 // people on the carriageway hold the whole signal; individual body guards
 // still protect cyclists and walkers on the outer approaches.
 return !!c&&Math.abs(point.z-c.z)<=c.halfZ&&point.x>=c.roadWest&&point.x<=c.roadEast;
}
const _ttProbe={root:null,halfLength:0,halfWidth:0},_ttPose={x:0,y:0,z:0,yaw:0},_ttPX=new Float64Array(13),_ttPY=new Float64Array(13),_ttPZ=new Float64Array(13),_ttPA=new Float64Array(13),_ttValid=new Uint8Array(13);
export function trafficTravel(agent,dt,time,agents=[],getPose,onFollow=()=>{},crosswalkOccupied=false){let distance=(agent.currentSpeed??agent.speed)*dt;const length=agent.route.lengthMeters,half=agent.halfLength??1.25,gapBuffer=Math.max(2.8,(agent.speed??0)*1.7);
 for(const crossing of agent.crossings??[]){
  const isBund=crossing.signal?.id==='bund-66'||crossing.signal?.id==='stele-66';
  const carGreen=signalPhase(time,crossing.signal.offset)[crossing.axis]==='green';
  const occupied=typeof crosswalkOccupied==='function'?crosswalkOccupied(crossing.signal):crosswalkOccupied;
  const green=carGreen&&!(isBund&&occupied);
  const ahead=forwardDistance(agent.t,crossing.d,length,agent.dir),stop=6+half;
  if(!green){
   if(ahead>=stop-.05&&ahead<stop+distance+2)distance=Math.min(distance,Math.max(0,ahead-stop));
  }
 }
 for(const other of agents){if(other===agent||other.route!==agent.route||other.dir!==agent.dir||Math.abs(other.lane-agent.lane)>.5)continue;const gap=forwardDistance(agent.t,other.t,length,agent.dir);if(gap<length/2){const limit=Math.max(0,gap-half-(other.halfLength??1.25)-gapBuffer);if(limit<1e-6)onFollow(other);distance=Math.min(distance,limit);}}
 // Route IDs do not define a lane: buses and cars from different loops share
 // the same carriageway. Follow the vehicle ahead in physical space as well.
 let hasPred=false;_ttProbe.root=agent.root;_ttProbe.halfLength=half+gapBuffer;_ttProbe.halfWidth=(agent.halfWidth??.72)+.1;
 if(getPose)for(let i=0;i<agents.length;i++){
  const other=agents[i];
  if(other===agent)continue;
  const a=agent.root.rotation.y,b=other.root.rotation.y,p=agent.root.position,q=other.root.position,dx=q.x-p.x,dz=q.z-p.z;
  // A side-by-side rider is not a leader. Curved-lane interpolation and tiny
  // lane shifts otherwise make both padded following probes reserve each other.
  if(dx*dx+dz*dz>144||Math.abs(p.y-q.y)>1.5||Math.cos(a-b)<.92||Math.abs(dx*(Math.cos(a)+Math.cos(b))-dz*(Math.sin(a)+Math.sin(b)))/2>agent.halfWidth+other.halfWidth+.3||-(dx*(Math.sin(a)+Math.sin(b))+dz*(Math.cos(a)+Math.cos(b)))<=.5)continue;
  if(!hasPred){_ttValid.fill(0);hasPred=true;}
  for(let k=0;k<=12;k++){
   if(!_ttValid[k]){const at=getPose(agent,agent.t+agent.dir*(k*.5),_ttPose);_ttPX[k]=at.x;_ttPY[k]=at.y;_ttPZ[k]=at.z;_ttPA[k]=at.yaw;_ttValid[k]=1;}
   if(vehicleContact(_ttProbe,_ttPX[k],_ttPY[k],_ttPZ[k],_ttPA[k],other)){if(k<=1)onFollow(other);distance=Math.min(distance,Math.max(0,k*.5-.5));break;}
  }
 }
 return Math.max(0,distance);
}

// Place each ordinary intersection pole on supported pavement outside all
// carriageways. Computed once per scene, not in the traffic update loop.
const SIGNAL_OFFSETS=[];
for(let x=4;x<=18;x++)for(let z=4;z<=18;z++)SIGNAL_OFFSETS.push({x,z,d:(x-7)**2+(z-7)**2});
SIGNAL_OFFSETS.sort((a,b)=>a.d-b.d||a.x-b.x||a.z-b.z);
export function findSignalPost(signal,axis,side,world,occupied=[]){
 const sx=side,sz=axis==='ns'?side:-side;
 for(const o of SIGNAL_OFFSETS){const x=signal.x+.5+sx*o.x,z=signal.z+.5+sz*o.z;
  if(roadContains(x,z)||[-.5,.5].some(d=>roadContains(x+d,z)||roadContains(x,z+d)))continue;
  if(occupied.some(p=>Math.hypot(p.position.x-x,p.position.z-z)<1.2))continue;
  const ix=Math.floor(x),iz=Math.floor(z);if(!world.get(ix,25,iz))continue;
  let clear=true;for(let y=26;y<=31;y++)if(world.get(ix,y,iz)){clear=false;break;}
  if(clear)return {x,z};
 }return null;
}
export const trafficSeed=(index,salt=0)=>{let n=Math.imul(index+1,2654435761)^Math.imul(salt+7,1597334677);n=Math.imul(n^(n>>>16),2246822507);return ((n^(n>>>13))>>>0)/4294967296;};
export function createCityTraffic({scene,world,getPos,routePose,cars,solids=null,getObstacles=()=>[],interest=null}){
 const root=new THREE.Group();root.name='city-traffic-details';scene.add(root);const box=new THREE.BoxGeometry(1,1,1),vLampGeo=new THREE.CylinderGeometry(.17,.17,.07,12),pLampGeo=new THREE.CylinderGeometry(.14,.14,.06,12),scooterWheelGeo=new THREE.CylinderGeometry(.29,.29,.22,12).rotateX(Math.PI/2),bikeWheelGeo=new THREE.TorusGeometry(.32,.055,5,12),mats=new Map(),buses=[],riders=[],officers=[],stops=[],cycleMarkings=[];
 const mat=(color,glow=false)=>{const key=color+glow;if(!mats.has(key))mats.set(key,glow?new THREE.MeshBasicMaterial({color}):new THREE.MeshLambertMaterial({color}));return mats.get(key);};
 function cube(parent,color,x,y,z,sx,sy,sz,glow=false){const m=new THREE.Mesh(box,mat(color,glow));m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.userData.range=285;parent.add(m);return m;}
 const staticBoards=new Map();
 function board(parent,text,x,y,z,w,h,angle=0,shared=false,range=95){let entry=shared?staticBoards.get(text):null;if(!entry){const c=document.createElement('canvas');c.width=256;c.height=64;const ctx=c.getContext('2d');ctx.fillStyle='#112332';ctx.fillRect(0,0,256,64);ctx.fillStyle='#9cf1da';ctx.font='bold 29px sans-serif';ctx.textAlign='center';ctx.fillText(text,128,43);const texture=new THREE.CanvasTexture(c);texture.colorSpace=THREE.SRGBColorSpace;entry={canvas:c,ctx,texture,material:new THREE.MeshBasicMaterial({map:texture,side:THREE.DoubleSide})};if(shared)staticBoards.set(text,entry);}const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),entry.material);m.position.set(x,y,z);m.rotation.y=angle;m.userData.range=range;m.userData.panel=true;parent.add(m);return {mesh:m,canvas:entry.canvas,ctx:entry.ctx,texture:entry.texture};}
 function clearPoint(x,z){return !world.get(Math.floor(x),26,Math.floor(z))&&!world.get(Math.floor(x),27,Math.floor(z))&&!!world.get(Math.floor(x),25,Math.floor(z));}
 const signals=[66,99,162].map((z,i)=>({x:roadX(z),z,offset:i*5,id:'bund-'+z})).concat(
  {x:westSpine(66),z:66,offset:0,id:'stele-66'},
  {x:westSpine(99),z:99,offset:8,id:'rear-99'});
 const signalRoots=[];
 const stopMat=new THREE.MeshLambertMaterial({color:'#f5eee0',polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4});
 for(const signal of signals){
  signal.heads=[];signal.posts=[];
  if(signal.id==='bund-66'||signal.id==='stele-66'){
    // One control per physical crossing: moving a lamp to the rear road must
    // also register that crossing on every passing car, bus and rider route.
    const armDir=signal.id==='bund-66'?-1:1;
     const post=findSignalPost(signal,'ew',armDir<0?1:-1,world,signalRoots);if(!post)continue;
     const r=new THREE.Group();
     r.position.set(post.x,26,post.z);
     root.add(r);signalRoots.push(r);signal.posts.push(r);
     cube(r,'#3e4a52',0,2.7,0,.15,5.4,.15);
     cube(r,'#3e4a52',armDir*1.2,5.1,0,2.4,.12,.12);
     const v=new THREE.Group();
     v.position.set(armDir*2.2,4.8,0);
     r.add(v);
     cube(v,'#192731',0,0,0,.55,1.65,.28);
     const vLamps=[];
     for(const [i,color]of ['#ff514c','#ffc85b','#51fba9'].entries()){
      const m=new THREE.Mesh(vLampGeo,new THREE.MeshBasicMaterial({color}));
      m.rotation.x=Math.PI/2;
      m.position.set(0,.5-i*.5,.18);
      m.userData.range=145;
     m.userData.dynamicColor=true;
      v.add(m);
      vLamps.push(m);
     }
     const vCounter=board(v,'18',0,1.15,.18,.75,.4);
     signal.heads.push({axis:'ns',lamps:vLamps,counter:vCounter});
     const p=new THREE.Group();
     p.position.set(0,2.6,0);
     p.rotation.y=armDir>0?Math.PI/2:-Math.PI/2;
     r.add(p);
     cube(p,'#192731',0,0,0,.45,1.4,.24);
     const pLamps=[];
     for(const [i,color]of ['#ff514c','#ffc85b','#51fba9'].entries()){
      const m=new THREE.Mesh(pLampGeo,new THREE.MeshBasicMaterial({color}));
      m.rotation.x=Math.PI/2;
      m.position.set(0,.42-i*.42,.15);
      m.userData.range=145;
     m.userData.dynamicColor=true;
      p.add(m);
      pLamps.push(m);
     }
     const pCounter=board(p,'18',0,.98,.15,.65,.35);
     signal.heads.push({axis:'ew',lamps:pLamps,counter:pCounter});
   }else{
   for(const axis of ['ns','ew'])for(const side of [-1,1]){
    const r=new THREE.Group();
    const post=findSignalPost(signal,axis,side,world,signalRoots);if(!post)continue;
    r.position.set(post.x,26,post.z);
    r.rotation.y=axis==='ns'?(side>0?0:Math.PI):(side>0?Math.PI/2:-Math.PI/2);
    root.add(r);signalRoots.push(r);signal.posts.push(r);
    cube(r,'#687a7e',0,2.5,0,.12,5,.12);
    cube(r,'#192731',0,4.9,0,.55,1.65,.28);
    const lamps=[];
    for(const [i,color]of ['#ff514c','#ffc85b','#51fba9'].entries()){
     const m=new THREE.Mesh(vLampGeo,new THREE.MeshBasicMaterial({color}));
     m.rotation.x=Math.PI/2;
     m.position.set(0,5.4-i*.5,.18);
     m.userData.range=145;
     m.userData.dynamicColor=true;
     r.add(m);
     lamps.push(m);
    }
    const counter=board(r,'18',0,6.1,.18,.75,.4);
    signal.heads.push({axis,lamps,counter});
   }
  }
  // Stop lines and zebra crossing remain on the road, leaving the sidewalk passable.
  for(const dz of [-6,6]){const m=new THREE.Mesh(new THREE.PlaneGeometry(6,.15),stopMat);m.rotation.x=-Math.PI/2;m.position.set(signal.x+.5,26.055,signal.z+.5+dz);m.userData.range=145;root.add(m);}
 }
 for(const r of signalRoots){r.updateMatrixWorld(true);r.traverse(o=>{if(o.isMesh&&o.geometry.type==='BoxGeometry'){const b=new THREE.Box3().setFromObject(o);solids?.add(b.min.x,b.min.y,b.min.z,b.max.x,b.max.y,b.max.z,'traffic-light');}});}
 function officer(signal,i){let point;for(const [dx,dz]of [[5.5,-8],[-5.5,8],[8,-8]])if(clearPoint(signal.x+dx,signal.z+dz)&&!roadContains(signal.x+dx,signal.z+dz)){point={x:signal.x+dx,z:signal.z+dz};break;}if(!point)return;const r=new THREE.Group();r.position.set(point.x,26,point.z);root.add(r);cube(r,'#88b4d5',0,1,0,.46,.7,.3);cube(r,'#d4eb69',0,1.06,-.17,.45,.53,.08);for(const y of [.86,1.23])cube(r,'#eef6ed',0,y,-.22,.47,.06,.03);cube(r,'#e3b38b',0,1.61,0,.34,.34,.33);cube(r,'#f0f2ee',0,1.83,0,.43,.15,.42);cube(r,'#243649',0,1.77,-.17,.4,.06,.14);for(const x of [-.12,.12])cube(r,'#293a52',x,.38,0,.18,.76,.23);const arm=new THREE.Group();arm.position.set(.31,1.3,0);cube(arm,'#88b4d5',0,-.22,0,.16,.45,.18);cube(arm,'#f2efdf',0,-.49,0,.17,.18,.18);r.add(arm);cube(r,'#88b4d5',-.3,1,0,.16,.58,.18);styleNpc({root:r,torso:r.children[0],head:r.children[4],arms:[arm,r.children[10]],legs:[r.children[7],r.children[8]]},i,'officer');r.updateMatrixWorld(true);for(const c of r.children)if(c!==arm)c.traverse(o=>{o.matrixAutoUpdate=false;});officers.push({root:r,arm,signal,phase:i});}
 signals.filter((s,i)=>i!==2&&s.id!=='stele-66').forEach(officer);
 // Authentic Shanghai Sunwin SWB6129BEV "白金刚" flagship pure-electric bus (申沃9系全低地板 · 久事纯净白+海派蓝绿腰带 · 1 merged mesh + 2 LED headlamps + front/side amber LED matrix signs!)
 const busBodyMat=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.28,metalness:.26,envMapIntensity:.95});
 const busLampMat=new THREE.MeshBasicMaterial({color:'#fff9dc'});
 const busHeadsignCache=new Map();
 function busHeadsign(parent,text,x,y,z,w,h,angle=0){
  let entry=busHeadsignCache.get(text);
  if(!entry){
   const c=document.createElement('canvas');c.width=256;c.height=64;
   const ctx=c.getContext('2d');
   ctx.fillStyle='#0d1218';ctx.fillRect(0,0,256,64);
   ctx.fillStyle='#1a222b';ctx.fillRect(4,4,248,56);
   ctx.fillStyle='#0d1218';ctx.fillRect(8,8,240,48);
   ctx.fillStyle='#ffbe48';ctx.font='bold 29px sans-serif';ctx.textAlign='center';
   ctx.fillText(text,128,43);
   const texture=new THREE.CanvasTexture(c);texture.colorSpace=THREE.SRGBColorSpace;
   entry=new THREE.MeshBasicMaterial({map:texture,side:THREE.DoubleSide});
   busHeadsignCache.set(text,entry);
  }
  const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),entry);
  m.position.set(x,y,z);m.rotation.y=angle;m.userData.range=125;m.userData.panel=true;
  parent.add(m);return m;
 }
 function createSunwinBusGeometry(){
  const pos=[],col=[];
  const quad=(pts,hex)=>{const c=new THREE.Color(hex);for(const i of [0,1,2,0,2,3]){pos.push(...pts[i]);col.push(c.r,c.g,c.b);}};
  const bx=(x,y,z,w,h,d,hex)=>{
   const a=x-w/2,b=x+w/2,l=y-h/2,t=y+h/2,f=z-d/2,r=z+d/2;
   quad([[a,l,f],[a,t,f],[b,t,f],[b,l,f]],hex);quad([[a,l,r],[b,l,r],[b,t,r],[a,t,r]],hex);
   quad([[a,l,f],[a,l,r],[a,t,r],[a,t,f]],hex);quad([[b,l,f],[b,t,f],[b,t,r],[b,l,r]],hex);
   quad([[a,t,f],[a,t,r],[b,t,r],[b,t,f]],hex);quad([[a,l,f],[b,l,f],[b,l,r],[a,l,r]],hex);
  };
  const wheel=(cx,cy,cz,rad,w)=>{
   const segs=10,x0=cx-w/2,x1=cx+w/2;
   for(let s=0;s<segs;s++){
    const a0=s/segs*Math.PI*2,a1=(s+1)/segs*Math.PI*2;
    const y0=cy+Math.sin(a0)*rad,z0=cz+Math.cos(a0)*rad,y1=cy+Math.sin(a1)*rad,z1=cz+Math.cos(a1)*rad;
    quad([[x0,y0,z0],[x1,y0,z0],[x1,y1,z1],[x0,y1,z1]],'#1c2228');
    const rim=rad*.62,hub=rad*.26;
    const ry0=cy+Math.sin(a0)*rim,rz0=cz+Math.cos(a0)*rim,ry1=cy+Math.sin(a1)*rim,rz1=cz+Math.cos(a1)*rim;
    const hy0=cy+Math.sin(a0)*hub,hz0=cz+Math.cos(a0)*hub,hy1=cy+Math.sin(a1)*hub,hz1=cz+Math.cos(a1)*hub;
    const sx=cx<0?x0-.005:x1+.005;
    if(cx>0){
     quad([[sx,y0,z0],[sx,ry0,rz0],[sx,ry1,rz1],[sx,y1,z1]],'#232b32');
     quad([[sx,ry0,rz0],[sx,hy0,hz0],[sx,hy1,hz1],[sx,ry1,rz1]],s%2?'#c7d2da':'#aebbc4');
     quad([[sx,cy,cz],[sx,hy1,hz1],[sx,hy0,hz0],[sx,cy,cz]],'#36424c');
    }else{
     quad([[sx,y1,z1],[sx,ry1,rz1],[sx,ry0,rz0],[sx,y0,z0]],'#232b32');
     quad([[sx,ry1,rz1],[sx,hy1,hz1],[sx,hy0,hz0],[sx,ry0,rz0]],s%2?'#c7d2da':'#aebbc4');
     quad([[sx,cy,cz],[sx,hy0,hz0],[sx,hy1,hz1],[sx,cy,cz]],'#36424c');
    }
   }
  };
  const white='#f0f4f7',pearl='#dfe7ec',blue='#1677ba',teal='#28b5a6',black='#151c23',graphite='#26313a',glassLo='#284c60',glassHi='#3f6e86',chrome='#cfd8df',redLed='#df3038',greenPlate='#3dc26e';
  // 1. Low-floor graphite chassis skirt + 4 sculpted cylindrical tires & deep-dish alloy rims (wheel wells tucked cleanly inside white fender!)
  bx(0,.32,0,1.70,.16,4.76,graphite);
  for(const sx of [-1,1])for(const sz of [-1.48,1.48]){
   bx(sx*.72,.38,sz,.16,.52,.72,'#14191f'); // Recessed dark wheel well cleanly inside ±0.88 body
   wheel(sx*.80,.34,sz,.33,.19);
  }
  // 2. Main pure ceramic-white SWB6129BEV body with chamfered aerodynamic front nose & roof brow
  bx(0,1.18,.04,1.76,1.72,4.68,white);
  // Sloped raked aerodynamic front fascia (z=-2.30 -> -2.42, outward -Z winding!)
  quad([[-.88,.36,-2.42],[-.88,.94,-2.40],[.88,.94,-2.40],[.88,.36,-2.42]],white);
  quad([[-.88,.94,-2.40],[-.86,2.04,-2.30],[.86,2.04,-2.30],[.88,.94,-2.40]],black);
  quad([[-.79,1.02,-2.404],[-.77,1.78,-2.322],[.77,1.78,-2.322],[.79,1.02,-2.404]],glassLo); // Panoramic front windshield
  quad([[-.77,1.52,-2.354],[-.77,1.78,-2.322],[.77,1.78,-2.322],[.77,1.52,-2.354]],glassHi); // Sky reflection sheen
  quad([[-.86,2.04,-2.30],[-.88,2.10,-2.16],[.88,2.10,-2.16],[.86,2.04,-2.30]],white); // Smooth roof brow bevel
  for(const sx of [-1,1]){
   const fSide=[[sx*.88,.36,-2.42],[sx*.88,.36,-2.30],[sx*.88,.94,-2.30],[sx*.88,.94,-2.40]];
   quad(sx<0?fSide:fSide.toReversed(),white);
   const uSide=[[sx*.88,.94,-2.40],[sx*.88,.94,-2.30],[sx*.88,2.04,-2.30],[sx*.86,2.04,-2.30]];
   quad(sx<0?uSide:uSide.toReversed(),black);
  }
  // 3. Signature Shanghai Jiushi Hai-Pai Blue + Eco-Teal sweeping waist livery
  bx(0,.62,.02,1.785,.28,4.70,blue);
  bx(0,.80,.02,1.792,.09,4.70,teal);
  bx(0,.44,.02,1.782,.09,4.72,graphite);
  bx(0,.58,-2.425,1.74,.20,.02,blue);
  bx(0,.72,-2.420,1.74,.06,.02,teal);
  // 4. Continuous flush-bonded panoramic tinted glasshouse & piano-black belt surround
  bx(0,1.46,.14,1.782,.96,4.52,black);
  for(const sx of [-1,1]){
   for(let wz=-1.52;wz<=1.86;wz+=.84){
    bx(sx*.895,1.42,wz,.018,.78,.74,glassLo);
    bx(sx*.897,1.67,wz,.016,.24,.74,glassHi);
    bx(sx*.893,1.16,wz,.012,.10,.70,'#46423a'); // Subtle warm cabin interior hint
   }
  }
  // 5. Curbside (x=-0.895) wide double-leaf sliding passenger doors + amber step trim + side route frame
  for(const dz of [-1.72,.28]){
   bx(-.896,1.14,dz,.025,1.48,.76,black);
   bx(-.902,1.34,dz-.19,.018,1.02,.32,glassLo);
   bx(-.902,1.34,dz+.19,.018,1.02,.32,glassLo);
   bx(-.904,.46,dz,.016,.07,.70,'#f2b238'); // Low-floor accessible yellow step strip
  }
  // 6. Sunwin 9-series front fascia details: chrome trim bar, radar sensor panel, headlamp housings, Shanghai 沪A EV plate, twin rabbit-ear mirrors!
  bx(0,.88,-2.415,1.66,.05,.03,chrome);
  bx(0,.46,-2.430,.72,.16,.02,black); // Front ADAS radar & intake grille
  bx(0,.44,-2.442,.36,.11,.015,greenPlate); // Front 沪A EV green plate
  bx(0,.48,-2.444,.36,.03,.015,'#eef3f6');
  for(const sx of [-1,1]){
   bx(sx*.62,.68,-2.426,.34,.18,.03,black); // Matrix LED headlamp bezel
   bx(sx*.66,.46,-2.428,.16,.08,.02,'#d4dee4'); // Lower corner fog lamp
   // Extended aerodynamic bus wing mirrors ("兔耳"后视镜) strictly inside ±0.925 x -2.445
   bx(sx*.87,1.82,-2.35,.10,.05,.18,black);
   bx(sx*.90,1.64,-2.43,.06,.30,.08,white);
   bx(sx*.89,1.64,-2.40,.05,.24,.03,'#2a3e4d');
  }
  // 7. Contoured Rooftop EV Battery & HVAC Aerodynamic Fairing Pod
  bx(0,2.08,.06,1.76,.08,4.56,pearl);
  bx(0,2.20,.12,1.42,.18,3.36,white);
  bx(0,2.19,-1.64,1.34,.14,.30,pearl);
  bx(0,2.19,1.88,1.34,.14,.30,pearl);
  for(const lz of [-.75,.15,1.05])bx(0,2.295,lz,1.02,.025,.52,'#3c4b57'); // Roof HVAC louvers
  // 8. Sculpted Rear Fascia: piano-black upper mask, high LED brake bar, vertical matrix LED taillights, rear 沪A EV plate
  bx(0,1.46,2.39,1.68,1.02,.03,black);
  bx(0,1.48,2.405,1.44,.64,.02,glassLo);
  bx(0,1.94,2.408,.68,.06,.02,redLed); // High-mounted center brake light
  for(const sx of [-1,1]){
   bx(sx*.75,1.22,2.406,.14,.74,.03,black);
   bx(sx*.75,1.24,2.416,.08,.64,.02,redLed); // Vertical matrix crimson LED taillight
   bx(sx*.75,.86,2.416,.08,.10,.02,'#ffae32'); // Amber turn signal
  }
  bx(0,.52,2.405,.38,.12,.02,greenPlate); // Rear 沪A EV green plate
  bx(0,.56,2.407,.38,.03,.02,'#eef3f6');
  bx(0,.34,2.40,1.72,.14,.04,graphite); // Rear bumper diffuser
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));
  g.computeVertexNormals();g.computeBoundingBox();
  return g;
 }
 const sunwinBusGeo=createSunwinBusGeometry();
 const busLampGeo=new THREE.BoxGeometry(.26,.08,.04);
 function bus(route,i){
  const r=new THREE.Group();r.name='blue-white-city-bus';root.add(r);
  const body=new THREE.Mesh(sunwinBusGeo,busBodyMat);body.userData.range=285;body.userData.rgbColors=true;r.add(body);
  const frontSign=busHeadsign(r,route.id==='bund'?'游1 · 滨江环线':'游2 · 陆家嘴',0,1.90,-2.326,1.34,.22,Math.PI);
  frontSign.rotation.x=-.09;
  busHeadsign(r,route.id==='bund'?'游1 滨江':'游2 陆家嘴',-.905,1.82,-.92,.64,.16,-Math.PI/2);
  const lights=[-.62,.62].map(x=>{const m=new THREE.Mesh(busLampGeo,busLampMat);m.position.set(x,.68,-2.444);m.userData.range=285;r.add(m);return m;});
  r.updateMatrixWorld(true);for(const c of r.children)c.traverse(o=>{o.matrixAutoUpdate=false;});
  const t=80+i*route.samples.lengthMeters/2;
  return {root:r,lights,route:route.samples,t:t%route.samples.lengthMeters,dir:1,lane:2.2,speed:2.6,halfLength:2.45,halfWidth:.93,height:2.1,kind:'bus',stopD:80,stopCooldown:0,dwell:0,crossings:routeCrossings(route.samples,signals)};
 }
 for(const route of CAR_ROUTES.filter(r=>['bund','pudong'].includes(r.id)))for(let i=0;i<2;i++)buses.push(bus(route,i));
 // Follow the street block around instead of turning across both live traffic lanes.
 const rear=CAR_ROUTES.find(r=>r.id==='bund').samples;
 const outer=CAR_ROUTES.find(r=>r.id==='lujiazui').samples;
 // Add a real stop on the existing carriageway beside the Nanjing stele.
 // This remains the game's riverside loop, not a fictitious real-world route.
 const steleCorner=rear.reduce((best,s)=>{const p=routePose(rear,s.d,4.8),distance=Math.hypot(p.x+35,p.z-73);return !best||distance<best.distance?{d:s.d,distance}:best;},null);
 // Keep the complete bus and its queue away from the zebra crossing. Move
 // the scheduled stopping distance with the pole, not just the artwork.
 const stopD=(steleCorner.d-14+rear.lengthMeters)%rear.lengthMeters;
 const steleStop={d:stopD,p:routePose(rear,stopD,5.6)};
 const bundBuses=buses.filter(b=>b.route===rear);for(const [i,b]of bundBuses.entries()){b.stopDs=[80,steleStop.d];if(i===1){b.t=steleStop.d;b.stopD=steleStop.d;}}
 if(clearPoint(steleStop.p.x,steleStop.p.z)){const r=new THREE.Group();r.position.set(steleStop.p.x+.5,26,steleStop.p.z+.5);root.add(r);r.add(createBusStopSign({name:'南京路步行街',code:'游1',line:'滨江环线',stations:['南京路步行街','滨江候车点'],yaw:steleStop.p.yaw}));stops.push({root:r,route:rear,d:steleStop.d,yaw:steleStop.p.yaw,name:'南京路步行街'});}
 // Painted cycle lanes sit beside the motor lanes; markings add no physical barriers.
 const cyclePaintMat=new THREE.MeshLambertMaterial({color:'#426b62',polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),cycleEdgeMat=new THREE.MeshLambertMaterial({color:'#c4dcc3',polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-6});
 for(const route of [rear,outer]){
  const count=Math.ceil(route.lengthMeters/2),paint=new THREE.InstancedMesh(new THREE.PlaneGeometry(1.1,1),cyclePaintMat,count),edge=new THREE.InstancedMesh(new THREE.PlaneGeometry(.07,.8),cycleEdgeMat,count),stamp=new THREE.Object3D();
  paint.name='curb-cycle-lane';edge.name='cycle-lane-divider';
  for(let i=0;i<count;i++){const d=i*2,a=routePose(route,d,4),b=routePose(route,Math.min(d+2,route.lengthMeters-.001),4);stamp.position.set((a.x+b.x)/2+.5,26.065,(a.z+b.z)/2+.5);stamp.rotation.set(-Math.PI/2,0,Math.atan2(b.x-a.x,b.z-a.z));stamp.scale.set(1,Math.max(.1,Math.hypot(b.x-a.x,b.z-a.z)),1);stamp.updateMatrix();paint.setMatrixAt(i,stamp.matrix);const p=routePose(route,d,3.4);stamp.position.set(p.x+.5,26.075,p.z+.5);stamp.scale.set(1,1,1);stamp.updateMatrix();edge.setMatrixAt(i,stamp.matrix);}
  for(const mesh of [paint,edge]){mesh.userData.range=145;mesh.computeBoundingSphere();root.add(mesh);cycleMarkings.push(mesh);}
 }
 function rider(route,i){
  const seedIndex=i+(route===outer?5:0),delivery=i>0,color=delivery?(i%2?'#f6c74b':'#55acd4'):'#af7968',r=new THREE.Group();r.name=delivery?'delivery-scooter':'city-bicycle';root.add(r);const wheels=[];
  for(const z of [-.65,.65]){const wheel=new THREE.Mesh(delivery?scooterWheelGeo:bikeWheelGeo,mat('#263540'));wheel.rotation.y=Math.PI/2;wheel.position.set(0,.34,z);wheel.userData.range=200;r.add(wheel);wheels.push(wheel);cube(r,delivery?'#53616a':color,0,.52,z,.07,.45,.09);}
  if(delivery){
   r.userData.electric=true;
   // Step-through scooter: broad floorboard, battery body, fairing and rear delivery box.
   cube(r,'#303940',0,.53,-.17,.58,.16,1.08);cube(r,color,0,.76,.32,.48,.46,.55);cube(r,'#47535d',0,.93,.28,.5,.18,.66);
   const fairing=cube(r,color,0,.94,-.62,.55,.74,.25);fairing.rotation.x=-.17;cube(r,'#f0e8d2',0,1.16,-.79,.34,.15,.04,true);
   cube(r,'#536572',0,1.32,-.64,.07,.46,.07);cube(r,'#344350',0,1.48,-.62,.72,.08,.1);
   for(const side of [-1,1]){cube(r,'#53646b',side*.4,1.62,-.62,.045,.26,.045);cube(r,'#91b2bb',side*.4,1.76,-.62,.2,.12,.06);cube(r,'#344350',side*.21,.67,-.29,.2,.13,.46);}
   cube(r,color,0,1.17,.7,.7,.63,.65);cube(r,'#f4eee1',0,1.19,1.03,.5,.18,.026);board(r,'配送',0,1.2,1.049,.4,.14,Math.PI,true,85);
  }else{
   cube(r,color,0,.6,0,.12,.1,1.3);cube(r,color,0,.8,.22,.1,.6,.13);cube(r,'#273740',0,1.07,.15,.28,.08,.38);cube(r,'#546977',0,1.02,-.57,.06,.75,.07);cube(r,'#374957',0,1.37,-.6,.62,.07,.08);
  }
  const torso=cube(r,color,0,1.49,.1,.43,.52,.28),head=cube(r,'#e0b18a',0,1.92,.06,.31,.31,.3),hat=cube(r,delivery?color:'#3d3030',0,2.08,.06,delivery?.4:.32,delivery?.17:.09,.36),arms=[],legs=[];
  for(const x of [-.22,.22]){const arm=cube(r,color,x,1.47,-.23,.13,.47,.17);arm.rotation.x=-.8;arms.push(arm);if(delivery){const thigh=cube(r,'#415069',x*.68,1.04,-.04,.17,.5,.18);thigh.rotation.x=-.7;legs.push(thigh,cube(r,'#415069',x*.68,.84,-.28,.17,.32,.18));}else legs.push(cube(r,'#415069',x*.65,.87,.1,.16,.55,.18));}
  styleNpc({root:r,torso,head,hair:delivery?null:hat,arms,legs},seedIndex,delivery?'delivery':'visitor');
  const prePedaling=r.children.length;
  const phase=trafficSeed(seedIndex,9)*Math.PI*2,pedaling=delivery?null:createBicyclePedaling({legs,phase,makePart:(...args)=>cube(r,...args)});
  r.updateMatrixWorld(true);
  const keepAuto=new Set([...wheels,...legs]);for(let k=prePedaling;k<r.children.length;k++)r.children[k].traverse(o=>keepAuto.add(o));
  for(const c of r.children)if(!keepAuto.has(c))c.traverse(o=>{o.matrixAutoUpdate=false;});
  return {root:r,wheels,pedaling,route,t:route.lengthMeters*(i/5+trafficSeed(seedIndex,33)*.17),dir:1,lane:4,speed:(delivery?1.35:.95)+trafficSeed(seedIndex,12)*1.5,halfLength:1.06,halfWidth:.45,height:2.22,phase,kind:delivery?'delivery':'bicycle',crossings:routeCrossings(route,signals),deliveryD:route.lengthMeters*trafficSeed(seedIndex,47),deliveryDwell:0,deliveryCooldown:0};
 }
 for(const route of [rear,outer])for(let i=0;i<5;i++)riders.push(rider(route,i));
 for(const b of buses.filter((b,i)=>i%2===0)){const p=routePose(b.route,b.stopD,5.6),a=p.yaw,x=p.x+.5,z=p.z+.5;if(!clearPoint(x,z))continue;const r=new THREE.Group();r.position.set(x,26,z);root.add(r);const bund=b.route===rear,name=bund?'滨江候车点':'陆家嘴候车点';r.add(createBusStopSign({name,code:bund?'游1':'游2',line:bund?'滨江环线':'陆家嘴环线',stations:bund?['滨江候车点','南京路步行街']:['陆家嘴候车点'],yaw:a}));stops.push({root:r,route:b.route,d:b.stopD,yaw:a,name});}
 const excluded=new Set([...buses.map(b=>b.root),...riders.map(r=>r.root),...officers.map(o=>o.root),...signals.flatMap(s=>s.heads.flatMap(h=>[...h.lamps,h.counter.mesh]))]);
 const staticTraffic=staticMeshes(root,excluded).filter(m=>!m.userData.panel&&!m.material?.map);
 const solidPalette=new Set(staticTraffic.map(m=>m.material).filter(m=>m&&!m.transparent&&m.opacity===1&&!m.map&&!m.vertexColors&&(m.isMeshBasicMaterial||(m.isMeshLambertMaterial&&m.emissive.r===0&&m.emissive.g===0&&m.emissive.b===0))));
 const trafficBatches=batchMeshes(root,staticTraffic,'traffic-static-furniture',solidPalette,false,64);
 root.updateMatrixWorld(true);
 root.matrixAutoUpdate=false;
 for(const r of signalRoots)r.traverse(o=>{o.matrixAutoUpdate=false;});
 for(const s of stops)s.root.traverse(o=>{o.matrixAutoUpdate=false;});
 for(const m of cycleMarkings)m.matrixAutoUpdate=false;
 for(const b of trafficBatches){b.matrixAutoUpdate=false;b.userData.range=145;}
 for(const c of cars)c.crossings=routeCrossings(c.route,signals);
 const contactPool=createTrafficContactGrid();
 const agents=[...cars,...buses,...riders];agents.forEach((a,i)=>{
  a.trafficId=i;
  const r=a.root;r.userData.sealedHiddenInstances=true;
  r.userData.sealedActorRadius=a.kind==='bus'?7.5:(a.kind==='delivery'||a.kind==='bicycle')?2.6:4.8;
  if(r.updateMatrixWorld===THREE.Object3D.prototype.updateMatrixWorld){
   const u=r.updateMatrixWorld;let sk=false,lx=NaN,ly=NaN,lz=NaN,lry=NaN,lrx=NaN;
   r._syncDeferredChildren=function(){if(this._deferChildren){this._deferChildren=false;const c=this.children;for(let i=0;i<c.length;i++)c[i].updateMatrixWorld(true);}};
   r.updateMatrixWorld=function(f){
    if(!this.visible||this.userData.skipMatrixFrame){sk=true;return;}
    const pos=this.position,rot=this.rotation;
    if(!f&&!sk&&a._wheelActive===false){
     if(pos.x===lx&&pos.y===ly&&pos.z===lz&&rot.y===lry&&rot.x===lrx)return;
     lx=pos.x;ly=pos.y;lz=pos.z;lry=rot.y;lrx=rot.x;
     this.updateMatrix();
     if(this.parent===null)this.matrixWorld.copy(this.matrix);
     else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);
     this.matrixWorldNeedsUpdate=false;this._deferChildren=true;return;
    }
    lx=pos.x;ly=pos.y;lz=pos.z;lry=rot.y;lrx=rot.x;this._deferChildren=false;
    u.call(this,f||sk);sk=false;
   };
  }
 });
 for(const o of officers){o.root.userData.sealedHiddenInstances=true;o.root.userData.sealedActorRadius=2.4;}
 let clock=0,first=0,junctionClock=-1,junctions=createJunctionControl(undefined,{getPose:junctionPose});
 // The active list can shrink on player takeover. Only the active prefix is used.
 const travelled=new Float64Array(agents.length);
 const poseScratchA={x:0,y:0,z:0,yaw:0},poseScratchB={x:0,y:0,z:0,yaw:0},poseScratchC={x:0,y:0,z:0,yaw:0};
 function pose(c,t,out=null){const at=routePose(c.route,t,c.lane,out);at.x+=.5;at.z+=.5;if(c.kind==='bridge')at.y=nanpuFloor(world,at.x,at.z)??at.y;at.yaw+=c.dir<0?Math.PI:0;return at;}
 function junctionPose(c,d){
  if(!c.detour)return pose(c,c.t+c.dir*d,poseScratchC);
  let p={...c.root.position,yaw:c.root.rotation.y};if(d<=0)return p;
  for(const q of c.detour.path){const length=Math.hypot(q.x-p.x,q.z-p.z),yaw=length>.001?Math.atan2(q.x-p.x,q.z-p.z)+Math.PI:p.yaw;if(d<=length)return {x:p.x+(q.x-p.x)*d/length,y:p.y,z:p.z+(q.z-p.z)*d/length,yaw};d-=length;p={...q,yaw};}return p;
 }
 function worldClear(c,p){const cos=Math.cos(p.yaw),sin=Math.sin(p.yaw),hw=c.halfWidth,hl=c.halfLength;for(let ix=-1;ix<=1;ix++){const dx=ix*hw;for(let iz=-1;iz<=1;iz++){const dz=iz*hl,x=p.x+dx*cos+dz*sin,z=p.z-dx*sin+dz*cos,h=nanpuFloor(world,x,z),y=h!==null&&Math.abs(h-p.y)<1.5?Math.ceil(h):p.y;if(world.get(Math.floor(x),Math.floor(y),Math.floor(z))||world.get(Math.floor(x),Math.floor(y)+1,Math.floor(z)))return false;}}return true;}
 let contactGrid=null;
 function contact(c,p,obstacles,includePlayer=false){
  if(contactGrid)return contactGrid.test(c,p,includePlayer);
  return agents.some(o=>vehicleContact(c,p.x,p.y,p.z,p.yaw,o))||obstacles.some(o=>vehicleContact(c,p.x,p.y,p.z,p.yaw,o));
 }
 function setPose(c,p){c.root.position.set(p.x,p.y,p.z);c.root.rotation.order='YXZ';c.root.rotation.y=p.yaw;c.x=p.x-.5;c.z=p.z-.5;contactGrid?.update(c);}
 // Complete-body checks verify lane 4 around both loops. Cars and buses use +/-2.2.
 // Do not silently move bicycles back to the centre of the carriageway.
 const spawnObstacles=[...getObstacles(),...officers.map(o=>({root:o.root,person:true}))];
 const placed=[];for(const [i,c]of agents.entries()){c.halfWidth??=.72;c.halfLength??=1.32;c.height??=1.3;c.phase??=trafficSeed(i,19)*Math.PI*2;c.currentSpeed=c.speed;c.waitTime=0;let at=pose(c,c.t);for(let attempt=0;attempt<Math.ceil(c.route.lengthMeters/3);attempt++){if(worldClear(c,at)&&junctions.spawnClear(at,c)&&![...placed,...spawnObstacles].some(o=>vehicleContact(c,at.x,at.y,at.z,at.yaw,o)))break;c.t=(c.t+3.3)%c.route.lengthMeters;at=pose(c,c.t);}setPose(c,at);placed.push(c);}
 function shiftLane(c,target,step,obstacles){const before=c.lane;c.lane+=THREE.MathUtils.clamp(target-before,-step*.85,step*.85);const at=pose(c,c.t);if(!worldClear(c,at)||contact(c,at,obstacles)){c.lane=before;return false;}setPose(c,at);return true;}
 for(const c of agents){c.baseLane=c.lane;if(c.kind==='delivery'){for(let i=0;i<100&&!junctions.spawnClear(pose(c,c.deliveryD));i++)c.deliveryD=(c.deliveryD+4)%c.route.lengthMeters;}}
 function detourClear(c,p,obstacles){return junctions.permits(c,p)&&(c.route===outer?p.x>120:p.x<100&&Math.abs(p.z-66)>5)&&!!world.get(Math.floor(p.x),25,Math.floor(p.z))&&worldClear(c,p)&&!contact(c,p,obstacles);}
 const detourJobs=new Map();let detourObstacles=[];
 function requestDetour(c){if(!detourJobs.has(c))detourJobs.set(c,{start:{x:c.root.position.x,y:c.root.position.y,z:c.root.position.z},index:0,search:null});}
 function processDetours(){
  if(!detourJobs.size)return;detourObstacles=getObstacles();const start=performance.now();
  do{
   const [c,job]=detourJobs.entries().next().value;detourJobs.delete(c);
   if(c.waitTime<3||Math.hypot(c.root.position.x-job.start.x,c.root.position.z-job.start.z)>.75)continue;
   if(!job.search){
    if(job.index===4)continue;const distance=[12,18,24,32][job.index++];job.targetT=(c.t+c.dir*distance+c.route.lengthMeters)%c.route.lengthMeters;const goal=routePose(c.route,job.targetT,c.baseLane);goal.x+=.5;goal.z+=.5;
    if(detourClear(c,goal,detourObstacles))job.search=createTrafficDetour(job.start,goal,p=>detourClear(c,p,detourObstacles));
   }
   if(job.search?.step(1)){if(job.search.path){c.detour={path:job.search.path,targetT:job.targetT};continue;}job.search=null;}
   detourJobs.set(c,job);
  }while(detourJobs.size&&performance.now()-start<2);
 }
 function followDetour(c,step,obstacles){c.following=null;let travel=0,remaining=Math.min(c.speed,1.8)*step;while(remaining>1e-8&&c.detour.path.length){const target=c.detour.path[0],p=c.root.position,d=Math.hypot(target.x-p.x,target.z-p.z),length=Math.min(d,remaining,.12),yaw=d>.001?Math.atan2(target.x-p.x,target.z-p.z)+Math.PI:c.root.rotation.y;if(d<.001){c.detour.path.shift();continue;}const at={x:p.x+(target.x-p.x)/d*length,y:p.y,z:p.z+(target.z-p.z)/d*length,yaw};if(!detourClear(c,at,obstacles)){c.following=agents.find(o=>vehicleContact(c,at.x,at.y,at.z,at.yaw,o))??null;break;}setPose(c,at);travel+=length;remaining-=length;if(d<=length+.001)c.detour.path.shift();}
  c.travelSpeed=travel/step;c.waitReason=travel?'':'obstacle';c.waitTime=travel?0:c.waitTime+step;for(const wheel of c.wheels??[])wheel.rotation.z-=travel/.32;
  if(!c.detour.path.length){c.t=c.detour.targetT;c.lane=c.baseLane;delete c.detour;delete c.avoidLane;c.progressSinceWait=0;}else if(c.waitTime>3){c.detour.recheck=(c.detour.recheck??0)-step;if(c.detour.recheck<=0){c.detour.recheck=4;requestDetour(c);}}
 }
 function reverseYield(c,step,obstacles){const state=c.yielding;state.age+=step;c.currentSpeed=0;c.travelSpeed=0;c.following=null;c.waitReason='yield';
  // Keep the wheels straight while backing out. Rewinding a tightly curved
  // route rotates the front into the other vehicle and prevents any retreat.
  let p,distance=0;const at=c.root.position;
  if(state.returning){const dx=state.anchor.x-at.x,dz=state.anchor.z-at.z,length=Math.hypot(dx,dz);if(length<.01){setPose(c,state.anchor);delete c.yielding;c.waitTime=0;c.progressSinceWait=0;c.waitReason='';return;}distance=Math.min(length,step*1.5);p={x:at.x+dx/length*distance,y:at.y,z:at.z+dz/length*distance,yaw:state.anchor.yaw};}
  else if(state.remaining>0){distance=Math.min(state.remaining,step*1.1);p={x:at.x+Math.sin(state.anchor.yaw)*distance,y:at.y,z:at.z+Math.cos(state.anchor.yaw)*distance,yaw:state.anchor.yaw};}
  if(p){const floor=nanpuFloor(world,p.x,p.z);if(floor!==null&&Math.abs(floor-p.y)<1.5)p.y=floor;if(worldClear(c,p)&&!contact(c,p,obstacles)){setPose(c,p);if(!state.returning)state.remaining-=distance;c.travelSpeed=distance/step*(state.returning?1:-1);for(const wheel of c.wheels??[])wheel.rotation.z-=c.travelSpeed*step/.32;}}
  const other=state.other,clear=Math.hypot(other.root.position.x-state.start.x,other.root.position.z-state.start.z)>6;
  if(clear||state.age>12)state.returning=true;c.waitTime+=step;
 }
 const trafficOccupied=new Set();let lastTrafficLights=null;
 function advance(step,playerPos,obstacles,hasPlayerContact,lightTrafficMode=false){clock+=step;if(clock>=junctionClock){junctions.update(agents);junctionClock=clock+.2;}
  const playerRiding=!(lightTrafficMode&&!hasPlayerContact)&&playerPos&&agents.some(a=>Math.hypot(playerPos.x-a.root.position.x,playerPos.z-a.root.position.z)<=(a.halfLength??1.5)+.6);
   trafficOccupied.clear();const occupied=trafficOccupied;
   if(!(lightTrafficMode&&!hasPlayerContact))for(const id of ['bund-66','stele-66'])if(!playerRiding&&pedestrianCrossingOccupied(playerPos,id)||obstacles.some(o=>o.person&&o.root.visible!==false&&pedestrianCrossingOccupied(o.root.position,id)))occupied.add(id);
   const crosswalkOccupied=signal=>occupied.has(signal.id);
  const includePlayer=hasPlayerContact&&!playerRiding;
  for(let i=0;i<agents.length;i++){const c=agents[(i+first)%agents.length];
   if(playerPos&&interest&&!c.yielding&&!c.detour){
    const rp0=c.root.position,dx0=rp0.x-playerPos.x,dz0=rp0.z-playerPos.z,d20=dx0*dx0+dz0*dz0;
    if((lightTrafficMode&&(interest.highAltitude?.()||d20>900))||d20>5625||(!interest.seesPoint(rp0,4,110)&&d20>1600)){
     let targetSpd=c.speed;
     for(const crossing of c.crossings??[]){
      if(signalPhase(clock,crossing.signal.offset)[crossing.axis]!=='green'){
       const ahead=forwardDistance(c.t,crossing.d,c.route.lengthMeters,c.dir),stop=6+(c.halfLength??1.25);
       if(ahead>=stop-.05&&ahead<stop+10)targetSpd=Math.min(targetSpd,Math.max(0,(ahead-stop)*1.15));
      }
     }
     let maxStepDist=Infinity;
     for(let j=0;j<agents.length;j++){
      const o=agents[j];if(o===c||o.route!==c.route||o.dir!==c.dir||Math.abs(o.lane-c.lane)>.5)continue;
      const gap=forwardDistance(c.t,o.t,c.route.lengthMeters,c.dir);
      if(gap<c.route.lengthMeters/2){
       const hardGap=(c.halfLength??1.25)+(o.halfLength??1.25)+1.4;
       const softGap=hardGap+Math.max(1.8,c.speed*1.3);
       maxStepDist=Math.min(maxStepDist,Math.max(0,gap-hardGap));
       if(gap<softGap+6){
        const leadSpd=o.currentSpeed??o.speed;
        targetSpd=Math.min(targetSpd,gap<=softGap?Math.min(leadSpd,Math.max(0,(gap-hardGap)*1.2)):leadSpd+(targetSpd-leadSpd)*((gap-softGap)/6));
       }
      }
     }
     if(c.kind==='bus'){c.stopCooldown=Math.max(0,c.stopCooldown-step);if(c.dwell>0){c.dwell=Math.max(0,c.dwell-step);targetSpd=0;maxStepDist=0;}}
     if(c.kind==='delivery'){c.deliveryCooldown=Math.max(0,c.deliveryCooldown-step);if(c.deliveryDwell>0){c.deliveryDwell=Math.max(0,c.deliveryDwell-step);targetSpd=0;maxStepDist=0;}}
     const nextSpd=targetSpd===0&&maxStepDist===0?0:THREE.MathUtils.damp(c.currentSpeed??targetSpd,targetSpd,4.5,step);
     let fastTravel=Math.min(nextSpd*step,maxStepDist);
     if(fastTravel>1e-5){
      const nt=(c.t+c.dir*fastTravel+c.route.lengthMeters)%c.route.lengthMeters,nat=pose(c,nt,poseScratchA);
      if(junctions.permits(c,nat)){c.t=nt;setPose(c,nat);}else fastTravel=0;
     }else fastTravel=0;
     c.currentSpeed=fastTravel/step;c.travelSpeed=c.currentSpeed;
     if(c._wheelActive!==false){c._wheelActive=false;for(const wheel of c.wheels??[])wheel.matrixAutoUpdate=false;}
     continue;
    }
   }
   if(c.yielding){reverseYield(c,step,obstacles);continue;}
   const isRider=c.kind==='delivery'||c.kind==='bicycle';
   // If two different turns have already met, one driver backs up physically
   // and hands over its junction ticket. Collision guards still apply while
   // reversing; queues and red lights alone never trigger this recovery.
   if(!isRider&&(c.waitReason==='obstacle'||c.waitReason==='traffic'||c.waitReason==='junction')&&c.waitTime>8){const p=pose(c,c.t+c.dir*.15,poseScratchA),other=agents.find(o=>vehicleContact(c,p.x,p.y,p.z,p.yaw,o)&&o.waitTime>2);if(other&&(other.kind==='delivery'||other.kind==='bicycle'||c.trafficId>other.trafficId)){c.yielding={other,remaining:3,age:0,start:other.root.position.clone(),anchor:pose(c,c.t)};c.yieldCount=(c.yieldCount??0)+1;junctions.yieldTo(c,other);reverseYield(c,step,obstacles);continue;}}
   if(c.detour){followDetour(c,step,obstacles);continue;}
   c.detourCooldown=Math.max(0,(c.detourCooldown??0)-step);
   if(isRider&&c.waitTime>6&&!c.detourCooldown&&(c.waitReason==='obstacle'||c.waitReason==='traffic')){
    const red=(c.crossings??[]).some(cross=>signalPhase(clock,cross.signal.offset)[cross.axis]!=='green'&&Math.abs(forwardDistance(c.t,cross.d,c.route.lengthMeters,c.dir)-6-c.halfLength)<1);
    if(!red){c.detourCooldown=8;requestDetour(c);if(c.detour){followDetour(c,step,obstacles);continue;}}
   }
   if(isRider){
    const stopAhead=c.kind==='delivery'&&!c.deliveryCooldown&&forwardDistance(c.t,c.deliveryD,c.route.lengthMeters,c.dir)<4;
    if(stopAhead||c.deliveryDwell>0)shiftLane(c,c.baseLane+.7,step,obstacles);
    else if(c.avoidLane!==undefined&&forwardDistance(c.avoidStart,c.t,c.route.lengthMeters,c.dir)<8){const shifted=shiftLane(c,c.avoidLane,step,obstacles);if(shifted&&!(c.waitTime>3&&Math.abs(c.lane-c.avoidLane)<.02))c.avoidBlocked=0;else{c.avoidBlocked=(c.avoidBlocked??0)+step;if(c.avoidBlocked>2){c.avoidLane=c.baseLane-(c.avoidLane-c.baseLane);c.avoidBlocked=0;}}}
    else if(c.waitTime>3&&(c.waitReason==='obstacle'||c.waitReason==='traffic')&&!(c.crossings??[]).some(cross=>signalPhase(clock,cross.signal.offset)[cross.axis]!=='green'&&forwardDistance(c.t,cross.d,c.route.lengthMeters,c.dir)>=6+c.halfLength-.1&&forwardDistance(c.t,cross.d,c.route.lengthMeters,c.dir)<7+c.halfLength)){
     for(const delta of [1.3,-1.3]){const old=c.lane;c.lane=c.baseLane+delta;const ahead=pose(c,c.t+c.dir*3,poseScratchA);c.lane=old;if(worldClear(c,ahead)&&!contact(c,ahead,obstacles)){c.avoidLane=c.baseLane+delta;c.avoidStart=c.t;shiftLane(c,c.avoidLane,step,obstacles);break;}}
    }else if(c.waitTime<.1&&Math.abs(c.lane-c.baseLane)>.02)shiftLane(c,c.baseLane,step,obstacles);
   }
   const ahead=pose(c,c.t+c.dir*3,poseScratchA),bend=Math.abs(Math.atan2(Math.sin(ahead.yaw-c.root.rotation.y),Math.cos(ahead.yaw-c.root.rotation.y))),target=c.speed*(.91+.09*Math.sin(clock*.19+c.phase))*(bend>.35?.65:1);c.currentSpeed=THREE.MathUtils.damp(c.currentSpeed,target,2,step);c.following=null;let travel=trafficTravel(c,step,clock,agents,pose,o=>{c.following=o;},crosswalkOccupied);if(travel<1e-6){travel=0;c.waitReason='traffic';}
   if(c.kind==='bus'){c.stopCooldown=Math.max(0,c.stopCooldown-step);if(c.dwell>0){c.dwell=Math.max(0,c.dwell-step);travel=0;}else if(!c.stopCooldown){if(c.stopDs)c.stopD=c.stopDs.reduce((a,b)=>forwardDistance(c.t,b,c.route.lengthMeters,c.dir)<forwardDistance(c.t,a,c.route.lengthMeters,c.dir)?b:a);const gap=forwardDistance(c.t,c.stopD,c.route.lengthMeters,c.dir);if(gap<=travel+.03){travel=gap;c.dwell=6+(c.phase%1)*1.5;c.stopCooldown=14;}}}
   if(c.kind==='delivery'){
    c.deliveryCooldown=Math.max(0,c.deliveryCooldown-step);
    if(c.deliveryDwell>0){c.deliveryDwell=Math.max(0,c.deliveryDwell-step);travel=0;c.waitReason='delivery';}
    else if(!c.deliveryCooldown){const gap=forwardDistance(c.t,c.deliveryD,c.route.lengthMeters,c.dir);if(gap<=travel+.03){if(c.lane-c.baseLane>.5){travel=gap;c.deliveryDwell=3.5+(c.phase%1)*5;c.waitReason='delivery';}c.deliveryCooldown=c.route.lengthMeters/c.speed*.65;}}
   }
   let t=(c.t+c.dir*travel+c.route.lengthMeters)%c.route.lengthMeters,at=pose(c,t,poseScratchB);
   // A lane offset travels a longer arc than the centreline on tight bends.
   // Limit the rider's actual displacement instead of jumping around that arc.
   if(isRider&&travel>0){const p=c.root.position,budget=c.currentSpeed*step*1.15;if(Math.hypot(at.x-p.x,at.z-p.z)>budget){let low=0,high=travel;for(let k=0;k<10;k++){const mid=(low+high)/2,q=pose(c,c.t+c.dir*mid,poseScratchA);if(Math.hypot(q.x-p.x,q.z-p.z)<=budget)low=mid;else high=mid;}travel=low;t=(c.t+c.dir*travel+c.route.lengthMeters)%c.route.lengthMeters;at=pose(c,t,poseScratchB);}}
   const permitted=junctions.permits(c,at);if(travel>0&&(!permitted||!worldClear(c,at)||contact(c,at,obstacles,includePlayer))){travel=0;c.waitReason=permitted?'obstacle':'junction';c.currentSpeed=THREE.MathUtils.damp(c.currentSpeed,0,12,step);}else{c.t=t;setPose(c,at);}c.waitTime+=step;c.progressSinceWait=(c.progressSinceWait??0)+travel;if(c.progressSinceWait>.5){c.waitTime=0;c.progressSinceWait=0;c.waitReason='';}c.travelSpeed=travel/step;
   if(c.wheels||c.pedaling){
    const rp=c.root.position;
    const farWheel=playerPos&&(rp.x-playerPos.x)**2+(rp.z-playerPos.z)**2>8100;
    if(farWheel||interest&&!interest.animatesLimb(rp.x,rp.y,rp.z,64)){
     if(c._wheelActive!==false){
      c._wheelActive=false;
      for(const wheel of c.wheels??[])wheel.matrixAutoUpdate=false;
     }
    }else{
     if(c._wheelActive===false){
      c._wheelActive=true;
      for(const wheel of c.wheels??[])wheel.matrixAutoUpdate=true;
     }
     c.pedaling?.advance(travel);
     for(const wheel of c.wheels??[])wheel.rotation.z-=travel/.32;
    }
   }
  }first=(first+1)%agents.length;
 }
 let trafficAccum=0,trafficSkip=false,lastSkipTrafficMatrix=false;
 const activeObstacles=[];
 function tick(dt,{night=false,rain=0}={}){
  if(dt>0){
   const playerPos=getPos?.();
   const farFromRoads=Boolean(interest&&!interest.highAltitude?.()&&playerPos&&((playerPos.x<-95&&playerPos.y<31)||playerPos.y<14));
   const lightTrafficMode=Boolean(interest&&(interest.highAltitude?.()||(playerPos&&playerPos.y<14)||(playerPos&&playerPos.y<32&&((playerPos.x<-22&&playerPos.z>=50&&playerPos.z<=82)||(playerPos.x>=-125&&playerPos.x<=32&&playerPos.z>=212&&playerPos.z<=345)))));
   let effDt=dt,runStep=true;
   if(farFromRoads){
    trafficAccum+=dt;trafficSkip=!trafficSkip;
    if(trafficSkip)runStep=false;
    else{effDt=trafficAccum;trafficAccum=0;}
   }else if(trafficAccum>0){
    effDt=dt+trafficAccum;trafficAccum=0;trafficSkip=false;
   }
   const skipM=!runStep;
   if(skipM!==lastSkipTrafficMatrix){lastSkipTrafficMatrix=skipM;for(let i=0;i<agents.length;i++)agents[i].root.userData.skipMatrixFrame=skipM;}
   if(!runStep)return;
   let hasComplex=false;
   if(lightTrafficMode){for(let i=0;i<agents.length;i++)if(agents[i].yielding||agents[i].detour){hasComplex=true;break;}}
   let obstacles=activeObstacles,hasPlayerContact=false;
   if(!lightTrafficMode||hasComplex){
    processDetours();
    // The other simulation systems run between ticks. Moving traffic agents
    // update their own grid entries through setPose during every substep.
    const rawObstacles=getObstacles();
    activeObstacles.length=0;
    for(let i=0;i<rawObstacles.length;i++){
     const o=rawObstacles[i],r=o.root;
     if(!r||r.visible===false)continue;
     if(o.person&&r.position.x<-42)continue;
     activeObstacles.push(o);
    }
    hasPlayerContact=!!playerPos&&playerPos.y>=25&&playerPos.y<=28&&playerPos.x>=-42;
    const player=hasPlayerContact?{root:{position:playerPos},person:true,height:1.85}:null;
    contactPool.reset(agents,obstacles,player);contactGrid=contactPool;
   }else{
    activeObstacles.length=0;
    contactGrid=null;
   }
   let remaining=effDt;
   travelled.fill(0,0,agents.length);
   const maxSub=lightTrafficMode?1/12:(farFromRoads?1/15:1/20);
   try{
    while(remaining>1e-8){
     const step=Math.min(remaining,maxSub);
     remaining-=step;
     advance(step,playerPos,obstacles,hasPlayerContact,lightTrafficMode);
     for(let i=0;i<agents.length;i++)travelled[i]+=agents[i].travelSpeed*step;
    }
   }finally{contactGrid=null;}
   for(let i=0;i<agents.length;i++)agents[i].travelSpeed=travelled[i]/effDt;
  }
 const sigPos=getPos?.();
 for(const s of signals){const phase=signalPhase(clock,s.offset),nearSig=!sigPos||(s.x-sigPos.x)**2+(s.z-sigPos.z)**2<=11025;for(const head of s.heads){const status=phase[head.axis];if(head.lastStatus!==status){head.lastStatus=status;const idx=SIGNAL_INDEX[status];for(let i=0;i<head.lamps.length;i++)head.lamps[i].material.color.set(i===idx?SIGNAL_COLORS[i]:'#263638');}if(!nearSig)continue;const value=String(phase.remaining);if(head.counter.value!==value){const {ctx,texture}=head.counter;ctx.fillStyle='#112332';ctx.fillRect(0,0,256,64);ctx.fillStyle=status==='red'?'#ff6b61':'#a7edc5';ctx.fillText(value,128,43);texture.needsUpdate=true;head.counter.value=value;}}}
  const lightsOn=night||rain>.2;if(lightsOn!==lastTrafficLights){lastTrafficLights=lightsOn;for(const c of agents)for(const light of c.lights??[])light.visible=lightsOn;}
  for(const o of officers){o.arm.rotation.x=signalPhase(clock,o.signal.offset).ns==='green'?-Math.PI/2:-.15;o.root.rotation.y=Math.PI/2;}
 }
 for(const b of buses)if(forwardDistance(b.t,b.stopD,b.route.lengthMeters,b.dir)<.03){b.dwell=6+(b.phase%1)*1.5;b.stopCooldown=14;}
 const trafficColliders=[...buses,...riders];
 tick(0,{});
 return {tick,buses,riders,signals,officers,stops,agents,junctions,get time(){return clock;},collides:(x,y,z)=>{for(let i=0;i<trafficColliders.length;i++){const c=trafficColliders[i];if(y>=c.root.position.y+c.height||y+1.75<=c.root.position.y)continue;const dx=x-c.root.position.x,dz=z-c.root.position.z,a=c.root.rotation.y;if(Math.abs(dx*Math.cos(a)-dz*Math.sin(a))<c.halfWidth+.29&&Math.abs(dx*Math.sin(a)+dz*Math.cos(a))<c.halfLength+.29)return true;}return false;}};
}
