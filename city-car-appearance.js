import * as THREE from './three.module.js';

// Eighteen designated showcase slots retain their exact test contract;
// luxuryTrafficStyle() equips every remaining city car with bespoke luxury bodywork too.
// Route, speed and the existing .72 x 1.32 collision half-extents remain traffic-owned.
export function cityCarAppearance(route,index){
 const selected={bund:{0:'fastback-silver',1:'lime',3:'formal',4:'gt-red',6:'champagne',7:'gt-wine'},lujiazui:{0:'fastback-silver',3:'orange'},pudong:{1:'gt-wine',4:'executive'},bridge:{0:'gt-red',2:'fastback-white',5:'lime',7:'formal',10:'executive'},'north-bund':{2:'cyan',5:'fastback-blue'},'north-pudong':{4:'pearl'}};
 return selected[route]?.[index]??null;
}

const EXTRA_LUXURY_FLEET=[
 'maybach-duo','rolls-pearl','bentley-emerald','taycan-ice','amg-graphite',
 'aston-champagne','ferrari-rosso','porsche-chalk','rolls-navy','maserati-burgundy'
];
export function luxuryTrafficStyle(route,index){
 let h=index*7+3;
 for(let k=0;k<route.length;k++)h=(Math.imul(h,31)+route.charCodeAt(k))>>>0;
 return EXTRA_LUXURY_FLEET[h%EXTRA_LUXURY_FLEET.length];
}

const colors={
 lime:'#96c92d',orange:'#e87928',cyan:'#2ea6bd',pearl:'#e5e4dd',
 executive:'#1d2834',champagne:'#c5b493',formal:'#141b24',
 'gt-red':'#c92432','gt-wine':'#752031',
 'fastback-silver':'#b5c2cc','fastback-white':'#eceae1','fastback-blue':'#30639c',
 'maybach-duo':'#171e27','rolls-pearl':'#e7e5dc','bentley-emerald':'#1c4438',
 'taycan-ice':'#9db7c9','amg-graphite':'#343d46','aston-champagne':'#bcae92',
 'ferrari-rosso':'#cc222d','porsche-chalk':'#d2d0c8','rolls-navy':'#1a2d4a',
 'maserati-burgundy':'#641c2c'
};
const models=new Map(),lampGeometries=new Map();
let atlas,bodyMaterial,lampMaterial;

