import {createMetroSounds} from './metro-sounds.js';
import {updateHudHidden,updateHudText} from './hud-text.js';
import {createMetroVisuals} from './metro-visuals.js';
import {createMetroAlighting} from './metro-alighting.js';
import {makeMetroSeats,METRO_SEATS as BASE_SEATS,cabinBlocked as baseCabinBlocked,nearbyCabinSeat} from './metro-cabin.js';
import {createMetroEntrance} from './metro-entrance.js';
import {metroPlatformDirection as basePlatformDirection,metroBackOptions} from './metro-directions.js';
import {metroFixtures,fixtureCollision,passengerSpot} from './metro-fixtures.js';
import {metroSignCanvasSize} from './metro-sign-paint.js';
import {createMetroSignArt} from './metro-sign-art.js';
import {PUBLIC_METRO_POSTER_URL,FRIENDS_METRO_POSTER_URL,METRO_POSTER_ASPECT} from './metro-poster-art.js';
import {styleNpc} from './npc-appearance.js';
import {announcementLines,speakVoiceLines} from './voice-settings.js';
import {terrazzoTexture,decorateMetroStation} from './metro-decor.js';
import * as THREE from './three.module.js';
import {batchMeshes,staticMeshes} from './mesh-batch.js';
import {METRO_STATIONS as BASE_STATIONS,METRO_RAMPS as BASE_RAMPS,metroStationAt as baseStationAt,metroInterior as networkInterior,metro2Interior as baseInterior,metro2RampFloor as baseRampFloor,metro2RampAt as baseRampAt} from './metro-layout.js';
import {trainState,trainPose as baseTrainPose,arrivalSeconds,trainCrowd,METRO_CYCLE,METRO_DWELL} from './metro-service.js';
import {metroExitSign,METRO_SECURITY_GUIDANCE} from './metro-sign-layout.js';
import {METRO_HALL,metroFarePartitions,metroPaidHall} from './metro-layout.js';
import {METRO_CARS as BASE_CARS,createSlidingDoor,createMetroTrain} from './metro-train.js';
import {projectMetroFrame} from './metro-west-layout.js';

