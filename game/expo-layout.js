import {riverEastEdge} from './shanghai-map.js';

// Game coordinates, east +x / south +z. Leave the old dive sites and outer bridge in place.
const shore = [[173,216],[234,249],[259,267],[284,289],[308,293],[338,291],[357,299]];
const landEnd = [[235,273],[259,282],[284,300],[300,333],[322,345],[350,344],[357,323]];
function interpolate(points,z) {
 for (let i=1;i<points.length;i++) {
  const [az,ax]=points[i-1], [bz,bx]=points[i];
  if (z<=bz) return Math.round(ax+(bx-ax)*(z-az)/(bz-az));
 }
 return points.at(-1)[1];
}
export function expoBank(z) {
 return z<=234?Math.ceil(riverEastEdge(z))+2:interpolate(shore,z);
}

export const EXPO = {
 palace:{x:325,z:334,rx:16,rz:14,top:54},
 arena:{x:317,z:301,rx:13,rz:10,top:39},
 arrival:{x:329.5,y:26,z:308.5,name:'中华艺术宫 · 世博园',viewTarget:{x:325,y:39,z:334}},
 river:{x:296.5,y:26,z:315.5,name:'世博滨江 · 三道',viewTarget:{x:286,y:25,z:291}},
 bicycle:{x:302.5,z:316.5},
 bounds:{minX:215,maxX:345,minZ:173,maxZ:357},
 signs:[
  [215.5,28.6,174.5,'浦东滨江 · 南行：南浦大桥 / 世博园'],
  [244.5,28.7,218.5,'世博滨江 · 漫步道 / 跑步道 / 骑行道'],
  [298.5,28.6,314.5,'世博园 · 向东：中华艺术宫'],
  [317.5,29,313.5,'梅赛德斯-奔驰文化中心 · 演艺广场'],
  [317.5,30,333.5,'中华艺术宫 · 2010 上海世博会中国馆'],
  [309.5,29,326.5,'世博轴 · 世博源与阳光谷'],
  [319.5,30.3,350.5,'中华艺术宫站 · 地铁 8 号线 · 3号口地面标识']
 ]
};

export function expoChunk(cx,cz,size) {
 const b=EXPO.bounds;
 return (cx+1)*size>b.minX&&cx*size<=b.maxX&&(cz+1)*size>b.minZ&&cz*size<=b.maxZ;
}

export function addExpoLandmarkChunks(desired,point,size) {
 // Existing radius already covers close terrain; prepare complete silhouettes
 // a little farther out, only when approaching the Expo waterfront.
 if(point.z<245||point.x<245)return;
 for(const landmark of [EXPO.arena,EXPO.palace]){
  if(Math.hypot(point.x-landmark.x,point.z-landmark.z)>120)continue;
  for(let x=Math.floor((landmark.x-landmark.rx)/size);x<=Math.floor((landmark.x+landmark.rx)/size);x++){
   for(let z=Math.floor((landmark.z-landmark.rz)/size);z<=Math.floor((landmark.z+landmark.rz)/size);z++)desired.add(x+','+z);
  }
 }
}

export function expoLandSpan(z) {
 if (z<235||z>357) return null;
 const bank=expoBank(z);
 return [bank,Math.max(bank+12,interpolate(landEnd,z))];
}
export const EXPO_SHORE = Array.from({length:123},(_,i)=>expoLandSpan(i+235));
export function expoLand(x,z) {
 const span=EXPO_SHORE[z-235];
 return !!span&&x>=span[0]&&x<=span[1];
}

const inside = (x,z,b,extra=0)=>Math.abs(x-b.x)<=b.rx+extra&&Math.abs(z-b.z)<=b.rz+extra;
export function expoProtected(x,y,z) {
 return y>=25&&z>=235&&z<=357&&
  (x>=expoBank(z)&&x<=expoBank(z)+10||inside(x,z,EXPO.palace,2)||inside(x,z,EXPO.arena,2));
}

// Use the existing terrain atlas. These color multipliers run only while meshing Expo chunks.
const crownRed=[1.15,.43,.45], beamShadow=[.82,.31,.34];
const trackRed=[1.06,.70,.64], cycleGreen=[.61,.91,.87];
export function expoShade(x,y,z,id) {
 if (id===8&&y>=26&&inside(x,z,EXPO.palace)) return y>=40&&y%3===0?beamShadow:crownRed;
 if (id===8&&y===25&&z>=174&&z<=357) {
  const offset=x-expoBank(z);
  if (offset>=4&&offset<=5) return trackRed;
 }
 if (id===3&&y===25&&z>=174&&z<=357) {
  const offset=x-expoBank(z);
  if (offset>=7&&offset<=9) return cycleGreen;
 }
}

function buildPromenade(w) {
 for (let z=174;z<=357;z++) {
  const bank=expoBank(z), prev=expoBank(z-1);
  // Existing waterfront plots pinch the northern approach. Separate the lanes
  // after that approach and the Nanpu underpass, where the full width is clear.
  const width=(z<214?3:10)+Math.max(0,prev-bank);
  for (let offset=0;offset<=width;offset++) {
   const x=bank+offset;
   if (z<=234&&w.get(x,25,z)===0) w.fill(x,21,z,x,24,z,3);
   const paving=offset===0?3:offset<=3?9:offset<=5?8:offset===6||offset===10?1:3;
   w.set(x,25,z,offset===8&&z%7<2?9:paving);
  }
  // Solid parapet, with a continuous footprint around the stepped shoreline.
  const next=expoBank(z+1);
  if (z>=179&&(z<195||z>213)) {
   w.fill(bank,26,z,Math.max(bank,next-1),26,z,9);
   if (z%12===2) {
    w.fill(bank,27,z,bank,28,z,3);
    w.set(bank,29,z,12);
   }
  }
 }
}

