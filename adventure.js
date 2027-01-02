import {PEARL_DECK} from './pearl-observation-layout.js';
import {createPearlObservation} from './pearl-observation.js';
import {createWorldCaption} from './world-caption.js';
import {METRO_MAP_ROUTES} from './metro-map-routes.js';
import {yuyuanWalkRoute} from './yuyuan-access.js';
import {drawQuestTarget} from './quest-guidance.js';
import {drawMapPlayer} from './map-heading.js';
import {layoutCityMapLabels,drawCityMapLabels} from './city-map-labels.js';
import {MAP_WATER_COLOR,mapBackgroundPixels} from './map-background.js';
import * as THREE from './three.module.js';
import {SIZE,DEPTH,WORLD_MIN,WORLD_MIN_Z,WORLD_MAX,BLOCKS,LANDMARKS,COURSE,COURSES,courseById,WORLD_SHIFT,WATER_LEVEL,CRYSTALS,CITY,overlaps} from './world.js';
import {AdventureState} from './adventure-state.js';
import {BUND_BUILDINGS} from './bund.js';
import {ROADS,roadX} from './city-layout.js';
import {SHOW_VIEW} from './drone-show.js';
import {createPearlShow} from './pearl-show.js';
import {TRAVEL_POINTS,mapPosition,mapHit,MAP_VIEW_MIN_Z,MAP_VIEW_DEPTH} from './map-travel.js';
import {expoBank} from './expo-layout.js';
import {createCityMapViewport} from './city-map-viewport.js';
import {YUYUAN_BUILDINGS,YUYUAN_SHIFT,WATER_GALLERY_BENDS,WATER_CORRIDOR} from './yuyuan-layout.js';
const $=id=>document.getElementById(id);
export function createAdventure({scene,world,notify,beep,teleport,setFlying,getFlying,pause,resume,burst,setNight,lookAt=()=>{},onProgress=()=>{},fastTravel=teleport,getQuestTarget=()=>null,getYaw=()=>0,grantPearlSnack=()=>{}}){
 const pearlObs=createPearlObservation(scene);pearlObs.root.visible=false;
 const state=new AdventureState(),crystals=[],markers=[],show=createPearlShow(scene);
 const gemGeo=new THREE.OctahedronGeometry(.43),beamGeo=new THREE.CylinderGeometry(.1,.1,6,6);
 let currentPos={...LANDMARKS.bund},lastPaint=0,lastSpring=-10,fireworkTime=0,wasComplete=false,currentPrompt='',panel=null;
 const poster=document.createElement('canvas');poster.width=1024;poster.height=448;const pc=poster.getContext('2d');
 const posterTexture=new THREE.CanvasTexture(poster);posterTexture.colorSpace=THREE.SRGBColorSpace;
 const wall=new THREE.Mesh(new THREE.PlaneGeometry(9.7,4.25),new THREE.MeshBasicMaterial({map:posterTexture}));wall.position.set(92.5,12.65+WORLD_SHIFT,326.015);wall.userData.panel=true;wall.updateMatrix();wall.matrixAutoUpdate=false;scene.add(wall);
 function preset(name,context=pc){const isMascot=name==='hubaolong'||name==='nailong';const w=context.canvas.width,h=context.canvas.height;context.fillStyle=name==='chatgpt'?'#102f2c':isMascot?'#3c254f':'#122f55';context.fillRect(0,0,w,h);context.fillStyle=isMascot?'#ffe472':'#baffb7';context.fillRect(w*.055,h*.12,w*.013,h*.74);context.textAlign='left';context.font=`bold ${w*.028}px sans-serif`;context.fillText('BLOCK ISLAND / 创意补给站',w*.1,h*.23);context.font=`bold ${w*.095}px sans-serif`;context.fillText(name==='chatgpt'?'ChatGPT':isMascot?'沪宝龙出没！':'HELLO, SHANGHAI',w*.1,h*.49);context.font=`bold ${w*.031}px sans-serif`;context.fillText(name==='chatgpt'?'把想象，变成你的世界。':isMascot?'今天也要开开心心。':'下一站，云端见。',w*.1,h*.7);context.font=`${w*.018}px sans-serif`;context.fillStyle='#ffffffb0';context.fillText('按 B 拿起喷漆 · 留下你的灵感',w*.1,h*.86);if(context===pc)posterTexture.needsUpdate=true;}
 preset('chatgpt');
 function sign(text,x,y,z,color='#d5fd87',scale=3.8){const s=createWorldCaption(text,{color,width:scale});s.position.set(x,y+WORLD_SHIFT,z);s.updateMatrix();s.matrixAutoUpdate=false;scene.add(s);markers.push(s);return s;}
 sign('东方明珠 · V 乘观光电梯',126,13.3,53,'#ffb9db',5);sign('观景层 · 电梯与沪上小食',126,57.3,41.3,'#ffb9db',2.5);sign('← 南京路步行街 · 跨年灯海与叮当车',28,13.5,66.5,'#ffe082',5.2);sign('涂鸦街 · B 开始创作',92,17,325,'#c4f77c',4.6);for(const c of COURSES)sign(c.name+' · V 选赛道',c.start.x,c.start.y+3-WORLD_SHIFT,c.start.z,'#a1e8ff',4.8);
 sign('弹跳广场 · 踩上去！',95,13.2,339,'#d5fd87',3.6);sign('森林观景台',63.5,16,339.5,'#d5fd87',3);
 for(const c of CRYSTALS){const group=new THREE.Group();group.position.set(c.x,c.y,c.z);const gem=new THREE.Mesh(gemGeo,new THREE.MeshBasicMaterial({color:c.id==='deck'?'#ff98cb':'#bdff75'}));group.add(gem);const ring=new THREE.Mesh(new THREE.TorusGeometry(.68,.035,5,24),new THREE.MeshBasicMaterial({color:'#ffffdc',transparent:true,opacity:.7}));ring.rotation.x=Math.PI/2;group.add(ring);scene.add(group);crystals.push({data:c,group,gem});}
 const minimap=$('minimap'),mc=minimap.getContext('2d'),mapBg=document.createElement('canvas');mapBg.width=SIZE;mapBg.height=DEPTH;const bg=mapBg.getContext('2d');
 const largeMap=$('large-map');
 for(const canvas of [minimap,largeMap]){canvas.height=Math.round(canvas.width*MAP_VIEW_DEPTH/SIZE);canvas.style?.setProperty('--city-map-ratio',String(SIZE/MAP_VIEW_DEPTH));}
 const mapViewport=createCityMapViewport(largeMap.parentElement,largeMap,()=>document.body.classList.contains('force-landscape'));
 let cityMapLabels;
 if(bg?.createImageData){
  const imgData=bg.createImageData(SIZE,DEPTH);mapBackgroundPixels(world,imgData.data);
  bg.putImageData(imgData,0,0);
 }else{
  for(let x=WORLD_MIN;x<WORLD_MAX;x++)for(let z=WORLD_MIN_Z;z<WORLD_MAX;z++){const y=world.ground(x,z),id=world.get(x,y-1,z);bg.fillStyle=y<WATER_LEVEL?MAP_WATER_COLOR:id===5?'#315b40':BLOCKS[id]?.color??'#46874e';bg.fillRect(x-WORLD_MIN,z-WORLD_MIN_Z,1,1)}
 }
 function drawExpoPath(context,toPixel,toZ){
  context.strokeStyle='#97dfab';context.lineWidth=2;context.beginPath();
  for(let z=174;z<=357;z++){
   const x=toPixel(expoBank(z)+2),y=toZ(z);
   if(z===174)context.moveTo(x,y);else context.lineTo(x,y);
  }
  context.stroke();
 }
 function drawYuyuanMapOverlay(context,s,m,mz){
  context.lineWidth=Math.max(.6,s*.45);context.strokeStyle='#69747a';
  for(const b of YUYUAN_BUILDINGS){
   const rx=m(b.x-b.rx),rz=mz(b.z+YUYUAN_SHIFT-b.rz),rw=Math.max(1.5,b.rx*2*s),rh=Math.max(1.5,b.rz*2*s);
   context.fillStyle=b.id==='huxinting'?'#8c4738':b.historic?'#4d3c34':'#3d464c';
   context.fillRect(rx,rz,rw,rh);
   if(rw>=3&&rh>=3)context.strokeRect(rx,rz,rw,rh);
  }
  context.strokeStyle='#d6ccb6';context.lineWidth=Math.max(1.2,s*2.2);context.beginPath();context.moveTo(m(-30),mz(211+YUYUAN_SHIFT));context.lineTo(m(3),mz(211+YUYUAN_SHIFT));context.stroke();
  context.strokeStyle='#a3784c';context.beginPath();WATER_GALLERY_BENDS.forEach((p,i)=>i?context.lineTo(m(p[0]),mz(p[1]+YUYUAN_SHIFT)):context.moveTo(m(p[0]),mz(p[1]+YUYUAN_SHIFT)));context.stroke();
  context.strokeStyle='#9c7954';context.lineWidth=Math.max(1.2,s*2);context.beginPath();context.moveTo(m(WATER_CORRIDOR.x),mz(WATER_CORRIDOR.z1+YUYUAN_SHIFT));context.lineTo(m(WATER_CORRIDOR.x),mz(WATER_CORRIDOR.z2+YUYUAN_SHIFT));context.stroke();
 }
 function drawMap(canvas,context,pos){const s=canvas.width/SIZE,m=v=>(v-WORLD_MIN)*s,mz=v=>(v-MAP_VIEW_MIN_Z)*s;context.imageSmoothingEnabled=false;context.fillStyle=MAP_WATER_COLOR;context.fillRect(0,0,canvas.width,canvas.height);context.drawImage(mapBg,0,MAP_VIEW_MIN_Z-WORLD_MIN_Z,SIZE,MAP_VIEW_DEPTH,0,0,canvas.width,canvas.height);drawYuyuanMapOverlay(context,s,m,mz);context.lineWidth=Math.max(.8,s*3);context.strokeStyle='#4b6779';for(const road of ROADS){context.beginPath();if(road.westGrid){context.moveTo(m(road.ax),mz(road.az));context.lineTo(m(road.bx),mz(road.bz));context.stroke();continue;}road.samples.forEach((p,i)=>i?context.lineTo(m(p.x),mz(p.z)):context.moveTo(m(p.x),mz(p.z)));context.stroke();}for(const [color,route] of METRO_MAP_ROUTES){context.strokeStyle=color;context.beginPath();route.forEach((p,i)=>i?context.lineTo(m(p.x),mz(p.z)):context.moveTo(m(p.x),mz(p.z)));context.stroke();}context.strokeStyle='#c5ae7b';context.beginPath();yuyuanWalkRoute(world).forEach((p,i)=>i?context.lineTo(m(p[0]),mz(p[1])):context.moveTo(m(p[0]),mz(p[1])));context.stroke();context.strokeStyle='#e5b85a';context.lineWidth=Math.max(1,s*5);context.beginPath();context.moveTo(m(-188),mz(66));context.lineTo(m(roadX(66)-4),mz(66));context.stroke();for(const [key,l] of Object.entries(LANDMARKS)){if(['deck','skyGarden','skyDeck','jinmaoDeck','swfcDeck'].includes(key))continue;context.fillStyle=key==='tower'?'#ff76ae':'#ffffff';context.fillRect(m(l.x)-2,mz(l.z)-2,4,4)}for(const b of BUND_BUILDINGS){context.fillStyle='#ffdc8d';context.fillRect(m(b.x)-2,mz(b.z)-2,4,4);}for(const c of CRYSTALS)if(!state.collected.has(c.id)){context.fillStyle=c.requires&&!state.painted?'#798687':'#d8ff83';context.beginPath();context.arc(m(c.x),mz(c.z),2.6,0,Math.PI*2);context.fill();}if(canvas.width>=400){drawExpoPath(context,m,mz);cityMapLabels??=layoutCityMapLabels(context,m,canvas.width,mz,canvas.height);drawCityMapLabels(context,cityMapLabels);}if(canvas.width>=400){for(const p of TRAVEL_POINTS){const q=mapPosition(p,canvas.width);context.fillStyle='#72e5e5';context.strokeStyle='#102e3b';context.lineWidth=2.5;context.beginPath();context.arc(q.x,q.y,7,0,Math.PI*2);context.fill();context.stroke();}}drawQuestTarget(context,getQuestTarget(),canvas.width,WORLD_MIN,SIZE,pos,false,MAP_VIEW_MIN_Z,canvas.height);drawMapPlayer(context,pos,getYaw(),canvas.width,WORLD_MIN,SIZE,MAP_VIEW_MIN_Z,canvas.height);}
 function hud(){
  $('quest-count').textContent=`${state.collected.size} / 5`;$('quest-fill').style.width=`${state.collected.size*20}%`;
  $('quest-title').textContent=state.completed?'明珠已经点亮！':'寻找 5 枚灵感晶体';
  $('quest-description').textContent=state.completed?'按 K，欣赏明珠烟花灯光秀。':!state.painted?'沪宝龙的委托：收集晶体，让明珠亮起来。':'涂鸦之光已出现，去探索森林、跑道和云端。';
  for(const c of CRYSTALS){const row=$('gem-'+c.id);row.textContent=`${state.collected.has(c.id)?'✓':'◇'} ${c.name}`;row.classList.toggle('done',state.collected.has(c.id));}
  $('race-status').classList.toggle('visible',!!state.race);const rc=courseById(state.race?.course);$('race-status').textContent=state.race?`${rc.name} ${state.race.time.toFixed(1)} s · 检查点 ${state.race.checkpoint+1} / ${rc.platforms.length} · V 退出`:'';
  $('show-status').textContent=show.active?'无人机 + 聚光灯 · '+show.drones.phase:'K 烟花 + 无人机 + 陆家嘴灯光秀';$('best-time').textContent=state.best===null?'尚未完成':`${state.best.toFixed(2)} 秒`;
  const mapGoal=getQuestTarget(),mapGuide=$('map-current-quest');if(mapGuide){mapGuide.hidden=!mapGoal;mapGuide.textContent=mapGoal?'◆ '+mapGoal.label+' · 距你 '+Math.round(Math.hypot(mapGoal.x-currentPos.x,mapGoal.z-currentPos.z))+' 格\n'+mapGoal.instruction:'';}
  const caption=$('minimap-caption'),captionText=mapGoal?'蓝：我 · 黄：目标':'点击地图 / M';if(caption&&caption.textContent!==captionText)caption.textContent=captionText;drawMap(minimap,mc,currentPos);if(panel==='map-dialog')drawMap(largeMap,largeMap.getContext('2d'),currentPos);
 }
 function near(p,r=3){return Math.hypot(currentPos.x-p.x,currentPos.z-p.z)<r&&Math.abs(currentPos.y-p.y)<3}
 function getPrompt(){if(state.race)return 'V 退出跑酷 · 空格跳跃 · 落下会回到检查点';if(near(PEARL_DECK.snacks,1.3))return state.pearlSnackClaimed?'V 看看沪上小食':'V 领取沪上糕点';if(near(LANDMARKS.deck,1.1))return 'V 乘电梯返回地面';if(near(LANDMARKS.tower,3.5))return 'V 乘观光电梯 · K 烟花灯光秀';if(COURSES.some(c=>near(c.start,4)))return 'V 选择赛道 · 转弯、窄台和高低跳跃';if(near(LANDMARKS.gallery,5))return 'B 在墙上涂鸦 · 解锁涂鸦之光';return '';}
 function cancelRace(){if(state.race){const flying=state.race.previousFlying;const start=courseById(state.race.course).start;state.race=null;teleport(start);setFlying(flying);hud();notify('已退出跑酷，可以继续自由探索。')}}
 function use(){if(state.race){cancelRace();return true;}if(near(PEARL_DECK.snacks,1.3)){if(state.pearlSnackClaimed)notify('沪上小食铺 · 愿这份甜味陪你看风景。');else{grantPearlSnack();state.pearlSnackClaimed=true;onProgress();notify('获得一份沪上糕点，已放入背包食物。');}return true;}if(near(LANDMARKS.deck,1.1)){teleport(LANDMARKS.tower);return true;}if(near(LANDMARKS.tower,3.5)){teleport(LANDMARKS.deck);state.towerVisited=true;onProgress();notify('欢迎来到玻璃观景层！环顾浦江，找找云端之光。');return true;}if(COURSES.some(c=>near(c.start,4))){open('race-dialog');return true;}return false;}
 function open(id){if(panel)return;pause();panel=id;$(id).showModal();if(id==='paint-dialog'){const dc=$('paint-canvas').getContext('2d');dc.drawImage(poster,0,0,1024,448);}hud();}
 function close(){if(!panel)return;$(panel).close();panel=null;resume();}
 function paint(){if(near(LANDMARKS.gallery,6))open('paint-dialog');else notify('先到涂鸦街的白墙旁，再按 B。地图上的粉色墙标记就是它。');}
 function map(){if(panel)return;open('map-dialog');mapViewport.reset();$('map-dialog').querySelector('.map-sidebar-body')?.scrollTo(0,0);}
 function travel(p){if(state.race){notify('跑酷中不能传送；按 V 退出挑战后再使用。');return;}if(fastTravel(p)!==false){close();hud();notify('已传送到'+p.name);}}
 for(const p of TRAVEL_POINTS){const button=document.createElement('button');button.textContent=p.name;button.dataset.destination=p.id;button.onclick=()=>travel(p);$('map-destinations').appendChild(button);}
 largeMap.addEventListener('click',event=>{
  const hit=mapViewport.point(event);
  if(!hit)return;
  const goal=getQuestTarget();
  if(goal){
   const point=mapPosition(goal,largeMap.width);
   if(Math.hypot(hit.x-point.x,hit.y-point.y)<hit.radius){notify(goal.label+'：'+goal.instruction);return;}
  }
  const destination=mapHit(hit.x,hit.y,largeMap.width,hit.radius);
  if(destination)travel(destination);
 });
 for(const c of COURSES){const b=document.createElement('button');b.className='recipe-card';b.textContent=c.name+' · '+c.platforms.length+' 关 · '+c.description;b.onclick=()=>{close();state.startRace(getFlying(),c.id);setFlying(false);teleport(c.start);hud();notify(c.name+'开始！'+(c.sprint?'Shift 冲刺，':'')+'空格跳跃；落下回检查点。')};$('race-options').appendChild(b);}
 const paintCanvas=$('paint-canvas'),dc=paintCanvas.getContext('2d');let drawing=false,ink='#c4ff78',prev=null;dc.lineCap='round';dc.lineJoin='round';
 function paintPoint(e){const r=paintCanvas.getBoundingClientRect();return {x:(e.clientX-r.left)/r.width*1024,y:(e.clientY-r.top)/r.height*448}}
 paintCanvas.addEventListener('pointerdown',e=>{drawing=true;prev=paintPoint(e);paintCanvas.setPointerCapture(e.pointerId);dc.fillStyle=ink;dc.beginPath();dc.arc(prev.x,prev.y,Number($('brush-size').value)/2,0,Math.PI*2);dc.fill();});
 paintCanvas.addEventListener('pointermove',e=>{if(!drawing)return;const p=paintPoint(e);dc.strokeStyle=ink;dc.lineWidth=Number($('brush-size').value);dc.lineCap='round';dc.beginPath();dc.moveTo(prev.x,prev.y);dc.lineTo(p.x,p.y);dc.stroke();prev=p});for(const type of ['pointerup','pointercancel','lostpointercapture'])paintCanvas.addEventListener(type,()=>drawing=false);
 for(const b of document.querySelectorAll('[data-ink]'))b.onclick=()=>{ink=b.dataset.ink;document.querySelectorAll('[data-ink]').forEach(x=>x.classList.toggle('chosen',x===b))};
 for(const b of document.querySelectorAll('[data-preset]'))b.onclick=()=>preset(b.dataset.preset,dc);
 $('paint-clear').onclick=()=>{dc.fillStyle='#102f2c';dc.fillRect(0,0,1024,448)};
 $('paint-apply').onclick=()=>{pc.drawImage(paintCanvas,0,0);posterTexture.needsUpdate=true;state.painted=true;onProgress();beep(1);close();notify('涂鸦上墙！附近出现了一枚灵感晶体。');hud()};
 document.querySelectorAll('[data-close-panel]').forEach(b=>b.onclick=close);for(const id of ['paint-dialog','map-dialog','race-dialog'])$(id).addEventListener('cancel',e=>{e.preventDefault();close()});
 function launch(view=false){if(view){cancelRace();resume();teleport(SHOW_VIEW);setFlying(false);}setNight();show.start();state.showWatched=true;onProgress();notify('42 秒跨年烟花秀开启！欣赏「新年快乐」无人机与烟花，看完可向西走或按 M 传送南京路步行街。');}
 const worldPromptEl=$('world-prompt');let lastWorldPrompt=null,showWasActive=false;
 function tick(dt,pos,time,night=false,duskFactor=0){show.tick(dt,night,time,duskFactor);if(showWasActive&&!show.active)notify('外滩烟花秀落幕 ✨ 向西直走或点地图（按 M）传送「南京路步行街」，逛跨年灯海与叮当车！');showWasActive=show.active;currentPos=pos;pearlObs.root.visible=pos.y>=67&&pos.y<=75&&Math.hypot(pos.x-PEARL_DECK.x,pos.z-PEARL_DECK.z)<10;for(const c of crystals){c.group.visible=state.available(c.data);c.group.position.y=c.data.y+Math.sin(time*2+c.data.x)*.18;c.gem.rotation.y=time;c.gem.rotation.z=time*.4;}
  for(const c of state.collectAt(pos)){burst({x:c.x,y:c.y,z:c.z},'#dbff8c',15);beep(1);onProgress();notify(`获得「${c.name}」 · ${state.collected.size} / 5`);hud()}
  if(state.completed&&!wasComplete){wasComplete=true;launch();}
  const race=state.stepRace(dt,pos);if(race?.type==='fall'){teleport(race.point);notify('回到检查点，继续挑战！计时仍在进行。');}if(race?.type==='finish'){setFlying(race.restoreFlight);onProgress();notify(`跑酷完成！${race.time.toFixed(2)} 秒 · 最佳 ${state.bestTimes[race.course].toFixed(2)} 秒`);burst({x:pos.x,y:pos.y+1,z:pos.z},'#9ff4ff',20)}
  if(near(LANDMARKS.spring,1.5)&&pos.y<10.25+WORLD_SHIFT&&time-lastSpring>1.2){lastSpring=time;return {bounce:15};}
  currentPrompt=getPrompt();if(currentPrompt!==lastWorldPrompt){lastWorldPrompt=currentPrompt;const wp=worldPromptEl??$('world-prompt');if(wp){wp.textContent=currentPrompt;wp.classList.toggle('visible',!!currentPrompt);}}
  lastPaint+=dt;if(lastPaint>.25){lastPaint=0;hud()}
  return null;
 }
 function restore(data){state.restore(data?.state);wasComplete=state.completed;if(typeof data?.poster==='string'&&data.poster.startsWith('data:image/png;base64,')&&data.poster.length<1500000){const img=new Image();img.onload=()=>{pc.drawImage(img,0,0,1024,448);posterTexture.needsUpdate=true};img.src=data.poster;}hud()}
 function serialize(){return {state:state.serialize(),poster:poster.toDataURL('image/png')}}
 $('show-button').onclick=()=>launch(true);hud();return {show,tick,use,paint,map,close,cancelRace,launch,state,serialize,restore,isShowActive:()=>show.active,isPanelOpen:()=>!!panel};
}
