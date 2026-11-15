import * as THREE from './three.module.js';
import {bundStaticGeometry} from './bund-static-batch.js';
import {XINTIANDI} from './xintiandi-layout.js';

export function addXintiandiPlaques(group){
 function board(x,y,z,w,h,lines){
  const canvas=document.createElement('canvas');
  canvas.width=512;canvas.height=Math.round(canvas.width*h/w);
  const c=canvas.getContext('2d'),{width,height}=canvas;
  c.fillStyle='#26302f';c.fillRect(0,0,width,height);
  c.strokeStyle='#947b59';c.lineWidth=3;c.strokeRect(4,4,width-8,height-8);
  c.textAlign='center';c.textBaseline='middle';
  for(const [i,line] of lines.entries()){
   c.font=`600 ${Math.min(45,height/(lines.length+.5))}px "Microsoft YaHei",sans-serif`;
   c.fillStyle=i===0?'#f0deba':'#e0d8c7';
   c.fillText(line,width/2,(i+.5)*height/lines.length,width-34);
  }
  const map=new THREE.CanvasTexture(canvas);map.colorSpace=THREE.SRGBColorSpace;
  const plaque=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map}));
  plaque.position.set(x,y,z);plaque.userData.panel=true;group.add(plaque);
 }
 const {entryX,frontZ,doors}=XINTIANDI.facade;
 board(entryX+.5,30.5,frontZ+2.014,4.6,.72,['中共一大会址']);
 board(-158.5,28.25,166.016,7.5,1.65,['兴业路76号 · 树德里','1921年7月，中共一大在这里开幕。']);
 const ring=new THREE.TorusGeometry(.14,.026,5,12),brass=new THREE.MeshLambertMaterial({color:'#ac8d56'});
 const handles=[];
 for(const x of doors){
  if(x===entryX)continue;
  for(const offset of [-.29,.29]){
   const handle=new THREE.Mesh(ring,brass);
   handle.position.set(x+.5+offset,27.44,frontZ+1.045);
   handle.updateMatrixWorld();handles.push(handle);
  }
 }
 group.add(new THREE.Mesh(bundStaticGeometry(handles),brass));ring.dispose();
}