function buildPalace(w) {
 const {x,z}=EXPO.palace;
 w.fill(x-17,25,z-17,x+17,25,z+15,9);
 for (const dx of [-7,7]) for (const dz of [-6,6]) {
  w.fill(x+dx-2,26,z+dz-2,x+dx+2,41,z+dz+2,8);
  w.fill(x+dx-2,26,z+dz-2,x+dx+2,26,z+dz+2,3);
 }
 // Four giant piers leave the ground-level plaza open beneath the flying roof.
 // Each successive squared tier adds paired cantilever beams on every face.
 for (const [y,rx,rz] of [[40,9,8],[43,11,10],[46,13,11],[49,15,13],[52,16,14]]) {
  w.fill(x-rx,y,z-rz,x+rx,y+1,z+rz,8);
  for (let dx=-(rx-2);dx<=rx-2;dx+=4) {
   w.fill(x+dx,y+2,z-rz,x+dx+1,y+2,z+rz,8);
  }
  for (let dz=-(rz-2);dz<=rz-2;dz+=4) {
   w.fill(x-rx,y+2,z+dz,x+rx,y+2,z+dz+1,8);
  }
 }
 // Floor inlays lead from the western plaza into the covered courtyard.
 w.fill(x-17,25,z-1,x+7,25,z+1,6);
 for (const dz of [-8,8]) w.fill(x-18,25,z+dz,x+14,25,z+dz,3);
}

function buildArena(w) {
 const {x,z,rx,rz}=EXPO.arena;
 for (const [y,scale,id] of [[26,.78,3],[27,.85,9],[28,.92,9],[29,1,9],[30,1,11],[31,1,11],[32,1,9],[33,.98,9],[34,.92,9],[35,.85,9],[36,.76,9],[37,.63,9],[38,.47,3]]) {
  const a=rx*scale,b=rz*scale;
  for (let dx=-Math.floor(a);dx<=a;dx++) for (let dz=-Math.floor(b);dz<=b;dz++) {
   if ((dx/a)**2+(dz/b)**2<=1) w.set(x+dx,y,z+dz,id);
  }
 }
 // Covered public entrance set back from the plaza.
 w.fill(x-2,26,z+6,x+2,28,z+10,0);
}

function buildAxis(w) {
 for (let z=314;z<=351;z++) w.fill(expoBank(z)+10,25,z,308,25,z,9);
 w.fill(302,25,314,310,25,351,9);
 for (const z of [319,345]) {
  // Open square-sided funnels evoke the glass sunlight valleys without an extra mesh.
  for (let i=0;i<4;i++) {
   const r=1+i, y=26+i*2;
   for (const side of [-1,1]) {
    w.fill(309-r,y,z+side*r,309+r,y+1,z+side*r,11);
    w.fill(309+side*r,y,z-r,309+side*r,y+1,z+r,11);
   }
  }
 }
 // Surface-only station pavilion. Floor-level circulation remains open.
 for (const x of [316,322]) w.fill(x,26,351,x,28,352,9);
 w.fill(316,29,351,322,29,352,11);
 w.fill(315,25,348,323,25,355,9);
 for (const [x,z] of [[305,333],[314,355]]) {
  w.fill(x-2,25,z-2,x+2,25,z+2,9);
  for (const dx of [-2,2]) for (const dz of [-2,2]) w.fill(x+dx,26,z+dz,x+dx,28,z+dz,3);
  w.fill(x-2,29,z-2,x+2,29,z+2,9);
 }
}

function buildPlazaEdge(w) {
 // Low public frontage keeps the arena and the Crown visible above the plaza.
 for (const [x,z,width,depth] of [[333,313,6,4],[328,351,6,3]]) {
  w.fill(x,25,z,x+width,25,z+depth,9);
  w.fill(x,29,z,x+width,29,z+depth,9);
  w.fill(x+1,30,z+1,x+width-1,30,z+depth-1,3);
  for (const dx of [0,width]) {
   w.fill(x+dx,26,z,x+dx,28,z+depth,9);
  }
  w.fill(x,26,z,x+width,28,z,11);
 }
 for (const [x,z] of [[304,327],[304,341],[338,319],[333,319]]) {
  w.fill(x,26,z,x,29,z,4);
  w.fill(x-1,29,z-1,x+1,30,z+1,5);
  w.set(x,31,z,5);
 }
}

export function buildExpo(w) {
 buildPromenade(w);
 // The signposted plaza connects the arena, promenade and museum entrances.
 w.fill(298,25,311,325,25,318,9);
 w.fill(310,25,317,316,25,348,9);
 w.fill(325,25,305,332,25,318,9);
 buildPalace(w);
 buildArena(w);
 buildAxis(w);
 buildPlazaEdge(w);
}
