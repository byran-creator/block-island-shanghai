import * as THREE from './three.module.js';
import {createNpcNameArt} from './npc-name-art.js';
import {overlaps} from './world.js';

const hud=p=>`X ${Math.round(p.x-40)} · Z ${Math.round(p.z-40)}`;
export function createNpcGuides({scene,world,civil,activity,getPos,getVehicles,pause,resume,notify,lookAt=()=>{},extraPeople=[],onConversation=()=>{}}){
 const $=id=>document.getElementById(id),roles=[],reactions=new Map(),nameArt=createNpcNameArt();let panel=false,replyComplete=false,conversation=null;
 const people=[...extraPeople,...civil.pedestrians.map(p=>({...p,person:true})),...activity.tourists.map(p=>({...p,person:true})),...activity.vendors.map(p=>({...p,person:true})),...civil.traffic.officers.map(p=>({...p,person:true}))];
 const actors=[...people,...civil.traffic.agents];
 const next=document.createElement('button');next.type='button';next.id='npc-continue';next.className='dialogue-continue';next.textContent='继续对话';next.setAttribute?.('aria-label','继续对话，查看话题');next.title='继续对话 · Enter / 空格';$('npc-dialog').appendChild(next);$('npc-dialog').className='game-dialog conversation-dialog';next.onclick=()=>{if(!replyComplete&&$('npc-actions').children.length){$('npc-actions').hidden=false;next.hidden=true;$('npc-actions').querySelector?.('button')?.focus?.();}else close();};
 function role(actor,title,color){
  const texture=nameArt.get(title),canvas=texture.image;
  const tag=new THREE.Sprite(new THREE.SpriteMaterial({map:texture,depthWrite:false}));const height=.25;tag.scale.set(height*canvas.width/canvas.height,height,1);tag.position.y=2.2;tag.userData.npcName=true;actor.root.add(tag);roles.push({actor,title,tag});
 }
 for(const p of people){if(p.npcRole||p.metroRole)role(p,p.npcRole||p.metroRole,'#9ed6ef');else if(p.signal)role(p,'交警','#a5d9ff');else if(p.name)role(p,p.food?'美食商贩':'纪念品商贩','#ffd58a');else if(p.kind==='delivery-walk')role(p,'外卖小哥','#a9ebc0');}
 for(const p of civil.traffic.riders)if(p.kind==='delivery')role(p,'外卖小哥','#a9ebc0');
 function nearest(){
  const p=getPos(),px=p.x,py=p.y,pz=p.z;
  let best=null,bestD2=2.8*2.8;
  for(let i=0;i<roles.length;i++){
   const r=roles[i],ar=r.actor.root;
   if(ar.visible===false)continue;
   const ap=ar.position,dy=ap.y-py;
   if(dy<-2||dy>2)continue;
   const dx=ap.x-px,dz=ap.z-pz,d2=dx*dx+dy*dy+dz*dz;
   if(d2<bestD2){bestD2=d2;best=r;}
  }
  return best;
 }
 function close(resumeGame=true){if(!panel)return;panel=false;$('npc-dialog').close();document.body?.classList.remove('in-dialogue','in-conversation');const done=conversation;conversation=null;if(replyComplete&&done?.answer)onConversation({type:'city-conversation',district:done.actor.district,kind:done.actor.kind,name:done.name,topic:done.topic,text:done.answer});if(resumeGame)resume();}
 function button(title,action){const b=document.createElement('button');b.className='recipe-card';b.textContent=title;b.onclick=()=>{replyComplete=true;action();};$('npc-actions').appendChild(b);}
 function use(){const r=nearest();if(!r)return false;lookAt({x:r.actor.root.position.x,y:r.actor.root.position.y+1.5,z:r.actor.root.position.z});pause();panel=true;replyComplete=false;document.body?.classList.add('in-dialogue','in-conversation');$('npc-title').textContent=r.title;$('npc-actions').replaceChildren();
  const text=s=>{$('npc-answer').textContent=s;$('npc-actions').hidden=true;next.hidden=false;next.setAttribute?.('aria-label',replyComplete?'结束本段对话':'继续对话，查看话题');next.title=(replyComplete?'结束本段对话':'继续对话')+' · Enter / 空格';next.focus?.();};
  conversation={actor:r.actor,name:r.title};
  if(r.actor.guide){text(r.actor.guide.intro);for(const [title,answer]of r.actor.guide.choices)button(title,()=>{conversation.topic=title;conversation.answer=answer;text(answer);});}
  else if(r.actor.signal){text('你好，路口请留意红绿灯，慢行并礼让行人。需要问路吗？');button('自行车和汽车在哪里？',()=>{const v=getVehicles().filter(v=>v.kind==='bicycle'||v.kind==='car').sort((a,b)=>a.root.position.distanceToSquared(getPos())-b.root.position.distanceToSquared(getPos()))[0];text(v?`最近的${v.kind==='bicycle'?'薄荷绿自行车':'黄色汽车'}在 ${hud(v.root.position)}。靠近按 V；1/2/3 调整配速，空格刹车。`:'停车点暂时没有可用车辆。');});button('怎么上公交？',()=>{const bus=civil.traffic.buses.slice().sort((a,b)=>a.root.position.distanceToSquared(getPos())-b.root.position.distanceToSquared(getPos()))[0];text(`找蓝白色公交，路边等它停稳后靠近车门按 V。上车后自动沿线行驶，再按 V 下车。${bus?'最近一辆现在位于 '+hud(bus.root.position)+'。':''}`);});button('路口怎么通行？',()=>text('观察面向你行驶方向的信号灯：绿灯通行，红黄灯停车。W 渐进加速，S 先刹车再倒车；空格急刹。行人会避让，但仍请主动减速。'));}
  else if(r.actor.name){text(r.actor.food?(r.actor.product==='mooncake'?'来一份鲜肉月饼吗？玻璃柜台里的现货买一份少一份，饿了按 Z。':'来一份热乎的生煎包吗？摊上的现货买一份少一份，饿了按 Z。'):'欢迎逛南京路！这里有海派纪念品，也可以问我附近怎么玩。');button('附近有什么好逛的？',()=>text('沿南京路步行街看两侧霓虹店招、广告和摊位；往江边走能到外滩。按 M 可以查看地图并传送到主要景点。'));button(r.actor.indoor?'看看店内柜台':'看看摊位',()=>{close();if(!activity.use())notify('请再靠近售卖柜台按 V。');});}
  else{text('我在送餐。步行街里下车走，外围道路可以骑车。');button('骑车有什么窍门？',()=>text('W 踩踏加速，松开后滑行；A/D 转向，低速更好拐弯。1 慢速、2 巡航、3 快速，空格刹车，V 下车。'));}
  $('npc-dialog').showModal();next.focus?.();return true;
 }
 $('npc-close').onclick=()=>close();$('npc-dialog').addEventListener('cancel',e=>{e.preventDefault();close();});
 function impact(actor,vx,vz,strength){if(!actor?.root||!actor.person)return;let r=reactions.get(actor.root);if(!r){r={actor,offset:new THREE.Vector3(),applied:new THREE.Vector3(),velocity:new THREE.Vector3(),roll:actor.root.rotation.z,time:0};reactions.set(actor.root,r);}r.velocity.set(vx,0,vz).normalize().multiplyScalar(Math.min(1.8,strength*.16));r.time=.65;}
 function beginTick(){for(const [root,r]of reactions){root.position.sub(r.applied);root.rotation.z=r.roll;r.applied.set(0,0,0);}}
 const tmpNext=new THREE.Vector3(),tmpPos=new THREE.Vector3(),guidePromptEl=$('guide-prompt');
 function tick(dt){
  for(const [root,r]of reactions){r.time=Math.max(0,r.time-dt);tmpNext.copy(r.offset).addScaledVector(r.velocity,dt);r.velocity.multiplyScalar(Math.exp(-7*dt));if(!r.time)tmpNext.multiplyScalar(Math.exp(-6*dt));tmpPos.copy(root.position).add(tmpNext);if(!overlaps(world,tmpPos.x,tmpPos.y,tmpPos.z)&&overlaps(world,tmpPos.x,tmpPos.y-.1,tmpPos.z))r.offset.copy(tmpNext);root.position.add(r.offset);r.applied.copy(r.offset);root.rotation.z=r.roll+Math.sin(r.time*22)*Math.min(.18,r.time*.2);if(!r.time&&r.offset.length()<.005){root.position.sub(r.applied);root.rotation.z=r.roll;reactions.delete(root);}}
  const dialogueOpen=panel||document.body?.classList.contains?.('in-conversation'),p=getPos(),px=p.x,py=p.y,pz=p.z;
  let r=null,bestD2=2.8*2.8;
  for(let i=0;i<roles.length;i++){
   const roleEntry=roles[i],ar=roleEntry.actor.root,ap=ar.position;
   const dx=ap.x-px,dy=ap.y-py,dz=ap.z-pz,d=dx*dx+dy*dy+dz*dz;
   roleEntry.tag.visible=!dialogueOpen&&d<14*14&&d>(roleEntry.actor.metroRole?3.5*3.5:1.1*1.1);
   if(ar.visible!==false&&dy>-2&&dy<2&&d<bestD2){bestD2=d;r=roleEntry;}
  }
  const gp=guidePromptEl??$('guide-prompt');
  if(gp){const nextH=dialogueOpen||!r,nextT=r?`V 与${r.title}对话`:'';if(gp.hidden!==nextH)gp.hidden=nextH;if(gp.textContent!==nextT)gp.textContent=nextT;}
 }
 return {actors,roles,use,close,tick,beginTick,impact,isPanelOpen:()=>panel};
}
