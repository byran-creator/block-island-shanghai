var Hi=[168,210],Fn=[201,211];function Gi(n,t){if(n>=120-.5&&n<=283&&t>=203&&t<=210){let e=n-.5,i=192-N;return e<i?26:e<212?26+(e-i)/(212-i)*5:e<=255?31:Math.max(26,31-(e-255)/20*5)}return n>=117&&n<=124&&t>=187&&t<=210?26:null}var lt={forest:{x:223,z:362,radius:37,peak:35,noiseOffset:50,dx:-107,dz:103,arrival:{x:224,y:35,z:343,name:"\u7FE1\u7FE0\u6797\u5C9B"}},mountain:{x:281,z:368,radius:19,peak:34,noiseOffset:108,dx:-49,dz:308,arrival:{x:281,y:34,z:369,name:"\u5357\u90E8\u5C71\u5C9B"}},outer:{x:367,z:378,radius:19,peak:29,noiseOffset:149,dx:17,dz:23,arrival:{x:367,y:30,z:378,name:"\u8FDC\u5C9B"}}};var Lt={x:-3,z:13},hn=-293,Vi=-326,fn={x:hn+Lt.x,z:165+Lt.z},Ll={minX:Vi-1+Lt.x,maxX:hn+1+Lt.x,minZ:144+Lt.z,maxZ:172+Lt.z},ct={bounds:{minX:-336,maxX:-273,minZ:43,maxZ:199},mansion:{x:-311+Lt.x,z:162+Lt.z,top:61,bow:fn,bounds:Ll},arrival:{x:-272.5,y:26,z:184.5,name:"\u6B66\u5EB7\u5927\u697C \xB7 \u8857\u89D2\u5E7F\u573A",mapX:fn.x,mapZ:fn.z,viewTarget:{x:fn.x,y:43.5,z:fn.z}},road:[[-284,179],[-284,168],[-289,158],[-298,151],[-304,143],[-301,134],[-302,115],[-306,102],[-308,84],[-310,69],[-306,54],[-308,48]],signs:[[-280,29,172,"\u6B66\u5EB7\u5927\u697C \xB7 \u6DEE\u6D77\u4E2D\u8DEF"],[-297,29,137,"\u6B66\u5EB7\u8DEF \xB7 \u68A7\u6850\u8857\u533A"]]},Hn={bounds:{minX:-266,maxX:-221,minZ:86,maxZ:152},arrival:{x:-244.5,y:26,z:151.5,name:"\u8861\u590D\u91CC \xB7 \u4F4F\u5B85\u5C0F\u9662",viewTarget:{x:-244,y:28.4,z:137}},signs:[[-244.5,29.3,152,"\u8861\u590D\u91CC \xB7 \u4F4F\u5B85\u5C0F\u9662"]]},Wi=3.5,As=[["west-huaihai","\u6DEE\u6D77\u4E2D\u8DEF",-284,179,-211,179,3],["west-huaihai-corner","\u6DEE\u6D77\u4E2D\u8DEF\u8F6C\u89D2",-284,179,-284,191,3],["west-huaihai-south","\u6DEE\u6D77\u4E2D\u8DEF\u5357\u6BB5",-327,191,-284,191,3]],Rs=[{x:-269,z:165,rx:5,rz:4,face:1,style:"brick",height:12},{x:-254,z:164,rx:5,rz:5,face:1,style:"garden",height:10},{x:-241,z:165,rx:4,rz:4,face:1,style:"spanish",height:13},{x:-274,z:194,rx:4,rz:4,face:-1,style:"spanish",height:11},{x:-261,z:194,rx:5,rz:4,face:-1,style:"brick",height:12},{x:-228,z:194,rx:5,rz:4,face:-1,style:"garden",height:11}],Ss=[{x:-323,z:57,rx:6,rz:5,face:1,style:"spanish",height:12},{x:-290,z:59,rx:6,rz:5,face:-1,style:"brick",height:11},{x:-326,z:74,rx:6,rz:5,face:1,style:"brick",height:10},{x:-288,z:75,rx:6,rz:5,face:-1,style:"garden",height:12},{x:-324,z:91,rx:6,rz:5,face:1,style:"garden",height:11},{x:-289,z:94,rx:7,rz:6,face:-1,style:"spanish",height:13},{x:-322,z:107,rx:6,rz:5,face:1,style:"brick",height:11,shop:"coffee"},{x:-286,z:111,rx:6,rz:5,face:-1,style:"garden",height:11,shop:"bookshop"},{x:-321,z:125,rx:6,rz:6,face:1,style:"spanish",height:10,shop:"flowers"},{x:-283,z:130,rx:6,rz:5,face:-1,style:"brick",height:12,shop:"film"},{x:-326,z:140,rx:6,rz:5,face:1,style:"garden",height:12},{x:-282,z:146,rx:7,rz:6,face:-1,style:"spanish",height:14},{x:-317,z:96,rx:2,rz:1,face:1,style:"garden",height:4,gate:!0}];function Cs(n,t){return n>=-336&&n<-288&&t>=40+Math.max(0,Math.floor((-n-319)/2))&&t<=201-Math.max(0,Math.floor((-n-322)/2))}function Es(n,t,e){return t>=n.minX&&t<=n.maxX&&e>=n.minZ&&e<=n.maxZ}function Gn(n,t){return Es(ct.bounds,n,t)||Es(Hn.bounds,n,t)?!0:n>=-287&&n<=-220&&t>=157&&t<=200&&Rs.some(e=>Math.abs(n-e.x)<=e.rx+1&&Math.abs(t-e.z)<=e.rz+2)}function Dl(n,t){let e=1/0;for(let i=1;i<ct.road.length;i++){let[r,s]=ct.road[i-1],[a,o]=ct.road[i],c=a-r,f=o-s,l=Math.min(1,Math.max(0,((n-r)*c+(t-s)*f)/(c*c+f*f)));e=Math.min(e,Math.hypot(n-r-c*l,t-s-f*l))}return e}function zs(n){for(let t=1;t<ct.road.length;t++){let[e,i]=ct.road[t-1],[r,s]=ct.road[t];if(n>=s&&n<=i)return Math.round(e+(r-e)*(i-n)/(i-s))}return ct.road.at(-1)[0]}function it(n,t){let e=hn-n;if(e<0||n<Vi)return!1;let i=162-Math.floor(e*.5)+(e===0?2:e===1?1:0),r=168+Math.floor(e/12)-(e===0?2:0);return t>=i&&t<=r}function Ul(n,t){return!it(n-1,t)||!it(n+1,t)||!it(n,t-1)||!it(n,t+1)}function Nl(n){let t=(e,i,r,s)=>n.set(e+Lt.x,i,r+Lt.z,s);for(let e=Vi-1;e<=hn+1;e++)for(let i=144;i<=172;i++){let r=it(e,i),s=r&&Ul(e,i),a=hn-e;if(!r){if(it(e-1,i)||it(e+1,i)||it(e,i-1)||it(e,i+1)){for(let l of[35,55,60])t(e,l,i,9);for(let l of[36,56])(e+i)%2===0&&t(e,l,i,3)}continue}t(e,25,i,9);let o=(a+8)%7,c=o===0||o===6,f=a<=3||i<=151||i>=165;for(let l=26;l<=61;l++)if(l<=31){let h=!s&&it(e-3,i)&&it(e+3,i)&&it(e,i-3)&&it(e,i+3),u=s&&(c||l>=30&&(o===1||o===5)||l===31&&(o===2||o===4));if(h){let d=l>=27&&l<=29&&o>=2&&o<=4;t(e,l,i,d?11:l<=29?7:9)}else(u||!f&&s)&&t(e,l,i,9)}else{let h=[35,55,60,61].includes(l),u=h||[32,39,43,47,51].includes(l),d=a<=3?i%2===0:[1,2,4].includes(a%6),p=(l-36)%4,m=s&&d&&!u&&(l<36||p>0);(u||s)&&t(e,l,i,m?11:h||l<36||l>55?9:8),s&&d&&p===0&&l>=36&&l<=52&&(it(e,i-1)||t(e,l,i-1,9),it(e,i+1)||t(e,l,i+1,9))}}}function Xi(n,t){let{x:e,z:i,rx:r,rz:s,face:a,style:o,height:c,shop:f,gate:l}=t,h=e+a*r,u=25+c,d=o==="brick"?8:9,p=o==="garden"?3:8;if(l){n.fill(e-r,26,i,e-r,u,i,d),n.fill(e+r,26,i,e+r,u,i,d),n.fill(e-r,u,i,e+r,u,i,p);return}n.fill(e-r,25,i-s,e+r,25,i+s,f?7:9);for(let m of[e-r,e+r])n.fill(m,26,i-s,m,u,i+s,d);for(let m of[i-s,i+s])n.fill(e-r,26,m,e+r,u,m,d);for(let m=30;m<=u-2;m+=4){for(let g=i-s+2;g<=i+s-1;g+=3){for(let x of[e-r,e+r])n.fill(x,m,g,x,m+1,g,11);n.set(h+a,m-1,g,9),f||n.set(h+a,m,g-1,4)}for(let g=e-r+2;g<=e+r-2;g+=3)for(let x of[i-s,i+s])n.fill(g,m,x,g,m+1,x,11)}n.fill(e-r-1,u+1,i-s-1,e+r+1,u+1,i+s+1,9);for(let m=0;m<=Math.min(r,s);m++)n.fill(e-r+m,u+2+m,i-s+m,e+r-m,u+2+m,i+s-m,p);if(n.fill(e-r+2,u+2,i+s-1,e-r+2,u+5,i+s-1,8),f){n.fill(h,26,i-1,h,29,i+1,0);for(let g of[i-3,i+3])n.fill(h,27,g-1,h,28,g+1,11);for(let g=i-s;g<=i+s;g++)for(let x=1;x<=2;x++)n.set(h+a*x,30,g,g%2===0?7:9);let m=e-a*(r-1);n.fill(m,26,i-3,m,27,i+3,7);for(let g of[i-3,i,i+3])n.set(m,28,g,f==="flowers"?5:f==="film"?3:9);n.fill(Math.min(e,e+a),26,i+3,Math.max(e,e+a),26,i+4,7),n.fill(e-r+1,31,i-s+1,e+r-1,31,i+s-1,7)}else{n.fill(h,26,i,h,28,i,4),n.fill(h+a,29,i-2,h+a,29,i+2,9);for(let m of[i-s,i+s])n.fill(h+a*2,26,m,h+a*2,27,m,8);if(o==="garden")for(let m=i-2;m<=i+2;m++)m!==i&&n.set(h+a*2,27,m,5)}}function Is(n,t,e,i,r,s=0){n.fill(t,26,e,t,25+i,e,4);for(let a=1;a<=3;a++){let o=25+i+Math.floor(a/2),c=t+r*a,f=e+s*a;n.fill(c,o,f,c,o+1,f,4)}n.disc(t+r*2,27+i,e+s*2,4,5),n.disc(t+r,28+i,e+s,5,5),n.disc(t-r,29+i,e-s+1,4,5),n.disc(t+r*2,30+i,e+s*2-1,2,5)}function Ps(n){let t=ct.bounds;for(let e=t.minX;e<=t.maxX;e++)for(let i=t.minZ;i<=t.maxZ;i++){if(n.surfaceAt(e,i)<26)continue;let r=Dl(e,i);if(r<=Wi)n.set(e,25,i,3);else{if(n.get(e,25,i)===3)continue;r<=7?n.set(e,25,i,9):e<-288&&Math.abs(i-179)>5&&n.set(e,25,i,1)}}for(let e of Ss){let{x:i,z:r,rx:s,rz:a,face:o}=e,c=i+o*s;if(e.gate)continue;let f=zs(r);for(let l=Math.min(c,f);l<=Math.max(c,f);l++)for(let h=r-2;h<=r+2;h++)n.get(l,25,h)!==3&&n.set(l,25,h,9)}Nl(n);for(let e of Ss)Xi(n,e);for(let e of Vn)Is(n,...e);n.fill(-277,25,187,-270,25,192,9),Ol(n)}function Ol(n){let t={set:(e,i,r,s)=>n.set(r,i,e,s),fill:(e,i,r,s,a,o,c)=>n.fill(r,i,e,o,a,s,c)};for(let e of Rs){let{x:i,z:r,rx:s,rz:a,face:o}=e,c=r+o*a,f=179-o*5;n.fill(i-2,25,Math.min(c,f),i+2,25,Math.max(c,f),9),Xi(t,{...e,x:r,z:i,rx:a,rz:s})}Bl(n)}function Bl(n){let{minX:t,maxX:e,minZ:i,maxZ:r}=Hn.bounds;n.fill(t,25,i,e,25,r,9),n.fill(-248,25,86,-240,25,154,6),n.fill(-265,25,95,-221,25,98,6),n.fill(-264,25,122,-223,25,125,6),n.fill(-245,25,136,-215,25,140,6);for(let[s,a,o,c,f]of[[-258,91,1,"brick",11],[-233,91,-1,"garden",10],[-258,103,1,"spanish",12],[-232,103,-1,"brick",14],[-257,115,1,"garden",10],[-231,116,-1,"brick",13],[-257,131,1,"brick",13],[-231,131,-1,"spanish",11],[-257,145,1,"garden",11],[-231,145,-1,"brick",15]])Xi(n,{x:s,z:a,rx:6,rz:4,face:o,style:c,height:f});for(let[s,a]of[[t,-249],[-239,e]])n.fill(s,26,r,a,26,r,8);for(let s of[-249,-239])n.fill(s,26,r,s,29,r,9);n.fill(-249,29,r,-239,29,r,8);for(let[s,a]of[[-250,137],[-239,144],[-251,124],[-237,124],[-251,97],[-237,97]])Is(n,s,a,4,0,1);for(let s of[-250,-238])n.fill(s,25,140,s+1,25,143,1),n.fill(s,26,142,s+1,26,142,7);n.fill(-218,25,137,-215,25,148,9)}var Vn=[[-331,169,5,-1],[-317,197,5,1],[-302,197,5,1],[-290,172,5,1]];for(let n=0;n<12;n++)for(let t of[-1,1]){let e=54+n*8+(t>0?3:0);Vn.push([zs(e)+t*6,e,5+n%3,-t])}for(let n=-272;n<=-221;n+=10)Vn.push([n,173,6,0,1],[n+4,186,5,0,-1]);var Ts=(n,t,e)=>(t*256+e)*512+n,ws=new Set;for(let[n,t,e,i,r=0]of Vn){for(let s=26;s<=25+e;s++)ws.add(Ts(n,s,t));for(let s=1;s<=3;s++){let a=25+e+Math.floor(s/2);for(let o=a;o<=a+1;o++)ws.add(Ts(n+i*s,o,t+r*s))}}var Yi={bounds:{minX:-244,maxX:-215,minZ:215,maxZ:248},arrival:{x:-228.5,y:26,z:219.5,name:"\u590D\u5174\u516C\u56ED \xB7 \u5317\u5165\u53E3",viewTarget:{x:-228.5,y:27,z:231}},signs:[[-228.5,29.5,218,"\u590D\u5174\u516C\u56ED \xB7 \u73AB\u7470\u82B1\u575B"]]},Ls=[["fuxing-middle","\u590D\u5174\u4E2D\u8DEF",-248,209,-138,209,2],["sinan-road","\u601D\u5357\u8DEF",-249,209,-249,298,2],["jinan-road","\u6D4E\u5357\u8DEF",-151,209,-151,298,2],["jianguo-middle","\u5EFA\u56FD\u4E2D\u8DEF",-249,253,-138,253,2],["taikang-road","\u6CF0\u5EB7\u8DEF",-249,298,-151,298,2]];function Ds(n,t){if(t<202||t>326||n<-258||n>-131)return!1;let e=Math.max(0,Math.floor((t-304)/3));return n>=-258+e&&n<=-131-e}var kl=[[-195,225,8,7,15,8],[-173,226,8,8,10,9],[-135,227,3,6,13,8],[-192,241,7,5,12,9],[-170,241,8,5,16,8],[-135,242,3,5,11,9],[-233,268,9,6,13,9],[-232,284,9,5,11,8],[-194,267,8,6,12,8],[-174,268,7,7,16,9],[-191,284,10,5,15,9],[-170,284,6,5,11,8],[-135,272,3,8,13,9],[-135,291,3,5,11,8],[-230,311,9,5,12,8],[-190,312,9,5,15,9],[-169,311,8,5,11,8]];function Fl(n,[t,e,i,r,s,a]){let o=t-i,c=t+i,f=e-r,l=e+r,h=25+s;n.fill(o-1,25,f-1,c+1,25,l+1,9);for(let u of[o,c])n.fill(u,26,f,u,h,l,a);for(let u of[f,l])n.fill(o,26,u,c,h,u,a);n.fill(o+1,25,f+1,c-1,25,l-1,7),n.fill(t-1,26,f,t+1,28,f,0),n.fill(t-2,29,f-1,t+2,29,f,9);for(let u=29;u<h-1;u+=4){for(let d of[f,l])for(let p=o+2;p<c-1;p+=3)n.fill(p,u+1,d,p+1,u+2,d,11),n.fill(p-1,u,d+(d===f?-1:1),p+1,u,d+(d===f?-1:1),9);for(let d of[o,c])for(let p=f+2;p<l-1;p+=3)n.fill(d,u+1,p,d,u+2,p,11);n.fill(o+1,u,f+1,c-1,u,l-1,7)}if(n.fill(o-1,h+1,f-1,c+1,h+1,l+1,9),a===8)for(let u=0;u<=3;u++)n.fill(o,h+2+u,f+u,c,h+2+u,l-u,8);else n.fill(o+2,h+2,f+2,c-2,h+2,l-2,3),n.fill(t-1,h+2,e-1,t+1,h+4,e+1,9)}function Us(n,t,e){n.fill(t,26,e,t,30,e,4),n.disc(t,29,e,2,5),n.disc(t,30,e,3,5),n.disc(t,31,e,2,5)}function Hl(n){let{minX:t,maxX:e,minZ:i,maxZ:r}=Yi.bounds;n.fill(t,25,i,e,25,r,1);for(let s of[t,e])n.fill(s,26,i,s,26,r,5);for(let s of[i,r]){n.fill(t,26,s,-231,26,s,5),n.fill(-226,26,s,e,26,s,5);for(let a of[-231,-226])n.fill(a,26,s,a,28,s,9)}n.fill(-230,25,212,-227,25,250,9),n.fill(t+1,25,230,e-1,25,233,9);for(let s of[220,243])n.fill(t+2,25,s,e-2,25,s+1,6);for(let s of[t+2,e-2])n.fill(s,25,219,s+1,25,244,6);for(let s of[-237,-221])for(let a of[225,238])Gl(n,s,a,s<-229?-1:1);Vl(n,-222,231);for(let[s,a,o]of[[-242,217,6],[-217,217,5],[-242,246,6],[-217,246,5],[-242,231,4],[-216,233,6]])Us(n,s,a),n.fill(s,31,a,s,25+o,a,4),n.disc(s,26+o,a,3,5),n.disc(s,27+o,a,2,5),n.disc(s-1,25+o,a+1,2.4,5);for(let[s,a]of[[-235,218],[-221,218],[-236,245],[-222,245]])n.disc(s,26,a,1.45,5),n.set(s,27,a,5);for(let[s,a]of[[-238,230],[-237,245],[-224,244],[-219,235]])n.fill(s-1,26,a,s+1,26,a,7)}function Gl(n,t,e,i){for(let r=t-6;r<=t+6;r++)for(let s=e-4;s<=e+4;s++){let a=(r-t)*i/5.5,o=(s-e)/3.75,c=Math.hypot(a,o);if(c>1.12)continue;let f=Math.atan2(o,a),l=.22+(f+Math.PI)*.095,h=c>.87||Math.abs(c-l)<.15;n.set(r,25,s,h?5:c<.16?9:10),c>.87&&c<1&&Math.abs(o)<.45&&Math.abs(a)>.76&&n.set(r,26,s,5)}}function Vl(n,t,e){for(let i=t-3;i<=t+3;i++)for(let r=e-3;r<=e+3;r++){let s=Math.hypot(i-t,r-e);s<=2?n.set(i,25,r,11):s<=2.85&&n.set(i,26,r,9)}n.set(t,26,e,9),n.set(t,27,e,9)}function Ns(n){n.fill(-160,25,200,-156,25,206,6),n.fill(-230,25,200,-227,25,206,6);for(let t of kl)Fl(n,t);Hl(n);for(let[t,e]of[[-202,224],[-163,225],[-202,242],[-158,244],[-223,262],[-201,277],[-161,277],[-242,308],[-202,308]])Us(n,t,e)}var pt={x:50,z:-21,south:-3,north:-39,y:26,width:5},un={start:-336,join:-216},Os=n=>-21+.035*(n-62),Zi=[[-336,-65],[-308,-59],[-280,-64],[-252,-55],[-231,-40],[-216,Os(-216)]],Bs=n=>n*n*(3-2*n);function Dt(n){if(n>=un.join)return Os(n);for(let t=1;t<Zi.length;t++){let[e,i]=Zi[t-1],[r,s]=Zi[t];if(n<=r)return i+(s-i)*Bs(Math.max(0,(n-e)/(r-e)))}}var Ut=n=>6.5+2.5*Bs(Math.max(0,Math.min(1,(n+254)/38))),wt=(n,t)=>n<=88&&Math.abs(t-Dt(n))<=Ut(n);function ks(n,t,e){return Math.abs(n-pt.x)<=pt.width+2&&e>=pt.north-1&&e<=pt.south+1&&t>=24&&t<=37}function Fs(n,t=[],e=-224){for(let o=e;o<=88;o++){let c=Dt(o),f=Ut(o);for(let l=Math.ceil(c-f);l<=Math.floor(c+f);l++)n.fill(o,15,l,o,142,l,0),n.set(o,14,l,6)}for(let o of t)for(let c of o.samples)if(wt(c.x,c.z)&&c.x<pt.x-12)for(let f=-o.width;f<=o.width;f++)for(let l=-o.width;l<=o.width;l++)n.set(Math.round(c.x)+f,25,Math.round(c.z)+l,9);let{x:i,north:r,south:s,width:a}=pt;for(let o=r;o<=s;o++)n.fill(i-a,25,o,i+a,25,o,9),n.fill(i-a,26,o,i+a,36,o,0);for(let o of[r,-21,s])n.fill(i-a,14,o-1,i+a,24,o+1,9);for(let o of[-1,1])for(let c=r;c<=s;c++)n.set(i+o*(a+1),26,c,9)}function qi(n,t){let{rx:e,rz:i,height:r,style:s}=n,a=t-26,o=a>=r-10;if(t<=31)return{rx:e,rz:i,cut:0,shift:0};if(s==="ribbon")return{rx:e-(o?2:1),rz:i,cut:2,shift:0};if(s==="terrace"){let c=o?2:a>=15?1:0;return{rx:e-c,rz:i-c,cut:c+1,shift:0}}return s==="split"?{rx:e-(o?2:1),rz:i-1,cut:1,shift:-1}:s==="fin"?{rx:e-1,rz:i-(o?2:1),cut:0,shift:0}:{rx:e-(o?2:1),rz:i-(o?2:1),cut:1,shift:0}}function He(n,t,e){let i=Math.abs(t-n.shift),r=Math.abs(e);return i<=n.rx&&r<=n.rz&&i+r<=n.rx+n.rz-n.cut}function Hs(n,t){let{x:e,z:i,rx:r,rz:s,height:a,style:o}=t,c=25+a;n.fill(e-r,25,i-s,e+r,25,i+s,9);for(let l=26;l<=c;l++){let h=qi(t,l),u=qi(t,l+1);for(let d=-r;d<=r;d++)for(let p=-s;p<=s;p++){if(!He(h,d,p))continue;if(l===c||!He(u,d,p)){n.set(e+d,l,i+p,9);continue}let m=Math.abs(d-h.shift)===h.rx?p:d;if(!(!He(h,d-1,p)||!He(h,d+1,p)||!He(h,d,p-1)||!He(h,d,p+1)))continue;let x=l>=27&&l<=30&&Math.abs(m)>=1&&Math.abs(m)<=3,_=l>=c-2,E=o==="ribbon"&&(l-32)%4===0||o==="terrace"&&(l-32)%5===0,T=o==="frame"&&Math.abs(m)===2||o==="fin"&&m%3===0;n.set(e+d,l,i+p,l<=31?x?11:9:_||T?3:E?9:11)}}let f=qi(t,c);if(n.fill(e+f.shift-2,c+1,i-1,e+f.shift+2,c+2,i+1,3),o==="frame"||o==="ribbon")for(let l of[-1,1]){let h=i+l*(f.rz-1);n.fill(e-2,c+1,h,e+2,c+1,h,9)}}var be=n=>n-10,Wn=14,Xn={bounds:{minX:-336,maxX:-218,minZ:-90,maxZ:43},temple:{minX:-321,maxX:-288,minZ:be(-28),maxZ:be(18)},arrival:{x:-303.5,y:26,z:be(19.5),name:"\u9759\u5B89\u5BFA \xB7 \u5357\u4EAC\u897F\u8DEF\u5C71\u95E8",viewTarget:{x:-303.5,y:35,z:be(-9)}},signs:[[-303.5,30.1,be(17.6),"\u9759\u5B89\u5BFA \xB7 \u5C71\u95E8"],[-270.5,30.1,9.8,"\u4E45\u5149\u767E\u8D27"],[-317.5,30.1,32.2,"\u767E\u4E50\u95E8"],[-253.5,31,5.7,"\u9759\u5B89\u5609\u91CC\u4E2D\u5FC3"],[-298.5,29,31.6,"\u9759\u5B89\u516C\u56ED"]]},Vs=[["jingan-nanjing-west","\u5357\u4EAC\u897F\u8DEF",-331,Wn,-206,Wn,2],["jingan-huashan","\u534E\u5C71\u8DEF",-326,-34,-326,42,2],["jingan-changde","\u5E38\u5FB7\u8DEF",-281,-31,-281,42,2]],Ws=[{id:"shanmen",x:-304,z:16,rx:7,rz:2,roof:33,layers:3,style:"xieshan"},{id:"drum",x:-317,z:10,rx:2,rz:2,roof:33,layers:2,style:"square",upperRoof:38,upperLayers:3},{id:"bell",x:-291,z:10,rx:2,rz:2,roof:33,layers:2,style:"square",upperRoof:38,upperLayers:3},{id:"west-cloister",x:-318,z:-3,rx:1,rz:9,roof:31,layers:2,style:"xieshan",noEaveDetail:!0},{id:"east-cloister",x:-290,z:-3,rx:1,rz:9,roof:31,layers:2,style:"xieshan",noEaveDetail:!0},{id:"mahavira",x:-304,z:-5,rx:9,rz:5,roof:33,layers:3,upper:!0,upperRoof:39,upperLayers:5,style:"wudian"},{id:"dharma",x:-300,z:-21,rx:8,rz:4,roof:33,layers:3,upper:!0,upperRoof:40,upperLayers:4,style:"xieshan"}].map(n=>({...n,z:be(n.z)})),$i={x:-316,z:be(-23),firstTier:28,tiers:7},xp=[...Ws.flatMap(({id:n,x:t,z:e,rx:i,rz:r,roof:s,layers:a,style:o,upper:c,upperRoof:f,upperLayers:l,noEaveDetail:h})=>[{id:n,x:t,z:e,y:s,rx:i+1,rz:r+1,layers:a,style:o,chiwen:!h&&o!=="square",eaveDetail:!h},...f?[{id:n+"-upper",x:t,z:e,y:f,rx:o==="square"?i+1:i-(n==="mahavira"?0:1),rz:o==="square"?r+1:r+(n==="mahavira"?1:0),layers:l,style:c?"wudian":o,chiwen:o!=="square",eaveDetail:!0}]:[]]),...Array.from({length:$i.tiers},(n,t)=>{let{x:e,z:i,firstTier:r}=$i,s=t<2?3:2,a=t<3?3:2,o=r+(t<3?t*4:12+(t-3)*3)+a;return{id:"pagoda-"+t,x:e,z:i,y:o,rx:s+1,rz:s+1,layers:2,style:"square",chiwen:!1,eaveDetail:t%2===0&&t<6}})],Wl=[{x:-312,z:-46,rx:7,rz:4,height:43,style:"ribbon"},{x:-271,z:2,rx:4,rz:6,height:10,style:"retail"},{x:-254,z:-3,rx:7,rz:7,height:46,style:"frame"},{x:-236,z:-6,rx:7,rz:6,height:36,style:"terrace"},{x:-237,z:-25,rx:6,rz:5,height:39,style:"fin"},{x:-270,z:-21,rx:5,rz:6,height:28,style:"split"},{x:-318,z:35,rx:3,rz:3,height:10,style:"ballroom"}],Gs=(n,t)=>n.map((e,i)=>[e,t,5+i%2]),Xl=[...Gs([-278,-264,-255,-245,-234,-223,-212],Wn-4),...Gs([-320,-311,-297,-288,-277,-269,-263,-246,-236,-225,-218,-212],Wn+5)],Yl=[...Xl,[-311,40,4],[-299,38,5],[-289,38,5]],Zl=(n,t,e)=>t>=n.minX&&t<=n.maxX&&e>=n.minZ&&e<=n.maxZ;function Xs(n,t){return n>=-288||n<-336||t<-104||t>43?!1:n>=-336+Math.max(0,Math.floor((-96-t)/2))}var Ys=(n,t,e)=>t>=25&&Zl(Xn.temple,n,e);function Ft(n,t,e,i,r,s,a,o="xieshan"){for(let f=0;f<a;f++){let l=Math.max(0,r-f),h=Math.max(o==="square"?0:1,s-Math.floor((f+1)*.72));for(let u=t-l;u<=t+l;u++)for(let d=e-h;d<=e+h;d++){let p=u===t-l||u===t+l||d===e-h||d===e+h,m=(u===t-l||u===t+l)&&(d===e-h||d===e+h);n.set(u,i+f,d,f===a-1||m||f===0&&p?7:4)}}n.set(t,i,e,7);let c=Math.max(0,r-(a-1));o==="square"?n.set(t,i+a,e,7):n.fill(t-Math.max(1,c-1),i+a,e,t+Math.max(1,c-1),i+a,e,7);for(let f of[-1,1])for(let l of[-1,1])n.set(t+f*r,i+1,e+l*s,7),a>2&&r>1&&n.set(t+f*(r-1),i+2,e+l*s,7)}function ql(n,t){let{id:e,x:i,z:r,rx:s,rz:a,roof:o,layers:c,style:f,upperRoof:l,upperLayers:h}=t,u=i-s,d=i+s,p=r-a,m=r+a;if(n.fill(u,25,p,d,25,m,9),e==="shanmen"){n.fill(u,26,p,d,29,m,9);for(let g of[0,-4,4])n.fill(i+g-1,26,p,i+g+1,28,m,0),g!==0&&n.fill(i+g-1,26,r,i+g+1,28,r,8);n.fill(u+1,30,p+1,d-1,32,m-1,8);for(let g=u+1;g<=d-1;g+=2)for(let x of[p,m])n.fill(g,30,x,g,32,x,4);Ft(n,i,r,o,s+1,a+1,c,f);return}if(e==="bell"||e==="drum"){n.fill(u,26,p,d,29,m,9),n.fill(i-1,30,r-1,i+1,32,r+1,8),Ft(n,i,r,o,s+1,a+1,c,"square");for(let g of[i-1,i+1])for(let x of[r-1,r+1])n.fill(g,35,x,g,37,x,4);Ft(n,i,r,l,s+1,a+1,h,"square");return}if(e==="west-cloister"||e==="east-cloister"){let g=e==="west-cloister"?1:-1;n.fill(u,26,p,d,30,m,8);for(let x=p;x<=m;x+=3)n.fill(i+g,26,x,i+g,30,x,4);Ft(n,i,r,o,s+1,a+1,c,f);return}if(e==="mahavira"){n.fill(u-1,26,p-1,d+1,27,m+1,9),n.fill(u+1,28,p+1,i-2,32,m-1,8),n.fill(i+2,28,p+1,d-1,32,m-1,8),n.fill(i-2,28,p+1,i+2,32,p+1,8),n.fill(i-2,32,m-1,i+2,32,m-1,4);for(let _=u;_<=d;_+=3)if(_!==i)for(let E of[p,m])n.fill(_,28,E,_,32,E,4);n.fill(i-1,26,p-1,i+1,28,m+1,0),Ft(n,i,r,o,s+1,a+1,c,"wudian");let g=s-2,x=a-1;n.fill(i-g,36,r-x,i+g,38,r+x,8);for(let _=i-g;_<=i+g;_+=3)n.fill(_,36,r+x,_,38,r+x,4);Ft(n,i,r,l,g+2,x+2,h,"wudian");return}if(e==="dharma"){n.fill(u,26,p,d,27,m,9),n.fill(u+1,28,p+1,d-1,32,m-1,8),n.fill(-305,26,p+1,-303,28,m+1,0),Ft(n,i,r,o,s+1,a+1,c,"xieshan");let g=s-3,x=a-2;n.fill(i-g,36,r-x,i+g,39,r+x,8),Ft(n,i,r,l,g+2,x+2,h,"wudian")}}function $l(n,{x:t,z:e,firstTier:i,tiers:r}){n.fill(t-3,26,e-3,t+3,27,e+3,9);let s=i;for(let a=0;a<r;a++){let o=a<2?3:2,c=a<3?3:2;n.fill(t-o,s,e-o,t+o,s+c-1,e+o,8);let f=s+c;Ft(n,t,e,f,o+1,o+1,2,"square"),s+=c+1}n.fill(t-2,s,e-2,t+2,s+1,e+2,7),n.fill(t,s+2,e,t,s+6,e,7)}function Jl(n,t,e,i){n.fill(t,26,e,t,25+i,e,4);for(let r of[1,2])for(let s of[-1,1])n.set(t+s*r,24+i+r,e,4);n.disc(t,25+i,e,2,5),n.disc(t,26+i,e,3,5),n.disc(t,27+i,e,2,5),n.set(t,25+i,e,4)}function Zs(n,{x:t,z:e,rx:i,rz:r},s){for(let a=t-i-1;a<=t+i+1;a++)for(let o=e-r-1;o<=e+r+1;o++)if(!n.get(a,25,o)||wt(a,o)||n.get(a,26,o)||n.get(a,28,o)||s(a,o))return!1;return!0}function qs(n,{x:t,z:e,rx:i,rz:r,height:s,style:a}){let o=25+s;n.fill(t-i,25,e-r,t+i,25,e+r,9);for(let c=26;c<=o;c++){let f=i,l=r,h=c===29||c===o;for(let u=t-f;u<=t+f;u++)for(let d of[e-l,e+l]){let p=c>=28&&!h&&u>t-f&&u<t+f&&(u-t+f)%3!==0;n.set(u,c,d,p?11:a==="ballroom"?8:9)}for(let u=e-l+1;u<e+l;u++)for(let d of[t-f,t+f])n.set(d,c,u,!h&&c>=30&&(u-e+l)%3!==0?11:9);(c===o||c===29)&&n.fill(t-f+1,c,e-l+1,t+f-1,c,e+l-1,9)}if(n.fill(t-2,o+1,e-1,t+2,o+2,e+1,3),a==="retail"||a==="ballroom"){let c=a==="ballroom"?-1:1,f=e+c*r;n.fill(t-2,26,f,t+2,28,f,0),n.fill(t-i,30,f+c,t+i,30,f+c,9)}}function $s(n,t){let e=Xn.temple;n.fill(e.minX,25,e.minZ,e.maxX,25,e.maxZ+1,9);for(let s of[e.minX,e.maxX])n.fill(s,26,e.minZ,s,29,e.maxZ-1,8);n.fill(e.minX,26,e.minZ,e.maxX,29,e.minZ,8);for(let s of Ws)ql(n,s);$l(n,$i);let i=-290,r=7;n.fill(i-1,26,r-1,i+1,27,r+1,9),n.fill(i,28,r,i,40,r,9),n.set(i,41,r,7),n.fill(-314,25,30,-287,25,42,1),n.fill(-308,25,30,-304,25,42,9),n.fill(-311,25,35,-289,25,37,6);for(let[s,a,o]of Yl)Jl(n,s,a,o);for(let s of Wl)Zs(n,s,t)&&(s.height>20?Hs(n,s):qs(n,s))}function Js(n,t){for(let r=un.start;r<=-232;r++){let s=Dt(r),a=Ut(r);for(let o of[-1,1]){let c=o<0?Math.ceil(s-a)-1:Math.floor(s+a)+1;n.fill(r,19,c,r,24,c,9);for(let f=0;f<3;f++)n.set(r,25,c+o*f,9)}}let e=-84,i=-35;n.fill(-328,25,e,-324,25,i,9);for(let r of[-1,1]){let a=Math.round(Dt(-326)+r*(Ut(-326)+2));n.fill(-328,19,a,-324,24,a,9)}for(let r of[-328,-324])for(let s=e;s<=i;s++)wt(r,s)&&n.set(r,26,s,9);for(let r of[-310,-291,-272,-252,-234])for(let s of[-1,1]){let c=[];for(let u=r-4-1;u<=r+4+1;u++)c.push(Dt(u)+s*Ut(u));let f=s<0?Math.floor(Math.min(...c)):Math.ceil(Math.max(...c)),h={...r===-234&&s===-1?{x:-262,z:-90}:{x:r,z:f+s*7},rx:4,rz:3,height:10+(r+336)%7,style:"frame"};Zs(n,h,t)&&qs(n,h)}}var jl=-288,rt={min:-336,minZ:-224,max:400},N=56,w={jinmao:{x:191.5,z:78.5,top:99},swfc:{x:217.5,z:90.5,top:112},shanghai:{x:189.5,z:106.5,top:136}},U={x:126,z:42,top:108},dn={dx:35,dz:280},I=n=>n<0?136.125+1.05*Math.min(-n,64)+.42*Math.max(0,-n-64):n<=124?108+50*((n-48)/64)**2:108+50*(76/64)**2+(n-124)*.55,Yn=n=>I(n)-18-N,pn=n=>I(n)+9,Z={x:Math.round(I(-66)-122),z:-66,top:83},ji=(n,t)=>n>=Yn(t)&&n<=pn(t),Ki=-150;function js(n,t,e){let i=Ki+Math.round(2*Math.sin(n*.037));return t>=i?e:Math.min(e,Math.max(9,25+(t-i)*2))}function Ks(n,t,e){if(Math.hypot(n-88,t-332)<65&&(e=Math.max(e,25-Math.floor(Math.max(0,Math.hypot(n-88,t-332)-59)*2))),n>=254&&n<=266&&t>=219&&t<=236)return e;if(Ds(n,t))return 25;if(n<un.join&&t>=-74&&t<=-21&&wt(n,t))return 14;if(Xs(n,t))return 25;if(t>=rt.minZ&&t<=244){let i=n-I(t);if(ji(n,t))return 7+Math.floor(Math.abs((i+N/2+4.5)/(13.5+N/2))*5);if(Cs(n,t)||n>=jl&&n<Yn(t)-1&&t<=242&&(t<202||n>=102-N)||i>10&&n<(t<0?rt.max:317)&&t<=234)return 25}return e}var ve=(n,t,e,i=2)=>({id:n,name:t,points:e,width:i}),ie=[ve("nanpu","\u5357\u6D66\u98CE\u683C\u659C\u62C9\u6865",[[176-N,190,26],[176-N,206,26],[192-N,206,26],[212,206,31],[255,206,31],[275,206,26],[282,206,26]],3),ve("city","\u9646\u5BB6\u5634\u6EE8\u6C5F\u6B65\u9053",[[124,54,26],[139,54,26],[139,110,26],[183,122,26],[215,174,26]]),ve("mountain","\u5357\u90E8\u5C71\u5C9B\u6865",[[321,348,26],[313,360,26],[298,366,30],[lt.mountain.arrival.x,lt.mountain.arrival.z,34]]),ve("forest","\u7FE1\u7FE0\u8DE8\u6D77\u6865",[[305,342,26],[289,342,26],[279,342,28],[250,343,31],[lt.forest.arrival.x,lt.forest.arrival.z,35]]),ve("sand","\u91D1\u6C99\u8DE8\u6D77\u6865",[[30,190,26],[30,204,26],[65,210,28],[65,230,29]]),ve("home","\u751F\u6D3B\u5C9B\u8FDE\u63A5\u6865",[[65,230,29],[50,257,29],[45,285,26],[45,329,26],[75,329,26]]),ve("outer","\u8FDC\u5C9B\u8FDE\u63A5\u6865",[[346,349,26],[346,355,26],[360,367,29],[lt.outer.arrival.x,lt.outer.arrival.z,30]])];function Qs(n){let t=[];for(let e=1;e<n.points.length;e++){let[i,r,s]=n.points[e-1],[a,o,c]=n.points[e],f=Math.max(Math.abs(a-i),Math.abs(o-r))*2;for(let l=e===1?0:1;l<=f;l++){let h=l/f;t.push({x:Math.round(i+(a-i)*h),z:Math.round(r+(o-r)*h),y:Math.round(s+(c-s)*h)})}}return t}function to(n,t,e){return t>=10&&t<=59&&e>=200&&e<=212&&Hi.some(i=>Math.abs(n-i)<=1)||t>=25&&Object.values(w).some(i=>Math.abs(n+.5-i.x)<=12&&Math.abs(e+.5-i.z)<=13)?!0:ie.some(i=>i.samples.some(r=>Math.abs(n-r.x)<=i.width&&Math.abs(e-r.z)<=i.width&&t>=r.y-1&&t<=r.y+2))}for(let n of ie)n.samples=Qs(n);function Kl(n,t,e){return{set:(i,r,s,a)=>n.set(i+t,r,s+e,a),fill:(i,r,s,a,o,c,f)=>n.fill(i+t,r,s+e,a+t,o,c+e,f),disc:(i,r,s,a,o)=>n.disc(i+t,r,s+e,a,o)}}function Ql(n){let t=(e,i,r,s)=>n.set(Math.floor(w.swfc.x)+r-71,i,Math.floor(w.swfc.z)-e+145,s);return{set:t,fill:(e,i,r,s,a,o,c)=>{for(let f=e;f<=s;f++)for(let l=i;l<=a;l++)for(let h=r;h<=o;h++)t(f,l,h,c)}}}function Ji(n,t,e,i=10){for(let r=-i;r<=i;r++)for(let s=-i;s<=i;s++){let a=t+r,o=e+s;a>I(o)+9&&(n.fill(a,15,o,a,24,o,3),n.set(a,25,o,9))}}function eo(n){n.fill(110,23,116,124,28,121,0),n.fill(107,24,117,109,28,119,0),n.fill(104,25,117,106,28,119,0);for(let t=rt.minZ;t<=236;t++)for(let e=Math.ceil(Yn(t));e<=pn(t);e++)n.fill(e,18,t,e,25,t,0);Ji(n,w.jinmao.x-.5,w.jinmao.z-.5),Ji(n,w.swfc.x-.5,w.swfc.z-.5,11);{let t=Kl(arguments[0],w.jinmao.x-123.5,w.jinmao.z-62.5),e={x:123.5,z:62.5};for(let i=26;i<99;i++){let r=(i-26)/73,s=i%9===7||i%9===8,a=8-Math.floor(r*8)*.75+(s?1:0);for(let o=115;o<=131;o++)for(let c=54;c<=70;c++){let f=Math.abs(o+.5-e.x),l=Math.abs(c+.5-e.z),h=Math.max(f,l)<=a&&f+l<=a*1.45,u=Math.max(f,l)>=a-1||f+l>=a*1.45-1.4;h&&(u||s)&&t.set(o,i,c,s||f===l?9:11)}}t.fill(121,26,67,125,31,72,0),t.fill(122,25,69,124,25,72,12),t.disc(123,90,62,4,9),t.fill(121,91,60,125,94,64,0),t.fill(122,90,61,124,90,63,12),t.fill(123,96,62,123,99,62,9);for(let i=91;i<=94;i++)for(let r=-3;r<=3;r++)for(let s=-3;s<=3;s++)Math.abs(r)+Math.abs(s)<=5&&(Math.abs(r)===3||Math.abs(s)===3||Math.abs(r)+Math.abs(s)===5)&&t.set(123+r,i,62+s,r===0||s===0?9:11);t.fill(120,95,59,126,99,65,0);for(let i=95;i<=99;i++)t.disc(123,i,62,Math.max(.5,3.7-(i-95)*.8),9)}{let t=Ql(arguments[0]),e={x:145.5,z:71.5};for(let i=26;i<=111;i++){let r=(i-26)/85,s=9-Math.floor(r*4),a=7-Math.floor(r*4);for(let o=136;o<=154;o++)for(let c=64;c<=78;c++){let f=Math.abs(o+.5-e.x),l=Math.abs(c+.5-e.z);f>s||l>a||i>=96&&i<=107&&f<=3+(i-96)*.12||(f>=s-1||l>=a-1||i%12===1||i===95||i>=108)&&t.set(o,i,c,f>=s-1||i>=108?9:11)}}t.fill(143,26,77,147,31,83,0),t.fill(144,25,80,146,25,84,12),t.fill(141,103,70,149,103,72,12),t.fill(141,104,69,149,104,69,11),t.fill(141,104,73,149,104,73,11)}for(let t=64;t<=112;t++){let e=Math.floor(Yn(t)-2);for(let i=e-3;i<=e-1;i++)n.set(i,25,t,9),n.fill(i,26,t,i,28,t,0);t%12===4&&(n.fill(e-1,26,t,e-1,28,t,9),n.set(e-1,29,t,12))}n.fill(50-N,25,76,57-N,25,81,1),n.fill(50-N,26,76,57-N,29,81,0);for(let t of Object.values(w))Ji(n,t.x-.5,t.z-.5,13)}function no(n,t=()=>!1){for(let e of ie){let i=Qs(e);if(e.samples=i,e.id==="nanpu"){for(let r=117;r<=282;r++)for(let s=187;s<=209;s++){let a=Gi(r+.5,s+.5);if(a===null)continue;let o=Math.floor(a+1e-6)-1;n.fill(r,o+1,s,r,Math.min(143,o+25),s,0),n.set(r,o,s,9)}continue}for(let r of i)for(let s=-e.width;s<=e.width;s++)for(let a=-e.width;a<=e.width;a++)n.fill(r.x+s,r.y,r.z+a,r.x+s,r.y+2,r.z+a,0),n.set(r.x+s,r.y-1,r.z+a,e.id==="nanpu"?9:7);for(let r=10;r<i.length-10;r+=28){let s=i[r],a=i[Math.min(r+2,i.length-1)],o=Math.abs(a.x-s.x)>=Math.abs(a.z-s.z);for(let c of[-1,1]){let f=s.x+(o?0:c*(e.width+1)),l=s.z+(o?c*(e.width+1):0);t(f,l)||ie.some(h=>h.samples.some(u=>Math.abs(f-u.x)<=h.width&&Math.abs(l-u.z)<=h.width))||(n.fill(f,Math.min(n.surfaceAt(f,l),s.y-1),l,f,s.y-1,l,9),n.set(f,s.y,l,9),n.set(f,s.y+1,l,12))}}}for(let e of Hi){for(let i of Fn){let r=Math.min(25,n.surfaceAt(e,i)-1);n.fill(e-1,r,i-1,e+1,59,i+1,9),n.fill(e,49,i,e,58,i,10)}n.fill(e-1,55,Fn[0],e+1,57,Fn[1],9)}}var Qi={x:U.x,z:U.z,y:70,radius:4.25,arrival:{x:U.x+.1,y:70,z:U.z-.7},exit:{x:U.x+.1,y:70,z:U.z-.7},snacks:{x:U.x+2.3,y:70,z:U.z+1.8},crystal:{x:U.x-2.1,y:71.5,z:U.z+1.3}};function io(n){n.fill(U.x-1,69,48,U.x+1,72,50,0);for(let t=U.x-5;t<=U.x+5;t++)for(let e=U.z-5;e<=U.z+5;e++){let i=Math.hypot(t-U.x,e-U.z);if(i<=4.6)for(let r=70;r<=71;r++)n.set(t,r,e,0);if(i<=3.2&&n.set(t,72,e,0),i<=3.8)for(let r=68;r<=69;r++)n.set(t,r,e,0)}n.fill(U.x-1,68,U.z-1,U.x+1,69,U.z+1,9)}var tc={office:{id:"towerOffice",name:"\u529E\u516C\u4F53\u9A8C\u5C42",y:46},books:{id:"duoyun",name:"52F \xB7 \u6735\u4E91\u4E66\u9662",y:66}},Cp={x:w.shanghai.x,y:26,z:w.shanghai.z-3},zp={id:"shanghai-tower-office",name:"\u4E0A\u6D77\u4E2D\u5FC3 \xB7 \u529E\u516C\u5C42",x:w.shanghai.x,y:26,z:w.shanghai.z+4.5},Ip=[{x:w.shanghai.x-3.1,y:46,z:w.shanghai.z-1.7},{x:w.shanghai.x+3.1,y:46,z:w.shanghai.z-1.7}];function ro(n,t){for(let e of Object.values(tc))for(let i=178;i<=201;i++)for(let r=95;r<=118;r++){let s=i+.5-w.shanghai.x,a=r+.5-w.shanghai.z,o=Math.hypot(s,a),c=Math.atan2(a,s),f=t(e.y+2,c)-.5;o<=f+.1&&(n.set(i,e.y-1,r,9),n.set(i,e.y+5,r,9));for(let l=e.y;l<e.y+5;l++)o<=t(l,c)+.5&&n.set(i,l,r,0)}for(let e=184;e<=195;e++)for(let i=101;i<=117;i++)Math.hypot(e+.5-w.shanghai.x,i+.5-w.shanghai.z)<6&&(n.fill(e,26,i,e,31,i,0),n.set(e,25,i,9));n.fill(187,26,110,191,30,118,0),n.fill(187,25,110,191,25,118,9)}var ec=[...[-18,-14,3,6].map(n=>({x:n,z:60.8})),...[-16,-9,-2,5].map(n=>({x:n,z:71.2}))];function nc(n){let t=2166136261;for(let e of n)t=Math.imul(t^e.charCodeAt(0),16777619);return t>>>0}var ic=["lane","warehouse","terrace","courtyard","deco"],Zn=["slab","setback","chamfer","split","lantern","slope"],so=["#497c94","#83a6b8","#527b80","#a3b1be","#546c86","#b7c3ca"],oo=["#d5d3c9","#adb3b9","#a59787","#e3daca","#b5b0aa","#b97f68"],rc={"ifc-north":"chamfer","ifc-south":"chamfer","boc-pudong":"slope",aurora:"slab","shangrila-river":"terrace","shangrila-grand":"setback","bank-shanghai":"lantern",stock:"split"},sc={"ifc-north":"#82a4b3","ifc-south":"#82a4b3","boc-pudong":"#557e89","shangrila-river":"#c4c9c9","shangrila-grand":"#b5bdc2",magnolia:"#acc2cf"};function $n(n){let t=nc(n.id),e=/back|infill|front/.test(n.id),i=n.bank==="west"&&e,r=I(n.z)-N-n.x,s=i?r>145&&t%5<2:n.bank==="east"&&!["convention","mall"].includes(n.kind)||n.kind==="glass",a=i&&r>100?["terrace","courtyard","deco"]:ic,o=n.form??rc[n.id]??(e?s?Zn[t%Zn.length]:a[t%a.length]:s?Zn[t%Zn.length]:"landmark"),c=n.bank==="east"&&e&&n.x<213&&n.z<70,f=n.district==="historic-block"?n.h:i?r<100?8+t%8:r<145?14+t%12:s?28+t%15:17+t%14:c?Math.min(n.h,34+t%5):n.h,l=o==="lane"?Math.min(f,7+t%4):o==="warehouse"?Math.min(f,10+t%5):f;return{seed:t,form:o,modern:s,height:l,wall:s?n.kind==="hotel"?9:11:o==="warehouse"||o==="lane"?8:[9,3,6][t%3],trim:s&&t%3===0?3:9,roof:o==="lane"?4:o==="warehouse"?8:3,color:sc[n.id]??(n.kind==="gold"?"#b59c54":s?so[(t>>>8)%so.length]:oo[t%oo.length]),floor:s?4+(t>>>6)%3:3,spacing:o==="warehouse"?4:s?2+(t>>>2)%2:3}}function mn(n,t,e){let i=n.rx,r=n.rz,s=0,a=!1,o=e/t.height;if(e>=5){if(t.form==="slab"&&(t.seed%2?i=Math.max(2,i-2):r=Math.max(2,r-2)),t.form==="setback"||t.form==="deco"||t.form==="terrace"){let c=o>.82?2:o>.58?1:0;i=Math.max(2,i-c),r=Math.max(2,r-c)}(t.form==="chamfer"||t.form==="lantern")&&(s=Math.min(2,i-1,r-1)),t.form==="split"&&(a=!0),t.form==="slope"&&o>.68&&(i=Math.max(2,i-Math.floor((o-.68)*10)))}return{rx:i,rz:r,cut:s,notch:a}}function qn(n,t,e){return Math.abs(t)<=n.rx&&Math.abs(e)<=n.rz&&Math.abs(t)+Math.abs(e)<=n.rx+n.rz-n.cut&&!(n.notch&&Math.abs(t)<=1&&e>=n.rz-1)}function ao(n,t,e){let{x:i,z:r}=t;for(let o=0;o<e.height;o++){let c=mn(t,e,o),f=mn(t,e,o+1),l=26+o;for(let h=-c.rx;h<=c.rx;h++)for(let u=-c.rz;u<=c.rz;u++){if(!qn(c,h,u))continue;if(![[1,0],[-1,0],[0,1],[0,-1]].some(([_,E])=>!qn(c,h+_,u+E))){qn(f,h,u)||n.set(i+h,l,r+u,e.trim);continue}let p=Math.abs(h)===c.rx?u:h,m=o%e.floor>=1&&o%e.floor<=2&&(p+e.seed)%e.spacing===0,g=p%4===0,x=o%e.floor===0;n.set(i+h,l,r+u,e.modern?o<5||g||x?e.trim:e.wall:m?11:x&&e.form!=="lane"?e.trim:e.wall)}}let s=mn(t,e,e.height-1),a=26+e.height;for(let o=-s.rx;o<=s.rx;o++)for(let c=-s.rz;c<=s.rz;c++)qn(s,o,c)&&n.set(i+o,a,r+c,e.roof);if(e.form==="lane"||e.form==="warehouse"){let o=e.seed%2===0,c=o?s.rz:s.rx;for(let f=0;f<=c;f++)for(let l=-s.rx;l<=s.rx;l++)for(let h=-s.rz;h<=s.rz;h++)Math.abs(o?h:l)<=c-f&&n.set(i+l,a+f,r+h,e.roof);n.fill(i+s.rx-1,a+1,r-s.rz+1,i+s.rx-1,a+4,r-s.rz+1,8)}else if(e.form==="deco"||e.form==="lantern")n.fill(i-1,a+1,r-1,i+1,a+4,r+1,e.trim),n.set(i,a+5,r,9);else if(n.fill(i-1,a+1,r-1,i+1,a+2,r+1,3),e.form==="terrace"||e.form==="courtyard")for(let o of[-s.rx+1,s.rx-1])n.fill(i+o,a+1,r-s.rz+1,i+o,a+1,r+s.rz-1,5);e.form==="courtyard"&&s.rx>=4&&s.rz>=4&&n.fill(i-1,a,r-1,i+1,a+1,r+1,11)}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var lo=0,co=1,fo=2,ho=3,uo=4,po=5,mo=6,go=7;var Oo=300;var fr=1e3,bn=1001,xo=1002;var ac=1006;var ci=1008;var lc=1009;var cc=1015;var fc=1023;var si=2300,hr=2301,tr=2302,yo=2400,Mo=2401,_o=2402;var Bo="",V="srgb",ko="srgb-linear",Fo="linear",ur="srgb";var dr=35044;var Jn=2e3,bo=2001,vn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let r=this._listeners[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}},tt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Bp=Math.PI/180,kp=180/Math.PI;function fi(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(tt[n&255]+tt[n>>8&255]+tt[n>>16&255]+tt[n>>24&255]+"-"+tt[t&255]+tt[t>>8&255]+"-"+tt[t>>16&15|64]+tt[t>>24&255]+"-"+tt[e&63|128]+tt[e>>8&255]+"-"+tt[e>>16&255]+tt[e>>24&255]+tt[i&255]+tt[i>>8&255]+tt[i>>16&255]+tt[i>>24&255]).toLowerCase()}function ut(n,t,e){return Math.max(t,Math.min(e,n))}function hc(n,t){return(n%t+t)%t}function er(n,t,e){return(1-e)*n+e*t}function gn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ft(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var st=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ut(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),r=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*i-a*r+t.x,this.y=s*r+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},z=class n{constructor(t,e,i,r,s,a,o,c,f){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,a,o,c,f)}set(t,e,i,r,s,a,o,c,f){let l=this.elements;return l[0]=t,l[1]=r,l[2]=o,l[3]=e,l[4]=s,l[5]=c,l[6]=i,l[7]=a,l[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,a=i[0],o=i[3],c=i[6],f=i[1],l=i[4],h=i[7],u=i[2],d=i[5],p=i[8],m=r[0],g=r[3],x=r[6],_=r[1],E=r[4],T=r[7],S=r[2],C=r[5],A=r[8];return s[0]=a*m+o*_+c*S,s[3]=a*g+o*E+c*C,s[6]=a*x+o*T+c*A,s[1]=f*m+l*_+h*S,s[4]=f*g+l*E+h*C,s[7]=f*x+l*T+h*A,s[2]=u*m+d*_+p*S,s[5]=u*g+d*E+p*C,s[8]=u*x+d*T+p*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],a=t[4],o=t[5],c=t[6],f=t[7],l=t[8];return e*a*l-e*o*f-i*s*l+i*o*c+r*s*f-r*a*c}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],a=t[4],o=t[5],c=t[6],f=t[7],l=t[8],h=l*a-o*f,u=o*c-l*s,d=f*s-a*c,p=e*h+i*u+r*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return t[0]=h*m,t[1]=(r*f-l*i)*m,t[2]=(o*i-r*a)*m,t[3]=u*m,t[4]=(l*e-r*c)*m,t[5]=(r*s-o*e)*m,t[6]=d*m,t[7]=(i*c-f*e)*m,t[8]=(a*e-i*s)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,s,a,o){let c=Math.cos(s),f=Math.sin(s);return this.set(i*c,i*f,-i*(c*a+f*o)+a+t,-r*f,r*c,-r*(-f*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(nr.makeScale(t,e)),this}rotate(t){return this.premultiply(nr.makeRotation(-t)),this}translate(t,e){return this.premultiply(nr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},nr=new z;function uc(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function vo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}var vt={enabled:!0,workingColorSpace:ko,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ur&&(n.r=Vt(n.r),n.g=Vt(n.g),n.b=Vt(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ur&&(n.r=je(n.r),n.g=je(n.g),n.b=je(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Bo?Fo:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Vt(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function je(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var So=[.64,.33,.3,.6,.15,.06],Eo=[.2126,.7152,.0722],To=[.3127,.329],wo=new z().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ao=new z().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);vt.define({[ko]:{primaries:So,whitePoint:To,transfer:Fo,toXYZ:wo,fromXYZ:Ao,luminanceCoefficients:Eo,workingColorSpaceConfig:{unpackColorSpace:V},outputColorSpaceConfig:{drawingBufferColorSpace:V}},[V]:{primaries:So,whitePoint:To,transfer:ur,toXYZ:wo,fromXYZ:Ao,luminanceCoefficients:Eo,outputColorSpaceConfig:{drawingBufferColorSpace:V}}});var Ge,pr=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ge===void 0&&(Ge=vo("canvas")),Ge.width=t.width,Ge.height=t.height;let i=Ge.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Ge}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=vo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Vt(s[a]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Vt(e[i]/255)*255):e[i]=Vt(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},dc=0,mr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:dc++}),this.uuid=fi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(ir(r[a].image)):s.push(ir(r[a]))}else s=ir(r);i.url=s}return e||(t.images[this.uuid]=i),i}};function ir(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?pr.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var pc=0,Sn=class n extends vn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=bn,r=bn,s=ac,a=ci,o=fc,c=lc,f=n.DEFAULT_ANISOTROPY,l=Bo){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pc++}),this.uuid=fi(),this.name="",this.source=new mr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=f,this.format=o,this.internalFormat=null,this.type=c,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new z,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Oo)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case fr:t.x=t.x-Math.floor(t.x);break;case bn:t.x=t.x<0?0:1;break;case xo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case fr:t.y=t.y-Math.floor(t.y);break;case bn:t.y=t.y<0?0:1;break;case xo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=Oo;Sn.DEFAULT_ANISOTROPY=1;var Wt=class{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,s,a,o){let c=i[r+0],f=i[r+1],l=i[r+2],h=i[r+3],u=s[a+0],d=s[a+1],p=s[a+2],m=s[a+3];if(o===0){t[e+0]=c,t[e+1]=f,t[e+2]=l,t[e+3]=h;return}if(o===1){t[e+0]=u,t[e+1]=d,t[e+2]=p,t[e+3]=m;return}if(h!==m||c!==u||f!==d||l!==p){let g=1-o,x=c*u+f*d+l*p+h*m,_=x>=0?1:-1,E=1-x*x;if(E>Number.EPSILON){let S=Math.sqrt(E),C=Math.atan2(S,x*_);g=Math.sin(g*C)/S,o=Math.sin(o*C)/S}let T=o*_;if(c=c*g+u*T,f=f*g+d*T,l=l*g+p*T,h=h*g+m*T,g===1-o){let S=1/Math.sqrt(c*c+f*f+l*l+h*h);c*=S,f*=S,l*=S,h*=S}}t[e]=c,t[e+1]=f,t[e+2]=l,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,r,s,a){let o=i[r],c=i[r+1],f=i[r+2],l=i[r+3],h=s[a],u=s[a+1],d=s[a+2],p=s[a+3];return t[e]=o*p+l*h+c*d-f*u,t[e+1]=c*p+l*u+f*h-o*d,t[e+2]=f*p+l*d+o*u-c*h,t[e+3]=l*p-o*h-c*u-f*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,r=t._y,s=t._z,a=t._order,o=Math.cos,c=Math.sin,f=o(i/2),l=o(r/2),h=o(s/2),u=c(i/2),d=c(r/2),p=c(s/2);switch(a){case"XYZ":this._x=u*l*h+f*d*p,this._y=f*d*h-u*l*p,this._z=f*l*p+u*d*h,this._w=f*l*h-u*d*p;break;case"YXZ":this._x=u*l*h+f*d*p,this._y=f*d*h-u*l*p,this._z=f*l*p-u*d*h,this._w=f*l*h+u*d*p;break;case"ZXY":this._x=u*l*h-f*d*p,this._y=f*d*h+u*l*p,this._z=f*l*p+u*d*h,this._w=f*l*h-u*d*p;break;case"ZYX":this._x=u*l*h-f*d*p,this._y=f*d*h+u*l*p,this._z=f*l*p-u*d*h,this._w=f*l*h+u*d*p;break;case"YZX":this._x=u*l*h+f*d*p,this._y=f*d*h+u*l*p,this._z=f*l*p-u*d*h,this._w=f*l*h-u*d*p;break;case"XZY":this._x=u*l*h-f*d*p,this._y=f*d*h-u*l*p,this._z=f*l*p+u*d*h,this._w=f*l*h+u*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],r=e[4],s=e[8],a=e[1],o=e[5],c=e[9],f=e[2],l=e[6],h=e[10],u=i+o+h;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(l-c)*d,this._y=(s-f)*d,this._z=(a-r)*d}else if(i>o&&i>h){let d=2*Math.sqrt(1+i-o-h);this._w=(l-c)/d,this._x=.25*d,this._y=(r+a)/d,this._z=(s+f)/d}else if(o>h){let d=2*Math.sqrt(1+o-i-h);this._w=(s-f)/d,this._x=(r+a)/d,this._y=.25*d,this._z=(c+l)/d}else{let d=2*Math.sqrt(1+h-i-o);this._w=(a-r)/d,this._x=(s+f)/d,this._y=(c+l)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ut(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,r=t._y,s=t._z,a=t._w,o=e._x,c=e._y,f=e._z,l=e._w;return this._x=i*l+a*o+r*f-s*c,this._y=r*l+a*c+s*o-i*f,this._z=s*l+a*f+i*c-r*o,this._w=a*l-i*o-r*c-s*f,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,r=this._y,s=this._z,a=this._w,o=a*t._w+i*t._x+r*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;let c=1-o*o;if(c<=Number.EPSILON){let d=1-e;return this._w=d*a+e*this._w,this._x=d*i+e*this._x,this._y=d*r+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}let f=Math.sqrt(c),l=Math.atan2(f,o),h=Math.sin((1-e)*l)/f,u=Math.sin(e*l)/f;return this._w=a*h+this._w*u,this._x=i*h+this._x*u,this._y=r*h+this._y*u,this._z=s*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},y=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ro.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ro.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*r,this.y=s[1]*e+s[4]*i+s[7]*r,this.z=s[2]*e+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=t.elements,a=1/(s[3]*e+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*e+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*e+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,r=this.z,s=t.x,a=t.y,o=t.z,c=t.w,f=2*(a*r-o*i),l=2*(o*e-s*r),h=2*(s*i-a*e);return this.x=e+c*f+a*h-o*l,this.y=i+c*l+o*f-s*h,this.z=r+c*h+s*l-a*f,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r,this.y=s[1]*e+s[5]*i+s[9]*r,this.z=s[2]*e+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,r=t.y,s=t.z,a=e.x,o=e.y,c=e.z;return this.x=r*c-s*o,this.y=s*a-i*c,this.z=i*o-r*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return rr.copy(this).projectOnVector(t),this.sub(rr)}reflect(t){return this.sub(rr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ut(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},rr=new y,Ro=new Wt,Xt=class{constructor(t=new y(1/0,1/0,1/0),e=new y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(At.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(At.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=At.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,At):At.fromBufferAttribute(s,a),At.applyMatrix4(t.matrixWorld),this.expandByPoint(At);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),jn.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),jn.copy(i.boundingBox)),jn.applyMatrix4(t.matrixWorld),this.union(jn)}let r=t.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,At),At.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(xn),Kn.subVectors(this.max,xn),Ve.subVectors(t.a,xn),We.subVectors(t.b,xn),Xe.subVectors(t.c,xn),re.subVectors(We,Ve),se.subVectors(Xe,We),Se.subVectors(Ve,Xe);let e=[0,-re.z,re.y,0,-se.z,se.y,0,-Se.z,Se.y,re.z,0,-re.x,se.z,0,-se.x,Se.z,0,-Se.x,-re.y,re.x,0,-se.y,se.x,0,-Se.y,Se.x,0];return!sr(e,Ve,We,Xe,Kn)||(e=[1,0,0,0,1,0,0,0,1],!sr(e,Ve,We,Xe,Kn))?!1:(Qn.crossVectors(re,se),e=[Qn.x,Qn.y,Qn.z],sr(e,Ve,We,Xe,Kn))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,At).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(At).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ht[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ht[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ht[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ht[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ht[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ht[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ht[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ht[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ht),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ht=[new y,new y,new y,new y,new y,new y,new y,new y],At=new y,jn=new Xt,Ve=new y,We=new y,Xe=new y,re=new y,se=new y,Se=new y,xn=new y,Kn=new y,Qn=new y,Ee=new y;function sr(n,t,e,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Ee.fromArray(n,s);let o=r.x*Math.abs(Ee.x)+r.y*Math.abs(Ee.y)+r.z*Math.abs(Ee.z),c=t.dot(Ee),f=e.dot(Ee),l=i.dot(Ee);if(Math.max(-Math.max(c,f,l),Math.min(c,f,l))>o)return!1}return!0}var mc=new Xt,yn=new y,or=new y,oi=class{constructor(t=new y,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):mc.setFromPoints(t).getCenter(i);let r=0;for(let s=0,a=t.length;s<a;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;yn.subVectors(t,this.center);let e=yn.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(yn,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(or.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(yn.copy(t.center).add(or)),this.expandByPoint(yn.copy(t.center).sub(or))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}};var St=class n{constructor(t,e,i,r,s,a,o,c,f,l,h,u,d,p,m,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,a,o,c,f,l,h,u,d,p,m,g)}set(t,e,i,r,s,a,o,c,f,l,h,u,d,p,m,g){let x=this.elements;return x[0]=t,x[4]=e,x[8]=i,x[12]=r,x[1]=s,x[5]=a,x[9]=o,x[13]=c,x[2]=f,x[6]=l,x[10]=h,x[14]=u,x[3]=d,x[7]=p,x[11]=m,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,r=1/Ye.setFromMatrixColumn(t,0).length(),s=1/Ye.setFromMatrixColumn(t,1).length(),a=1/Ye.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,r=t.y,s=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(r),f=Math.sin(r),l=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){let u=a*l,d=a*h,p=o*l,m=o*h;e[0]=c*l,e[4]=-c*h,e[8]=f,e[1]=d+p*f,e[5]=u-m*f,e[9]=-o*c,e[2]=m-u*f,e[6]=p+d*f,e[10]=a*c}else if(t.order==="YXZ"){let u=c*l,d=c*h,p=f*l,m=f*h;e[0]=u+m*o,e[4]=p*o-d,e[8]=a*f,e[1]=a*h,e[5]=a*l,e[9]=-o,e[2]=d*o-p,e[6]=m+u*o,e[10]=a*c}else if(t.order==="ZXY"){let u=c*l,d=c*h,p=f*l,m=f*h;e[0]=u-m*o,e[4]=-a*h,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*l,e[9]=m-u*o,e[2]=-a*f,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let u=a*l,d=a*h,p=o*l,m=o*h;e[0]=c*l,e[4]=p*f-d,e[8]=u*f+m,e[1]=c*h,e[5]=m*f+u,e[9]=d*f-p,e[2]=-f,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let u=a*c,d=a*f,p=o*c,m=o*f;e[0]=c*l,e[4]=m-u*h,e[8]=p*h+d,e[1]=h,e[5]=a*l,e[9]=-o*l,e[2]=-f*l,e[6]=d*h+p,e[10]=u-m*h}else if(t.order==="XZY"){let u=a*c,d=a*f,p=o*c,m=o*f;e[0]=c*l,e[4]=-h,e[8]=f*l,e[1]=u*h+m,e[5]=a*l,e[9]=d*h-p,e[2]=p*h-d,e[6]=o*l,e[10]=m*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(gc,t,xc)}lookAt(t,e,i){let r=this.elements;return mt.subVectors(t,e),mt.lengthSq()===0&&(mt.z=1),mt.normalize(),oe.crossVectors(i,mt),oe.lengthSq()===0&&(Math.abs(i.z)===1?mt.x+=1e-4:mt.z+=1e-4,mt.normalize(),oe.crossVectors(i,mt)),oe.normalize(),ti.crossVectors(mt,oe),r[0]=oe.x,r[4]=ti.x,r[8]=mt.x,r[1]=oe.y,r[5]=ti.y,r[9]=mt.y,r[2]=oe.z,r[6]=ti.z,r[10]=mt.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,a=i[0],o=i[4],c=i[8],f=i[12],l=i[1],h=i[5],u=i[9],d=i[13],p=i[2],m=i[6],g=i[10],x=i[14],_=i[3],E=i[7],T=i[11],S=i[15],C=r[0],A=r[4],R=r[8],L=r[12],D=r[1],k=r[5],O=r[9],B=r[13],G=r[2],K=r[6],_t=r[10],_e=r[14],ne=r[3],j=r[7],Q=r[11],dt=r[15];return s[0]=a*C+o*D+c*G+f*ne,s[4]=a*A+o*k+c*K+f*j,s[8]=a*R+o*O+c*_t+f*Q,s[12]=a*L+o*B+c*_e+f*dt,s[1]=l*C+h*D+u*G+d*ne,s[5]=l*A+h*k+u*K+d*j,s[9]=l*R+h*O+u*_t+d*Q,s[13]=l*L+h*B+u*_e+d*dt,s[2]=p*C+m*D+g*G+x*ne,s[6]=p*A+m*k+g*K+x*j,s[10]=p*R+m*O+g*_t+x*Q,s[14]=p*L+m*B+g*_e+x*dt,s[3]=_*C+E*D+T*G+S*ne,s[7]=_*A+E*k+T*K+S*j,s[11]=_*R+E*O+T*_t+S*Q,s[15]=_*L+E*B+T*_e+S*dt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],r=t[8],s=t[12],a=t[1],o=t[5],c=t[9],f=t[13],l=t[2],h=t[6],u=t[10],d=t[14],p=t[3],m=t[7],g=t[11],x=t[15];return p*(+s*c*h-r*f*h-s*o*u+i*f*u+r*o*d-i*c*d)+m*(+e*c*d-e*f*u+s*a*u-r*a*d+r*f*l-s*c*l)+g*(+e*f*h-e*o*d-s*a*h+i*a*d+s*o*l-i*f*l)+x*(-r*o*l-e*c*h+e*o*u+r*a*h-i*a*u+i*c*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],a=t[4],o=t[5],c=t[6],f=t[7],l=t[8],h=t[9],u=t[10],d=t[11],p=t[12],m=t[13],g=t[14],x=t[15],_=h*g*f-m*u*f+m*c*d-o*g*d-h*c*x+o*u*x,E=p*u*f-l*g*f-p*c*d+a*g*d+l*c*x-a*u*x,T=l*m*f-p*h*f+p*o*d-a*m*d-l*o*x+a*h*x,S=p*h*c-l*m*c-p*o*u+a*m*u+l*o*g-a*h*g,C=e*_+i*E+r*T+s*S;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/C;return t[0]=_*A,t[1]=(m*u*s-h*g*s-m*r*d+i*g*d+h*r*x-i*u*x)*A,t[2]=(o*g*s-m*c*s+m*r*f-i*g*f-o*r*x+i*c*x)*A,t[3]=(h*c*s-o*u*s-h*r*f+i*u*f+o*r*d-i*c*d)*A,t[4]=E*A,t[5]=(l*g*s-p*u*s+p*r*d-e*g*d-l*r*x+e*u*x)*A,t[6]=(p*c*s-a*g*s-p*r*f+e*g*f+a*r*x-e*c*x)*A,t[7]=(a*u*s-l*c*s+l*r*f-e*u*f-a*r*d+e*c*d)*A,t[8]=T*A,t[9]=(p*h*s-l*m*s-p*i*d+e*m*d+l*i*x-e*h*x)*A,t[10]=(a*m*s-p*o*s+p*i*f-e*m*f-a*i*x+e*o*x)*A,t[11]=(l*o*s-a*h*s-l*i*f+e*h*f+a*i*d-e*o*d)*A,t[12]=S*A,t[13]=(l*m*r-p*h*r+p*i*u-e*m*u-l*i*g+e*h*g)*A,t[14]=(p*o*r-a*m*r-p*i*c+e*m*c+a*i*g-e*o*g)*A,t[15]=(a*h*r-l*o*r+l*i*c-e*h*c-a*i*u+e*o*u)*A,this}scale(t){let e=this.elements,i=t.x,r=t.y,s=t.z;return e[0]*=i,e[4]*=r,e[8]*=s,e[1]*=i,e[5]*=r,e[9]*=s,e[2]*=i,e[6]*=r,e[10]*=s,e[3]*=i,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),r=Math.sin(e),s=1-i,a=t.x,o=t.y,c=t.z,f=s*a,l=s*o;return this.set(f*a+i,f*o-r*c,f*c+r*o,0,f*o+r*c,l*o+i,l*c-r*a,0,f*c-r*o,l*c+r*a,s*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,s,a){return this.set(1,i,s,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){let r=this.elements,s=e._x,a=e._y,o=e._z,c=e._w,f=s+s,l=a+a,h=o+o,u=s*f,d=s*l,p=s*h,m=a*l,g=a*h,x=o*h,_=c*f,E=c*l,T=c*h,S=i.x,C=i.y,A=i.z;return r[0]=(1-(m+x))*S,r[1]=(d+T)*S,r[2]=(p-E)*S,r[3]=0,r[4]=(d-T)*C,r[5]=(1-(u+x))*C,r[6]=(g+_)*C,r[7]=0,r[8]=(p+E)*A,r[9]=(g-_)*A,r[10]=(1-(u+m))*A,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){let r=this.elements,s=Ye.set(r[0],r[1],r[2]).length(),a=Ye.set(r[4],r[5],r[6]).length(),o=Ye.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],Rt.copy(this);let f=1/s,l=1/a,h=1/o;return Rt.elements[0]*=f,Rt.elements[1]*=f,Rt.elements[2]*=f,Rt.elements[4]*=l,Rt.elements[5]*=l,Rt.elements[6]*=l,Rt.elements[8]*=h,Rt.elements[9]*=h,Rt.elements[10]*=h,e.setFromRotationMatrix(Rt),i.x=s,i.y=a,i.z=o,this}makePerspective(t,e,i,r,s,a,o=Jn){let c=this.elements,f=2*s/(e-t),l=2*s/(i-r),h=(e+t)/(e-t),u=(i+r)/(i-r),d,p;if(o===Jn)d=-(a+s)/(a-s),p=-2*a*s/(a-s);else if(o===bo)d=-a/(a-s),p=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=l,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,r,s,a,o=Jn){let c=this.elements,f=1/(e-t),l=1/(i-r),h=1/(a-s),u=(e+t)*f,d=(i+r)*l,p,m;if(o===Jn)p=(a+s)*h,m=-2*h;else if(o===bo)p=s*h,m=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*f,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*l,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=m,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Ye=new y,Rt=new St,gc=new y(0,0,0),xc=new y(1,1,1),oe=new y,ti=new y,mt=new y,Co=new St,zo=new Wt,ai=class n{constructor(t=0,e=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let r=t.elements,s=r[0],a=r[4],o=r[8],c=r[1],f=r[5],l=r[9],h=r[2],u=r[6],d=r[10];switch(e){case"XYZ":this._y=Math.asin(ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,f),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,f)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(ut(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,f)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ut(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,f));break;case"YZX":this._z=Math.asin(ut(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,f),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,f),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-l,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Co.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Co,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return zo.setFromEuler(this),this.setFromQuaternion(zo,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ai.DEFAULT_ORDER="XYZ";var gr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},yc=0,Io=new y,Ze=new Wt,Gt=new St,ei=new y,Mn=new y,Mc=new y,_c=new Wt,Po=new y(1,0,0),Lo=new y(0,1,0),Do=new y(0,0,1),Uo={type:"added"},bc={type:"removed"},qe={type:"childadded",child:null},ar={type:"childremoved",child:null},Ot=class n extends vn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yc++}),this.uuid=fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new y,e=new ai,i=new Wt,r=new y(1,1,1);function s(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new St},normalMatrix:{value:new z}}),this.matrix=new St,this.matrixWorld=new St,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ze.setFromAxisAngle(t,e),this.quaternion.multiply(Ze),this}rotateOnWorldAxis(t,e){return Ze.setFromAxisAngle(t,e),this.quaternion.premultiply(Ze),this}rotateX(t){return this.rotateOnAxis(Po,t)}rotateY(t){return this.rotateOnAxis(Lo,t)}rotateZ(t){return this.rotateOnAxis(Do,t)}translateOnAxis(t,e){return Io.copy(t).applyQuaternion(this.quaternion),this.position.add(Io.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Po,t)}translateY(t){return this.translateOnAxis(Lo,t)}translateZ(t){return this.translateOnAxis(Do,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Gt.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ei.copy(t):ei.set(t,e,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Mn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gt.lookAt(Mn,ei,this.up):Gt.lookAt(ei,Mn,this.up),this.quaternion.setFromRotationMatrix(Gt),r&&(Gt.extractRotation(r.matrixWorld),Ze.setFromRotationMatrix(Gt),this.quaternion.premultiply(Ze.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Uo),qe.child=t,this.dispatchEvent(qe),qe.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(bc),ar.child=t,this.dispatchEvent(ar),ar.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Gt.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Gt.multiply(t.parent.matrixWorld)),t.applyMatrix4(Gt),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Uo),qe.child=t,this.dispatchEvent(qe),qe.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mn,t,Mc),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mn,_c,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let f=0,l=c.length;f<l;f++){let h=c[f];s(t.shapes,h)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,f=this.material.length;c<f;c++)o.push(s(t.materials,this.material[c]));r.material=o}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(s(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),f=a(t.textures),l=a(t.images),h=a(t.shapes),u=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),f.length>0&&(i.textures=f),l.length>0&&(i.images=l),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=r,i;function a(o){let c=[];for(let f in o){let l=o[f];delete l.metadata,c.push(l)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let r=t.children[i];this.add(r.clone())}return this}};Ot.DEFAULT_UP=new y(0,1,0);Ot.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ho={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ae={h:0,s:0,l:0},ni={h:0,s:0,l:0};function lr(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var M=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=V){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,vt.toWorkingColorSpace(this,e),this}setRGB(t,e,i,r=vt.workingColorSpace){return this.r=t,this.g=e,this.b=i,vt.toWorkingColorSpace(this,r),this}setHSL(t,e,i,r=vt.workingColorSpace){if(t=hc(t,1),e=ut(e,0,1),i=ut(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,a=2*i-s;this.r=lr(a,s,t+1/3),this.g=lr(a,s,t),this.b=lr(a,s,t-1/3)}return vt.toWorkingColorSpace(this,r),this}setStyle(t,e=V){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=V){let i=Ho[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Vt(t.r),this.g=Vt(t.g),this.b=Vt(t.b),this}copyLinearToSRGB(t){return this.r=je(t.r),this.g=je(t.g),this.b=je(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=V){return vt.fromWorkingColorSpace(et.copy(this),t),Math.round(ut(et.r*255,0,255))*65536+Math.round(ut(et.g*255,0,255))*256+Math.round(ut(et.b*255,0,255))}getHexString(t=V){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=vt.workingColorSpace){vt.fromWorkingColorSpace(et.copy(this),e);let i=et.r,r=et.g,s=et.b,a=Math.max(i,r,s),o=Math.min(i,r,s),c,f,l=(o+a)/2;if(o===a)c=0,f=0;else{let h=a-o;switch(f=l<=.5?h/(a+o):h/(2-a-o),a){case i:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-i)/h+2;break;case s:c=(i-r)/h+4;break}c/=6}return t.h=c,t.s=f,t.l=l,t}getRGB(t,e=vt.workingColorSpace){return vt.fromWorkingColorSpace(et.copy(this),e),t.r=et.r,t.g=et.g,t.b=et.b,t}getStyle(t=V){vt.fromWorkingColorSpace(et.copy(this),t);let e=et.r,i=et.g,r=et.b;return t!==V?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(ae),this.setHSL(ae.h+t,ae.s+e,ae.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ae),t.getHSL(ni);let i=er(ae.h,ni.h,e),r=er(ae.s,ni.s,e),s=er(ae.l,ni.l,e);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*r,this.g=s[1]*e+s[4]*i+s[7]*r,this.b=s[2]*e+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},et=new M;M.NAMES=Ho;var X=new y,ii=new st,Nt=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=dr,this.updateRanges=[],this.gpuType=cc,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ii.fromBufferAttribute(this,e),ii.applyMatrix3(t),this.setXY(e,ii.x,ii.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)X.fromBufferAttribute(this,e),X.applyMatrix3(t),this.setXYZ(e,X.x,X.y,X.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)X.fromBufferAttribute(this,e),X.applyMatrix4(t),this.setXYZ(e,X.x,X.y,X.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)X.fromBufferAttribute(this,e),X.applyNormalMatrix(t),this.setXYZ(e,X.x,X.y,X.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)X.fromBufferAttribute(this,e),X.transformDirection(t),this.setXYZ(e,X.x,X.y,X.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=gn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ft(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=gn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ft(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=gn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ft(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=gn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ft(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=gn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ft(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ft(e,this.array),i=ft(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=ft(e,this.array),i=ft(i,this.array),r=ft(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=ft(e,this.array),i=ft(i,this.array),r=ft(r,this.array),s=ft(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==dr&&(t.usage=this.usage),t}};var xr=class extends Nt{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var yr=class extends Nt{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var nt=class extends Nt{constructor(t,e,i){super(new Float32Array(t),e,i)}},vc=0,bt=new St,cr=new Ot,$e=new y,gt=new Xt,_n=new Xt,$=new y,Et=class n extends vn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vc++}),this.uuid=fi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(uc(t)?yr:xr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new z().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return bt.makeRotationFromQuaternion(t),this.applyMatrix4(bt),this}rotateX(t){return bt.makeRotationX(t),this.applyMatrix4(bt),this}rotateY(t){return bt.makeRotationY(t),this.applyMatrix4(bt),this}rotateZ(t){return bt.makeRotationZ(t),this.applyMatrix4(bt),this}translate(t,e,i){return bt.makeTranslation(t,e,i),this.applyMatrix4(bt),this}scale(t,e,i){return bt.makeScale(t,e,i),this.applyMatrix4(bt),this}lookAt(t){return cr.lookAt(t),cr.updateMatrix(),this.applyMatrix4(cr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($e).negate(),this.translate($e.x,$e.y,$e.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let r=0,s=t.length;r<s;r++){let a=t[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new nt(i,3))}else{for(let i=0,r=e.count;i<r;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xt);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new y(-1/0,-1/0,-1/0),new y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){let s=e[i];gt.setFromBufferAttribute(s),this.morphTargetsRelative?($.addVectors(this.boundingBox.min,gt.min),this.boundingBox.expandByPoint($),$.addVectors(this.boundingBox.max,gt.max),this.boundingBox.expandByPoint($)):(this.boundingBox.expandByPoint(gt.min),this.boundingBox.expandByPoint(gt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new y,1/0);return}if(t){let i=this.boundingSphere.center;if(gt.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];_n.setFromBufferAttribute(o),this.morphTargetsRelative?($.addVectors(gt.min,_n.min),gt.expandByPoint($),$.addVectors(gt.max,_n.max),gt.expandByPoint($)):(gt.expandByPoint(_n.min),gt.expandByPoint(_n.max))}gt.getCenter(i);let r=0;for(let s=0,a=t.count;s<a;s++)$.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared($));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],c=this.morphTargetsRelative;for(let f=0,l=o.count;f<l;f++)$.fromBufferAttribute(o,f),c&&($e.fromBufferAttribute(t,f),$.add($e)),r=Math.max(r,i.distanceToSquared($))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Nt(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let R=0;R<i.count;R++)o[R]=new y,c[R]=new y;let f=new y,l=new y,h=new y,u=new st,d=new st,p=new st,m=new y,g=new y;function x(R,L,D){f.fromBufferAttribute(i,R),l.fromBufferAttribute(i,L),h.fromBufferAttribute(i,D),u.fromBufferAttribute(s,R),d.fromBufferAttribute(s,L),p.fromBufferAttribute(s,D),l.sub(f),h.sub(f),d.sub(u),p.sub(u);let k=1/(d.x*p.y-p.x*d.y);isFinite(k)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(h,-d.y).multiplyScalar(k),g.copy(h).multiplyScalar(d.x).addScaledVector(l,-p.x).multiplyScalar(k),o[R].add(m),o[L].add(m),o[D].add(m),c[R].add(g),c[L].add(g),c[D].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let R=0,L=_.length;R<L;++R){let D=_[R],k=D.start,O=D.count;for(let B=k,G=k+O;B<G;B+=3)x(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let E=new y,T=new y,S=new y,C=new y;function A(R){S.fromBufferAttribute(r,R),C.copy(S);let L=o[R];E.copy(L),E.sub(S.multiplyScalar(S.dot(L))).normalize(),T.crossVectors(C,L);let k=T.dot(c[R])<0?-1:1;a.setXYZW(R,E.x,E.y,E.z,k)}for(let R=0,L=_.length;R<L;++R){let D=_[R],k=D.start,O=D.count;for(let B=k,G=k+O;B<G;B+=3)A(t.getX(B+0)),A(t.getX(B+1)),A(t.getX(B+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Nt(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let r=new y,s=new y,a=new y,o=new y,c=new y,f=new y,l=new y,h=new y;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),m=t.getX(u+1),g=t.getX(u+2);r.fromBufferAttribute(e,p),s.fromBufferAttribute(e,m),a.fromBufferAttribute(e,g),l.subVectors(a,s),h.subVectors(r,s),l.cross(h),o.fromBufferAttribute(i,p),c.fromBufferAttribute(i,m),f.fromBufferAttribute(i,g),o.add(l),c.add(l),f.add(l),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(m,c.x,c.y,c.z),i.setXYZ(g,f.x,f.y,f.z)}else for(let u=0,d=e.count;u<d;u+=3)r.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),l.subVectors(a,s),h.subVectors(r,s),l.cross(h),i.setXYZ(u+0,l.x,l.y,l.z),i.setXYZ(u+1,l.x,l.y,l.z),i.setXYZ(u+2,l.x,l.y,l.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)$.fromBufferAttribute(t,e),$.normalize(),t.setXYZ(e,$.x,$.y,$.z)}toNonIndexed(){function t(o,c){let f=o.array,l=o.itemSize,h=o.normalized,u=new f.constructor(c.length*l),d=0,p=0;for(let m=0,g=c.length;m<g;m++){o.isInterleavedBufferAttribute?d=c[m]*o.data.stride+o.offset:d=c[m]*l;for(let x=0;x<l;x++)u[p++]=f[d++]}return new Nt(u,l,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,r=this.attributes;for(let o in r){let c=r[o],f=t(c,i);e.setAttribute(o,f)}let s=this.morphAttributes;for(let o in s){let c=[],f=s[o];for(let l=0,h=f.length;l<h;l++){let u=f[l],d=t(u,i);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let f=a[o];e.addGroup(f.start,f.count,f.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let f in c)c[f]!==void 0&&(t[f]=c[f]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let f=i[c];t.data.attributes[c]=f.toJSON(t.data)}let r={},s=!1;for(let c in this.morphAttributes){let f=this.morphAttributes[c],l=[];for(let h=0,u=f.length;h<u;h++){let d=f[h];l.push(d.toJSON(t.data))}l.length>0&&(r[c]=l,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let r=t.attributes;for(let f in r){let l=r[f];this.setAttribute(f,l.clone(e))}let s=t.morphAttributes;for(let f in s){let l=[],h=s[f];for(let u=0,d=h.length;u<d;u++)l.push(h[u].clone(e));this.morphAttributes[f]=l}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let f=0,l=a.length;f<l;f++){let h=a[f];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ot=class n extends Et{constructor(t=1,e=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let c=[],f=[],l=[],h=[],u=0,d=0;p("z","y","x",-1,-1,i,e,t,a,s,0),p("z","y","x",1,-1,i,e,-t,a,s,1),p("x","z","y",1,1,t,i,e,r,a,2),p("x","z","y",1,-1,t,i,-e,r,a,3),p("x","y","z",1,-1,t,e,i,r,s,4),p("x","y","z",-1,-1,t,e,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new nt(f,3)),this.setAttribute("normal",new nt(l,3)),this.setAttribute("uv",new nt(h,2));function p(m,g,x,_,E,T,S,C,A,R,L){let D=T/A,k=S/R,O=T/2,B=S/2,G=C/2,K=A+1,_t=R+1,_e=0,ne=0,j=new y;for(let Q=0;Q<_t;Q++){let dt=Q*k-B;for(let Fe=0;Fe<K;Fe++){let kn=Fe*D-O;j[m]=kn*_,j[g]=dt*E,j[x]=G,f.push(j.x,j.y,j.z),j[m]=0,j[g]=0,j[x]=C>0?1:-1,l.push(j.x,j.y,j.z),h.push(Fe/A),h.push(1-Q/R),_e+=1}}for(let Q=0;Q<R;Q++)for(let dt=0;dt<A;dt++){let Fe=u+dt+K*Q,kn=u+dt+K*(Q+1),Pl=u+(dt+1)+K*(Q+1),vs=u+(dt+1)+K*Q;c.push(Fe,kn,vs),c.push(kn,Pl,vs),ne+=6}o.addGroup(d,ne,L),d+=ne,u+=_e}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Sc(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let r=n[e][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone():Array.isArray(r)?t[e][i]=r.slice():t[e][i]=r}}return t}function ht(n){let t={};for(let e=0;e<n.length;e++){let i=Sc(n[e]);for(let r in i)t[r]=i[r]}return t}var Ec=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tc=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,wc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ac=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rc=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zc=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Ic=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pc=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Lc=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dc=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Uc=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nc=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Oc=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Bc=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,kc=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Fc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gc=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vc=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Wc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Xc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Yc=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Zc=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,qc=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,$c=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Jc=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jc=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Kc=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qc=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tf="gl_FragColor = linearToOutputTexel( gl_FragColor );",ef=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,nf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,rf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,sf=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,of=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,af=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,lf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ff=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,uf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,df=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mf=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,xf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,yf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mf=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_f=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bf=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Sf=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Ef=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Tf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,wf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Af=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,If=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Df=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Uf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Nf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Of=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,kf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ff=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Hf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Vf=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Wf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Zf=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,qf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$f=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Kf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qf=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,th=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,eh=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,nh=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ih=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rh=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sh=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,oh=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,ah=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,lh=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,ch=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,fh=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hh=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,uh=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dh=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,ph=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mh=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gh=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xh=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,yh=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Mh=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,_h=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,bh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,vh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Sh=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Eh=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Th=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ah=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ch=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zh=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Ih=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Ph=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Lh=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Dh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Uh=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nh=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Oh=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Bh=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,kh=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Fh=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Hh=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gh=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Vh=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Wh=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Xh=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Yh=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Zh=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qh=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,$h=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Jh=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,jh=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Kh=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Qh=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,tu=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,eu=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,nu=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,iu=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,P={alphahash_fragment:Ec,alphahash_pars_fragment:Tc,alphamap_fragment:wc,alphamap_pars_fragment:Ac,alphatest_fragment:Rc,alphatest_pars_fragment:Cc,aomap_fragment:zc,aomap_pars_fragment:Ic,batching_pars_vertex:Pc,batching_vertex:Lc,begin_vertex:Dc,beginnormal_vertex:Uc,bsdfs:Nc,iridescence_fragment:Oc,bumpmap_pars_fragment:Bc,clipping_planes_fragment:kc,clipping_planes_pars_fragment:Fc,clipping_planes_pars_vertex:Hc,clipping_planes_vertex:Gc,color_fragment:Vc,color_pars_fragment:Wc,color_pars_vertex:Xc,color_vertex:Yc,common:Zc,cube_uv_reflection_fragment:qc,defaultnormal_vertex:$c,displacementmap_pars_vertex:Jc,displacementmap_vertex:jc,emissivemap_fragment:Kc,emissivemap_pars_fragment:Qc,colorspace_fragment:tf,colorspace_pars_fragment:ef,envmap_fragment:nf,envmap_common_pars_fragment:rf,envmap_pars_fragment:sf,envmap_pars_vertex:of,envmap_physical_pars_fragment:xf,envmap_vertex:af,fog_vertex:lf,fog_pars_vertex:cf,fog_fragment:ff,fog_pars_fragment:hf,gradientmap_pars_fragment:uf,lightmap_pars_fragment:df,lights_lambert_fragment:pf,lights_lambert_pars_fragment:mf,lights_pars_begin:gf,lights_toon_fragment:yf,lights_toon_pars_fragment:Mf,lights_phong_fragment:_f,lights_phong_pars_fragment:bf,lights_physical_fragment:vf,lights_physical_pars_fragment:Sf,lights_fragment_begin:Ef,lights_fragment_maps:Tf,lights_fragment_end:wf,logdepthbuf_fragment:Af,logdepthbuf_pars_fragment:Rf,logdepthbuf_pars_vertex:Cf,logdepthbuf_vertex:zf,map_fragment:If,map_pars_fragment:Pf,map_particle_fragment:Lf,map_particle_pars_fragment:Df,metalnessmap_fragment:Uf,metalnessmap_pars_fragment:Nf,morphinstance_vertex:Of,morphcolor_vertex:Bf,morphnormal_vertex:kf,morphtarget_pars_vertex:Ff,morphtarget_vertex:Hf,normal_fragment_begin:Gf,normal_fragment_maps:Vf,normal_pars_fragment:Wf,normal_pars_vertex:Xf,normal_vertex:Yf,normalmap_pars_fragment:Zf,clearcoat_normal_fragment_begin:qf,clearcoat_normal_fragment_maps:$f,clearcoat_pars_fragment:Jf,iridescence_pars_fragment:jf,opaque_fragment:Kf,packing:Qf,premultiplied_alpha_fragment:th,project_vertex:eh,dithering_fragment:nh,dithering_pars_fragment:ih,roughnessmap_fragment:rh,roughnessmap_pars_fragment:sh,shadowmap_pars_fragment:oh,shadowmap_pars_vertex:ah,shadowmap_vertex:lh,shadowmask_pars_fragment:ch,skinbase_vertex:fh,skinning_pars_vertex:hh,skinning_vertex:uh,skinnormal_vertex:dh,specularmap_fragment:ph,specularmap_pars_fragment:mh,tonemapping_fragment:gh,tonemapping_pars_fragment:xh,transmission_fragment:yh,transmission_pars_fragment:Mh,uv_pars_fragment:_h,uv_pars_vertex:bh,uv_vertex:vh,worldpos_vertex:Sh,background_vert:Eh,background_frag:Th,backgroundCube_vert:wh,backgroundCube_frag:Ah,cube_vert:Rh,cube_frag:Ch,depth_vert:zh,depth_frag:Ih,distanceRGBA_vert:Ph,distanceRGBA_frag:Lh,equirect_vert:Dh,equirect_frag:Uh,linedashed_vert:Nh,linedashed_frag:Oh,meshbasic_vert:Bh,meshbasic_frag:kh,meshlambert_vert:Fh,meshlambert_frag:Hh,meshmatcap_vert:Gh,meshmatcap_frag:Vh,meshnormal_vert:Wh,meshnormal_frag:Xh,meshphong_vert:Yh,meshphong_frag:Zh,meshphysical_vert:qh,meshphysical_frag:$h,meshtoon_vert:Jh,meshtoon_frag:jh,points_vert:Kh,points_frag:Qh,shadow_vert:tu,shadow_frag:eu,sprite_vert:nu,sprite_frag:iu},b={common:{diffuse:{value:new M(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new z},alphaMap:{value:null},alphaMapTransform:{value:new z},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new z}},envmap:{envMap:{value:null},envMapRotation:{value:new z},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new z}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new z}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new z},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new z},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new z},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new z}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new z}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new z}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new M(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new M(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new z},alphaTest:{value:0},uvTransform:{value:new z}},sprite:{diffuse:{value:new M(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new z},alphaMap:{value:null},alphaMapTransform:{value:new z},alphaTest:{value:0}}},No={basic:{uniforms:ht([b.common,b.specularmap,b.envmap,b.aomap,b.lightmap,b.fog]),vertexShader:P.meshbasic_vert,fragmentShader:P.meshbasic_frag},lambert:{uniforms:ht([b.common,b.specularmap,b.envmap,b.aomap,b.lightmap,b.emissivemap,b.bumpmap,b.normalmap,b.displacementmap,b.fog,b.lights,{emissive:{value:new M(0)}}]),vertexShader:P.meshlambert_vert,fragmentShader:P.meshlambert_frag},phong:{uniforms:ht([b.common,b.specularmap,b.envmap,b.aomap,b.lightmap,b.emissivemap,b.bumpmap,b.normalmap,b.displacementmap,b.fog,b.lights,{emissive:{value:new M(0)},specular:{value:new M(1118481)},shininess:{value:30}}]),vertexShader:P.meshphong_vert,fragmentShader:P.meshphong_frag},standard:{uniforms:ht([b.common,b.envmap,b.aomap,b.lightmap,b.emissivemap,b.bumpmap,b.normalmap,b.displacementmap,b.roughnessmap,b.metalnessmap,b.fog,b.lights,{emissive:{value:new M(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:P.meshphysical_vert,fragmentShader:P.meshphysical_frag},toon:{uniforms:ht([b.common,b.aomap,b.lightmap,b.emissivemap,b.bumpmap,b.normalmap,b.displacementmap,b.gradientmap,b.fog,b.lights,{emissive:{value:new M(0)}}]),vertexShader:P.meshtoon_vert,fragmentShader:P.meshtoon_frag},matcap:{uniforms:ht([b.common,b.bumpmap,b.normalmap,b.displacementmap,b.fog,{matcap:{value:null}}]),vertexShader:P.meshmatcap_vert,fragmentShader:P.meshmatcap_frag},points:{uniforms:ht([b.points,b.fog]),vertexShader:P.points_vert,fragmentShader:P.points_frag},dashed:{uniforms:ht([b.common,b.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:P.linedashed_vert,fragmentShader:P.linedashed_frag},depth:{uniforms:ht([b.common,b.displacementmap]),vertexShader:P.depth_vert,fragmentShader:P.depth_frag},normal:{uniforms:ht([b.common,b.bumpmap,b.normalmap,b.displacementmap,{opacity:{value:1}}]),vertexShader:P.meshnormal_vert,fragmentShader:P.meshnormal_frag},sprite:{uniforms:ht([b.sprite,b.fog]),vertexShader:P.sprite_vert,fragmentShader:P.sprite_frag},background:{uniforms:{uvTransform:{value:new z},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:P.background_vert,fragmentShader:P.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new z}},vertexShader:P.backgroundCube_vert,fragmentShader:P.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:P.cube_vert,fragmentShader:P.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:P.equirect_vert,fragmentShader:P.equirect_frag},distanceRGBA:{uniforms:ht([b.common,b.displacementmap,{referencePosition:{value:new y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:P.distanceRGBA_vert,fragmentShader:P.distanceRGBA_frag},shadow:{uniforms:ht([b.lights,b.fog,{color:{value:new M(0)},opacity:{value:1}}]),vertexShader:P.shadow_vert,fragmentShader:P.shadow_frag}};No.physical={uniforms:ht([No.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new z},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new z},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new z},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new z},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new z},sheen:{value:0},sheenColor:{value:new M(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new z},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new z},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new z},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new z},attenuationDistance:{value:0},attenuationColor:{value:new M(0)},specularColor:{value:new M(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new z},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new z},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new z}}]),vertexShader:P.meshphysical_vert,fragmentShader:P.meshphysical_frag};var Te=(1+Math.sqrt(5))/2,Je=1/Te,Fp=[new y(-Te,Je,0),new y(Te,Je,0),new y(-Je,0,Te),new y(Je,0,Te),new y(0,Te,-Je),new y(0,Te,Je),new y(-1,1,-1),new y(1,1,-1),new y(-1,1,1),new y(1,1,1)];var Hp=new Float32Array(16),Gp=new Float32Array(9),Vp=new Float32Array(4);var Wp={[lo]:co,[fo]:mo,[uo]:go,[ho]:po,[co]:lo,[mo]:fo,[go]:uo,[po]:ho};var xt=class extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Ke=class n extends Et{constructor(t=1,e=1,i=1,r=32,s=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};let f=this;r=Math.floor(r),s=Math.floor(s);let l=[],h=[],u=[],d=[],p=0,m=[],g=i/2,x=0;_(),a===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(l),this.setAttribute("position",new nt(h,3)),this.setAttribute("normal",new nt(u,3)),this.setAttribute("uv",new nt(d,2));function _(){let T=new y,S=new y,C=0,A=(e-t)/i;for(let R=0;R<=s;R++){let L=[],D=R/s,k=D*(e-t)+t;for(let O=0;O<=r;O++){let B=O/r,G=B*c+o,K=Math.sin(G),_t=Math.cos(G);S.x=k*K,S.y=-D*i+g,S.z=k*_t,h.push(S.x,S.y,S.z),T.set(K,A,_t).normalize(),u.push(T.x,T.y,T.z),d.push(B,1-D),L.push(p++)}m.push(L)}for(let R=0;R<r;R++)for(let L=0;L<s;L++){let D=m[L][R],k=m[L+1][R],O=m[L+1][R+1],B=m[L][R+1];(t>0||L!==0)&&(l.push(D,k,B),C+=3),(e>0||L!==s-1)&&(l.push(k,O,B),C+=3)}f.addGroup(x,C,0),x+=C}function E(T){let S=p,C=new st,A=new y,R=0,L=T===!0?t:e,D=T===!0?1:-1;for(let O=1;O<=r;O++)h.push(0,g*D,0),u.push(0,D,0),d.push(.5,.5),p++;let k=p;for(let O=0;O<=r;O++){let G=O/r*c+o,K=Math.cos(G),_t=Math.sin(G);A.x=L*_t,A.y=g*D,A.z=L*K,h.push(A.x,A.y,A.z),u.push(0,D,0),C.x=K*.5+.5,C.y=_t*.5*D+.5,d.push(C.x,C.y),p++}for(let O=0;O<r;O++){let B=S+O,G=k+O;T===!0?l.push(G,G+1,B):l.push(G+1,G,B),R+=3}f.addGroup(x,R,T===!0?1:2),x+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var En=class n extends Et{constructor(t=1,e=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),f=0,l=[],h=new y,u=new y,d=[],p=[],m=[],g=[];for(let x=0;x<=i;x++){let _=[],E=x/i,T=0;x===0&&a===0?T=.5/e:x===i&&c===Math.PI&&(T=-.5/e);for(let S=0;S<=e;S++){let C=S/e;h.x=-t*Math.cos(r+C*s)*Math.sin(a+E*o),h.y=t*Math.cos(a+E*o),h.z=t*Math.sin(r+C*s)*Math.sin(a+E*o),p.push(h.x,h.y,h.z),u.copy(h).normalize(),m.push(u.x,u.y,u.z),g.push(C+T,1-E),_.push(f++)}l.push(_)}for(let x=0;x<i;x++)for(let _=0;_<e;_++){let E=l[x][_+1],T=l[x][_],S=l[x+1][_],C=l[x+1][_+1];(x!==0||a>0)&&d.push(E,T,C),(x!==i-1||c<Math.PI)&&d.push(T,S,C)}this.setIndex(d),this.setAttribute("position",new nt(p,3)),this.setAttribute("normal",new nt(m,3)),this.setAttribute("uv",new nt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function ri(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function ru(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Qe=class{constructor(t,e,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,r=e[i],s=e[i-1];n:{t:{let a;e:{i:if(!(t<r)){for(let o=i+2;;){if(r===void 0){if(t<s)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=e[++i],t<r)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(i=2,s=o);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=e[--i-1],t>=s)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(r=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=t*r;for(let a=0;a!==r;++a)e[a]=i[s+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Mr=class extends Qe{constructor(t,e,i,r){super(t,e,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yo,endingEnd:yo}}intervalChanged_(t,e,i){let r=this.parameterPositions,s=t-2,a=t+1,o=r[s],c=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Mo:s=t,o=2*e-i;break;case _o:s=r.length-2,o=e+r[s]-r[s+1];break;default:s=t,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Mo:a=t,c=2*i-e;break;case _o:a=1,c=i+r[1]-r[0];break;default:a=t-1,c=e}let f=(i-e)*.5,l=this.valueSize;this._weightPrev=f/(e-o),this._weightNext=f/(c-i),this._offsetPrev=s*l,this._offsetNext=a*l}interpolate_(t,e,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,f=c-o,l=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(i-e)/(r-e),m=p*p,g=m*p,x=-u*g+2*u*m-u*p,_=(1+u)*g+(-1.5-2*u)*m+(-.5+u)*p+1,E=(-1-d)*g+(1.5+d)*m+.5*p,T=d*g-d*m;for(let S=0;S!==o;++S)s[S]=x*a[l+S]+_*a[f+S]+E*a[c+S]+T*a[h+S];return s}},_r=class extends Qe{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,f=c-o,l=(i-e)/(r-e),h=1-l;for(let u=0;u!==o;++u)s[u]=a[f+u]*h+a[c+u]*l;return s}},br=class extends Qe{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},Ct=class{constructor(t,e,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ri(e,this.TimeBufferType),this.values=ri(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ri(t.times,Array),values:ri(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new br(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new _r(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Mr(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case si:e=this.InterpolantFactoryMethodDiscrete;break;case hr:e=this.InterpolantFactoryMethodLinear;break;case tr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return si;case this.InterpolantFactoryMethodLinear:return hr;case this.InterpolantFactoryMethodSmooth:return tr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]*=t}return this}trim(t,e){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<t;)++s;for(;a!==-1&&i[a]>e;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(r!==void 0&&ru(r))for(let o=0,c=r.length;o!==c;++o){let f=r[o];if(isNaN(f)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,f),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===tr,s=t.length-1,a=1;for(let o=1;o<s;++o){let c=!1,f=t[o],l=t[o+1];if(f!==l&&(o!==1||f!==t[0]))if(r)c=!0;else{let h=o*i,u=h-i,d=h+i;for(let p=0;p!==i;++p){let m=e[h+p];if(m!==e[u+p]||m!==e[d+p]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let h=o*i,u=a*i;for(let d=0;d!==i;++d)e[u+d]=e[h+d]}++a}}if(s>0){t[a]=t[s];for(let o=s*i,c=a*i,f=0;f!==i;++f)e[c+f]=e[o+f];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,r=new i(this.name,t,e);return r.createInterpolant=this.createInterpolant,r}};Ct.prototype.TimeBufferType=Float32Array;Ct.prototype.ValueBufferType=Float32Array;Ct.prototype.DefaultInterpolation=hr;var we=class extends Ct{constructor(t,e,i){super(t,e,i)}};we.prototype.ValueTypeName="bool";we.prototype.ValueBufferType=Array;we.prototype.DefaultInterpolation=si;we.prototype.InterpolantFactoryMethodLinear=void 0;we.prototype.InterpolantFactoryMethodSmooth=void 0;var vr=class extends Ct{};vr.prototype.ValueTypeName="color";var Sr=class extends Ct{};Sr.prototype.ValueTypeName="number";var Er=class extends Qe{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-e)/(r-e),f=t*o;for(let l=f+o;f!==l;f+=4)Wt.slerpFlat(s,0,a,f-o,a,f,c);return s}},li=class extends Ct{InterpolantFactoryMethodLinear(t){return new Er(this.times,this.values,this.getValueSize(),t)}};li.prototype.ValueTypeName="quaternion";li.prototype.InterpolantFactoryMethodSmooth=void 0;var Ae=class extends Ct{constructor(t,e,i){super(t,e,i)}};Ae.prototype.ValueTypeName="string";Ae.prototype.ValueBufferType=Array;Ae.prototype.DefaultInterpolation=si;Ae.prototype.InterpolantFactoryMethodLinear=void 0;Ae.prototype.InterpolantFactoryMethodSmooth=void 0;var Tr=class extends Ct{};Tr.prototype.ValueTypeName="vector";var wr=class{constructor(t,e,i){let r=this,s=!1,a=0,o=0,c,f=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(l){o++,s===!1&&r.onStart!==void 0&&r.onStart(l,a,o),s=!0},this.itemEnd=function(l){a++,r.onProgress!==void 0&&r.onProgress(l,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(l){r.onError!==void 0&&r.onError(l)},this.resolveURL=function(l){return c?c(l):l},this.setURLModifier=function(l){return c=l,this},this.addHandler=function(l,h){return f.push(l,h),this},this.removeHandler=function(l){let h=f.indexOf(l);return h!==-1&&f.splice(h,2),this},this.getHandler=function(l){for(let h=0,u=f.length;h<u;h+=2){let d=f[h],p=f[h+1];if(d.global&&(d.lastIndex=0),d.test(l))return p}return null}}},su=new wr,Ar=class{constructor(t){this.manager=t!==void 0?t:su,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(r,s){i.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Ar.DEFAULT_MATERIAL_NAME="__DEFAULT";var Cr="\\[\\]\\.:\\/",ou=new RegExp("["+Cr+"]","g"),zr="[^"+Cr+"]",au="[^"+Cr.replace("\\.","")+"]",lu=/((?:WC+[\/:])*)/.source.replace("WC",zr),cu=/(WCOD+)?/.source.replace("WCOD",au),fu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zr),hu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zr),uu=new RegExp("^"+lu+cu+fu+hu+"$"),du=["material","materials","bones","map"],Rr=class{constructor(t,e,i){let r=i||H.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},H=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ou,"")}static parseTrackName(t){let e=uu.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);du.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let c=i(o.children);if(c)return c}return null},r=i(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)t[e++]=i[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let f=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let l=0;l<t.length;l++)if(t[l].name===f){f=l;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(f!==void 0){if(t[f]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[f]}}let a=t[r];if(a===void 0){let f=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+f+"."+r+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};H.Composite=Rr;H.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};H.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};H.prototype.GetterByBindingType=[H.prototype._getValue_direct,H.prototype._getValue_array,H.prototype._getValue_arrayElement,H.prototype._getValue_toArray];H.prototype.SetterByBindingTypeAndVersioning=[[H.prototype._setValue_direct,H.prototype._setValue_direct_setNeedsUpdate,H.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[H.prototype._setValue_array,H.prototype._setValue_array_setNeedsUpdate,H.prototype._setValue_array_setMatrixWorldNeedsUpdate],[H.prototype._setValue_arrayElement,H.prototype._setValue_arrayElement_setNeedsUpdate,H.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[H.prototype._setValue_fromArray,H.prototype._setValue_fromArray_setNeedsUpdate,H.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Xp=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function Pr(n,t){let e=n.rotation.y;return{x:n.position.x+t.x*Math.cos(e)+t.z*Math.sin(e),z:n.position.z-t.x*Math.sin(e)+t.z*Math.cos(e)}}var Tn=190,hi=30;function Wo(n,t=0){let e=((n+t*Tn/2)%Tn+Tn)%Tn,i=Math.PI*1.5+Math.max(0,e-hi)/(Tn-hi)*Math.PI*2,r=78+32*Math.cos(i),s=-32*Math.sin(i),a=(I(r+.01)-I(r-.01))/.02,o=a*s+13*Math.cos(i);return{x:I(r)-32+13*Math.sin(i),y:22.22,z:r,yaw:Math.atan2(o,s)+Math.PI,moored:e<hi,remaining:hi-e}}var dm=new ot(1,1,1);function Xo(n,t,e,i){for(let r of n){let s=r.width+i+1e-9;for(let a=0;a<r.samples.length;a+=4){let o=r.samples[a],c=t-o.x,f=e-o.z;if(!(Math.abs(c)>s||Math.abs(f)>s)&&Math.hypot(c,f)-r.width<i)return!0}}return!1}function Yo(n,t=1.2){let i=new Map,r=0;for(let s of n)for(let a=0;a<s.samples.length;a+=4){let o=s.samples[a],c={x:o.x,z:o.z,width:s.width},f=s.width+t+1e-9;for(let l=Math.floor((o.x-f)/8);l<=Math.floor((o.x+f)/8);l++)for(let h=Math.floor((o.z-f)/8);h<=Math.floor((o.z+f)/8);h++){let u=l+","+h,d=i.get(u);d||i.set(u,d=[]),d.push(c),r++}}return{cells:i.size,references:r,contains(s,a){let o=i.get(Math.floor(s/8)+","+Math.floor(a/8));if(!o)return!1;for(let c of o)if(Math.hypot(s-c.x,a-c.z)-c.width<t)return!0;return!1}}}var v={x:-46,y:26,z:188,minX:-130,maxX:34,minZ:146,maxZ:276,entry:{x:-46.5,y:26,z:150.5,name:"\u8C6B\u56ED \xB7 \u5317\u95E8\u724C\u574A"},tea:{x:-46,y:26,z:178},snack:{x:-26,y:26,z:271},riddle:{x:-62,y:26,z:203},arrival:{x:-43.5,y:26,z:159.5,name:"\u8C6B\u56ED \xB7 \u4E5D\u66F2\u6865\u4E0E\u6E56\u5FC3\u4EAD"}},tn={...v,z:v.z+60,minZ:v.minZ+60,maxZ:v.maxZ+60,...Object.fromEntries(["entry","tea","snack","riddle","arrival"].map(n=>[n,{...v[n],z:v[n].z+60}]))};var Zo=[[-86,212],[-77,212],[-77,218],[-72,218]],qo=[[-86,262],[-77,262],[-77,265],[-70,265]];var mu=[{id:"north",axis:"z",x:-35,z:194},{id:"west",axis:"x",x:-75,z:205}],gu=[{axis:"z",x:-46,z:194,y:28.5,r:1.1},{axis:"z",x:-46,z:208,y:28.5,r:1.1}],pi=[{x1:-61.2,x2:-25.5,z1:166,z2:193.8},{x1:-66,x2:-24,z1:230,z2:242},{x1:-23,x2:2,z1:198,z2:223}],xu=[{x1:-73,x2:-67,z1:155,z2:166},{x1:-41,x2:-32,z1:156,z2:165},{x1:-25,x2:-19,z1:177,z2:187},{x1:-72,x2:-67,z1:195,z2:202},{x1:-54,x2:-44,z1:198,z2:207},{x1:-39,x2:-30,z1:203,z2:208},{x1:-49,x2:-38,z1:219,z2:226},{x1:-74,x2:-62,z1:212,z2:228},{x1:-60,x2:-42,z1:244,z2:256},{x1:-58,x2:-42,z1:222,z2:232}],$o=[[-35,194],[-35,196],[-40,197.5],[-45,196.5],[-50,198],[-54,197.5],[-54,204],[-60,204],[-68,205],[-75,205]],Jo=[[-35,196],[-35,204],[-35,211],[-29.5,211]],jo=[[2.5,211],[5,215],[5,225]],Ko=[[-54,204],[-54.7,214],[-54.7,223],[-57.2,229],[-57.2,238.2],[-54.5,243],[-48,244],[-42,248]],yu=[[-75,205],[-68,208],[-68,220],[-68,228]];function Mu(n,t,e=3){return Tt(n,t,$o,e)||Tt(n,t,Jo,e)||Tt(n,t,jo,e)||Tt(n,t,Ko,e)||Tt(n,t,yu,e)}function _u(n,t,e){let i=(e.x1+e.x2)/2,r=(e.z1+e.z2)/2,s=(e.x2-e.x1)/2,a=(e.z2-e.z1)/2;return((n-i)/s)**2+((t-r)/a)**2<.9+.1*Math.sin(n*1.3+t*.7)&&!Mu(n,t,1.6)&&!pi.some(o=>n>=o.x1-1&&n<=o.x2+1&&t>=o.z1-1&&t<=o.z2+1)}var di=[[-64,173],[-58,173],[-58,176],[-54,176],[-54,184],[-51,184],[-51,178],[-40,178],[-40,184],[-35,184],[-35,192]];function Tt(n,t,e,i=3){return e.some((r,s)=>{if(!s)return!1;let a=e[s-1],o=r[0]-a[0],c=r[1]-a[1],f=Math.max(0,Math.min(1,((n-a[0])*o+(t-a[1])*c)/(o*o+c*c||1)));return Math.hypot(n-a[0]-f*o,t-a[1]-f*c)<=i})}function mi(n,t){return n>=tn.minX-2&&n<=tn.maxX+2&&t>=tn.minZ-2&&t<=tn.maxZ+2||Tt(n,t,Zo,2)||Tt(n,t,qo,2)}var bu=[{id:"huxinting",x:-46,z:178,rx:2.5,rz:2.5,levels:1},{id:"tea-gallery",x:-74,z:158,rx:5,rz:3,levels:1},{id:"lubolang",x:-20,z:188,rx:5,rz:4,levels:2},{id:"nanxiang",x:-26,z:271,rx:6,rz:3,levels:2},{id:"craft-shop",x:-62,z:271,rx:6,rz:3,levels:2},{id:"bazaar-west-candy",x:-107,z:156,rx:5,rz:4,levels:2},{id:"bazaar-stage",x:-107,z:172,rx:5,rz:4,levels:2},{id:"old-city-west",x:-107,z:188,rx:5,rz:6,levels:3},{id:"bazaar-west-herbs",x:-107,z:204,rx:5,rz:5,levels:2},{id:"west-craft-hall",x:-107,z:220,rx:5,rz:4,levels:2},{id:"west-wine-shop",x:-107,z:236,rx:5,rz:4,levels:2},{id:"west-tea-house",x:-107,z:252,rx:5,rz:4,levels:2},{id:"huabao-lou",x:-86,z:172,rx:5,rz:6,levels:3},{id:"tonghanchun",x:-86,z:188,rx:5,rz:4,levels:2},{id:"west-bazaar-2",x:-86,z:226,rx:5,rz:3,levels:2},{id:"west-bazaar-3",x:-86,z:238,rx:5,rz:3,levels:2},{id:"west-bazaar-4",x:-86,z:250,rx:5,rz:3,levels:2},{id:"tianyu-lou",x:8,z:172,rx:4,rz:6,levels:3},{id:"hefeng-lou",x:8,z:188,rx:4,rz:4,levels:2},{id:"shanghai-hotel",x:8,z:204,rx:4,rz:6,levels:3},{id:"ningbo-tangtuan",x:8,z:220,rx:4,rz:4,levels:2},{id:"old-city-east",x:8,z:236,rx:4,rz:6,levels:3},{id:"bazaar-east-gold",x:8,z:252,rx:4,rz:4,levels:2},{id:"old-city-northeast",x:25,z:156,rx:4,rz:4,levels:2},...Array.from({length:7},(n,t)=>({id:"yuyuan-street-"+t,x:25,z:168+t*12,rx:4,rz:4,levels:2})),{id:"old-city-south",x:-49,z:271,rx:7,rz:3,levels:2},{id:"yuyuan-south-west",x:-78,z:271,rx:6,rz:3,levels:2},{id:"yuyuan-south-east",x:-18,z:271,rx:6,rz:3,levels:2},{id:"sansui-tang",x:-71,z:198,rx:4,rz:3,levels:1,historic:"sansui"},{id:"yangshan-tang",x:-62,z:216,rx:4,rz:3,levels:2,historic:"yangshan"},{id:"dianchun-tang",x:-52,z:232,rx:4,rz:3,levels:1,historic:"dianchun"},{id:"yuhua-tang",x:-58,z:248,rx:3.5,rz:3,levels:1,historic:"yuhua"},{id:"wangjiang-ting",x:-72,z:224,rx:2.5,rz:2.5,levels:1,historic:"wangjiang"}];function Qo(n){for(let e=-55;e<=-25;e++)for(let i=80;i<=210;i++)n.get(e,25,i)||(n.fill(e,18,i,e,24,i,3),n.set(e,25,i,9));for(let e=v.minX-2;e<=v.maxX+2;e++)for(let i=v.minZ+60-2;i<=v.maxZ+60+2;i++)n.get(e,25,i)||(n.fill(e,18,i,e,24,i,3),n.set(e,25,i,9));for(let e of[Zo,qo])for(let i=1;i<e.length;i++){let r=e[i-1],s=e[i];n.fill(Math.min(r[0],s[0])-2,25,Math.min(r[1],s[1])-2,Math.max(r[0],s[0])+2,25,Math.max(r[1],s[1])+2,9),n.fill(Math.min(r[0],s[0])-2,26,Math.min(r[1],s[1])-2,Math.max(r[0],s[0])+2,29,Math.max(r[1],s[1])+2,0)}let t={get:(e,i,r)=>n.get(e,i,r+60),set:(e,i,r,s)=>n.set(e,i,r+60,s),fill:(e,i,r,s,a,o,c)=>n.fill(e,i,r+60,s,a,o+60,c)};t.fill(v.minX,18,v.minZ,v.maxX,24,v.maxZ,3),t.fill(v.minX,26,v.minZ,v.maxX,35,v.maxZ,0),t.fill(v.minX,25,v.minZ,v.maxX,25,v.maxZ,9),t.fill(-61,20,166,-26,20,194,3),t.fill(-61,21,166,-26,25,194,0),t.fill(-50,25,174,-42,25,182,7);for(let e of[-2.5,2.5])for(let i of[-2.5,2.5])t.fill(Math.round(-46+e),21,Math.round(178+i),Math.round(-46+e),24,Math.round(178+i),9);for(let e=1;e<di.length;e++){let i=di[e-1],r=di[e];t.fill(Math.min(i[0],r[0])-1,25,Math.min(i[1],r[1])-1,Math.max(i[0],r[0])+1,25,Math.max(i[1],r[1])+1,7),t.fill(i[0],21,i[1],i[0],24,i[1],9)}t.fill(-36,25,188,-34,25,194,7),t.fill(-62,25,170,-59,25,193,7);for(let e of[-61,-59])for(let i of[170,176,181,186,192])t.fill(e,21,i,e,24,i,9);for(let e of pi.slice(1))t.fill(e.x1,20,e.z1,e.x2,20,e.z2,3),t.fill(e.x1,21,e.z1,e.x2,25,e.z2,0);for(let e=-68;e<=-22;e++)for(let i=228;i<=244;i++)t.fill(e,21,i,e,32,i,0),t.fill(e,20,i,e,20,i,3);t.fill(-38,26,208,5,36,214,0);for(let e=-76;e<=3;e++)for(let i=148;i<=265;i++)pi.some(r=>e>=r.x1&&e<=r.x2&&i>=r.z1&&i<=r.z2)||e>=-48&&e<=-44&&i<=160||Tt(e,i,di,1.2)||t.set(e,25,i,1);for(let e of xu)for(let i=e.x1;i<=e.x2;i++)for(let r=e.z1;r<=e.z2;r++)_u(i+.5,r+.5,e)&&t.set(i,25,r,1);for(let e=148;e<=268;e++){for(let i=v.minX;i<=-80;i++)t.set(i,25,e,9);for(let i=5;i<=v.maxX;i++)t.set(i,25,e,9)}t.fill(v.minX,26,v.minZ,v.minX,28,v.maxZ,9),t.fill(v.maxX,26,v.minZ,v.maxX,28,v.maxZ,9),t.fill(v.minX,26,v.minZ,v.maxX,28,v.minZ,9),t.fill(v.minX,26,v.maxZ,v.maxX,28,v.maxZ,9),t.fill(-48,26,v.minZ,-45,32,v.minZ+16,0);for(let e of[-52,-49,-44,-41])t.fill(e,26,148,e,29,148,9);t.fill(-118,26,v.minZ,-84,32,v.minZ+6,0),t.fill(10,26,v.minZ,32,32,v.minZ+6,0),t.fill(-118,26,v.maxZ-6,-84,32,v.maxZ,0),t.fill(10,26,v.maxZ-6,32,32,v.maxZ,0),t.fill(v.minX,26,202,v.minX,29,218,0),t.fill(v.minX,26,155,v.minX,29,162,0),t.fill(v.minX,26,258,v.minX,29,266,0),t.fill(-38,26,194,-32,30,194,9),t.fill(-37,26,194,-33,29,194,0),t.fill(-75,26,202,-75,30,208,9),t.fill(-75,26,203,-75,29,207,0);for(let e of mu)e.axis==="z"?t.fill(e.x-3,26,e.z,e.x+3,31,e.z,0):t.fill(e.x,26,e.z-3,e.x,31,e.z+3,0);for(let e of gu)e.axis==="z"?t.fill(e.x-2,27,e.z,e.x+2,30,e.z,0):t.fill(e.x,27,e.z-2,e.x,30,e.z+2,0);for(let e=-75;e<=5;e++)for(let i=194;i<=260;i++)pi.some(r=>e>=r.x1&&e<=r.x2&&i>=r.z1&&i<=r.z2)||(Tt(e+.5,i+.5,$o,.85)||Tt(e+.5,i+.5,Jo,.85)||Tt(e+.5,i+.5,jo,.85)||Tt(e+.5,i+.5,Ko,.85))&&t.set(e,25,i,9);for(let e=148;e<=158;e++)for(let i=-48;i<=-45;i++)t.set(i,25,e,9);for(let e of bu)t.fill(e.x-e.rx,25,e.z-e.rz,e.x+e.rx,25,e.z+e.rz,9);t.fill(-112,26,146,-84,35,276,0),t.fill(10,26,146,26,35,276,0),t.fill(-94,26,146,-76,35,165,0),t.fill(-94,25,146,-76,25,165,9),t.fill(-94,26,198,-76,35,212,0),t.fill(-94,25,198,-76,25,212,9),t.fill(-94,26,264,12,35,274,0),t.fill(-94,25,264,12,25,274,9);for(let e=-68;e<=-22;e++)for(let i=228;i<=244;i++)t.fill(e,21,i,e,28,i,0)}var An={bounds:{minX:-201,maxX:-136,minZ:155,maxZ:199},facade:{minX:-179,maxX:-149,minZ:165,frontZ:174,entryX:-158,doors:[-176,-170,-164,-158,-152]},arrival:{x:-158.5,y:26,z:188.5,name:"\u4E2D\u5171\u4E00\u5927\u4F1A\u5740 \xB7 \u5174\u4E1A\u8DEF",viewTarget:{x:-158,y:30.4,z:175}},signs:[[-139.5,29,179.5,"\u5174\u4E1A\u8DEF \xB7 \u4E2D\u5171\u4E00\u5927\u4F1A\u5740"],[-176.5,28.8,193.5,"\u65B0\u5929\u5730 \xB7 \u77F3\u5E93\u95E8\u91CC\u5F04"],[-165.5,29,140,"\u65B0\u5929\u5730 \xB7 \u592A\u4ED3\u8DEF\u8857\u574A"],[-219,29,163,"\u65B0\u5929\u5730 \xB7 \u9A6C\u5F53\u8DEF\u5C0F\u9662"]]},ta={minX:-204,maxX:-136,minZ:119,maxZ:140},ea={minX:-232,maxX:-218,minZ:151,maxZ:173},na={minX:-201,maxX:-136,minZ:149,maxZ:158},vu=[An.bounds,ta,ea,na];function Su(n,t,e=0){return vu.some(i=>n>=i.minX-e&&n<=i.maxX+e&&t>=i.minZ-e&&t<=i.maxZ+e)}function ia(n,t){return Su(n,t)}function ra(n,t,e,i,r,s){for(let a=0;a<=Math.floor((r-i)/2);a++)n.fill(t,s+a,i+a,e,s+a,r-a,3)}function sa(n,t,e,i,r,s){for(let a of[t,e])n.fill(a,26,i,a,s,r,8);for(let a of[i,r])n.fill(t,26,a,e,s,a,8),n.fill(t,28,a,e,28,a,7),n.fill(t,s-1,a,e,s-1,a,7)}function gi(n,t,e,i){for(let r of[t-2,t+2])n.fill(r,26,e,r,30,e,9);n.fill(t-2,30,e,t+2,30,e,9),n.fill(t-1,31,e,t+1,31,e,7),n.set(t,32,e,7),n.fill(t-1,26,e-1,t+1,29,e-1,i?0:4)}function Eu(n){let{minX:t,maxX:e,minZ:i,frontZ:r,entryX:s,doors:a}=An.facade;sa(n,t,e,i,r,35),ra(n,t-1,e+1,i-1,r+1,35);for(let o of a)gi(n,o,r+1,o===s),n.fill(o-1,32,r,o+1,33,r,11),n.fill(o,32,r,o,33,r,4),n.fill(o-2,34,r+1,o+2,34,r+1,9);n.fill(-166,25,166,-150,25,173,7),n.fill(-166,26,166,-166,32,173,8),n.fill(-178,26,167,-167,32,173,8),n.fill(-165,31,166,-150,31,173,4),n.fill(-163,26,167,-155,26,168,4);for(let o of[-163,-160,-157])n.set(o,26,170,7)}function Ce(n,t,e,i){let r=e-3,s=e+3,a=i?r:s,o=i?-1:1;sa(n,t-3,t+3,r,s,32),ra(n,t-4,t+4,r-1,s+1,32),n.fill(t-2,25,r,t+2,25,s,7);for(let c of[t-1,t+1])n.fill(c,26,a+o,c,29,a+o,9);n.fill(t-1,29,a+o,t+1,29,a+o,7),n.fill(t,26,a,t,28,a,4),n.fill(t-1,30,a,t+1,31,a,11),n.fill(t,30,a,t,31,a,4)}function ce(n,t,e,i){n.fill(t,26,e,t,25+i,e,4),n.disc(t,24+i,e,2,5),n.disc(t,25+i,e,3,5),n.disc(t,26+i,e,2,5)}function oa(n){let{minX:t,maxX:e,minZ:i,maxZ:r}=An.bounds;n.fill(t,25,i,e,25,r,9),n.fill(t,25,177,e,25,181,3),n.fill(t+2,25,161,e-3,25,163,6),n.fill(-163,25,182,-154,25,199,6),n.fill(-185,25,189,-138,25,191,6),Eu(n);for(let[s,a,o]of[[-195,164,!1],[-187,161,!1],[-195,185,!1],[-180,185,!1],[-171,185,!1],[-146,185,!1],[-195,195,!0],[-180,195,!0],[-171,195,!0],[-146,195,!0]])Ce(n,s,a,o);n.fill(-192,25,171,-184,25,176,6);for(let[s,a,o]of[[-198,171,5],[-189,172,5],[-185,174,6],[-142,175,5],[-151,182,5],[-139,193,6],[-184,197,5]])ce(n,s,a,o);for(let s of[-182,-142])n.fill(s,26,184,s,26,185,7);wu(n),Tu(n)}function Tu(n){let{minX:t,maxX:e,minZ:i,maxZ:r}=na;n.fill(t,25,i,e,25,r,9),n.fill(t+1,25,149,e-1,25,150,6);for(let s of[-196,-181,-172,-154,-144])Ce(n,s,154,!0);for(let s of[-165,-137])n.fill(s-1,25,150,s+1,25,158,6),gi(n,s,152,!0);ce(n,-189,152,4),ce(n,-160,152,5)}function wu(n){let t=ta;n.fill(t.minX,25,t.minZ,t.maxX,25,t.maxZ,9),n.fill(t.minX+1,25,128,t.maxX-1,25,131,6),n.fill(t.minX+1,25,139,t.maxX-1,25,140,6);for(let i of[-198,-188,-176,-156,-145])Ce(n,i,123,!1);for(let i of[-198,-188,-176,-157,-147])Ce(n,i,135,!1);n.fill(-168,25,123,-164,25,140,6),gi(n,-166,129,!0),ce(n,-161,130,4);for(let i of[-166,-137])n.fill(i-1,25,135,i+1,25,142,6),gi(n,i,138,!0);ce(n,-169,136,5),ce(n,-141,136,4);let e=ea;n.fill(e.minX,25,e.minZ,e.maxX,25,e.maxZ,9),n.fill(-225,25,154,-220,25,171,6),n.fill(-222,25,161,-214,25,164,6),Ce(n,-228,155,!1),Ce(n,-228,169,!0),Ce(n,-220,168,!0),ce(n,-230,162,5),ce(n,-219,154,4)}function aa(n,t){let e=i=>Math.round(n(i));return[["west-beijing","\u5317\u4EAC\u4E1C\u8DEF\u897F\u5411",-206,14,e(14),14,2],["west-xizang-middle","\u897F\u85CF\u4E2D\u8DEF\u8054\u7EDC\u6BB5",-206,14,-206,99,3],["west-jiujiang","\u4E5D\u6C5F\u8DEF\u897F\u5411",-206,99,e(99),99,2],["west-hankou","\u6C49\u53E3\u8DEF\u897F\u5411",-121,126,-13,126,2],["west-hankou-turn","\u6C49\u53E3\u8DEF\u63A5\u7EBF",-13,126,-13,116,2],["west-hankou-east","\u6C49\u53E3\u8DEF\u4E1C\u4FA7\u63A5\u7EBF",-13,116,e(116),116,2],["west-xizang-south","\u897F\u85CF\u5357\u8DEF\u8054\u7EDC\u6BB5",-121,126,-121,195,3],["west-taicang","\u592A\u4ED3\u8DEF",-211,145,-121,145,2],["west-madang","\u9A6C\u5F53\u8DEF",-211,145,-211,302,2],...As,...Ls,...Vs].map(([i,r,s,a,o,c,f])=>({id:i,name:r,ax:s,az:a,bx:o,bz:c,width:f,westGrid:!0,samples:t([[s,a],[o,c]])}))}function xi(n,t,e,i=0){let r=n.width+i;return t>=Math.min(n.ax,n.bx)-r&&t<=Math.max(n.ax,n.bx)+r&&e>=Math.min(n.az,n.bz)-r&&e<=Math.max(n.az,n.bz)+r}function la(n,t){return n.some(e=>{let i=e.width+2;return t.x+t.rx>=Math.min(e.ax,e.bx)-i&&t.x-t.rx<=Math.max(e.ax,e.bx)+i&&t.z+t.rz>=Math.min(e.az,e.bz)-i&&t.z-t.rz<=Math.max(e.az,e.bz)+i})}function Dr(n,t){for(let e of t){let i=e.width+2;for(let r=Math.min(e.ax,e.bx)-i;r<=Math.max(e.ax,e.bx)+i;r++)for(let s=Math.min(e.az,e.bz)-i;s<=Math.max(e.az,e.bz)+i;s++)xi(e,r,s)?n.set(r,25,s,3):n.get(r,25,s)!==3&&n.set(r,25,s,9)}}function en(n,t=6){let e=n.slice(0,-1),i=[];for(let r=0;r<e.length;r++){let s=e[(r+e.length-1)%e.length],a=e[r],o=e[(r+1)%e.length],c=Math.hypot(a[0]-s[0],a[1]-s[1]),f=Math.hypot(o[0]-a[0],o[1]-a[1]);if(((a[0]-s[0])*(o[0]-a[0])+(a[1]-s[1])*(o[1]-a[1]))/(c*f||1)>.995||c<.01||f<.01){i.push(a);continue}let h=Math.min(t,c*.4,f*.4),u=[a[0]+(s[0]-a[0])*h/c,a[1]+(s[1]-a[1])*h/c,a[2]??26],d=[a[0]+(o[0]-a[0])*h/f,a[1]+(o[1]-a[1])*h/f,a[2]??26];for(let p=0;p<=16;p++){let m=p/16,g=1-m;i.push([g*g*u[0]+2*g*m*a[0]+m*m*d[0],g*g*u[1]+2*g*m*a[1]+m*m*d[1],a[2]??26])}}return i.push(i[0]),i}function Ur(n,t=1.45){let e=n.slice(1).map(([o,c],f)=>{let[l,h]=n[f],u=o-l,d=c-h,p=Math.hypot(u,d);return[u/p,d/p]});function i(o){return n.map(([c,f],l)=>{let[h,u]=e[Math.max(0,l-1)],[d,p]=e[Math.min(l,e.length-1)],m=o*t/(1+h*d+u*p);return[c+m*(u+p),f-m*(h+d)]})}function r([o,c],[f,l],h,u){return Array.from({length:11},(d,p)=>{let m=(p+1)*Math.PI/12,g=Math.cos(m)*h,x=Math.sin(m)*u;return[o+t*(l*g+f*x),c+t*(-f*g+l*x)]})}let s=i(-1),a=i(1).reverse();return en([...s,...r(n.at(-1),e.at(-1),-1,1),...a,...r(n[0],e[0],1,-1),s[0]],2)}var bi=n=>Math.round(I(n)-21-N),J=n=>I(n)-38-N,Zt=n=>I(n)-84-N,kr=n=>I(n)-40,Au=n=>I(n)-84,fe=[{id:"beijing",name:"\u5317\u4EAC\u4E1C\u8DEF",z:14,width:2,kind:"road"},{id:"dianchi",name:"\u6EC7\u6C60\u8DEF",z:45,width:2,kind:"road"},{id:"nanjing",name:"\u5357\u4EAC\u4E1C\u8DEF\u6B65\u884C\u8857",z:66,width:4,kind:"pedestrian"},{id:"jiujiang",name:"\u4E5D\u6C5F\u8DEF",z:99,width:2,kind:"road"},{id:"hankou",name:"\u6C49\u53E3\u8DEF",z:116,width:2,kind:"road"},{id:"fuzhou",name:"\u798F\u5DDE\u8DEF",z:162,width:3,kind:"road"},{id:"guangdong",name:"\u5E7F\u4E1C\u8DEF",z:192,width:2,kind:"road"},{id:"yanan",name:"\u5EF6\u5B89\u4E1C\u8DEF",z:238,width:4,kind:"road"}],Ie=[{id:"bund-origin-north",name:"\u5916\u6EE9\u6E90 \xB7 \u6C5F\u7554\u65E7\u5546\u697C",z:-9,h:11,kind:"steps",rx:3,rz:2},{id:"bund-origin-south",name:"\u5916\u6EE9\u6E90 \xB7 \u5386\u53F2\u5546\u697C",z:-3,h:12,kind:"baroque",rx:3,rz:2},{id:"consulate",name:"\u5916\u6EE9\u6E90 \xB7 \u82F1\u56FD\u9886\u4E8B\u9986",z:5,h:9,kind:"brick",rz:4},{id:"avenue-0",name:"\u6021\u548C\u6D0B\u884C \xB7 \u5916\u6EE927\u53F7",z:25,h:13,kind:"steps",rz:5},{id:"bank",name:"\u4E2D\u56FD\u94F6\u884C \xB7 \u5916\u6EE923\u53F7",z:38,h:21,kind:"steps",rz:4},{id:"peace",name:"\u548C\u5E73\u996D\u5E97\u5317\u697C \xB7 \u5916\u6EE920\u53F7",z:54,h:20,kind:"copper",rz:6},{id:"peace-south",name:"\u548C\u5E73\u996D\u5E97\u5357\u697C \xB7 \u5916\u6EE919\u53F7",z:78,h:12,kind:"baroque",rz:6},{id:"avenue-1",name:"\u9EA6\u52A0\u5229\u94F6\u884C \xB7 \u5916\u6EE918\u53F7",z:92,h:15,kind:"steps",rz:4},{id:"avenue-2",name:"\u5B57\u6797\u5927\u697C \xB7 \u5916\u6EE917\u53F7",z:106,h:19,kind:"steps",rz:4},{id:"avenue-3",name:"\u534E\u4FC4\u9053\u80DC\u94F6\u884C \xB7 \u5916\u6EE915\u53F7",z:124,h:11,kind:"baroque",rz:3},{id:"customs",name:"\u6C5F\u6D77\u5173\u949F\u697C \xB7 \u5916\u6EE913\u53F7",z:137,h:15,kind:"clock",rz:6},{id:"hsbc",name:"\u6C47\u4E30\u94F6\u884C\u5927\u697C \xB7 \u5916\u6EE912\u53F7",z:151,h:14,kind:"dome",rz:6},{id:"avenue-4",name:"\u8F6E\u8239\u62DB\u5546\u5C40 \xB7 \u5916\u6EE99\u53F7",z:173,h:11,kind:"brick",rz:5},{id:"avenue-5",name:"\u5927\u5317\u7535\u62A5 \xB7 \u5916\u6EE97\u53F7",z:185,h:13,kind:"baroque",rz:4},{id:"avenue-6",name:"\u6709\u5229\u94F6\u884C \xB7 \u5916\u6EE93\u53F7",z:200,h:15,kind:"dome",rz:4},{id:"avenue-7",name:"\u4E0A\u6D77\u603B\u4F1A \xB7 \u5916\u6EE92\u53F7",z:214,h:11,kind:"baroque",rz:6},{id:"asia",name:"\u4E9A\u7EC6\u4E9A\u5927\u697C \xB7 \u5916\u6EE91\u53F7",z:228,h:14,kind:"steps",rz:5}].map(n=>({...n,x:Math.round(I(n.z)-58),rx:n.rx??7,front:Math.round(I(n.z)-58)+(n.rx??7),bank:"west"}));function Y(n){let t=[],e=0;for(let i=1;i<n.length;i++){let[r,s,a=26]=n[i-1],[o,c,f=26]=n[i],l=Math.hypot(o-r,c-s),h=Math.max(1,Math.ceil(l*2));for(let u=i===1?0:1;u<=h;u++){let d=u/h;t.push({x:r+(o-r)*d,z:s+(c-s)*d,y:a+(f-a)*d,d:e+l*d})}e+=l}return t.lengthMeters=e,t}var vi=aa(Zt,Y),Si=[["expo-bridge-link","\u5357\u6D66\u5927\u6865 \xB7 \u4E16\u535A\u56ED\u63A5\u7EBF",282,206,282,215],["expo-north-entry","\u4E16\u535A\u5317\u63A5\u7EBF",282,215,313,215],["expo-inland","\u6D66\u4E1C\u5357\u8DEF \xB7 \u4E16\u535A\u56ED\u652F\u8DEF",313,215,313,271],["expo-cross-north","\u4E16\u535A\u5317\u8857",313,226,389,226],["expo-xueye","\u96EA\u91CE\u8DEF",313,249,389,249],["expo-avenue","\u4E16\u535A\u5927\u9053",313,271,389,271],["expo-gaoke-north","\u9AD8\u79D1\u897F\u8DEF \xB7 \u5317\u6BB5",359,217,359,275],["expo-gaoke-bend","\u9AD8\u79D1\u897F\u8DEF \xB7 \u573A\u9986\u63A5\u7EBF",359,275,363,275],["expo-gaoke","\u9AD8\u79D1\u897F\u8DEF \xB7 \u573A\u9986\u6BB5",363,275,363,311],["expo-drop-off","\u4E16\u535A\u56ED\u843D\u5BA2\u8DEF",363,306,373,306],["expo-drop-off-turn","\u4E16\u535A\u56ED\u843D\u5BA2\u8DEF \xB7 \u56DE\u8F6C",373,306,373,311],["expo-drop-off-return","\u4E16\u535A\u56ED\u843D\u5BA2\u8DEF \xB7 \u51FA\u53E3",363,311,373,311]].map(([n,t,e,i,r,s])=>({id:n,name:t,ax:e,az:i,bx:r,bz:s,width:2,westGrid:!0,samples:Y([[e,i],[r,s]])}));function ua(n,t,e=0){return Si.some(i=>xi(i,n,t,e))}var ze=(n,t,e)=>{let i=[],r=Math.sign(e-t);for(let s=t;r*(e-s)>=0;s+=r*2)i.push([I(s)-n,s]);return i.at(-1)[1]!==e&&i.push([I(e)-n,e]),i},Mi=[[146,31],[213,31],[260,65],[263,121],[256,166],[228,178],[203,137],[197,106],[196,82],[196,50],[196,19],[146,19],[146,31]],nn=Y(Mi),da=Y([[146,31],[193,31],[246,58],[260,65]]),pa=Y([...ze(40,14,238),...ze(84,238,14),[kr(14),14]]),ma=[[282,206],[296,180],[305,140],[306,98],[306,54],[291,22],[226,12],[167,12],[146,20],[146,31],[213,31],[260,65],[263,121],[256,166],[263,187],[282,206]],ga=Y(ma),ca=[[192-N,206,26],[212,206,31],[255,206,31],[275,206,26],[282,206,26]],Ru=Y([[J(206),206],...ca,...ma.slice(1),...ca.slice(0,-1).reverse(),...ze(40+N,206,14),...ze(84+N,14,238),...ze(40+N,238,206)]),Rn=[{id:"bund",samples:pa},{id:"lujiazui",samples:nn},{id:"pudong",samples:ga},{id:"bridge",samples:Ru}],xa=fe.filter(n=>n.kind==="road").map(n=>({...n,samples:Y([[Au(n.z),n.z],[kr(n.z),n.z]])})),Fr=[{id:"bund",samples:pa,width:3},{id:"financial",samples:nn,width:3},{id:"pudong",samples:ga,width:3},{id:"century",samples:da,width:3},{id:"bridge-approach",samples:Y([[275,206],[282,206]]),width:3},...xa],Ei=(n,t,e=Fr)=>Xo(e,n,t,1);function qt(n,t){return Gu.contains(n,t)}var Cn=[{id:"convention",name:"\u4E0A\u6D77\u56FD\u9645\u4F1A\u8BAE\u4E2D\u5FC3",x:130,z:64,rx:6,rz:5,h:9,kind:"convention"},{id:"superbrand",name:"\u6B63\u5927\u5E7F\u573A",x:145,z:7,rx:9,rz:5,h:10,kind:"mall"},{id:"ifc-north",name:"\u56FD\u91D1\u4E2D\u5FC3 \xB7 \u5317\u5854",x:157,z:42,rx:5,rz:5,h:45,kind:"glass"},{id:"ifc-south",name:"\u56FD\u91D1\u4E2D\u5FC3 \xB7 \u5357\u5854",x:174,z:42,rx:5,rz:5,h:43,kind:"glass"},{id:"shangrila-river",name:"\u9999\u683C\u91CC\u62C9 \xB7 \u6D66\u6C5F\u697C",x:180,z:108,rx:5,rz:5,h:38,kind:"hotel"},{id:"shangrila-grand",name:"\u9999\u683C\u91CC\u62C9 \xB7 \u7D2B\u91D1\u878D\u697C",x:218,z:119,rx:6,rz:7,h:50,kind:"hotel"},{id:"boc-pudong",name:"\u4E2D\u94F6\u5927\u53A6",x:218,z:81,rx:6,rz:6,h:60,kind:"glass"},{id:"hsbc-pudong",name:"\u6C47\u4E30\u5927\u697C \xB7 \u9646\u5BB6\u5634",x:240,z:84,rx:6,rz:5,h:44,kind:"glass"},{id:"aurora",name:"\u9707\u65E6\u5927\u53A6",x:226,z:137,rx:6,rz:6,h:41,kind:"gold"},{id:"citi",name:"\u82B1\u65D7\u96C6\u56E2\u5927\u53A6",x:242,z:152,rx:5,rz:6,h:43,kind:"glass"},{id:"bea",name:"\u4E1C\u4E9A\u94F6\u884C\u91D1\u878D\u5927\u53A6",x:245,z:181,rx:5,rz:5,h:45,kind:"glass"},{id:"bank-shanghai",name:"\u4E0A\u6D77\u94F6\u884C\u5927\u53A6",x:282,z:79,rx:6,rz:7,h:51,kind:"glass"},{id:"bocom",name:"\u4EA4\u94F6\u91D1\u878D\u5927\u53A6",x:247,z:112,rx:5,rz:6,h:48,kind:"glass"},{id:"stock",name:"\u4E0A\u6D77\u8BC1\u5238\u5927\u53A6",x:284,z:119,rx:5,rz:6,h:43,kind:"glass"},{id:"south-finance",name:"\u6EE8\u6C5F\u91D1\u878D\u697C\u7FA4",x:281,z:152,rx:5,rz:6,h:35,kind:"glass"},{id:"north-finance",name:"\u9646\u5BB6\u5634\u5317\u4FA7\u5546\u52A1\u697C",x:231,z:65,rx:5,rz:5,h:42,kind:"glass"}].map(n=>({...n,bank:"east",front:n.x-n.rx,entranceSide:-1})),F=[...Cn,...Ie],Cu={jinmao:{x:159.5,z:62.5},swfc:{x:181.5,z:56.5},shanghai:{x:152.5,z:85.5}},at=[];function Ti(n){if(n.x-n.rx<3||n.x+n.rx>315||n.z-n.rz<0||n.z+n.rz>233||n.bank==="west"&&n.z>199&&n.x-n.rx<103)return!1;for(let t=n.x-n.rx-2;t<=n.x+n.rx+2;t++)for(let e=n.z-n.rz-2;e<=n.z+n.rz+2;e++){let i=t>I(e)+10,r=t<I(e)-46;if((n.bank==="east"?!i:!r)||Ei(t,e)||fe.some(s=>Math.abs(e-s.z)<=s.width+1)&&n.bank==="west")return!1}return!F.some(t=>Math.abs(t.x-n.x)<=t.rx+n.rx+3&&Math.abs(t.z-n.z)<=t.rz+n.rz+3)&&!Object.values(Cu).some(t=>Math.abs(t.x-n.x)<n.rx+15&&Math.abs(t.z-n.z)<n.rz+15)&&Math.hypot(n.x-U.x,n.z-U.z)>n.rx+15}for(let n of[106,132,158])for(let t=27;t<=223;t+=17){let e={id:`bund-back-${n}-${t}`,name:"\u5916\u6EE9\u540E\u65B9\u8857\u533A",x:Math.round(I(t)-n),z:t,rx:5,rz:5,h:8+(t*7+n)%14,kind:t%3?"brick":"baroque",bank:"west",entranceSide:1};Ti(e)&&(e.front=e.x+e.rx,at.push(e),F.push(e))}for(let n=200;n<=308;n+=18)for(let t=20;t<=200;t+=24){let e={id:`pudong-back-${n}-${t}`,name:"\u9646\u5BB6\u5634\u5546\u52A1\u8857\u533A",x:n,z:t,rx:4,rz:5,h:15+(n+t*3)%25,kind:"glass",bank:"east",entranceSide:-1};Ti(e)&&(e.front=e.x-e.rx,at.push(e),F.push(e))}for(let n of[73,100,120,141,162,183])for(let t=6;t<=230;t+=11){let e={id:`bund-infill-${n}-${t}`,name:"\u5916\u6EE9\u91CC\u8857",x:Math.round(I(t)-n),z:t,rx:3,rz:3,h:7+(t+n)%13,kind:t%2?"brick":"baroque",bank:"west",entranceSide:1};Ti(e)&&(e.front=e.x+e.rx,at.push(e),F.push(e))}for(let n=148;n<=310;n+=13)for(let t=14;t<=220;t+=15){let e={id:`pudong-infill-${n}-${t}`,name:"\u9646\u5BB6\u5634\u8857\u533A",x:n,z:t,rx:3,rz:3,h:14+(n+t)%22,kind:"glass",bank:"east",entranceSide:-1};Ti(e)&&(e.front=e.x-e.rx,at.push(e),F.push(e))}var zu=Y([...ze(40,14,-140),...ze(84,-140,14),[kr(14),14]]),ya=[];for(let n=-14;n>=-140;n-=2)ya.push([I(n)+28,n]);var Iu=Y([[167,12],[167,-8],...ya,[384,-140],[384,-8],[210,-8],[210,12],[167,12]]),Hr=[{id:"north-bund",samples:zu,width:3},{id:"north-pudong",samples:Iu,width:2}],Bt=[...Fr.filter(n=>n.id!=="century").map(n=>({...n,width:["financial","pudong"].includes(n.id)?2:n.width})),...Hr];for(let n of Hr)Rn.push({id:n.id,samples:n.samples});var $t=[];function wi(n){if(n.front=n.x+(n.entranceSide??1)*n.rx,!(n.x-n.rx<rt.min+4||n.x+n.rx>rt.max-4||n.z-n.rz<rt.minZ+4)){for(let t=n.x-n.rx-3;t<=n.x+n.rx+3;t++)for(let e=n.z-n.rz-3;e<=n.z+n.rz+3;e++)if((n.bank==="east"?t<I(e)+11:t>I(e)-46)||Ei(t,e,Bt))return;F.some(t=>Math.abs(t.x-n.x)<=t.rx+n.rx+4&&Math.abs(t.z-n.z)<=t.rz+n.rz+4)||($t.push(n),F.push(n))}}for(let[n,t,e,i,r]of[[169,-8,34,5,5],[194,-30,47,6,6],[226,-61,59,6,6],[253,-96,53,6,5],[287,-117,63,6,6],[226,-24,39,5,5],[264,-43,52,6,5],[310,-62,46,6,6]])wi({id:`pudong-front-${n}-${t}`,name:"\u9646\u5BB6\u5634\u5317\u4FA7\u6EE8\u6C5F\u697C\u7FA4",x:n,z:t,h:e,rx:i,rz:r,kind:"glass",bank:"east",entranceSide:-1});for(let n=-18;n>=-138;n-=22)for(let t=48;t<=170;t+=23){let e=Math.round(I(n)+t);wi({id:`pudong-back-north-${t}-${n}`,name:"\u9646\u5BB6\u5634\u5317\u4FA7\u8857\u533A",x:e,z:n,rx:5,rz:5,h:26+(Math.abs(n)*3+t)%35,kind:t%2?"hotel":"glass",bank:"east",entranceSide:-1})}for(let n=-8;n>=-140;n-=22)for(let t of[58,106,132,158,184,210,238,266,294]){let e=Math.round(I(n)-t),i=n<-30&&t>=106;wi({id:`bund-back-north-${t}-${n}`,name:i?"\u5317\u5916\u6EE9\u8857\u533A":"\u5916\u6EE9\u6E90\u5468\u8FB9\u8857\u533A",x:e,z:n,rx:5,rz:5,h:i?25+(Math.abs(n)+t)%36:11+(Math.abs(n)+t)%12,kind:i?"glass":t%3?"baroque":"brick",bank:"west",entranceSide:1})}for(let n=-136;n<=-8;n+=23)for(let t=22;t<=176;t+=22)wi({id:`bund-back-west-${n}-${t}`,name:"\u5916\u6EE9\u540E\u65B9\u57CE\u5E02\u8857\u533A",x:n,z:t,rx:5,rz:5,h:12+(Math.abs(n)+t)%19,kind:t%3?"baroque":"brick",bank:"west",entranceSide:1});for(let n of F)n.bank==="west"&&(n.x-=N,n.front-=N);for(let n of[...Fr.filter(t=>t.id==="bund"||xa.includes(t)),Hr[0]])for(let t of n.samples)t.x-=N;var Pu=[{id:"ifc-mall",name:"\u56FD\u91D1\u4E2D\u5FC3\u5546\u573A",x:166,z:50,rx:5,rz:2,h:7,kind:"mall",form:"terrace"},{id:"jinmao-podium",name:"\u91D1\u8302\u5546\u4E1A\u88D9\u623F",x:174,z:73,rx:3,rz:4,h:6,kind:"mall",form:"terrace"},{id:"swfc-podium",name:"\u73AF\u7403\u91D1\u878D\u4E2D\u5FC3\u88D9\u623F",x:187,z:74,rx:4,rz:4,h:8,kind:"mall",form:"terrace"},{id:"pudong-infill-southeast-1",name:"\u6EE8\u6C5F\u5546\u4E1A\u697C",x:170,z:104,rx:4,rz:3,h:18,kind:"glass",form:"setback"},{id:"pudong-infill-southeast-2",name:"\u9646\u5BB6\u5634\u5546\u52A1\u697C",x:205,z:91,rx:3,rz:4,h:29,kind:"glass",form:"slab"}];for(let n of Pu)Object.assign(n,{bank:"east",entranceSide:-1,front:n.x-n.rx}),at.push(n),F.push(n);var fa=F.find(n=>n.id==="pudong-infill-187-89");fa&&Object.assign(fa,{name:"\u56FD\u91D1\u6C47\u670D\u52A1\u516C\u5BD3",kind:"hotel",h:24,form:"setback"});var Nr=F.find(n=>n.id==="pudong-infill-southeast-2");Nr&&Object.assign(Nr,{name:"\u6C64\u81E3\u4E00\u54C1 \xB7 \u6C5F\u666F\u516C\u5BD3",kind:"hotel",h:60,rx:4,rz:6,front:Nr.x-4,form:"landmark"});for(let n=207;n<=297;n+=13)for(let t=74;t<=179;t+=15){let e={id:`pudong-density-${n}-${t}`,name:"\u9646\u5BB6\u5634\u5546\u52A1\u8857\u533A",x:n,z:t,rx:3,rz:4,h:20+(n*3+t)%24,kind:(n+t)%3?"glass":"hotel",bank:"east",entranceSide:-1,front:n-3};if(F.some(r=>Math.abs(r.x-n)<=r.rx+e.rx+2&&Math.abs(r.z-t)<=r.rz+e.rz+2)||Object.values(w).some(r=>Math.abs(r.x-n)<e.rx+15&&Math.abs(r.z-t)<e.rz+15)||n-e.rx<=I(t)+13||n-e.rx<=214&&t-e.rz<=58)continue;let i=!0;for(let r=n-e.rx-1;r<=n+e.rx+1;r++)for(let s=t-e.rz-1;s<=t+e.rz+1;s++)Ei(r,s,Bt)&&(i=!1);i&&(at.push(e),F.push(e))}var Ma=[[226,12],[291,22],[306,54],[306,98],[305,140],[296,180],[282,206],[263,187],[256,166],[263,121],[260,65],[213,31],[226,12]];Mi.splice(0,Mi.length,...Ma);var Gr=Y(Ma);nn.splice(0,nn.length,...Gr);nn.lengthMeters=Gr.lengthMeters;var Vr=-188,he=new Set(F.filter(n=>n.bank==="west"&&/back|infill/.test(n.id)&&n.x<-10&&n.x+n.rx>=Vr&&n.z+n.rz>=61&&n.z-n.rz<=71).map(n=>n.id));for(let n of[F,at,$t])for(let t=n.length-1;t>=0;t--)he.has(n[t].id)&&n.splice(t,1);var Jt=[];for(let n of[Cn,at,$t,F])for(let t=n.length-1;t>=0;t--){let e=n[t];(e.bank==="east"&&(Object.values(w).some(i=>Math.abs(e.x-i.x)<=e.rx+12&&Math.abs(e.z-i.z)<=e.rz+13)||Gr.some(i=>Math.abs(e.x-i.x)<=e.rx+4&&Math.abs(e.z-i.z)<=e.rz+4))||e.bank==="west"&&Math.abs(e.x-Z.x)<=e.rx+10&&Math.abs(e.z-Z.z)<=e.rz+9)&&(he.add(e.id),n.splice(t,1))}var _a={id:"magnolia",name:"\u767D\u7389\u5170\u5E7F\u573A \xB7 \u5317\u5916\u6EE9",x:Z.x,z:Z.z,rx:8,rz:7,h:56,kind:"glass",form:"chamfer",bank:"west",entranceSide:1,front:Z.x+8};Jt.push(_a);F.push(_a);var Lu=(n,t)=>n>=176&&n<=216&&t>=38&&t<=60,Or=new Map;function Du(n,t){let e=n+","+t;return Or.has(e)||Or.set(e,Ei(n,t,Bt)),Or.get(e)}function ue(n){if(n.front=n.x+(n.entranceSide??1)*n.rx,n.x-n.rx<rt.min+3||n.x+n.rx>=317)return!1;let t=n.id.startsWith("nanjing-")?0:1;if(F.some(e=>Math.abs(e.x-n.x)<=e.rx+n.rx+t&&Math.abs(e.z-n.z)<=e.rz+n.rz+t)||F.some(e=>{let i=Ea(e);return Math.abs(i.x-n.x)<=n.rx+1&&Math.abs(i.z-n.z)<=n.rz+1})||Object.values(w).some(e=>Math.abs(e.x-n.x)<n.rx+13&&Math.abs(e.z-n.z)<n.rz+14)||n.bank==="east"&&Math.hypot(n.x-U.x,n.z-U.z)<Math.max(n.rx,n.rz)+15)return!1;for(let e=n.x-n.rx-1;e<=n.x+n.rx+1;e++)for(let i=n.z-n.rz-1;i<=n.z+n.rz+1;i++)if((n.bank==="west"?e>=I(i)-101||i>=202&&e<102-N:e<=I(i)+11||Lu(e,i))||Du(e,i)||n.bank==="west"&&fe.some(r=>Math.abs(i-r.z)<=r.width))return!1;return Jt.push(n),F.push(n),!0}for(let n of[at,F])for(let t=n.length-1;t>=0;t--)["jinmao-podium","swfc-podium"].includes(n[t].id)&&(he.add(n[t].id),n.splice(t,1));for(let n of[{id:"jinmao-podium",name:"\u91D1\u8302\u5546\u4E1A\u88D9\u623F",x:166,z:79,rx:3,rz:4,h:6,kind:"mall",form:"terrace"},{id:"swfc-podium",name:"\u73AF\u7403\u91D1\u878D\u4E2D\u5FC3\u88D9\u623F",x:238,z:99,rx:4,rz:4,h:8,kind:"mall",form:"terrace"},{id:"shangrila-river",name:"\u9999\u683C\u91CC\u62C9 \xB7 \u6D66\u6C5F\u697C",x:203,z:126,rx:5,rz:5,h:38,kind:"hotel",form:"terrace"},{id:"pudong-infill-southeast-1",name:"\u6EE8\u6C5F\u5546\u4E1A\u697C",x:214,z:146,rx:4,rz:3,h:18,kind:"glass",form:"setback"},{id:"pudong-infill-southeast-2",name:"\u6C64\u81E3\u4E00\u54C1 \xB7 A\u680B\u6C5F\u666F\u516C\u5BD3",x:224,z:160,rx:4,rz:6,h:60,kind:"hotel",form:"landmark"}]){for(let t of[at,$t,F])for(let e=t.length-1;e>=0;e--){let i=t[e];i.bank==="east"&&/back|infill|front|density/.test(i.id)&&Math.abs(i.x-n.x)<=i.rx+n.rx+2&&Math.abs(i.z-n.z)<=i.rz+n.rz+2&&(he.add(i.id),t.splice(e,1))}ue({...n,bank:"east",entranceSide:-1})}for(let n of[{id:"ifc-retail-extension",name:"\u56FD\u91D1\u4E2D\u5FC3\u5546\u4E1A\u88D9\u623F",x:168,z:24,rx:9,rz:2,h:8,form:"terrace",kind:"mall"},{id:"pudong-infill-retail-east",name:"\u9646\u5BB6\u5634\u5546\u4E1A\u697C",x:185,z:23,rx:5,rz:3,h:22,form:"slab",kind:"glass"}])ue({...n,bank:"east",entranceSide:-1});for(let n of[{id:"nanjing-infill-corner-north",name:"\u5357\u4EAC\u4E1C\u8DEF\u6CBF\u8857\u5546\u53A6",x:-21,z:55,rx:4,rz:5,h:13,entranceSide:1},{id:"nanjing-infill-corner-south",name:"\u7F8E\u4F26\u5927\u697C\u5546\u4E1A\u7EC4\u56E2",x:-12,z:77,rx:4,rz:5,h:13,entranceSide:-1}])ue({...n,kind:"baroque",form:"terrace",district:"historic-block",bank:"west",entranceAxis:"z",shop:!0});for(let n of[-1,1])for(let t=Vr+10;t<=4;t+=13){let e=66+n*11,i={id:`nanjing-infill-${n}-${t}`,name:"\u5357\u4EAC\u4E1C\u8DEF\u6CBF\u8857\u5546\u53A6",x:t,z:e,rx:5,rz:5,h:11+(Math.abs(t)+e)%9,kind:"baroque",form:Math.abs(t)%3?"terrace":"deco",district:"historic-block",bank:"west",entranceAxis:"z",entranceSide:-n,shop:!0};ue(i)}for(let[n,t]of[-108,-92,-75,-58,-42,-27].entries())ue({id:"hankou-infill-"+t,name:"\u6C49\u53E3\u8DEF\u6CBF\u8857\u5546\u4F4F\u697C",x:t,z:109,rx:5,rz:3,h:10+n%3*2,kind:n%2?"brick":"baroque",form:n%3?"terrace":"deco",district:"historic-block",bank:"west",entranceAxis:"z",entranceSide:1});for(let n=-137;n<=233;n+=9)for(let t=-207;t<=127;t+=9){let e=8+(Math.abs(t)*7+Math.abs(n)*3)%12;ue({id:`bund-infill-tight-${t}-${n}`,name:"\u5916\u6EE9\u5386\u53F2\u8857\u574A",x:t,z:n,rx:3,rz:3,h:e,kind:(t+n)%3?"baroque":"brick",form:(t+n)%4?"terrace":"warehouse",district:"historic-block",bank:"west",entranceSide:1,shop:!0})}for(let n=-5;n<=179;n+=9)for(let t=146;t<=302;t+=9)ue({id:`pudong-infill-tight-${t}-${n}`,name:"\u9646\u5BB6\u5634\u5546\u4F4F\u8857\u574A",x:t,z:n,rx:3,rz:3,h:15+(t*3+Math.abs(n))%23,kind:(t+n)%4?"glass":"hotel",form:(t+n)%3?"setback":"slab",bank:"east",entranceSide:-1});for(let[n,t]of[[-255,-100],[-234,-90],[-252,-78],[-255,26],[-235,30],[-253,56],[-242,76],[-228,80],[-252,117],[-235,123]])ue({id:`west-infill-${n}-${t}`,name:"\u6D66\u897F\u6CBF\u8857\u8857\u574A",x:n,z:t,rx:5,rz:4,h:9+(n+t+400)%8,kind:"brick",form:"terrace",bank:"west",entranceSide:1});var yi=Jt.filter(n=>n.id.startsWith("nanjing-")).sort((n,t)=>n.x-t.x);yi.length&&(yi[0].name="\u6C38\u5B89\u767E\u8D27 \xB7 \u5357\u4EAC\u4E1C\u8DEF",yi[2].name="\u5148\u65BD\u516C\u53F8\u5386\u53F2\u5546\u53A6",yi.at(-1).name="\u7F8E\u4F26\u5927\u697C \xB7 \u5916\u6EE9\u4E2D\u592E");var Br=ie.find(n=>n.id==="nanpu");for(let n of[Ie,Cn,at,$t,Jt,F])for(let t=n.length-1;t>=0;t--){let e=n[t];Br.samples.some(i=>Math.abs(i.x-e.x)<=e.rx+Br.width+2&&Math.abs(i.z-e.z)<=e.rz+Br.width+2)&&(he.add(e.id),n.splice(t,1))}var ha=new Set;for(let n of fe)n.kind==="road"&&(n.width=4);for(let n of Bt){if(n.width=Math.max(4,n.width),ha.has(n.samples)||n.samples.length<3)continue;ha.add(n.samples);let t=n.samples.map(s=>[s.x,s.z,s.y]);if(n.id==="north-bund"){let s=t.findIndex(a=>a[1]<=-52);t=[[J(14),14,26],[pt.x,5,26],[pt.x,-45,26],t[s],...t.slice(s+1)]}t=t.map(([s,a,o])=>Math.abs(s-(J(a)-2))<.8&&a>=14?[s+2+(a>112&&a<136?4*Math.sin(Math.PI*(a-112)/24):0),a,o]:[s,a,o]);let e=t.filter((s,a)=>a===0||a===t.length-1||Math.abs((s[0]-t[a-1][0])*(t[a+1][1]-s[1])-(s[1]-t[a-1][1])*(t[a+1][0]-s[0]))>.001),i=Math.hypot(t[0][0]-t.at(-1)[0],t[0][1]-t.at(-1)[1])<.1,r=Y(i?en(e,7):t);n.samples.splice(0,n.samples.length,...r),n.samples.lengthMeters=r.lengthMeters}var _i=Rn.find(n=>n.id==="bridge").samples,ba=Y(en(_i.map(n=>({...n,x:Math.abs(n.x-(J(n.z)-2))<.8&&n.z>=14?n.x+2+(n.z>112&&n.z<136?4*Math.sin(Math.PI*(n.z-112)/24):0):n.x})).filter((n,t,e)=>t===0||t===e.length-1||Math.abs((n.x-e[t-1].x)*(e[t+1].z-n.z)-(n.z-e[t-1].z)*(e[t+1].x-n.x))>.001).map(n=>[n.x,n.z,n.y]),7));_i.splice(0,_i.length,...ba);_i.lengthMeters=ba.lengthMeters;var Uu=[[313,226],[359,226],[359,275],[363,275],[363,306],[373,306],[373,311],[363,311],[363,275],[359,275],[359,271],[313,271],[313,226]],Nu=[[-249,209],[-151,209],[-151,253],[-249,253],[-249,209]],Ou=[...ct.road.slice().reverse(),[-234,179]],Bu=[[-211,178],[-211,145],[-121,145],[-121,126],[-19,126]];Rn.push({id:"expo-local",samples:Y(en(Uu,2.8)),cars:4,lane:1,oneWay:!0},{id:"puxi-local",samples:Y(en(Nu,2.8)),cars:4,lane:1.05},{id:"wukang-local",samples:Y(Ur(Ou)),cars:3,lane:0,oneWay:!0},{id:"historic-local",samples:Y(Ur(Bu,1.1)),cars:3,lane:0,oneWay:!0});var va=Bt.slice();Bt.push(...vi,...Si,{id:"wukang-road",name:"\u6B66\u5EB7\u8DEF",width:Wi,samples:Y(ct.road),regionalVoxels:!0});var ku=ie.filter(n=>n.id==="sand"||n.id==="home");for(let n of[at,$t,Jt,F])for(let t=n.length-1;t>=0;t--){let e=n[t];/^bund-(?:back|infill)/.test(e.id)&&ku.some(i=>i.samples.some(r=>Math.abs(r.x-e.x)<=e.rx+i.width+1&&Math.abs(r.z-e.z)<=e.rz+i.width+1))&&(he.add(e.id),n.splice(t,1))}for(let n of[Ie,Cn,at,$t,Jt,F])for(let t=n.length-1;t>=0;t--){let e=n[t],i=wt(e.x-e.rx,e.z-e.rz)||wt(e.x+e.rx,e.z+e.rz)||wt(e.x,e.z),r=e.bank==="west"&&la(vi,e)||va.some(s=>s.samples.some((a,o)=>o%3===0&&Math.abs(a.x-e.x)<=e.rx+s.width+.8&&Math.abs(a.z-e.z)<=e.rz+s.width+.8));(i||r&&/back|infill|front|density/.test(e.id)&&e.id!=="pudong-infill-southeast-2")&&(he.add(e.id),n.splice(t,1))}for(let[n,t]of Jt.filter(e=>e.id.startsWith("nanjing-")).entries())t.streetIndex=n;for(let n of[at,$t,Jt,F])for(let t=n.length-1;t>=0;t--){let e=n[t];if(!/back|infill|density/.test(e.id))continue;let i=!1;for(let r=e.x-e.rx-1;r<=e.x+e.rx+1&&!i;r++)for(let s=e.z-e.rz-1;s<=e.z+e.rz+1;s++)if(mi(r,s)||ia(r,s)||Gn(r,s)){i=!0;break}i&&(he.add(e.id),n.splice(t,1))}var Sa=[...Cn,...at,...$t,...Jt],Pe=[...Ie,...Sa],Fu=Pe.find(n=>n.id==="bund-infill-tight--207--92");Object.assign(Fu,{x:-222,z:-111,front:-219});function Ea(n,t=2.5){let e=n.entranceSide??1;return n.entranceAxis==="z"?{x:n.x+.5,z:n.z+e*(n.rz+t)}:{x:n.x+e*(n.rx+t),z:n.z+.5}}function Ta(n,t,e){return t>=25&&Pe.some(i=>Math.abs(n-i.x)<=i.rx+1&&Math.abs(e-i.z)<=i.rz+1)}function Hu(n,t){let{x:e,z:i,h:r,rx:s,rz:a}=t,o=t.entranceSide??1,c=$n(t);if(n.fill(e-s,18,i-a,e+s,25,i+a,3),n.fill(e-s,26,i-a,e+s,26+r,i+a,0),c.form!=="landmark")ao(n,t,c);else{let f=["glass","gold","hotel"].includes(t.kind);for(let l=26;l<26+r;l++)for(let h=e-s;h<=e+s;h++)for(let u=i-a;u<=i+a;u++){if(h!==e-s&&h!==e+s&&u!==i-a&&u!==i+a)continue;let d=l%4>=1&&l%4<=2&&(h===e+s||h===e-s?Math.abs(u-i)%3===1:Math.abs(h-e)%3===1);n.set(h,l,u,f?l%8===0||Math.abs(h-e)===s&&Math.abs(u-i)===a?9:t.kind==="gold"?6:11:d?11:l%4===0?9:t.kind==="brick"?8:c.wall)}n.fill(e-s-1,26+r,i-a-1,e+s+1,26+r,i+a+1,9)}for(let f=e-s+1;f<e+s;f++)for(let l=i-a+1;l<i+a;l++)n.set(f,25,l,(f+l)%2?9:6);if(t.entranceAxis==="z"){let f=i+o*a,l=f+o*4;n.fill(e-1,26,f,e+1,29,f,0),n.fill(e-1,25,Math.min(f,l),e+1,25,Math.max(f,l),9),n.fill(e-1,26,Math.min(f+o,l),e+1,29,Math.max(f+o,l),0)}else{let f=e+o*s,l=f+o*4;n.fill(f,26,i-1,f,29,i+1,0),n.fill(Math.min(f,l),25,i-1,Math.max(f,l),25,i+1,9),n.fill(Math.min(f+o,l),26,i-1,Math.max(f+o,l),29,i+1,0)}if(t.id==="pudong-infill-southeast-2")for(let f=29;f<26+r;f+=4)Math.abs(f-77)>1&&n.fill(e-s+1,f,i-a+1,e+s-1,f,i+a-1,9);for(let f of[-a+2,a-2])n.fill(e-s+2,26,i+f,e+s-2,26,i+f,7),n.set(e-o*(s-2),27,i+f,12);if(t.id.startsWith("nanjing-")&&t.entranceAxis==="z")for(let f of[-a+2,a-2])n.fill(e-1,26,i+f,e+1,27,i+f,0);if(c.form==="landmark"){if(t.kind==="copper"){n.fill(e-3,27+r,i-3,e+3,31+r,i+3,9);for(let f=0;f<5;f++)n.fill(e-4+f,32+r+f,i-4+f,e+4-f,32+r+f,i+4-f,5)}if(t.kind==="steps"||t.kind==="glass")for(let f=0;f<3;f++)n.fill(e-s+1+f,27+r+f,i-a+1,e+s-1-f,27+r+f,i+a-1,9);if(t.kind==="clock"&&(n.fill(e-3,27+r,i-3,e+3,39+r,i+3,9),n.fill(e-2,40+r,i-2,e+2,41+r,i+2,9),n.set(e,42+r,i,12)),t.kind==="dome")for(let f=0;f<=5;f++)n.disc(e,27+r+f,i,Math.sqrt(Math.max(0,25-f*f)),9);if(t.kind==="baroque"){for(let f of[-s+1,s-1])n.fill(e+f,27+r,i-2,e+f,29+r,i+2,9);n.fill(e-2,27+r,i-2,e+2,29+r,i+2,9)}if(t.kind==="brick")for(let f=0;f<4;f++)n.fill(e-s,27+r+f,i-a+f,e+s,27+r+f,i+a-f,8)}}function wa(n){for(let e=rt.min;e<rt.max;e++)for(let i=rt.minZ;i<=234;i++){if(n.get(e,25,i)!==1||e<102-N&&i>=202)continue;let r=e-I(i);e>=178&&e<=214&&i>=40&&i<=58||r>10&&r<18||(r<-45||r>18)&&n.set(e,25,i,(Math.floor(e/6)+Math.floor(i/6))%5===0?1:9)}for(let e of va)for(let i of e.samples){let r=Math.round(i.x),s=Math.round(i.z);for(let a=-e.width-2;a<=e.width+2;a++)for(let o=-e.width-2;o<=e.width+2;o++){let c=r+a,f=s+o;ji(c,f)||Object.values(w).some(l=>Math.abs(c+.5-l.x)<=12&&Math.abs(f+.5-l.z)<=13)||(n.fill(c,23,f,c,24,f,3),n.set(c,25,f,Math.abs(a)<=e.width&&Math.abs(o)<=e.width?3:9),n.fill(c,26,f,c,32,f,0))}}let t=fe.find(e=>e.id==="nanjing");for(let e=Vr;e<=J(t.z)-4;e++)for(let i=t.z-t.width;i<=t.z+t.width;i++)n.fill(e,24,i,e,24,i,3),n.set(e,25,i,Math.abs(i-t.z)<1?6:9),n.fill(e,26,i,e,34,i,0);for(let e of Pe)Hu(n,e);Dr(n,vi),Dr(n,Si),n.fill(Z.x-7,82,Z.z-6,Z.x+7,82,Z.z+6,9),n.fill(Z.x-7,83,Z.z-6,Z.x+7,89,Z.z+6,0)}var Gu=Yo(Bt);var Wr=[{id:"stele-66",west:-36,east:-21,z:66,halfZ:3.8,roadWest:-31,roadEast:-25},{id:"bund-66",west:8.7,east:28.1,z:66,halfZ:3.8,roadWest:13,roadEast:23}];var Vu=fe.flatMap(n=>["bund","stele"].map(t=>{let e=t+"-"+n.z,i=Wr.find(f=>f.id===e),r=(t==="bund"?J(n.z):Zt(n.z))+.5,s=Math.min(i?.roadWest??r-4,r-4),a=Math.max(i?.roadEast??r+4,r+4),o=Math.floor((a-s)/1.1),c=(a-s)/o;return{id:e,west:s,east:a,z:i?.z??n.z+.5,depth:5.2,stripes:Array.from({length:o},(f,l)=>s+(l+.5)*c)}}));var Wu=new ot(1,1,1),Xr=Wu.attributes.uv;for(let n=0;n<6;n++)for(let t=n*4;t<n*4+4;t++){let e=Xr.getX(t),i=Xr.getY(t);Xr.setXY(t,(n%3+e)/3,(1-Math.floor(n/3)+i)/2)}var Ai=Wo(0),Yr=new xt;Yr.position.set(Ai.x,Ai.y,Ai.z);Yr.rotation.y=Ai.yaw;var Aa=Pr(Yr,{x:1.7,z:4.8}),Yu={x:42,y:26.04,z:Aa.z,endX:61,entry:Aa,deck:23.36},i0=new ot(1,1,1);var Zu=[{name:"\u938F\u91D1\u9B54\u90FD",washA:new M("#2668d8"),washB:new M("#e8a444"),crownA:new M("#6cb8ff"),crownB:new M("#ffda82"),washOpacity:.34,mediaOpacity:.56,interiorTint0:new M("#fff9ee"),interiorTint1:new M("#f4f9ff"),pearl:new M("#ff489e"),pearlSpire:new M("#a6ecff"),jinmao:new M("#ffcf6a"),swfc:new M("#4aa8ff"),swfcRim:new M("#7cd6ff"),shanghai:new M("#eef6ff"),aurora:new M("#dcefff")},{name:"\u8D5B\u535A\u5E7B\u5F69",washA:new M("#5a38e8"),washB:new M("#18b8f0"),crownA:new M("#9c78ff"),crownB:new M("#4ce6ff"),washOpacity:.42,mediaOpacity:.68,interiorTint0:new M("#ebefff"),interiorTint1:new M("#dff5ff"),pearl:new M("#c852ff"),pearlSpire:new M("#66f2ff"),jinmao:new M("#f0dca8"),swfc:new M("#2cd4ff"),swfcRim:new M("#84f2ff"),shanghai:new M("#b8e6ff"),aurora:new M("#9ec8ff")},{name:"\u8DE8\u5E74\u76DB\u5178",washA:new M("#d82848"),washB:new M("#f0ac38"),crownA:new M("#ff546e"),crownB:new M("#ffd86e"),washOpacity:.4,mediaOpacity:.66,interiorTint0:new M("#ffecd0"),interiorTint1:new M("#ffe4da"),pearl:new M("#ff3464"),pearlSpire:new M("#ffe89c"),jinmao:new M("#ffd258"),swfc:new M("#e69a52"),swfcRim:new M("#ffd688"),shanghai:new M("#ffebb4"),aurora:new M("#ffaa8e")},{name:"\u9AD8\u5B9A\u5185\u900F",washA:new M("#2c5a9e"),washB:new M("#d4b274"),crownA:new M("#8ac0f4"),crownB:new M("#f2d698"),washOpacity:.08,mediaOpacity:.24,interiorTint0:new M("#ffffff"),interiorTint1:new M("#f6faff"),pearl:new M("#e6589c"),pearlSpire:new M("#bfeaff"),jinmao:new M("#f5d58c"),swfc:new M("#5a98d8"),swfcRim:new M("#90c8f6"),shanghai:new M("#f2f7fc"),aurora:new M("#e2f0ff")}],qu=14,$u=4,m0=qu+$u;var g0={phaseIndex:0,name:Zu[0].name,washA:new M,washB:new M,crownA:new M,crownB:new M,washOpacity:.34,mediaOpacity:.56,interiorTint0:new M("#ffffff"),interiorTint1:new M("#ffffff"),pearl:new M,pearlSpire:new M,jinmao:new M,swfc:new M,swfcRim:new M,shanghai:new M,aurora:new M};var R0=[[J(14),14],[Zt(14),14],[J(206),206],[J(238),238],[Zt(238),238],[(J(206)+J(238))/2,222],[(J(206)+Zt(238))/2,222],[213,31],[226,12,12,8],[210,12],[282,206],[260,65],[291,22],[210,-8],[167,12],[J(-140),-140],[Zt(-140),-140]];var Z0=new Float64Array(13),q0=new Float64Array(13),$0=new Float64Array(13),J0=new Float64Array(13),j0=new Uint8Array(13);var Ca=[];for(let n=4;n<=18;n++)for(let t=4;t<=18;t++)Ca.push({x:n,z:t,d:(n-7)**2+(t-7)**2});Ca.sort((n,t)=>n.d-t.d||n.x-t.x||n.z-t.z);var td=.9,i1=td**2;var za=Ta,ed=Ki+2;function Ia(n){for(let t=ed;t<=242;t++){let e=bi(t),i=Math.round(J(t));for(let r=i-5;r<=e+2;r++)n.fill(r,18,t,r,24,t,3),n.set(r,25,t,r>=e-10?9:r>=i-3&&r<=i+3?3:1),n.fill(r,26,t,r,38,t,0)}wa(n),n.fill(258,25,214,262,25,218,7),n.fill(258,26,214,262,30,230,0),n.fill(258,24,219,262,24,220,7),n.fill(258,23,221,262,23,222,7),n.fill(258,22,223,262,22,230,7);for(let t=178;t<=214;t++)for(let e=40;e<=58;e++)(Math.abs(t-195)<2||Math.abs(e-49)<2)&&n.set(t,25,e,6);n.fill(200,21,43,208,24,47,0),n.fill(200,20,43,208,20,47,6);for(let[t,e]of[[120,308],[137,304],[140,314],[117,315],[132,315],[124,313]]){n.fill(t,26,e,t,30,e,4);for(let i=-2;i<=2;i++)for(let r=-2;r<=2;r++)Math.abs(i)+Math.abs(r)<4&&n.fill(t+i,30,e+r,t+i,32,e+r,5)}}var O2=new ot(1,1,1),B2=new En(1,8,6),k2=new Ke(1,1,1,12);var Le=Ie.find(n=>n.id==="peace"),Y2={y:42,lift:{x:Le.x+3.5,y:26,z:Le.z+.5},arrival:{x:Le.x+3.5,y:42,z:Le.z+.5},counter:{x:Le.x-3.5,y:42,z:Le.z+.5}};function Pa(n){let t=Le,{x:e,z:i}=t;n.fill(e-t.rx+1,41,i-t.rz+1,e+t.rx-1,41,i+t.rz-1,9),n.fill(e-t.rx+1,42,i-t.rz+1,e+t.rx-1,44,i+t.rz-1,0),n.fill(e-t.rx+1,45,i-t.rz+1,e+t.rx-1,45,i+t.rz-1,9),n.fill(e+t.rx,43,i-t.rz+2,e+t.rx,44,i+t.rz-2,0);for(let r of[-3,3])for(let s of[-2,1])n.set(e+s,42,i+r,4);n.fill(e-t.rx+1,42,i-1,e-t.rx+2,42,i+1,8);for(let r of[-5,5])for(let s of[-4,4])n.fill(e+r,42,i+s,e+r,44,i+s,8);n.fill(e-t.rx+3,42,i-1,e+t.rx-1,44,i+1,0),n.fill(e+2,26,i-1,e+4,30,i+1,0),n.set(e+3,25,i,12),n.set(e+3,41,i,12)}var Ne={x:-94,z:-40},$2=-Math.PI/2,De=n=>({x:Ne.x-n.z,y:n.y,z:Ne.z+n.x}),rn=n=>({x:n.z-Ne.z,y:n.y,z:Ne.x-n.x}),de=[{id:"nanjing10",name:"\u5357\u4EAC\u4E1C\u8DEF",english:"East Nanjing Road",platformLabel:"B3",x:164,z:0,color:"#c6b3d0",sharedConcourse:!0,exits:[]},{id:"yuyuan",name:"\u8C6B\u56ED",english:"Yuyuan Garden",platformLabel:"B2",x:256,z:0,color:"#ae5142",exits:[{number:1,x:252,z:-8,dir:1,width:1.4,label:"\u8C6B\u56ED\u897F\u5317\u95E8 \xB7 \u6CB3\u5357\u5357\u8DEF"},{number:4,x:302,z:-8,dir:-1,width:1.4,label:"\u8C6B\u56ED\u897F\u95E8 \xB7 \u798F\u4F51\u8DEF"}]}],qr=de.flatMap(n=>[...n.exits.map(t=>({station:n.id,exit:t.number,...t,from:26,to:16,length:18,kind:"entrance"})),{station:n.id,x:n.x-12,z:3,dir:1,from:16,to:6,length:18,width:1.5,kind:"platform"}]),J2=de.map(n=>({...n,...De({...n,y:16}),line:10,exits:n.exits.map(t=>({...t,...De({...t,y:26}),axis:"z"}))})),Ue=[[-100,79],[-100,85],[-114,85],[-114,124],[-107,124]];function La(n,t,e,i){let r=i[0]-e[0],s=i[1]-e[1],a=Math.max(0,Math.min(1,((n-e[0])*r+(t-e[1])*s)/(r*r+s*s||1)));return Math.hypot(n-e[0]-a*r,t-e[1]-a*s)}var Da=n=>n.y>=15&&n.y<22.5&&Ue.some((t,e)=>e&&La(n.x,n.z,Ue[e-1],t)<4.2),Ua=(n,t)=>qr.find(e=>{let i=(n-e.x)*e.dir;return i>=-2&&i<=e.length+2&&Math.abs(t-e.z)<e.width});var nd=n=>de.find(t=>Math.abs(n.x-t.x)<37&&Math.abs(n.z)<17&&n.y>=2.7&&n.y<23),id=n=>!!nd(n)||!!Ua(n.x,n.z)&&n.y<25.8||n.y>=2.7&&n.y<11&&n.x>127&&n.x<293&&Math.abs(n.z)<13,Na=n=>id(rn(n));function Oa(n,t,e){let i=rn({x:n,y:t,z:e});return i.x>=127&&i.x<=293&&Math.abs(i.z)<=12&&t>=2&&t<=10||de.some(r=>Math.abs(i.x-r.x)<=36&&Math.abs(i.z)<=16&&t>=15&&t<=22)||qr.some(r=>{let s=(i.x-r.x)*r.dir,a=r.from+(r.to-r.from)*Math.max(0,Math.min(1,s/r.length));return s>=-3&&s<=r.length+3&&Math.abs(i.z-r.z)<=r.width+1&&t>=Math.floor(a)-1&&t<=Math.ceil(a)+3})?!0:t>=15&&t<=22&&Ue.some((r,s)=>s&&La(n,e,Ue[s-1],r)<=3.1)}function Ba(n,t,e=[]){let i={set(s,a,o,c){let f=De({x:s,y:a,z:o});return n.set(f.x,a,f.z,c)},get(s,a,o){let c=De({x:s,y:a,z:o});return n.get(c.x,a,c.z)},fill(s,a,o,c,f,l,h){let u=De({x:s,y:a,z:o}),d=De({x:c,y:f,z:l});n.fill(Math.min(u.x,d.x),a,Math.min(u.z,d.z),Math.max(u.x,d.x),f,Math.max(u.z,d.z),h)}};t(i,{stations:de,ramps:qr,lineZ:()=>0,minX:127,maxX:293,mirrorZ:!0});let r=new Map;for(let s=1;s<Ue.length;s++){let a=Ue[s-1],o=Ue[s],c=Math.ceil(Math.hypot(o[0]-a[0],o[1]-a[1])*2);for(let f=0;f<=c;f++){let l=Math.round(a[0]+(o[0]-a[0])*f/c),h=Math.round(a[1]+(o[1]-a[1])*f/c);r.set(l+","+h,{x:l,z:h})}}for(let{x:s,z:a}of r.values())n.fill(s-3,15,a-3,s+3,22,a+3,9);for(let{x:s,z:a}of r.values())n.fill(s-2,16,a-2,s+2,21,a+2,0),n.fill(s-2,15,a-2,s+2,15,a+2,9);for(let s of e)n.fill(s.x-35,16,s.z-15,s.x+35,21,s.z+15,0);for(let s of de)i.fill(s.x-35,16,s.z-15,s.x+35,21,s.z+15,0)}var Mt={id:"jingan",name:"\u9759\u5B89\u5BFA",english:"Jing'an Temple",x:-300,z:32,hallY:16,platformY:6,color:"#bdad79",exits:[{number:6,x:-300,z:23,dir:-1,width:1.3,label:"\u5357\u4EAC\u897F\u8DEF \xB7 \u9759\u5B89\u5BFA\u5C71\u95E8"}]},yt=24,pe=Math.PI*3/4,jt=Math.SQRT1_2,zi=296,Ri=zi+yt*pe,ka=Ne.z+zi,Qr=-94+yt*(Math.cos(pe)-1),Jr=ka+yt*Math.sin(pe),Fa=Ri+(166+Qr)/jt,Ii=62,Ci=Fa+Ii,jr=Ci+yt*Math.PI/4,Ha=-166-Ii*jt-yt*jt,Kr=jr+263+Ha,Kt=[{id:"xintiandi",name:"\u4E00\u5927\u4F1A\u5740\xB7\u65B0\u5929\u5730",english:"Xintiandi",x:Fa,z:0,platformLabel:"B2",color:"#a86352",exits:[{number:6,x:800,z:-9,dir:1,width:1.4,label:"\u5174\u4E1A\u8DEF \xB7 \u4E2D\u5171\u4E00\u5927\u4F1A\u5740",separate:!0}]},{id:"library",name:"\u4E0A\u6D77\u56FE\u4E66\u9986",english:"Shanghai Library",x:Kr,z:0,platformLabel:"B2",color:"#6e9091",exits:[{number:1,x:Kr+9,z:Jr-(166+Qr)-Ii*jt+yt*(Math.sin(pe)-1)-201,dir:-1,width:1.4,label:"\u6DEE\u6D77\u4E2D\u8DEF \xB7 \u6B66\u5EB7\u8DEF"}]}];function Ga(n){let t=i=>({x:-94,z:Ne.z+i,dx:0,dz:1});if(n<=zi)return t(n);if(n<=Ri){let i=(n-zi)/yt;return{x:-94+yt*(Math.cos(i)-1),z:ka+yt*Math.sin(i),dx:-Math.sin(i),dz:Math.cos(i)}}if(n<=Ci){let i=(n-Ri)*jt;return{x:Qr-i,z:Jr-i,dx:-jt,dz:-jt}}let e=Jr-(Ci-Ri)*jt;if(n<=jr){let i=pe-(n-Ci)/yt;return{x:-166-Ii*jt-yt*(Math.cos(i)-Math.cos(pe)),z:e-yt*(Math.sin(i)-Math.sin(pe)),dx:-Math.sin(i),dz:Math.cos(i)}}return{x:Ha-(n-jr),z:e+yt*(Math.sin(pe)-1),dx:-1,dz:0}}var ts=Kt.flatMap(n=>[...n.exits.map(t=>({station:n.id,exit:t.number,...t,from:26,to:16,length:18,kind:"entrance"})),{station:n.id,x:n.x-12,z:3,dir:1,from:16,to:6,length:18,width:1.5,kind:"platform"}]),Pi=[...Mt.exits.map(n=>({station:Mt.id,exit:n.number,...n,from:26,to:16,length:18,kind:"entrance"})),{station:Mt.id,x:Mt.x-12,z:Mt.z+3,dir:1,from:16,to:6,length:18,width:1.5,kind:"platform"}],Va=(n,t,e,i,r=0,s=0)=>({x:n,z:t,dx:e,dz:i,localX:r,localZ:s}),Pn=new Map(Kt.map(n=>{let t=Ga(n.x);return[n.id,Va(t.x,t.z,t.dx,t.dz,n.x,0)]})),Oe=ts.find(n=>n.separate),Wa=Va(-158,203,-1,0,Oe.x,Oe.z);function Xa(n,t){let e=n.x-t.localX,i=n.z-t.localZ;return{x:t.x+e*t.dx-i*t.dz,y:n.y,z:t.z+e*t.dz+i*t.dx}}function zn(n,t){let e=n.x-t.x,i=n.z-t.z;return{x:t.localX+e*t.dx+i*t.dz,y:n.y,z:t.localZ-e*t.dz+i*t.dx}}var rd=(n,t)=>Xa({...n,y:26},n.separate?Wa:Pn.get(t.id)),es=(n,t)=>n>=-315&&n<=-116&&t>=150&&t<=283;function ns(n){if(!es(n.x,n.z)){let r=rn(n);return r.x<=310?r:{x:-2e3,y:n.y,z:-2e3}}let t=zn(n,Wa),e=(t.x-Oe.x)*Oe.dir;if(e>=-5&&e<=Oe.length+2.5&&Math.abs(t.z-Oe.z)<2.05&&n.y>=26-Math.max(0,e)*10/18-1.1)return t;for(let r of Kt){let s=zn(n,Pn.get(r.id));if(Math.abs(s.x-r.x)<=37.5&&Math.abs(s.z)<=17.5||!r.exits[0].separate&&Math.abs(s.z-r.exits[0].z)<2.8&&Math.abs(s.x-r.exits[0].x)<23)return s}let i=rn(n);return i.x<=310?i:{x:-2e3,y:n.y,z:-2e3}}var sd=n=>Kt.find(t=>Math.abs(n.x-t.x)<37&&Math.abs(n.z)<17&&n.y>=2.7&&n.y<23),is=(n,t)=>ts.find(e=>{let i=(n-e.x)*e.dir;return i>=-2&&i<=e.length+2&&Math.abs(t-e.z)<e.width}),rs=(n,t)=>n?n.from+(n.to-n.from)*Math.max(0,Math.min(1,(t-n.x)*n.dir/n.length)):null;var Ya=Kt[0],Za=Pn.get("xintiandi"),$r=(n,t)=>{let e=Xa({x:Ya.x+n,y:16,z:t},Za);return[e.x,e.z]},In=[[-176,203],[-179,203],[-179,199],$r(32,24),$r(-22,24),$r(-22,13)];function ss(n,t,e,i){let r=i[0]-e[0],s=i[1]-e[1],a=Math.max(0,Math.min(1,((n-e[0])*r+(t-e[1])*s)/(r*r+s*s||1)));return Math.hypot(n-e[0]-a*r,t-e[1]-a*s)}var od=n=>n.y>=15&&n.y<22.5&&In.some((t,e)=>e&&ss(n.x,n.z,In[e-1],t)<3.5);function os(n){if(!es(n.x,n.z)||n.y<2.7||n.y>=25.8)return!1;let t=ns(n);return!!sd(t)||!!is(t.x,t.z)&&n.y<25.8||od(n)}var Q2=[{...Mt.exits[0],id:"metro-jingan",line:2,name:"2\u53F7\u7EBF \xB7 \u9759\u5B89\u5BFA",x:-297,y:26,z:23},...Kt.map(n=>{let t=n.exits[0];return{...rd({...t,x:t.x-3*t.dir},n),id:"metro-10-"+n.id,name:"10\u53F7\u7EBF \xB7 "+n.name,line:10}})],tg=[...de,...Kt];function Ln(n){let t=Math.max(0,Math.min(1,(-130-n)/134));return 66+(Mt.z-66)*t*t*(3-2*t)}function as(n,t){return Pi.find(e=>{let i=(n-e.x)*e.dir;return i>=-2&&i<=e.length+2&&Math.abs(t-e.z)<e.width})}function qa(n){return Math.abs(n.x-Mt.x)<37&&Math.abs(n.z-Mt.z)<17&&n.y>=2.7&&n.y<23?Mt:void 0}function ls(n){return!!qa(n)||!!as(n.x,n.z)&&n.y<25.8||n.y>=2.7&&n.y<11&&n.x>=-335&&n.x<=-130&&Math.abs(n.z-Ln(n.x))<13}var Li=(n,t)=>n+","+t;function ad(n,t,e,i,r,s){let a=new Map;for(let o=n;o<=t;o+=.35){let c=e(o);for(let f of i){let l=c.x-c.dz*f,h=c.z+c.dx*f;for(let u=Math.floor(l-s);u<=l+s;u++)for(let d=Math.floor(h-s);d<=h+s;d++){let p=(u+.5-l)**2+(d+.5-h)**2;if(p<=s**2){let m=Li(u,d),g=a.get(m);g?p<=r**2&&(g.inner=!0):a.set(m,{x:u,z:d,inner:p<=r**2})}}}}return a}var ld,cs=()=>ld??=ad(284,Kr+37,Ga,[-8,8],3.5,4.5);function $a(n){return n.y>=2.7&&n.y<11&&n.z>=153&&n.z<=295&&n.x<=-76&&n.x>=-306&&!!cs().get(Li(Math.floor(n.x),Math.floor(n.z)))?.inner}function Ja(n,t,e){if(t<2||t>30)return!1;if(n>=-336&&n<=-130&&t>=2&&t<=11&&Math.abs(e-Math.round(Ln(n)))<=13||(ls({x:n,y:t,z:e})||os({x:n,y:t,z:e}))&&t>=2&&t<=25||t>=2&&t<=10&&n<=-76&&n>=-306&&e>=153&&e<=295&&cs().has(Li(n,e))||t>=15&&t<=22&&In.some((s,a)=>a&&ss(n+.5,e+.5,In[a-1],s)<=3.5))return!0;if(es(n,e))for(let s of Kt){let a=zn({x:n+.5,y:t,z:e+.5},Pn.get(s.id));if(t<=22&&a.x>=s.x-37&&a.x<s.x+38&&a.z>=-16&&a.z<17)return!0}let i=ns({x:n+.5,y:t,z:e+.5}),r=is(i.x,i.z)??as(n+.5,e+.5);if(r){let s=rs(r,r.station==="jingan"?n+.5:i.x);if(t>=Math.floor(s)-1&&t<=Math.ceil(s)+3)return!0}return t>=15&&(n>=-277&&n<=-249&&e>=199&&e<=203||n>=-181&&n<=-154&&e>=202&&e<=204)}function cd(n,t,e){let i=Pn.get(e.id),r={...i,localX:0},s=new Int8Array(3360*31).fill(-1),a=(f,l,h)=>(l*42+h+21)*80+f+40,o={fill(f,l,h,u,d,p,m){for(let g=f;g<=u;g++)for(let x=h;x<=p;x++)for(let _=l;_<=d;_++)s[a(g,_,x)]=m}},c=ts.filter(f=>f.station===e.id&&!f.separate).map(f=>({...f,x:Math.round(f.x-e.x)}));t(o,{stations:[{...e,x:0}],ramps:c,minX:-37,maxX:37,lineZ:()=>0});for(let f=Math.floor(r.x)-42;f<=r.x+42;f++)for(let l=Math.floor(r.z)-42;l<=r.z+42;l++){let h=zn({x:f+.5,z:l+.5},r),u=Math.floor(h.x),d=Math.floor(h.z);if(!(u<-40||u>=40||d<-21||d>=21))for(let p=2;p<=29;p++){let m=s[a(u,p,d)];m>=0&&n.set(f,p,l,m)}}}function fd(n){let t=In,e=new Map;for(let i=1;i<t.length;i++){let r=t[i-1],s=t[i];for(let a=Math.floor(Math.min(r[0],s[0])-4);a<=Math.max(r[0],s[0])+4;a++)for(let o=Math.floor(Math.min(r[1],s[1])-4);o<=Math.max(r[1],s[1])+4;o++){let c=ss(a+.5,o+.5,r,s);if(c<3.5){let f=Li(a,o);e.set(f,{x:a,z:o,inner:e.get(f)?.inner||c<2.55})}}}for(let{x:i,z:r,inner:s}of e.values()){let a=zn({x:i+.5,z:r+.5},Za);!s&&Math.abs(a.x-Ya.x)<35&&a.z>=-15&&a.z<16||(n.set(i,15,r,9),n.set(i,22,r,9),n.fill(i,16,r,i,21,r,s?0:9))}}function ja(n,t){t(n,{stations:[Mt],ramps:Pi,lineZ:Ln,minX:-335,maxX:-130});for(let{x:e,z:i,inner:r}of cs().values())e>-110&&i<246||(n.set(e,2,i,3),n.set(e,5,i,3),n.set(e,10,i,3),n.fill(e,3,i,e,4,i,r?0:3),n.fill(e,6,i,e,9,i,r?0:3));for(let e of Kt)cd(n,t,e);fd(n),t(n,{stations:[],ramps:[{...Oe,x:-158,z:203,dir:-1}],minX:1,maxX:0})}var Qt=[{id:"nanjing",name:"\u5357\u4EAC\u4E1C\u8DEF",english:"East Nanjing Road",x:-94,z:66,hallY:16,platformY:6,color:"#8bc9b9",exits:[{number:1,x:-135,z:61.95,dir:1,width:1,label:"\u5357\u4EAC\u4E1C\u8DEF\u5317\u4FA7 \xB7 \u6CB3\u5357\u4E2D\u8DEF"},{number:4,x:-107,z:70.95,dir:-1,width:1,label:"\u5357\u4EAC\u4E1C\u8DEF\u5357\u4FA7 \xB7 \u5F80\u5916\u6EE9"}]},{id:"lujiazui",name:"\u9646\u5BB6\u5634",english:"Lujiazui",x:174,z:31,hallY:16,platformY:6,color:"#c9b1c7",exits:[{number:1,x:153,z:24,dir:1,label:"\u4E16\u7EAA\u5927\u9053 \xB7 \u4E1C\u65B9\u660E\u73E0\u65B9\u5411"},{number:3,x:205,z:24,dir:-1,label:"\u4E16\u7EAA\u5927\u9053 \xB7 \u94F6\u57CE\u4E2D\u8DEF\u65B9\u5411"}]}],me={id:"centuryPark",name:"\u4E16\u7EAA\u516C\u56ED",english:"Century Park",x:349,z:47,hallY:16,platformY:6,color:"#91b38e",exits:[{number:2,x:315,z:34,dir:1,width:1.4,label:"\u4E16\u7EAA\u516C\u56ED \xB7 \u897F\u5165\u53E3"}],localGuide:["\u4E16\u7EAA\u516C\u56ED\u600E\u4E48\u8D70\uFF1F","\u4ECE2\u53F7\u53E3\u51FA\u7AD9\uFF0C\u5411\u5357\u6CBF\u4EBA\u884C\u9053\u8D70\u5230\u4E16\u7EAA\u516C\u56ED\u897F\u5165\u53E3\uFF0C\u53EF\u53BB\u4E16\u7EAA\u82B1\u949F\u548C\u955C\u5929\u6E56\u3002"]};var Ka=n=>[...n.exits.map(t=>({station:n.id,exit:t.number,x:t.x,z:t.z,dir:t.dir,from:26,to:16,length:18,width:t.width??1.5,kind:"entrance"})),{station:n.id,x:n.x-12,z:n.z+3,dir:1,from:16,to:6,length:18,width:1.5,kind:"platform"}],Di=Qt.flatMap(Ka),Ui=Ka(me),sg=[Mt,...Qt,me],og=[...Pi,...Di,...Ui],Qa=(n,t,e)=>n.find(i=>{let r=(t-i.x)*i.dir;return r>=-2&&r<=i.length+2&&Math.abs(e-i.z)<i.width});function hd(n,t){return Qa(Di,n,t)}function ud(n){return Qt.find(t=>Math.abs(n.x-t.x)<37&&Math.abs(n.z-t.z)<17&&n.y>=2.7&&n.y<23)}function dd(n){return!!ud(n)||!!hd(n.x,n.z)&&n.y<25.8||n.y>=2.7&&n.y<11&&n.x>-133&&n.x<212&&Math.abs(n.z-fs(n.x))<13}function fs(n){let t=Qt[0],e=Qt[1],i=Math.max(0,Math.min(1,(n-(t.x+36))/(e.x-36-(t.x+36))));return t.z+(e.z-t.z)*(i*i*(3-2*i))}var sn=214,hs=me.x+36;function us(n){if(n<-94)return Ln(n);if(n<sn)return fs(n);let t=Qt[1].z,e=Math.min(1,(n-sn)/(me.x-36-sn));return t+(me.z-t)*e*e*(3-2*e)}function pd(n){let t=me;return Math.abs(n.x-t.x)<37&&Math.abs(n.z-t.z)<17&&n.y>=2.7&&n.y<23?t:void 0}function md(n){return dd(n)||ls(n)||!!pd(n)||n.y<25.8&&n.y>=15&&!!Qa(Ui,n.x,n.z)||n.x>=sn-2&&n.x<=hs+1&&n.y>=2.7&&n.y<11&&Math.abs(n.z-us(n.x))<13}function gd(n,t,e){if(n<sn||n>hs||t<2||t>29)return!1;let{x:i,z:r}=me;return t<=10&&Math.abs(e-Math.round(us(n)))<=12||Math.abs(n-i)<=36&&(t>=15&&t<=22&&Math.abs(e-r)<=16||t<=11&&Math.abs(e-r)<=12)?!0:Ui.some(s=>{let a=(n-s.x)*s.dir;if(a<-3||a>s.length+3||e<Math.floor(s.z-(s.width??1.5)+.001)||e>Math.floor(s.z+(s.width??1.5)-.001))return!1;let o=rs(s,n);return t>=Math.floor(o)-1&&t<=Math.ceil(o)+3})}function tl(n,t,e){return Oa(n,t,e)||Ja(n,t,e)||gd(n,t,e)||xd({x:n,y:t,z:e})||Di.some(i=>Math.abs(e-i.z)<2&&(n-i.x)*i.dir>=-2&&(n-i.x)*i.dir<=i.length+1&&t>=i.to-1&&t<=29)}function Dn(n,{stations:t=Qt,ramps:e=Di,lineZ:i=fs,minX:r=-133,maxX:s=213,mirrorZ:a=!1}={}){for(let o=r;o<=s;o++){let c=Math.round(i(o));n.fill(o,2,c-12,o,10,c+12,3),n.fill(o,3,c-11,o,9,c+11,0),n.fill(o,5,c-5,o,5,c+5,9)}for(let o of t)n.fill(o.x-36,15,o.z-16,o.x+36,22,o.z+16,9),n.fill(o.x-35,16,o.z-15,o.x+35,21,o.z+15,0),n.fill(o.x-36,2,o.z-12,o.x+36,11,o.z+12,9),n.fill(o.x-35,3,o.z-11,o.x+35,10,o.z+11,0),n.fill(o.x-35,5,o.z-5,o.x+35,5,o.z+5,9);for(let o of t)for(let c of[o.x-36,o.x+36])for(let f of[-1,1])n.fill(c,3,o.z+f*8-2,c,10,o.z+f*8+2,0);for(let o of e)for(let c=-3;c<=o.length+3;c++){let f=o.x+c*o.dir,l=o.from+(o.to-o.from)*Math.max(0,Math.min(1,c/o.length)),h=c<=0||c>=o.length;if(o.kind==="entrance"&&o.station==="nanjing"){let d=o.z<66,p=d?61:70,m=d?62:71,g=d?59:68,x=d?63:73;if(c<=0)n.fill(f,26,p,f,29,m,0),n.fill(f,25,g,f,25,x,9);else if(c>=o.length)n.fill(f,15,p,f,15,m,9),n.fill(f,16,p,f,21,m,0),n.fill(f,22,g,f,25,x,9);else{n.fill(f,26,p,f,29,m,0);for(let _=g;_<=x;_++)_>=p&&_<=m||n.set(f,25,_,9);if(c<=6)n.fill(f,Math.floor(l)-1,p,f,Math.ceil(l)+3,m,0);else{n.fill(f,25,p,f,25,m,9);let _=Math.min(24,Math.ceil(l)+3);n.fill(f,Math.floor(l)-1,p,f,_,m,0),_<24&&n.fill(f,_+1,p,f,24,m,3)}}}else{let d=o.width??1.5,p=a?Math.ceil(o.z-d+.001):Math.floor(o.z-d+.001),m=a?Math.ceil(o.z+d-.001):Math.floor(o.z+d-.001),g=Math.floor(o.z)-1,x=Math.floor(o.z)+1,_=Math.floor(l)-(h?0:1),E=Math.ceil(l)+3;o.kind==="entrance"&&o.station==="lujiazui"?(n.fill(f,_,g,f,E,x,0),_<=24&&n.fill(f,_,p,f,Math.min(24,E),m,0),h&&n.fill(f,Math.floor(l)-1,g,f,Math.floor(l)-1,x,9)):(n.fill(f,_,p,f,E,m,0),h&&n.fill(f,Math.floor(l)-1,p,f,Math.floor(l)-1,m,9))}}for(let o of t)n.fill(o.x-35,16,o.z-15,o.x+35,21,o.z+15,0)}function el(n){Dn(n,{stations:[me],ramps:Ui,lineZ:us,minX:sn,maxX:hs})}function xd(n){return md(n)||Na(n)||Da(n)||os(n)||$a(n)}var ge=Pe.find(n=>n.id==="peace"),Ni=Pe.find(n=>n.id==="pudong-infill-southeast-2"),nl=[{id:"peace-suite",name:"\u6211\u7684\u5916\u6EE9\u603B\u7EDF\u5957\u623F",x:ge.x,z:ge.z,y:47,rx:6,rz:5,view:1,balcony:!0,balconyDepth:3,lobby:{x:ge.x+3.5,y:26,z:ge.z+.5},target:{x:189.5,y:80,z:106.5}},{id:"tomson-suite",name:"\u6211\u7684\u6C64\u81E3\u4E00\u54C1\u6C5F\u666F\u5957\u623F",x:Ni.x,z:Ni.z,y:77,rx:4,rz:6,view:-1,balcony:!0,balconyDepth:2,lobby:{x:Ni.front-1.5,y:26,z:Ni.z+.5},target:{x:55,y:31,z:137}}];function il(n){for(let t of nl){let{x:e,z:i,y:r,rx:s,rz:a}=t;if(n.fill(e-s,r-1,i-a,e+s,r+4,i+a,9),n.fill(e-s+1,r,i-a+1,e+s-1,r+3,i+a-1,0),n.fill(e+t.view*s,r,i-a+1,e+t.view*s,r+3,i+a-1,0),n.fill(e-1,r,i-a,e+1,r+2,i-a,0),t.balcony){let o=e+t.view*s,c=o+t.view*t.balconyDepth;n.fill(Math.min(o,c),r-1,i-a+1,Math.max(o,c),r-1,i+a-1,9),n.fill(Math.min(o,c),r,i-a+1,Math.max(o,c),r+3,i+a-1,0)}}n.fill(ge.x+2,26,ge.z-3,ge.x+5,29,ge.z+2,0)}function rl(n,t,e){return nl.some(i=>t>=i.y-1&&t<=i.y+4&&Math.abs(n-i.x)<=i.rx+(i.balconyDepth??0)&&Math.abs(e-i.z)<=i.rz)}var Pt={bounds:{minX:316,maxX:383,minZ:45,maxZ:124},arrival:{x:321.5,y:26,z:58.5,name:"\u4E16\u7EAA\u516C\u56ED \xB7 \u897F\u5165\u53E3",viewTarget:{x:331,y:27.8,z:66}},lake:{x:342,z:85},flowerClock:{minX:326,maxX:336,minZ:62,maxZ:71},bridge:{rails:[356,360],fromZ:82,toZ:96},signs:[[324.5,30.1,58.5,"\u4E16\u7EAA\u516C\u56ED \xB7 \u955C\u5929\u6E56 / \u4E16\u7EAA\u82B1\u949F"],[342.5,29,67.5,"\u955C\u5929\u6E56 \xB7 \u6E56\u6EE8\u89C2\u666F\u53F0"],[358.5,29.4,80.5,"\u4E91\u5E06\u6865 \xB7 \u9E1F\u7C7B\u4FDD\u62A4\u533A"],[369.5,29.2,60.5,"\u4E61\u571F\u7530\u56ED\u533A \xB7 \u7530\u57C2\u4E0E\u82B1\u5703"],[355.5,29,112.5,"\u758F\u6797\u8349\u576A \xB7 \u6162\u8DD1\u9053"]]},{bounds:xe}=Pt;var Un=(n,t,e,i,r,s)=>((n-e)/r)**2+((t-i)/s)**2,yd=[[320,59],[335,59],[347,61],[354,66],[358,74],[358,99],[354,105],[347,111],[335,111],[327,105],[322,94],[321,77],[320,69],[320,59]],Md=[[[308,58],[323,58]],[[338,59],[341,67]],[[352,64],[359,57],[371,58],[378,65],[380,76],[380,97],[375,107],[367,111],[347,111]],[[353,115],[352,124],[352,127]],[[333,110],[344,118],[352,118]]],ds={walking:[[321,69],[321,76],[322,92],[323,99],[328,104],[329,107],[324,107],[322,106],[321,102],[320,95],[319,87],[319,75],[321,69]],running:[[327,108],[334,115],[344,119],[357,119],[367,113],[366,109],[352,109],[337,108],[327,108]],cycling:[[358,74],[358,99],[362,104],[371,108],[378,102],[380,96],[380,74],[376,63],[370,59],[363,61],[358,67],[358,74]]};function sl(n,t,e){if(n<xe.minX||n>xe.maxX||t<xe.minZ||t>xe.maxZ)return e;let i=(Math.sin(n*1.2+t*.65)+Math.cos(t*.8-n*.4))*.026,r=Math.min(Un(n,t,342,85,13.8,17.8),Un(n,t,337,92,8.8,10.2)),s=Un(n,t,369,88,8.8,15.5),a=Un(n,t,370,88,3.5,6)<=1+i,o=Un(n,t,356,88,11.5,4.5),c=Math.min(r,o,a?1/0:s)-i;return c<.8?18:c<=1?21:c<1.13?24:e}var _d=(n,t,e,i,r,s)=>{let a=r-e,o=s-i,c=Math.max(0,Math.min(1,((n-e)*a+(t-i)*o)/(a*a+o*o)));return(n-e-c*a)**2+(t-i-c*o)**2};function Nn(n,t,e,i=6){for(let r=1;r<t.length;r++){let[s,a]=t[r-1],[o,c]=t[r];for(let f=Math.floor(Math.min(s,o)-e);f<=Math.max(s,o)+e;f++)for(let l=Math.floor(Math.min(a,c)-e);l<=Math.max(a,c)+e;l++){let h=n.surfaceAt(f,l);h<25||_d(f,l,s,a,o,c)>e**2||n.fill(f,h-1,l,f,25,l,i)}}}function Oi(n,t,e,i,r=2){if(n.get(t,25,e)===1){n.fill(t,26,e,t,25+i,e,4);for(let s=i-1;s<=i+1;s++)n.disc(t,26+s,e,s===i-1?r-.45:r,5);n.set(t,28+i,e,5)}}function bd(n){n.fill(316,25,54,333,25,61,9);for(let s of[54,62])n.fill(318,26,s,319,30,s,9),n.fill(320,26,s,320,29,s,4);n.fill(317,30,54,321,30,62,9),n.fill(318,31,55,320,31,61,3);let{minX:t,maxX:e,minZ:i,maxZ:r}=Pt.flowerClock;n.fill(t-1,25,i-1,e,25,r,9),n.fill(t,26,i,e-1,26,r-1,5),n.fill(332,27,i,e-1,27,r-1,5)}function vd(n){n.fill(339,25,64,343,25,72,7);for(let r of[68,71])for(let s of[339,343])n.fill(s,n.surfaceAt(s,r)-1,r,s,26,r,4);n.fill(339,26,72,343,26,72,4);for(let r of[339,343])n.fill(r,26,69,r,26,72,4);let{rails:t,fromZ:e,toZ:i}=Pt.bridge;for(let r=e-2;r<=i+1;r++){for(let s=357;s<=359;s++)n.fill(s,24,r,s,25,r,9);if(r>=e&&r<i)for(let s of t)n.set(s,26,r,9)}for(let r of[e+1,i-2])for(let s of t)n.fill(s,n.surfaceAt(s,r)-1,r,s,27,r,9);for(let r=69;r<=103;r++)for(let s=327;s<=378;s++)n.surfaceAt(s,r)!==25||n.get(s,25,r)||(s<356?n.set(s,24,r,(s*3+r*5)%7<2?3:6):(n.set(s,24,r,2),(s+r*3)%5<2&&n.set(s,25,r,5)))}function Sd(n){for(let[t,e,i,r]of[[321,49,6,2],[326,49,5,2],[338,52,6,2],[345,52,5,2],[352,52,6,2],[359,49,5,2],[317,73,7,2],[318,81,6,2],[325,84,5,2],[317,89,6,2],[318,101,7,2],[321,113,6,2],[328,117,7,2],[338,120,5,2],[363,120,6,2],[376,115,5,2],[371,86,5,2],[369,90,5,2],[376,69,5,2],[374,51,6,2],[379,49,5,2]])Oi(n,t,e,i,r);for(let t=324;t<=330;t+=3)for(let e of[99,105,113])n.get(t,25,e)===1&&Oi(n,t,e,4,2);for(let[t,e,i]of[[326,96,5],[327,102,5],[332,107,5],[331,111,6],[333,115,5]])Oi(n,t,e,i,2.4);for(let[t,e,i]of[[334,70,5],[349,66,6],[352,102,6],[364,76,5],[374,100,6]])if(Oi(n,t,e,i,2.6),n.get(t,26,e)===4)for(let[r,s]of[[-2,0],[2,0],[0,2]])n.set(t+r,25+i,e+s,5),n.set(t+r,24+i,e+s,5);for(let t=363;t<=372;t+=2)for(let e=47;e<=54;e++)n.set(t,25,e,2),(e+t)%3!==1&&n.set(t,26,e,12);for(let t of[372,377])for(let e of[110,113])n.fill(t,26,e,t,29,e,4);n.fill(371,29,109,378,29,114,9),n.fill(372,30,110,377,30,113,4),n.fill(372,25,110,377,25,113,7);for(let[t,e]of[[333,72],[347,62],[345,114],[363,120]])n.surfaceAt(t,e)===26&&n.fill(t-1,26,e,t+1,26,e,7)}function ol(n){for(let t=xe.minX;t<=xe.maxX;t++)for(let e=xe.minZ;e<=xe.maxZ;e++){let i=n.surfaceAt(t,e);i>=25&&n.set(t,i-1,e,1)}Nn(n,yd,1.45);for(let t of Md)Nn(n,t,1.35);Nn(n,ds.walking,1.2),Nn(n,ds.running,1.4,8),Nn(n,ds.cycling,1.35,3),bd(n),vd(n),Sd(n)}var Ed=[[173,216],[234,249],[259,267],[284,289],[308,293],[338,291],[357,299]];function Td(n,t){for(let e=1;e<n.length;e++){let[i,r]=n[e-1],[s,a]=n[e];if(t<=s)return Math.round(r+(a-r)*(t-i)/(s-i))}return n.at(-1)[1]}function te(n){return n<=234?Math.ceil(pn(n))+2:Td(Ed,n)}function ll(n,t){if(t<174||t>357)return!1;let e=te(t);return n>=e&&n<=e+(t<214?3:10)}var Be={palace:{x:340,z:334,rx:23,rz:19,top:52},arena:{x:326,z:294,rx:21,rz:15,top:43},arrival:{x:377.5,y:26,z:303.5,name:"\u4E2D\u534E\u827A\u672F\u5BAB \xB7 \u4E16\u535A\u56ED",viewTarget:{x:340,y:39,z:334}},concert:{x:326.5,y:26,z:310.5,name:"\u6885\u8D5B\u5FB7\u65AF-\u5954\u9A70\u6587\u5316\u4E2D\u5FC3",viewTarget:{x:326,y:31,z:294}},river:{x:296.5,y:26,z:315.5,name:"\u4E16\u535A\u6EE8\u6C5F \xB7 \u4E09\u9053",viewTarget:{x:286,y:25,z:291}},bicycle:{x:302.5,z:316.5},bounds:{minX:215,maxX:394,minZ:173,maxZ:357},signs:[[215.5,28.6,174.5,"\u6D66\u4E1C\u6EE8\u6C5F \xB7 \u5357\u884C\uFF1A\u5357\u6D66\u5927\u6865 / \u4E16\u535A\u56ED"],[244.5,28.7,218.5,"\u4E16\u535A\u6EE8\u6C5F \xB7 \u6F2B\u6B65\u9053 / \u8DD1\u6B65\u9053 / \u9A91\u884C\u9053"],[298.5,28.6,314.5,"\u4E16\u535A\u56ED \xB7 \u5411\u4E1C\uFF1A\u4E2D\u534E\u827A\u672F\u5BAB"],[304.5,28.4,271.5,"\u6D66\u4E1C\u5357\u6BB5 \xB7 \u5858\u6865 / \u5357\u7801\u5934"],[276.5,29,246.5,"\u5357\u7801\u5934 \xB7 \u6EE8\u6C5F\u827A\u672F\u4ED3"],[326.5,29.5,308.5,"\u6885\u8D5B\u5FB7\u65AF-\u5954\u9A70\u6587\u5316\u4E2D\u5FC3 \xB7 \u5357\u5165\u53E3"],[332.5,30,319.5,"\u4E2D\u534E\u827A\u672F\u5BAB \xB7 2010 \u4E0A\u6D77\u4E16\u535A\u4F1A\u4E2D\u56FD\u9986"],[309.5,29,326.5,"\u4E16\u535A\u8F74 \xB7 \u4E16\u535A\u6E90\u4E0E\u9633\u5149\u8C37"],[319.5,30.3,350.5,"\u4E2D\u534E\u827A\u672F\u5BAB\u7AD9 \xB7 \u5730\u94C1 8 \u53F7\u7EBF \xB7 3\u53F7\u53E3\u5730\u9762\u6807\u8BC6"]]};var ps=-224,cl=Array.from({length:582},(n,t)=>{let e=t+ps;return e<=234?Math.floor(pn(e))+2:te(e)}),al=(n,t,e,i=0)=>Math.abs(n-e.x)<=e.rx+i&&Math.abs(t-e.z)<=e.rz+i;function fl(n,t,e){return t>=25&&e>=235&&e<=357&&(n>=te(e)&&n<=te(e)+10||al(n,e,Be.palace,2)||al(n,e,Be.arena,2))}function wd(n){for(let t=174;t<=357;t++){let e=te(t),i=te(t-1),r=(t<214?3:10)+Math.max(0,i-e);for(let a=0;a<=r;a++){let o=e+a;t<=234&&n.get(o,25,t)===0&&n.fill(o,21,t,o,24,t,3);let c=a===0?3:a<=3?9:a<=5?8:a===6||a===10?1:3;n.set(o,25,t,a===8&&t%7<2?9:c)}let s=te(t+1);t>=179&&(t<195||t>213)&&(t<340||t>344)&&t!==357&&(n.fill(e,26,t,Math.max(e,s-1),26,t,9),t%12===2&&(n.fill(e,27,t,e,28,t,3),n.set(e,29,t,12)))}}function Ad(n){let{x:t,z:e}=Be.palace;n.fill(t-23,25,e-20,t+23,25,e+20,9);for(let i of[-9,9])for(let r of[-7,7])n.fill(t+i-2,26,e+r-2,t+i+2,39,e+r+2,8),n.fill(t+i,27,e+r-2,t+i,36,e+r-2,3),n.fill(t+i,27,e+r+2,t+i,36,e+r+2,3);for(let[i,r,s]of[[37,11,9],[39,13,11],[41,15,13],[43,17,15],[45,19,16],[47,21,18],[49,23,19]]){n.fill(t-r+1,i+1,e-s+1,t+r-1,i+1,e+s-1,3);for(let a of[-9,-5,-1,4,8])n.fill(t+a,i,e-s,t+a+1,i+1,e+s,8);for(let a of[-7,-3,2,6])n.fill(t-r,i,e+a,t+r,i+1,e+a+1,8);for(let a of[-1,1])n.fill(t-r,i+1,e+a*s,t+r,i+1,e+a*s,8),n.fill(t+a*r,i+1,e-s,t+a*r,i+1,e+s,8)}n.fill(t-23,51,e-19,t+23,51,e+19,8),n.fill(t-18,52,e-15,t+18,52,e+15,3);for(let i of[-16,0,16])n.fill(t+i,26,e-22,t+i,34,e-22,9),n.fill(t+i+1,32,e-22,t+i+4,34,e-22,8),n.set(t+i+1,34,e-22,12);n.fill(t-19,25,e-1,t+7,25,e+1,6)}function Rd(n){let{x:t,z:e,rx:i,rz:r}=Be.arena;for(let[s,a,o]of[[26,.78,3],[27,.82,3],[28,.85,3],[29,.9,3],[30,.94,3],[31,.97,3],[32,1,9],[33,1,11],[34,1,11],[35,1,9],[36,.99,9],[37,.96,9],[38,.9,9],[39,.82,9],[40,.7,9],[41,.53,9],[42,.31,9]]){let c=i*a,f=r*a;for(let l=-Math.floor(c);l<=c;l++)for(let h=-Math.floor(f);h<=f;h++){if((l/c)**2+(h/f)**2>1)continue;let d=(l/(c-1.7))**2+(h/(f-1.7))**2;(s>=39||d>1)&&n.set(t+l,s,e+h,o)}}for(let s=-16;s<=16;s++)for(let a=-12;a<=12;a++){let o=Math.hypot(s/16,a/12);if(o>1)continue;n.set(t+s,25,e+a,6);let c=Math.abs(s)<=2&&a>0;if(o<.56||c||a<-6&&Math.abs(s)<=8)continue;let f=Math.min(5,Math.floor((o-.56)*13));f&&n.fill(t+s,26,e+a,t+s,25+f,e+a,Math.abs(a)<=1?9:7)}n.fill(t-2,26,e+7,t+2,29,e+15,0),n.fill(t-2,25,e+8,t+2,25,e+17,9),n.fill(t-7,26,e-8,t+7,27,e-4,3),n.fill(t-6,28,e-8,t+6,32,e-8,11),n.fill(t-5,30,e-7,t+5,31,e-7,12),n.fill(t-2,35,e-2,t+2,37,e+2,3);for(let s of[-1,1])n.fill(t-1,36,e+2*s,t+1,36,e+2*s,12),n.fill(t+2*s,36,e-1,t+2*s,36,e+1,12)}function Cd(n){for(let t=314;t<=351;t++)n.fill(te(t)+10,25,t,308,25,t,9);n.fill(302,25,314,310,25,351,9);for(let t of[319,345])for(let e=0;e<4;e++){let i=1+e,r=26+e*2;for(let s of[-1,1])n.fill(309-i,r,t+s*i,309+i,r+1,t+s*i,11),n.fill(309+s*i,r,t-i,309+s*i,r+1,t+i,11)}for(let t of[316,322])n.fill(t,26,351,t,28,352,9);n.fill(316,29,351,322,29,352,11),n.fill(315,25,348,323,25,355,9);for(let[t,e]of[[305,333],[314,355]]){n.fill(t-2,25,e-2,t+2,25,e+2,9);for(let i of[-2,2])for(let r of[-2,2])n.fill(t+i,26,e+r,t+i,28,e+r,3);n.fill(t-2,29,e-2,t+2,29,e+2,9)}}function zd(n){for(let[t,e,i,r]of[[371,325,6,4],[368,345,7,4]]){n.fill(t,25,e,t+i,25,e+r,9),n.fill(t,29,e,t+i,29,e+r,9),n.fill(t+1,30,e+1,t+i-1,30,e+r-1,3);for(let s of[0,i])n.fill(t+s,26,e,t+s,28,e+r,9);n.fill(t,26,e,t+i,28,e,11)}for(let[t,e]of[[304,327],[304,341],[372,319],[375,338]])n.fill(t,26,e,t,29,e,4),n.fill(t-1,29,e-1,t+1,30,e+1,5),n.set(t,31,e,5)}var Id=[[330,234,6,4,15],[345,234,5,4,18],[377,233,7,4,13],[333,259,7,5,12],[350,260,4,4,16],[378,258,7,5,11],[352,283,5,4,12],[380,282,8,5,8],[327,220,5,3,10],[345,220,5,3,12],[375,217,6,4,10],[322,241,4,3,8],[347,244,4,2,7],[370,243,5,3,11],[324,265,4,3,7],[371,265,4,2,8],[289,233,6,4,11],[299,256,5,5,12],[307,286,5,3,8],[380,319,6,3,10],[387,330,5,4,13],[385,348,6,4,9]],Pd=[[331,-114,6,4,11],[354,-106,7,5,14],[369,-89,5,4,17],[394,-63,4,5,13],[337,-39,6,4,14],[352,-43,5,5,19],[370,-22,5,4,11],[395,-21,3,5,16],[331,12,5,5,15],[350,16,7,5,14],[373,20,6,4,17],[391,23,5,5,12],[340,34,6,3,10],[369,34,5,4,11],[391,56,4,5,15],[392,87,4,5,12],[391,113,4,5,17],[335,143,6,5,16],[354,142,7,4,12],[377,143,6,4,15],[391,153,4,4,11],[329,166,5,4,16],[345,168,6,5,18],[371,171,7,5,13],[389,182,5,5,14],[329,192,5,4,12],[354,198,5,4,14],[373,198,6,5,12]];function Ld(n,t,e,i,r,s,a,o){let c=25+a,f=o===1,l=f?8:9;for(let h=e-r-1;h<=e+r+1;h++)for(let u=i-s-1;u<=i+s+1;u++)if(t(h,u)&&!ua(h,u,2)||!n.get(h,25,u)||n.get(h,26,u)||n.get(h,28,u)||Math.abs(h-e)<=r&&Math.abs(u-i)<=s&&n.get(h,25,u)===3)return;n.fill(e-r,25,i-s,e+r,25,i+s,9),n.fill(e-r,26,i-s,e+r,c,i+s,l),n.fill(e-r+1,c+1,i-s+1,e+r-1,c+1,i+s-1,o===2?9:3);for(let h=28;h<c-1;h+=3)for(let u of[-1,1]){for(let d=1-r;d<r-1;d+=3)n.fill(e+d,h,i+u*s,e+d+1,h+1,i+u*s,11),o===0&&h>29&&d%2===0&&n.fill(e+d,h-1,i+u*(s+1),e+d+1,h-1,i+u*(s+1),9);for(let d=1-s;d<s;d+=3)n.set(e+u*r,h,i+d,11);f&&n.fill(e-r,h-1,i+u*s,e+r,h-1,i+u*s,9)}if(o===2){n.fill(e-r,26,i+s,e+r,28,i+s,11);for(let h of[-r,0,r])n.fill(e+h,26,i+s,e+h,29,i+s,3);n.fill(e-r,29,i+s,e+r,29,i+s+1,9)}if(f)for(let h=1-s;h<s;h++){let u=c+s-Math.abs(h);n.fill(e-r+1,c+1,i+h,e+r-1,u,i+h,8)}}function Dd(n,t){let e=Pt.bounds;n.fill(e.minX-3,25,e.minZ-3,e.maxX+3,25,e.minZ-2,3),n.fill(e.minX-3,25,e.maxZ+2,e.maxX+3,25,e.maxZ+3,3),n.fill(e.minX-3,25,e.minZ-2,e.minX-2,25,e.maxZ+2,3),n.fill(e.maxX+2,25,e.minZ-2,e.maxX+3,25,e.maxZ+2,3);for(let[s,a]of[...Id,...Pd].entries())Ld(n,t,...a,s%3);let i=276,r=239;n.fill(i-5,25,r-6,i+5,25,r+6,9);for(let s of[-4,0,4])n.fill(i-3,26,r+s-1,i+3,34,r+s+1,3),n.fill(i-4,34,r+s-1,i+4,35,r+s+1,9);n.fill(i-4,30,r-6,i-4,32,r+6,11),n.fill(i-5,33,r-6,i-3,33,r+6,9),n.fill(i+3,36,r-5,i+3,39,r-4,8)}function hl(n,t){wd(n),n.fill(298,25,311,325,25,318,9),n.fill(310,25,317,316,25,348,9),n.fill(325,25,305,332,25,318,9),n.fill(310,25,346,320,25,360,9),Ad(n),Rd(n),Cd(n),zd(n),Dd(n,t);for(let e=311;e<=315;e++){let i=te(e)+5;n.set(i,25,e,8)}}var ul=[{left:-261,right:-247,back:5,front:7,doors:[-258,-250],accent:9},{left:-244,right:-229,back:1,front:7,doors:[-241,-232],accent:3},{left:-226,right:-215,back:1,front:7,doors:[-222],accent:9}],dl={bounds:{minX:-276,maxX:-215,minZ:1,maxZ:48},exhibition:{minX:-276,maxX:-246,minZ:20,maxZ:48},spire:{x:-268+.5,y:59.95,z:36+.5},arrival:{x:-268+.5,y:26,z:22.5,name:"\u4E0A\u6D77\u5C55\u89C8\u4E2D\u5FC3",viewTarget:{x:-268+.5,y:39,z:36+.5}},signs:[[-268+.5,33.5,29-2.15,"\u4E0A\u6D77\u5C55\u89C8\u4E2D\u5FC3"],[-237.5,30.65,8.85,"\u6052\u9686\u5E7F\u573A"]]};function Ud(n){n.fill(-276,25,20,-262,25,32,9),n.fill(-270,25,20,-266,25,35,6);for(let o of[-1,1]){let c=-268+o*5;n.fill(c-1,25,22,c+1,25,25,1),n.set(c,26,23,5),n.set(c,26,24,5)}n.fill(-275,26,32,-262,35,41,9),n.fill(-273,26,32,-264,31,39,0),n.fill(-270,25,32,-266,25,39,6),n.fill(-274,32,28,-262,33,32,9),n.fill(-275,34,27,-262,34,41,9),n.fill(-274,35,29,-263,35,40,6);for(let o of[-274,-272,-264,-262])n.fill(o,26,29,o,31,29,9),n.set(o,26,28,6),n.set(o,31,28,6);for(let o of[-274,-272,-264,-262])n.fill(o,28,32,o,30,32,3);n.fill(-271,36,30,-265,36,33,9),n.fill(-270,37,31,-266,37,33,6);let i=-276,r=-246,s=35,a=48;n.fill(i,25,s,r,25,a,9),n.fill(i,26,42,r,31,a,9),n.fill(-261,26,s,r,31,41,9),n.fill(i,32,42,r,32,a,6),n.fill(-261,32,s,r,32,41,6);for(let o=-260;o<r;o+=3)n.fill(o,27,s,o,29,s,3);for(let o=i+2;o<r;o+=3)n.fill(o,27,a,o,29,a,3);for(let o of[i+2,r-2])n.fill(o-1,32,44,o+1,34,46,9),n.fill(o-1,35,44,o+1,35,46,7),n.set(o,36,45,7);n.fill(-271,36,33,-265,40,39,9),n.fill(-270,41,34,-266,45,38,9);for(let o of[34,38])for(let c of[-269,-267])n.fill(c,42,o,c,44,o,3);n.fill(-271,45,33,-265,45,39,6),n.fill(-270,46,34,-266,47,38,7),n.fill(-269,48,35,-267,49,37,7),n.fill(-268,50,36,-268,58,36,7)}function Nd(n,{left:t,right:e,back:i,front:r,doors:s,accent:a}){n.fill(t,25,i,e,25,r+1,9),n.fill(t,26,i,e,30,r,9),n.fill(t+1,26,i+1,e-1,29,r-1,0),n.fill(t,31,i,e,31,r-1,a);for(let o=t+1;o<e;o++){if(s.includes(o)){n.fill(o-1,26,r-1,o,28,r,0);continue}s.includes(o+1)||(o-t)%4===0&&!s.includes(o-1)||n.fill(o,27,r,o,29,r,11)}for(let o of s)n.fill(o-2,29,r+1,o+1,29,r+1,a)}function pl(n){Ud(n);for(let t of ul)Nd(n,t)}var mg=ul.flatMap(({doors:n,front:t})=>n.map(e=>[e,t+2]));var Od=[{wall:8,stone:6,roof:3,awning:7},{wall:9,stone:6,roof:3,awning:8},{wall:6,stone:9,roof:8,awning:4}];function Bd(n,t,e,i,r,s,a){let{wall:o,stone:c,awning:f}=a;for(let l=t;l<=e;l++){let h=l-t,u=l===e||h%4===0;if(n.fill(l,26,i,l,r,i,u?c:o),!u){h%4===2&&l<=e-2?(n.fill(l,26,i,l,28,i,4),n.set(l,29,i,9)):n.fill(l,27,i,l,29,i,11);for(let d=32;d+2<r;d+=4)n.set(l,d,i,c),h%4!==3&&n.fill(l,d+1,i,l,d+2,i,11)}}n.fill(t,30,i+s,e,30,i+s,c),n.fill(t,r,i+s,e,r,i+s,c);for(let l=t+1;l+2<e;l+=8)n.fill(l,29,i+s,l+2,29,i+s,f),n.set(l+1,29,i+s,c)}function on(n,[t,e,i,r,s,a]){let o=Od[a],c=Math.sign(r-i),f=Math.min(i,r),l=Math.max(i,r);n.fill(t,25,f,e,25,l,9),n.fill(t,26,f,e,s,l,o.wall);for(let h=27;h<s-2;h+=4)for(let u of[t,e])for(let d=f+2;d<=l-2;d+=3)n.fill(u,h,d,u,h+1,d,11);for(let h=t+2;h<=e-2;h+=3)n.fill(h,28,i,h,29,i,11);Bd(n,t,e,r,s,c,o),n.fill(t,s,f,e,s,l,o.stone),n.fill(t+1,s+1,f+1,e-1,s+1,l-1,o.roof),a!==1&&l-f>=5&&n.fill(t+2,s+2,f+2,e-2,s+2,l-2,o.roof),a===1&&n.fill(t+2,s+2,f+1,t+3,s+2,f+1,3)}function Bi([n,t,e,i]){let r=Math.sign(i-e),s=(t-n+1)/2;return{x:n+s,y:28.65,z:i+(r>0?1.42:-.42),radiusSq:s**2+12,strength:.94}}var ml=[[-193,-183,3,7,35,0],[-182,-173,0,7,36,1],[-167,-159,3,7,37,2],[-158,-148,3,6,34,0],[-147,-132,3,7,36,1],[-126,-116,3,7,35,0],[-115,-103,3,6,37,2],[-102,-91,3,7,36,1],[-85,-75,3,7,34,0],[-74,-63,1,7,36,2],[-57,-46,3,7,37,1],[-45,-37,1,7,35,0],[-36,-31,3,7,34,2],[-198,-186,29,21,36,1],[-174,-163,29,21,35,0],[-157,-145,28,21,37,2],[-144,-132,29,22,36,1],[-131,-115,29,21,35,0],[-108,-96,28,21,36,1],[-85,-74,29,21,37,2],[-73,-68,29,21,34,0],[-51,-38,24,21,35,1]],Fd={minX:-202,maxX:-31,minZ:-22,maxZ:40,minY:25,maxY:39},Hd=[-196,-170,-129,-88,-60],Gd=[-160,-110,-88,-54],Vd=n=>Math.ceil(Dt(n)+Ut(n))+2;function Wd(n,t,e){n.fill(t,25,e-1,t,25,e+1,1),n.fill(t,26,e,t,29,e,4),n.disc(t,29,e,1,5),n.disc(t,30,e,2,5),n.disc(t,31,e,1,5)}function gl(n,t){for(let e=-201;e<=-31;e++)for(let i of[8,9,10,18,19,20]){let r=n.get(e,25,i);r&&r!==3&&!t(e,i)&&!n.get(e,26,i)&&n.set(e,25,i,9)}for(let e of ml)on(n,e);for(let e of Hd)for(let i=e-1;i<=e+1;i++)n.fill(i,25,Vd(i),i,25,8,9);for(let e of Gd)n.fill(e-1,25,19,e+1,25,39,9);for(let[e,i]of[[-200,6],[-93,22],[-57,21]])Wd(n,e,i)}var bg=ml.map(Bi),vg={...Fd,minZ:5,maxZ:24,maxY:31};var Ml=[[-156,-152,86,93,34,0],[-140,-135,86,93,36,1],[-117,-110,86,93,35,2],[-91,-83,86,93,34,1],[-26,-22,87,93,33,0],[-180,-175,112,106,34,0],[-160,-152,113,105,35,1],[-137,-129,112,105,33,2],[-117,-112,112,105,34,0],[-94,-91,111,106,33,2],[-86,-83,111,105,33,0],[-21,-15,111,105,36,1],[-117,-112,116,120,34,0],[-108,-100,117,121,35,2],[-99,-91,116,120,34,1],[-86,-78,116,120,36,0],[-77,-72,117,121,33,2],[-67,-61,116,120,35,1],[-60,-54,116,120,33,0],[-49,-38,116,121,36,2],[-33,-20,116,120,34,0],[-116,-112,137,132,34,1],[-108,-100,137,132,35,0],[-99,-91,137,133,34,2],[-86,-78,137,132,33,0],[-77,-72,137,132,35,1],[-67,-60,137,133,34,2],[-59,-56,137,132,33,0],[-52,-44,137,132,35,1],[-40,-33,137,133,34,0],[-29,-20,137,132,36,2]],_l=[[-116,-112,156,160,34,0],[-94,-90,156,160,34,2],[-67,-56,155,160,35,0],[-52,-44,156,160,34,2],[-40,-33,156,160,33,0],[-16,-7,156,160,35,2],[-3,6,156,160,34,0],[9,16,156,160,33,2],[20,27,154,160,35,0],[30,37,154,160,36,2],[41,47,155,160,34,0],[-116,-112,173,168,33,2],[-94,-90,173,168,34,0],[-67,-56,173,168,34,2],[-52,-44,173,168,35,0],[-40,-33,173,168,33,0],[-29,-19,173,168,34,2],[-16,-7,173,168,34,0],[-3,6,173,168,35,2],[9,16,173,168,34,0],[20,26,173,168,34,1],[30,38,173,168,35,2],[43,51,172,168,34,0]],bl=[[13,20,137,141,37,0],[56,60,136,142,36,1],[12,22,196,189,37,2],[37,46,195,188,39,1],[50,60,197,188,36,0]];var xl={minX:-116,maxX:48},Xd={minX:-180,maxX:61,minZ:86,maxZ:198,minY:25,maxY:41},Yd=[-110,-88,-69,-51,-35],yl=[-110,-88,-69,-54,-42,-31];function Zd(n,t,e,i,r,s){let a=Math.sign(r-i),o=Math.floor((t+e)/2);n.fill(t,31,r,e,s,r,9);for(let c=t+1;c<e;c+=3)n.fill(c,32,r,c,s-1,r,11),n.set(c,s-1,r,6);for(let c of[t,e])n.fill(c,26,r,c,s,r,6),n.fill(c,30,r+a,c,s,r+a,9);n.fill(o,26,r,o,29,r,3),n.fill(o-1,30,r+a,o+1,31,r+a,6),n.fill(t,s,r+a,e,s,r+a,6),n.fill(t,s+1,r,e,s+1,r,9)}function qd(n,t,e,i,r,s){let a=Math.sign(r-i),o=Math.floor((t+e)/2);n.fill(t,30,r,e,s,r,8);for(let h=t+1;h<e-1;h+=4)n.fill(h,32,r,h+1,s-1,r,11),n.fill(h,31,r+a,h+1,31,r+a,6);n.fill(t,s,r+a,e,s,r+a,8);let c=Math.min(3,Math.floor((e-t)/2)),f=Math.min(r,r-a),l=Math.max(r,r-a);n.fill(o-c,s+1,f,o+c,s+1,l,8),n.fill(o-c+1,s+2,f,o+c-1,s+2,l,8),n.set(o,s+3,r,6)}function $d(n,[t,e,i,r,s,a]){let o=Math.sign(r-i),c=Math.floor((t+e)/2),f=a===0?4:8;n.fill(t+1,27,r,e-1,29,r,11),n.fill(c,26,r,c,29,r,4),n.fill(t,30,r+o,e,30,r+o,f),n.fill(t,30,r,e,30,r,7),n.fill(t+1,s+1,r,e-1,s+1,r,3)}function Jd(n){n.fill(-137,35,105,-129,35,105,9),n.fill(-135,36,105,-131,37,106,9),n.fill(-134,38,105,-132,38,106,6),n.fill(-136,30,105,-135,34,105,9),n.fill(-131,30,105,-130,34,105,9),n.fill(-85,37,119,-79,37,120,8),n.fill(-84,38,119,-80,38,120,8),n.fill(-83,39,119,-81,39,120,8),n.fill(-82,40,119,-82,40,120,9),n.fill(-85,32,120,-79,32,120,6)}function ms(n,t,e,i,r=9){let s=n.get(t,25,e);s&&s!==3&&!i(t,e)&&!n.get(t,26,e)&&n.set(t,25,e,r)}function vl(n,t){for(let e of Ml){on(n,e);let[i,r,s,a,o]=e;(a<110?Zd:qd)(n,i,r,s,a,o)}Jd(n);for(let[e,i,r,s,a,o]of _l){let c=[e,i,r,s,a-2,o];on(n,c),$d(n,c)}for(let e of bl)on(n,e);for(let e=xl.minX;e<=xl.maxX;e++)for(let i=161;i<=167;i++)ms(n,e,i,t,i===164?6:9);for(let[e,i,r]of[[Yd,104,122],[yl,131,137]])for(let s of e)for(let a=s-1;a<=s+1;a++)for(let o=i;o<=r;o++)ms(n,a,o,t);for(let e of yl)for(let i=e-1;i<=e+1;i++)for(let r=138;r<=160;r++)ms(n,i,r,t)}var wg=[...Ml,..._l,...bl].map(Bi),Ag={...Xd,minZ:88,maxY:31};var ee={west:-226,east:-211,north:-79,south:-49,top:47},an={west:-246,east:-227,north:-73,south:-55},W={x:-201,north:-42,south:-17,half:2},jd=[{z:-63,y:42,cells:[[0,0],[1,0],[0,1],[1,1],[2,1],[0,2],[1,2],[1,-1]]},{z:-55,y:39,cells:[[0,0],[1,0],[0,1],[1,1],[1,-1],[2,1]]},{z:-65,y:33,cells:[[0,0],[1,0],[1,1]]},{z:-75,y:37,cells:[[0,0],[0,1]]},{z:-70,y:41,cells:[[0,0]]},{z:-58,y:34,cells:[[0,0]]}],Sl={bounds:{minX:an.west,maxX:W.x+W.half,minZ:ee.north,maxZ:W.south},warehouse:ee,bridge:W,arrival:{x:-241.5,y:26,z:-65.5,mapX:-219,mapZ:-63,name:"\u56DB\u884C\u4ED3\u5E93 \xB7 \u664B\u5143\u7EAA\u5FF5\u5E7F\u573A",viewTarget:{x:-225.9,y:35,z:-63}},signs:[[-216.5,29,-44.5,"\u5149\u590D\u8DEF \xB7 \u56DB\u884C\u4ED3\u5E93\u5357\u5165\u53E3"]]};function El(n,t,e){return n>=ee.west&&n<=ee.east&&e>=ee.north&&e<=ee.south&&t>=25&&t<=ee.top+2||Math.abs(n-W.x)<=W.half&&e>=W.north&&e<=W.south&&t>=25&&t<=27}function Kd(n){let{west:t,east:e,north:i,south:r,top:s}=ee;n.fill(t,25,i,e,s,r,9),n.fill(t+1,26,i+1,e-1,31,r-1,0),n.fill(t+1,25,i+1,e-1,25,r-1,3);for(let a of[27,32,36,40,44]){for(let o of[-224,-221,-218,-215])for(let c of[i,r])n.fill(o,a,c,o+1,a+1,c,11),n.fill(o,a+2,c,o+1,a+2,c,6);if(a>30)for(let o of[-76,-72,-68,-64,-60,-56,-52])n.fill(e,a,o,e,a+1,o+1,11)}for(let a of[-225,-222,-219,-216,-213])n.fill(a,26,r,a,45,r,6);n.fill(-220,26,r,-218,29,r,0),n.fill(-222,30,r,-216,31,r,6),n.fill(t,46,r,e,46,r,6),n.fill(t,s+1,i,e,s+1,i,3),n.fill(t,s+1,r,e,s+1,r,3);for(let a of[t,e])n.fill(a,s+1,i,a,s+1,r,3);n.fill(-223,46,i+3,-215,s+2,r-3,9),n.fill(t+1,47,i,t+1,47,r,6);for(let{z:a,y:o,cells:c}of jd)for(let[f,l]of c)n.set(t,o+l,a+f,0),n.set(t+1,o+l,a+f,8);n.fill(t,26,-67,t,29,-65,0),n.fill(-225,26,-77,-222,26,-77,7),n.fill(-217,26,-77,-214,26,-77,7)}function Tl(n){Kd(n);for(let t=an.west;t<=W.x+2;t++){let e=Math.ceil(Dt(t)-Ut(t))-1,i=t<=an.east?an.south:e,r=t<=an.east?an.north:ee.south+1;for(let s=r;s<=Math.min(e,i);s++)n.get(t,25,s)&&!n.get(t,26,s)&&n.set(t,25,s,s===-66?6:9)}n.fill(-241,26,-72,-236,27,-71,3),n.fill(W.x-W.half,25,W.north,W.x+W.half,25,W.south,9);for(let t of[-1,1]){let e=W.x+t*W.half;n.fill(e,26,W.north+1,e,26,W.south-1,3)}n.fill(W.x,20,-32,W.x,24,-31,3)}var Qd={west:118,east:136,north:334,south:346,floor:25};function wl(n){let{west:t,east:e,north:i,south:r,floor:s}=Qd,a=t+9;n.fill(t,s,i,e,s,r,1);for(let o=t;o<=e;o++)n.set(o,s+1,r,(o-t)%3===0?4:7),Math.abs(o-a)>1&&n.set(o,s+1,i,(o-t)%3===0?4:7);for(let o=i+1;o<r;o++)for(let c of[t,e])n.set(c,s+1,o,(o-i)%3===0?4:7);for(let o of[a-2,a+2])n.fill(o,s+1,i,o,s+2,i,4)}var ke=rt.min,cn=rt.max,ln=rt.minZ,On=cn-ke,gs=cn-ln,xs=144;var ye=16,ki=22.25;function ys(n,t,e,i,r,s=!1){n==="harbor"&&(i=i.map(([o,c,...f])=>[o+dn.dx,c+dn.dz,...f])),n==="cliff"&&(i=i.map(([o,c,...f])=>[o+157,c,...f])),n==="forest"&&(i=i.map(([o,c,...f])=>[o+157+lt.forest.dx,c+91+lt.forest.dz,...f]));let a=i.map(([o,c,f=0,l=1],h)=>({x:o+.5,y:r+f,z:c+.5,radius:l,stage:Math.floor(h/5)+1}));return{id:n,name:t,description:e,platforms:a,start:a[0],fallY:r-1.5,sprint:s,bounds:{x1:Math.min(...i.map(o=>o[0]))-2,x2:Math.max(...i.map(o=>o[0]))+2,z1:Math.min(...i.map(o=>o[1]))-2,z2:Math.max(...i.map(o=>o[1]))+2}}}var Bn=[ys("harbor","\u6D77\u6E2F\u6298\u7EBF","12 \u5173 \xB7 \u5BBD\u5E73\u53F0\u3001\u77ED\u957F\u95F4\u9694\u4E0E\u8F6C\u5F2F\uFF0C\u9002\u5408\u70ED\u8EAB\u3002",[[69,70],[72,70],[76,71,1],[79,74,1],[81,77,2],[85,78,2],[89,77,2],[91,73,1],[95,71,1],[98,73,2],[101,77,2],[105,79,3]],26),ys("forest","\u6797\u95F4\u8E0F\u53F6","24 \u5173 \xB7 \u5C0F\u5E73\u53F0\u3001\u4FA7\u8DF3\u548C\u9AD8\u4F4E\u843D\u5DEE\uFF0C\u6CBF\u6797\u51A0\u7ED5\u884C\u3002",[[158,161,0],[161,163,1],[165,164,1],[169,167,0],[171,171,1,0],[174,174,2],[178,175,2],[181,172,1,0],[184,169,2],[188,170,2],[191,174,3],[193,178,3,0],[190,182,2],[186,184,3],[183,188,4],[187,191,4],[191,194,4],[195,192,5],[198,188,5],[202,190,4],[205,194,5],[202,198,5],[198,202,6],[194,204,6]],45),ys("cliff","\u4E91\u7AEF\u75BE\u8DD1","30 \u5173 \xB7 \u7A84\u53F0\u3001\u8FDC\u8DF3\u548C\u6298\u8FD4\uFF1B\u8FDC\u8DF3\u9700\u8981\u6309\u4F4F Shift\u3002",[[185,49,0],[190,49,0,0],[194,50,1],[199,51,1],[203,54,1,0],[206,58,2],[210,61,2],[215,61,2],[219,64,3],[222,68,3],[219,72,3,0],[214,73,2],[209,74,2],[205,78,3],[201,81,3],[197,83,4],[193,86,4],[189,89,4],[185,92,4],[181,95,5],[177,98,5],[174,102,4],[178,105,4],[182,108,5],[187,109,5],[192,108,6],[196,112,6],[200,115,5],[204,119,6],[209,120,7]],52,!0)],Ms=Bn[0].platforms;var kt={yuyuan:tn.arrival,waibaidu:{x:pt.x+5.2,y:26,z:pt.south-1,name:"\u5916\u767D\u6E21\u6865 \xB7 \u82CF\u5DDE\u6CB3\u53E3"},village:{x:75,y:26,z:329,name:"\u6CAA\u5B9D\u9F99\u6751"},gallery:{x:92,y:26,z:329,name:"\u6D82\u9E26\u8857"},tower:{x:126,y:26,z:54,name:"\u4E1C\u65B9\u660E\u73E0"},deck:{...Qi.arrival,name:"\u4E1C\u65B9\u660E\u73E0 \xB7 \u73BB\u7483\u89C2\u666F\u5C42"},race:{...Bn[0].start,name:"\u6D77\u6E2F\u8DD1\u9177"},spring:{x:95,y:26,z:339,name:"\u5F39\u8DF3\u5E7F\u573A"},dock:{x:260.5,y:23,z:228.5,name:"\u6F5C\u6C34\u8865\u7ED9\u7AD9"},reef:{x:284,y:9,z:287,name:"\u73CA\u745A\u82B1\u56ED"},temple:{x:273.5,y:9,z:301.5,name:"\u6D77\u5E95\u795E\u6BBF"},forest:lt.forest.arrival,mountain:lt.mountain.arrival,outer:lt.outer.arrival,desert:{x:65,y:29,z:230,name:"\u91D1\u6C99\u5C9B"},shanghai:{x:w.shanghai.x,y:26,z:w.shanghai.z-3,name:"\u4E0A\u6D77\u4E2D\u5FC3\u5927\u53A6"},towerOffice:{x:w.shanghai.x,y:46,z:w.shanghai.z-3,name:"\u4E0A\u6D77\u4E2D\u5FC3 \xB7 \u529E\u516C\u5C42"},duoyun:{x:w.shanghai.x,y:66,z:w.shanghai.z-3,name:"52F \xB7 \u6735\u4E91\u4E66\u9662"},skyGarden:{x:w.shanghai.x,y:86,z:w.shanghai.z+4,name:"\u4E0A\u6D77\u4E2D\u5FC3 \xB7 \u7A7A\u4E2D\u82B1\u56ED"},skyDeck:{x:w.shanghai.x,y:136,z:w.shanghai.z,name:"\u4E0A\u6D77\u4E2D\u5FC3 \xB7 \u5DC5\u5CF0\u89C2\u666F\u53F0"},jinmao:{x:w.jinmao.x,y:26,z:w.jinmao.z+9,name:"\u91D1\u8302\u5927\u53A6"},jinmaoDeck:{x:w.jinmao.x,y:91,z:w.jinmao.z,name:"\u91D1\u8302 \xB7 \u89C2\u666F\u53F0"},swfc:{x:w.swfc.x+11,y:26,z:w.swfc.z,name:"\u73AF\u7403\u91D1\u878D\u4E2D\u5FC3"},swfcDeck:{x:w.swfc.x,y:104,z:w.swfc.z,name:"\u73AF\u7403 \xB7 \u4E91\u7AEF\u5929\u6865"},magnolia:{x:Z.x+10.5,y:26,z:Z.z+.5,name:"\u767D\u7389\u5170\u5E7F\u573A"},helipad:{x:Z.x+4.5,y:83,z:Z.z+4.5,name:"\u767D\u7389\u5170 \xB7 \u76F4\u5347\u673A\u5E73\u53F0"},northBund:{x:145.5,y:26,z:-130.5,name:"\u5317\u5916\u6EE9\u89C2\u666F\u70B9"},bund:{x:bi(84)-10.5,y:26,z:84.5,name:"\u5916\u6EE9\u89C2\u666F\u6B65\u9053"},nanpu:{x:236.5,y:31,z:206.5,name:"\u5357\u6D66\u98CE\u683C\u659C\u62C9\u6865"},bankStreet:{x:29.5,y:26,z:94.5,name:"\u5916\u6EE9\u4E07\u56FD\u5EFA\u7B51\u8857"},southPark:{x:195.5,y:26,z:48.5,name:"\u9646\u5BB6\u5634\u4E2D\u5FC3\u7EFF\u5730"},survivalCamp:{x:130.5,y:26,z:309.5,name:"\u751F\u5B58\u8425\u5730"}},sx={...w.shanghai,base:26};kt.expo=Be.arrival;kt.expoRiver=Be.river;kt.centuryPark=Pt.arrival;kt.xintiandi=An.arrival;kt.wukang=ct.arrival;kt.puxiResidences=Hn.arrival;kt.fuxingPark=Yi.arrival;kt.jingan=Xn.arrival;kt.exhibition=dl.arrival;kt.sihang=Sl.arrival;function _s(n,t){let e=Math.max(0,Math.min(1,(n-26)/110)),i=9*(1-.43*e),r=e*Math.PI*2/3;return i*(.87+.13*Math.cos((t-r)*3))}var ox=[{id:"village",name:"\u51FA\u53D1\u4E4B\u5149",x:78.5,y:27.5,z:327.5},{id:"gallery",name:"\u6D82\u9E26\u4E4B\u5149",x:93,y:27.5,z:329,requires:"paint"},{id:"forest",name:"\u68EE\u6797\u4E4B\u5149",x:63.5,y:30.5,z:339.5},{id:"deck",name:"\u4E91\u7AEF\u4E4B\u5149",...Qi.crystal},{id:"race",name:"\u8DC3\u52A8\u4E4B\u5149",x:Ms.at(-1).x,y:Ms.at(-1).y+1.5,z:Ms.at(-1).z}],tp=[[65,230,27,28,0],...Object.values(lt).map(n=>[n.x,n.z,n.radius,n.peak,n.noiseOffset])],Fi=class{constructor({data:t,surface:e,generate:i=!0}={}){this.data=t??new Uint8Array(On*gs*xs),this.surface=e??new Uint16Array(On*gs),i&&this.generate()}index(t,e,i){return(e*gs+i-ln)*On+t-ke}valid(t,e,i){return t>=ke&&i>=ln&&e>=0&&t<cn&&i<cn&&e<xs}get(t,e,i){return this.valid(t,e,i)?this.data[this.index(t,e,i)]:0}set(t,e,i,r){return this.valid(t,e,i)?(this.data[this.index(t,e,i)]=r,!0):!1}ground(t,e){for(let i=xs-1;i>=0;i--)if(this.get(t,i,e))return i+1;return 0}protected(t,e,i){return e===0||El(t,e,i)||fl(t,e,i)||Ys(t,e,i)||e>=25&&(mi(t,i)||Gn(t,i))||ks(t,e,i)||rl(t,e,i)||tl(t,e,i)||za(t,e,i)||to(t,e,i)||t>=113&&t<=139&&i>=29&&i<=56&&e>=25||t>=86&&t<=98&&i>=323&&i<=328&&e>=25||Bn.some(r=>t>=r.bounds.x1&&t<=r.bounds.x2&&i>=r.bounds.z1&&i<=r.bounds.z2&&e>=r.fallY-2)||t>=61&&t<=66&&i>=337&&i<=342&&e>=25||t>=94&&t<=97&&i>=338&&i<=341&&e>=25||t>=257&&t<=263&&i>=214&&i<=230&&e>=21||t>=262&&t<=278&&i>=292&&i<=308&&e>=6}surfaceAt(t,e){return this.valid(Math.floor(t),0,Math.floor(e))&&this.surface[(Math.floor(e)-ln)*On+Math.floor(t)-ke]||1}fill(t,e,i,r,s,a,o){for(let c=t;c<=r;c++)for(let f=e;f<=s;f++)for(let l=i;l<=a;l++)this.set(c,f,l,o)}disc(t,e,i,r,s){for(let a=Math.ceil(t-r);a<=t+r;a++)for(let o=Math.ceil(i-r);o<=i+r;o++)Math.hypot(a-t,o-i)<=r&&this.set(a,e,o,s)}orb(t,e,i,r){for(let s=Math.floor(t-r);s<=Math.ceil(t+r);s++)for(let a=Math.floor(e-r);a<=Math.ceil(e+r);a++)for(let o=Math.floor(i-r);o<=Math.ceil(i+r);o++){let c=Math.hypot(s-t,a-e,o-i);c<=r&&c>r-1.3&&this.set(s,a,o,Math.abs(a-e)<=1?11:10)}}generate(){for(let l=ke;l<cn;l++)for(let h=ln;h<cn;h++){let u=6+Math.floor(Math.sin(l*.14)+Math.cos(h*.17));for(let[m,g,x,_,E]of tp){let T=Math.hypot(l-m,h-g);T<x&&(u=Math.max(u,Math.floor(_-Math.max(0,T-x*.53)*.8+Math.sin((l-E)*.2)*1.4)))}(l>=69&&l<=82&&h>=312&&h<=334||l>=82&&l<=139&&h>=315&&h<=358)&&(u=25),u=Ks(l,h,u);let d=cl[h-ps];d!==void 0&&l>=d&&!(l>=254&&l<=266&&h>=219&&h<=236)&&(u=25),l>=Pt.bounds.minX&&l<=Pt.bounds.maxX&&h>=Pt.bounds.minZ&&h<=Pt.bounds.maxZ&&(u=sl(l,h,u)),h<-147&&(u=js(l,h,u)),this.surface[(h-ln)*On+l-ke]=u+1;let p=Math.hypot(l-65,h-230)<28;for(let m=0;m<=u;m++)this.set(l,m,h,m===u?u<ki||p?6:1:m<u-3?3:2)}let t=this,e=(l,h)=>({set:(u,d,p,m)=>t.set(u+l,d+ye,p+h,m),get:(u,d,p)=>t.get(u+l,d+ye,p+h),ground:(u,d)=>t.ground(u+l,d+h)-ye,fill:(u,d,p,m,g,x,_)=>t.fill(u+l,d+ye,p+h,m+l,g+ye,x+h,_),disc:(u,d,p,m,g)=>t.disc(u+l,d+ye,p+h,m,g),orb:(u,d,p,m)=>t.orb(u+l,d+ye,p+h,m)}),i=e(dn.dx,dn.dz),r=1729,s=()=>(r=Math.imul(r,1664525)+1013904223>>>0,r/4294967296);for(let l=0;l<160;l++){let h=5+Math.floor(s()*115),u=5+Math.floor(s()*105),d=i.ground(h,u);if(d<9||d>15||h>31&&h<107&&u>27&&u<82||h>=24&&h<=34&&u>=55&&u<=65||i.get(h,d-1,u)!==1)continue;let p=4+Math.floor(s()*2);for(let m=0;m<p;m++)i.set(h,d+m,u,4);for(let m=-2;m<=2;m++)for(let g=-2;g<=2;g++)for(let x=-1;x<=1;x++)Math.abs(m)+Math.abs(g)+Math.abs(x)<5&&!i.get(h+m,d+p+x,u+g)&&i.set(h+m,d+p+x,u+g,5);i.set(h,d+p+2,u,5)}for(let l=36;l<=42;l++)for(let h=33;h<=39;h++)if(i.set(l,10,h,7),l===36||l===42||h===33||h===39)for(let u=11;u<=14;u++)h===39&&(l===39||l===40)&&u<14||(l===36||l===42)&&h===36&&(u===12||u===13)||i.set(l,u,h,(l===36||l===42)&&(h===33||h===39)?4:7);for(let l=35;l<=43;l++)for(let h=32;h<=40;h++)i.set(l,15+Math.min(l-35,43-l),h,8);i.fill(39,9,40,40,9,50,6),i.fill(40,9,49,94,9,51,6),i.fill(59,9,50,61,9,72,6),i.fill(60,9,70,69,9,72,6),i.fill(52,9,44,62,15,45,9),i.fill(52,15,45,62,15,45,10),i.fill(52,9,46,62,9,48,8),i.fill(54,10,39,60,13,40,8),i.fill(53,14,38,61,14,41,7);{let l=e(36,0);l.disc(90,9,42,12,9),l.disc(90,10,42,10,3);for(let h=11;h<=24;h++){let u=Math.round(7*(24-h)/13);for(let d of[0,2.094,4.189]){let p=Math.round(90+Math.cos(d)*u),m=Math.round(42+Math.sin(d)*u);l.fill(p-1,h,m-1,p+1,h,m+1,9)}}l.orb(90,26,42,5),l.fill(89,19,41,91,65,43,9),l.orb(90,54,42,4.5),l.orb(90,67,42,2),l.fill(90,65,42,90,U.top-ye,42,9),l.disc(90,27,42,6,9),l.disc(90,53,42,5,9);for(let h=0;h<360;h+=10){let u=h*Math.PI/180;l.set(Math.round(90+Math.cos(u)*4.5),54,Math.round(42+Math.sin(u)*4.5),11)}l.fill(89,9,52,91,9,54,12),l.fill(85,10,52,87,10,52,7),l.fill(94,10,52,96,10,52,7)}io(this),i.fill(59,9,58,61,9,60,12),i.fill(26,0,57,31,12,62,3),i.fill(26,13,57,31,20,62,0),i.fill(26,12,57,31,12,62,7);for(let l=0;l<4;l++)i.fill(29,12-l,63+l,30,12-l,63+l,7);for(let l=192;l<258;l+=7)for(let h=327;h<396;h+=9){let u=this.surfaceAt(l,h);if(!(u<=ki+1||Bn.some(d=>l>=d.bounds.x1&&l<=d.bounds.x2&&h>=d.bounds.z1&&h<=d.bounds.z2))){this.fill(l,u,h,l,u+4,h,4);for(let d=-2;d<=2;d++)for(let p=-2;p<=2;p++)for(let m=3;m<=5;m++)Math.abs(d)+Math.abs(p)<4&&this.set(l+d,u+m,h+p,5)}}for(let l of Bn){let h=l.bounds;this.fill(h.x1,Math.floor(l.fallY)-1,h.z1,h.x2,65,h.z2,0);for(let[u,d]of l.platforms.entries()){let p=Math.floor(d.x),m=Math.floor(d.z),g=d.radius;this.fill(p-g,d.y-1,m-g,p+g,d.y-1,m+g,u%5===0?12:l.id==="forest"?5:l.id==="cliff"?10:11),this.set(p,d.y-1,m,12)}}let a=w.shanghai.x-136.5,o=w.shanghai.z-38.5,c={fill:(l,h,u,d,p,m,g)=>this.fill(l+a,h,u+o,d+a,p,m+o,g),set:(l,h,u,d)=>this.set(l+a,h,u+o,d),disc:(l,h,u,d,p)=>this.disc(l+a,h,u+o,d,p)};c.fill(125,20,25,147,25,51,3),c.fill(125,25,25,147,25,51,9);for(let l=26;l<136;l++)for(let h=126;h<=146;h++)for(let u=28;u<=48;u++){let d=h+.5-136.5,p=u+.5-38.5,m=Math.hypot(d,p),g=Math.atan2(p,d),x=_s(l,g);m<=x&&m>=x-1.05&&c.set(h,l,u,l%10===5?9:11)}for(let l of[25,45,65,85,105,125,135]){let h=l>=135?5:Math.floor(_s(l,0));c.disc(136,l,38,h,9),l<135&&(c.fill(135,l+1,37,137,l+5,39,0),c.fill(132,l+1,36,140,l+3,43,0))}c.fill(134,26,42,138,31,49,0),c.fill(135,25,46,137,25,49,12),c.fill(133,85,35,139,85,44,9),c.fill(133,86,35,139,89,44,0),c.fill(135,85,41,137,85,43,12);for(let l of[131,141])c.set(l,85,38,7),c.fill(l,86,38,l,88,38,5),c.set(l,89,38,12);c.disc(136,135,38,5,9),c.fill(134,136,36,138,140,40,0),c.fill(134,135,37,138,135,39,12);for(let l=136;l<=141;l++){let h=5-(l-136)*.65;for(let u=0;u<Math.PI*2;u+=.2)c.set(Math.round(136+Math.cos(u)*h),l,Math.round(38+Math.sin(u)*h),11)}c.fill(135,136,37,137,141,39,0),c.fill(135,136,41,137,139,44,0);let f={fill:(l,h,u,d,p,m,g)=>this.fill(l+140,h,u+155,d+140,p,m+155,g),set:(l,h,u,d)=>this.set(l+140,h,u+155,d),surfaceAt:(l,h)=>this.surfaceAt(l+140,h+155)};f.fill(122,6,137,138,7,153,9),f.fill(125,8,140,135,8,150,12);for(let l of[123,137])for(let h of[138,152])f.fill(l,8,h,l,15,h,9);f.fill(122,16,137,138,16,153,11),f.fill(128,9,141,132,10,149,9);for(let l=0;l<32;l++){let h=140+l*7%23,u=119+l*11%29,d=f.surfaceAt(h,u);d>ki-5||(f.set(h,d,u,l%2?10:12),f.set(h,d+1,u,l%2?10:11),l%3===0&&(f.set(h-1,d+1,u,10),f.set(h+1,d+1,u,10)))}f.fill(98,6,119,107,6,124,7),f.fill(99,7,119,106,8,119,7),f.fill(99,7,124,106,8,124,7),f.fill(103,7,122,103,13,122,4);for(let l=0;l<55;l++){let h=115+l*13%60,u=103+l*19%55,d=f.surfaceAt(h,u);if(d<ki-7)for(let p=0;p<2+l%4;p++)f.set(h,d+p,u,5)}this.fill(283,8,286,285,8,288,6),this.fill(283,9,286,285,12,288,0),eo(this),Ia(this),hl(this,qt),ol(this),oa(this),Ps(this),Ns(this),$s(this,qt),pl(this),no(this,(l,h)=>qt(l,h)||ll(l,h)),Fs(this,Bt,ke),Js(this,qt),Pa(this),Qo(this),Dn(this),Ba(this,Dn,Qt),il(this),ro(this,_s),gl(this,qt),vl(this,qt),ja(this,Dn),el(this),Tl(this),wl(this)}};function ep(n,t){if(!(n?.ends instanceof Uint32Array)||!(n.values instanceof Uint8Array)||n.ends.length!==n.values.length)return!1;if(!t)return n.ends.length===0;if(!n.ends.length||n.ends.at(-1)!==t)return!1;let e=0;for(let i of n.ends){if(i<=e||i>t)return!1;e=i}return!0}function Al(n,t){if(!(n instanceof Uint8Array))throw new TypeError("Expected voxel bytes");let e=n.length,i=ep(t,e),r=i?t.ends.length:e?1:0;if(!i)for(let c=1;c<e;c++)n[c]!==n[c-1]&&r++;if(!i&&r*5>=e){let c=n.slice();return{byteLength:c.byteLength,kind:"raw",get:f=>c[f],restore(f){if(!(f instanceof Uint8Array)||f.length!==e)throw new RangeError("Baseline size mismatch");f.set(c)}}}let s=i?t.ends:new Uint32Array(r),a=i?t.values:new Uint8Array(r),o=0;if(!i)for(let c=1;c<=e;c++)(c===e||n[c]!==n[c-1])&&(s[o]=c,a[o++]=n[c-1]);return{runs:{ends:s,values:a},byteLength:s.byteLength+a.byteLength,kind:"rle",get(c){if(!Number.isInteger(c)||c<0||c>=e)return;let f=0,l=r-1;for(;f<l;){let h=f+l>>>1;s[h]<=c?f=h+1:l=h}return a[f]},restore(c){if(!(c instanceof Uint8Array)||c.length!==e)throw new RangeError("Baseline size mismatch");let f=0;for(let l=0;l<r;l++)c.fill(a[l],f,s[l]),f=s[l]}}}var Me=(n,t)=>Number.isSafeInteger(n)&&n>0&&n<=t,Rl=n=>typeof n=="string"&&/^[0-9a-f]{64}$/.test(n);function Cl(n){if(!n||n.format!==1||typeof n.revision!="string"||!n.revision.length||n.revision.length>128||!Number.isSafeInteger(n.maxBlockId)||n.maxBlockId<0||n.maxBlockId>255||!Me(n.size,1024)||!Me(n.height,512)||!Me(n.voxelLength,67108864)||!Me(n.surfaceLength,1048576)||!Me(n.depth??n.size,1024)||n.surfaceLength!==n.size*(n.depth??n.size)||n.voxelLength!==n.surfaceLength*n.height||!Me(n.runCount,n.voxelLength)||!Me(n.packedByteLength,16777216)||!Me(n.compressedByteLength,8388608)||!Rl(n.packedSha256)||!Rl(n.compressedSha256))throw new Error("Invalid world snapshot manifest");return n}function np(n,t){let e=Cl(t),i=n instanceof Uint8Array?n:n instanceof ArrayBuffer?new Uint8Array(n):null;if(!i||i.byteLength!==e.packedByteLength||i.byteLength<32)throw new Error("Invalid world snapshot length");let r=new DataView(i.buffer,i.byteOffset,i.byteLength),s=r.getUint32(28,!0);if(r.getUint32(0,!0)!==1398229314||r.getUint16(4,!0)!==1||r.getUint16(6,!0)!==32||r.getUint32(8,!0)!==e.size||r.getUint32(12,!0)!==e.height||r.getUint32(16,!0)!==e.voxelLength||r.getUint32(20,!0)!==e.surfaceLength||r.getUint32(24,!0)!==e.runCount||s<e.runCount*2||s>e.runCount*6||32+s+e.surfaceLength*2!==i.byteLength)throw new Error("Invalid world snapshot header");let a=new Uint8Array(e.voxelLength),o=new Uint32Array(e.runCount),c=new Uint8Array(e.runCount),f=new Uint16Array(e.surfaceLength),l=32+s,h=32,u=0,d=-1;for(let p=0;p<e.runCount;p++){if(h>=l)throw new Error("Truncated world snapshot run");let m=i[h++];if(m>e.maxBlockId||m===d)throw new Error("Invalid world snapshot voxel");let g=0,x=1,_=0,E=0;do{if(h>=l||E++>=4)throw new Error("Invalid world snapshot run length");_=i[h++],g+=(_&127)*x,x*=128}while(_&128);if(g===0||E>1&&(_&127)===0||g>e.voxelLength-u)throw new Error("Invalid world snapshot run range");let T=u+g;a.fill(m,u,T),o[p]=T,c[p]=m,u=T,d=m}if(u!==e.voxelLength||h!==l)throw new Error("Incomplete world snapshot");for(let p=0;p<f.length;p++){let m=r.getUint16(l+p*2,!0);if(m>e.height)throw new Error("Invalid world snapshot surface");f[p]=m}return{data:a,surface:f,baseline:{ends:o,values:c}}}async function zl(n,t){let e=n.getReader(),i=[],r=0;try{for(;;){let{value:o,done:c}=await e.read();if(c)break;if(r+=o.byteLength,r>t)throw new Error("World snapshot exceeds expected size");i.push(o)}let s=new Uint8Array(r),a=0;for(let o of i)s.set(o,a),a+=o.byteLength;return s}catch(s){throw await e.cancel().catch(()=>{}),s}finally{e.releaseLock()}}async function ip(n,t){if(typeof DecompressionStream!="function")throw new Error("World snapshot decompression unavailable");return zl(new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip")),t)}async function Il(n,t,{fetch:e=globalThis.fetch,decompress:i=ip,crypto:r=globalThis.crypto,timeoutMilliseconds:s=8e3,expectedRevision:a=t?.revision}={}){let o=Cl(t);if(o.revision!==a)throw new Error("World snapshot revision mismatch");if(typeof e!="function"||!r?.subtle?.digest)throw new Error("World snapshot APIs unavailable");let c=new AbortController,f=setTimeout(()=>c.abort(),s),l=async h=>Array.from(new Uint8Array(await r.subtle.digest("SHA-256",h)),u=>u.toString(16).padStart(2,"0")).join("");try{let h=await e(n,{cache:"force-cache",signal:c.signal});if(!h.ok)throw new Error("World snapshot fetch failed");if(!h.body?.getReader)throw new Error("World snapshot streaming unavailable");let u=Math.max(o.compressedByteLength,o.packedByteLength),d=await zl(h.body,u),p=d.byteLength===o.packedByteLength&&d.byteLength>=32&&new DataView(d.buffer,d.byteOffset,d.byteLength).getUint32(0,!0)===1398229314,m=d;if(!p){if(d.byteLength!==o.compressedByteLength||await l(d)!==o.compressedSha256)throw new Error("World snapshot compressed hash mismatch");m=await i(d,o.packedByteLength)}if(!(m instanceof Uint8Array)||m.byteLength!==o.packedByteLength||await l(m)!==o.packedSha256)throw new Error("World snapshot hash mismatch");return np(m,o)}finally{clearTimeout(f)}}var bs={file:"world-snapshot-329e9cdef993.bin.gz",format:1,revision:"fuzhou-bridgehead-v111",maxBlockId:12,size:736,depth:624,height:144,voxelLength:66134016,surfaceLength:459264,runCount:651754,packedByteLength:2271522,compressedByteLength:279099,packedSha256:"40c7c27ecd4d55cbd4e53893315956f0b20e26068afe85d7d707f3ad783901f0",compressedSha256:"329e9cdef99385b94e726a20c475f1ae9700336839761d9c4c039a6c4cafb485",voxelSha256:"566fd08599a295e66b50a679e35c0e891d76a78a422eefd009949a8b4d14e9b2",surfaceSha256:"a36d3bd0f47bbf442007c2bfe810fbbf984e3160b2b842a3e819fe264d44bc5b"};self.onmessage=async({data:n}={})=>{try{let t,e="generated";if(bs&&n?.snapshot!==!1)try{t=await Il(new URL("./"+bs.file,import.meta.url),bs,{timeoutMilliseconds:15e3}),e="snapshot"}catch{}t||(t=new Fi,t.baseline=Al(t.data).runs);let i=[t.data.buffer,t.surface.buffer];t.baseline&&i.push(t.baseline.ends.buffer,t.baseline.values.buffer),self.postMessage({data:t.data,surface:t.surface,baseline:t.baseline,source:e},i)}catch(t){self.postMessage({error:String(t?.message??t)})}};
