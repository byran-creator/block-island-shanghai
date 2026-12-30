// Original single-stroke glyphs. Fixed paths avoid missing CJK fonts on mobile.
const CHINESE=[
 // 新
 [[[7,2],[7,5]],[[2,5],[12,5]],[[4,6],[5,9]],[[10,6],[9,9]],[[1,10],[13,10]],[[2,14],[12,14]],[[7,10],[7,22]],[[7,14],[2,20]],[[7,15],[12,19]],[[22,3],[15,6]],[[15,6],[15,15],[13,22]],[[15,11],[23,11]],[[20,11],[20,23]]],
 // 年
 [[[8,2],[3,10]],[[7,6],[21,6]],[[5,12],[20,12]],[[7,12],[7,17]],[[2,17],[22,17]],[[13,6],[13,23]]],
 // 快
 [[[2,9],[1,14]],[[5,2],[5,23]],[[6,8],[8,11]],[[10,7],[20,7],[20,13]],[[9,13],[23,13]],[[15,2],[15,13],[10,23]],[[15,13],[23,23]]],
 // 乐
 [[[19,3],[5,6]],[[5,6],[5,12],[21,12]],[[13,6],[13,22],[10,21]],[[8,15],[3,21]],[[17,15],[22,21]]]
];
const ENGLISH=[
 [[[1,2],[4,22],[9,10],[14,22],[17,2]]], // W
 [[[16,2],[3,2],[3,22],[16,22]],[[3,12],[13,12]]], // E
 [[[3,2],[3,22],[16,22]]], // L
 [[[17,4],[13,2],[6,2],[2,6],[2,18],[6,22],[13,22],[17,20]]], // C
 [[[6,2],[13,2],[17,6],[17,18],[13,22],[6,22],[2,18],[2,6],[6,2]]], // O
 [[[2,22],[2,2],[9,13],[16,2],[16,22]]], // M
 [[[16,2],[3,2],[3,22],[16,22]],[[3,12],[13,12]]] // E
];
export const DRONE_COUNT=336;
function pointsOnGlyph(strokes,count){
 const segments=[];let total=0;for(const stroke of strokes)for(let i=1;i<stroke.length;i++){const a=stroke[i-1],b=stroke[i],len=Math.hypot(b[0]-a[0],b[1]-a[1]);if(len){segments.push({a,b,len,start:total});total+=len;}}
 const points=[];for(let i=0;i<count;i++){const d=(i+.5)*total/count;let j=0;while(j+1<segments.length&&segments[j].start+segments[j].len<d)j++;const s=segments[j],t=(d-s.start)/s.len;points.push([s.a[0]+(s.b[0]-s.a[0])*t,s.a[1]+(s.b[1]-s.a[1])*t]);}return points;
}
// Share lights in proportion to stroke length so simple characters are not
// denser than complex ones. The allocation is deterministic on every device.
function allocateByStrokeLength(glyphs,total){
 const lengths=glyphs.map(g=>g.reduce((sum,stroke)=>sum+stroke.slice(1).reduce((n,p,i)=>n+Math.hypot(p[0]-stroke[i][0],p[1]-stroke[i][1]),0),0));
 const sum=lengths.reduce((a,b)=>a+b,0),exact=lengths.map(n=>n*total/sum),counts=exact.map(Math.floor);
 let left=total-counts.reduce((a,b)=>a+b,0);
 const order=exact.map((n,i)=>({i,remainder:n-counts[i]})).sort((a,b)=>b.remainder-a.remainder||a.i-b.i);
 for(let i=0;i<left;i++)counts[order[i].i]++;return counts;
}
export function droneWordTargets(word){
 const chinese=word==='zh';if(!chinese&&word!=='en')throw new Error('Unknown drone lettering');
 const glyphs=chinese?CHINESE:ENGLISH,advance=chinese?32:21,scale=chinese?1.48:1.18,center=(glyphs.length-1)*advance/2;
 const counts=allocateByStrokeLength(glyphs,DRONE_COUNT),points=[];
 glyphs.forEach((glyph,index)=>{for(const [u,v] of pointsOnGlyph(glyph,counts[index]))points.push({z:(index*advance-center+u-(chinese?12:9))*scale,y:(12-v)*scale});});
 return points;
}
