export const WUKANG={
 bounds:{minX:-336,maxX:-273,minZ:43,maxZ:193},
 mansion:{x:-311,z:162,top:61},
 arrival:{x:-272.5,y:26,z:184.5,name:'武康大楼 · 街角广场',mapX:-293,mapZ:166,viewTarget:{x:-305,y:43.5,z:163}},
 road:[[-284,179],[-284,168],[-289,158],[-298,151],[-304,143],[-301,134],[-302,115],[-306,102],[-308,84],[-310,69],[-306,54],[-308,48]],
 signs:[[-280,29,172,'武康大楼 · 淮海中路'],[-297,29,137,'武康路 · 梧桐街区']]
};
export const WUKANG_ROAD_WIDTH=3.5;
export const WUKANG_HUAIHAI=[-328,179,-211,179];
const huaihaiHouses=[
 {x:-269,z:165,rx:5,rz:4,face:1,style:'brick',height:12},
 {x:-254,z:164,rx:5,rz:5,face:1,style:'garden',height:10},
 {x:-241,z:165,rx:4,rz:4,face:1,style:'spanish',height:13},
 {x:-282,z:194,rx:5,rz:4,face:-1,style:'spanish',height:11},
 {x:-261,z:194,rx:5,rz:4,face:-1,style:'brick',height:12},
 {x:-228,z:194,rx:5,rz:4,face:-1,style:'garden',height:11}
];
export const WUKANG_HOUSES=[
 {x:-323,z:57,rx:6,rz:5,face:1,style:'spanish',height:12},
 {x:-290,z:59,rx:6,rz:5,face:-1,style:'brick',height:11},
 {x:-326,z:74,rx:6,rz:5,face:1,style:'brick',height:10},
 {x:-288,z:75,rx:6,rz:5,face:-1,style:'garden',height:12},
 {x:-324,z:91,rx:6,rz:5,face:1,style:'garden',height:11},
 {x:-289,z:94,rx:7,rz:6,face:-1,style:'spanish',height:13},
 {x:-322,z:107,rx:6,rz:5,face:1,style:'brick',height:11,shop:'coffee'},
 {x:-286,z:111,rx:6,rz:5,face:-1,style:'garden',height:11,shop:'bookshop'},
 {x:-321,z:125,rx:6,rz:6,face:1,style:'spanish',height:10,shop:'flowers'},
 {x:-283,z:130,rx:6,rz:5,face:-1,style:'brick',height:12,shop:'film'},
 {x:-326,z:140,rx:6,rz:5,face:1,style:'garden',height:12},
 {x:-282,z:146,rx:7,rz:6,face:-1,style:'spanish',height:14},
 {x:-317,z:96,rx:2,rz:1,face:1,style:'garden',height:4,gate:true}
];
export const WUKANG_SHOPS={
 coffee:{name:'梧桐咖啡',color:'#695048',keeper:'顾棠 · 梧桐咖啡主理人',intro:'一进门能闻见烘豆香吧？这是我外婆家的老洋房，临街那扇窗，她从前用来等人回家。',question:'附近哪里适合拍武康大楼？',answer:'回到淮海中路街角，走到树池旁的人行道上。镜头里留一截骑楼和梧桐枝，才能看得出那栋楼有多像船。'},
 bookshop:{name:'旧页书局',color:'#455650',keeper:'罗宁 · 旧页书局主理人',intro:'慢慢看。这间店只收旧书，书里夹着的车票和留言，我通常也一起留下。',question:'有关于武康路的书吗？',answer:'左手靠窗那排是上海的旧地图。你可以先找「福开森路」这个名字，再认认今天脚下这条街。'},
 flowers:{name:'三时花房',color:'#785759',keeper:'林芷 · 三时花房主理人',intro:'今天的洋桔梗还没全开。我用旧果酱瓶养一束，送给每天路过的邻居。',question:'你最喜欢梧桐路的哪个季节？',answer:'秋天。树冠还绿着，地上已经有金叶子了。天一亮，骑自行车的人总会压过第一批落叶。'},
 film:{name:'转角胶片',color:'#45566a',keeper:'许澈 · 转角胶片主理人',intro:'这里洗胶片，也给附近老人翻拍旧照片。刚才有人带来的相册，骑楼下的招牌还是手写的。',question:'怎么拍出一点老上海的味道？',answer:'把光留给奶油色的骑楼，等有人从阴影里走出来再按快门。梧桐树影比滤镜耐看。'}
};

export function wukangLand(x,z){
 return x>=-336&&x<-288&&z>=40+Math.max(0,Math.floor((-x-319)/2))&&z<=201-Math.max(0,Math.floor((-x-322)/2));
}

export function wukangReserved(x,z){
 const b=WUKANG.bounds;
 if(x>=b.minX&&x<=b.maxX&&z>=b.minZ&&z<=b.maxZ)return true;
 return x>=-287&&x<=-220&&z>=157&&z<=200&&huaihaiHouses.some(h=>Math.abs(x-h.x)<=h.rx+1&&Math.abs(z-h.z)<=h.rz+2);
}
export function wukangChunk(cx,cz,size){
 const b=WUKANG.bounds;
 const x=cx*size,z=cz*size;
 return x+size>b.minX&&x<=b.maxX&&z+size>b.minZ&&z<=b.maxZ||
  x+size>-287&&x<=-220&&z+size>157&&z<=200;
}

