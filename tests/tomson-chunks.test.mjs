import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';
import {ALL_BUILDINGS} from '../game/city-layout.js';import {CITY,riverWestEdge,riverEastEdge} from '../game/shanghai-map.js';import {CHUNK,LANDMARKS,WORLD_MIN,WORLD_MIN_Z,WORLD_MAX} from '../game/world.js';import {mobileChunkDistances,needsChunkPlan} from '../game/mobile-performance.js';
import {addExpoLandmarkChunks} from '../game/expo-layout.js';
import {addCenturyParkApproachChunks} from '../game/century-park.js';
import {addJinganBackdropChunks} from '../game/jingan-layout.js';
import {addScenicLandmarkChunks} from '../game/scenic-chunks.js';
const source=readFileSync('game/game.js','utf8');
const body=source.match(/function ensureChunks\(point,force=false,immediate=false\)\{([\s\S]*?)\}\r?\n\r?\nawait/)[1];
function planned(point,isMobile,onPriority=()=>{}){
 let desired;
 const bindings={point,isMobile,CHUNK,mobileChunkDistances,needsChunkPlan,ALL_BUILDINGS,CITY,
  LANDMARKS,WORLD_MIN,WORLD_MIN_Z,WORLD_MAX,riverWestEdge,riverEastEdge,
  addExpoLandmarkChunks,addCenturyParkApproachChunks,addJinganBackdropChunks,addScenicLandmarkChunks,updateRegionalSigns(){},chunkWork:{setDesired:keys=>desired=keys,prioritize:onPriority}};
 const run=new Function(...Object.keys(bindings),`const force=false,immediate=false,chunks=new Map();let lastChunkPlan=null;${body}`);
 run(...Object.values(bindings));
 return desired;
}
const tower=ALL_BUILDINGS.find(b=>b.id==='pudong-infill-southeast-2'),keys=new Set();for(let x=Math.floor((tower.x-tower.rx)/16);x<=Math.floor((tower.x+tower.rx)/16);x++)for(let z=Math.floor((tower.z-tower.rz)/16);z<=Math.floor((tower.z+tower.rz)/16);z++)keys.add(x+','+z);
for(const mobile of [true,false]){const desired=planned(LANDMARKS.bund,mobile);assert([...keys].every(k=>desired.has(k)),'Bund skyline must include all Tomson body chunks: mobile='+mobile+' missing='+[...keys].filter(k=>!desired.has(k)));}
assert(![...keys].some(k=>planned({x:-250,z:-250},true).has(k)),'Tomson must not become globally resident');
assert(planned({x:216,z:66},true).has('20,4'),'Lujiazui approach includes the park entrance before the nearby chunk radius reaches it');
const westBackdrop=new Set();
addJinganBackdropChunks(westBackdrop,{x:-301,z:34},CHUNK,4);
assert.equal(westBackdrop.size,12,'The western district has a limited extra prefetch footprint');
assert([...westBackdrop].every(key=>planned({x:-301,z:34},true).has(key)),'The actual chunk planner includes the temple skyline and nearby riverbank');
addJinganBackdropChunks(westBackdrop,LANDMARKS.bund,CHUNK,4);
assert.equal(westBackdrop.size,12,'The Bund does not request any Jing’an backdrop terrain');
let airPriority;
const air=planned({x:-188,y:65,z:-15},true,keys=>{airPriority=keys;});
assert(airPriority?.has('-11,-1'),'The chunk planner keeps terrain immediately around the player in its priority group');
assert(airPriority.has('-21,-3')&&air.has('-21,-3'),'A complete Jing’an footprint is prioritized when flying');
console.log('PASS: real mobile/desktop Bund chunk planning includes complete Tomson body, with far-away resource bounds retained.');
