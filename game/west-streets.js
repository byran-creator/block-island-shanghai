// Street lengths are compressed to the game map. Each street is defined once
// for paving, map lines, plot clearance, and lane paint.
export function westStreets(westSpine,routeSamples){
 const east=z=>Math.round(westSpine(z));
 return [
  ['west-north-1','北部横街',-274,-116,east(-116),-116,3],
  ['west-north-2','北部联络路',-274,-64,east(-64),-64,3],
  ['west-north-edge','北部西侧纵路',-274,-116,-274,-64,3],
  ['west-north-inner','北部街坊纵路',-124,-116,-124,-64,3],
  ['west-beijing','北京东路西向',-274,14,east(14),14,3],
  ['west-dianchi','滇池路西向',-274,45,east(45),45,3],
  ['west-jiujiang','九江路西向',-274,99,east(99),99,3],
  ['west-edge','浦西西侧纵路',-274,14,-274,191,3],
  ['west-inner','浦西街坊纵路',-209,14,-209,191,3],
  ['west-fuzhou-link','福州路西侧联络',-274,146,-126,146,3],
  ['west-fuzhou','福州路西向',-126,162,east(162),162,3],
  ['west-site-east','新天地东侧纵路',-126,99,-126,192,3],
  ['west-site-south','新天地西侧联络',-274,191,-209,191,3],
  ['west-huaihai','淮海路联络段',-126,192,-38,192,3],
  ['west-yuyuan-link','豫园西北联络路',-38,162,-38,192,3]
 ].map(([id,name,ax,az,bx,bz,width])=>({
  id,name,ax,az,bx,bz,width,westGrid:true,samples:routeSamples([[ax,az],[bx,bz]])
 }));
}
export function westRoadAt(road,x,z,padding=0){
 const reach=road.width+padding;
 return x>=Math.min(road.ax,road.bx)-reach&&x<=Math.max(road.ax,road.bx)+reach&&
  z>=Math.min(road.az,road.bz)-reach&&z<=Math.max(road.az,road.bz)+reach;
}
export function westRoadPlot(roads,plot){
 return roads.some(r=>{
  const reach=r.width+2;
  return plot.x+plot.rx>=Math.min(r.ax,r.bx)-reach&&plot.x-plot.rx<=Math.max(r.ax,r.bx)+reach&&
   plot.z+plot.rz>=Math.min(r.az,r.bz)-reach&&plot.z-plot.rz<=Math.max(r.az,r.bz)+reach;
 });
}
export function buildWestStreets(w,roads){
 for(const r of roads){
  const reach=r.width+2;
  for(let x=Math.min(r.ax,r.bx)-reach;x<=Math.max(r.ax,r.bx)+reach;x++){
   for(let z=Math.min(r.az,r.bz)-reach;z<=Math.max(r.az,r.bz)+reach;z++){
    if(westRoadAt(r,x,z))w.set(x,25,z,3);
    else if(w.get(x,25,z)!==3)w.set(x,25,z,9);
   }
  }
 }
}