function roadDistance(x,z){
 let d=Infinity;
 for(let i=1;i<WUKANG.road.length;i++){
  const [ax,az]=WUKANG.road[i-1],[bx,bz]=WUKANG.road[i],dx=bx-ax,dz=bz-az;
  const t=Math.min(1,Math.max(0,((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz)));
  d=Math.min(d,Math.hypot(x-ax-dx*t,z-az-dz*t));
 }
 return d;
}
function roadX(z){
 for(let i=1;i<WUKANG.road.length;i++){
  const [ax,az]=WUKANG.road[i-1],[bx,bz]=WUKANG.road[i];
  if(z>=bz&&z<=az)return Math.round(ax+(bx-ax)*(az-z)/(az-bz));
 }
 return WUKANG.road.at(-1)[0];
}

const prowX=-293,sternX=-326;
function hull(x,z){
 const u=prowX-x;
 if(u<0||x<sternX)return false;
 const north=162-Math.floor(u*.5)+(u===0?2:u===1?1:0),south=168+Math.floor(u/12)-(u===0?2:0);
 return z>=north&&z<=south;
}
function edge(x,z){return !hull(x-1,z)||!hull(x+1,z)||!hull(x,z-1)||!hull(x,z+1);}
function mansion(w){
 for(let x=sternX-1;x<=prowX+1;x++)for(let z=144;z<=172;z++){
  const inside=hull(x,z),facade=inside&&edge(x,z),u=prowX-x;
  if(!inside){
   if(hull(x-1,z)||hull(x+1,z)||hull(x,z-1)||hull(x,z+1)){
    for(const y of [35,55,60])w.set(x,y,z,9);
    for(const y of [36,56])if((x+z)%2===0)w.set(x,y,z,3);
   }
   continue;
  }
  w.set(x,25,z,9);
  const arcadeBay=(u+8)%7,widePier=arcadeBay===0||arcadeBay===6,nextToStreet=u<=3||z<=151||z>=165;
  for(let y=26;y<=61;y++){
   if(y<=31){
    const innerWall=!facade&&hull(x-3,z)&&hull(x+3,z)&&hull(x,z-3)&&hull(x,z+3);
    const archPier=facade&&(widePier||y>=30&&(arcadeBay===1||arcadeBay===5)||y===31&&(arcadeBay===2||arcadeBay===4));
    if(innerWall){
     const recessedWindow=y>=27&&y<=29&&arcadeBay>=2&&arcadeBay<=4;
     w.set(x,y,z,recessedWindow?11:y<=29?7:9);
    }else if(archPier||!nextToStreet&&facade)w.set(x,y,z,9);
   }else{
    const cornice=[35,55,60,61].includes(y),slab=cornice||[32,39,43,47,51].includes(y);
    const windowBay=u<=3?z%2===0:[1,2,4].includes(u%6),floor=(y-36)%4;
    const window=facade&&windowBay&&!slab&&(y<36||floor>0);
    if(slab||facade)w.set(x,y,z,window?11:cornice||y<36||y>55?9:8);
    if(facade&&windowBay&&floor===0&&y>=36&&y<=52){
     if(!hull(x,z-1))w.set(x,y,z-1,9);
     if(!hull(x,z+1))w.set(x,y,z+1,9);
    }
   }
  }
 }
}

function villa(w,house){
 const {x,z,rx,rz,face,style,height,shop,gate}=house,front=x+face*rx,top=25+height;
 const wall=style==='brick'?8:9,roof=style==='garden'?3:8;
 if(gate){w.fill(x-rx,26,z,x-rx,top,z,wall);w.fill(x+rx,26,z,x+rx,top,z,wall);w.fill(x-rx,top,z,x+rx,top,z,roof);return;}
 w.fill(x-rx,25,z-rz,x+rx,25,z+rz,shop?7:9);
 for(const u of [x-rx,x+rx])w.fill(u,26,z-rz,u,top,z+rz,wall);
 for(const v of [z-rz,z+rz])w.fill(x-rx,26,v,x+rx,top,v,wall);
 for(let y=30;y<=top-2;y+=4){
  for(let v=z-rz+2;v<=z+rz-1;v+=3){
   for(const u of [x-rx,x+rx])w.fill(u,y,v,u,y+1,v,11);
   w.set(front+face,y-1,v,9);
   if(!shop)w.set(front+face,y,v-1,4);
  }
  for(let u=x-rx+2;u<=x+rx-2;u+=3)for(const v of [z-rz,z+rz])w.fill(u,y,v,u,y+1,v,11);
 }
 // Two overhanging eaves and a hipped roof over the attic.
 w.fill(x-rx-1,top+1,z-rz-1,x+rx+1,top+1,z+rz+1,9);
 for(let tier=0;tier<=Math.min(rx,rz);tier++)w.fill(x-rx+tier,top+2+tier,z-rz+tier,x+rx-tier,top+2+tier,z+rz-tier,roof);
 w.fill(x-rx+2,top+2,z+rz-1,x-rx+2,top+5,z+rz-1,8);
 if(shop){
  w.fill(front,26,z-1,front,29,z+1,0);
  for(const v of [z-3,z+3])w.fill(front,27,v-1,front,28,v+1,11);
  for(let v=z-rz;v<=z+rz;v++)for(let d=1;d<=2;d++)w.set(front+face*d,30,v,v%2===0?7:9);
  const back=x-face*(rx-1);
  w.fill(back,26,z-3,back,27,z+3,7);
  for(const v of [z-3,z,z+3])w.set(back,28,v,shop==='flowers'?5:shop==='film'?3:9);
  w.fill(Math.min(x,x+face),26,z+3,Math.max(x,x+face),26,z+4,7);
  w.fill(x-rx+1,31,z-rz+1,x+rx-1,31,z+rz-1,7);
 }else{
  w.fill(front,26,z,front,28,z,4);
  w.fill(front+face,29,z-2,front+face,29,z+2,9);
  for(const v of [z-rz,z+rz])w.fill(front+face*2,26,v,front+face*2,27,v,8);
  if(style==='garden')for(let v=z-2;v<=z+2;v++)if(v!==z)w.set(front+face*2,27,v,5);
 }
}

function planeTree(w,x,z,h,leanX,leanZ=0){
 w.fill(x,26,z,x,25+h,z,4);
 for(let step=1;step<=3;step++){
  const branchY=25+h+Math.floor(step/2),xx=x+leanX*step,zz=z+leanZ*step;
  w.fill(xx,branchY,zz,xx,branchY+1,zz,4);
 }
 w.disc(x+leanX*2,27+h,z+leanZ*2,4,5);
 w.disc(x+leanX,28+h,z+leanZ,5,5);
 w.disc(x-leanX,29+h,z-leanZ+1,4,5);
 w.disc(x+leanX*2,30+h,z+leanZ*2-1,2,5);
}

export function buildWukang(w){
 const b=WUKANG.bounds;
 for(let x=b.minX;x<=b.maxX;x++)for(let z=b.minZ;z<=b.maxZ;z++){
  if(w.surfaceAt(x,z)<26)continue;
  const distance=roadDistance(x,z);
  if(distance<=WUKANG_ROAD_WIDTH)w.set(x,25,z,3);
  else if(w.get(x,25,z)===3&&z>=176&&z<=182)continue; // Existing Huaihai carriageway.
  else if(distance<=7)w.set(x,25,z,9);
  else if(x<-288&&Math.abs(z-179)>5)w.set(x,25,z,1);
 }
 for(const house of WUKANG_HOUSES){
  const {x,z,rx,rz,face}=house,front=x+face*rx;
  if(house.gate)continue;
  const center=roadX(z);
  for(let xx=Math.min(front,center);xx<=Math.max(front,center);xx++){
   for(let zz=z-2;zz<=z+2;zz++)if(w.get(xx,25,zz)!==3)w.set(xx,25,zz,9);
  }
 }
 mansion(w);
 for(const house of WUKANG_HOUSES)villa(w,house);
 for(let i=0;i<12;i++)for(const side of [-1,1]){
  const z=54+i*8+(side>0?3:0),x=roadX(z)+side*6;
  planeTree(w,x,z,5+i%3,-side);
 }
 for(const [x,z] of [[-330,171],[-316,174],[-302,174],[-291,173]])planeTree(w,x,z,5,1);
 w.fill(-277,25,187,-270,25,192,9);
 buildHuaihaiFrontage(w);
}

function buildHuaihaiFrontage(w){
 // Transpose the same villa model so the houses address Huaihai rather than Wukang Road.
 const rotated={
  set:(x,y,z,id)=>w.set(z,y,x,id),
  fill:(x,y,z,xx,yy,zz,id)=>w.fill(z,y,x,zz,yy,xx,id)
 };
 for(const house of huaihaiHouses){
  const {x,z,rx,rz,face}=house,front=z+face*rz,sidewalk=179-face*5;
  w.fill(x-2,25,Math.min(front,sidewalk),x+2,25,Math.max(front,sidewalk),9);
  villa(rotated,{...house,x:z,z:x,rx:rz,rz:rx});
 }
 for(let x=-272;x<=-221;x+=10){
  planeTree(w,x,173,6,0,1);
  planeTree(w,x+4,186,5,0,-1);
 }
}

const asphalt=[.37,.42,.43],ochre=[.88,.75,.58],brick=[.84,.58,.46],stone=[1.10,1.02,.86],glass=[1.13,.73,.32],leaves=[.78,1.04,.71];
const wood=[.81,.67,.54],bark=[1.11,.97,.77],slate=[.39,.47,.51];
export function wukangShade(x,y,z,id){
 if(!wukangReserved(x,z))return;
 if(id===3)return y===25?asphalt:slate;
 if(id===8)return brick;
 if(id===9)return y===25?ochre:stone;
 if(id===11)return glass;
 if(id===5)return leaves;
 if(id===7)return wood;
 if(id===4)return bark;
}
