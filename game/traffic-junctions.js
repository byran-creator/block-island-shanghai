import {roadX,westSpine} from './city-layout.js';
import {vehicleContact} from './vehicle-dynamics.js';
// Reserve shared turns until the current vehicle clears them, preventing two
// vehicle bodies from wedging when different route loops merge.
// Protect both Lujiazui joins and coordinate the overlapping core controls.
// Southern Bund turns are joined through their approach corridors. Separate
// tickets here allowed an exit queue to hold A while its leader waited for B.
export const JUNCTION_POINTS=[[roadX(14),14],[westSpine(14),14],[roadX(206),206],[roadX(238),238],[westSpine(238),238],[(roadX(206)+roadX(238))/2,222],[(roadX(206)+westSpine(238))/2,222],[213,31],[226,12,12,8],[210,12],[282,206],[260,65],[291,22],[210,-8],[167,12],[roadX(-140),-140],[westSpine(-140),-140]];
export function createJunctionControl(points=JUNCTION_POINTS,{getPose}={}){
 const zones=points.map(([x,z,range=14,stop=10])=>({x,z,range,stop,owner:null})),rider=a=>['bicycle','delivery'].includes(a.kind),groups=[];
 // Overlapping reservations share one admission set; a vehicle cannot hold
 // one lock while waiting for another lock in the same connecting bend.
 for(const zone of zones){const touching=groups.filter(g=>g.zones.some(j=>Math.hypot(j.x-zone.x,j.z-zone.z)<Math.max(j.range+zone.stop,zone.range+j.stop)));const group={zones:[zone,...touching.flatMap(g=>g.zones)],owner:null,holders:new Set()};for(const g of touching)groups.splice(groups.indexOf(g),1);groups.push(group);}
 function margin(p,g,field){
  let minimum=Infinity;
  for(const zone of g.zones){
   const distance=Math.hypot(p.x-zone.x,p.z-zone.z);
   minimum=Math.min(minimum,field===undefined?distance:distance-zone[field]);
  }
  return minimum;
 }
 const nearest=(a,g)=>margin(a.root.position,g);
 const paths=new WeakMap(),comparisons=new WeakMap(),pathIndexes=new WeakMap();
 function indexPath(points){let index=pathIndexes.get(points);if(index)return index;let minX=Infinity,maxX=-Infinity,minZ=Infinity,maxZ=-Infinity;for(const p of points){minX=Math.min(minX,p.x);maxX=Math.max(maxX,p.x);minZ=Math.min(minZ,p.z);maxZ=Math.max(maxZ,p.z);}const axis=maxX-minX>maxZ-minZ?'x':'z';index={axis,points:[...points].sort((a,b)=>a[axis]-b[axis])};pathIndexes.set(points,index);return index;}
 function path(a,g){let cache=paths.get(a);if(!cache){cache=new Map();paths.set(a,cache);}const key=(a.detour?Math.floor(a.root.position.x*2)+','+Math.floor(a.root.position.z*2):Math.floor(a.t*2))+':'+a.lane,old=cache.get(g);if(old?.key===key&&old.detour===a.detour)return old.points;const horizon=2*Math.max(...g.zones.map(j=>j.range))+Math.max(...g.zones.flatMap(j=>g.zones.map(k=>Math.hypot(j.x-k.x,j.z-k.z))))+12,points=[];for(let d=-(a.halfLength??1.32);d<=horizon;d+=1.25){const p=getPose(a,d);if(d>0&&margin(p,g,'range')>4&&points.length)break;points.push(p);}cache.set(g,{key,detour:a.detour,points});return points;}
 function compatible(a,b,g){
  const strict=g.zones.every(j=>j.x<160);
  if(a.route&&a.route===b.route&&a.dir===b.dir&&Math.abs(a.lane-b.lane)<.5){const delta=Math.abs(a.t-b.t),gap=Math.min(delta,a.route.lengthMeters-delta);if(gap<40&&Math.cos(a.root.rotation.y-b.root.rotation.y)>.7)return true;}
  const pa=a.root.position,pb=b.root.position,aa=a.root.rotation?.y??0,ba=b.root.rotation?.y??0,dx=pb.x-pa.x,dz=pb.z-pa.z;
  if(!strict&&Math.cos(aa-ba)>.92&&Math.abs(dx*(Math.cos(aa)+Math.cos(ba))-dz*(Math.sin(aa)+Math.sin(ba)))/2<(a.halfWidth??.72)+(b.halfWidth??.72)+.3)return true;
  if(!getPose)return false;
  const ap=path(a,g),bp=path(b,g),probe={halfWidth:(a.halfWidth??.72)+.1,halfLength:(a.halfLength??1.32)+.1,root:a.root},other={halfWidth:(b.halfWidth??.72)+.1,halfLength:(b.halfLength??1.32)+.1,root:{position:null,rotation:{y:0}}};
  // Reuse the result while both cached route footprints are unchanged. Queues
  // can wait for seconds; repeating every footprint pair each update is wasteful.
  let pairs=comparisons.get(g);if(!pairs){pairs=new WeakMap();comparisons.set(g,pairs);}let row=pairs.get(a);if(!row){row=new WeakMap();pairs.set(a,row);}const cached=row.get(b);if(cached?.ap===ap&&cached.bp===bp)return cached.clear;
  // Parallel stream sections use physical following distances; crossing and
  // opposing footprints reserve separate turns. Reject distant pairs cheaply.
  // The exact six-metre distance guard needs only a short interval along the
  // footprint's longer axis, not every point of the entire connected corridor.
  const index=indexPath(bp),axis=index.axis,points=index.points;let clear=true;
  check:for(const p of ap){let low=0,high=points.length;while(low<high){const mid=(low+high)>>1;if(points[mid][axis]<p[axis]-6)low=mid+1;else high=mid;}for(let i=low;i<points.length&&points[i][axis]<=p[axis]+6;i++){const q=points[i];if(Math.abs(p.y-q.y)>1.5||(p.x-q.x)**2+(p.z-q.z)**2>36||!strict&&Math.cos(p.yaw-q.yaw)>.5)continue;other.root.position=q;other.root.rotation.y=q.yaw;if(vehicleContact(probe,p.x,p.y,p.z,p.yaw,other)){clear=false;break check;}}}row.set(b,{ap,bp,clear});return clear;
 }
 const tmpHolders=[],arrivals=[];
 function allHoldersCompatible(candidate,g){for(const b of g.holders)if(!compatible(candidate,b,g))return false;return true;}
 function update(agents){for(let gi=0;gi<groups.length;gi++){
  const g=groups[gi];
  const bund=g.zones.every(j=>j.x<160),sharedBund=bund&&g.zones.length>1,bridgeEnd=g.zones.some(j=>j.x===282&&j.z===206);
  // Bund cyclists already have independent curb-lane admission. They must not
  // inherit a motor-vehicle reservation while stopping for a delivery.
  if(bund)for(const a of g.holders)if(rider(a))g.holders.delete(a);
  // A reservation held by a queue follower must never exclude its leader.
  // Otherwise the owner waits for a front vehicle that is waiting for its ticket.
  tmpHolders.length=0;for(const a of g.holders)tmpHolders.push(a);
  for(let i=0;i<tmpHolders.length;i++){const a=tmpHolders[i],front=a.following;if(front&&!front.yielding&&!(bund&&rider(front))&&front.waitTime>1&&margin(front.root.position,g,'range')<0){g.holders.delete(a);if(!sharedBund||allHoldersCompatible(front,g))g.holders.add(front);g.owner=g.holders.values().next().value??null;for(let zi=0;zi<g.zones.length;zi++)g.zones[zi].owner=g.owner;}}
  // The bridge loop doubles back at its eastern end. Opposite approaches
  // briefly face along the same curve before splitting into their lanes, so
  // parallel-path admission is unsafe here. Reserve the complete bend.
  if(bridgeEnd||bund&&(!sharedBund||!getPose)){
   const j=g.zones[0];if(j.owner&&nearest(j.owner,g)>j.range)j.owner=null;
   if(!j.owner){
    arrivals.length=0;
    for(let i=0;i<agents.length;i++){const a=agents[i];if(!a.yielding&&!a.detour&&(!bund||!rider(a))&&nearest(a,g)<j.range)arrivals.push(a);}
    if(arrivals.length>1)arrivals.sort((a,b)=>(b.waitTime>1||a.waitTime>1?b.waitTime-a.waitTime:0)||nearest(a,g)-nearest(b,g)||a.trafficId-b.trafficId);
    j.owner=arrivals[0]??null;
   }
   g.holders.clear();if(j.owner)g.holders.add(j.owner);g.owner=j.owner;continue;
  }
  for(const a of g.holders)if(margin(a.root.position,g,'range')>0)g.holders.delete(a);
  arrivals.length=0;
  for(let i=0;i<agents.length;i++){const a=agents[i];if(!a.yielding&&!(bund&&rider(a))&&!g.holders.has(a)&&margin(a.root.position,g,'range')<0)arrivals.push(a);}
  if(arrivals.length>1)arrivals.sort((a,b)=>(b.waitTime>1||a.waitTime>1?b.waitTime-a.waitTime:0)||(margin(a.root.position,g,'stop')<0?0:1)-(margin(b.root.position,g,'stop')<0?0:1)||nearest(a,g)-nearest(b,g)||a.trafficId-b.trafficId);
  // Every admitted path must be compatible with EVERY path already admitted.
  // Checking only one owner admits two turns that are mutually conflicting.
  for(let i=0;i<arrivals.length;i++){const a=arrivals[i];if(allHoldersCompatible(a,g))g.holders.add(a);}
  g.owner=g.holders.values().next().value??null;for(let zi=0;zi<g.zones.length;zi++)g.zones[zi].owner=g.owner;
 }}
 function permits(a,p){
  for(const group of groups){
   if(!group.holders.size||group.holders.has(a)||rider(a)&&group.zones.every(j=>j.x<160))continue;
   const destinationMargin=margin(p,group,'stop');
   if(!(destinationMargin>=0||destinationMargin>margin(a.root.position,group,'stop')+.001))return false;
  }
  return true;
 }
 const spawnClear=(p,a)=>a&&rider(a)||zones.every(j=>Math.hypot(p.x-j.x,p.z-j.z)>j.range+1);
 function yieldTo(a,b){for(const g of groups)if(g.holders.has(a)){g.holders.delete(a);if(margin(b.root.position,g,'range')<0&&(!(g.zones.length>1&&g.zones.every(j=>j.x<160))||[...g.holders].every(o=>compatible(b,o,g))))g.holders.add(b);g.owner=g.holders.values().next().value??null;for(const j of g.zones)j.owner=g.owner;}}
 return {update,permits,spawnClear,yieldTo,zones,groups};
}
