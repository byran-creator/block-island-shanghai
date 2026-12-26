import * as THREE from './three.module.js';
import {riverCenter,inRiver} from './shanghai-map.js';
import {SHOW_DURATION} from './show-cues.js';

export const FIREWORK_COLORS=['#ffcb66','#fff0c3','#70dfff','#ed8fc7','#ff685f','#acdfb7'];
export const FIREWORK_BARGES=[62,103,144].map(z=>({x:riverCenter(z)-10,y:22.5,z}));
export function fireworksScore(){
 const score=[];
 const shell=(time,barge,height,kind,color,size=1)=>score.push({time,barge,height,kind,color,size});
 for(let t=0;t<6;t+=1.2)for(const barge of [0,1,2])shell(t+barge*.12,barge,0,'fan',0);
 for(let t=2;t<10;t+=2.4)for(const barge of [0,1,2])shell(t+barge*.22,barge,90+barge*16,'chrysanthemum',barge%2,1.1);
 for(let t=10.5;t<21;t+=2.4)for(const barge of [0,1,2])shell(t+barge*.18,barge,104+(barge%2)*28,t%2<1?'ring':'peony',2,1.05);
 for(let t=21;t<31.5;t+=2.7)for(const barge of [0,1,2])shell(t+barge*.24,barge,112+(barge%2)*23,barge===1?'ring':'peony',3,1.1);
 for(let t=31.5;t<39.2;t+=1.8)for(const barge of [0,1,2])shell(t+barge*.15,barge,122+(barge%2)*24,'willow',0,1.25);
 for(const barge of [0,1,2]){shell(37.8+barge*.1,barge,0,'fan',0);shell(37.5+barge*.12,barge,145,'willow',1,1.4);}
 return score.sort((a,b)=>a.time-b.time);
}
export function createHarbourFireworks(scene){
 const root=new THREE.Group();root.name='choreographed-harbour-fireworks';root.userData.sealedHiddenInstances=true;scene.add(root);
 const particles=[],shells=[],score=fireworksScore(),batches=[],capacity=900;let clock=0,cursor=0,running=false,seed=1729;
 const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
 // Six reusable batches keep thousands of trails from becoming thousands of draw calls.
 for(const color of FIREWORK_COLORS){const vertices=capacity*12,positions=new Float32Array(vertices*3),colors=new Float32Array(vertices*3),indices=[];
  for(let i=0;i<vertices;i+=4)indices.push(i,i+1,i+2,i,i+2,i+3);
  const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.BufferAttribute(positions,3).setUsage(THREE.DynamicDrawUsage));geometry.setAttribute('color',new THREE.BufferAttribute(colors,3).setUsage(THREE.DynamicDrawUsage));geometry.setIndex(indices);geometry.setDrawRange(0,0);
  const material=new THREE.MeshBasicMaterial({color,vertexColors:true,transparent:true,opacity:.94,side:THREE.DoubleSide,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}),mesh=new THREE.Mesh(geometry,material);mesh.frustumCulled=false;mesh.visible=false;mesh.matrixAutoUpdate=false;mesh.userData.range=450;root.add(mesh);batches.push({mesh,geometry,positions,colors,count:0,maxVerts:vertices});
 }
 const bargeGeo=new THREE.BoxGeometry(5,.6,9),bargeMat=new THREE.MeshLambertMaterial({color:'#394f59'});
 const barges=FIREWORK_BARGES.map(p=>{const hull=new THREE.Mesh(bargeGeo,bargeMat);hull.position.set(p.x,p.y-.1,p.z);hull.userData.range=350;hull.updateMatrix();hull.matrixAutoUpdate=false;root.add(hull);return hull;});
 function particle(p){if(particles.length>=4200)return;particles.push({...p,age:0,max:p.life});}
 function burst(s){const kind=s.kind,n=kind==='willow'?168:kind==='ring'?100:128;
  for(let i=0;i<n;i++){const a=i*2.399963,polar=Math.acos(1-2*(i+.5)/n),ring=kind==='ring',palm=kind==='willow',speed=(palm?13:15)*s.size*(.8+rand()*.25),angle=ring?i/n*Math.PI*2:a;
   const vx=ring?Math.sin(angle)*2:Math.cos(angle)*Math.sin(polar)*speed,vy=ring?Math.cos(angle)*speed:Math.cos(polar)*speed+(palm?4:0),vz=ring?Math.sin(angle)*speed:Math.sin(angle)*Math.sin(polar)*speed;
   particle({x:s.x,y:s.y,z:s.z,vx,vy,vz,life:palm?5.5:3.2,color:s.color,gravity:palm?3.5:4,drag:palm?.22:.3,width:palm?.19:.24,tail:palm?.45:.24,seed:rand()*6.28});
  }
  if(kind==='peony')for(let i=0;i<40;i++){const a=i*2.399963,b=Math.acos(1-2*(i+.5)/40),v=8;particle({x:s.x,y:s.y,z:s.z,vx:Math.cos(a)*Math.sin(b)*v,vy:Math.cos(b)*v,vz:Math.sin(a)*Math.sin(b)*v,life:2.1,color:1,gravity:4,drag:.3,width:.27,tail:.2,seed:rand()*6.28});}
 }
 function fire(cue){const p=FIREWORK_BARGES[cue.barge];
  if(cue.kind==='fan'){for(let i=-4;i<=4;i++)particle({x:p.x,y:24,z:p.z,vx:1.5,vy:23*Math.cos(i*.16),vz:23*Math.sin(i*.16),life:2.4,color:cue.color,gravity:8,drag:.16,width:.22,tail:.3,seed:rand()*6.28});return;}
  const rise=2.2+(cue.height-90)*.012;shells.push({...cue,x:p.x,y:24,z:p.z,launch:clock,rise,vy:(cue.height-24)/rise});
 }
 function pushQuad(batch,ax,ay,az,cx,cy,cz,dx,dy,dz,ex,ey,ez,br){
  const cnt=batch.count;if(cnt+4>batch.maxVerts)return;
  const pos=batch.positions,col=batch.colors,i=cnt*3;
  pos[i]=ax;pos[i+1]=ay;pos[i+2]=az;pos[i+3]=cx;pos[i+4]=cy;pos[i+5]=cz;
  pos[i+6]=dx;pos[i+7]=dy;pos[i+8]=dz;pos[i+9]=ex;pos[i+10]=ey;pos[i+11]=ez;
  for(let k=0;k<12;k++)col[i+k]=br;
  batch.count=cnt+4;
 }
 function trails(p){
  const b=batches[p.color],fade=Math.min(1,p.age/.12)*Math.min(1,(p.max-p.age)/.9),flicker=p.age>1.2?.72+.28*Math.sin(p.seed+p.age*20)**2:1,brightness=fade*flicker,w=p.width*(.55+fade*.45),hw=w*.5,tail=p.tail;
  const rx=p.x,ry=p.y,rz=p.z,qx=rx-p.vx*tail,qy=ry-p.vy*tail,qz=rz-p.vz*tail;
  pushQuad(b,qx-w,qy,qz,qx+w,qy,qz,rx+hw,ry,rz,rx-hw,ry,rz,brightness);
  pushQuad(b,qx,qy,qz-w,qx,qy,qz+w,rx,ry,rz+hw,rx,ry,rz-hw,brightness);
  // Small, broken reflections on the water rather than a second copy of the sky.
  if(p.seed<.5&&ry>40&&inRiver(rx,rz)){const z=rz+Math.sin(clock*3+p.seed)*.2,l=.8+(ry-30)*.015;pushQuad(b,rx-.3,22.32,z-l,rx+.3,22.32,z-l,rx+.3,22.32,z+l,rx-.3,22.32,z+l,brightness*.24);}
 }
 function render(){
  for(let i=0;i<batches.length;i++)batches[i].count=0;
  for(let i=0;i<particles.length;i++)trails(particles[i]);
  for(let i=0;i<shells.length;i++){
   const s=shells[i],b=batches[s.color],rx=s.x,ry=s.y,rz=s.z,qy=ry-s.vy*.14,w=.18,hw=.09;
   pushQuad(b,rx-w,qy,rz,rx+w,qy,rz,rx+hw,ry,rz,rx-hw,ry,rz,1);
   pushQuad(b,rx,qy,rz-w,rx,qy,rz+w,rx,ry,rz+hw,rx,ry,rz-hw,1);
   if(ry>40&&inRiver(rx,rz)){const z=rz+Math.sin(clock*3)*.2,l=.8+(ry-30)*.015;pushQuad(b,rx-.3,22.32,z-l,rx+.3,22.32,z-l,rx+.3,22.32,z+l,rx-.3,22.32,z+l,.24);}
  }
  for(let i=0;i<batches.length;i++){
   const b=batches[i],used=b.count;
   b.geometry.setDrawRange(0,(used>>2)*6);
   b.mesh.visible=used>0;
   if(used>0){
    const pa=b.geometry.attributes.position,ca=b.geometry.attributes.color,floats=used*3;
    pa.clearUpdateRanges();pa.addUpdateRange(0,floats);pa.needsUpdate=true;
    ca.clearUpdateRanges();ca.addUpdateRange(0,floats);ca.needsUpdate=true;
   }
  }
 }
 function start(){particles.length=0;shells.length=0;clock=0;cursor=0;seed=1729;running=true;render();}
 function tick(dt){if(!running&&!particles.length&&!shells.length)return;clock+=dt;
  while(running&&cursor<score.length&&score[cursor].time<=clock)fire(score[cursor++]);if(clock>=SHOW_DURATION)running=false;
  for(let i=shells.length-1;i>=0;i--){const s=shells[i];s.y=24+Math.min(s.rise,clock-s.launch)*s.vy;if(clock-s.launch>=s.rise){burst(s);shells.splice(i,1);}}
  const d16=Math.exp(-.16*dt),d22=Math.exp(-.22*dt),d30=Math.exp(-.30*dt),dy16=Math.exp(-.064*dt),dy22=Math.exp(-.088*dt),dy30=Math.exp(-.12*dt);
  for(let i=particles.length-1;i>=0;i--){
   const p=particles[i];p.age+=dt;
   if(p.age>=p.max){const last=particles.pop();if(i<particles.length)particles[i]=last;continue;}
   const drag=p.drag,fd=drag===.3?d30:drag===.22?d22:drag===.16?d16:Math.exp(-drag*dt);
   const fdy=drag===.3?dy30:drag===.22?dy22:drag===.16?dy16:Math.exp(-drag*dt*.4);
   p.vx*=fd;p.vz*=fd;p.vy=(p.vy-p.gravity*dt)*fdy;p.x+=(p.vx+.7)*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;
  }
  render();
 }
 return {start,tick,root,barges,batches,score,get particleCount(){return particles.length},get shellCount(){return shells.length},get elapsed(){return clock}};
}