// Shared 256x64 luxury pixel atlas: glossy paint, signature LED DRLs, OLED full-width taillights,
// carbon engine louvers, aero vents, multi-spoke turbine alloy wheels w/ caliper glint,
// waterfall & diamond grilles, and Shanghai 沪A blue/green license plates.
function materials(){
 if(bodyMaterial)return;
 const data=new Uint8Array(256*64*4),put=(x,y,c)=>{const i=(y*256+x)*4;data.set([...c,255],i);};
 for(let tile=0;tile<16;tile++)for(let y=0;y<32;y++)for(let x=0;x<32;x++){
  let c=[255,255,255];
  // Tile 1: Supercar Y-blade ice-white LED DRL
  if(tile===1){c=[16,22,28];if(x>2&&x<30&&(Math.abs(y-16)<2&&x<18||Math.abs(y-(16-(x-16)*.65))<2&&x>=14||Math.abs(y-(16+(x-16)*.65))<2&&x>=14))c=[255,248,220];}
  // Tile 2: Smoked OLED crimson luxury taillight bar
  if(tile===2){c=[22,24,28];if(y>10&&y<21&&x>1&&x<31)c=y>13&&y<18?[242,58,52]:[165,24,28];}
  // Tile 3: Carbon rear deck engine louvers
  if(tile===3)c=y%5<2?[74,84,92]:[20,26,32];
  // Tile 4: Sculpted carbon side aero intake
  if(tile===4)c=x>3&&x<28&&y>4&&y<28&&x+y>14&&y-x<22?[15,22,28]:[62,74,82];
  // Tile 5: Luxury multi-spoke silver turbine alloy rim with red brake caliper glint
  if(tile===5){
   const dx=x-15.5,dy=y-15.5,r=Math.hypot(dx,dy),ang=Math.atan2(dy,dx);
   const spoke=Math.abs(Math.sin(ang*5));
   if(r<14.2&&r>11.2)c=[206,216,224];
   else if(r<3.6)c=[215,224,230];
   else if(r<11.5&&spoke<.21)c=[196,208,216];
   else if(r<9.5&&r>5.5&&dx>2&&Math.abs(dy)<4.2)c=[188,36,42];
   else c=[24,30,36];
  }
  // Tile 6: Dark chrome diamond-mesh sports grille
  if(tile===6)c=((x+y)%5===0||(x-y+32)%5===0)?[118,128,136]:[18,24,30];
  // Tile 7: Authentic Shanghai 沪A blue/green license plate
  if(tile===7)c=y>7&&y<25&&x>2&&x<30?(y>12&&y<20&&x%4<2?[228,238,244]:[32,88,154]):[18,24,30];
  // Tile 8: Porsche / Bentley quad-point LED round halo headlamp
  if(tile===8){
   const dx=x-15.5,dy=y-15.5,r=Math.hypot(dx,dy);
   const dot=(Math.abs(dx-5)<2.4||Math.abs(dx+5)<2.4)&&(Math.abs(dy-5)<2.4||Math.abs(dy+5)<2.4);
   c=r<13.5?(r>10.5?[214,226,234]:dot||r<4.5?[255,250,224]:[26,36,46]):[18,24,30];
  }
  // Tile 9: Executive / Maybach twin-brow crystal LED headlamp
  if(tile===9)c=y>9&&y<23&&x>2&&x<30?(y<13||y>18?[255,248,224]:[165,186,202]):[18,24,30];
  // Tile 10: Rolls-Royce / Maybach chrome vertical waterfall grille
  if(tile===10)c=x%4<2?[214,222,228]:[22,28,34];
  // Tile 11: Sleek GT twin-blade LED matrix headlamp
  if(tile===11)c=y>11&&y<19&&x>2&&x<30?[255,246,216]:[18,24,30];
  put(tile%8*32+x,Math.floor(tile/8)*32+y,c);
 }
 atlas=new THREE.DataTexture(data,256,64);atlas.colorSpace=THREE.SRGBColorSpace;atlas.magFilter=THREE.NearestFilter;atlas.minFilter=THREE.NearestFilter;atlas.generateMipmaps=false;atlas.needsUpdate=true;
 bodyMaterial=new THREE.MeshStandardMaterial({map:atlas,vertexColors:true,roughness:.24,metalness:.42,envMapIntensity:1.05});
 lampMaterial=new THREE.MeshBasicMaterial({map:atlas,vertexColors:true});
}

function geometryBuilder(){
 const positions=[],uvs=[],colors=[];
 function quad(points,color='#ffffff',tile=0,frontUV=false){
  const c=new THREE.Color(color),u=(tile%8*32+.5)/256,v=(Math.floor(tile/8)*32+.5)/64,w=31/256,h=31/64,uv=frontUV?[[u,v],[u,v+h],[u+w,v+h],[u+w,v]]:[[u,v],[u+w,v],[u+w,v+h],[u,v+h]];
  for(const i of [0,1,2,0,2,3]){positions.push(...points[i]);uvs.push(...uv[i]);colors.push(c.r,c.g,c.b);}
 }
 function box(x,y,z,w,h,d,color,tile=0){
  const a=x-w/2,b=x+w/2,l=y-h/2,t=y+h/2,f=z-d/2,r=z+d/2;
  quad([[a,l,f],[a,t,f],[b,t,f],[b,l,f]],color,tile,true);quad([[a,l,r],[b,l,r],[b,t,r],[a,t,r]],color,tile);
  quad([[a,l,f],[a,l,r],[a,t,r],[a,t,f]],color,tile);quad([[b,l,f],[b,t,f],[b,t,r],[b,l,r]],color,tile);
  quad([[a,t,f],[a,t,r],[b,t,r],[b,t,f]],color,tile);quad([[a,l,f],[b,l,f],[b,l,r],[a,l,r]],color,tile);
 }
 function finish(){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2));g.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));g.computeVertexNormals();g.computeBoundingBox();return g;}
 return {quad,box,finish};
}