export function createMetro({scene,getPos,place,setView,notify,getAudio,getSound=()=>true,getYaw=()=>0,turnView=()=>{},canCarry=()=>true,canBoard=canCarry,canCullInteriors=()=>true,onEvent=()=>{},config=null}){
 const METRO_STATIONS=config?.stations??BASE_STATIONS,METRO_RAMPS=config?.ramps??BASE_RAMPS,metroStationAt=config?.stationAt??baseStationAt,metroInterior=config?.interior??baseInterior,metroRampFloor=config?.rampFloor??baseRampFloor,metroRampAt=config?.rampAt??baseRampAt,metroPlatformDirection=config?.direction??basePlatformDirection,trainPose=config?.trainPose??baseTrainPose;
 const lineNumber=config?.lineNumber??2,signOptions=config?.signOptions??{},trainOptions=config?.trainOptions??{},METRO_CARS=trainOptions.cars??BASE_CARS,METRO_SEATS=config?makeMetroSeats(METRO_CARS):BASE_SEATS,METRO_DOOR_CENTERS=METRO_CARS.flatMap(x=>[x-2,x+2]),nearestMetroDoor=x=>METRO_DOOR_CENTERS.reduce((a,b)=>Math.abs(b-x)<Math.abs(a-x)?b:a),halfTrain=METRO_CARS.at(-1)+3,cabinBlocked=(x,z,p)=>baseCabinBlocked(x,z,p,METRO_CARS);
 const service=config?.service,nextState=service?.state??trainState,nextArrival=service?.arrival??arrivalSeconds;
 const worldPos=config?.worldPos??getPos,cycle=service?.cycle??METRO_CYCLE,halfCycle=cycle/2;
 const isTerminal=st=>st.terminal??st.station!==st.origin;
 const frameYaw=f=>Math.atan2(-f.dz,f.dx);
 function skipHiddenMatrices(obj){
  if(!obj||obj.userData.skipHiddenMatrices)return obj;
  obj.userData.skipHiddenMatrices=true;
  obj.userData.sealedHiddenInstances=true;
  const update=obj.updateMatrixWorld;let skipped=false;
  obj.updateMatrixWorld=function(force){if(!this.visible){skipped=true;return;}update.call(this,force||skipped);skipped=false;};
  return obj;
 }
 function staticMeshesFrom(nodes,excluded){
  const result=[];
  function visit(o){if(excluded.has(o))return;if(o.isMesh&&!o.isInstancedMesh)result.push(o);for(const c of o.children)visit(c);}
  for(const n of nodes)visit(n);
  return result;
 }

 const root=new THREE.Group();root.name='shanghai-line-'+lineNumber;scene.add(root);
 const signArt=createMetroSignArt();
 // Street entrances are static in the line's coordinate frame. Keep a
 // conservative row index so surface collisions rarely test even one entrance.
 const entranceRows=new Map(),entranceRow=z=>Math.floor(z/8);
 const surfaceOpenings=METRO_RAMPS.filter(r=>r.kind==='entrance').map(r=>{
  const frame=config?.rampFrame?.(r),corners=[];
  // The voxel builder clears three cells at the ends of the ramp. The
  // rectangular opening includes the side clearance and the lower landing.
  for(const step of [-4,r.length+4])for(const side of [-1,1]){
   const p={x:r.x+step*r.dir,y:r.from,z:r.z+side*(r.width+2)};
   corners.push(frame?projectMetroFrame(p,frame):p);
  }
  return {minX:Math.min(...corners.map(p=>p.x)),maxX:Math.max(...corners.map(p=>p.x)),
   minZ:Math.min(...corners.map(p=>p.z)),maxZ:Math.max(...corners.map(p=>p.z))};
 });
 const tileTexture=terrazzoTexture(),box=new THREE.BoxGeometry(1,1,1),mats=new Map(),slabMats=new Map(),stations=[],staff=[],trains=[];let clock=0,treadTimer=0,ride=null,scan=null,audioAllowed=false,ownSpeech=false,subtitleTime=0,sleeping=false;
 function frameNodes(first,frame){
  if(!frame)return;
  const nodes=root.children.slice(first),group=new THREE.Group(),p=projectMetroFrame({x:0,y:0,z:0},frame);
  group.position.set(p.x,p.y,p.z);group.rotation.y=frameYaw(frame);
  for(const node of nodes)group.add(node);
  root.add(group);
 }
 const hud=document.createElement('aside');hud.id=lineNumber===2?'metro-status':'metro-status-'+lineNumber;hud.className='metro-status';hud.hidden=true;document.body.append(hud);
 const caption=document.createElement('div');caption.id=lineNumber===2?'metro-caption':'metro-caption-'+lineNumber;caption.className='metro-caption';caption.hidden=true;caption.setAttribute('aria-live','polite');document.body.append(caption);
 function mat(color,opacity=1){const k=color+opacity;if(!mats.has(k))mats.set(k,new THREE.MeshBasicMaterial({color,transparent:opacity<1,opacity,depthWrite:opacity===1,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2}));return mats.get(k);}
 function cube(parent,color,x,y,z,w,h,d,opacity=1){const m=new THREE.Mesh(box,mat(color,opacity));m.position.set(x,y,z);m.scale.set(w,h,d);m.userData.range=180;parent.add(m);return m;}
 function slab(parent,color,x,y,z,w,d,map=null){
  const x1=x-w/2,x2=x+w/2,z1=z-d/2,z2=z+d/2,xs=[x1,x2],zs=[z1,z2];
  for(const r of METRO_RAMPS){const a=Math.min(r.x-r.dir*1.4,r.x+r.dir*(r.length+1.4)),b=Math.max(r.x-r.dir*1.4,r.x+r.dir*(r.length+1.4));if(b<x1||a>x2||r.z+r.width<z1||r.z-r.width>z2)continue;xs.push(Math.max(x1,a),Math.min(x2,b));for(let xx=Math.max(x1,a)+.5;xx<Math.min(x2,b);xx+=.5)xs.push(xx);zs.push(Math.max(z1,r.z-r.width),Math.min(z2,r.z+r.width));}
  xs.sort((a,b)=>a-b);zs.sort((a,b)=>a-b);const vertices=[];
  for(let i=1;i<xs.length;i++)for(let j=1;j<zs.length;j++){const a=xs[i-1],b=xs[i],c=zs[j-1],d=zs[j],h=metroRampFloor((a+b)/2,(c+d)/2);if(b-a<.001||d-c<.001||h!==null&&y>=h-.25&&y<h+3.8)continue;vertices.push(a,y,c,a,y,d,b,y,c,b,y,c,a,y,d,b,y,d);}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));const uv=[];for(let i=0;i<vertices.length;i+=3)uv.push(vertices[i]/2,vertices[i+2]/2);g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  // The existing interior batcher groups by material identity. Share like
  // slabs within this station and floor, so each floor stays independently culled.
  const key=(y>=14)+':'+color+':'+(map?.id??'');let material=slabMats.get(key);
  if(!material){material=mat(color).clone();material.side=THREE.DoubleSide;material.map=map;if(config?.batchStationDetails)slabMats.set(key,material);}
  const m=new THREE.Mesh(g,material);parent.add(m);return m;
 }
 function board(parent,lines,x,y,z,w,h,color='#c4ef67',bg='#18212a',options=null){
  if(options)options={...signOptions,...options};
  const size=options?metroSignCanvasSize(w,h):{width:768,height:256};
  const different=!!options?.backLines||options?.layout==='route'||['←','→'].includes(options?.arrow)||options?.sections?.some(s=>['←','→'].includes(s.arrow));
  const backOptions=options?{...metroBackOptions(options),...options.backOptions}:null,shared=!['arrival','route'].includes(options?.layout);
  let frontArt=signArt.acquire(lines,options,size.width,size.height,color,bg,shared),backArt=different?signArt.acquire(options?.backLines??lines,backOptions,size.width,size.height,color,bg,shared):frontArt;
  const m=new THREE.Group(),geometry=new THREE.PlaneGeometry(w,h),front=new THREE.Mesh(geometry,new THREE.MeshBasicMaterial({map:frontArt.texture,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4})),back=new THREE.Mesh(geometry,new THREE.MeshBasicMaterial({map:backArt.texture,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4}));
  front.userData.panel=back.userData.panel=true;front.position.z=options?.transit?.048:.018;back.position.z=options?.transit?-.048:-.018;back.rotation.y=Math.PI;m.add(front,back);m.position.set(x,y,z);m.userData.signFaces={front:options,back:backOptions};parent.add(m);
  let pending=null;
  const paint=text=>{pending=null;m.userData.signText={front:[...text],back:[...(options?.backLines??text)]};frontArt=signArt.repaint(frontArt,text);backArt=different?signArt.repaint(backArt,options?.backLines??text):frontArt;front.material.map=frontArt.texture;back.material.map=backArt.texture;};paint(lines);
  function queuePaint(text){pending=text;m.userData.signText={front:[...text],back:[...(options?.backLines??text)]};}
  function flushPaint(){if(!pending)return;for(let p=m;p;p=p.parent)if(!p.visible)return;paint(pending);pending=null;}
  return {mesh:m,paint,queuePaint,flushPaint,get texture(){return frontArt.texture;},get textures(){return [...new Set([frontArt.texture,backArt.texture])];}};
 }
 function person(parent,index,x,y,z,uniform){const r=new THREE.Group();r.position.set(x,y,z);parent.add(r);const shirt=uniform??['#a98ad3','#dde8eb','#dd9d72','#799cc4','#789f91'][index%5];cube(r,shirt,0,1.04,0,.42,.65,.29);cube(r,'#dcb08d',0,1.55,0,.34,.35,.33);cube(r,'#302b30',0,1.76,0,.35,.08,.34);for(const side of [-1,1]){cube(r,shirt,side*.29,1.04,0,.14,.56,.19);cube(r,'#344053',side*.12,.39,0,.17,.74,.22);}styleNpc({root:r,torso:r.children[0],head:r.children[1],hair:r.children[2],arms:[r.children[3],r.children[5]],legs:[r.children[4],r.children[6]]},index,uniform?'staff':'visitor');return r;}
 const sounds=createMetroSounds({getAudio,allowed:()=>audioAllowed&&getSound()&&!document.hidden});
 function announce(text,english,{cue='station',speaker=lineNumber+'号线广播'}={}){const speech=globalThis.speechSynthesis,lines=announcementLines(speech,'metro',text,english);const isMobile=typeof window!=='undefined'&&(('ontouchstart' in window)||window.innerWidth<=768||window.innerHeight<=520);caption.textContent=isMobile?(speaker+' · '+text):(speaker+' · '+lines.map(line=>line.text).join(' / '));caption.hidden=false;subtitleTime=isMobile?5:8;if(!audioAllowed||!getSound())return;sounds.play(cue);try{if(speech?.speaking||speech?.pending)return;ownSpeech=speakVoiceLines(speech,globalThis.SpeechSynthesisUtterance,lines,{onEnd:()=>ownSpeech=false})>0;}catch{ownSpeech=false;}}
 function suspend(){audioAllowed=false;sounds.suspend();if(ownSpeech){globalThis.speechSynthesis?.cancel();ownSpeech=false;}}
 function stationSign(lines,x,y,z,w,h,options={}){const a=board(root,lines,x,y,z,w,h,'#f4f7f4','#192123',{...options,transit:true});a.mesh.rotation.y=options.yaw??0;a.mesh.userData.stationSign={y,height:h,width:w,options};cube(a.mesh,'#555b5c',0,0,0,w+.035,h+.035,.075);if(!options.wall){const ceiling=y>14?21.5:10.8,hang=Math.max(.15,ceiling>y+h/2?ceiling-y-h/2:.46);for(const side of [-1,1])cube(a.mesh,'#687273',side*w*.36,h/2+hang/2,0,.035,hang,.035);}return a;}
 const isFriendsEdition=typeof document!=='undefined'&&document.documentElement?.dataset?.edition==='friends';
 const posterTexture=new THREE.Texture();posterTexture.colorSpace=THREE.SRGBColorSpace;posterTexture.minFilter=THREE.LinearMipmapLinearFilter;posterTexture.magFilter=THREE.LinearFilter;posterTexture.anisotropy=4;
 if(typeof Image!=='undefined'){const art=new Image();art.onload=()=>{posterTexture.image=art;posterTexture.needsUpdate=true;};art.src=new URL(isFriendsEdition?FRIENDS_METRO_POSTER_URL:PUBLIC_METRO_POSTER_URL,typeof document!=='undefined'?document.baseURI:import.meta.url).href;}
 const posterMaterial=new THREE.MeshBasicMaterial({map:posterTexture});
 for(const s of METRO_STATIONS){
  slabMats.clear();
  const firstNode=root.children.length;
  const state={...s,fixtures:metroFixtures(s),checked:false,paid:false,gate:0,gatePass:null,lastSecond:-1,doors:[],people:[],screens:[],routes:[]};stations.push(state);
  // Gray tile floors, dark slatted ceilings, linear white lamps and station color columns.
  for(const y of [16,6]){const half=y===16?14:5,top=y===16?5.5:4.8,columnZ=y===16?s.z-11:s.z-.4;slab(root,'#ffffff',s.x,y+.016,s.z,70,half*2,tileTexture);slab(root,'#1e252d',s.x,y+top-.01,s.z,70,y===16?30:23);for(let x=-32;x<34;x+=3)slab(root,'#afb4b3',s.x+x,y+.022,s.z,.025,half*2);for(let z=-half;z<half;z+=3)slab(root,'#afb4b3',s.x,y+.022,s.z+z,70,.025);for(let x=-32;x<=32;x+=4){slab(root,'#39434a',s.x+x,y+top-.15,s.z,.5,half*2);slab(root,'#f5ffff',s.x+x,y+top-.3,s.z,2.8,.2);}for(let x=-28;x<=28;x+=14){cube(root,s.color,s.x+x,y+2.3,columnZ,.85,4.6,.85);}}
  for(const side of [-1,1]){cube(root,'#d8dede',s.x,6.7,s.z+side*11.75,70,7.1,.06);cube(root,'#315144',s.x,9.8,s.z+side*11.7,70,.45,.07);const gaps=(config?.wallOpenings??[]).filter(o=>o.station===s.id&&o.side===side).sort((a,b)=>a.x-b.x);let edge=s.x-35;for(const o of gaps){const end=o.x-o.width/2;if(end>edge)cube(root,'#d8dede',(edge+end)/2,18.8,s.z+side*15.9,end-edge,5.5,.06);edge=o.x+o.width/2;}if(edge<s.x+35)cube(root,'#d8dede',(edge+s.x+35)/2,18.8,s.z+side*15.9,s.x+35-edge,5.5,.06);}
  stationSign([s.name,s.english],s.x+7,19.2,s.z-14.92,3.8,2.45,{line2:true,layout:'station',wall:true,...(s.sharedConcourse?{lineNumber:2,lineColor:'#92c83e'}:{})});
  if(!s.sharedConcourse)stationSign([],s.x-4,20.25,s.z+.25,10.8,.8,{sections:[{zh:'站台',en:'Platforms',line2:true,arrow:'↓',weight:1.1},{zh:'出站检票',en:'Exit via gates',arrow:'←',weight:1.8}]});
  else stationSign(['2号线 / 地面出口','Via Line 2 concourse'],s.x-4,20.25,s.z+.25,8,.8,{lineNumber:2,lineColor:'#92c83e',arrow:'↑',yaw:Math.PI});
  if(s.exits.length)stationSign([],s.x+4,20.25,s.z-7,9.5,.75,{sections:[{zh:'安检 / 进站',en:'Security / Entry',arrow:'←',weight:1.8},...s.exits.map((e,i)=>({exit:e.number,arrow:i?'→':'←'}))]});
  if(!s.sharedConcourse){
  // Security lane in the unpaid hall. The backpack visibly passes through the X-ray belt.
  cube(root,'#555f68',s.x-22,16.45,s.z-8,5,.9,1.8);cube(root,'#252b31',s.x-22,16.98,s.z-8,5,.12,1.5);cube(root,'#9aa5a9',s.x-22,17.9,s.z-8,2.1,1.8,2);cube(root,'#111a23',s.x-20.93,17.55,s.z-8,.03,1,1.4);
  state.bag=cube(root,'#cfb064',s.x-24,17.28,s.z-8,.6,.6,.5);state.bag.visible=false;
  stationSign(['安全检查','Security check'],s.x-22,20.25,s.z-8,4.8,.7,{line2:false,arrow:'↓',pictogram:'bag'});
  const localGuide=s.localGuide??['去外滩或东方明珠怎么走？',s.id==='nanjing'?'出站后沿南京路向东走到外滩；乘浦东方向列车可到陆家嘴。':'1号方向出站后去东方明珠；乘市区方向列车到南京东路，再往东走到外滩。'];
  const posterChoice=isFriendsEdition?['墙上的海报是什么主题？','墙上展示的是朋友分享版限定主题海报，不代表真实场次，站内也不提供售票。']:['墙上的海报是什么主题？','这是“漫游申城 · 上海城市印象”主题公益灯箱，欢迎乘地铁打卡陆家嘴、南京路和豫园。'];
  const employee={root:person(root,0,s.x-25,16,s.z-6,'#6a91a9'),person:true,metroRole:'地铁安检员',guide:{intro:'欢迎乘坐'+lineNumber+'号线。把背包放到旁边安检机上，检查完成后再进闸。你的物品会原样保留。',choices:[['怎么坐地铁？','按 V 放包安检，等检查完成。到绿色箭头闸机按 V 刷免费体验票，再沿自动扶梯下到B2。'],localGuide,posterChoice]}};staff.push(employee);state.staffRoot=employee.root;
  const gx=s.x+METRO_HALL.gateX,gz=s.z+METRO_HALL.gateZ;
  for(const b of metroFarePartitions(s))cube(root,'#a7b4bc',b.x,17.75,b.z,b.w,3.5,b.d,.42);
  for(const z of [gz-2,gz+2]){cube(root,'#b9c3c6',gx,16.6,z,2,1.2,.48);cube(root,'#28403e',gx,17.22,z,.8,.05,.35);}
  state.gateMesh=cube(root,'#49d5b2',gx,16.8,gz,.08,.7,1.45,.75);
  stationSign(['进出站检票','Tickets / Exit'],gx,20.25,gz,5.6,.75,{sections:[{zh:'进出站检票',en:'Tickets / Exit',arrow:'↑',pictogram:'ticket',weight:1.7},{zh:'号线',en:'Line '+lineNumber,line2:true}],yaw:-Math.PI/2});
  const paths=[[[s.x-21,s.z-4.75],[s.x-22,s.z-5.5]],[[s.x-22,s.z-5.5],[s.x-22,gz],[gx+2,gz]],[[gx+2,gz],[gx+2,s.z+3]]];
  state.routes=paths.map(points=>{const g=new THREE.Group();root.add(g);for(let i=1;i<points.length;i++){const [ax,az]=points[i-1],[bx,bz]=points[i];cube(g,'#72edce',(ax+bx)/2,16.045,(az+bz)/2,Math.abs(bx-ax)||.16,.025,Math.abs(bz-az)||.16);}return g;});
  stationSign(['进站检票','Tickets'],s.x-22,METRO_SECURITY_GUIDANCE.y,s.z-5.5,METRO_SECURITY_GUIDANCE.width,METRO_SECURITY_GUIDANCE.height,{line2:false,arrow:'→'});
  cube(root,'#72edce',gx-1,16.05,gz,1.2,.025,.55);
  }
  for(const side of [-1,1]){
   cube(root,'#bad787',s.x,6.025,s.z+side*4.4,69,.045,.45);cube(root,'#eed368',s.x,6.03,s.z+side*5,69,.05,.16);
   let edge=-34.5;
   for(const x of METRO_DOOR_CENTERS){const screenHeight=lineNumber===10?3.5:1.4,screenY=6.05+screenHeight/2,screenColor=lineNumber===10?'#27313a':'#85b2bf',lo=x-.8;if(lo>edge)cube(root,screenColor,s.x+(edge+lo)/2,screenY,s.z+side*5.55,lo-edge,screenHeight,.1,lineNumber===10?.66:.32);const door=createSlidingDoor(root,cube,{x:s.x+x,z:s.z+side*5.55,y:screenY,height:screenHeight,screen:true,screenColor});state.doors.push({...door,side});cube(root,'#c0cad0',s.x+x+.88,6.8,s.z+side*5.55,.1,1.5,.18);edge=x+.8;}
   if(edge<34.5)cube(root,lineNumber===10?'#27313a':'#85b2bf',s.x+(edge+34.5)/2,lineNumber===10?7.8:6.75,s.z+side*5.55,34.5-edge,lineNumber===10?3.5:1.4,.1,lineNumber===10?.66:.32);
   const dir=side===-1?1:-1,direction=metroPlatformDirection(s,dir);stationSign([direction.zh,direction.en],s.x+(side===1?-17:17),10,s.z+side*2.8,6.3,.75,{line2:true,arrow:side<0?'→':'←'});const screen=stationSign(['下一班 / NEXT TRAIN','计算中'],s.x+(side===1?-9.8:9.8),10,s.z+side*2.8,7.7,.75,{line2:false,layout:'arrival'});state.screens.push({screen,dir});
  }
  for(const x of [-28,28]){cube(root,'#91b2bd',s.x+x,6.55,s.z,4,.15,1);for(const z of [-.48,.48])cube(root,'#6e979f',s.x+x,6.95,s.z+z,4,.85,.1);}
  for(const [i,x]of [-28,-8,12,29].entries()){
   const height=4.1,width=height*METRO_POSTER_ASPECT;if((config?.wallOpenings??[]).some(o=>o.station===s.id&&o.side===1&&Math.abs(o.x-s.x-x)<(o.width+width)/2))continue;cube(root,'#edf2ed',s.x+x,18.65,s.z+15.78,width+.18,height+.18,.08);
   const poster=new THREE.Mesh(new THREE.PlaneGeometry(width,height),posterMaterial);poster.rotation.y=Math.PI;poster.position.set(s.x+x,18.65,s.z+15.72);poster.userData.panel=true;root.add(poster);
  }
  decorateMetroStation(root,s,{cube,slab,board,direction:metroPlatformDirection});
  // Different phases and destinations prevent passengers marching in identical rows.
  for(let i=0;i<34;i++){const y=i<14?16:6,z=i<14?s.z-11+(i%4)*2.4:s.z-3.4+(i%5)*1.3,x=s.x-31+(i*7.73)%62;
   const gx=s.x+METRO_HALL.gateX;let self=null;
   const clear=(x,y,z)=>!(y===16&&x>s.x-27&&x<s.x-10&&z<s.z-4&&z>s.z-13)&&!fixtureCollision(state.fixtures,x,y,z,.38,1.92)&&Math.abs(x-gx)>1.4&&!METRO_RAMPS.some(r=>{const d=(x-r.x)*r.dir;return d>=-1.8&&d<=r.length+1.8&&Math.abs(z-r.z)<r.width+.65&&y>=Math.min(r.from,r.to)-1&&y<=Math.max(r.from,r.to)+1;})&&!state.people.some(p=>p!==self&&Math.abs(p.y-y)<2&&Math.abs(p.z-z)<.7&&Math.abs(p.x-x)<2);
   const spot=passengerSpot(s,x,z,y,clear);if(!spot)continue;const p=person(root,i,spot.x,y,spot.z);self={root:p,...spot,phase:i*2.173,speed:.28+(i%7)*.055,clear};state.people.push(self);}
  const frame=config?.stationFrame?.(s);
  frameNodes(firstNode,frame);
  state.rawNodes=root.children.slice(firstNode);
  state.worldCenter=frame?projectMetroFrame({x:s.x,y:16,z:s.z},frame):{x:s.x,y:16,z:s.z};
  state.worldExits=config?.stationWorldExits?.(s)??s.exits;
  state.visible=true;
  state.visualNodes=[];
  for(const e of s.exits){
   const firstExitNode=root.children.length;
   const entrance=createMetroEntrance(root,s,e,{cube,board});
   const railHalf=(e.width??1.5)+.08,padding=Math.max(entrance.width/2,railHalf)+1;
   const collision={...entrance,dir:e.dir,railHalf};
   for(let row=entranceRow(entrance.z-padding);row<=entranceRow(entrance.z+padding);row++){
    let entrances=entranceRows.get(row);
    if(!entrances)entranceRows.set(row,entrances=[]);
    entrances.push(collision);
   }
   const exitSign={...metroExitSign(e),y:(metroRampFloor(e.x+e.dir*16,e.z)??16)+3.1};const exitBoard=stationSign(['出口','EXIT'],exitSign.x,exitSign.y,exitSign.z,exitSign.width,exitSign.height,{line2:false,exit:e.number,arrow:'↑',yaw:Math.PI/2});exitBoard.mesh.userData.exitSign={...exitSign};
   frameNodes(firstExitNode,config?.rampFrame?.({...e,station:s.id}));
  }
 }
 // Sloped escalator support is analytic; treads move while the walking surface stays smooth.
 const treadRamps=[],treadBatch=new THREE.InstancedMesh(box,mat('#98a4ac'),METRO_RAMPS.length*72),treadPose=new THREE.Object3D(),treadScratch={x:0,y:0,z:0};treadBatch.frustumCulled=false;treadBatch.instanceMatrix.setUsage(THREE.DynamicDrawUsage);let treadInitialUploaded=false;treadBatch.instanceMatrix.onUpload(()=>{treadInitialUploaded=true;treadBatch.instanceMatrix.clearUpdateRanges();});root.add(treadBatch);
 for(const r of METRO_RAMPS){const firstNode=root.children.length,frame=config?.rampFrame?.(r),angle=Math.atan2(r.to-r.from,r.length),len=Math.hypot(r.length,r.to-r.from),x=r.x+r.dir*r.length/2,y=(r.from+r.to)/2;
  cube(root,'#788892',r.x-r.dir*.7,r.from+.01,r.z,1.4,.06,r.width*2);cube(root,'#d4af37',r.x-r.dir*.1,r.from+.025,r.z,.6,.05,r.width*2);
  cube(root,'#788892',r.x+r.dir*(r.length+.7),r.to+.01,r.z,1.4,.06,r.width*2);cube(root,'#d4af37',r.x+r.dir*r.length,r.to+.02,r.z,.25,.04,r.width*2);
  const bed=cube(root,'#4b5965',x,y-.12,r.z,len,.2,r.width*2);bed.rotation.z=angle*r.dir;
  for(const side of [-1,1]){const rail=cube(root,'#151e28',x,y+.82,r.z+side*r.width,len,.1,.1);rail.rotation.z=angle*r.dir;const glass=cube(root,'#8fb9c5',x,y+.35,r.z+side*r.width,len,.7,.06,.35);glass.rotation.z=angle*r.dir;}
  const mid=frame?projectMetroFrame({x,y,z:r.z},frame):{x,y,z:r.z};
  treadRamps.push({r,frame,stationIdx:stations.findIndex(s=>s.id===r.station),startIdx:treadRamps.length*72,yaw:frame?frameYaw(frame):0,worldX:mid.x,worldZ:mid.z});
  frameNodes(firstNode,frame);
 }
 function updateTreads(onlyActive=false,playerWorld=null,underground=false,canCull=false){
  const useRange=onlyActive&&treadInitialUploaded;
  treadBatch.instanceMatrix.clearUpdateRanges();
  let updated=false;
  for(let ri=0;ri<treadRamps.length;ri++){
   const {r,frame,stationIdx,startIdx,yaw,worldX,worldZ}=treadRamps[ri];
   if(onlyActive&&config?.pauseHiddenDynamics){
    if(stationIdx>=0&&!stations[stationIdx].visible)continue;
    if(r.kind==='platform'&&canCull&&!underground)continue;
    if(r.kind==='entrance'&&canCull&&!underground&&playerWorld&&(playerWorld.x-worldX)**2+(playerWorld.z-worldZ)**2>=38*38)continue;
   }
   treadPose.rotation.y=yaw;
   const sxFull=r.length/36,szFull=r.width*.91;
   for(let sIdx=0;sIdx<2;sIdx++){
    const side=sIdx===0?-1:1;
    for(let i=0;i<36;i++){
     const u=((i/36+clock*.026*side)%1+1)%1,hidden=u<.025||u>.975;
     const dip=u<.06?(.06-u)*2.5:u>.94?(u-.94)*2.5:0;
     treadScratch.x=r.x+r.dir*r.length*u;treadScratch.y=r.from+(r.to-r.from)*u+.015-dip;treadScratch.z=r.z+side*r.width*.5;
     const q=frame?projectMetroFrame(treadScratch,frame):treadScratch;
     treadPose.position.set(q.x,q.y,q.z);
     treadPose.scale.set(hidden?0:sxFull,hidden?0:.035,hidden?0:szFull);treadPose.updateMatrix();
     treadBatch.setMatrixAt(startIdx+sIdx*36+i,treadPose.matrix);
    }
   }
   if(useRange)treadBatch.instanceMatrix.addUpdateRange(startIdx*16,72*16);
   updated=true;
  }
  if(onlyActive&&canCull&&!underground)treadBatch.visible=updated;
  else treadBatch.visible=true;
  if(updated)treadBatch.instanceMatrix.needsUpdate=true;
 }
 if(config?.pauseHiddenDynamics)updateTreads();
 function buildTrain(direction,parent){
  const model=createMetroTrain({parent,direction,cube,board,person,...trainOptions,stationNames:METRO_STATIONS.map(s=>s.name)});
  const exchanges=Array.from({length:4},(_,i)=>{const p=person(parent,i+46,0,6,0);p.visible=false;return p;});
  return {...model,exchanges};
 }
 const tripsByDirection={1:[],'-1':[]},availableModels={1:[],'-1':[]};
 const departuresPerDirection=service?3:1,headway=cycle/departuresPerDirection;
 for(let slot=0;slot<departuresPerDirection;slot++)for(const direction of [1,-1]){
  const offset=slot*headway+(direction<0?halfCycle:0),extra=slot>0;
  const t={index:trains.length,direction,offset,extra,state:null,lastEvent:'',doorAmount:0,
   model:extra?null:buildTrain(direction,root),
   get root(){return this.model?.root;},get route(){return this.model?.route;},
   get doors(){return this.model?.doors;},get carriages(){return this.model?.carriages;},
   get passengers(){return this.model?.passengers;},get exchanges(){return this.model?.exchanges;}
  };
  trains.push(t);tripsByDirection[direction].push(t);
 }
 function stationIndex(s){return METRO_STATIONS.findIndex(a=>a.id===s.id);}
 function trainAtPlatform(station,direction){
  return tripsByDirection[direction]?.find(t=>t.state?.phase==='dwell'&&t.state.station===station);
 }
 function nextPlatformArrival(station,direction){
  let nearest=Infinity;
  for(const t of tripsByDirection[direction])nearest=Math.min(nearest,nextArrival(clock,station,t.offset,direction));
  return nearest;
 }
 const dynamic=new Set([...trains.filter(t=>t.root).flatMap(t=>[t.root,...t.exchanges]),...staff.map(s=>s.root),...stations.flatMap(s=>[s.gateMesh,s.bag,...s.people.map(p=>p.root),...s.doors.flatMap(d=>d.leaves.map(l=>l.mesh)),...s.routes])]);
 const paletteFor=meshes=>new Set(meshes.map(m=>m.material).filter(m=>m&&!m.transparent&&m.opacity===1&&!m.map&&!m.vertexColors&&m.color?.getHexString()!=='303537'&&(m.isMeshBasicMaterial||(m.isMeshLambertMaterial&&m.emissive.r===0&&m.emissive.g===0&&m.emissive.b===0))));
 const batchSolid=(parent,meshes,name)=>batchMeshes(parent,meshes,name,config?.batchStationDetails===false?null:paletteFor(meshes),false,config?.batchStationDetails===false?24:64);
 if(!config?.pauseHiddenDynamics)batchSolid(root,staticMeshes(root,dynamic),'station-interior');
 const visuals=createMetroVisuals(root,{getPos:worldPos,exits:config?.worldExits??METRO_STATIONS.flatMap(s=>s.exits),radius:config?.pauseHiddenDynamics?22:45,canCull:canCullInteriors,underground:config?.undergroundVisible});
 if(config?.pauseHiddenDynamics){
  const excludeShared=new Set(dynamic),nodeBox=new THREE.Box3();
  for(const s of stations){
   const interiorNodes=s.rawNodes.filter(n=>n.parent===visuals.interior);
   const batches=batchSolid(visuals.interior,staticMeshesFrom(interiorNodes,dynamic),'station-interior');
   const batchSet=new Set(batches);
   for(const b of batches)excludeShared.add(b);
   const remaining=interiorNodes.filter(n=>n.parent===visuals.interior&&n!==s.staffRoot&&!batchSet.has(n));
   if(remaining.length===1&&remaining[0].isGroup&&!remaining[0].userData.signFaces){
    skipHiddenMatrices(remaining[0]);
    excludeShared.add(remaining[0]);
    s.visualNodes=[...batches,remaining[0]];
   }else{
    const dynGroup=new THREE.Group();dynGroup.name='station-dynamic-'+s.id;visuals.interior.add(dynGroup);
    for(const n of remaining)dynGroup.add(n);
    skipHiddenMatrices(dynGroup);
    excludeShared.add(dynGroup);
    s.visualNodes=[...batches,dynGroup];
   }
   visuals.interior.updateWorldMatrix(true,true);
   s.deepNodes=new Set();
   for(const n of s.visualNodes){
    nodeBox.setFromObject(n);
    if(!nodeBox.isEmpty()&&nodeBox.max.y<12.5)s.deepNodes.add(n);
   }
   if(s.staffRoot){skipHiddenMatrices(s.staffRoot);excludeShared.add(s.staffRoot);}
  }
  batchSolid(visuals.interior,staticMeshes(visuals.interior,excludeShared),'station-interior');
  batchSolid(root,staticMeshes(root,new Set([...dynamic,visuals.interior])),'station-entrances');
  for(const t of trains)if(t.root)skipHiddenMatrices(t.root);
 }
 root.updateMatrixWorld(true);
 const keepSet=new Set([...dynamic,...trains.filter(t=>t.root).map(t=>t.root),...stations.flatMap(s=>[s.staffRoot,...s.screens.map(x=>x.screen?.mesh)].filter(Boolean)),treadBatch]);
 const keepAuto=n=>{if(keepSet.has(n))return true;let k=false;for(const c of n.children)if(keepAuto(c))k=true;if(!k)n.matrixAutoUpdate=false;return k;};
 for(const c of root.children)keepAuto(c);
 if(config?.pauseHiddenDynamics){
  root.matrixAutoUpdate=false;
  visuals.interior.matrixAutoUpdate=false;
  for(const s of stations)for(const n of s.visualNodes)if(n.isGroup&&n.name.startsWith('station-dynamic-'))n.matrixAutoUpdate=false;
 }
 const alighting=createMetroAlighting({parent:root,stations,ramps:METRO_RAMPS,nearestDoor:nearestMetroDoor,stationFrame:config?.stationFrame,person});
 function timeSinceArrival(station,direction){
  return (headway-nextPlatformArrival(station,direction)+headway)%headway;
 }
 function nearbyExtraPose(t,st,observer,riding){
  if(riding)return trainPose(st);
  if(!observer||!st.visible)return null;
  const q=trainPose(st),radius=105+halfTrain+(t.model?24:3);
  return q.visible!==false&&(q.x-observer.x)**2+(q.z-observer.z)**2<radius*radius?q:null;
 }
 // Park detached models by direction for reuse by any later run on this line.
 // Platform passengers travel with the same rendering branch as the carriages.
 function parkExtra(t){
  if(!t.model)return;
  t.model.mount.removeFromParent();
  availableModels[t.direction].push(t.model);
  t.model=null;
 }
 function prepareExtra(t,q,render){
  if(!q){parkExtra(t);return false;}
  if(!t.model){
   const cached=availableModels[t.direction].pop();
   if(cached)t.model=cached;
   else {
    const mount=new THREE.Group();
    t.model={...buildTrain(t.direction,mount),mount};
   }
  }
  if(render&&t.model?.root)skipHiddenMatrices(t.model.root);
  if(!render){t.model.mount.removeFromParent();return false;}
  if(t.model.mount.parent)return false;
  visuals.interior.add(t.model.mount);
  return true;
 }
 function beginScan(s){if(scan){notify('背包正在安检，请稍等。');return;}if(s.checked||s.paid){notify('你已通过安检并在付费区内，请直接前往站台乘车或换乘，无需重复安检。');return;}scan={s,time:0};s.bag.visible=true;notify('背包已放上传送带 · 正在安检（3秒）');announce('请把背包放上传送带，稍等一下。','Please place your bag on the belt.',{cue:'scan',speaker:'安检员'});}
 function gate(s){if(s.gatePass){notify('闸机已打开，请沿绿色箭头走过通道。');return;}const entering=!s.paid&&!metroPaidHall(s,getPos().x,getPos().z);if(entering&&!s.checked){notify('这里是检票闸机。本次尚未通过安检。先到青色背包安检机器按 V，检查结束后再来刷票。');return;}s.gate=4;s.gatePass={entering,previousPaid:s.paid};notify(entering?'已刷免费体验票 · 请走过绿色箭头通道，再沿地面线去 B2 扶梯。':'已刷出站票 · 请走过闸机，再沿出口导向上楼。');}
 function tickGate(s,dt){const pass=s.gatePass;if(!pass)return;const p=getPos(),gx=s.x+METRO_HALL.gateX,gz=s.z+METRO_HALL.gateZ;
  const crossed=Math.abs(p.y-16)<1.1&&Math.abs(p.z-gz)<1&& (pass.entering?p.x>gx+.65:p.x<gx-.65);
  if(crossed){s.paid=pass.entering;if(!pass.entering){for(const station of stations){station.checked=false;station.paid=false;}notify('已出闸 · 再次进站需重新安检和刷票。');}s.gatePass=null;s.gate=0;return;}
  s.gate=Math.max(0,s.gate-dt);if(!s.gate){s.paid=pass.previousPaid;s.gatePass=null;notify('闸机已关闭 · 尚未通过，可按 V 重新刷票。');}
 }
 function end(force=false,exitLocalX=null){if(!ride)return false;const t=trains[ride.index],st=t.state;if(!force&&!(st.phase==='dwell'&&st.open)){notify('列车行驶中不能下车，请等到站开门。');return true;}const index=st.phase==='dwell'?st.station:ride.from,s=METRO_STATIONS[index];stations[index].checked=true;stations[index].paid=true;const trip=ride;ride=null;place({x:s.x+(exitLocalX??0),y:6,z:s.z+(t.direction>0?-3.7:3.7)});if(!force&&trip.departed&&index!==trip.from)onEvent({type:'metro',from:METRO_STATIONS[trip.from].id,to:s.id,departed:true});return true;}
 function use(){const p=getPos();if(ride){return end();}const s=stations.find(s=>Math.abs(p.x-s.x)<37&&Math.abs(p.z-s.z)<17&&Math.abs(p.y-16)<1.1);
  if(s&&!s.sharedConcourse){const machine=Math.hypot(p.x-(s.x-22),p.z-(s.z-8)),employee=Math.hypot(p.x-(s.x-25),p.z-(s.z-6));if(machine<3.4&&(machine<employee||employee>2.2)){beginScan(s);return true;}if(Math.abs(p.x-s.x-METRO_HALL.gateX)<2.2&&Math.abs(p.z-s.z-METRO_HALL.gateZ)<2.2){gate(s);return true;}}
  const station=metroStationAt(p);if(station&&Math.abs(p.y-6)<.65&&canBoard()){const index=stationIndex(station),state=stations[index],side=p.z<station.z?1:-1,t=trainAtPlatform(index,side),st=t?.state,distance=Math.abs(p.z-station.z);if(Math.abs(p.x-station.x)<halfTrain&&distance>2&&distance<5.4){if(!state.paid){notify('乘车前需要安检和刷票进闸。');return true;}if(!st?.open||!t.root?.visible||t.doorAmount<.85){notify('请在黄色安全线内等候列车到站开门。');return true;}const doorX=nearestMetroDoor(p.x-station.x);if(Math.abs(p.x-station.x-doorX)>1.35){notify('请对准亮绿色门灯下的车门，先下后上。');return true;}ride={index:t.index,from:st.station,seated:false,doorX,local:{x:doorX,z:0},trainYaw:t.root.rotation.y};setView((t.direction>0?-Math.PI/2:Math.PI/2)+(service?t.root.rotation.y:0),-.05);announce(!isTerminal(st)?'欢迎乘坐'+lineNumber+'号线。下一站，'+METRO_STATIONS[st.next].name+'。右侧车门将会打开。':'本站 '+station.name+'。本车即将驶出体验区域，请在关门前下车，到对面站台乘坐返程列车。',!isTerminal(st)?'Welcome to Line '+lineNumber+'. Next station, '+METRO_STATIONS[st.next].english+'. Doors will open on the right.':'This is '+station.english+'. This train is leaving the playable area. Please get off before the doors close and use the opposite platform for the return train.');notify('已上车 · WASD 车内走动 · 靠近空座 F 坐下 / 起身 · 到站后 V 或走出车门下车');positionRider();return true;}}
  for(const station of stations)for(const e of station.exits)if(p.y>24&&Math.hypot(p.x-e.x,p.z-e.z)<5){notify(lineNumber+'号线 '+station.name+' · 沿扶梯走下去，在安检机按 V，再到绿色箭头闸机刷票。');return true;}return false;
 }
 function seatOccupied(t,s){return t.passengers.some(p=>p.visible&&p.userData.seatId===s.id);}
 function seat(){if(!ride)return false;const t=trains[ride.index];
  if(ride.seated){const s=METRO_SEATS.find(s=>s.id===ride.seatId);ride.local={x:s.x,z:s.standZ};ride.seated=false;ride.seatId=null;notify('已起身 · WASD 继续走动');}
  else{const s=nearbyCabinSeat(ride.local,METRO_SEATS,s=>seatOccupied(t,s));if(!s){notify('请走近空座位按 F；有人坐的座位不能使用。');return true;}ride.seated=true;ride.seatId=s.id;ride.local={x:s.x,z:s.z};setView((s.side>0?0:Math.PI)+riderYaw(t),-.05);notify('已坐下 · F 起身，可再选择其他空座');}
  positionRider();return true;
 }
 function riderCar(t){
  const index=Math.round((ride.local.x-METRO_CARS[0])/8);
  return t.carriages[Math.max(0,Math.min(t.carriages.length-1,index))];
 }
 function riderYaw(t){return t.root.rotation.y+(riderCar(t)?.root.rotation.y??0);}
 function positionRider(){
  if(!ride)return;
  const t=trains[ride.index],car=riderCar(t),local=new THREE.Vector3(ride.local.x-(car?.x??0),ride.seated?-.1:.16,ride.local.z);
  if(car){car.root.localToWorld(local);(config?.worldPlace??place)(local);}
  else place(local.applyAxisAngle(new THREE.Vector3(0,1,0),t.root.rotation.y).add(t.root.position));
 }
 function walkRider(dt,keys){if(!ride)return;const t=trains[ride.index],yaw=riderYaw(t),delta=yaw-ride.trainYaw;turnView(Math.atan2(Math.sin(delta),Math.cos(delta)));ride.trainYaw=yaw;
  if(ride.seated||dt<=0)return;turnView((Number(keys.has('ArrowLeft'))-Number(keys.has('ArrowRight')))*dt*1.65);
  let {forward,side}=keys.axes?keys.axes():{forward:Number(keys.has('KeyW'))-Number(keys.has('KeyS')),side:Number(keys.has('KeyD'))-Number(keys.has('KeyA'))},n=Math.hypot(forward,side);if(!n)return;if(n>1){forward/=n;side/=n;}const yawDelta=getYaw()-yaw,speed=keys.has('ShiftLeft')||keys.has('ShiftRight')?3.6:2.25,dx=(-Math.sin(yawDelta)*forward+Math.cos(yawDelta)*side)*speed*dt,dz=(-Math.cos(yawDelta)*forward-Math.sin(yawDelta)*side)*speed*dt,steps=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.08));
  const clear=(x,z)=>{const door=t.state.phase==='dwell'&&t.state.open&&t.doorAmount>.85&&Math.abs(x-nearestMetroDoor(x))<.48&&z*t.direction>0&&z*t.direction<2.7;if(door&&Math.abs(z)>1.03)return true;return !cabinBlocked(x,z,t.passengers);};
  for(let i=0;i<steps&&ride;i++){const q=ride.local;if(clear(q.x+dx/steps,q.z))q.x+=dx/steps;if(clear(q.x,q.z+dz/steps))q.z+=dz/steps;if(q.z*t.direction>1.7){end(false,q.x);notify('已走出车门 · 到达站台');}}
 }
 function trainLocal(t,x,z){const dx=x-t.root.position.x,dz=z-t.root.position.z,a=t.root.rotation.y;return {x:dx*Math.cos(a)-dz*Math.sin(a),z:dx*Math.sin(a)+dz*Math.cos(a)};}
 function floorAt(x,z){
  for(const t of trains){
   if(config?.trainBounds&&(x<config.trainBounds.minX||x>config.trainBounds.maxX))continue;
   if(!t.state||!sleeping&&(!t.root?.visible||t.extra&&!t.model?.mount.parent))continue;
   const q=config?.flatTrainFloor&&t.state.phase==='dwell'?{x:x-stations[t.state.station].x,z:z-stations[t.state.station].z+t.direction*8}:config?.flatTrainFloor?null:trainLocal(t,x,z);
   if(q&&(!sleeping||t.state.visible)&&Math.abs(q.x)<halfTrain&&Math.abs(q.z)<1.28)return sleeping?6.095:t.root.position.y+.095;
  }
  for(const s of stations){if(Math.abs(x-s.x)<35&&Math.abs(z-s.z)<=5.1)return 6;}return null;
 }
 function collides(x,y,z){const floor=floorAt(x,z);if(floor!==null&&y<floor-.015&&y>floor-2)return true;const h=metroRampFloor(x,z);if(h!==null&&y<h-.015&&y>h-2)return true;for(const s of stations){if(Math.abs(x-s.x)>35)continue;
  if(!s.sharedConcourse&&y+1.75>16&&y<19.5&&Math.abs(x-s.x-METRO_HALL.gateX)<.42&&Math.abs(z-s.z-METRO_HALL.gateZ)<1.1&&(!s.gatePass||Math.abs(z-s.z-METRO_HALL.gateZ)>.85))return true;
  // Boarding is explicit; retain track-edge protection while the doors are open.
  const distance=Math.abs(z-s.z);
  if(distance>5.15&&distance<7.4&&y>=5.4&&y<10)return true;
  if(fixtureCollision(s.fixtures,x,y,z))return true;
 }
  const entrances=y>=24.5&&y<=31.5?entranceRows.get(entranceRow(z)):null;
  if(entrances)for(const a of entrances){
   const dx=(x-a.x)*a.dir,dz=Math.abs(z-a.z);
   if(dx>=-a.length/2-.2&&dx<=a.length/2+.2&&Math.abs(dz-a.width/2)<=.31)return true;
   if(dx>a.length/2-.2&&dx<=a.length/2+4.8&&Math.abs(dz-a.railHalf)<=.31)return true;
   if(y>=a.roofY-.4&&y<=a.roofY+.5&&Math.abs(x-a.x)<=a.length/2+.38&&dz<=a.width/2+.38)return true;
  }
  return false;}
 function exchangePassengers(t,st){const station=METRO_STATIONS[st.station],part=METRO_DWELL-st.remaining;
  for(const [i,p]of t.exchanges.entries()){const u=(part-5-i*.35)/2.5,doorX=nearestMetroDoor((i+2)*4),side=-t.direction;
   p.visible=st.phase==='dwell'&&st.open&&u>=0&&u<1.8;
   if(!p.visible)continue;
   const at={x:station.x+doorX,y:6,z:station.z+side*(2.8+3.92*Math.min(1,u))},frame=config?.stationFrame?.(station);
   const q=frame?projectMetroFrame(at,frame):at;
   p.position.set(q.x,q.y,q.z);p.rotation.y=(frame?frameYaw(frame):0)+(side===1?Math.PI:0);
  }
 }
 let lastInMetroState=null;
 function tick(dt,{playing=false,sound=true,keys=new Set()}={}){
  visuals.update();
  if(playing&&!ride&&!(config?.networkInterior??networkInterior)(getPos())){for(const station of stations){station.checked=false;station.paid=false;station.gate=0;station.gatePass=null;}if(scan){scan.s.bag.visible=false;scan=null;notify('已离开站内，背包已取回；再次进站请重新安检。');}}
  audioAllowed=playing&&sound&&!document.hidden;if(audioAllowed&&metroInterior(getPos()))sounds.prepare();if(!audioAllowed)suspend();clock+=dt;
  if(config?.pauseHiddenDynamics&&!visuals.interior.visible&&!ride&&!scan){
   sleeping=true;alighting.clear();
   for(const t of trains){
    t.state=nextState(clock,t.offset,t.direction);t.doorAmount=0;
    if(t.extra)parkExtra(t);
   }
   subtitleTime=0;caption.hidden=true;hud.hidden=true;
   return;
  }
  if(sleeping){sleeping=false;treadTimer=.033;}
  if(scan){scan.time+=dt;scan.s.bag.position.x=scan.s.x-24+scan.time*1.35;if(scan.time>=3){scan.s.checked=true;scan.s.bag.visible=false;onEvent({type:'security',station:scan.s.id});scan=null;notify('安检通过，背包已取回，全部物品保留。到绿色箭头闸机按 V。');announce('检查好了，请取回背包，往旁边闸机走。','Check complete. Collect your bag and proceed to the gates.',{cue:'pass',speaker:'安检员'});}}
  const playerWorld=worldPos();
  const observer=service&&playerWorld.y<=18&&(config.undergroundVisible?.(playerWorld)||!canCullInteriors())?playerWorld:null;
  const playerLocal=getPos(),observerStation=metroStationAt(playerLocal),observerIndex=observerStation?stationIndex(observerStation):-1;
  const canSeeTracks=observer&&(observer.y<=11.5||metroRampAt(playerLocal.x,playerLocal.z)?.kind==='platform'||!canCullInteriors());
  const cullStations=!!config?.pauseHiddenDynamics&&canCullInteriors();
  const rideTrainState=ride?trains[ride.index].state:null;
  const metroNearUnderground=playerWorld.y<25||!!config?.undergroundVisible?.(playerWorld);
  const showPlatformDoors=!cullStations||metroNearUnderground;
  for(let idx=0;idx<stations.length;idx++){
   const s=stations[idx];
   let vis=true;
   if(cullStations){
    const dx=playerWorld.x-s.worldCenter.x,dz=playerWorld.z-s.worldCenter.z,d2=dx*dx+dz*dz;
    if(rideTrainState)vis=rideTrainState.station===idx||rideTrainState.next===idx||d2<160*160;
    else if(metroNearUnderground)vis=observerIndex===idx||d2<82*82;
    else vis=playerWorld.y<34&&s.worldExits.some(e=>(playerWorld.x-e.x)**2+(playerWorld.z-e.z)**2<22*22);
   }
   s.visible=vis;
   const showDeep=vis&&showPlatformDoors;
   for(const n of s.visualNodes)n.visible=s.deepNodes?.has(n)?showDeep:vis;
   for(const {screen}of s.screens)if(screen?.mesh)screen.mesh.visible=showDeep;
   if(s.staffRoot)s.staffRoot.visible=vis;
   for(const d of s.doors)for(const leaf of d.leaves)leaf.mesh.visible=showDeep;
  }
  for(const t of trains){
   const previous=t.state,st=nextState(clock,t.offset,t.direction),riding=ride?.index===t.index;
   t.state=st;
   if(riding&&st.phase==='travel'&&(service||st.origin===ride.from))ride.departed=true;
   const pose=t.extra?nearbyExtraPose(t,st,observer,riding):trainPose(st);
   let render=!t.extra||riding||canSeeTracks;
   if(!t.extra&&cullStations&&!riding){
    if(!observer)render=false;
    else if(service&&(pose.x-observer.x)**2+(pose.z-observer.z)**2>=120*120)render=false;
   }
   const mounted=t.extra&&prepareExtra(t,pose,render),q=render?pose:null,part=METRO_DWELL-st.remaining;
   t.doorAmount=q&&st.open?Math.min(1,(part-1.2)/.45,(METRO_DWELL-2-part)/.45):0;
   if(q){
    t.root.visible=q.visible??st.visible;
    t.root.position.set(q.x,q.y,q.z);t.root.rotation.y=q.yaw;
    if(t.root.visible||riding)config?.updateCars?.(t,st,q);
    for(const d of t.doors)d.set(d.side===t.direction?t.doorAmount:0);
    exchangePassengers(t,st);
    const crowd=trainCrowd(st,t.index);
    t.passengers.forEach((p,i)=>p.visible=(crowd.crowded||i<8)&&!(st.open&&i<6&&part>2+i*.25)&&!(riding&&ride.seated&&p.userData.seatId===ride.seatId));
   }else if(!t.extra&&t.root){
    t.root.visible=false;
    for(const p of t.exchanges)p.visible=false;
   }
   const near=observerIndex===st.station,event=st.cycle+':'+st.station+':'+(st.phase==='dwell'?(st.open?'open':st.remaining<=3?'close':'arriving'):st.phase);
   if(dt>0&&previous?.phase==='dwell'&&st.phase!=='dwell'&&previous.cycle===st.cycle&&(near||ride?.index===t.index))sounds.play('departure');
   if(t.model&&(mounted||event!==t.lastEvent))t.route.queuePaint([METRO_STATIONS[st.station].name,st.phase==='travel'||!isTerminal(st)?METRO_STATIONS[st.next].name:metroPlatformDirection(METRO_STATIONS[st.station],t.direction).next,String(t.direction),st.phase==='dwell'?'本站 '+METRO_STATIONS[st.station].name+' · 下一站':'下一站']);
   if(event!==t.lastEvent){if(dt>0&&(near||ride?.index===t.index)){if(st.phase==='dwell'&&st.open)announce('列车到站，'+METRO_STATIONS[st.station].name+'。右侧车门已打开。请先下后上，注意站台间隙。','This is '+METRO_STATIONS[st.station].english+'. Doors are open on the right. Please let passengers off first and mind the gap.');else if(st.phase==='dwell'&&st.remaining<=3)announce('车门即将关闭，请勿抢上抢下。','Doors are closing. Please stand clear of the doors.');else if(st.phase==='travel'&&ride?.index===t.index)announce('下一站，'+METRO_STATIONS[st.next].name+'。右侧车门将会打开。','Next station, '+METRO_STATIONS[st.next].english+'. Doors will open on the right.');}t.lastEvent=event;}
   if(q)t.route.flushPaint();
   if(!service&&ride?.index===t.index&&ride.from!==st.origin&&st.remaining<2.6){end(true);notify('本车驶出体验区域 · 已安全回到站台，请到对面乘坐返程列车。');}
   if(ride?.index===t.index&&st.phase==='dwell'&&(service?isTerminal(st):st.station!==ride.from)&&st.remaining<3){st.open?end():end(true);notify('已到 '+METRO_STATIONS[st.station].name+' · 请从对面站台返程，或沿扶梯出站。');}
  }
  const alightingStation=observerIndex>=0&&playerLocal.y<23?observerIndex
   :(playerWorld.y<29?stations.findIndex(s=>s.worldExits?.some(e=>(playerWorld.x-e.x)**2+(playerWorld.z-e.z)**2<34*34)||(s.visible&&playerWorld.y<23&&(playerWorld.x-s.worldCenter.x)**2+(playerWorld.z-s.worldCenter.z)**2<72*72)):-1);
  if(alightingStation>=0)alighting.tick(alightingStation,timeSinceArrival(alightingStation,1),timeSinceArrival(alightingStation,-1),{dt,player:playerWorld,interiorVisible:visuals.interior.visible});
  else alighting.clear();
  if(playing)walkRider(dt,keys);positionRider();const p=getPos(),r=metroRampAt(p.x,p.z),h=metroRampFloor(p.x,p.z);if(!ride&&canCarry()&&r&&Math.abs(p.y-h)<.13){const d=(p.x-r.x)*r.dir;if(d>.05&&d<r.length-.05){const step=(p.z>=r.z?1:-1)*r.dir*dt*.7,x=p.x+step;place({x,y:metroRampFloor(x,p.z),z:p.z},r);}}
  treadTimer+=dt;
  if(treadTimer>=0.033||dt===0){
   treadTimer=0;
   updateTreads(dt>0&&!!config?.pauseHiddenDynamics,playerWorld,metroNearUnderground,cullStations);
  }
  const second=Math.floor(clock);
  for(let index=0;index<stations.length;index++){
   const s=stations[index];
   tickGate(s,dt);
   if(second!==s.lastSecond){s.lastSecond=second;for(const {screen,dir}of s.screens){const t=trainAtPlatform(index,dir),n=Math.ceil(nextPlatformArrival(index,dir));screen.queuePaint([metroPlatformDirection(s,dir).zh,t?(t.state.open?'列车已到站 · 请先下后上':'列车已到站 · 请留意车门'):'下一班 '+Math.floor(n/60)+'分 '+n%60+'秒']);if(dt>0&&n===5&&observerStation?.id===s.id)announce('列车即将进站，请站在黄色安全线以内。','A train is approaching. Please stand behind the yellow line.',{cue:'arrival'});}}
   if(config?.pauseHiddenDynamics&&!s.visible)continue;
   s.routes.forEach((r,i)=>r.visible=i===(s.paid?2:s.checked?1:0));if(s.gateMesh)s.gateMesh.visible=!s.gatePass;
   for(const d of s.doors)d.set(trainAtPlatform(index,-d.side)?.doorAmount??0);
   s.people.forEach(p=>{const x=p.x+Math.sin(clock*p.speed+p.phase)*.65;if(p.clear(x,p.y,p.z))p.root.position.x=x;p.root.rotation.y=Math.sin(clock*.12+p.phase);});
   for(const {screen}of s.screens)screen.flushPaint();
  }
  subtitleTime=Math.max(0,subtitleTime-dt);updateHudHidden(caption,!playing||subtitleTime===0);
  const pos=getPos(),inMetroNow=playing&&metroInterior(pos);
  updateHudHidden(hud,!inMetroNow);
  if(inMetroNow!==lastInMetroState){lastInMetroState=inMetroNow;document.body.classList?.toggle('in-metro',inMetroNow);}
  if(inMetroNow){
   const s=metroStationAt(pos),state=s&&stations[stationIndex(s)];
   const hall=state&&(state.sharedConcourse?'换乘站厅 · 沿绿色2号线 / 黄色出口牌返回原站厅，刷出站闸机后上地面；这里没有独立出站闸机':scan?.s===state?'背包正在安检，请等 3 秒':state.gatePass?'闸机已开 · 沿绿色箭头走过通道':metroPaidHall(state,pos.x,pos.z)?'付费区 · 下扶梯去 '+(state.platformLabel??'B2')+'；出站先到闸机按 V 刷出站票':!state.checked?'① 非付费区 · 到「背包安检」机器旁 V 放包':!state.paid?'② 沿青色地面线到绿色箭头闸机 · V 刷票':'沿绿色箭头通道进闸，再下扶梯去 B2');
   updateHudText(hud,ride?lineNumber+'号线 · '+(trains[ride.index].state.phase==='travel'?'下一站 '+METRO_STATIONS[trains[ride.index].state.next].name:'本站 '+METRO_STATIONS[trains[ride.index].state.station].name)+' · '+(ride.seated?'已坐下 · F 起身':'WASD 走动 · 靠近空座 F 坐下')+' · V 到站下车':s?lineNumber+'号线 '+s.name+' · '+(pos.y>12?'B1站厅\n'+hall:(s.platformLabel??'B2')+'站台 · 开门后靠近车门按 V / 点互动上车'):lineNumber+'号线 · 自动扶梯');
  }
 }
 function safeSavePoint(){if(!ride)return null;const t=trains[ride.index],s=METRO_STATIONS[t.state.phase==='dwell'?t.state.station:ride.from];return {x:s.x+3,y:6,z:s.z-3.5};}
 return {root,staff,stations,trains,surfaceOpenings,addSign:(lines,p,w,h,options)=>{
  const index=root.children.length,sign=stationSign(lines,p.x,p.y,p.z,w,h,options);
  frameNodes(index,config?.signFrame);
  const node=config?.signFrame?root.children.at(-1):sign.mesh;
  if(node){node.updateMatrixWorld(true);node.traverse(o=>{o.matrixAutoUpdate=false;});}
  visuals.register(node);return sign;
 },tick,use,seat,collides,floorAt,trainAtPlatform,suspend,end,isRiding:()=>!!ride,get ride(){return ride;},get clock(){return clock;},safeSavePoint,serialize:()=>({stations:stations.map(s=>({id:s.id,checked:s.checked,paid:s.paid}))}),restore(d){scan=null;ride=null;stations.forEach(s=>{const old=d?.stations?.find(a=>a.id===s.id);s.checked=!!old?.checked;s.paid=s.checked&&!!old?.paid;s.gate=0;s.gatePass=null;if(s.bag)s.bag.visible=false;});}};
}






