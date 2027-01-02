import * as THREE from './three.module.js';
import {CITY} from './shanghai-map.js';
import {towerProfile} from './world.js';
import {ALL_BUILDINGS} from './city-layout.js';
import {showCue} from './show-cues.js';
import {sampleLujiazuiPalette} from './lujiazui-show-palette.js';
import {WINTER_HOLIDAY_DECOR} from './shanghai-textures.js';

export const MEDIA_MESSAGES=['上海欢迎你','文明出行','滨江夜游'];
export function mediaSchedule(dayClock){const hour=(dayClock/240*24+6)%24;return {crown:hour>=18.5,podium:hour>=8&&hour<22};}
// Leave room for the solid observation-floor rim and the rounded voxel corners.
// The upper row occupies a full metre before its radius steps down.
export function crownRadiusAt(y,a){return y<=136?Math.max(6.4,towerProfile(Math.min(y,135),a)+1.4):5-(y-137)*.65+1.4;}
export function createCityMedia({scene}){
 const root=new THREE.Group();root.name='photo-referenced-led-media';scene.add(root);const screens=[],strips=[],frameColors=['#629cff','#be74e8','#44d7c7'];let clock=0,stripsVisible=true;
 function canvasScreen(name,width,height,track=true){const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;const ctx=canvas.getContext('2d'),texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;const material=new THREE.MeshBasicMaterial({map:texture,side:THREE.DoubleSide});const screen={name,canvas,ctx,texture,material};if(track)screens.push(screen);return screen;}
 const crown=canvasScreen('上海中心塔冠屏',512,1024);crown.material.fog=false;crown.material.side=THREE.FrontSide;crown.texture.anisotropy=8;
 // Narrow curved panels follow the existing taper; the observation deck stays open.
 const positions=[],uv=[],indices=[];const n=64;
 // Four repetitions and separate quarter seams keep the short message readable from all banks.
 for(let level=124;level<140;level++)for(let i=0;i<n;i++){const start=positions.length/3;for(const [j,y]of [[i,level],[i,level+1],[i+1,level],[i+1,level+1]]){const a=j/n*Math.PI*2+Math.PI/4,r=crownRadiusAt(y,a);positions.push(CITY.shanghai.x+Math.cos(a)*r,y,CITY.shanghai.z+Math.sin(a)*r);uv.push(1-(j-i+(i%16))/16,(y-124)/16);}indices.push(start,start+1,start+2,start+1,start+3,start+2);}
 const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geometry.setIndex(indices);geometry.computeVertexNormals();geometry.computeBoundingSphere();const crownMesh=new THREE.Mesh(geometry,crown.material);crownMesh.userData.range=285;crownMesh.userData.panel=true;root.add(crownMesh);crown.mesh=crownMesh;
 const tubeGeo=new THREE.BoxGeometry(1,1,1);
 for(let y=32;y<129;y+=1.2){const t=(y-26)/110,a=Math.PI+t*Math.PI*2/3,r=towerProfile(y,a)+1.2;const material=new THREE.MeshBasicMaterial({color:'#82e4ff',fog:false}),m=new THREE.Mesh(tubeGeo,material);m.position.set(CITY.shanghai.x+Math.cos(a)*r,y,CITY.shanghai.z+Math.sin(a)*r);m.rotation.y=-a;m.scale.set(.78,1.18,.52);m.userData.range=340;m.userData.dynamicColor=true;root.add(m);strips.push(m);}
 const podium=ALL_BUILDINGS.find(b=>b.id==='jinmao-podium'),ad=canvasScreen('金茂裙楼东侧广告屏',768,288);
 ad.material.fog=false;
 const panel=new THREE.Mesh(new THREE.PlaneGeometry(6.2,2.4),ad.material);panel.rotation.y=Math.PI/2;panel.position.set(podium.x+.5+podium.rx+.7,30.3,podium.z+.5);panel.userData.panel=true;panel.userData.range=240;root.add(panel);ad.mesh=panel;
 // Nanjing Road South-side hero folded corner pixel-art LED screen (南侧转角折面像素风 LED 大屏, 512x320 gallery 1-point perspective art!)
 const njLed=canvasScreen('南京路转角像素屏',512,320,false);
 njLed.material.side=THREE.FrontSide;
 njLed.texture.magFilter=THREE.LinearFilter;njLed.texture.minFilter=THREE.LinearMipmapLinearFilter;njLed.texture.anisotropy=8;
 {
  const y0=30.85,y1=36.15;
  // Prominent 3-segment folded wrap around NW corner of nanjing-infill-1--74 with wider diagonal NW bevel facing East-looking vista!
  const pts=[[-79.68,73.40],[-79.68,72.18],[-78.42,71.44],[-70.58,71.52]];
  const lens=[0];for(let i=1;i<pts.length;i++)lens.push(lens[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));
  const totalLen=lens.at(-1),lPos=[],lUv=[],lIdx=[];
  for(let i=0;i<pts.length-1;i++){
   const [ax,az]=pts[i],[bx,bz]=pts[i+1],u0=1-lens[i]/totalLen,u1=1-lens[i+1]/totalLen,base=lPos.length/3;
   lPos.push(ax,y0,az, bx,y0,bz, bx,y1,bz, ax,y1,az);
   lUv.push(u0,0, u1,0, u1,1, u0,1);
   lIdx.push(base,base+2,base+1, base,base+3,base+2);
  }
  const ledGeo=new THREE.BufferGeometry();
  ledGeo.setAttribute('position',new THREE.Float32BufferAttribute(lPos,3));
  ledGeo.setAttribute('uv',new THREE.Float32BufferAttribute(lUv,2));
  ledGeo.setIndex(lIdx);ledGeo.computeVertexNormals();ledGeo.computeBoundingSphere();
  const ledMesh=new THREE.Mesh(ledGeo,njLed.material);
  ledMesh.name='nanjing-corner-pixel-led';ledMesh.userData.panel=true;ledMesh.userData.range=240;ledMesh.matrixAutoUpdate=false;
  root.add(ledMesh);njLed.mesh=ledMesh;
  // Sleek dark charcoal corner bezel housing recessed strictly >=0.08m behind all 3 folded LED faces (zero z-fighting!)
  const bezelMat=new THREE.MeshLambertMaterial({color:'#15181e'});
  const b1=new THREE.Mesh(new THREE.BoxGeometry(8.20,5.64,.44),bezelMat);b1.position.set(-74.56,33.50,71.88);b1.userData.range=240;b1.updateMatrix();b1.matrixAutoUpdate=false;root.add(b1);
  const b2=new THREE.Mesh(new THREE.BoxGeometry(.44,5.64,1.62),bezelMat);b2.position.set(-79.38,33.50,72.88);b2.userData.range=240;b2.updateMatrix();b2.matrixAutoUpdate=false;root.add(b2);
  const bDiag=new THREE.Mesh(new THREE.BoxGeometry(1.56,5.64,.36),bezelMat);bDiag.position.set(-78.92,33.50,72.02);bDiag.rotation.y=Math.atan2(72.18-71.44,-78.42-(-79.68));bDiag.userData.range=240;bDiag.updateMatrix();bDiag.matrixAutoUpdate=false;root.add(bDiag);
 }
 function drawNanjingPixelLed(screen,frame,festival){
  const {ctx,canvas,texture}=screen,w=canvas.width,h=canvas.height,px=2;
  const cols=Math.floor(w/px),rows=Math.floor(h/px);
  const rect=(gx,gy,gw,gh,col)=>{ctx.fillStyle=col;ctx.fillRect(Math.round(gx)*px,Math.round(gy)*px,Math.max(1,Math.round(gw))*px,Math.max(1,Math.round(gh))*px);};
  const poly=(pts,col)=>{if(!ctx.beginPath)return;ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(pts[0][0]*px,pts[0][1]*px);for(let i=1;i<pts.length;i++)ctx.lineTo(pts[i][0]*px,pts[i][1]*px);ctx.closePath();ctx.fill();};
  // 1. Rich twilight starry indigo-to-violet-to-rose sky matching reference LED billboard
  const skyGrad=ctx.createLinearGradient?ctx.createLinearGradient(0,0,0,118*px):null;
  if(skyGrad?.addColorStop){
   if(festival){
    skyGrad.addColorStop(0,'#0b0d30');skyGrad.addColorStop(.38,'#1f235e');
    skyGrad.addColorStop(.72,'#543d8a');skyGrad.addColorStop(1,'#b86e8a');
   }else{
    skyGrad.addColorStop(0,'#0b163d');skyGrad.addColorStop(.32,'#162a61');
    skyGrad.addColorStop(.64,'#2f4680');skyGrad.addColorStop(.86,'#625c8f');
    skyGrad.addColorStop(1,'#a87e8e');
   }
   ctx.fillStyle=skyGrad;ctx.fillRect(0,0,w,120*px);
  }else{rect(0,0,cols,120,'#162a61');}
  // Subtle Bayer-like pixel dither bands & soft nocturnal clouds
  for(let i=0;i<56;i++){const sx=(i*37+frame*7)%cols,sy=3+(i*17)%48;rect(sx,sy,1,1,(i+frame)%4===0?'#fff7d4':(i%2?'#9cdfff':'#cbb8ff'));}
  for(const [cx,cy,cw] of [[18,16,34],[72,22,42],[134,14,36],[196,24,28],[44,44,32]]){
   rect(cx,cy,cw,2,'rgba(170,192,242,0.16)');rect(cx+6,cy-2,cw-12,2,'rgba(214,224,255,0.12)');
  }
  // 2. Distant atmospheric skyline silhouettes behind the street canyon
  for(const [bx,by,bw,bh,col] of [
   [4,56,14,62,'#192852'],[56,52,16,66,'#1f305e'],[74,62,14,56,'#283868'],
   [146,56,18,62,'#263460'],[168,64,14,54,'#2d3a66']
  ]){
   rect(bx,by,bw,bh,col);
   for(let y=by+4;y<112;y+=4)for(let x=bx+2;x<bx+bw-2;x+=4)if((x+y)%3)rect(x,y,1,2,'#6ec8f2');
  }
  // 3. Left iconic Lujiazui modern blue-glass skyscrapers (Bank of China diagonal bracing + Jin Mao / SWFC silhouettes!)
  // Tower L1: tall sleek sapphire tower with glowing cyan X-bracing
  rect(12,32,26,84,'#12254d');rect(14,32,22,84,'#193366');
  rect(16,22,18,10,'#214280');rect(20,14,10,8,'#2c569e');rect(24,5,2,9,'#96eeff');
  for(let y=35;y<110;y+=4)for(let x=16;x<=33;x+=4){rect(x,y,2,2,((x+y+frame)%4===0)?'#ffe58a':'#5edbff');}
  for(let k=0;k<22;k++){rect(14+k,36+k*2,1,2,'#78e4ff');rect(35-k,36+k*2,1,2,'#78e4ff');}
  // Tower L2: stepped glowing cyan/violet skyscraper
  rect(42,40,20,76,'#172c57');rect(45,30,14,10,'#213d73');rect(49,22,6,8,'#2e5194');rect(51,14,2,8,'#ffb0dc');
  for(let y=43;y<110;y+=4){rect(44,y,16,1,'#4bbdf0');for(let x=44;x<=58;x+=4)rect(x,y+1,2,2,((x+y)%3===0)?'#ffd97d':'#82e3ff');}
  // Distant slender Oriental Pearl spire accent
  rect(74,18,2,96,'#a3b8db');rect(72,34,6,6,'#f25aa8');rect(73,35,4,4,'#ffe3f2');
  rect(71,62,8,7,'#f568b6');rect(73,64,4,3,'#fff0f8');
  // 4. Center Hero Landmark: Iconic Grand Golden-Amber Art Deco Stepped Tower (exact centerpiece of reference LED!)
  rect(98,38,32,78,'#633d28');rect(101,38,26,78,'#804f32');
  rect(104,28,20,10,'#a66c41');rect(108,19,12,9,'#cf9255');rect(111,12,6,7,'#ecc073');rect(113,4,2,8,'#fff0b5');
  // Glowing horizontal cornice bands & dense golden window grid on the stepped centerpiece tower
  for(const cy of [28,38,54,72,90])rect(100,cy,28,2,'#f2cd85');
  for(let y=42;y<108;y+=6)for(let x=103;x<=123;x+=5){
   rect(x,y,3,4,'#2b1812');rect(x,y,3,3,((x+y+frame)%5===0)?'#fff6cf':'#ffd573');
  }
  rect(110,21,8,5,'#fff4c7');rect(106,30,16,5,'#ffe08a');
  // 5. True 1-Point Perspective Receding Nanjing Road Historic Buildings (vanishing point vx=106, vy=114!)
  const vx=106,vy=114;
  // Right receding canyon: 4 distinct multi-story warm brick & illuminated cornice buildings!
  const rightBuildings=[
   {x0:136,x1:156,yTop0:68,yTop1:56,wall:'#59322a',lit:'#ffd87a'},
   {x0:156,x1:184,yTop0:56,yTop1:38,wall:'#6e3a2d',lit:'#ffe28a'},
   {x0:184,x1:220,yTop0:38,yTop1:18,wall:'#5c2f26',lit:'#ffd475'},
   {x0:220,x1:256,yTop0:18,yTop1:4,wall:'#753d2e',lit:'#ffe896'}
  ];
  for(const rb of rightBuildings){
   const yBot0=vy+(rb.x0-vx)*.28,yBot1=vy+(rb.x1-vx)*.28;
   poly([[rb.x0,rb.yTop0],[rb.x1,rb.yTop1],[rb.x1,yBot1],[rb.x0,yBot0]],rb.wall);
   // Bright golden perspective roofline & floor string-courses
   for(const frac of [0,.24,.50,.74]){
    const ly0=rb.yTop0+(yBot0-rb.yTop0)*frac,ly1=rb.yTop1+(yBot1-rb.yTop1)*frac;
    poly([[rb.x0,ly0],[rb.x1,ly1],[rb.x1,ly1+2.2],[rb.x0,ly0+1.5]],'#e6c98e');
   }
   // Perspective rows of glowing golden multi-pane windows
   for(let col=0;col<3;col++){
    const t0=(col+.18)/3,t1=(col+.78)/3;
    const wx0=rb.x0+(rb.x1-rb.x0)*t0,wx1=rb.x0+(rb.x1-rb.x0)*t1;
    for(const rowF of [.09,.33,.57]){
     const wy0=rb.yTop0+(yBot0-rb.yTop0)*rowF,wy1=rb.yTop1+(yBot1-rb.yTop1)*rowF;
     const wh0=(yBot0-rb.yTop0)*.14,wh1=(yBot1-rb.yTop1)*.14;
     poly([[wx0,wy0+(wy1-wy0)*t0],[wx1,wy0+(wy1-wy0)*t1],[wx1,wy0+(wy1-wy0)*t1+wh1],[wx0,wy0+(wy1-wy0)*t0+wh0]],'#241410');
     poly([[wx0+1,wy0+(wy1-wy0)*t0+1],[wx1-1,wy0+(wy1-wy0)*t1+1],[wx1-1,wy0+(wy1-wy0)*t1+wh1-1],[wx0+1,wy0+(wy1-wy0)*t0+wh0-1]],((col+Math.round(rowF*10)+frame)%4===0)?'#fff6cf':rb.lit);
    }
   }
   // Radiant warm golden ground-floor storefront arches along bottom of right canyon!
   const sy0=rb.yTop0+(yBot0-rb.yTop0)*.78,sy1=rb.yTop1+(yBot1-rb.yTop1)*.78;
   poly([[rb.x0+1,sy0],[rb.x1-1,sy1],[rb.x1-1,yBot1-1],[rb.x0+1,yBot0-1]],'#2e1c14');
   poly([[rb.x0+3,sy0+2],[rb.x1-3,sy1+2],[rb.x1-3,yBot1-2],[rb.x0+3,yBot0-2]],'#ffde85');
   poly([[rb.x0+5,sy0+4],[rb.x1-5,sy1+4],[rb.x1-5,yBot1-3],[rb.x0+5,yBot0-3]],'#fff6d6');
  }
  // Left receding foreground historic storefronts (x=0..82)
  const leftBuildings=[
   {x0:0,x1:34,yTop0:28,yTop1:52,wall:'#5c3128'},
   {x0:34,x1:64,yTop0:52,yTop1:72,wall:'#4a2c29'},
   {x0:64,x1:88,yTop0:72,yTop1:88,wall:'#3d2a33'}
  ];
  for(const lb of leftBuildings){
   const yBot0=vy+(vx-lb.x0)*.30,yBot1=vy+(vx-lb.x1)*.30;
   poly([[lb.x0,lb.yTop0],[lb.x1,lb.yTop1],[lb.x1,yBot1],[lb.x0,yBot0]],lb.wall);
   const sy0=lb.yTop0+(yBot0-lb.yTop0)*.72,sy1=lb.yTop1+(yBot1-lb.yTop1)*.72;
   poly([[lb.x0+2,sy0],[lb.x1-2,sy1],[lb.x1-2,yBot1-2],[lb.x0+2,yBot0-2]],'#ffd97d');
   poly([[lb.x0+4,sy0+3],[lb.x1-4,sy1+3],[lb.x1-4,yBot1-3],[lb.x0+4,yBot0-3]],'#fff3cc');
   for(const rowF of [.16,.44]){
    const wy0=lb.yTop0+(yBot0-lb.yTop0)*rowF,wy1=lb.yTop1+(yBot1-lb.yTop1)*rowF;
    poly([[lb.x0+4,wy0],[lb.x1-4,wy1],[lb.x1-4,wy1+7],[lb.x0+4,wy0+9]],'#ffdc82');
   }
  }
  // 6. Luminous 1-Point Perspective Pedestrian Street with Pink/Cyan/Amber Neon Reflections!
  poly([[0,rows],[vx-18,vy],[vx+18,vy],[cols,rows]],'#272a4a');
  poly([[36,rows],[vx-7,vy],[vx+7,vy],[cols-46,rows]],'#524c6b');
  poly([[68,rows],[vx-3,vy],[vx+3,vy],[cols-76,rows]],'#b89468');
  for(let y=vy;y<rows;y+=2){
   const t=(y-vy)/(rows-vy),span=18+t*110;
   // Soft glowing bokeh neon reflections along wet perspective flagstones
   rect(vx-span*.82,y,Math.max(4,span*.26),1,y%4===0?'rgba(255,105,175,0.52)':'rgba(95,220,255,0.42)');
   rect(vx+span*.48,y,Math.max(5,span*.34),1,y%4===0?'rgba(255,210,110,0.58)':'rgba(255,95,180,0.48)');
   rect(vx-span*.18,y,Math.max(3,span*.36),1,'rgba(255,232,168,0.28)');
  }
  // 7. Intricate Multi-Layer Glowing Vertical Neon Billboards (with bloom halos & crisp pixel calligraphy!)
  const neonSigns=[
   [14,50,11,38,'#ff335c','#3b0a18','#fff0f4'],[38,62,9,30,'#ffbf36','#3b2508','#fff9e0'],
   [58,72,7,24,'#38e3ff','#092d3b','#ecfdff'],[74,80,6,19,'#ff5947','#3b120c','#fff0ec'],
   [134,64,8,28,'#ff4ad4','#360930','#ffeffc'],[154,50,11,36,'#36e6ff','#092d3d','#ecfdff'],
   [180,34,14,48,'#ff3878','#3d0920','#fff2f7'],[212,24,15,54,'#ff6a38','#3d1508','#fff4eb']
  ];
  for(const [sx,sy,sw,sh,outer,coreBg,ink] of neonSigns){
   // Soft multi-pass glow halo
   rect(sx-3,sy-3,sw+6,sh+6,outer+'28');
   rect(sx-1,sy-1,sw+2,sh+2,outer+'66');
   rect(sx,sy,sw,sh,outer);
   rect(sx+2,sy+2,sw-4,sh-4,coreBg);
   rect(sx+1,sy+1,sw-2,1,ink);rect(sx+1,sy+sh-2,sw-2,1,ink);
   // Crisp vertical pixel-art character strokes inside each glowing sign
   for(let cy=sy+5;cy<sy+sh-6;cy+=6){
    rect(sx+3,cy,sw-6,2,ink);
    rect(sx+Math.floor(sw/2)-1,cy-1,2,4,ink);
    rect(sx+3,cy+3,sw-6,1,outer);
   }
  }
  // 8. True-Perspective Silhouetted Pedestrians with Subtle Warm Rim-Lights & Ground Reflections
  const walkers=[
   [94+frame,118,2,5],[114-frame,119,2,5],[84+frame*2,124,3,7],[126-frame*2,125,3,7],
   [66+frame*2,132,4,10],[142-frame*2,133,4,10],[102+frame,136,4,11],
   [46+frame*3,142,5,13],[168-frame*3,143,5,13],[124+frame*2,146,5,13]
  ];
  for(const [wx,wy,ww,wh] of walkers){
   rect(wx,wy+wh,ww,Math.max(2,Math.floor(wh*.35)),'rgba(18,20,40,0.45)');
   rect(wx,wy,ww,wh,'#16192e');
   rect(wx+Math.floor(ww*.2),wy-Math.max(2,Math.floor(ww*.7)),Math.max(2,Math.ceil(ww*.65)),Math.max(2,Math.floor(ww*.7)),'#e8bc96');
   rect(wx+ww,wy+Math.floor(wh*.45),Math.max(1,Math.floor(ww*.45)),Math.max(2,Math.floor(wh*.35)),(wx%2)?'#ff759e':'#5ee8e5');
  }
  // 8b. Seasonal "2027 跨年快乐" Pixel Fireworks & Luxury Gold Badge (controlled cleanly by WINTER_HOLIDAY_DECOR!)
  if(WINTER_HOLIDAY_DECOR){
   const bursts=[[44,24,'#ffdf78','#fff8d6'],[156,18,'#ff6cb5','#ffe6f3'],[204,26,'#59e8ff','#ebfdff']];
   for(let bi=0;bi<bursts.length;bi++){
    const [bx,by,col,core]=bursts[bi],rad=6+((frame+bi)%3)*3;
    rect(bx-1,by-1,2,2,core);
    for(let a=0;a<12;a++){
     const ang=(a/12)*Math.PI*2;
     rect(bx+Math.cos(ang)*rad,by+Math.sin(ang)*rad,1,1,a%2?core:col);
     rect(bx+Math.cos(ang)*(rad*.55),by+Math.sin(ang)*(rad*.55),1,1,col);
    }
   }
   // Crisp luxury champagne-gold festive banner badge in upper sky
   if(ctx.fillText){
    ctx.save?.();
    ctx.fillStyle='rgba(20,16,38,0.72)';
    ctx.fillRect(142,16,224,38);
    ctx.strokeStyle='#f2cf78';ctx.lineWidth=2.5;ctx.strokeRect?.(143,17,222,36);
    ctx.fillStyle='#fff6d4';ctx.font='bold 22px "Microsoft YaHei",sans-serif';
    ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.fillText(frame===1?'暖冬上海 · 2027':'2027 跨年快乐',254,36);
    ctx.restore?.();
   }
  }
  // 9. Fine Outdoor LED Matrix Micro-Grid & Slim Dark Bezel Rim
  ctx.fillStyle='rgba(0,0,0,0.09)';
  for(let y=0;y<h;y+=4)ctx.fillRect(0,y,w,1);
  for(let x=0;x<w;x+=6)ctx.fillRect(x,0,1,h);
  const rim=festival?'#ffffff':'#0c0f16';
  rect(0,0,cols,2,rim);rect(0,rows-2,cols,2,rim);rect(0,0,2,rows,rim);rect(cols-2,0,2,rows,rim);
  texture.needsUpdate=true;
 }
 function draw(screen,frame,festival){if(screen===njLed){drawNanjingPixelLed(screen,frame,festival);return;}const {ctx,canvas,texture}=screen,w=canvas.width,h=canvas.height;ctx.fillStyle='#07121d';ctx.fillRect(0,0,w,h);ctx.fillStyle=festival?'#ffffff':frameColors[frame];ctx.fillRect(0,0,w,h*.035);ctx.fillRect(0,h*.965,w,h*.035);ctx.fillStyle='#ffffff';ctx.textAlign='center';ctx.textBaseline='middle';
  if(screen===crown){ctx.font='bold '+Math.round(w*.76)+'px "Microsoft YaHei",sans-serif';const text=(WINTER_HOLIDAY_DECOR?['上海','跨年','新年']:['上海','欢迎','夜游'])[frame];[...text].forEach((letter,i)=>ctx.fillText(letter,w/2,h*(i===0?.29:.71)));}
  else{ctx.font='bold 90px sans-serif';const msg=WINTER_HOLIDAY_DECOR&&frame===1?'2027 跨年快乐':MEDIA_MESSAGES[frame];ctx.fillText(msg,w/2,h*.5,w*.87);ctx.font='30px sans-serif';ctx.fillStyle=festival?'#ffffff':'#94e4dd';ctx.fillText(WINTER_HOLIDAY_DECOR?'HAPPY NEW YEAR · SHANGHAI':'CITY LIFE · SHANGHAI',w/2,h*.77);}texture.needsUpdate=true;}

 const white=new THREE.Color('#ffffff');
 let lastStripStep=-1,lastStripFest=null;
 function tick(dt,{dayClock=36,festival=false,showTime=0,time}={}){
  clock+=dt;
  const frame=Math.floor(clock/8)%3,schedule=mediaSchedule(dayClock),cue=festival?showCue(showTime):null,pal=sampleLujiazuiPalette(time??clock,{festival,showTime});
  crown.mesh.visible=schedule.crown||festival;
  ad.mesh.visible=schedule.podium||festival;
  njLed.mesh.visible=schedule.podium||schedule.crown||festival;
  for(const screen of [...screens,njLed]){
   if(!screen.mesh.visible)continue;
   if(screen.frame!==frame||screen.festival!==festival){
    draw(screen,frame,festival);
    if(!festival)screen.material.color.set('#ffffff');
    screen.frame=frame;
    screen.festival=festival;
   }
   if(cue)screen.material.color.setHSL(cue.hue,.78,.68*cue.brightness);
  }
  if(crown.mesh.visible!==stripsVisible){
   stripsVisible=crown.mesh.visible;
   for(const strip of strips)strip.visible=stripsVisible;
  }
  if(!stripsVisible)return;
  const stripStep=festival?-1:Math.floor(clock*12);
  if(!festival&&stripStep===lastStripStep&&lastStripFest===false)return;
  lastStripStep=stripStep;lastStripFest=festival;
  for(const [i,strip] of strips.entries()){
   if(cue)strip.material.color.setHSL(cue.hue,.82,.62*cue.brightness);
   else strip.material.color.copy(pal.shanghai).lerp(white,(.5+.5*Math.sin(clock*.9-i*.07))*.32);
  }
 }
 draw(crown,0,false);crown.frame=0;crown.festival=false;
 tick(0,{});return {tick,screens,cornerLed:njLed,strips};
}