function model(style){
 const g=geometryBuilder(),paint=colors[style];
 const formal=['formal','maybach-duo','rolls-pearl','rolls-navy'].includes(style);
 const executive=formal||['executive','champagne','amg-graphite'].includes(style);
 const fastback=style.startsWith('fastback-')||['taycan-ice','porsche-chalk','bentley-emerald'].includes(style);
 const gt=style.startsWith('gt-')||['aston-champagne','maserati-burgundy'].includes(style);
 const wedge=!executive&&!fastback&&!gt;
 const twoTone=style==='maybach-duo'||style==='rolls-navy';
 const roofPaint=style==='maybach-duo'?'#c8c4ba':style==='rolls-navy'?'#c2ccd6':paint;
 const roof=executive?1.20:fastback?1.11:gt?1.06:1.01;
 const glass='#2e495c',chrome='#d4dce2',carbon='#1e252c';

 // Low sculpted underbody chassis + aero side diffuser
 g.box(0,.30,0,1.28,.20,2.52,carbon);
 // Sculpted multi-section luxury bodywork (strictly within [-.71, .71] x [0, 1.28] x [-1.31, 1.31])
 const sections=executive
  ?[[-1.26,.59,.68],[-.88,.66,.73],[.58,.66,.74],[1.26,.59,.69]]
  :fastback
  ?[[-1.26,.53,.50],[-.86,.65,.70],[.54,.66,.68],[1.26,.54,.56]]
  :gt
  ?[[-1.26,.54,.47],[-.86,.65,.67],[.56,.66,.65],[1.26,.55,.54]]
  :[[-1.26,.58,.44],[-.84,.66,.63],[.56,.66,.66],[1.26,.59,.56]];
 for(let i=1;i<sections.length;i++){
  const [z0,w0,h0]=sections[i-1],[z1,w1,h1]=sections[i];
  const topCol=(twoTone&&i===1)?roofPaint:paint;
  g.quad([[-w0,h0,z0],[-w0,.36,z0],[-w1,.36,z1],[-w1,h1,z1]],paint);
  g.quad([[w0,.36,z0],[w0,h0,z0],[w1,h1,z1],[w1,.36,z1]],paint);
  g.quad([[-w0,h0,z0],[-w1,h1,z1],[w1,h1,z1],[w0,h0,z0]],topCol);
 }
 // Front & rear sculpted bumpers + lower aero splitter + rear carbon diffuser
 g.box(0,executive?.54:.46,-1.262,1.08,executive?.30:.20,.02,paint);
 g.box(0,.48,1.262,1.10,.24,.02,paint);
 g.box(0,.28,-1.28,1.26,.07,.045,carbon);
 g.box(0,.29,1.28,1.26,.09,.045,carbon);
 // Quad chrome luxury exhaust tips integrated cleanly into rear diffuser
 for(const ex of [-.44,-.30,.30,.44])g.box(ex,.28,1.295,.07,.055,.025,chrome);

 // Sleek dark-tinted panoramic glasshouse + sculpted roof
 const front=gt?-.44:executive?-.60:-.66,rear=fastback?1.06:gt?.92:.86;
 const rf=formal?-.36:executive?-.26:gt?.06:-.14,rr=formal?.58:executive?.50:fastback?.38:.40,belt=executive?.74:.66;
 g.quad([[-.53,belt,front],[-.44,roof,rf],[.44,roof,rf],[.53,belt,front]],glass);
 g.quad([[-.53,belt,rear],[.53,belt,rear],[.44,roof,rr],[-.44,roof,rr]],glass);
 g.quad([[-.44,roof,rf],[-.44,roof,rr],[.44,roof,rr],[.44,roof,rf]],roofPaint);
 // Subtle panoramic black glass sunroof inset on luxury sedans/fastbacks
 if(executive||fastback)g.box(0,roof+.006,(rf+rr)*.5,.72,.012,(rr-rf)*.68,'#1b2a36');

 for(const side of [-1,1]){
  const points=[[side*.53,belt,front],[side*.53,belt,rear],[side*.44,roof,rr],[side*.44,roof,rf]];
  g.quad(side<0?points:points.toReversed(),glass);
  // Crisp B-pillar & C-pillar trim
  g.box(side*.49,(roof+belt)*.5,.14,.04,roof-belt,.045,carbon);
  // Sculpted flared side rocker skirt + chrome/accent waist beltline + flush door handles
  g.box(side*.65,.34,.02,.055,.08,1.52,executive?chrome:carbon);
  if(wedge)g.box(side*.66,.53,.42,.018,.20,.44,'#ffffff',4);
  else{
   g.box(side*.66,.63,.04,.014,.026,1.76,executive?chrome:paint);
   g.box(side*.664,.665,.24,.014,.026,.16,chrome);
   if(executive)g.box(side*.52,belt+.015,(front+rear)*.5,.02,.025,(rear-front)*.92,chrome);
  }
  // Aerodynamic sculpted wing mirrors
  g.box(side*.58,.72,-.36,.16,.065,.13,roofPaint);
  g.box(side*.56,.69,-.36,.06,.04,.05,carbon);
  // Sculpted wheel arches + deep rubber tires + metallic multi-spoke turbine rims
  for(const z of [-.79,.80]){
   g.box(side*.61,.25,z,.19,.49,.49,'#1c2329');
   g.box(side*.710,.25,z,.008,.35,.35,'#ffffff',5);
  }
  // Front headlamp housings & smoked crimson OLED taillights
  g.box(side*.41,fastback?.62:executive?.61:.48,-1.276,fastback?.25:.36,fastback?.24:.13,.012,wedge?'#c8d4da':'#ffffff',fastback?8:executive?9:gt?11:1);
  g.box(side*.41,.54,1.276,.37,.12,.012,'#ffffff',2);
 }
 // Continuous full-width glowing crimson rear OLED bar (signature luxury look on Taycan/911/GT/Maybach!)
 if(fastback||gt||executive)g.box(0,.56,1.278,1.06,.042,.014,'#d9323a');
 // Authentic Shanghai 沪A plate front & rear
 g.box(0,.41,1.284,.30,.14,.012,'#ffffff',7);
 g.box(0,.37,-1.284,.28,.12,.012,'#ffffff',7);

 // Signature luxury front grilles & aero details
 if(executive){
  g.box(0,.55,-1.284,formal?.42:.48,formal?.34:.22,.018,chrome);
  g.box(0,.55,-1.296,formal?.36:.42,formal?.29:.17,.008,'#ffffff',formal?10:6);
  if(formal)g.box(0,.74,-.98,.52,.032,.50,twoTone?roofPaint:'#8b98a4');
  // Iconic miniature chrome hood ornament on formal Maybach / Rolls-Royce
  if(formal)g.box(0,.74,-1.21,.035,.06,.035,chrome);
 }else if(wedge){
  g.box(0,.67,.94,.72,.025,.42,'#ffffff',3);
  g.box(0,.74,1.10,1.12,.055,.15,carbon);
  g.box(0,.39,-1.284,.64,.12,.014,'#ffffff',6);
 }else if(fastback){
  g.box(0,.69,1.02,.76,.024,.16,'#ffffff',3);
  g.box(0,.40,-1.284,.58,.11,.014,'#ffffff',6);
 }else{
  g.box(0,.41,-1.284,.64,.13,.014,'#ffffff',6);
  g.box(0,.68,1.12,1.04,.04,.10,carbon);
 }

 const tile=fastback?8:executive?9:gt?11:1;
 if(!lampGeometries.has(tile)){
  const lamps=geometryBuilder();
  lamps.box(0,0,0,fastback?.25:.36,fastback?.24:.13,.012,'#ffffff',tile);
  lampGeometries.set(tile,lamps.finish());
 }
 return {body:g.finish(),lamps:lampGeometries.get(tile),lampY:fastback?.62:executive?.61:.48};
}

export function createCitySpecialCar(style){
 if(!Object.hasOwn(colors,style))throw new Error('Unknown city car appearance: '+style);
 materials();if(!models.has(style))models.set(style,model(style));const cached=models.get(style),root=new THREE.Group(),lights=[];
 root.name='city-car-'+style;root.userData.appearance=style;
 const body=new THREE.Mesh(cached.body,bodyMaterial);body.userData.range=285;body.userData.rgbColors=true;body.matrixAutoUpdate=false;root.add(body);
 for(const side of [-1,1]){const lamp=new THREE.Mesh(cached.lamps,lampMaterial);lamp.position.set(side*.41,cached.lampY,-1.290);lamp.updateMatrix();lamp.matrixAutoUpdate=false;lamp.userData.range=285;root.add(lamp);lights.push(lamp);}
 return {root,lights};
}
