import assert from 'node:assert/strict';
import {Box3,PerspectiveCamera,Scene,Vector3} from '../game/three.module.js';
import {createSimulationInterest,createSimulationStep} from '../game/simulation-interest.js';
import {createLife} from '../game/life.js';

const player=new Vector3(0,26,0),camera=new PerspectiveCamera(72,2.1,.06,270);
const interest=createSimulationInterest(camera,()=>player);
function lookAt(point) {
 camera.position.copy(player).add(new Vector3(0,1.62,0));
 camera.lookAt(point);camera.updateMatrixWorld();
 interest.beginFrame();
}
const front=new Vector3(0,26,-160),behind=new Vector3(0,26,160);
lookAt(front);
assert(interest.seesPoint(new Vector3(0,26,3)),'Interactable actors stay active behind the camera');
assert(interest.seesPoint(front));
assert(!interest.seesPoint(behind));
assert(!interest.seesPoint(new Vector3(0,26,-350)));
const crowd=new Box3().setFromCenterAndSize(behind,new Vector3(10,8,10));
assert(!interest.seesBox(crowd));
lookAt(behind);
assert(interest.seesBox(crowd),'Turning restores the update on the first newly visible frame');
player.set(0,26,151);lookAt(front);
assert(interest.seesBox(crowd),'Teleporting near a crowd wakes it regardless of camera direction');
const slow=createSimulationStep(.2,.1);
assert.equal(Array.from({length:60},()=>slow(1/60,false)).filter(Boolean).length,5);
for(let i=0;i<5;i++)assert.equal(slow(.02,false),0);
assert.equal(slow(.017,true),.017,'Return to view uses normal dt and drops pending distant time');
assert.equal(slow(.11,false),0,'No backlog survives waking up');
assert.equal(slow(.1,false),.1,'A crowd step cannot exceed the ordinary slow-frame limit');
const staggered=createSimulationStep(.2,.2,.15);
assert.equal(staggered(.05,false),.2);
assert.equal(staggered(0,false),0);

const previousDocument=globalThis.document,nodes=new Map();
const element=()=>({children:[],appendChild(){},addEventListener(){},classList:{toggle(){}},getContext:()=>({fillRect(){},fillText(){}})});
globalThis.document={createElement:element,getElementById:id=>{
 if(!nodes.has(id))nodes.set(id,element());
 return nodes.get(id);
}};
try{
 const scene=new Scene(),world={surfaceAt:()=>26,protected:()=>false,get:(_x,y)=>y<26?1:0};
 let observed=true,collisionChecks=0;
 const life=createLife({
  scene,world,simulationInterest:{seesPoint:()=>observed},
  blocked:()=>{collisionChecks++;return false;},getPos:()=>player,getDirection:()=>front,
  notify(){},pause(){},resume(){},onMode(){},onHeld(){},onDeath(){},setDay(){},onProgress(){}
 });
 const motion=life.profileSubjects[0][0];
 for(let i=0;i<60;i++)motion.land(1/60);
 const nearChecks=collisionChecks;
 observed=false;collisionChecks=0;
 for(let i=0;i<60;i++)motion.land(1/60);
 const farChecks=collisionChecks;
 assert(nearChecks>0&&farChecks>0&&farChecks<nearChecks*.15);
 observed=true;collisionChecks=0;motion.land(1/60);
 assert(collisionChecks>0,'Land collision work resumes immediately when observed again');
 const turtle=scene.children.find(object=>object.position.y===12&&object.position.x===263&&object.position.z===278);
 assert(turtle,'Marine poses are initialized even before the first visible update');
 observed=false;life.state.elapsed=20;motion.water();
 assert.deepEqual(turtle.position.toArray(),[263,12,278]);
 observed=true;motion.water();
 assert.deepEqual(turtle.position.toArray(),[263+Math.sin(20*.14)*4,12+Math.sin(20*.14*1.6)*.6,275+Math.cos(20*.14)*3]);
 console.log(JSON.stringify({nearChecks,farChecks}));
}finally{globalThis.document=previousDocument;}
console.log('PASS: full-rate proximity and frustum, immediate wake and bounded staggered steps, reduced land collision work, and analytic marine wake.');
