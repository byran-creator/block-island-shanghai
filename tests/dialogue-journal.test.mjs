import assert from 'node:assert/strict';
import * as THREE from '../game/three.module.js';
import {createNpcGuides} from '../game/npc-guides.js';
import {createWukangShopkeepers} from '../game/wukang-street-life.js';
import {createQuestJournal} from '../game/quest-journal.js';
import {JOURNEY_CHAPTERS} from '../game/shanghai-journey-state.js';
const previous=globalThis.document,nodes=new Map(),classes=new Set();
const node=()=>({children:[],style:{},attrs:{},events:{},classList:{contains:x=>classes.has(x),add(...x){x.forEach(v=>classes.add(v));},remove(...x){x.forEach(v=>classes.delete(v));}},append(...x){this.children.push(...x);},appendChild(x){this.children.push(x);},replaceChildren(...x){this.children=x;},setAttribute(k,v){this.attrs[k]=v;},addEventListener(k,v){this.events[k]=v;},getContext:()=>({fillRect(){},fillText(){},strokeRect(){}}),showModal(){this.open=true;},close(){this.open=false;},focus(){this.focused=true;},querySelector(){return this.children[0];}});
globalThis.document={body:node(),createElement:node,querySelector:()=>null,getElementById:id=>{if(!nodes.has(id))nodes.set(id,node());return nodes.get(id);}};
try{
 const root=new THREE.Group();root.position.set(1,26,0);let paused=0,resumed=0,conversations=[];
 const npc=createNpcGuides({onConversation:e=>conversations.push(e),scene:new THREE.Scene(),world:{},civil:{pedestrians:[],traffic:{officers:[],riders:[],agents:[]}},activity:{tourists:[],vendors:[]},extraPeople:[{root,npcRole:'地铁安检员',guide:{intro:'请先安检。',choices:[['怎么进站？','放包后刷票。']]}}],getPos:()=>({x:0,y:26,z:0}),getVehicles:()=>[],pause(){paused++;},resume(){resumed++;},notify(){}});
 assert(npc.use());assert(classes.has('in-conversation'));assert(nodes.get('npc-dialog').className.includes('conversation-dialog'));const next=nodes.get('npc-dialog').children.find(n=>n.id==='npc-continue');assert(next.focused&&!next.hidden);assert(nodes.get('npc-actions').hidden);next.onclick();assert(!nodes.get('npc-actions').hidden&&next.hidden);nodes.get('npc-actions').children[0].onclick();assert.equal(nodes.get('npc-answer').textContent,'放包后刷票。');assert(nodes.get('npc-actions').hidden&&!next.hidden);assert.equal(next.attrs['aria-label'],'结束本段对话');next.onclick();assert(!npc.isPanelOpen()&&!nodes.get('npc-dialog').open);assert(!classes.has('in-conversation'));assert.equal(paused,1);assert.equal(resumed,1);assert(npc.use());assert.equal(next.attrs['aria-label'],'继续对话，查看话题');next.onclick();assert(!nodes.get('npc-actions').hidden);npc.close();assert.equal(resumed,2);assert.equal(conversations.length,1,'Opening a conversation without finishing a topic does not collect it');assert.equal(conversations[0].topic,'怎么进站？');assert.equal(conversations[0].text,'放包后刷票。');
 const shops=createWukangShopkeepers(),shopScene=new THREE.Scene();
 let inside=shops.people[0].root.position;
 const shopReplies=[];
 const shoppingGuide=createNpcGuides({scene:shopScene,world:{},civil:{pedestrians:[],traffic:{officers:[],riders:[],agents:[]}},activity:{tourists:[],vendors:[]},extraPeople:shops.people,getPos:()=>inside,getVehicles:()=>[],pause(){},resume(){},notify(){},onConversation:reply=>shopReplies.push(reply)});
 assert(!shoppingGuide.use(),'Shopkeepers are hidden until the regional scenery is mounted');
 shops.decorate(shopScene);
 const continueShop=nodes.get('npc-dialog').children.at(-1);
 for(const merchant of shops.people){
  inside=merchant.root.position;
  assert(shoppingGuide.use());
  assert.equal(nodes.get('npc-title').textContent,merchant.npcRole);
  assert.equal(nodes.get('npc-answer').textContent,merchant.guide.intro);
  continueShop.onclick();nodes.get('npc-actions').children[0].onclick();continueShop.onclick();
 }
 assert.equal(new Set(shopReplies.map(r=>r.text)).size,4);
 assert(shopReplies.every(r=>r.district==='wukang'&&r.kind==='shopkeeper'));
 shops.setNear(false);assert(!shoppingGuide.use(),'Leaving the district hides its shopkeepers');
 shops.setNear(true);assert(shoppingGuide.use(),'Returning reuses the installed shopkeepers');shoppingGuide.close();
 let grants=0,actions=[];const journey={phase:'journey',index:0,unlocked:false,tracked:true,complete:false,chapter:JOURNEY_CHAPTERS[0],chapters:JOURNEY_CHAPTERS,goal:{x:1,y:26,z:0,label:'林阿姨',instruction:'走近 V'},reward:'旅行纪念卡'};
 let currentJourney=null;const journal=createQuestJournal({pause(){},resume(){},grant(){grants++;},notify(){},getJourney:()=>currentJourney,onJourneyAction:a=>actions.push(a),getContext:()=>({pos:{x:0,y:26,z:0}})});currentJourney=journey;journal.open();assert(nodes.get('task-open').textContent.includes('新手旅程'));assert(nodes.get('task-detail').children.some(n=>n.textContent===JOURNEY_CHAPTERS[0].title));const filters=nodes.get('task-categories').children;filters.find(n=>n.textContent==='城市').onclick();assert(!nodes.get('task-list').children.some(n=>n.id==='journey-journal'));journal.record({type:'hello'});nodes.get('task-list').children.find(n=>n.children.some(c=>c.textContent==='认识岛上的朋友')).onclick();let buttons=nodes.get('task-detail').children.at(-1).children;buttons.find(n=>n.textContent==='领取奖励').onclick();assert.equal(grants,1);buttons=nodes.get('task-detail').children.at(-1).children;assert(buttons.find(n=>n.textContent==='奖励已领取').disabled);assert.equal(journal.state.claim('hello'),null);
 nodes.get('task-categories').children.find(n=>n.textContent==='主线').onclick();nodes.get('task-detail').children.at(-1).children.find(n=>n.textContent==='继续新手引导').onclick();assert.deepEqual(actions,['track']);assert(!journal.isPanelOpen());const snapshot=journal.serialize();journal.restore(snapshot);assert(journal.state.claimed.has('hello'));
 console.log('PASS: transparent NPC conversation/continue/topics/final-answer-exit/reopen/focus, journal main/city filters, same-save quest claims once, tutorial resume and state restoration.');
}finally{globalThis.document=previous;}
import {readFileSync} from 'node:fs';
const html=readFileSync('game/index.html','utf8');for(const file of ['adventure','quest-journal','npc-guides']){const source=readFileSync('game/'+file+'.js','utf8');for(const m of source.matchAll(/\$\('([^']+)'\)/g)){const id=m[1];if(id==='npc-continue'||id==='journey-journal')continue;assert(html.includes('id="'+id+'"'),file+' needs DOM id '+id);}}
assert(!html.includes('${legacy}'));console.log('PASS: legacy adventure, NPC and quest-journal DOM contracts survive the panel layout change.');
