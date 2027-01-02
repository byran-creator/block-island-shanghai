var Hi=[168,210],Fn=[201,211];function Gi(n,e){if(n>=120-.5&&n<=283&&e>=203&&e<=210){let t=n-.5,i=192-N;return t<i?26:t<212?26+(t-i)/(212-i)*5:t<=255?31:Math.max(26,31-(t-255)/20*5)}return n>=117&&n<=124&&e>=187&&e<=210?26:null}var le={forest:{x:223,z:362,radius:37,peak:35,noiseOffset:50,dx:-107,dz:103,arrival:{x:224,y:35,z:343,name:"\u7FE1\u7FE0\u6797\u5C9B"}},mountain:{x:281,z:368,radius:19,peak:34,noiseOffset:108,dx:-49,dz:308,arrival:{x:281,y:34,z:369,name:"\u5357\u90E8\u5C71\u5C9B"}},outer:{x:367,z:378,radius:19,peak:29,noiseOffset:149,dx:17,dz:23,arrival:{x:367,y:30,z:378,name:"\u8FDC\u5C9B"}}};var Pe={x:-3,z:13},un=-293,Wi=-326,fn={x:un+Pe.x,z:165+Pe.z},Ul={minX:Wi-1+Pe.x,maxX:un+1+Pe.x,minZ:144+Pe.z,maxZ:172+Pe.z},ce={bounds:{minX:-336,maxX:-273,minZ:43,maxZ:199},mansion:{x:-311+Pe.x,z:162+Pe.z,top:61,bow:fn,bounds:Ul},arrival:{x:-272.5,y:26,z:184.5,name:"\u6B66\u5EB7\u5927\u697C \xB7 \u8857\u89D2\u5E7F\u573A",mapX:fn.x,mapZ:fn.z,viewTarget:{x:fn.x,y:43.5,z:fn.z}},road:[[-284,179],[-284,168],[-289,158],[-298,151],[-304,143],[-301,134],[-302,115],[-306,102],[-308,84],[-310,69],[-306,54],[-308,48]],signs:[[-280,29,172,"\u6B66\u5EB7\u5927\u697C \xB7 \u6DEE\u6D77\u4E2D\u8DEF"],[-297,29,137,"\u6B66\u5EB7\u8DEF \xB7 \u68A7\u6850\u8857\u533A"]]},Hn={bounds:{minX:-266,maxX:-221,minZ:86,maxZ:152},arrival:{x:-244.5,y:26,z:151.5,name:"\u8861\u590D\u91CC \xB7 \u4F4F\u5B85\u5C0F\u9662",viewTarget:{x:-244,y:28.4,z:137}},signs:[[-244.5,29.3,152,"\u8861\u590D\u91CC \xB7 \u4F4F\u5B85\u5C0F\u9662"]]},Vi=3.5,Co=[["west-huaihai","\u6DEE\u6D77\u4E2D\u8DEF",-284,179,-211,179,3],["west-huaihai-corner","\u6DEE\u6D77\u4E2D\u8DEF\u8F6C\u89D2",-284,179,-284,191,3],["west-huaihai-south","\u6DEE\u6D77\u4E2D\u8DEF\u5357\u6BB5",-327,191,-284,191,3]],zo=[{x:-269,z:165,rx:5,rz:4,face:1,style:"brick",height:12},{x:-254,z:164,rx:5,rz:5,face:1,style:"garden",height:10},{x:-241,z:165,rx:4,rz:4,face:1,style:"spanish",height:13},{x:-274,z:194,rx:4,rz:4,face:-1,style:"spanish",height:11},{x:-261,z:194,rx:5,rz:4,face:-1,style:"brick",height:12},{x:-228,z:194,rx:5,rz:4,face:-1,style:"garden",height:11}],To=[{x:-323,z:57,rx:6,rz:5,face:1,style:"spanish",height:12},{x:-290,z:59,rx:6,rz:5,face:-1,style:"brick",height:11},{x:-326,z:74,rx:6,rz:5,face:1,style:"brick",height:10},{x:-288,z:75,rx:6,rz:5,face:-1,style:"garden",height:12},{x:-324,z:91,rx:6,rz:5,face:1,style:"garden",height:11},{x:-289,z:94,rx:7,rz:6,face:-1,style:"spanish",height:13},{x:-322,z:107,rx:6,rz:5,face:1,style:"brick",height:11,shop:"coffee"},{x:-286,z:111,rx:6,rz:5,face:-1,style:"garden",height:11,shop:"bookshop"},{x:-321,z:125,rx:6,rz:6,face:1,style:"spanish",height:10,shop:"flowers"},{x:-283,z:130,rx:6,rz:5,face:-1,style:"brick",height:12,shop:"film"},{x:-326,z:140,rx:6,rz:5,face:1,style:"garden",height:12},{x:-282,z:146,rx:7,rz:6,face:-1,style:"spanish",height:14},{x:-317,z:96,rx:2,rz:1,face:1,style:"garden",height:4,gate:!0}];function Io(n,e){return n>=-336&&n<-288&&e>=40+Math.max(0,Math.floor((-n-319)/2))&&e<=201-Math.max(0,Math.floor((-n-322)/2))}function Ro(n,e,t){return e>=n.minX&&e<=n.maxX&&t>=n.minZ&&t<=n.maxZ}function Gn(n,e){return Ro(ce.bounds,n,e)||Ro(Hn.bounds,n,e)?!0:n>=-287&&n<=-220&&e>=157&&e<=200&&zo.some(t=>Math.abs(n-t.x)<=t.rx+1&&Math.abs(e-t.z)<=t.rz+2)}function Nl(n,e){let t=1/0;for(let i=1;i<ce.road.length;i++){let[r,o]=ce.road[i-1],[a,s]=ce.road[i],c=a-r,f=s-o,l=Math.min(1,Math.max(0,((n-r)*c+(e-o)*f)/(c*c+f*f)));t=Math.min(t,Math.hypot(n-r-c*l,e-o-f*l))}return t}function Po(n){for(let e=1;e<ce.road.length;e++){let[t,i]=ce.road[e-1],[r,o]=ce.road[e];if(n>=o&&n<=i)return Math.round(t+(r-t)*(i-n)/(i-o))}return ce.road.at(-1)[0]}function ie(n,e){let t=un-n;if(t<0||n<Wi)return!1;let i=162-Math.floor(t*.5)+(t===0?2:t===1?1:0),r=168+Math.floor(t/12)-(t===0?2:0);return e>=i&&e<=r}function Ol(n,e){return!ie(n-1,e)||!ie(n+1,e)||!ie(n,e-1)||!ie(n,e+1)}function kl(n){let e=(t,i,r,o)=>n.set(t+Pe.x,i,r+Pe.z,o);for(let t=Wi-1;t<=un+1;t++)for(let i=144;i<=172;i++){let r=ie(t,i),o=r&&Ol(t,i),a=un-t;if(!r){if(ie(t-1,i)||ie(t+1,i)||ie(t,i-1)||ie(t,i+1)){for(let l of[35,55,60])e(t,l,i,9);for(let l of[36,56])(t+i)%2===0&&e(t,l,i,3)}continue}e(t,25,i,9);let s=(a+8)%7,c=s===0||s===6,f=a<=3||i<=151||i>=165;for(let l=26;l<=61;l++)if(l<=31){let u=!o&&ie(t-3,i)&&ie(t+3,i)&&ie(t,i-3)&&ie(t,i+3),h=o&&(c||l>=30&&(s===1||s===5)||l===31&&(s===2||s===4));if(u){let d=l>=27&&l<=29&&s>=2&&s<=4;e(t,l,i,d?11:l<=29?7:9)}else(h||!f&&o)&&e(t,l,i,9)}else{let u=[35,55,60,61].includes(l),h=u||[32,39,43,47,51].includes(l),d=a<=3?i%2===0:[1,2,4].includes(a%6),p=(l-36)%4,m=o&&d&&!h&&(l<36||p>0);(h||o)&&e(t,l,i,m?11:u||l<36||l>55?9:8),o&&d&&p===0&&l>=36&&l<=52&&(ie(t,i-1)||e(t,l,i-1,9),ie(t,i+1)||e(t,l,i+1,9))}}}function Xi(n,e){let{x:t,z:i,rx:r,rz:o,face:a,style:s,height:c,shop:f,gate:l}=e,u=t+a*r,h=25+c,d=s==="brick"?8:9,p=s==="garden"?3:8;if(l){n.fill(t-r,26,i,t-r,h,i,d),n.fill(t+r,26,i,t+r,h,i,d),n.fill(t-r,h,i,t+r,h,i,p);return}n.fill(t-r,25,i-o,t+r,25,i+o,f?7:9);for(let m of[t-r,t+r])n.fill(m,26,i-o,m,h,i+o,d);for(let m of[i-o,i+o])n.fill(t-r,26,m,t+r,h,m,d);for(let m=30;m<=h-2;m+=4){for(let g=i-o+2;g<=i+o-1;g+=3){for(let y of[t-r,t+r])n.fill(y,m,g,y,m+1,g,11);n.set(u+a,m-1,g,9),f||n.set(u+a,m,g-1,4)}for(let g=t-r+2;g<=t+r-2;g+=3)for(let y of[i-o,i+o])n.fill(g,m,y,g,m+1,y,11)}n.fill(t-r-1,h+1,i-o-1,t+r+1,h+1,i+o+1,9);for(let m=0;m<=Math.min(r,o);m++)n.fill(t-r+m,h+2+m,i-o+m,t+r-m,h+2+m,i+o-m,p);if(n.fill(t-r+2,h+2,i+o-1,t-r+2,h+5,i+o-1,8),f){n.fill(u,26,i-1,u,29,i+1,0);for(let g of[i-3,i+3])n.fill(u,27,g-1,u,28,g+1,11);for(let g=i-o;g<=i+o;g++)for(let y=1;y<=2;y++)n.set(u+a*y,30,g,g%2===0?7:9);let m=t-a*(r-1);n.fill(m,26,i-3,m,27,i+3,7);for(let g of[i-3,i,i+3])n.set(m,28,g,f==="flowers"?5:f==="film"?3:9);n.fill(Math.min(t,t+a),26,i+3,Math.max(t,t+a),26,i+4,7),n.fill(t-r+1,31,i-o+1,t+r-1,31,i+o-1,7)}else{n.fill(u,26,i,u,28,i,4),n.fill(u+a,29,i-2,u+a,29,i+2,9);for(let m of[i-o,i+o])n.fill(u+a*2,26,m,u+a*2,27,m,8);if(s==="garden")for(let m=i-2;m<=i+2;m++)m!==i&&n.set(u+a*2,27,m,5)}}function Lo(n,e,t,i,r,o=0){n.fill(e,26,t,e,25+i,t,4);for(let a=1;a<=3;a++){let s=25+i+Math.floor(a/2),c=e+r*a,f=t+o*a;n.fill(c,s,f,c,s+1,f,4)}n.disc(e+r*2,27+i,t+o*2,4,5),n.disc(e+r,28+i,t+o,5,5),n.disc(e-r,29+i,t-o+1,4,5),n.disc(e+r*2,30+i,t+o*2-1,2,5)}function Do(n){let e=ce.bounds;for(let t=e.minX;t<=e.maxX;t++)for(let i=e.minZ;i<=e.maxZ;i++){if(n.surfaceAt(t,i)<26)continue;let r=Nl(t,i);if(r<=Vi)n.set(t,25,i,3);else{if(n.get(t,25,i)===3)continue;r<=7?n.set(t,25,i,9):t<-288&&Math.abs(i-179)>5&&n.set(t,25,i,1)}}for(let t of To){let{x:i,z:r,rx:o,rz:a,face:s}=t,c=i+s*o;if(t.gate)continue;let f=Po(r);for(let l=Math.min(c,f);l<=Math.max(c,f);l++)for(let u=r-2;u<=r+2;u++)n.get(l,25,u)!==3&&n.set(l,25,u,9)}kl(n);for(let t of To)Xi(n,t);for(let t of Wn)Lo(n,...t);n.fill(-277,25,187,-270,25,192,9),Bl(n)}function Bl(n){let e={set:(t,i,r,o)=>n.set(r,i,t,o),fill:(t,i,r,o,a,s,c)=>n.fill(r,i,t,s,a,o,c)};for(let t of zo){let{x:i,z:r,rx:o,rz:a,face:s}=t,c=r+s*a,f=179-s*5;n.fill(i-2,25,Math.min(c,f),i+2,25,Math.max(c,f),9),Xi(e,{...t,x:r,z:i,rx:a,rz:o})}Fl(n)}function Fl(n){let{minX:e,maxX:t,minZ:i,maxZ:r}=Hn.bounds;n.fill(e,25,i,t,25,r,9),n.fill(-248,25,86,-240,25,154,6),n.fill(-265,25,95,-221,25,98,6),n.fill(-264,25,122,-223,25,125,6),n.fill(-245,25,136,-215,25,140,6);for(let[o,a,s,c,f]of[[-258,91,1,"brick",11],[-233,91,-1,"garden",10],[-258,103,1,"spanish",12],[-232,103,-1,"brick",14],[-257,115,1,"garden",10],[-231,116,-1,"brick",13],[-257,131,1,"brick",13],[-231,131,-1,"spanish",11],[-257,145,1,"garden",11],[-231,145,-1,"brick",15]])Xi(n,{x:o,z:a,rx:6,rz:4,face:s,style:c,height:f});for(let[o,a]of[[e,-249],[-239,t]])n.fill(o,26,r,a,26,r,8);for(let o of[-249,-239])n.fill(o,26,r,o,29,r,9);n.fill(-249,29,r,-239,29,r,8);for(let[o,a]of[[-250,137],[-239,144],[-251,124],[-237,124],[-251,97],[-237,97]])Lo(n,o,a,4,0,1);for(let o of[-250,-238])n.fill(o,25,140,o+1,25,143,1),n.fill(o,26,142,o+1,26,142,7);n.fill(-218,25,137,-215,25,148,9)}var Wn=[[-331,169,5,-1],[-317,197,5,1],[-302,197,5,1],[-290,172,5,1]];for(let n=0;n<12;n++)for(let e of[-1,1]){let t=54+n*8+(e>0?3:0);Wn.push([Po(t)+e*6,t,5+n%3,-e])}for(let n=-272;n<=-221;n+=10)Wn.push([n,173,6,0,1],[n+4,186,5,0,-1]);var wo=(n,e,t)=>(e*256+t)*512+n,Ao=new Set;for(let[n,e,t,i,r=0]of Wn){for(let o=26;o<=25+t;o++)Ao.add(wo(n,o,e));for(let o=1;o<=3;o++){let a=25+t+Math.floor(o/2);for(let s=a;s<=a+1;s++)Ao.add(wo(n+i*o,s,e+r*o))}}var Yi={bounds:{minX:-244,maxX:-215,minZ:215,maxZ:248},arrival:{x:-228.5,y:26,z:219.5,name:"\u590D\u5174\u516C\u56ED \xB7 \u5317\u5165\u53E3",viewTarget:{x:-228.5,y:27,z:231}},signs:[[-228.5,29.5,218,"\u590D\u5174\u516C\u56ED \xB7 \u73AB\u7470\u82B1\u575B"]]},Uo=[["fuxing-middle","\u590D\u5174\u4E2D\u8DEF",-248,209,-138,209,2],["sinan-road","\u601D\u5357\u8DEF",-249,209,-249,298,2],["jinan-road","\u6D4E\u5357\u8DEF",-151,209,-151,298,2],["jianguo-middle","\u5EFA\u56FD\u4E2D\u8DEF",-249,253,-138,253,2],["taikang-road","\u6CF0\u5EB7\u8DEF",-249,298,-151,298,2]];function No(n,e){if(e<202||e>326||n<-258||n>-131)return!1;let t=Math.max(0,Math.floor((e-304)/3));return n>=-258+t&&n<=-131-t}var Hl=[[-195,225,8,7,15,8],[-173,226,8,8,10,9],[-135,227,3,6,13,8],[-192,241,7,5,12,9],[-170,241,8,5,16,8],[-135,242,3,5,11,9],[-233,268,9,6,13,9],[-232,284,9,5,11,8],[-194,267,8,6,12,8],[-174,268,7,7,16,9],[-191,284,10,5,15,9],[-170,284,6,5,11,8],[-135,272,3,8,13,9],[-135,291,3,5,11,8],[-230,311,9,5,12,8],[-190,312,9,5,15,9],[-169,311,8,5,11,8]];function Gl(n,[e,t,i,r,o,a]){let s=e-i,c=e+i,f=t-r,l=t+r,u=25+o;n.fill(s-1,25,f-1,c+1,25,l+1,9);for(let h of[s,c])n.fill(h,26,f,h,u,l,a);for(let h of[f,l])n.fill(s,26,h,c,u,h,a);n.fill(s+1,25,f+1,c-1,25,l-1,7),n.fill(e-1,26,f,e+1,28,f,0),n.fill(e-2,29,f-1,e+2,29,f,9);for(let h=29;h<u-1;h+=4){for(let d of[f,l])for(let p=s+2;p<c-1;p+=3)n.fill(p,h+1,d,p+1,h+2,d,11),n.fill(p-1,h,d+(d===f?-1:1),p+1,h,d+(d===f?-1:1),9);for(let d of[s,c])for(let p=f+2;p<l-1;p+=3)n.fill(d,h+1,p,d,h+2,p,11);n.fill(s+1,h,f+1,c-1,h,l-1,7)}if(n.fill(s-1,u+1,f-1,c+1,u+1,l+1,9),a===8)for(let h=0;h<=3;h++)n.fill(s,u+2+h,f+h,c,u+2+h,l-h,8);else n.fill(s+2,u+2,f+2,c-2,u+2,l-2,3),n.fill(e-1,u+2,t-1,e+1,u+4,t+1,9)}function Oo(n,e,t){n.fill(e,26,t,e,30,t,4),n.disc(e,29,t,2,5),n.disc(e,30,t,3,5),n.disc(e,31,t,2,5)}function Wl(n){let{minX:e,maxX:t,minZ:i,maxZ:r}=Yi.bounds;n.fill(e,25,i,t,25,r,1);for(let o of[e,t])n.fill(o,26,i,o,26,r,5);for(let o of[i,r]){n.fill(e,26,o,-231,26,o,5),n.fill(-226,26,o,t,26,o,5);for(let a of[-231,-226])n.fill(a,26,o,a,28,o,9)}n.fill(-230,25,212,-227,25,250,9),n.fill(e+1,25,230,t-1,25,233,9);for(let o of[220,243])n.fill(e+2,25,o,t-2,25,o+1,6);for(let o of[e+2,t-2])n.fill(o,25,219,o+1,25,244,6);for(let o of[-237,-221])for(let a of[225,238])Vl(n,o,a,o<-229?-1:1);Xl(n,-222,231);for(let[o,a,s]of[[-242,217,6],[-217,217,5],[-242,246,6],[-217,246,5],[-242,231,4],[-216,233,6]])Oo(n,o,a),n.fill(o,31,a,o,25+s,a,4),n.disc(o,26+s,a,3,5),n.disc(o,27+s,a,2,5),n.disc(o-1,25+s,a+1,2.4,5);for(let[o,a]of[[-235,218],[-221,218],[-236,245],[-222,245]])n.disc(o,26,a,1.45,5),n.set(o,27,a,5);for(let[o,a]of[[-238,230],[-237,245],[-224,244],[-219,235]])n.fill(o-1,26,a,o+1,26,a,7)}function Vl(n,e,t,i){for(let r=e-6;r<=e+6;r++)for(let o=t-4;o<=t+4;o++){let a=(r-e)*i/5.5,s=(o-t)/3.75,c=Math.hypot(a,s);if(c>1.12)continue;let f=Math.atan2(s,a),l=.22+(f+Math.PI)*.095,u=c>.87||Math.abs(c-l)<.15;n.set(r,25,o,u?5:c<.16?9:10),c>.87&&c<1&&Math.abs(s)<.45&&Math.abs(a)>.76&&n.set(r,26,o,5)}}function Xl(n,e,t){for(let i=e-3;i<=e+3;i++)for(let r=t-3;r<=t+3;r++){let o=Math.hypot(i-e,r-t);o<=2?n.set(i,25,r,11):o<=2.85&&n.set(i,26,r,9)}n.set(e,26,t,9),n.set(e,27,t,9)}function ko(n){n.fill(-160,25,200,-156,25,206,6),n.fill(-230,25,200,-227,25,206,6);for(let e of Hl)Gl(n,e);Wl(n);for(let[e,t]of[[-202,224],[-163,225],[-202,242],[-158,244],[-223,262],[-201,277],[-161,277],[-242,308],[-202,308]])Oo(n,e,t)}var pe={x:50,z:-21,south:-3,north:-39,y:26,width:5},hn={start:-336,join:-216},Bo=n=>-21+.035*(n-62),Zi=[[-336,-65],[-308,-59],[-280,-64],[-252,-55],[-231,-40],[-216,Bo(-216)]],Fo=n=>n*n*(3-2*n);function Le(n){if(n>=hn.join)return Bo(n);for(let e=1;e<Zi.length;e++){let[t,i]=Zi[e-1],[r,o]=Zi[e];if(n<=r)return i+(o-i)*Fo(Math.max(0,(n-t)/(r-t)))}}var De=n=>6.5+2.5*Fo(Math.max(0,Math.min(1,(n+254)/38))),Re=(n,e)=>n<=88&&Math.abs(e-Le(n))<=De(n);function Ho(n,e,t){return Math.abs(n-pe.x)<=pe.width+2&&t>=pe.north-1&&t<=pe.south+1&&e>=24&&e<=37}function Go(n,e=[],t=-224){for(let s=t;s<=88;s++){let c=Le(s),f=De(s);for(let l=Math.ceil(c-f);l<=Math.floor(c+f);l++)n.fill(s,15,l,s,142,l,0),n.set(s,14,l,6)}for(let s of e)for(let c of s.samples)if(Re(c.x,c.z)&&c.x<pe.x-12)for(let f=-s.width;f<=s.width;f++)for(let l=-s.width;l<=s.width;l++)n.set(Math.round(c.x)+f,25,Math.round(c.z)+l,9);let{x:i,north:r,south:o,width:a}=pe;for(let s=r;s<=o;s++)n.fill(i-a,25,s,i+a,25,s,9),n.fill(i-a,26,s,i+a,36,s,0);for(let s of[r,-21,o])n.fill(i-a,14,s-1,i+a,24,s+1,9);for(let s of[-1,1])for(let c=r;c<=o;c++)n.set(i+s*(a+1),26,c,9)}function qi(n,e){let{rx:t,rz:i,height:r,style:o}=n,a=e-26,s=a>=r-10;if(e<=31)return{rx:t,rz:i,cut:0,shift:0};if(o==="ribbon")return{rx:t-(s?2:1),rz:i,cut:2,shift:0};if(o==="terrace"){let c=s?2:a>=15?1:0;return{rx:t-c,rz:i-c,cut:c+1,shift:0}}return o==="split"?{rx:t-(s?2:1),rz:i-1,cut:1,shift:-1}:o==="fin"?{rx:t-1,rz:i-(s?2:1),cut:0,shift:0}:{rx:t-(s?2:1),rz:i-(s?2:1),cut:1,shift:0}}function Ht(n,e,t){let i=Math.abs(e-n.shift),r=Math.abs(t);return i<=n.rx&&r<=n.rz&&i+r<=n.rx+n.rz-n.cut}function Wo(n,e){let{x:t,z:i,rx:r,rz:o,height:a,style:s}=e,c=25+a;n.fill(t-r,25,i-o,t+r,25,i+o,9);for(let l=26;l<=c;l++){let u=qi(e,l),h=qi(e,l+1);for(let d=-r;d<=r;d++)for(let p=-o;p<=o;p++){if(!Ht(u,d,p))continue;if(l===c||!Ht(h,d,p)){n.set(t+d,l,i+p,9);continue}let m=Math.abs(d-u.shift)===u.rx?p:d;if(!(!Ht(u,d-1,p)||!Ht(u,d+1,p)||!Ht(u,d,p-1)||!Ht(u,d,p+1)))continue;let y=l>=27&&l<=30&&Math.abs(m)>=1&&Math.abs(m)<=3,b=l>=c-2,E=s==="ribbon"&&(l-32)%4===0||s==="terrace"&&(l-32)%5===0,T=s==="frame"&&Math.abs(m)===2||s==="fin"&&m%3===0;n.set(t+d,l,i+p,l<=31?y?11:9:b||T?3:E?9:11)}}let f=qi(e,c);if(n.fill(t+f.shift-2,c+1,i-1,t+f.shift+2,c+2,i+1,3),s==="frame"||s==="ribbon")for(let l of[-1,1]){let u=i+l*(f.rz-1);n.fill(t-2,c+1,u,t+2,c+1,u,9)}}var _t=n=>n-10,Vn=14,Xn={bounds:{minX:-336,maxX:-218,minZ:-90,maxZ:43},temple:{minX:-321,maxX:-288,minZ:_t(-28),maxZ:_t(18)},arrival:{x:-303.5,y:26,z:_t(19.5),name:"\u9759\u5B89\u5BFA \xB7 \u5357\u4EAC\u897F\u8DEF\u5C71\u95E8",viewTarget:{x:-303.5,y:35,z:_t(-9)}},signs:[[-303.5,30.1,_t(17.6),"\u9759\u5B89\u5BFA \xB7 \u5C71\u95E8"],[-270.5,30.1,9.8,"\u4E45\u5149\u767E\u8D27"],[-317.5,30.1,32.2,"\u767E\u4E50\u95E8"],[-253.5,31,5.7,"\u9759\u5B89\u5609\u91CC\u4E2D\u5FC3"],[-298.5,29,31.6,"\u9759\u5B89\u516C\u56ED"]]},Xo=[["jingan-nanjing-west","\u5357\u4EAC\u897F\u8DEF",-331,Vn,-206,Vn,2],["jingan-huashan","\u534E\u5C71\u8DEF",-326,-34,-326,42,2],["jingan-changde","\u5E38\u5FB7\u8DEF",-281,-31,-281,42,2]],Yo=[{id:"shanmen",x:-304,z:16,rx:7,rz:2,roof:33,layers:3,style:"xieshan"},{id:"drum",x:-317,z:10,rx:2,rz:2,roof:33,layers:2,style:"square",upperRoof:38,upperLayers:3},{id:"bell",x:-291,z:10,rx:2,rz:2,roof:33,layers:2,style:"square",upperRoof:38,upperLayers:3},{id:"west-cloister",x:-318,z:-3,rx:1,rz:9,roof:31,layers:2,style:"xieshan",noEaveDetail:!0},{id:"east-cloister",x:-290,z:-3,rx:1,rz:9,roof:31,layers:2,style:"xieshan",noEaveDetail:!0},{id:"mahavira",x:-304,z:-5,rx:9,rz:5,roof:33,layers:3,upper:!0,upperRoof:39,upperLayers:5,style:"wudian"},{id:"dharma",x:-300,z:-21,rx:8,rz:4,roof:33,layers:3,upper:!0,upperRoof:40,upperLayers:4,style:"xieshan"}].map(n=>({...n,z:_t(n.z)})),$i={x:-316,z:_t(-23),firstTier:28,tiers:7},xp=[...Yo.flatMap(({id:n,x:e,z:t,rx:i,rz:r,roof:o,layers:a,style:s,upper:c,upperRoof:f,upperLayers:l,noEaveDetail:u})=>[{id:n,x:e,z:t,y:o,rx:i+1,rz:r+1,layers:a,style:s,chiwen:!u&&s!=="square",eaveDetail:!u},...f?[{id:n+"-upper",x:e,z:t,y:f,rx:s==="square"?i+1:i-(n==="mahavira"?0:1),rz:s==="square"?r+1:r+(n==="mahavira"?1:0),layers:l,style:c?"wudian":s,chiwen:s!=="square",eaveDetail:!0}]:[]]),...Array.from({length:$i.tiers},(n,e)=>{let{x:t,z:i,firstTier:r}=$i,o=e<2?3:2,a=e<3?3:2,s=r+(e<3?e*4:12+(e-3)*3)+a;return{id:"pagoda-"+e,x:t,z:i,y:s,rx:o+1,rz:o+1,layers:2,style:"square",chiwen:!1,eaveDetail:e%2===0&&e<6}})],Yl=[{x:-312,z:-46,rx:7,rz:4,height:43,style:"ribbon"},{x:-271,z:2,rx:4,rz:6,height:10,style:"retail"},{x:-254,z:-3,rx:7,rz:7,height:46,style:"frame"},{x:-236,z:-6,rx:7,rz:6,height:36,style:"terrace"},{x:-237,z:-25,rx:6,rz:5,height:39,style:"fin"},{x:-270,z:-21,rx:5,rz:6,height:28,style:"split"},{x:-318,z:35,rx:3,rz:3,height:10,style:"ballroom"}],Vo=(n,e)=>n.map((t,i)=>[t,e,5+i%2]),Zl=[...Vo([-278,-264,-255,-245,-234,-223,-212],Vn-4),...Vo([-320,-311,-297,-288,-277,-269,-263,-246,-236,-225,-218,-212],Vn+5)],ql=[...Zl,[-311,40,4],[-299,38,5],[-289,38,5]],$l=(n,e,t)=>e>=n.minX&&e<=n.maxX&&t>=n.minZ&&t<=n.maxZ;function Zo(n,e){return n>=-288||n<-336||e<-104||e>43?!1:n>=-336+Math.max(0,Math.floor((-96-e)/2))}var qo=(n,e,t)=>e>=25&&$l(Xn.temple,n,t);function Fe(n,e,t,i,r,o,a,s="xieshan"){for(let f=0;f<a;f++){let l=Math.max(0,r-f),u=Math.max(s==="square"?0:1,o-Math.floor((f+1)*.72));for(let h=e-l;h<=e+l;h++)for(let d=t-u;d<=t+u;d++){let p=h===e-l||h===e+l||d===t-u||d===t+u,m=(h===e-l||h===e+l)&&(d===t-u||d===t+u);n.set(h,i+f,d,f===a-1||m||f===0&&p?7:4)}}n.set(e,i,t,7);let c=Math.max(0,r-(a-1));s==="square"?n.set(e,i+a,t,7):n.fill(e-Math.max(1,c-1),i+a,t,e+Math.max(1,c-1),i+a,t,7)}function Jl(n,e){let{id:t,x:i,z:r,rx:o,rz:a,roof:s,layers:c,style:f,upperRoof:l,upperLayers:u}=e,h=i-o,d=i+o,p=r-a,m=r+a;if(n.fill(h,25,p,d,25,m,9),t==="shanmen"){n.fill(h,26,p,d,29,m,9);for(let g of[0,-4,4])n.fill(i+g-1,26,p,i+g+1,28,m,0),g!==0&&n.fill(i+g-1,26,r,i+g+1,28,r,8);n.fill(h+1,30,p+1,d-1,32,m-1,8);for(let g=h+1;g<=d-1;g+=2)for(let y of[p,m])n.fill(g,30,y,g,32,y,4);Fe(n,i,r,s,o+1,a+1,c,f);return}if(t==="bell"||t==="drum"){n.fill(h,26,p,d,29,m,9),n.fill(i-1,30,r-1,i+1,32,r+1,8),Fe(n,i,r,s,o+1,a+1,c,"square");for(let g of[i-1,i+1])for(let y of[r-1,r+1])n.fill(g,35,y,g,37,y,4);Fe(n,i,r,l,o+1,a+1,u,"square");return}if(t==="west-cloister"||t==="east-cloister"){let g=t==="west-cloister"?1:-1;n.fill(h,26,p,d,30,m,8);for(let y=p;y<=m;y+=3)n.fill(i+g,26,y,i+g,30,y,4);Fe(n,i,r,s,o+1,a+1,c,f);return}if(t==="mahavira"){n.fill(h-1,26,p-1,d+1,27,m+1,9),n.fill(h+1,28,p+1,i-2,32,m-1,8),n.fill(i+2,28,p+1,d-1,32,m-1,8),n.fill(i-2,28,p+1,i+2,32,p+1,8),n.fill(i-2,32,m-1,i+2,32,m-1,4);for(let b=h;b<=d;b+=3)if(b!==i)for(let E of[p,m])n.fill(b,28,E,b,32,E,4);n.fill(i-1,26,p-1,i+1,28,m+1,0),Fe(n,i,r,s,o+1,a+1,c,"wudian");let g=o-2,y=a-1;n.fill(i-g,36,r-y,i+g,38,r+y,8);for(let b=i-g;b<=i+g;b+=3)n.fill(b,36,r+y,b,38,r+y,4);Fe(n,i,r,l,g+2,y+2,u,"wudian");return}if(t==="dharma"){n.fill(h,26,p,d,27,m,9),n.fill(h+1,28,p+1,d-1,32,m-1,8),n.fill(-305,26,p+1,-303,28,m+1,0),Fe(n,i,r,s,o+1,a+1,c,"xieshan");let g=o-3,y=a-2;n.fill(i-g,36,r-y,i+g,39,r+y,8),Fe(n,i,r,l,g+2,y+2,u,"wudian")}}function jl(n,{x:e,z:t,firstTier:i,tiers:r}){n.fill(e-3,26,t-3,e+3,27,t+3,9);let o=i;for(let a=0;a<r;a++){let s=a<2?3:2,c=a<3?3:2;n.fill(e-s,o,t-s,e+s,o+c-1,t+s,8);let f=o+c;Fe(n,e,t,f,s+1,s+1,2,"square"),o+=c+1}n.fill(e-2,o,t-2,e+2,o+1,t+2,7),n.fill(e,o+2,t,e,o+6,t,7)}function Kl(n,e,t,i){n.fill(e,26,t,e,25+i,t,4);for(let r of[1,2])for(let o of[-1,1])n.set(e+o*r,24+i+r,t,4);n.disc(e,25+i,t,2,5),n.disc(e,26+i,t,3,5),n.disc(e,27+i,t,2,5),n.set(e,25+i,t,4)}function $o(n,{x:e,z:t,rx:i,rz:r},o){for(let a=e-i-1;a<=e+i+1;a++)for(let s=t-r-1;s<=t+r+1;s++)if(!n.get(a,25,s)||Re(a,s)||n.get(a,26,s)||n.get(a,28,s)||o(a,s))return!1;return!0}function Jo(n,{x:e,z:t,rx:i,rz:r,height:o,style:a}){let s=25+o;n.fill(e-i,25,t-r,e+i,25,t+r,9);for(let c=26;c<=s;c++){let f=i,l=r,u=c===29||c===s;for(let h=e-f;h<=e+f;h++)for(let d of[t-l,t+l]){let p=c>=28&&!u&&h>e-f&&h<e+f&&(h-e+f)%3!==0;n.set(h,c,d,p?11:a==="ballroom"?8:9)}for(let h=t-l+1;h<t+l;h++)for(let d of[e-f,e+f])n.set(d,c,h,!u&&c>=30&&(h-t+l)%3!==0?11:9);(c===s||c===29)&&n.fill(e-f+1,c,t-l+1,e+f-1,c,t+l-1,9)}if(n.fill(e-2,s+1,t-1,e+2,s+2,t+1,3),a==="retail"||a==="ballroom"){let c=a==="ballroom"?-1:1,f=t+c*r;n.fill(e-2,26,f,e+2,28,f,0),n.fill(e-i,30,f+c,e+i,30,f+c,9)}}function jo(n,e){let t=Xn.temple;n.fill(t.minX,25,t.minZ,t.maxX,25,t.maxZ+1,9);for(let o of[t.minX,t.maxX])n.fill(o,26,t.minZ,o,29,t.maxZ-1,8);n.fill(t.minX,26,t.minZ,t.maxX,29,t.minZ,8);for(let o of Yo)Jl(n,o);jl(n,$i);let i=-290,r=7;n.fill(i-1,26,r-1,i+1,27,r+1,9),n.fill(i,28,r,i,40,r,9),n.set(i,41,r,7),n.fill(-314,25,30,-287,25,42,1),n.fill(-308,25,30,-304,25,42,9),n.fill(-311,25,35,-289,25,37,6);for(let[o,a,s]of ql)Kl(n,o,a,s);for(let o of Yl)$o(n,o,e)&&(o.height>20?Wo(n,o):Jo(n,o))}function Ko(n,e){for(let r=hn.start;r<=-232;r++){let o=Le(r),a=De(r);for(let s of[-1,1]){let c=s<0?Math.ceil(o-a)-1:Math.floor(o+a)+1;n.fill(r,19,c,r,24,c,9);for(let f=0;f<3;f++)n.set(r,25,c+s*f,9)}}let t=-84,i=-35;n.fill(-328,25,t,-324,25,i,9);for(let r of[-1,1]){let a=Math.round(Le(-326)+r*(De(-326)+2));n.fill(-328,19,a,-324,24,a,9)}for(let r of[-328,-324])for(let o=t;o<=i;o++)Re(r,o)&&n.set(r,26,o,9);for(let r of[-310,-291,-272,-252,-234])for(let o of[-1,1]){let c=[];for(let h=r-4-1;h<=r+4+1;h++)c.push(Le(h)+o*De(h));let f=o<0?Math.floor(Math.min(...c)):Math.ceil(Math.max(...c)),u={...r===-234&&o===-1?{x:-262,z:-90}:{x:r,z:f+o*7},rx:4,rz:3,height:10+(r+336)%7,style:"frame"};$o(n,u,e)&&Jo(n,u)}}var Ql=-288,re={min:-336,minZ:-224,max:400},N=56,R={jinmao:{x:191.5,z:78.5,top:99},swfc:{x:217.5,z:90.5,top:112},shanghai:{x:189.5,z:106.5,top:136}},U={x:126,z:42,top:108},dn={dx:35,dz:280},I=n=>n<0?136.125+1.05*Math.min(-n,64)+.42*Math.max(0,-n-64):n<=124?108+50*((n-48)/64)**2:108+50*(76/64)**2+(n-124)*.55,Yn=n=>I(n)-18-N,pn=n=>I(n)+9,Z={x:Math.round(I(-66)-122),z:-66,top:83},ji=(n,e)=>n>=Yn(e)&&n<=pn(e),Ki=-150;function Qo(n,e,t){let i=Ki+Math.round(2*Math.sin(n*.037));return e>=i?t:Math.min(t,Math.max(9,25+(e-i)*2))}function es(n,e,t){if(Math.hypot(n-88,e-332)<65&&(t=Math.max(t,25-Math.floor(Math.max(0,Math.hypot(n-88,e-332)-59)*2))),n>=254&&n<=266&&e>=219&&e<=236)return t;if(No(n,e))return 25;if(n<hn.join&&e>=-74&&e<=-21&&Re(n,e))return 14;if(Zo(n,e))return 25;if(e>=re.minZ&&e<=244){let i=n-I(e);if(ji(n,e))return 7+Math.floor(Math.abs((i+N/2+4.5)/(13.5+N/2))*5);if(Io(n,e)||n>=Ql&&n<Yn(e)-1&&e<=242&&(e<202||n>=102-N)||i>10&&n<(e<0?re.max:317)&&e<=234)return 25}return t}var St=(n,e,t,i=2)=>({id:n,name:e,points:t,width:i}),it=[St("nanpu","\u5357\u6D66\u98CE\u683C\u659C\u62C9\u6865",[[176-N,190,26],[176-N,206,26],[192-N,206,26],[212,206,31],[255,206,31],[275,206,26],[282,206,26]],3),St("city","\u9646\u5BB6\u5634\u6EE8\u6C5F\u6B65\u9053",[[124,54,26],[139,54,26],[139,110,26],[183,122,26],[215,174,26]]),St("mountain","\u5357\u90E8\u5C71\u5C9B\u6865",[[321,348,26],[313,360,26],[298,366,30],[le.mountain.arrival.x,le.mountain.arrival.z,34]]),St("forest","\u7FE1\u7FE0\u8DE8\u6D77\u6865",[[305,342,26],[289,342,26],[279,342,28],[250,343,31],[le.forest.arrival.x,le.forest.arrival.z,35]]),St("sand","\u91D1\u6C99\u8DE8\u6D77\u6865",[[30,190,26],[30,204,26],[65,210,28],[65,230,29]]),St("home","\u751F\u6D3B\u5C9B\u8FDE\u63A5\u6865",[[65,230,29],[50,257,29],[45,285,26],[45,329,26],[75,329,26]]),St("outer","\u8FDC\u5C9B\u8FDE\u63A5\u6865",[[346,349,26],[346,355,26],[360,367,29],[le.outer.arrival.x,le.outer.arrival.z,30]])];function ts(n){let e=[];for(let t=1;t<n.points.length;t++){let[i,r,o]=n.points[t-1],[a,s,c]=n.points[t],f=Math.max(Math.abs(a-i),Math.abs(s-r))*2;for(let l=t===1?0:1;l<=f;l++){let u=l/f;e.push({x:Math.round(i+(a-i)*u),z:Math.round(r+(s-r)*u),y:Math.round(o+(c-o)*u)})}}return e}function ns(n,e,t){return e>=10&&e<=59&&t>=200&&t<=212&&Hi.some(i=>Math.abs(n-i)<=1)||e>=25&&Object.values(R).some(i=>Math.abs(n+.5-i.x)<=12&&Math.abs(t+.5-i.z)<=13)?!0:it.some(i=>i.samples.some(r=>Math.abs(n-r.x)<=i.width&&Math.abs(t-r.z)<=i.width&&e>=r.y-1&&e<=r.y+2))}for(let n of it)n.samples=ts(n);function ec(n,e,t){return{set:(i,r,o,a)=>n.set(i+e,r,o+t,a),fill:(i,r,o,a,s,c,f)=>n.fill(i+e,r,o+t,a+e,s,c+t,f),disc:(i,r,o,a,s)=>n.disc(i+e,r,o+t,a,s)}}function tc(n){let e=(t,i,r,o)=>n.set(Math.floor(R.swfc.x)+r-71,i,Math.floor(R.swfc.z)-t+145,o);return{set:e,fill:(t,i,r,o,a,s,c)=>{for(let f=t;f<=o;f++)for(let l=i;l<=a;l++)for(let u=r;u<=s;u++)e(f,l,u,c)}}}function Ji(n,e,t,i=10){for(let r=-i;r<=i;r++)for(let o=-i;o<=i;o++){let a=e+r,s=t+o;a>I(s)+9&&(n.fill(a,15,s,a,24,s,3),n.set(a,25,s,9))}}function is(n){n.fill(110,23,116,124,28,121,0),n.fill(107,24,117,109,28,119,0),n.fill(104,25,117,106,28,119,0);for(let e=re.minZ;e<=236;e++)for(let t=Math.ceil(Yn(e));t<=pn(e);t++)n.fill(t,18,e,t,25,e,0);Ji(n,R.jinmao.x-.5,R.jinmao.z-.5),Ji(n,R.swfc.x-.5,R.swfc.z-.5,11);{let e=ec(arguments[0],R.jinmao.x-123.5,R.jinmao.z-62.5),t={x:123.5,z:62.5};for(let i=26;i<99;i++){let r=(i-26)/73,o=i%9===7||i%9===8,a=8-Math.floor(r*8)*.75+(o?1:0);for(let s=115;s<=131;s++)for(let c=54;c<=70;c++){let f=Math.abs(s+.5-t.x),l=Math.abs(c+.5-t.z),u=Math.max(f,l)<=a&&f+l<=a*1.45,h=Math.max(f,l)>=a-1||f+l>=a*1.45-1.4;u&&(h||o)&&e.set(s,i,c,o||f===l?9:11)}}e.fill(121,26,67,125,31,72,0),e.fill(122,25,69,124,25,72,12),e.disc(123,90,62,4,9),e.fill(121,91,60,125,94,64,0),e.fill(122,90,61,124,90,63,12),e.fill(123,96,62,123,99,62,9);for(let i=91;i<=94;i++)for(let r=-3;r<=3;r++)for(let o=-3;o<=3;o++)Math.abs(r)+Math.abs(o)<=5&&(Math.abs(r)===3||Math.abs(o)===3||Math.abs(r)+Math.abs(o)===5)&&e.set(123+r,i,62+o,r===0||o===0?9:11);e.fill(120,95,59,126,99,65,0);for(let i=95;i<=99;i++)e.disc(123,i,62,Math.max(.5,3.7-(i-95)*.8),9)}{let e=tc(arguments[0]),t={x:145.5,z:71.5};for(let i=26;i<=111;i++){let r=(i-26)/85,o=9-Math.floor(r*4),a=7-Math.floor(r*4);for(let s=136;s<=154;s++)for(let c=64;c<=78;c++){let f=Math.abs(s+.5-t.x),l=Math.abs(c+.5-t.z);f>o||l>a||i>=96&&i<=107&&f<=4.2+(i-96)*.11||(f>=o-1||l>=a-1||i%12===1||i===95||i>=108)&&e.set(s,i,c,f>=o-1||i>=108?9:11)}}e.fill(143,26,77,147,31,83,0),e.fill(144,25,80,146,25,84,12),e.fill(142,95,69,148,95,73,9)}for(let e=64;e<=112;e++){let t=Math.floor(Yn(e)-2);for(let i=t-3;i<=t-1;i++)n.set(i,25,e,9),n.fill(i,26,e,i,28,e,0);e%12===4&&(n.fill(t-1,26,e,t-1,28,e,9),n.set(t-1,29,e,12))}n.fill(50-N,25,76,57-N,25,81,1),n.fill(50-N,26,76,57-N,29,81,0);for(let e of Object.values(R))Ji(n,e.x-.5,e.z-.5,13)}function rs(n,e=()=>!1){for(let t of it){let i=ts(t);if(t.samples=i,t.id==="nanpu"){for(let r=117;r<=282;r++)for(let o=187;o<=209;o++){let a=Gi(r+.5,o+.5);if(a===null)continue;let s=Math.floor(a+1e-6)-1;n.fill(r,s+1,o,r,Math.min(143,s+25),o,0),n.set(r,s,o,9)}continue}for(let r of i)for(let o=-t.width;o<=t.width;o++)for(let a=-t.width;a<=t.width;a++)n.fill(r.x+o,r.y,r.z+a,r.x+o,r.y+2,r.z+a,0),n.set(r.x+o,r.y-1,r.z+a,t.id==="nanpu"?9:7);for(let r=10;r<i.length-10;r+=28){let o=i[r],a=i[Math.min(r+2,i.length-1)],s=Math.abs(a.x-o.x)>=Math.abs(a.z-o.z);for(let c of[-1,1]){let f=o.x+(s?0:c*(t.width+1)),l=o.z+(s?c*(t.width+1):0);e(f,l)||it.some(u=>u.samples.some(h=>Math.abs(f-h.x)<=u.width&&Math.abs(l-h.z)<=u.width))||(n.fill(f,Math.min(n.surfaceAt(f,l),o.y-1),l,f,o.y-1,l,9),n.set(f,o.y,l,9),n.set(f,o.y+1,l,12))}}}for(let t of Hi){for(let i of Fn){let r=Math.min(25,n.surfaceAt(t,i)-1);n.fill(t-1,r,i-1,t+1,59,i+1,9),n.fill(t,49,i,t,58,i,10)}n.fill(t-1,55,Fn[0],t+1,57,Fn[1],9)}}var Qi={x:U.x,z:U.z,y:70,radius:4.25,arrival:{x:U.x+.1,y:70,z:U.z-.7},exit:{x:U.x+.1,y:70,z:U.z-.7},snacks:{x:U.x+2.3,y:70,z:U.z+1.8},crystal:{x:U.x-2.1,y:71.5,z:U.z+1.3}};function os(n){n.fill(U.x-1,69,48,U.x+1,72,50,0);for(let e=U.x-5;e<=U.x+5;e++)for(let t=U.z-5;t<=U.z+5;t++){let i=Math.hypot(e-U.x,t-U.z);if(i<=4.6)for(let r=70;r<=71;r++)n.set(e,r,t,0);if(i<=3.2&&n.set(e,72,t,0),i<=3.8)for(let r=68;r<=69;r++)n.set(e,r,t,0)}n.fill(U.x-1,68,U.z-1,U.x+1,69,U.z+1,9)}var nc={office:{id:"towerOffice",name:"\u529E\u516C\u4F53\u9A8C\u5C42",y:46},books:{id:"duoyun",name:"52F \xB7 \u6735\u4E91\u4E66\u9662",y:66}},zp={x:R.shanghai.x,y:26,z:R.shanghai.z-3},Ip={id:"shanghai-tower-office",name:"\u4E0A\u6D77\u4E2D\u5FC3 \xB7 \u529E\u516C\u5C42",x:R.shanghai.x,y:26,z:R.shanghai.z+4.5},Pp=[{x:R.shanghai.x-3.1,y:46,z:R.shanghai.z-1.7},{x:R.shanghai.x+3.1,y:46,z:R.shanghai.z-1.7}];function ss(n,e){for(let t of Object.values(nc))for(let i=178;i<=201;i++)for(let r=95;r<=118;r++){let o=i+.5-R.shanghai.x,a=r+.5-R.shanghai.z,s=Math.hypot(o,a),c=Math.atan2(a,o),f=e(t.y+2,c)-.5;s<=f+.1&&(n.set(i,t.y-1,r,9),n.set(i,t.y+5,r,9));for(let l=t.y;l<t.y+5;l++)s<=e(l,c)+.5&&n.set(i,l,r,0)}for(let t=184;t<=195;t++)for(let i=101;i<=117;i++)Math.hypot(t+.5-R.shanghai.x,i+.5-R.shanghai.z)<6&&(n.fill(t,26,i,t,31,i,0),n.set(t,25,i,9));n.fill(187,26,110,191,30,118,0),n.fill(187,25,110,191,25,118,9)}var ic=[...[-18,-14,3,6].map(n=>({x:n,z:60.8})),...[-16,-9,-2,5].map(n=>({x:n,z:71.2}))];function rc(n){let e=2166136261;for(let t of n)e=Math.imul(e^t.charCodeAt(0),16777619);return e>>>0}var oc=["lane","warehouse","terrace","courtyard","deco"],Zn=["slab","setback","chamfer","split","lantern","slope"],as=["#497c94","#83a6b8","#527b80","#a3b1be","#546c86","#b7c3ca"],ls=["#d5d3c9","#adb3b9","#a59787","#e3daca","#b5b0aa","#b97f68"],sc={"ifc-north":"chamfer","ifc-south":"chamfer","boc-pudong":"slope",aurora:"slab","shangrila-river":"terrace","shangrila-grand":"setback","bank-shanghai":"lantern",stock:"split"},ac={"ifc-north":"#82a4b3","ifc-south":"#82a4b3","boc-pudong":"#557e89","shangrila-river":"#c4c9c9","shangrila-grand":"#b5bdc2",magnolia:"#acc2cf"};function $n(n){let e=rc(n.id),t=/back|infill|front/.test(n.id),i=n.bank==="west"&&t,r=I(n.z)-N-n.x,o=i?r>145&&e%5<2:n.bank==="east"&&!["convention","mall"].includes(n.kind)||n.kind==="glass",a=i&&r>100?["terrace","courtyard","deco"]:oc,s=n.form??sc[n.id]??(t?o?Zn[e%Zn.length]:a[e%a.length]:o?Zn[e%Zn.length]:"landmark"),c=n.bank==="east"&&t&&n.x<213&&n.z<70,f=n.district==="historic-block"?n.h:i?r<100?8+e%8:r<145?14+e%12:o?28+e%15:17+e%14:c?Math.min(n.h,34+e%5):n.h,l=s==="lane"?Math.min(f,7+e%4):s==="warehouse"?Math.min(f,10+e%5):f;return{seed:e,form:s,modern:o,height:l,wall:o?n.kind==="hotel"?9:11:s==="warehouse"||s==="lane"?8:[9,3,6][e%3],trim:o&&e%3===0?3:9,roof:s==="lane"?4:s==="warehouse"?8:3,color:ac[n.id]??(n.kind==="gold"?"#b59c54":o?as[(e>>>8)%as.length]:ls[e%ls.length]),floor:o?4+(e>>>6)%3:3,spacing:s==="warehouse"?4:o?2+(e>>>2)%2:3}}function mn(n,e,t){let i=n.rx,r=n.rz,o=0,a=!1,s=t/e.height;if(t>=5){if(e.form==="slab"&&(e.seed%2?i=Math.max(2,i-2):r=Math.max(2,r-2)),e.form==="setback"||e.form==="deco"||e.form==="terrace"){let c=s>.82?2:s>.58?1:0;i=Math.max(2,i-c),r=Math.max(2,r-c)}(e.form==="chamfer"||e.form==="lantern")&&(o=Math.min(2,i-1,r-1)),e.form==="split"&&(a=!0),e.form==="slope"&&s>.68&&(i=Math.max(2,i-Math.floor((s-.68)*10)))}return{rx:i,rz:r,cut:o,notch:a}}function qn(n,e,t){return Math.abs(e)<=n.rx&&Math.abs(t)<=n.rz&&Math.abs(e)+Math.abs(t)<=n.rx+n.rz-n.cut&&!(n.notch&&Math.abs(e)<=1&&t>=n.rz-1)}function cs(n,e,t){let{x:i,z:r}=e;for(let s=0;s<t.height;s++){let c=mn(e,t,s),f=mn(e,t,s+1),l=26+s;for(let u=-c.rx;u<=c.rx;u++)for(let h=-c.rz;h<=c.rz;h++){if(!qn(c,u,h))continue;if(![[1,0],[-1,0],[0,1],[0,-1]].some(([b,E])=>!qn(c,u+b,h+E))){qn(f,u,h)||n.set(i+u,l,r+h,t.trim);continue}let p=Math.abs(u)===c.rx?h:u,m=s%t.floor>=1&&s%t.floor<=2&&(p+t.seed)%t.spacing===0,g=p%4===0,y=s%t.floor===0;n.set(i+u,l,r+h,t.modern?s<5||g||y?t.trim:t.wall:m?11:y&&t.form!=="lane"?t.trim:t.wall)}}let o=mn(e,t,t.height-1),a=26+t.height;for(let s=-o.rx;s<=o.rx;s++)for(let c=-o.rz;c<=o.rz;c++)qn(o,s,c)&&n.set(i+s,a,r+c,t.roof);if(t.form==="lane"||t.form==="warehouse"){let s=t.seed%2===0,c=s?o.rz:o.rx;for(let f=0;f<=c;f++)for(let l=-o.rx;l<=o.rx;l++)for(let u=-o.rz;u<=o.rz;u++)Math.abs(s?u:l)<=c-f&&n.set(i+l,a+f,r+u,t.roof);n.fill(i+o.rx-1,a+1,r-o.rz+1,i+o.rx-1,a+4,r-o.rz+1,8)}else if(t.form==="deco"||t.form==="lantern")n.fill(i-1,a+1,r-1,i+1,a+4,r+1,t.trim),n.set(i,a+5,r,9);else if(n.fill(i-1,a+1,r-1,i+1,a+2,r+1,3),t.form==="terrace"||t.form==="courtyard")for(let s of[-o.rx+1,o.rx-1])n.fill(i+s,a+1,r-o.rz+1,i+s,a+1,r+o.rz-1,5);t.form==="courtyard"&&o.rx>=4&&o.rz>=4&&n.fill(i-1,a,r-1,i+1,a+1,r+1,11)}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var fs=0,us=1,hs=2,ds=3,ps=4,ms=5,gs=6,ys=7;var ks=300;var fr=1e3,_n=1001,xs=1002;var Bs=1006;var ci=1008;var cc=1009;var fc=1015;var uc=1023;var oi=2300,ur=2301,er=2302,Ms=2400,bs=2401,_s=2402;var Cr="",W="srgb",Fs="srgb-linear",Hs="linear",hr="srgb";var dr=35044;var Jn=2e3,Ss=2001,Sn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let o=r.indexOf(t);o!==-1&&r.splice(o,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let o=0,a=r.length;o<a;o++)r[o].call(this,e);e.target=null}}},te=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Bp=Math.PI/180,Fp=180/Math.PI;function fi(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(te[n&255]+te[n>>8&255]+te[n>>16&255]+te[n>>24&255]+"-"+te[e&255]+te[e>>8&255]+"-"+te[e>>16&15|64]+te[e>>24&255]+"-"+te[t&63|128]+te[t>>8&255]+"-"+te[t>>16&255]+te[t>>24&255]+te[i&255]+te[i>>8&255]+te[i>>16&255]+te[i>>24&255]).toLowerCase()}function he(n,e,t){return Math.max(e,Math.min(t,n))}function hc(n,e){return(n%e+e)%e}function tr(n,e,t){return(1-t)*n+t*e}function gn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function fe(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var oe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(he(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),o=this.x-e.x,a=this.y-e.y;return this.x=o*i-a*r+e.x,this.y=o*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},z=class n{constructor(e,t,i,r,o,a,s,c,f){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,o,a,s,c,f)}set(e,t,i,r,o,a,s,c,f){let l=this.elements;return l[0]=e,l[1]=r,l[2]=s,l[3]=t,l[4]=o,l[5]=c,l[6]=i,l[7]=a,l[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,o=this.elements,a=i[0],s=i[3],c=i[6],f=i[1],l=i[4],u=i[7],h=i[2],d=i[5],p=i[8],m=r[0],g=r[3],y=r[6],b=r[1],E=r[4],T=r[7],v=r[2],C=r[5],w=r[8];return o[0]=a*m+s*b+c*v,o[3]=a*g+s*E+c*C,o[6]=a*y+s*T+c*w,o[1]=f*m+l*b+u*v,o[4]=f*g+l*E+u*C,o[7]=f*y+l*T+u*w,o[2]=h*m+d*b+p*v,o[5]=h*g+d*E+p*C,o[8]=h*y+d*T+p*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],o=e[3],a=e[4],s=e[5],c=e[6],f=e[7],l=e[8];return t*a*l-t*s*f-i*o*l+i*s*c+r*o*f-r*a*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],o=e[3],a=e[4],s=e[5],c=e[6],f=e[7],l=e[8],u=l*a-s*f,h=s*c-l*o,d=f*o-a*c,p=t*u+i*h+r*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*f-l*i)*m,e[2]=(s*i-r*a)*m,e[3]=h*m,e[4]=(l*t-r*c)*m,e[5]=(r*o-s*t)*m,e[6]=d*m,e[7]=(i*c-f*t)*m,e[8]=(a*t-i*o)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,o,a,s){let c=Math.cos(o),f=Math.sin(o);return this.set(i*c,i*f,-i*(c*a+f*s)+a+e,-r*f,r*c,-r*(-f*a+c*s)+s+t,0,0,1),this}scale(e,t){return this.premultiply(nr.makeScale(e,t)),this}rotate(e){return this.premultiply(nr.makeRotation(-e)),this}translate(e,t){return this.premultiply(nr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},nr=new z;function dc(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function vs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}var ve={enabled:!0,workingColorSpace:Fs,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===hr&&(n.r=We(n.r),n.g=We(n.g),n.b=We(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===hr&&(n.r=jt(n.r),n.g=jt(n.g),n.b=jt(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Cr?Hs:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function We(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function jt(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Es=[.64,.33,.3,.6,.15,.06],Ts=[.2126,.7152,.0722],Rs=[.3127,.329],ws=new z().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),As=new z().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ve.define({[Fs]:{primaries:Es,whitePoint:Rs,transfer:Hs,toXYZ:ws,fromXYZ:As,luminanceCoefficients:Ts,workingColorSpaceConfig:{unpackColorSpace:W},outputColorSpaceConfig:{drawingBufferColorSpace:W}},[W]:{primaries:Es,whitePoint:Rs,transfer:hr,toXYZ:ws,fromXYZ:As,luminanceCoefficients:Ts,outputColorSpaceConfig:{drawingBufferColorSpace:W}}});var Gt,pr=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Gt===void 0&&(Gt=vs("canvas")),Gt.width=e.width,Gt.height=e.height;let i=Gt.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Gt}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=vs("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),o=r.data;for(let a=0;a<o.length;a++)o[a]=We(o[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(We(t[i]/255)*255):t[i]=We(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},pc=0,mr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:pc++}),this.uuid=fi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let o;if(Array.isArray(r)){o=[];for(let a=0,s=r.length;a<s;a++)r[a].isDataTexture?o.push(ir(r[a].image)):o.push(ir(r[a]))}else o=ir(r);i.url=o}return t||(e.images[this.uuid]=i),i}};function ir(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?pr.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var mc=0,vn=class n extends Sn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=_n,r=_n,o=Bs,a=ci,s=uc,c=cc,f=n.DEFAULT_ANISOTROPY,l=Cr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mc++}),this.uuid=fi(),this.name="",this.source=new mr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=o,this.minFilter=a,this.anisotropy=f,this.format=s,this.internalFormat=null,this.type=c,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new z,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ks)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fr:e.x=e.x-Math.floor(e.x);break;case _n:e.x=e.x<0?0:1;break;case xs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case fr:e.y=e.y-Math.floor(e.y);break;case _n:e.y=e.y<0?0:1;break;case xs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=ks;vn.DEFAULT_ANISOTROPY=1;var Ve=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,o,a,s){let c=i[r+0],f=i[r+1],l=i[r+2],u=i[r+3],h=o[a+0],d=o[a+1],p=o[a+2],m=o[a+3];if(s===0){e[t+0]=c,e[t+1]=f,e[t+2]=l,e[t+3]=u;return}if(s===1){e[t+0]=h,e[t+1]=d,e[t+2]=p,e[t+3]=m;return}if(u!==m||c!==h||f!==d||l!==p){let g=1-s,y=c*h+f*d+l*p+u*m,b=y>=0?1:-1,E=1-y*y;if(E>Number.EPSILON){let v=Math.sqrt(E),C=Math.atan2(v,y*b);g=Math.sin(g*C)/v,s=Math.sin(s*C)/v}let T=s*b;if(c=c*g+h*T,f=f*g+d*T,l=l*g+p*T,u=u*g+m*T,g===1-s){let v=1/Math.sqrt(c*c+f*f+l*l+u*u);c*=v,f*=v,l*=v,u*=v}}e[t]=c,e[t+1]=f,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,o,a){let s=i[r],c=i[r+1],f=i[r+2],l=i[r+3],u=o[a],h=o[a+1],d=o[a+2],p=o[a+3];return e[t]=s*p+l*u+c*d-f*h,e[t+1]=c*p+l*h+f*u-s*d,e[t+2]=f*p+l*d+s*h-c*u,e[t+3]=l*p-s*u-c*h-f*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,o=e._z,a=e._order,s=Math.cos,c=Math.sin,f=s(i/2),l=s(r/2),u=s(o/2),h=c(i/2),d=c(r/2),p=c(o/2);switch(a){case"XYZ":this._x=h*l*u+f*d*p,this._y=f*d*u-h*l*p,this._z=f*l*p+h*d*u,this._w=f*l*u-h*d*p;break;case"YXZ":this._x=h*l*u+f*d*p,this._y=f*d*u-h*l*p,this._z=f*l*p-h*d*u,this._w=f*l*u+h*d*p;break;case"ZXY":this._x=h*l*u-f*d*p,this._y=f*d*u+h*l*p,this._z=f*l*p+h*d*u,this._w=f*l*u-h*d*p;break;case"ZYX":this._x=h*l*u-f*d*p,this._y=f*d*u+h*l*p,this._z=f*l*p-h*d*u,this._w=f*l*u+h*d*p;break;case"YZX":this._x=h*l*u+f*d*p,this._y=f*d*u+h*l*p,this._z=f*l*p-h*d*u,this._w=f*l*u-h*d*p;break;case"XZY":this._x=h*l*u-f*d*p,this._y=f*d*u-h*l*p,this._z=f*l*p+h*d*u,this._w=f*l*u+h*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],o=t[8],a=t[1],s=t[5],c=t[9],f=t[2],l=t[6],u=t[10],h=i+s+u;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(l-c)*d,this._y=(o-f)*d,this._z=(a-r)*d}else if(i>s&&i>u){let d=2*Math.sqrt(1+i-s-u);this._w=(l-c)/d,this._x=.25*d,this._y=(r+a)/d,this._z=(o+f)/d}else if(s>u){let d=2*Math.sqrt(1+s-i-u);this._w=(o-f)/d,this._x=(r+a)/d,this._y=.25*d,this._z=(c+l)/d}else{let d=2*Math.sqrt(1+u-i-s);this._w=(a-r)/d,this._x=(o+f)/d,this._y=(c+l)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(he(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,o=e._z,a=e._w,s=t._x,c=t._y,f=t._z,l=t._w;return this._x=i*l+a*s+r*f-o*c,this._y=r*l+a*c+o*s-i*f,this._z=o*l+a*f+i*c-r*s,this._w=a*l-i*s-r*c-o*f,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,o=this._z,a=this._w,s=a*e._w+i*e._x+r*e._y+o*e._z;if(s<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,s=-s):this.copy(e),s>=1)return this._w=a,this._x=i,this._y=r,this._z=o,this;let c=1-s*s;if(c<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*i+t*this._x,this._y=d*r+t*this._y,this._z=d*o+t*this._z,this.normalize(),this}let f=Math.sqrt(c),l=Math.atan2(f,s),u=Math.sin((1-t)*l)/f,h=Math.sin(t*l)/f;return this._w=a*u+this._w*h,this._x=i*u+this._x*h,this._y=r*u+this._y*h,this._z=o*u+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},x=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Cs.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Cs.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,o=e.elements;return this.x=o[0]*t+o[3]*i+o[6]*r,this.y=o[1]*t+o[4]*i+o[7]*r,this.z=o[2]*t+o[5]*i+o[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,o=e.elements,a=1/(o[3]*t+o[7]*i+o[11]*r+o[15]);return this.x=(o[0]*t+o[4]*i+o[8]*r+o[12])*a,this.y=(o[1]*t+o[5]*i+o[9]*r+o[13])*a,this.z=(o[2]*t+o[6]*i+o[10]*r+o[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,o=e.x,a=e.y,s=e.z,c=e.w,f=2*(a*r-s*i),l=2*(s*t-o*r),u=2*(o*i-a*t);return this.x=t+c*f+a*u-s*l,this.y=i+c*l+s*f-o*u,this.z=r+c*u+o*l-a*f,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r,this.y=o[1]*t+o[5]*i+o[9]*r,this.z=o[2]*t+o[6]*i+o[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,o=e.z,a=t.x,s=t.y,c=t.z;return this.x=r*c-o*s,this.y=o*a-i*c,this.z=i*s-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return rr.copy(this).projectOnVector(e),this.sub(rr)}reflect(e){return this.sub(rr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(he(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},rr=new x,Cs=new Ve,Xe=class{constructor(e=new x(1/0,1/0,1/0),t=new x(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(we.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(we.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=we.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let o=i.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let a=0,s=o.count;a<s;a++)e.isMesh===!0?e.getVertexPosition(a,we):we.fromBufferAttribute(o,a),we.applyMatrix4(e.matrixWorld),this.expandByPoint(we);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),jn.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),jn.copy(i.boundingBox)),jn.applyMatrix4(e.matrixWorld),this.union(jn)}let r=e.children;for(let o=0,a=r.length;o<a;o++)this.expandByObject(r[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,we),we.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(yn),Kn.subVectors(this.max,yn),Wt.subVectors(e.a,yn),Vt.subVectors(e.b,yn),Xt.subVectors(e.c,yn),rt.subVectors(Vt,Wt),ot.subVectors(Xt,Vt),vt.subVectors(Wt,Xt);let t=[0,-rt.z,rt.y,0,-ot.z,ot.y,0,-vt.z,vt.y,rt.z,0,-rt.x,ot.z,0,-ot.x,vt.z,0,-vt.x,-rt.y,rt.x,0,-ot.y,ot.x,0,-vt.y,vt.x,0];return!or(t,Wt,Vt,Xt,Kn)||(t=[1,0,0,0,1,0,0,0,1],!or(t,Wt,Vt,Xt,Kn))?!1:(Qn.crossVectors(rt,ot),t=[Qn.x,Qn.y,Qn.z],or(t,Wt,Vt,Xt,Kn))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,we).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(we).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(He[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),He[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),He[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),He[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),He[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),He[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),He[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),He[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(He),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},He=[new x,new x,new x,new x,new x,new x,new x,new x],we=new x,jn=new Xe,Wt=new x,Vt=new x,Xt=new x,rt=new x,ot=new x,vt=new x,yn=new x,Kn=new x,Qn=new x,Et=new x;function or(n,e,t,i,r){for(let o=0,a=n.length-3;o<=a;o+=3){Et.fromArray(n,o);let s=r.x*Math.abs(Et.x)+r.y*Math.abs(Et.y)+r.z*Math.abs(Et.z),c=e.dot(Et),f=t.dot(Et),l=i.dot(Et);if(Math.max(-Math.max(c,f,l),Math.min(c,f,l))>s)return!1}return!0}var gc=new Xe,xn=new x,sr=new x,si=class{constructor(e=new x,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):gc.setFromPoints(e).getCenter(i);let r=0;for(let o=0,a=e.length;o<a;o++)r=Math.max(r,i.distanceToSquared(e[o]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xn.subVectors(e,this.center);let t=xn.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(xn,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(sr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xn.copy(e.center).add(sr)),this.expandByPoint(xn.copy(e.center).sub(sr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}};var Ee=class n{constructor(e,t,i,r,o,a,s,c,f,l,u,h,d,p,m,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,o,a,s,c,f,l,u,h,d,p,m,g)}set(e,t,i,r,o,a,s,c,f,l,u,h,d,p,m,g){let y=this.elements;return y[0]=e,y[4]=t,y[8]=i,y[12]=r,y[1]=o,y[5]=a,y[9]=s,y[13]=c,y[2]=f,y[6]=l,y[10]=u,y[14]=h,y[3]=d,y[7]=p,y[11]=m,y[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Yt.setFromMatrixColumn(e,0).length(),o=1/Yt.setFromMatrixColumn(e,1).length(),a=1/Yt.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*o,t[5]=i[5]*o,t[6]=i[6]*o,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,o=e.z,a=Math.cos(i),s=Math.sin(i),c=Math.cos(r),f=Math.sin(r),l=Math.cos(o),u=Math.sin(o);if(e.order==="XYZ"){let h=a*l,d=a*u,p=s*l,m=s*u;t[0]=c*l,t[4]=-c*u,t[8]=f,t[1]=d+p*f,t[5]=h-m*f,t[9]=-s*c,t[2]=m-h*f,t[6]=p+d*f,t[10]=a*c}else if(e.order==="YXZ"){let h=c*l,d=c*u,p=f*l,m=f*u;t[0]=h+m*s,t[4]=p*s-d,t[8]=a*f,t[1]=a*u,t[5]=a*l,t[9]=-s,t[2]=d*s-p,t[6]=m+h*s,t[10]=a*c}else if(e.order==="ZXY"){let h=c*l,d=c*u,p=f*l,m=f*u;t[0]=h-m*s,t[4]=-a*u,t[8]=p+d*s,t[1]=d+p*s,t[5]=a*l,t[9]=m-h*s,t[2]=-a*f,t[6]=s,t[10]=a*c}else if(e.order==="ZYX"){let h=a*l,d=a*u,p=s*l,m=s*u;t[0]=c*l,t[4]=p*f-d,t[8]=h*f+m,t[1]=c*u,t[5]=m*f+h,t[9]=d*f-p,t[2]=-f,t[6]=s*c,t[10]=a*c}else if(e.order==="YZX"){let h=a*c,d=a*f,p=s*c,m=s*f;t[0]=c*l,t[4]=m-h*u,t[8]=p*u+d,t[1]=u,t[5]=a*l,t[9]=-s*l,t[2]=-f*l,t[6]=d*u+p,t[10]=h-m*u}else if(e.order==="XZY"){let h=a*c,d=a*f,p=s*c,m=s*f;t[0]=c*l,t[4]=-u,t[8]=f*l,t[1]=h*u+m,t[5]=a*l,t[9]=d*u-p,t[2]=p*u-d,t[6]=s*l,t[10]=m*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yc,e,xc)}lookAt(e,t,i){let r=this.elements;return me.subVectors(e,t),me.lengthSq()===0&&(me.z=1),me.normalize(),st.crossVectors(i,me),st.lengthSq()===0&&(Math.abs(i.z)===1?me.x+=1e-4:me.z+=1e-4,me.normalize(),st.crossVectors(i,me)),st.normalize(),ei.crossVectors(me,st),r[0]=st.x,r[4]=ei.x,r[8]=me.x,r[1]=st.y,r[5]=ei.y,r[9]=me.y,r[2]=st.z,r[6]=ei.z,r[10]=me.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,o=this.elements,a=i[0],s=i[4],c=i[8],f=i[12],l=i[1],u=i[5],h=i[9],d=i[13],p=i[2],m=i[6],g=i[10],y=i[14],b=i[3],E=i[7],T=i[11],v=i[15],C=r[0],w=r[4],A=r[8],L=r[12],D=r[1],B=r[5],O=r[9],k=r[13],G=r[2],Q=r[6],_e=r[10],bt=r[14],nt=r[3],j=r[7],ee=r[11],de=r[15];return o[0]=a*C+s*D+c*G+f*nt,o[4]=a*w+s*B+c*Q+f*j,o[8]=a*A+s*O+c*_e+f*ee,o[12]=a*L+s*k+c*bt+f*de,o[1]=l*C+u*D+h*G+d*nt,o[5]=l*w+u*B+h*Q+d*j,o[9]=l*A+u*O+h*_e+d*ee,o[13]=l*L+u*k+h*bt+d*de,o[2]=p*C+m*D+g*G+y*nt,o[6]=p*w+m*B+g*Q+y*j,o[10]=p*A+m*O+g*_e+y*ee,o[14]=p*L+m*k+g*bt+y*de,o[3]=b*C+E*D+T*G+v*nt,o[7]=b*w+E*B+T*Q+v*j,o[11]=b*A+E*O+T*_e+v*ee,o[15]=b*L+E*k+T*bt+v*de,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],o=e[12],a=e[1],s=e[5],c=e[9],f=e[13],l=e[2],u=e[6],h=e[10],d=e[14],p=e[3],m=e[7],g=e[11],y=e[15];return p*(+o*c*u-r*f*u-o*s*h+i*f*h+r*s*d-i*c*d)+m*(+t*c*d-t*f*h+o*a*h-r*a*d+r*f*l-o*c*l)+g*(+t*f*u-t*s*d-o*a*u+i*a*d+o*s*l-i*f*l)+y*(-r*s*l-t*c*u+t*s*h+r*a*u-i*a*h+i*c*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],o=e[3],a=e[4],s=e[5],c=e[6],f=e[7],l=e[8],u=e[9],h=e[10],d=e[11],p=e[12],m=e[13],g=e[14],y=e[15],b=u*g*f-m*h*f+m*c*d-s*g*d-u*c*y+s*h*y,E=p*h*f-l*g*f-p*c*d+a*g*d+l*c*y-a*h*y,T=l*m*f-p*u*f+p*s*d-a*m*d-l*s*y+a*u*y,v=p*u*c-l*m*c-p*s*h+a*m*h+l*s*g-a*u*g,C=t*b+i*E+r*T+o*v;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/C;return e[0]=b*w,e[1]=(m*h*o-u*g*o-m*r*d+i*g*d+u*r*y-i*h*y)*w,e[2]=(s*g*o-m*c*o+m*r*f-i*g*f-s*r*y+i*c*y)*w,e[3]=(u*c*o-s*h*o-u*r*f+i*h*f+s*r*d-i*c*d)*w,e[4]=E*w,e[5]=(l*g*o-p*h*o+p*r*d-t*g*d-l*r*y+t*h*y)*w,e[6]=(p*c*o-a*g*o-p*r*f+t*g*f+a*r*y-t*c*y)*w,e[7]=(a*h*o-l*c*o+l*r*f-t*h*f-a*r*d+t*c*d)*w,e[8]=T*w,e[9]=(p*u*o-l*m*o-p*i*d+t*m*d+l*i*y-t*u*y)*w,e[10]=(a*m*o-p*s*o+p*i*f-t*m*f-a*i*y+t*s*y)*w,e[11]=(l*s*o-a*u*o-l*i*f+t*u*f+a*i*d-t*s*d)*w,e[12]=v*w,e[13]=(l*m*r-p*u*r+p*i*h-t*m*h-l*i*g+t*u*g)*w,e[14]=(p*s*r-a*m*r-p*i*c+t*m*c+a*i*g-t*s*g)*w,e[15]=(a*u*r-l*s*r+l*i*c-t*u*c-a*i*h+t*s*h)*w,this}scale(e){let t=this.elements,i=e.x,r=e.y,o=e.z;return t[0]*=i,t[4]*=r,t[8]*=o,t[1]*=i,t[5]*=r,t[9]*=o,t[2]*=i,t[6]*=r,t[10]*=o,t[3]*=i,t[7]*=r,t[11]*=o,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),o=1-i,a=e.x,s=e.y,c=e.z,f=o*a,l=o*s;return this.set(f*a+i,f*s-r*c,f*c+r*s,0,f*s+r*c,l*s+i,l*c-r*a,0,f*c-r*s,l*c+r*a,o*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,o,a){return this.set(1,i,o,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,o=t._x,a=t._y,s=t._z,c=t._w,f=o+o,l=a+a,u=s+s,h=o*f,d=o*l,p=o*u,m=a*l,g=a*u,y=s*u,b=c*f,E=c*l,T=c*u,v=i.x,C=i.y,w=i.z;return r[0]=(1-(m+y))*v,r[1]=(d+T)*v,r[2]=(p-E)*v,r[3]=0,r[4]=(d-T)*C,r[5]=(1-(h+y))*C,r[6]=(g+b)*C,r[7]=0,r[8]=(p+E)*w,r[9]=(g-b)*w,r[10]=(1-(h+m))*w,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,o=Yt.set(r[0],r[1],r[2]).length(),a=Yt.set(r[4],r[5],r[6]).length(),s=Yt.set(r[8],r[9],r[10]).length();this.determinant()<0&&(o=-o),e.x=r[12],e.y=r[13],e.z=r[14],Ae.copy(this);let f=1/o,l=1/a,u=1/s;return Ae.elements[0]*=f,Ae.elements[1]*=f,Ae.elements[2]*=f,Ae.elements[4]*=l,Ae.elements[5]*=l,Ae.elements[6]*=l,Ae.elements[8]*=u,Ae.elements[9]*=u,Ae.elements[10]*=u,t.setFromRotationMatrix(Ae),i.x=o,i.y=a,i.z=s,this}makePerspective(e,t,i,r,o,a,s=Jn){let c=this.elements,f=2*o/(t-e),l=2*o/(i-r),u=(t+e)/(t-e),h=(i+r)/(i-r),d,p;if(s===Jn)d=-(a+o)/(a-o),p=-2*a*o/(a-o);else if(s===Ss)d=-a/(a-o),p=-a*o/(a-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+s);return c[0]=f,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=l,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,o,a,s=Jn){let c=this.elements,f=1/(t-e),l=1/(i-r),u=1/(a-o),h=(t+e)*f,d=(i+r)*l,p,m;if(s===Jn)p=(a+o)*u,m=-2*u;else if(s===Ss)p=o*u,m=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+s);return c[0]=2*f,c[4]=0,c[8]=0,c[12]=-h,c[1]=0,c[5]=2*l,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=m,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Yt=new x,Ae=new Ee,yc=new x(0,0,0),xc=new x(1,1,1),st=new x,ei=new x,me=new x,zs=new Ee,Is=new Ve,ai=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,o=r[0],a=r[4],s=r[8],c=r[1],f=r[5],l=r[9],u=r[2],h=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(he(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,d),this._z=Math.atan2(-a,o)):(this._x=Math.atan2(h,f),this._z=0);break;case"YXZ":this._x=Math.asin(-he(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(s,d),this._z=Math.atan2(c,f)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(he(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,f)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-he(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-a,f));break;case"YZX":this._z=Math.asin(he(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,f),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(s,d));break;case"XZY":this._z=Math.asin(-he(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,f),this._y=Math.atan2(s,o)):(this._x=Math.atan2(-l,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return zs.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zs,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Is.setFromEuler(this),this.setFromQuaternion(Is,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ai.DEFAULT_ORDER="XYZ";var gr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Mc=0,Ps=new x,Zt=new Ve,Ge=new Ee,ti=new x,Mn=new x,bc=new x,_c=new Ve,Ls=new x(1,0,0),Ds=new x(0,1,0),Us=new x(0,0,1),Ns={type:"added"},Sc={type:"removed"},qt={type:"childadded",child:null},ar={type:"childremoved",child:null},Ne=class n extends Sn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mc++}),this.uuid=fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new x,t=new ai,i=new Ve,r=new x(1,1,1);function o(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(o),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ee},normalMatrix:{value:new z}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zt.setFromAxisAngle(e,t),this.quaternion.multiply(Zt),this}rotateOnWorldAxis(e,t){return Zt.setFromAxisAngle(e,t),this.quaternion.premultiply(Zt),this}rotateX(e){return this.rotateOnAxis(Ls,e)}rotateY(e){return this.rotateOnAxis(Ds,e)}rotateZ(e){return this.rotateOnAxis(Us,e)}translateOnAxis(e,t){return Ps.copy(e).applyQuaternion(this.quaternion),this.position.add(Ps.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ls,e)}translateY(e){return this.translateOnAxis(Ds,e)}translateZ(e){return this.translateOnAxis(Us,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ge.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ti.copy(e):ti.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Mn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ge.lookAt(Mn,ti,this.up):Ge.lookAt(ti,Mn,this.up),this.quaternion.setFromRotationMatrix(Ge),r&&(Ge.extractRotation(r.matrixWorld),Zt.setFromRotationMatrix(Ge),this.quaternion.premultiply(Zt.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ns),qt.child=e,this.dispatchEvent(qt),qt.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Sc),ar.child=e,this.dispatchEvent(ar),ar.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ge.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ge.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ge),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ns),qt.child=e,this.dispatchEvent(qt),qt.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mn,e,bc),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mn,_c,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(s=>({boxInitialized:s.boxInitialized,boxMin:s.box.min.toArray(),boxMax:s.box.max.toArray(),sphereInitialized:s.sphereInitialized,sphereRadius:s.sphere.radius,sphereCenter:s.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function o(s,c){return s[c.uuid]===void 0&&(s[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=o(e.geometries,this.geometry);let s=this.geometry.parameters;if(s!==void 0&&s.shapes!==void 0){let c=s.shapes;if(Array.isArray(c))for(let f=0,l=c.length;f<l;f++){let u=c[f];o(e.shapes,u)}else o(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let s=[];for(let c=0,f=this.material.length;c<f;c++)s.push(o(e.materials,this.material[c]));r.material=s}else r.material=o(e.materials,this.material);if(this.children.length>0){r.children=[];for(let s=0;s<this.children.length;s++)r.children.push(this.children[s].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let s=0;s<this.animations.length;s++){let c=this.animations[s];r.animations.push(o(e.animations,c))}}if(t){let s=a(e.geometries),c=a(e.materials),f=a(e.textures),l=a(e.images),u=a(e.shapes),h=a(e.skeletons),d=a(e.animations),p=a(e.nodes);s.length>0&&(i.geometries=s),c.length>0&&(i.materials=c),f.length>0&&(i.textures=f),l.length>0&&(i.images=l),u.length>0&&(i.shapes=u),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=r,i;function a(s){let c=[];for(let f in s){let l=s[f];delete l.metadata,c.push(l)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Ne.DEFAULT_UP=new x(0,1,0);Ne.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Gs={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},at={h:0,s:0,l:0},ni={h:0,s:0,l:0};function lr(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var M=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=W){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ve.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=ve.workingColorSpace){return this.r=e,this.g=t,this.b=i,ve.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=ve.workingColorSpace){if(e=hc(e,1),t=he(t,0,1),i=he(i,0,1),t===0)this.r=this.g=this.b=i;else{let o=i<=.5?i*(1+t):i+t-i*t,a=2*i-o;this.r=lr(a,o,e+1/3),this.g=lr(a,o,e),this.b=lr(a,o,e-1/3)}return ve.toWorkingColorSpace(this,r),this}setStyle(e,t=W){function i(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let o,a=r[1],s=r[2];switch(a){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let o=r[1],a=o.length;if(a===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(o,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=W){let i=Gs[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=We(e.r),this.g=We(e.g),this.b=We(e.b),this}copyLinearToSRGB(e){return this.r=jt(e.r),this.g=jt(e.g),this.b=jt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=W){return ve.fromWorkingColorSpace(ne.copy(this),e),Math.round(he(ne.r*255,0,255))*65536+Math.round(he(ne.g*255,0,255))*256+Math.round(he(ne.b*255,0,255))}getHexString(e=W){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ve.workingColorSpace){ve.fromWorkingColorSpace(ne.copy(this),t);let i=ne.r,r=ne.g,o=ne.b,a=Math.max(i,r,o),s=Math.min(i,r,o),c,f,l=(s+a)/2;if(s===a)c=0,f=0;else{let u=a-s;switch(f=l<=.5?u/(a+s):u/(2-a-s),a){case i:c=(r-o)/u+(r<o?6:0);break;case r:c=(o-i)/u+2;break;case o:c=(i-r)/u+4;break}c/=6}return e.h=c,e.s=f,e.l=l,e}getRGB(e,t=ve.workingColorSpace){return ve.fromWorkingColorSpace(ne.copy(this),t),e.r=ne.r,e.g=ne.g,e.b=ne.b,e}getStyle(e=W){ve.fromWorkingColorSpace(ne.copy(this),e);let t=ne.r,i=ne.g,r=ne.b;return e!==W?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(at),this.setHSL(at.h+e,at.s+t,at.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(at),e.getHSL(ni);let i=tr(at.h,ni.h,t),r=tr(at.s,ni.s,t),o=tr(at.l,ni.l,t);return this.setHSL(i,r,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,o=e.elements;return this.r=o[0]*t+o[3]*i+o[6]*r,this.g=o[1]*t+o[4]*i+o[7]*r,this.b=o[2]*t+o[5]*i+o[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ne=new M;M.NAMES=Gs;var X=new x,ii=new oe,Ue=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=dr,this.updateRanges=[],this.gpuType=fc,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,o=this.itemSize;r<o;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ii.fromBufferAttribute(this,t),ii.applyMatrix3(e),this.setXY(t,ii.x,ii.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)X.fromBufferAttribute(this,t),X.applyMatrix3(e),this.setXYZ(t,X.x,X.y,X.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)X.fromBufferAttribute(this,t),X.applyMatrix4(e),this.setXYZ(t,X.x,X.y,X.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)X.fromBufferAttribute(this,t),X.applyNormalMatrix(e),this.setXYZ(t,X.x,X.y,X.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)X.fromBufferAttribute(this,t),X.transformDirection(e),this.setXYZ(t,X.x,X.y,X.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=gn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=fe(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=gn(t,this.array)),t}setX(e,t){return this.normalized&&(t=fe(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=gn(t,this.array)),t}setY(e,t){return this.normalized&&(t=fe(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=gn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=fe(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=gn(t,this.array)),t}setW(e,t){return this.normalized&&(t=fe(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=fe(t,this.array),i=fe(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=fe(t,this.array),i=fe(i,this.array),r=fe(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,o){return e*=this.itemSize,this.normalized&&(t=fe(t,this.array),i=fe(i,this.array),r=fe(r,this.array),o=fe(o,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==dr&&(e.usage=this.usage),e}};var yr=class extends Ue{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var xr=class extends Ue{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var K=class extends Ue{constructor(e,t,i){super(new Float32Array(e),t,i)}},vc=0,Se=new Ee,cr=new Ne,$t=new x,ge=new Xe,bn=new Xe,$=new x,ye=class n extends Sn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vc++}),this.uuid=fi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(dc(e)?xr:yr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let o=new z().getNormalMatrix(e);i.applyNormalMatrix(o),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Se.makeRotationFromQuaternion(e),this.applyMatrix4(Se),this}rotateX(e){return Se.makeRotationX(e),this.applyMatrix4(Se),this}rotateY(e){return Se.makeRotationY(e),this.applyMatrix4(Se),this}rotateZ(e){return Se.makeRotationZ(e),this.applyMatrix4(Se),this}translate(e,t,i){return Se.makeTranslation(e,t,i),this.applyMatrix4(Se),this}scale(e,t,i){return Se.makeScale(e,t,i),this.applyMatrix4(Se),this}lookAt(e){return cr.lookAt(e),cr.updateMatrix(),this.applyMatrix4(cr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($t).negate(),this.translate($t.x,$t.y,$t.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,o=e.length;r<o;r++){let a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new K(i,3))}else{for(let i=0,r=t.count;i<r;i++){let o=e[i];t.setXYZ(i,o.x,o.y,o.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xe);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new x(-1/0,-1/0,-1/0),new x(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let o=t[i];ge.setFromBufferAttribute(o),this.morphTargetsRelative?($.addVectors(this.boundingBox.min,ge.min),this.boundingBox.expandByPoint($),$.addVectors(this.boundingBox.max,ge.max),this.boundingBox.expandByPoint($)):(this.boundingBox.expandByPoint(ge.min),this.boundingBox.expandByPoint(ge.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new x,1/0);return}if(e){let i=this.boundingSphere.center;if(ge.setFromBufferAttribute(e),t)for(let o=0,a=t.length;o<a;o++){let s=t[o];bn.setFromBufferAttribute(s),this.morphTargetsRelative?($.addVectors(ge.min,bn.min),ge.expandByPoint($),$.addVectors(ge.max,bn.max),ge.expandByPoint($)):(ge.expandByPoint(bn.min),ge.expandByPoint(bn.max))}ge.getCenter(i);let r=0;for(let o=0,a=e.count;o<a;o++)$.fromBufferAttribute(e,o),r=Math.max(r,i.distanceToSquared($));if(t)for(let o=0,a=t.length;o<a;o++){let s=t[o],c=this.morphTargetsRelative;for(let f=0,l=s.count;f<l;f++)$.fromBufferAttribute(s,f),c&&($t.fromBufferAttribute(e,f),$.add($t)),r=Math.max(r,i.distanceToSquared($))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,o=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ue(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),s=[],c=[];for(let A=0;A<i.count;A++)s[A]=new x,c[A]=new x;let f=new x,l=new x,u=new x,h=new oe,d=new oe,p=new oe,m=new x,g=new x;function y(A,L,D){f.fromBufferAttribute(i,A),l.fromBufferAttribute(i,L),u.fromBufferAttribute(i,D),h.fromBufferAttribute(o,A),d.fromBufferAttribute(o,L),p.fromBufferAttribute(o,D),l.sub(f),u.sub(f),d.sub(h),p.sub(h);let B=1/(d.x*p.y-p.x*d.y);isFinite(B)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(B),g.copy(u).multiplyScalar(d.x).addScaledVector(l,-p.x).multiplyScalar(B),s[A].add(m),s[L].add(m),s[D].add(m),c[A].add(g),c[L].add(g),c[D].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let A=0,L=b.length;A<L;++A){let D=b[A],B=D.start,O=D.count;for(let k=B,G=B+O;k<G;k+=3)y(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let E=new x,T=new x,v=new x,C=new x;function w(A){v.fromBufferAttribute(r,A),C.copy(v);let L=s[A];E.copy(L),E.sub(v.multiplyScalar(v.dot(L))).normalize(),T.crossVectors(C,L);let B=T.dot(c[A])<0?-1:1;a.setXYZW(A,E.x,E.y,E.z,B)}for(let A=0,L=b.length;A<L;++A){let D=b[A],B=D.start,O=D.count;for(let k=B,G=B+O;k<G;k+=3)w(e.getX(k+0)),w(e.getX(k+1)),w(e.getX(k+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ue(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);let r=new x,o=new x,a=new x,s=new x,c=new x,f=new x,l=new x,u=new x;if(e)for(let h=0,d=e.count;h<d;h+=3){let p=e.getX(h+0),m=e.getX(h+1),g=e.getX(h+2);r.fromBufferAttribute(t,p),o.fromBufferAttribute(t,m),a.fromBufferAttribute(t,g),l.subVectors(a,o),u.subVectors(r,o),l.cross(u),s.fromBufferAttribute(i,p),c.fromBufferAttribute(i,m),f.fromBufferAttribute(i,g),s.add(l),c.add(l),f.add(l),i.setXYZ(p,s.x,s.y,s.z),i.setXYZ(m,c.x,c.y,c.z),i.setXYZ(g,f.x,f.y,f.z)}else for(let h=0,d=t.count;h<d;h+=3)r.fromBufferAttribute(t,h+0),o.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),l.subVectors(a,o),u.subVectors(r,o),l.cross(u),i.setXYZ(h+0,l.x,l.y,l.z),i.setXYZ(h+1,l.x,l.y,l.z),i.setXYZ(h+2,l.x,l.y,l.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)$.fromBufferAttribute(e,t),$.normalize(),e.setXYZ(t,$.x,$.y,$.z)}toNonIndexed(){function e(s,c){let f=s.array,l=s.itemSize,u=s.normalized,h=new f.constructor(c.length*l),d=0,p=0;for(let m=0,g=c.length;m<g;m++){s.isInterleavedBufferAttribute?d=c[m]*s.data.stride+s.offset:d=c[m]*l;for(let y=0;y<l;y++)h[p++]=f[d++]}return new Ue(h,l,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let s in r){let c=r[s],f=e(c,i);t.setAttribute(s,f)}let o=this.morphAttributes;for(let s in o){let c=[],f=o[s];for(let l=0,u=f.length;l<u;l++){let h=f[l],d=e(h,i);c.push(d)}t.morphAttributes[s]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let s=0,c=a.length;s<c;s++){let f=a[s];t.addGroup(f.start,f.count,f.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let f in c)c[f]!==void 0&&(e[f]=c[f]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let f=i[c];e.data.attributes[c]=f.toJSON(e.data)}let r={},o=!1;for(let c in this.morphAttributes){let f=this.morphAttributes[c],l=[];for(let u=0,h=f.length;u<h;u++){let d=f[u];l.push(d.toJSON(e.data))}l.length>0&&(r[c]=l,o=!0)}o&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let s=this.boundingSphere;return s!==null&&(e.data.boundingSphere={center:s.center.toArray(),radius:s.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let r=e.attributes;for(let f in r){let l=r[f];this.setAttribute(f,l.clone(t))}let o=e.morphAttributes;for(let f in o){let l=[],u=o[f];for(let h=0,d=u.length;h<d;h++)l.push(u[h].clone(t));this.morphAttributes[f]=l}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let f=0,l=a.length;f<l;f++){let u=a[f];this.addGroup(u.start,u.count,u.materialIndex)}let s=e.boundingBox;s!==null&&(this.boundingBox=s.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};var se=class n extends ye{constructor(e=1,t=1,i=1,r=1,o=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:o,depthSegments:a};let s=this;r=Math.floor(r),o=Math.floor(o),a=Math.floor(a);let c=[],f=[],l=[],u=[],h=0,d=0;p("z","y","x",-1,-1,i,t,e,a,o,0),p("z","y","x",1,-1,i,t,-e,a,o,1),p("x","z","y",1,1,e,i,t,r,a,2),p("x","z","y",1,-1,e,i,-t,r,a,3),p("x","y","z",1,-1,e,t,i,r,o,4),p("x","y","z",-1,-1,e,t,-i,r,o,5),this.setIndex(c),this.setAttribute("position",new K(f,3)),this.setAttribute("normal",new K(l,3)),this.setAttribute("uv",new K(u,2));function p(m,g,y,b,E,T,v,C,w,A,L){let D=T/w,B=v/A,O=T/2,k=v/2,G=C/2,Q=w+1,_e=A+1,bt=0,nt=0,j=new x;for(let ee=0;ee<_e;ee++){let de=ee*B-k;for(let Ft=0;Ft<Q;Ft++){let Bn=Ft*D-O;j[m]=Bn*b,j[g]=de*E,j[y]=G,f.push(j.x,j.y,j.z),j[m]=0,j[g]=0,j[y]=C>0?1:-1,l.push(j.x,j.y,j.z),u.push(Ft/w),u.push(1-ee/A),bt+=1}}for(let ee=0;ee<A;ee++)for(let de=0;de<w;de++){let Ft=h+de+Q*ee,Bn=h+de+Q*(ee+1),Dl=h+(de+1)+Q*(ee+1),Eo=h+(de+1)+Q*ee;c.push(Ft,Bn,Eo),c.push(Bn,Dl,Eo),nt+=6}s.addGroup(d,nt,L),d+=nt,h+=bt}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ec(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function ue(n){let e={};for(let t=0;t<n.length;t++){let i=Ec(n[t]);for(let r in i)e[r]=i[r]}return e}var Tc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rc=`#ifdef USE_ALPHAHASH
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
#endif`,Cc=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ic=`#ifdef USE_AOMAP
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
#endif`,Pc=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lc=`#ifdef USE_BATCHING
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
#endif`,Dc=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Uc=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nc=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Oc=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kc=`#ifdef USE_IRIDESCENCE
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
#endif`,Fc=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wc=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vc=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Xc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Yc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Zc=`#if defined( USE_COLOR_ALPHA )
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
#endif`,qc=`#define PI 3.141592653589793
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
} // validated`,$c=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Jc=`vec3 transformedNormal = objectNormal;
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
#endif`,jc=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Kc=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qc=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ef=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tf="gl_FragColor = linearToOutputTexel( gl_FragColor );",nf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rf=`#ifdef USE_ENVMAP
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
#endif`,of=`#ifdef USE_ENVMAP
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
#endif`,af=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lf=`#ifdef USE_ENVMAP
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
#endif`,cf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ff=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,uf=`#ifdef USE_FOG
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
#endif`,df=`#ifdef USE_GRADIENTMAP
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
}`,pf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yf=`uniform bool receiveShadow;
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
#endif`,Mf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bf=`varying vec3 vViewPosition;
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
material.specularStrength = specularStrength;`,Sf=`varying vec3 vViewPosition;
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
#endif`,Ef=`struct PhysicalMaterial {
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
}`,Tf=`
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
#endif`,Rf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Cf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,If=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Df=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Uf=`#if defined( USE_POINTS_UV )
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
#endif`,Nf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Of=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kf=`#ifdef USE_INSTANCING_MORPH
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
#endif`,Ff=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hf=`#ifdef USE_MORPHTARGETS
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
#endif`,Gf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
#endif`,Xf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,qf=`#ifdef USE_NORMALMAP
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
#endif`,$f=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,eu=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,nu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,iu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ru=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ou=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,su=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,au=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fu=`float getShadowMask() {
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
}`,uu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hu=`#ifdef USE_SKINNING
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
#endif`,du=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pu=`#ifdef USE_SKINNING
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
#endif`,mu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xu=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Mu=`#ifdef USE_TRANSMISSION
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
#endif`,bu=`#ifdef USE_TRANSMISSION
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
#endif`,_u=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Su=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Eu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Tu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ru=`uniform sampler2D t2D;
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
}`,wu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Au=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Cu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zu=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Iu=`#include <common>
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
}`,Pu=`#if DEPTH_PACKING == 3200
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
}`,Lu=`#define DISTANCE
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
}`,Du=`#define DISTANCE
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
}`,Uu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Nu=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ou=`uniform float scale;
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
}`,ku=`uniform vec3 diffuse;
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
}`,Bu=`#include <common>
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
}`,Fu=`uniform vec3 diffuse;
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
}`,Hu=`#define LAMBERT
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
}`,Gu=`#define LAMBERT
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
}`,Wu=`#define MATCAP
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
}`,Vu=`#define MATCAP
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
}`,Xu=`#define NORMAL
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
}`,Yu=`#define NORMAL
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
}`,Zu=`#define PHONG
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
}`,qu=`#define PHONG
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
}`,$u=`#define STANDARD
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
}`,Ju=`#define STANDARD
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
}`,ju=`#define TOON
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
}`,Ku=`#define TOON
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
}`,Qu=`uniform float size;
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
}`,eh=`uniform vec3 diffuse;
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
}`,th=`#include <common>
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
}`,nh=`uniform vec3 color;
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
}`,ih=`uniform float rotation;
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
}`,rh=`uniform vec3 diffuse;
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
}`,P={alphahash_fragment:Tc,alphahash_pars_fragment:Rc,alphamap_fragment:wc,alphamap_pars_fragment:Ac,alphatest_fragment:Cc,alphatest_pars_fragment:zc,aomap_fragment:Ic,aomap_pars_fragment:Pc,batching_pars_vertex:Lc,batching_vertex:Dc,begin_vertex:Uc,beginnormal_vertex:Nc,bsdfs:Oc,iridescence_fragment:kc,bumpmap_pars_fragment:Bc,clipping_planes_fragment:Fc,clipping_planes_pars_fragment:Hc,clipping_planes_pars_vertex:Gc,clipping_planes_vertex:Wc,color_fragment:Vc,color_pars_fragment:Xc,color_pars_vertex:Yc,color_vertex:Zc,common:qc,cube_uv_reflection_fragment:$c,defaultnormal_vertex:Jc,displacementmap_pars_vertex:jc,displacementmap_vertex:Kc,emissivemap_fragment:Qc,emissivemap_pars_fragment:ef,colorspace_fragment:tf,colorspace_pars_fragment:nf,envmap_fragment:rf,envmap_common_pars_fragment:of,envmap_pars_fragment:sf,envmap_pars_vertex:af,envmap_physical_pars_fragment:xf,envmap_vertex:lf,fog_vertex:cf,fog_pars_vertex:ff,fog_fragment:uf,fog_pars_fragment:hf,gradientmap_pars_fragment:df,lightmap_pars_fragment:pf,lights_lambert_fragment:mf,lights_lambert_pars_fragment:gf,lights_pars_begin:yf,lights_toon_fragment:Mf,lights_toon_pars_fragment:bf,lights_phong_fragment:_f,lights_phong_pars_fragment:Sf,lights_physical_fragment:vf,lights_physical_pars_fragment:Ef,lights_fragment_begin:Tf,lights_fragment_maps:Rf,lights_fragment_end:wf,logdepthbuf_fragment:Af,logdepthbuf_pars_fragment:Cf,logdepthbuf_pars_vertex:zf,logdepthbuf_vertex:If,map_fragment:Pf,map_pars_fragment:Lf,map_particle_fragment:Df,map_particle_pars_fragment:Uf,metalnessmap_fragment:Nf,metalnessmap_pars_fragment:Of,morphinstance_vertex:kf,morphcolor_vertex:Bf,morphnormal_vertex:Ff,morphtarget_pars_vertex:Hf,morphtarget_vertex:Gf,normal_fragment_begin:Wf,normal_fragment_maps:Vf,normal_pars_fragment:Xf,normal_pars_vertex:Yf,normal_vertex:Zf,normalmap_pars_fragment:qf,clearcoat_normal_fragment_begin:$f,clearcoat_normal_fragment_maps:Jf,clearcoat_pars_fragment:jf,iridescence_pars_fragment:Kf,opaque_fragment:Qf,packing:eu,premultiplied_alpha_fragment:tu,project_vertex:nu,dithering_fragment:iu,dithering_pars_fragment:ru,roughnessmap_fragment:ou,roughnessmap_pars_fragment:su,shadowmap_pars_fragment:au,shadowmap_pars_vertex:lu,shadowmap_vertex:cu,shadowmask_pars_fragment:fu,skinbase_vertex:uu,skinning_pars_vertex:hu,skinning_vertex:du,skinnormal_vertex:pu,specularmap_fragment:mu,specularmap_pars_fragment:gu,tonemapping_fragment:yu,tonemapping_pars_fragment:xu,transmission_fragment:Mu,transmission_pars_fragment:bu,uv_pars_fragment:_u,uv_pars_vertex:Su,uv_vertex:vu,worldpos_vertex:Eu,background_vert:Tu,background_frag:Ru,backgroundCube_vert:wu,backgroundCube_frag:Au,cube_vert:Cu,cube_frag:zu,depth_vert:Iu,depth_frag:Pu,distanceRGBA_vert:Lu,distanceRGBA_frag:Du,equirect_vert:Uu,equirect_frag:Nu,linedashed_vert:Ou,linedashed_frag:ku,meshbasic_vert:Bu,meshbasic_frag:Fu,meshlambert_vert:Hu,meshlambert_frag:Gu,meshmatcap_vert:Wu,meshmatcap_frag:Vu,meshnormal_vert:Xu,meshnormal_frag:Yu,meshphong_vert:Zu,meshphong_frag:qu,meshphysical_vert:$u,meshphysical_frag:Ju,meshtoon_vert:ju,meshtoon_frag:Ku,points_vert:Qu,points_frag:eh,shadow_vert:th,shadow_frag:nh,sprite_vert:ih,sprite_frag:rh},_={common:{diffuse:{value:new M(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new z},alphaMap:{value:null},alphaMapTransform:{value:new z},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new z}},envmap:{envMap:{value:null},envMapRotation:{value:new z},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new z}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new z}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new z},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new z},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new z},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new z}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new z}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new z}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new M(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new M(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new z},alphaTest:{value:0},uvTransform:{value:new z}},sprite:{diffuse:{value:new M(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new z},alphaMap:{value:null},alphaMapTransform:{value:new z},alphaTest:{value:0}}},Os={basic:{uniforms:ue([_.common,_.specularmap,_.envmap,_.aomap,_.lightmap,_.fog]),vertexShader:P.meshbasic_vert,fragmentShader:P.meshbasic_frag},lambert:{uniforms:ue([_.common,_.specularmap,_.envmap,_.aomap,_.lightmap,_.emissivemap,_.bumpmap,_.normalmap,_.displacementmap,_.fog,_.lights,{emissive:{value:new M(0)}}]),vertexShader:P.meshlambert_vert,fragmentShader:P.meshlambert_frag},phong:{uniforms:ue([_.common,_.specularmap,_.envmap,_.aomap,_.lightmap,_.emissivemap,_.bumpmap,_.normalmap,_.displacementmap,_.fog,_.lights,{emissive:{value:new M(0)},specular:{value:new M(1118481)},shininess:{value:30}}]),vertexShader:P.meshphong_vert,fragmentShader:P.meshphong_frag},standard:{uniforms:ue([_.common,_.envmap,_.aomap,_.lightmap,_.emissivemap,_.bumpmap,_.normalmap,_.displacementmap,_.roughnessmap,_.metalnessmap,_.fog,_.lights,{emissive:{value:new M(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:P.meshphysical_vert,fragmentShader:P.meshphysical_frag},toon:{uniforms:ue([_.common,_.aomap,_.lightmap,_.emissivemap,_.bumpmap,_.normalmap,_.displacementmap,_.gradientmap,_.fog,_.lights,{emissive:{value:new M(0)}}]),vertexShader:P.meshtoon_vert,fragmentShader:P.meshtoon_frag},matcap:{uniforms:ue([_.common,_.bumpmap,_.normalmap,_.displacementmap,_.fog,{matcap:{value:null}}]),vertexShader:P.meshmatcap_vert,fragmentShader:P.meshmatcap_frag},points:{uniforms:ue([_.points,_.fog]),vertexShader:P.points_vert,fragmentShader:P.points_frag},dashed:{uniforms:ue([_.common,_.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:P.linedashed_vert,fragmentShader:P.linedashed_frag},depth:{uniforms:ue([_.common,_.displacementmap]),vertexShader:P.depth_vert,fragmentShader:P.depth_frag},normal:{uniforms:ue([_.common,_.bumpmap,_.normalmap,_.displacementmap,{opacity:{value:1}}]),vertexShader:P.meshnormal_vert,fragmentShader:P.meshnormal_frag},sprite:{uniforms:ue([_.sprite,_.fog]),vertexShader:P.sprite_vert,fragmentShader:P.sprite_frag},background:{uniforms:{uvTransform:{value:new z},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:P.background_vert,fragmentShader:P.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new z}},vertexShader:P.backgroundCube_vert,fragmentShader:P.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:P.cube_vert,fragmentShader:P.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:P.equirect_vert,fragmentShader:P.equirect_frag},distanceRGBA:{uniforms:ue([_.common,_.displacementmap,{referencePosition:{value:new x},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:P.distanceRGBA_vert,fragmentShader:P.distanceRGBA_frag},shadow:{uniforms:ue([_.lights,_.fog,{color:{value:new M(0)},opacity:{value:1}}]),vertexShader:P.shadow_vert,fragmentShader:P.shadow_frag}};Os.physical={uniforms:ue([Os.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new z},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new z},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new z},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new z},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new z},sheen:{value:0},sheenColor:{value:new M(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new z},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new z},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new z},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new z},attenuationDistance:{value:0},attenuationColor:{value:new M(0)},specularColor:{value:new M(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new z},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new z},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new z}}]),vertexShader:P.meshphysical_vert,fragmentShader:P.meshphysical_frag};var Tt=(1+Math.sqrt(5))/2,Jt=1/Tt,Hp=[new x(-Tt,Jt,0),new x(Tt,Jt,0),new x(-Jt,0,Tt),new x(Jt,0,Tt),new x(0,Tt,-Jt),new x(0,Tt,Jt),new x(-1,1,-1),new x(1,1,-1),new x(-1,1,1),new x(1,1,1)];var Gp=new Float32Array(16),Wp=new Float32Array(9),Vp=new Float32Array(4);var Xp={[fs]:us,[hs]:gs,[ps]:ys,[ds]:ms,[us]:fs,[gs]:hs,[ys]:ps,[ms]:ds};var xe=class extends Ne{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Kt=class n extends ye{constructor(e=1,t=1,i=1,r=32,o=1,a=!1,s=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:o,openEnded:a,thetaStart:s,thetaLength:c};let f=this;r=Math.floor(r),o=Math.floor(o);let l=[],u=[],h=[],d=[],p=0,m=[],g=i/2,y=0;b(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(l),this.setAttribute("position",new K(u,3)),this.setAttribute("normal",new K(h,3)),this.setAttribute("uv",new K(d,2));function b(){let T=new x,v=new x,C=0,w=(t-e)/i;for(let A=0;A<=o;A++){let L=[],D=A/o,B=D*(t-e)+e;for(let O=0;O<=r;O++){let k=O/r,G=k*c+s,Q=Math.sin(G),_e=Math.cos(G);v.x=B*Q,v.y=-D*i+g,v.z=B*_e,u.push(v.x,v.y,v.z),T.set(Q,w,_e).normalize(),h.push(T.x,T.y,T.z),d.push(k,1-D),L.push(p++)}m.push(L)}for(let A=0;A<r;A++)for(let L=0;L<o;L++){let D=m[L][A],B=m[L+1][A],O=m[L+1][A+1],k=m[L][A+1];(e>0||L!==0)&&(l.push(D,B,k),C+=3),(t>0||L!==o-1)&&(l.push(B,O,k),C+=3)}f.addGroup(y,C,0),y+=C}function E(T){let v=p,C=new oe,w=new x,A=0,L=T===!0?e:t,D=T===!0?1:-1;for(let O=1;O<=r;O++)u.push(0,g*D,0),h.push(0,D,0),d.push(.5,.5),p++;let B=p;for(let O=0;O<=r;O++){let G=O/r*c+s,Q=Math.cos(G),_e=Math.sin(G);w.x=L*_e,w.y=g*D,w.z=L*Q,u.push(w.x,w.y,w.z),h.push(0,D,0),C.x=Q*.5+.5,C.y=_e*.5*D+.5,d.push(C.x,C.y),p++}for(let O=0;O<r;O++){let k=v+O,G=B+O;T===!0?l.push(G,G+1,k):l.push(G+1,G,k),A+=3}f.addGroup(y,A,T===!0?1:2),y+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var En=class n extends ye{constructor(e=1,t=32,i=16,r=0,o=Math.PI*2,a=0,s=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:o,thetaStart:a,thetaLength:s},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+s,Math.PI),f=0,l=[],u=new x,h=new x,d=[],p=[],m=[],g=[];for(let y=0;y<=i;y++){let b=[],E=y/i,T=0;y===0&&a===0?T=.5/t:y===i&&c===Math.PI&&(T=-.5/t);for(let v=0;v<=t;v++){let C=v/t;u.x=-e*Math.cos(r+C*o)*Math.sin(a+E*s),u.y=e*Math.cos(a+E*s),u.z=e*Math.sin(r+C*o)*Math.sin(a+E*s),p.push(u.x,u.y,u.z),h.copy(u).normalize(),m.push(h.x,h.y,h.z),g.push(C+T,1-E),b.push(f++)}l.push(b)}for(let y=0;y<i;y++)for(let b=0;b<t;b++){let E=l[y][b+1],T=l[y][b],v=l[y+1][b],C=l[y+1][b+1];(y!==0||a>0)&&d.push(E,T,C),(y!==i-1||c<Math.PI)&&d.push(T,v,C)}this.setIndex(d),this.setAttribute("position",new K(p,3)),this.setAttribute("normal",new K(m,3)),this.setAttribute("uv",new K(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function ri(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function oh(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Qt=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],o=t[i-1];n:{e:{let a;t:{i:if(!(e<r)){for(let s=i+2;;){if(r===void 0){if(e<o)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===s)break;if(o=r,r=t[++i],e<r)break e}a=t.length;break t}if(!(e>=o)){let s=t[1];e<s&&(i=2,o=s);for(let c=i-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=o,o=t[--i-1],e>=o)break e}a=i,i=0;break t}break n}for(;i<a;){let s=i+a>>>1;e<t[s]?a=s:i=s+1}if(r=t[i],o=t[i-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,o,r)}return this.interpolate_(i,o,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,o=e*r;for(let a=0;a!==r;++a)t[a]=i[o+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Mr=class extends Qt{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ms,endingEnd:Ms}}intervalChanged_(e,t,i){let r=this.parameterPositions,o=e-2,a=e+1,s=r[o],c=r[a];if(s===void 0)switch(this.getSettings_().endingStart){case bs:o=e,s=2*t-i;break;case _s:o=r.length-2,s=t+r[o]-r[o+1];break;default:o=e,s=i}if(c===void 0)switch(this.getSettings_().endingEnd){case bs:a=e,c=2*i-t;break;case _s:a=1,c=i+r[1]-r[0];break;default:a=e-1,c=t}let f=(i-t)*.5,l=this.valueSize;this._weightPrev=f/(t-s),this._weightNext=f/(c-i),this._offsetPrev=o*l,this._offsetNext=a*l}interpolate_(e,t,i,r){let o=this.resultBuffer,a=this.sampleValues,s=this.valueSize,c=e*s,f=c-s,l=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(i-t)/(r-t),m=p*p,g=m*p,y=-h*g+2*h*m-h*p,b=(1+h)*g+(-1.5-2*h)*m+(-.5+h)*p+1,E=(-1-d)*g+(1.5+d)*m+.5*p,T=d*g-d*m;for(let v=0;v!==s;++v)o[v]=y*a[l+v]+b*a[f+v]+E*a[c+v]+T*a[u+v];return o}},br=class extends Qt{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let o=this.resultBuffer,a=this.sampleValues,s=this.valueSize,c=e*s,f=c-s,l=(i-t)/(r-t),u=1-l;for(let h=0;h!==s;++h)o[h]=a[f+h]*u+a[c+h]*l;return o}},_r=class extends Qt{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ce=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ri(t,this.TimeBufferType),this.values=ri(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ri(e.times,Array),values:ri(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new _r(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new br(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Mr(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case oi:t=this.InterpolantFactoryMethodDiscrete;break;case ur:t=this.InterpolantFactoryMethodLinear;break;case er:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return oi;case this.InterpolantFactoryMethodLinear:return ur;case this.InterpolantFactoryMethodSmooth:return er}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,o=0,a=r-1;for(;o!==r&&i[o]<e;)++o;for(;a!==-1&&i[a]>t;)--a;if(++a,o!==0||a!==r){o>=a&&(a=Math.max(a,1),o=a-1);let s=this.getValueSize();this.times=i.slice(o,a),this.values=this.values.slice(o*s,a*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,o=i.length;o===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let s=0;s!==o;s++){let c=i[s];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,s,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,s,c,a),e=!1;break}a=c}if(r!==void 0&&oh(r))for(let s=0,c=r.length;s!==c;++s){let f=r[s];if(isNaN(f)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,s,f),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===er,o=e.length-1,a=1;for(let s=1;s<o;++s){let c=!1,f=e[s],l=e[s+1];if(f!==l&&(s!==1||f!==e[0]))if(r)c=!0;else{let u=s*i,h=u-i,d=u+i;for(let p=0;p!==i;++p){let m=t[u+p];if(m!==t[h+p]||m!==t[d+p]){c=!0;break}}}if(c){if(s!==a){e[a]=e[s];let u=s*i,h=a*i;for(let d=0;d!==i;++d)t[h+d]=t[u+d]}++a}}if(o>0){e[a]=e[o];for(let s=o*i,c=a*i,f=0;f!==i;++f)t[c+f]=t[s+f];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Ce.prototype.TimeBufferType=Float32Array;Ce.prototype.ValueBufferType=Float32Array;Ce.prototype.DefaultInterpolation=ur;var Rt=class extends Ce{constructor(e,t,i){super(e,t,i)}};Rt.prototype.ValueTypeName="bool";Rt.prototype.ValueBufferType=Array;Rt.prototype.DefaultInterpolation=oi;Rt.prototype.InterpolantFactoryMethodLinear=void 0;Rt.prototype.InterpolantFactoryMethodSmooth=void 0;var Sr=class extends Ce{};Sr.prototype.ValueTypeName="color";var vr=class extends Ce{};vr.prototype.ValueTypeName="number";var Er=class extends Qt{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let o=this.resultBuffer,a=this.sampleValues,s=this.valueSize,c=(i-t)/(r-t),f=e*s;for(let l=f+s;f!==l;f+=4)Ve.slerpFlat(o,0,a,f-s,a,f,c);return o}},li=class extends Ce{InterpolantFactoryMethodLinear(e){return new Er(this.times,this.values,this.getValueSize(),e)}};li.prototype.ValueTypeName="quaternion";li.prototype.InterpolantFactoryMethodSmooth=void 0;var wt=class extends Ce{constructor(e,t,i){super(e,t,i)}};wt.prototype.ValueTypeName="string";wt.prototype.ValueBufferType=Array;wt.prototype.DefaultInterpolation=oi;wt.prototype.InterpolantFactoryMethodLinear=void 0;wt.prototype.InterpolantFactoryMethodSmooth=void 0;var Tr=class extends Ce{};Tr.prototype.ValueTypeName="vector";var Rr=class{constructor(e,t,i){let r=this,o=!1,a=0,s=0,c,f=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(l){s++,o===!1&&r.onStart!==void 0&&r.onStart(l,a,s),o=!0},this.itemEnd=function(l){a++,r.onProgress!==void 0&&r.onProgress(l,a,s),a===s&&(o=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(l){r.onError!==void 0&&r.onError(l)},this.resolveURL=function(l){return c?c(l):l},this.setURLModifier=function(l){return c=l,this},this.addHandler=function(l,u){return f.push(l,u),this},this.removeHandler=function(l){let u=f.indexOf(l);return u!==-1&&f.splice(u,2),this},this.getHandler=function(l){for(let u=0,h=f.length;u<h;u+=2){let d=f[u],p=f[u+1];if(d.global&&(d.lastIndex=0),d.test(l))return p}return null}}},sh=new Rr,wr=class{constructor(e){this.manager=e!==void 0?e:sh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,o){i.load(e,r,t,o)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};wr.DEFAULT_MATERIAL_NAME="__DEFAULT";var zr="\\[\\]\\.:\\/",ah=new RegExp("["+zr+"]","g"),Ir="[^"+zr+"]",lh="[^"+zr.replace("\\.","")+"]",ch=/((?:WC+[\/:])*)/.source.replace("WC",Ir),fh=/(WCOD+)?/.source.replace("WCOD",lh),uh=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ir),hh=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ir),dh=new RegExp("^"+ch+fh+uh+hh+"$"),ph=["material","materials","bones","map"],Ar=class{constructor(e,t,i){let r=i||H.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,o=i.length;r!==o;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},H=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ah,"")}static parseTrackName(e){let t=dh.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let o=i.nodeName.substring(r+1);ph.indexOf(o)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=o)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(o){for(let a=0;a<o.length;a++){let s=o[a];if(s.name===t||s.uuid===t)return s;let c=i(s.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,o=i.length;r!==o;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,o=i.length;r!==o;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,o=i.length;r!==o;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,o=i.length;r!==o;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,o=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let f=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let l=0;l<e.length;l++)if(e[l].name===f){f=l;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(f!==void 0){if(e[f]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[f]}}let a=e[r];if(a===void 0){let f=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+f+"."+r+" but it wasn't found.",e);return}let s=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?s=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(o!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[o]!==void 0&&(o=e.morphTargetDictionary[o])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=o}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};H.Composite=Ar;H.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};H.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};H.prototype.GetterByBindingType=[H.prototype._getValue_direct,H.prototype._getValue_array,H.prototype._getValue_arrayElement,H.prototype._getValue_toArray];H.prototype.SetterByBindingTypeAndVersioning=[[H.prototype._setValue_direct,H.prototype._setValue_direct_setNeedsUpdate,H.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[H.prototype._setValue_array,H.prototype._setValue_array_setNeedsUpdate,H.prototype._setValue_array_setMatrixWorldNeedsUpdate],[H.prototype._setValue_arrayElement,H.prototype._setValue_arrayElement_setNeedsUpdate,H.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[H.prototype._setValue_fromArray,H.prototype._setValue_fromArray_setNeedsUpdate,H.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Yp=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function Lr(n,e){let t=n.rotation.y;return{x:n.position.x+e.x*Math.cos(t)+e.z*Math.sin(t),z:n.position.z-e.x*Math.sin(t)+e.z*Math.cos(t)}}var Tn=190,ui=30;function Ys(n,e=0){let t=((n+e*Tn/2)%Tn+Tn)%Tn,i=Math.PI*1.5+Math.max(0,t-ui)/(Tn-ui)*Math.PI*2,r=78+32*Math.cos(i),o=-32*Math.sin(i),a=(I(r+.01)-I(r-.01))/.02,s=a*o+13*Math.cos(i);return{x:I(r)-32+13*Math.sin(i),y:22.22,z:r,yaw:Math.atan2(s,o)+Math.PI,moored:t<ui,remaining:ui-t}}var p0=new se(1,1,1);function Zs(n,e,t,i){for(let r of n){let o=r.width+i+1e-9;for(let a=0;a<r.samples.length;a+=4){let s=r.samples[a],c=e-s.x,f=t-s.z;if(!(Math.abs(c)>o||Math.abs(f)>o)&&Math.hypot(c,f)-r.width<i)return!0}}return!1}function qs(n,e=1.2){let i=new Map,r=0;for(let o of n)for(let a=0;a<o.samples.length;a+=4){let s=o.samples[a],c={x:s.x,z:s.z,width:o.width},f=o.width+e+1e-9;for(let l=Math.floor((s.x-f)/8);l<=Math.floor((s.x+f)/8);l++)for(let u=Math.floor((s.z-f)/8);u<=Math.floor((s.z+f)/8);u++){let h=l+","+u,d=i.get(h);d||i.set(h,d=[]),d.push(c),r++}}return{cells:i.size,references:r,contains(o,a){let s=i.get(Math.floor(o/8)+","+Math.floor(a/8));if(!s)return!1;for(let c of s)if(Math.hypot(o-c.x,a-c.z)-c.width<e)return!0;return!1}}}var S={x:-46,y:26,z:188,minX:-130,maxX:34,minZ:146,maxZ:276,entry:{x:-46.5,y:26,z:150.5,name:"\u8C6B\u56ED \xB7 \u5317\u95E8\u724C\u574A"},tea:{x:-46,y:26,z:178},snack:{x:-26,y:26,z:271},riddle:{x:-62,y:26,z:203},arrival:{x:-43.5,y:26,z:159.5,name:"\u8C6B\u56ED \xB7 \u4E5D\u66F2\u6865\u4E0E\u6E56\u5FC3\u4EAD"}},en={...S,z:S.z+60,minZ:S.minZ+60,maxZ:S.maxZ+60,...Object.fromEntries(["entry","tea","snack","riddle","arrival"].map(n=>[n,{...S[n],z:S[n].z+60}]))};var $s=[[-86,212],[-77,212],[-77,218],[-72,218]],Js=[[-86,262],[-77,262],[-77,265],[-70,265]];var gh=[{id:"north",axis:"z",x:-35,z:194},{id:"west",axis:"x",x:-75,z:205}],yh=[{axis:"z",x:-46,z:194,y:28.5,r:1.1},{axis:"z",x:-46,z:208,y:28.5,r:1.1}],pi=[{x1:-61.2,x2:-25.5,z1:166,z2:193.8},{x1:-66,x2:-24,z1:230,z2:242},{x1:-23,x2:2,z1:198,z2:223}],xh=[{x1:-73,x2:-67,z1:155,z2:166},{x1:-41,x2:-32,z1:156,z2:165},{x1:-25,x2:-19,z1:177,z2:187},{x1:-72,x2:-67,z1:195,z2:202},{x1:-54,x2:-44,z1:198,z2:207},{x1:-39,x2:-30,z1:203,z2:208},{x1:-49,x2:-38,z1:219,z2:226},{x1:-74,x2:-62,z1:212,z2:228},{x1:-60,x2:-42,z1:244,z2:256},{x1:-58,x2:-42,z1:222,z2:232}],js=[[-35,194],[-35,196],[-40,197.5],[-45,196.5],[-50,198],[-54,197.5],[-54,204],[-60,204],[-68,205],[-75,205]],Ks=[[-35,196],[-35,204],[-35,211],[-29.5,211]],Qs=[[2.5,211],[5,215],[5,225]],ea=[[-54,204],[-54.7,214],[-54.7,223],[-57.2,229],[-57.2,238.2],[-54.5,243],[-48,244],[-42,248]],Mh=[[-75,205],[-68,208],[-68,220],[-68,228]];function bh(n,e,t=3){return Te(n,e,js,t)||Te(n,e,Ks,t)||Te(n,e,Qs,t)||Te(n,e,ea,t)||Te(n,e,Mh,t)}function _h(n,e,t){let i=(t.x1+t.x2)/2,r=(t.z1+t.z2)/2,o=(t.x2-t.x1)/2,a=(t.z2-t.z1)/2;return((n-i)/o)**2+((e-r)/a)**2<.9+.1*Math.sin(n*1.3+e*.7)&&!bh(n,e,1.6)&&!pi.some(s=>n>=s.x1-1&&n<=s.x2+1&&e>=s.z1-1&&e<=s.z2+1)}var di=[[-64,173],[-58,173],[-58,176],[-54,176],[-54,184],[-51,184],[-51,178],[-40,178],[-40,184],[-35,184],[-35,192]];function Te(n,e,t,i=3){return t.some((r,o)=>{if(!o)return!1;let a=t[o-1],s=r[0]-a[0],c=r[1]-a[1],f=Math.max(0,Math.min(1,((n-a[0])*s+(e-a[1])*c)/(s*s+c*c||1)));return Math.hypot(n-a[0]-f*s,e-a[1]-f*c)<=i})}function mi(n,e){return n>=en.minX-2&&n<=en.maxX+2&&e>=en.minZ-2&&e<=en.maxZ+2||Te(n,e,$s,2)||Te(n,e,Js,2)}var Sh=[{id:"huxinting",x:-46,z:178,rx:2.5,rz:2.5,levels:1},{id:"tea-gallery",x:-74,z:158,rx:5,rz:3,levels:1},{id:"lubolang",x:-20,z:188,rx:5,rz:4,levels:2},{id:"nanxiang",x:-26,z:271,rx:6,rz:3,levels:2},{id:"craft-shop",x:-62,z:271,rx:6,rz:3,levels:2},{id:"bazaar-west-candy",x:-107,z:156,rx:5,rz:4,levels:2},{id:"bazaar-stage",x:-107,z:172,rx:5,rz:4,levels:2},{id:"old-city-west",x:-107,z:188,rx:5,rz:6,levels:3},{id:"bazaar-west-herbs",x:-107,z:204,rx:5,rz:5,levels:2},{id:"west-craft-hall",x:-107,z:220,rx:5,rz:4,levels:2},{id:"west-wine-shop",x:-107,z:236,rx:5,rz:4,levels:2},{id:"west-tea-house",x:-107,z:252,rx:5,rz:4,levels:2},{id:"huabao-lou",x:-86,z:172,rx:5,rz:6,levels:3},{id:"tonghanchun",x:-86,z:188,rx:5,rz:4,levels:2},{id:"west-bazaar-2",x:-86,z:226,rx:5,rz:3,levels:2},{id:"west-bazaar-3",x:-86,z:238,rx:5,rz:3,levels:2},{id:"west-bazaar-4",x:-86,z:250,rx:5,rz:3,levels:2},{id:"tianyu-lou",x:8,z:172,rx:4,rz:6,levels:3},{id:"hefeng-lou",x:8,z:188,rx:4,rz:4,levels:2},{id:"shanghai-hotel",x:8,z:204,rx:4,rz:6,levels:3},{id:"ningbo-tangtuan",x:8,z:220,rx:4,rz:4,levels:2},{id:"old-city-east",x:8,z:236,rx:4,rz:6,levels:3},{id:"bazaar-east-gold",x:8,z:252,rx:4,rz:4,levels:2},{id:"old-city-northeast",x:25,z:156,rx:4,rz:4,levels:2},...Array.from({length:7},(n,e)=>({id:"yuyuan-street-"+e,x:25,z:168+e*12,rx:4,rz:4,levels:2})),{id:"old-city-south",x:-49,z:271,rx:7,rz:3,levels:2},{id:"yuyuan-south-west",x:-78,z:271,rx:6,rz:3,levels:2},{id:"yuyuan-south-east",x:-18,z:271,rx:6,rz:3,levels:2},{id:"sansui-tang",x:-71,z:198,rx:4,rz:3,levels:1,historic:"sansui"},{id:"yangshan-tang",x:-62,z:216,rx:4,rz:3,levels:2,historic:"yangshan"},{id:"dianchun-tang",x:-52,z:232,rx:4,rz:3,levels:1,historic:"dianchun"},{id:"yuhua-tang",x:-58,z:248,rx:3.5,rz:3,levels:1,historic:"yuhua"},{id:"wangjiang-ting",x:-72,z:224,rx:2.5,rz:2.5,levels:1,historic:"wangjiang"}];function ta(n){for(let t=-55;t<=-25;t++)for(let i=80;i<=210;i++)n.get(t,25,i)||(n.fill(t,18,i,t,24,i,3),n.set(t,25,i,9));for(let t=S.minX-2;t<=S.maxX+2;t++)for(let i=S.minZ+60-2;i<=S.maxZ+60+2;i++)n.get(t,25,i)||(n.fill(t,18,i,t,24,i,3),n.set(t,25,i,9));for(let t of[$s,Js])for(let i=1;i<t.length;i++){let r=t[i-1],o=t[i];n.fill(Math.min(r[0],o[0])-2,25,Math.min(r[1],o[1])-2,Math.max(r[0],o[0])+2,25,Math.max(r[1],o[1])+2,9),n.fill(Math.min(r[0],o[0])-2,26,Math.min(r[1],o[1])-2,Math.max(r[0],o[0])+2,29,Math.max(r[1],o[1])+2,0)}let e={get:(t,i,r)=>n.get(t,i,r+60),set:(t,i,r,o)=>n.set(t,i,r+60,o),fill:(t,i,r,o,a,s,c)=>n.fill(t,i,r+60,o,a,s+60,c)};e.fill(S.minX,18,S.minZ,S.maxX,24,S.maxZ,3),e.fill(S.minX,26,S.minZ,S.maxX,35,S.maxZ,0),e.fill(S.minX,25,S.minZ,S.maxX,25,S.maxZ,9),e.fill(-61,20,166,-26,20,194,3),e.fill(-61,21,166,-26,25,194,0),e.fill(-50,25,174,-42,25,182,7);for(let t of[-2.5,2.5])for(let i of[-2.5,2.5])e.fill(Math.round(-46+t),21,Math.round(178+i),Math.round(-46+t),24,Math.round(178+i),9);for(let t=1;t<di.length;t++){let i=di[t-1],r=di[t];e.fill(Math.min(i[0],r[0])-1,25,Math.min(i[1],r[1])-1,Math.max(i[0],r[0])+1,25,Math.max(i[1],r[1])+1,7),e.fill(i[0],21,i[1],i[0],24,i[1],9)}e.fill(-36,25,188,-34,25,194,7),e.fill(-62,25,170,-59,25,193,7);for(let t of[-61,-59])for(let i of[170,176,181,186,192])e.fill(t,21,i,t,24,i,9);for(let t of pi.slice(1))e.fill(t.x1,20,t.z1,t.x2,20,t.z2,3),e.fill(t.x1,21,t.z1,t.x2,25,t.z2,0);for(let t=-68;t<=-22;t++)for(let i=228;i<=244;i++)e.fill(t,21,i,t,32,i,0),e.fill(t,20,i,t,20,i,3);e.fill(-38,26,208,5,36,214,0);for(let t=-76;t<=3;t++)for(let i=148;i<=265;i++)pi.some(r=>t>=r.x1&&t<=r.x2&&i>=r.z1&&i<=r.z2)||t>=-48&&t<=-44&&i<=160||Te(t,i,di,1.2)||e.set(t,25,i,1);for(let t of xh)for(let i=t.x1;i<=t.x2;i++)for(let r=t.z1;r<=t.z2;r++)_h(i+.5,r+.5,t)&&e.set(i,25,r,1);for(let t=148;t<=268;t++){for(let i=S.minX;i<=-80;i++)e.set(i,25,t,9);for(let i=5;i<=S.maxX;i++)e.set(i,25,t,9)}e.fill(S.minX,26,S.minZ,S.minX,28,S.maxZ,9),e.fill(S.maxX,26,S.minZ,S.maxX,28,S.maxZ,9),e.fill(S.minX,26,S.minZ,S.maxX,28,S.minZ,9),e.fill(S.minX,26,S.maxZ,S.maxX,28,S.maxZ,9),e.fill(-48,26,S.minZ,-45,32,S.minZ+16,0);for(let t of[-52,-49,-44,-41])e.fill(t,26,148,t,29,148,9);e.fill(-118,26,S.minZ,-84,32,S.minZ+6,0),e.fill(10,26,S.minZ,32,32,S.minZ+6,0),e.fill(-118,26,S.maxZ-6,-84,32,S.maxZ,0),e.fill(10,26,S.maxZ-6,32,32,S.maxZ,0),e.fill(S.minX,26,202,S.minX,29,218,0),e.fill(S.minX,26,155,S.minX,29,162,0),e.fill(S.minX,26,258,S.minX,29,266,0),e.fill(-38,26,194,-32,30,194,9),e.fill(-37,26,194,-33,29,194,0),e.fill(-75,26,202,-75,30,208,9),e.fill(-75,26,203,-75,29,207,0);for(let t of gh)t.axis==="z"?e.fill(t.x-3,26,t.z,t.x+3,31,t.z,0):e.fill(t.x,26,t.z-3,t.x,31,t.z+3,0);for(let t of yh)t.axis==="z"?e.fill(t.x-2,27,t.z,t.x+2,30,t.z,0):e.fill(t.x,27,t.z-2,t.x,30,t.z+2,0);for(let t=-75;t<=5;t++)for(let i=194;i<=260;i++)pi.some(r=>t>=r.x1&&t<=r.x2&&i>=r.z1&&i<=r.z2)||(Te(t+.5,i+.5,js,.85)||Te(t+.5,i+.5,Ks,.85)||Te(t+.5,i+.5,Qs,.85)||Te(t+.5,i+.5,ea,.85))&&e.set(t,25,i,9);for(let t=148;t<=158;t++)for(let i=-48;i<=-45;i++)e.set(i,25,t,9);for(let t of Sh)e.fill(t.x-t.rx,25,t.z-t.rz,t.x+t.rx,25,t.z+t.rz,9);e.fill(-112,26,146,-84,35,276,0),e.fill(10,26,146,26,35,276,0),e.fill(-94,26,146,-76,35,165,0),e.fill(-94,25,146,-76,25,165,9),e.fill(-94,26,198,-76,35,212,0),e.fill(-94,25,198,-76,25,212,9),e.fill(-94,26,264,12,35,274,0),e.fill(-94,25,264,12,25,274,9);for(let t=-68;t<=-22;t++)for(let i=228;i<=244;i++)e.fill(t,21,i,t,28,i,0)}var wn={bounds:{minX:-201,maxX:-136,minZ:155,maxZ:199},facade:{minX:-179,maxX:-149,minZ:165,frontZ:174,entryX:-158,doors:[-176,-170,-164,-158,-152]},arrival:{x:-158.5,y:26,z:188.5,name:"\u4E2D\u5171\u4E00\u5927\u4F1A\u5740 \xB7 \u5174\u4E1A\u8DEF",viewTarget:{x:-158,y:30.4,z:175}},signs:[[-139.5,29,179.5,"\u5174\u4E1A\u8DEF \xB7 \u4E2D\u5171\u4E00\u5927\u4F1A\u5740"],[-176.5,28.8,193.5,"\u65B0\u5929\u5730 \xB7 \u77F3\u5E93\u95E8\u91CC\u5F04"],[-165.5,29,140,"\u65B0\u5929\u5730 \xB7 \u592A\u4ED3\u8DEF\u8857\u574A"],[-219,29,163,"\u65B0\u5929\u5730 \xB7 \u9A6C\u5F53\u8DEF\u5C0F\u9662"]]},na={minX:-204,maxX:-136,minZ:119,maxZ:140},ia={minX:-232,maxX:-218,minZ:151,maxZ:173},ra={minX:-201,maxX:-136,minZ:149,maxZ:158},vh=[wn.bounds,na,ia,ra];function Eh(n,e,t=0){return vh.some(i=>n>=i.minX-t&&n<=i.maxX+t&&e>=i.minZ-t&&e<=i.maxZ+t)}function oa(n,e){return Eh(n,e)}function sa(n,e,t,i,r,o){for(let a=0;a<=Math.floor((r-i)/2);a++)n.fill(e,o+a,i+a,t,o+a,r-a,3)}function aa(n,e,t,i,r,o){for(let a of[e,t])n.fill(a,26,i,a,o,r,8);for(let a of[i,r])n.fill(e,26,a,t,o,a,8),n.fill(e,28,a,t,28,a,7),n.fill(e,o-1,a,t,o-1,a,7)}function gi(n,e,t,i){for(let r of[e-2,e+2])n.fill(r,26,t,r,30,t,9);n.fill(e-2,30,t,e+2,30,t,9),n.fill(e-1,31,t,e+1,31,t,7),n.set(e,32,t,7),n.fill(e-1,26,t-1,e+1,29,t-1,i?0:4)}function Th(n){let{minX:e,maxX:t,minZ:i,frontZ:r,entryX:o,doors:a}=wn.facade;aa(n,e,t,i,r,35),sa(n,e-1,t+1,i-1,r+1,35);for(let s of a)gi(n,s,r+1,s===o),n.fill(s-1,32,r,s+1,33,r,11),n.fill(s,32,r,s,33,r,4),n.fill(s-2,34,r+1,s+2,34,r+1,9);n.fill(-166,25,166,-150,25,173,7),n.fill(-166,26,166,-166,32,173,8),n.fill(-178,26,167,-167,32,173,8),n.fill(-165,31,166,-150,31,173,4),n.fill(-163,26,167,-155,26,168,4);for(let s of[-163,-160,-157])n.set(s,26,170,7)}function Ct(n,e,t,i){let r=t-3,o=t+3,a=i?r:o,s=i?-1:1;aa(n,e-3,e+3,r,o,32),sa(n,e-4,e+4,r-1,o+1,32),n.fill(e-2,25,r,e+2,25,o,7);for(let c of[e-1,e+1])n.fill(c,26,a+s,c,29,a+s,9);n.fill(e-1,29,a+s,e+1,29,a+s,7),n.fill(e,26,a,e,28,a,4),n.fill(e-1,30,a,e+1,31,a,11),n.fill(e,30,a,e,31,a,4)}function ct(n,e,t,i){n.fill(e,26,t,e,25+i,t,4),n.disc(e,24+i,t,2,5),n.disc(e,25+i,t,3,5),n.disc(e,26+i,t,2,5)}function la(n){let{minX:e,maxX:t,minZ:i,maxZ:r}=wn.bounds;n.fill(e,25,i,t,25,r,9),n.fill(e,25,177,t,25,181,3),n.fill(e+2,25,161,t-3,25,163,6),n.fill(-163,25,182,-154,25,199,6),n.fill(-185,25,189,-138,25,191,6),Th(n);for(let[o,a,s]of[[-195,164,!1],[-187,161,!1],[-195,185,!1],[-180,185,!1],[-171,185,!1],[-146,185,!1],[-195,195,!0],[-180,195,!0],[-171,195,!0],[-146,195,!0]])Ct(n,o,a,s);n.fill(-192,25,171,-184,25,176,6);for(let[o,a,s]of[[-198,171,5],[-189,172,5],[-185,174,6],[-142,175,5],[-151,182,5],[-139,193,6],[-184,197,5]])ct(n,o,a,s);for(let o of[-182,-142])n.fill(o,26,184,o,26,185,7);wh(n),Rh(n)}function Rh(n){let{minX:e,maxX:t,minZ:i,maxZ:r}=ra;n.fill(e,25,i,t,25,r,9),n.fill(e+1,25,149,t-1,25,150,6);for(let o of[-196,-181,-172,-154,-144])Ct(n,o,154,!0);for(let o of[-165,-137])n.fill(o-1,25,150,o+1,25,158,6),gi(n,o,152,!0);ct(n,-189,152,4),ct(n,-160,152,5)}function wh(n){let e=na;n.fill(e.minX,25,e.minZ,e.maxX,25,e.maxZ,9),n.fill(e.minX+1,25,128,e.maxX-1,25,131,6),n.fill(e.minX+1,25,139,e.maxX-1,25,140,6);for(let i of[-198,-188,-176,-156,-145])Ct(n,i,123,!1);for(let i of[-198,-188,-176,-157,-147])Ct(n,i,135,!1);n.fill(-168,25,123,-164,25,140,6),gi(n,-166,129,!0),ct(n,-161,130,4);for(let i of[-166,-137])n.fill(i-1,25,135,i+1,25,142,6),gi(n,i,138,!0);ct(n,-169,136,5),ct(n,-141,136,4);let t=ia;n.fill(t.minX,25,t.minZ,t.maxX,25,t.maxZ,9),n.fill(-225,25,154,-220,25,171,6),n.fill(-222,25,161,-214,25,164,6),Ct(n,-228,155,!1),Ct(n,-228,169,!0),Ct(n,-220,168,!0),ct(n,-230,162,5),ct(n,-219,154,4)}function ca(n,e){let t=i=>Math.round(n(i));return[["west-beijing","\u5317\u4EAC\u4E1C\u8DEF\u897F\u5411",-206,14,t(14),14,2],["west-xizang-middle","\u897F\u85CF\u4E2D\u8DEF\u8054\u7EDC\u6BB5",-206,14,-206,99,3],["west-jiujiang","\u4E5D\u6C5F\u8DEF\u897F\u5411",-206,99,t(99),99,2],["west-hankou","\u6C49\u53E3\u8DEF\u897F\u5411",-121,126,-13,126,2],["west-hankou-turn","\u6C49\u53E3\u8DEF\u63A5\u7EBF",-13,126,-13,116,2],["west-hankou-east","\u6C49\u53E3\u8DEF\u4E1C\u4FA7\u63A5\u7EBF",-13,116,t(116),116,2],["west-xizang-south","\u897F\u85CF\u5357\u8DEF\u8054\u7EDC\u6BB5",-121,126,-121,195,3],["west-taicang","\u592A\u4ED3\u8DEF",-211,145,-121,145,2],["west-madang","\u9A6C\u5F53\u8DEF",-211,145,-211,302,2],...Co,...Uo,...Xo].map(([i,r,o,a,s,c,f])=>({id:i,name:r,ax:o,az:a,bx:s,bz:c,width:f,westGrid:!0,samples:e([[o,a],[s,c]])}))}function yi(n,e,t,i=0){let r=n.width+i;return e>=Math.min(n.ax,n.bx)-r&&e<=Math.max(n.ax,n.bx)+r&&t>=Math.min(n.az,n.bz)-r&&t<=Math.max(n.az,n.bz)+r}function fa(n,e){return n.some(t=>{let i=t.width+2;return e.x+e.rx>=Math.min(t.ax,t.bx)-i&&e.x-e.rx<=Math.max(t.ax,t.bx)+i&&e.z+e.rz>=Math.min(t.az,t.bz)-i&&e.z-e.rz<=Math.max(t.az,t.bz)+i})}function Ur(n,e){for(let t of e){let i=t.width+2;for(let r=Math.min(t.ax,t.bx)-i;r<=Math.max(t.ax,t.bx)+i;r++)for(let o=Math.min(t.az,t.bz)-i;o<=Math.max(t.az,t.bz)+i;o++)yi(t,r,o)?n.set(r,25,o,3):n.get(r,25,o)!==3&&n.set(r,25,o,9)}}function tn(n,e=6){let t=n.slice(0,-1),i=[];for(let r=0;r<t.length;r++){let o=t[(r+t.length-1)%t.length],a=t[r],s=t[(r+1)%t.length],c=Math.hypot(a[0]-o[0],a[1]-o[1]),f=Math.hypot(s[0]-a[0],s[1]-a[1]);if(((a[0]-o[0])*(s[0]-a[0])+(a[1]-o[1])*(s[1]-a[1]))/(c*f||1)>.995||c<.01||f<.01){i.push(a);continue}let u=Math.min(e,c*.4,f*.4),h=[a[0]+(o[0]-a[0])*u/c,a[1]+(o[1]-a[1])*u/c,a[2]??26],d=[a[0]+(s[0]-a[0])*u/f,a[1]+(s[1]-a[1])*u/f,a[2]??26];for(let p=0;p<=16;p++){let m=p/16,g=1-m;i.push([g*g*h[0]+2*g*m*a[0]+m*m*d[0],g*g*h[1]+2*g*m*a[1]+m*m*d[1],a[2]??26])}}return i.push(i[0]),i}function Nr(n,e=1.45){let t=n.slice(1).map(([s,c],f)=>{let[l,u]=n[f],h=s-l,d=c-u,p=Math.hypot(h,d);return[h/p,d/p]});function i(s){return n.map(([c,f],l)=>{let[u,h]=t[Math.max(0,l-1)],[d,p]=t[Math.min(l,t.length-1)],m=s*e/(1+u*d+h*p);return[c+m*(h+p),f-m*(u+d)]})}function r([s,c],[f,l],u,h){return Array.from({length:11},(d,p)=>{let m=(p+1)*Math.PI/12,g=Math.cos(m)*u,y=Math.sin(m)*h;return[s+e*(l*g+f*y),c+e*(-f*g+l*y)]})}let o=i(-1),a=i(1).reverse();return tn([...o,...r(n.at(-1),t.at(-1),-1,1),...a,...r(n[0],t[0],1,-1),o[0]],2)}var _i=n=>Math.round(I(n)-21-N),J=n=>I(n)-38-N,Ze=n=>I(n)-84-N,Fr=n=>I(n)-40,Ah=n=>I(n)-84,ft=[{id:"beijing",name:"\u5317\u4EAC\u4E1C\u8DEF",z:14,width:2,kind:"road"},{id:"dianchi",name:"\u6EC7\u6C60\u8DEF",z:45,width:2,kind:"road"},{id:"nanjing",name:"\u5357\u4EAC\u4E1C\u8DEF\u6B65\u884C\u8857",z:66,width:4,kind:"pedestrian"},{id:"jiujiang",name:"\u4E5D\u6C5F\u8DEF",z:99,width:2,kind:"road"},{id:"hankou",name:"\u6C49\u53E3\u8DEF",z:116,width:2,kind:"road"},{id:"fuzhou",name:"\u798F\u5DDE\u8DEF",z:162,width:3,kind:"road"},{id:"guangdong",name:"\u5E7F\u4E1C\u8DEF",z:192,width:2,kind:"road"},{id:"yanan",name:"\u5EF6\u5B89\u4E1C\u8DEF",z:238,width:4,kind:"road"}],It=[{id:"bund-origin-north",name:"\u5916\u6EE9\u6E90 \xB7 \u6C5F\u7554\u65E7\u5546\u697C",z:-9,h:11,kind:"steps",rx:3,rz:2},{id:"bund-origin-south",name:"\u5916\u6EE9\u6E90 \xB7 \u5386\u53F2\u5546\u697C",z:-3,h:12,kind:"baroque",rx:3,rz:2},{id:"consulate",name:"\u5916\u6EE9\u6E90 \xB7 \u82F1\u56FD\u9886\u4E8B\u9986",z:5,h:9,kind:"brick",rz:4},{id:"avenue-0",name:"\u6021\u548C\u6D0B\u884C \xB7 \u5916\u6EE927\u53F7",z:25,h:13,kind:"steps",rz:5},{id:"bank",name:"\u4E2D\u56FD\u94F6\u884C \xB7 \u5916\u6EE923\u53F7",z:38,h:21,kind:"steps",rz:4},{id:"peace",name:"\u548C\u5E73\u996D\u5E97\u5317\u697C \xB7 \u5916\u6EE920\u53F7",z:54,h:20,kind:"copper",rz:6},{id:"peace-south",name:"\u548C\u5E73\u996D\u5E97\u5357\u697C \xB7 \u5916\u6EE919\u53F7",z:78,h:12,kind:"baroque",rz:6},{id:"avenue-1",name:"\u9EA6\u52A0\u5229\u94F6\u884C \xB7 \u5916\u6EE918\u53F7",z:92,h:15,kind:"steps",rz:4},{id:"avenue-2",name:"\u5B57\u6797\u5927\u697C \xB7 \u5916\u6EE917\u53F7",z:106,h:19,kind:"steps",rz:4},{id:"avenue-3",name:"\u534E\u4FC4\u9053\u80DC\u94F6\u884C \xB7 \u5916\u6EE915\u53F7",z:124,h:11,kind:"baroque",rz:3},{id:"customs",name:"\u6C5F\u6D77\u5173\u949F\u697C \xB7 \u5916\u6EE913\u53F7",z:137,h:15,kind:"clock",rz:6},{id:"hsbc",name:"\u6C47\u4E30\u94F6\u884C\u5927\u697C \xB7 \u5916\u6EE912\u53F7",z:151,h:14,kind:"dome",rz:6},{id:"avenue-4",name:"\u8F6E\u8239\u62DB\u5546\u5C40 \xB7 \u5916\u6EE99\u53F7",z:173,h:11,kind:"brick",rz:5},{id:"avenue-5",name:"\u5927\u5317\u7535\u62A5 \xB7 \u5916\u6EE97\u53F7",z:185,h:13,kind:"baroque",rz:4},{id:"avenue-6",name:"\u6709\u5229\u94F6\u884C \xB7 \u5916\u6EE93\u53F7",z:200,h:15,kind:"dome",rz:4},{id:"avenue-7",name:"\u4E0A\u6D77\u603B\u4F1A \xB7 \u5916\u6EE92\u53F7",z:214,h:11,kind:"baroque",rz:6},{id:"asia",name:"\u4E9A\u7EC6\u4E9A\u5927\u697C \xB7 \u5916\u6EE91\u53F7",z:228,h:14,kind:"steps",rz:5}].map(n=>({...n,x:Math.round(I(n.z)-58),rx:n.rx??7,front:Math.round(I(n.z)-58)+(n.rx??7),bank:"west"}));function Y(n){let e=[],t=0;for(let i=1;i<n.length;i++){let[r,o,a=26]=n[i-1],[s,c,f=26]=n[i],l=Math.hypot(s-r,c-o),u=Math.max(1,Math.ceil(l*2));for(let h=i===1?0:1;h<=u;h++){let d=h/u;e.push({x:r+(s-r)*d,z:o+(c-o)*d,y:a+(f-a)*d,d:t+l*d})}t+=l}return e.lengthMeters=t,e}var Si=ca(Ze,Y),vi=[["expo-bridge-link","\u5357\u6D66\u5927\u6865 \xB7 \u4E16\u535A\u56ED\u63A5\u7EBF",282,206,282,215],["expo-north-entry","\u4E16\u535A\u5317\u63A5\u7EBF",282,215,313,215],["expo-inland","\u6D66\u4E1C\u5357\u8DEF \xB7 \u4E16\u535A\u56ED\u652F\u8DEF",313,215,313,271],["expo-cross-north","\u4E16\u535A\u5317\u8857",313,226,389,226],["expo-xueye","\u96EA\u91CE\u8DEF",313,249,389,249],["expo-avenue","\u4E16\u535A\u5927\u9053",313,271,389,271],["expo-gaoke-north","\u9AD8\u79D1\u897F\u8DEF \xB7 \u5317\u6BB5",359,217,359,275],["expo-gaoke-bend","\u9AD8\u79D1\u897F\u8DEF \xB7 \u573A\u9986\u63A5\u7EBF",359,275,363,275],["expo-gaoke","\u9AD8\u79D1\u897F\u8DEF \xB7 \u573A\u9986\u6BB5",363,275,363,311],["expo-drop-off","\u4E16\u535A\u56ED\u843D\u5BA2\u8DEF",363,306,373,306],["expo-drop-off-turn","\u4E16\u535A\u56ED\u843D\u5BA2\u8DEF \xB7 \u56DE\u8F6C",373,306,373,311],["expo-drop-off-return","\u4E16\u535A\u56ED\u843D\u5BA2\u8DEF \xB7 \u51FA\u53E3",363,311,373,311]].map(([n,e,t,i,r,o])=>({id:n,name:e,ax:t,az:i,bx:r,bz:o,width:2,westGrid:!0,samples:Y([[t,i],[r,o]])}));function pa(n,e,t=0){return vi.some(i=>yi(i,n,e,t))}var zt=(n,e,t)=>{let i=[],r=Math.sign(t-e);for(let o=e;r*(t-o)>=0;o+=r*2)i.push([I(o)-n,o]);return i.at(-1)[1]!==t&&i.push([I(t)-n,t]),i},Mi=[[146,31],[213,31],[260,65],[263,121],[256,166],[228,178],[203,137],[197,106],[196,82],[196,50],[196,19],[146,19],[146,31]],nn=Y(Mi),ma=Y([[146,31],[193,31],[246,58],[260,65]]),ga=Y([...zt(40,14,238),...zt(84,238,14),[Fr(14),14]]),ya=[[282,206],[296,180],[305,140],[306,98],[306,54],[291,22],[226,12],[167,12],[146,20],[146,31],[213,31],[260,65],[263,121],[256,166],[263,187],[282,206]],xa=Y(ya),ua=[[192-N,206,26],[212,206,31],[255,206,31],[275,206,26],[282,206,26]],Ch=Y([[J(206),206],...ua,...ya.slice(1),...ua.slice(0,-1).reverse(),...zt(40+N,206,14),...zt(84+N,14,238),...zt(40+N,238,206)]),An=[{id:"bund",samples:ga},{id:"lujiazui",samples:nn},{id:"pudong",samples:xa},{id:"bridge",samples:Ch}],Ma=ft.filter(n=>n.kind==="road").map(n=>({...n,samples:Y([[Ah(n.z),n.z],[Fr(n.z),n.z]])})),Hr=[{id:"bund",samples:ga,width:3},{id:"financial",samples:nn,width:3},{id:"pudong",samples:xa,width:3},{id:"century",samples:ma,width:3},{id:"bridge-approach",samples:Y([[275,206],[282,206]]),width:3},...Ma],Ei=(n,e,t=Hr)=>Zs(t,n,e,1);function qe(n,e){return Wh.contains(n,e)}var Cn=[{id:"convention",name:"\u4E0A\u6D77\u56FD\u9645\u4F1A\u8BAE\u4E2D\u5FC3",x:130,z:64,rx:6,rz:5,h:9,kind:"convention"},{id:"superbrand",name:"\u6B63\u5927\u5E7F\u573A",x:145,z:7,rx:9,rz:5,h:10,kind:"mall"},{id:"ifc-north",name:"\u56FD\u91D1\u4E2D\u5FC3 \xB7 \u5317\u5854",x:157,z:42,rx:5,rz:5,h:45,kind:"glass"},{id:"ifc-south",name:"\u56FD\u91D1\u4E2D\u5FC3 \xB7 \u5357\u5854",x:174,z:42,rx:5,rz:5,h:43,kind:"glass"},{id:"shangrila-river",name:"\u9999\u683C\u91CC\u62C9 \xB7 \u6D66\u6C5F\u697C",x:180,z:108,rx:5,rz:5,h:38,kind:"hotel"},{id:"shangrila-grand",name:"\u9999\u683C\u91CC\u62C9 \xB7 \u7D2B\u91D1\u878D\u697C",x:218,z:119,rx:6,rz:7,h:50,kind:"hotel"},{id:"boc-pudong",name:"\u4E2D\u94F6\u5927\u53A6",x:218,z:81,rx:6,rz:6,h:60,kind:"glass"},{id:"hsbc-pudong",name:"\u6C47\u4E30\u5927\u697C \xB7 \u9646\u5BB6\u5634",x:240,z:84,rx:6,rz:5,h:44,kind:"glass"},{id:"aurora",name:"\u9707\u65E6\u5927\u53A6",x:226,z:137,rx:6,rz:6,h:41,kind:"gold"},{id:"citi",name:"\u82B1\u65D7\u96C6\u56E2\u5927\u53A6",x:242,z:152,rx:5,rz:6,h:43,kind:"glass"},{id:"bea",name:"\u4E1C\u4E9A\u94F6\u884C\u91D1\u878D\u5927\u53A6",x:245,z:181,rx:5,rz:5,h:45,kind:"glass"},{id:"bank-shanghai",name:"\u4E0A\u6D77\u94F6\u884C\u5927\u53A6",x:282,z:79,rx:6,rz:7,h:51,kind:"glass"},{id:"bocom",name:"\u4EA4\u94F6\u91D1\u878D\u5927\u53A6",x:247,z:112,rx:5,rz:6,h:48,kind:"glass"},{id:"stock",name:"\u4E0A\u6D77\u8BC1\u5238\u5927\u53A6",x:284,z:119,rx:5,rz:6,h:43,kind:"glass"},{id:"south-finance",name:"\u6EE8\u6C5F\u91D1\u878D\u697C\u7FA4",x:281,z:152,rx:5,rz:6,h:35,kind:"glass"},{id:"north-finance",name:"\u9646\u5BB6\u5634\u5317\u4FA7\u5546\u52A1\u697C",x:231,z:65,rx:5,rz:5,h:42,kind:"glass"}].map(n=>({...n,bank:"east",front:n.x-n.rx,entranceSide:-1})),F=[...Cn,...It],zh={jinmao:{x:159.5,z:62.5},swfc:{x:181.5,z:56.5},shanghai:{x:152.5,z:85.5}},ae=[];function Ti(n){if(n.x-n.rx<3||n.x+n.rx>315||n.z-n.rz<0||n.z+n.rz>233||n.bank==="west"&&n.z>199&&n.x-n.rx<103)return!1;for(let e=n.x-n.rx-2;e<=n.x+n.rx+2;e++)for(let t=n.z-n.rz-2;t<=n.z+n.rz+2;t++){let i=e>I(t)+10,r=e<I(t)-46;if((n.bank==="east"?!i:!r)||Ei(e,t)||ft.some(o=>Math.abs(t-o.z)<=o.width+1)&&n.bank==="west")return!1}return!F.some(e=>Math.abs(e.x-n.x)<=e.rx+n.rx+3&&Math.abs(e.z-n.z)<=e.rz+n.rz+3)&&!Object.values(zh).some(e=>Math.abs(e.x-n.x)<n.rx+15&&Math.abs(e.z-n.z)<n.rz+15)&&Math.hypot(n.x-U.x,n.z-U.z)>n.rx+15}for(let n of[106,132,158])for(let e=27;e<=223;e+=17){let t={id:`bund-back-${n}-${e}`,name:"\u5916\u6EE9\u540E\u65B9\u8857\u533A",x:Math.round(I(e)-n),z:e,rx:5,rz:5,h:8+(e*7+n)%14,kind:e%3?"brick":"baroque",bank:"west",entranceSide:1};Ti(t)&&(t.front=t.x+t.rx,ae.push(t),F.push(t))}for(let n=200;n<=308;n+=18)for(let e=20;e<=200;e+=24){let t={id:`pudong-back-${n}-${e}`,name:"\u9646\u5BB6\u5634\u5546\u52A1\u8857\u533A",x:n,z:e,rx:4,rz:5,h:15+(n+e*3)%25,kind:"glass",bank:"east",entranceSide:-1};Ti(t)&&(t.front=t.x-t.rx,ae.push(t),F.push(t))}for(let n of[73,100,120,141,162,183])for(let e=6;e<=230;e+=11){let t={id:`bund-infill-${n}-${e}`,name:"\u5916\u6EE9\u91CC\u8857",x:Math.round(I(e)-n),z:e,rx:3,rz:3,h:7+(e+n)%13,kind:e%2?"brick":"baroque",bank:"west",entranceSide:1};Ti(t)&&(t.front=t.x+t.rx,ae.push(t),F.push(t))}for(let n=148;n<=310;n+=13)for(let e=14;e<=220;e+=15){let t={id:`pudong-infill-${n}-${e}`,name:"\u9646\u5BB6\u5634\u8857\u533A",x:n,z:e,rx:3,rz:3,h:14+(n+e)%22,kind:"glass",bank:"east",entranceSide:-1};Ti(t)&&(t.front=t.x-t.rx,ae.push(t),F.push(t))}var Ih=Y([...zt(40,14,-140),...zt(84,-140,14),[Fr(14),14]]),ba=[];for(let n=-14;n>=-140;n-=2)ba.push([I(n)+28,n]);var Ph=Y([[167,12],[167,-8],...ba,[384,-140],[384,-8],[210,-8],[210,12],[167,12]]),Gr=[{id:"north-bund",samples:Ih,width:3},{id:"north-pudong",samples:Ph,width:2}],ke=[...Hr.filter(n=>n.id!=="century").map(n=>({...n,width:["financial","pudong"].includes(n.id)?2:n.width})),...Gr];for(let n of Gr)An.push({id:n.id,samples:n.samples});var $e=[];function Ri(n){if(n.front=n.x+(n.entranceSide??1)*n.rx,!(n.x-n.rx<re.min+4||n.x+n.rx>re.max-4||n.z-n.rz<re.minZ+4)){for(let e=n.x-n.rx-3;e<=n.x+n.rx+3;e++)for(let t=n.z-n.rz-3;t<=n.z+n.rz+3;t++)if((n.bank==="east"?e<I(t)+11:e>I(t)-46)||Ei(e,t,ke))return;F.some(e=>Math.abs(e.x-n.x)<=e.rx+n.rx+4&&Math.abs(e.z-n.z)<=e.rz+n.rz+4)||($e.push(n),F.push(n))}}for(let[n,e,t,i,r]of[[169,-8,34,5,5],[194,-30,47,6,6],[226,-61,59,6,6],[253,-96,53,6,5],[287,-117,63,6,6],[226,-24,39,5,5],[264,-43,52,6,5],[310,-62,46,6,6]])Ri({id:`pudong-front-${n}-${e}`,name:"\u9646\u5BB6\u5634\u5317\u4FA7\u6EE8\u6C5F\u697C\u7FA4",x:n,z:e,h:t,rx:i,rz:r,kind:"glass",bank:"east",entranceSide:-1});for(let n=-18;n>=-138;n-=22)for(let e=48;e<=170;e+=23){let t=Math.round(I(n)+e);Ri({id:`pudong-back-north-${e}-${n}`,name:"\u9646\u5BB6\u5634\u5317\u4FA7\u8857\u533A",x:t,z:n,rx:5,rz:5,h:26+(Math.abs(n)*3+e)%35,kind:e%2?"hotel":"glass",bank:"east",entranceSide:-1})}for(let n=-8;n>=-140;n-=22)for(let e of[58,106,132,158,184,210,238,266,294]){let t=Math.round(I(n)-e),i=n<-30&&e>=106;Ri({id:`bund-back-north-${e}-${n}`,name:i?"\u5317\u5916\u6EE9\u8857\u533A":"\u5916\u6EE9\u6E90\u5468\u8FB9\u8857\u533A",x:t,z:n,rx:5,rz:5,h:i?25+(Math.abs(n)+e)%36:11+(Math.abs(n)+e)%12,kind:i?"glass":e%3?"baroque":"brick",bank:"west",entranceSide:1})}for(let n=-136;n<=-8;n+=23)for(let e=22;e<=176;e+=22)Ri({id:`bund-back-west-${n}-${e}`,name:"\u5916\u6EE9\u540E\u65B9\u57CE\u5E02\u8857\u533A",x:n,z:e,rx:5,rz:5,h:12+(Math.abs(n)+e)%19,kind:e%3?"baroque":"brick",bank:"west",entranceSide:1});for(let n of F)n.bank==="west"&&(n.x-=N,n.front-=N);for(let n of[...Hr.filter(e=>e.id==="bund"||Ma.includes(e)),Gr[0]])for(let e of n.samples)e.x-=N;var Lh=[{id:"ifc-mall",name:"\u56FD\u91D1\u4E2D\u5FC3\u5546\u573A",x:166,z:50,rx:5,rz:2,h:7,kind:"mall",form:"terrace"},{id:"jinmao-podium",name:"\u91D1\u8302\u5546\u4E1A\u88D9\u623F",x:174,z:73,rx:3,rz:4,h:6,kind:"mall",form:"terrace"},{id:"swfc-podium",name:"\u73AF\u7403\u91D1\u878D\u4E2D\u5FC3\u88D9\u623F",x:187,z:74,rx:4,rz:4,h:8,kind:"mall",form:"terrace"},{id:"pudong-infill-southeast-1",name:"\u6EE8\u6C5F\u5546\u4E1A\u697C",x:170,z:104,rx:4,rz:3,h:18,kind:"glass",form:"setback"},{id:"pudong-infill-southeast-2",name:"\u9646\u5BB6\u5634\u5546\u52A1\u697C",x:205,z:91,rx:3,rz:4,h:29,kind:"glass",form:"slab"}];for(let n of Lh)Object.assign(n,{bank:"east",entranceSide:-1,front:n.x-n.rx}),ae.push(n),F.push(n);var ha=F.find(n=>n.id==="pudong-infill-187-89");ha&&Object.assign(ha,{name:"\u56FD\u91D1\u6C47\u670D\u52A1\u516C\u5BD3",kind:"hotel",h:24,form:"setback"});var Or=F.find(n=>n.id==="pudong-infill-southeast-2");Or&&Object.assign(Or,{name:"\u6C64\u81E3\u4E00\u54C1 \xB7 \u6C5F\u666F\u516C\u5BD3",kind:"hotel",h:60,rx:4,rz:6,front:Or.x-4,form:"landmark"});for(let n=207;n<=297;n+=13)for(let e=74;e<=179;e+=15){let t={id:`pudong-density-${n}-${e}`,name:"\u9646\u5BB6\u5634\u5546\u52A1\u8857\u533A",x:n,z:e,rx:3,rz:4,h:20+(n*3+e)%24,kind:(n+e)%3?"glass":"hotel",bank:"east",entranceSide:-1,front:n-3};if(F.some(r=>Math.abs(r.x-n)<=r.rx+t.rx+2&&Math.abs(r.z-e)<=r.rz+t.rz+2)||Object.values(R).some(r=>Math.abs(r.x-n)<t.rx+15&&Math.abs(r.z-e)<t.rz+15)||n-t.rx<=I(e)+13||n-t.rx<=214&&e-t.rz<=58)continue;let i=!0;for(let r=n-t.rx-1;r<=n+t.rx+1;r++)for(let o=e-t.rz-1;o<=e+t.rz+1;o++)Ei(r,o,ke)&&(i=!1);i&&(ae.push(t),F.push(t))}var _a=[[226,12],[291,22],[306,54],[306,98],[305,140],[296,180],[282,206],[263,187],[256,166],[263,121],[260,65],[213,31],[226,12]];Mi.splice(0,Mi.length,..._a);var Wr=Y(_a);nn.splice(0,nn.length,...Wr);nn.lengthMeters=Wr.lengthMeters;var Vr=-188,ut=new Set(F.filter(n=>n.bank==="west"&&/back|infill/.test(n.id)&&n.x<-10&&n.x+n.rx>=Vr&&n.z+n.rz>=61&&n.z-n.rz<=71).map(n=>n.id));for(let n of[F,ae,$e])for(let e=n.length-1;e>=0;e--)ut.has(n[e].id)&&n.splice(e,1);var Je=[];for(let n of[Cn,ae,$e,F])for(let e=n.length-1;e>=0;e--){let t=n[e];(t.bank==="east"&&(Object.values(R).some(i=>Math.abs(t.x-i.x)<=t.rx+12&&Math.abs(t.z-i.z)<=t.rz+13)||Wr.some(i=>Math.abs(t.x-i.x)<=t.rx+4&&Math.abs(t.z-i.z)<=t.rz+4))||t.bank==="west"&&Math.abs(t.x-Z.x)<=t.rx+10&&Math.abs(t.z-Z.z)<=t.rz+9)&&(ut.add(t.id),n.splice(e,1))}var Sa={id:"magnolia",name:"\u767D\u7389\u5170\u5E7F\u573A \xB7 \u5317\u5916\u6EE9",x:Z.x,z:Z.z,rx:8,rz:7,h:56,kind:"glass",form:"chamfer",bank:"west",entranceSide:1,front:Z.x+8};Je.push(Sa);F.push(Sa);var Dh=(n,e)=>n>=176&&n<=216&&e>=38&&e<=60,kr=new Map;function Uh(n,e){let t=n+","+e;return kr.has(t)||kr.set(t,Ei(n,e,ke)),kr.get(t)}function ht(n){if(n.front=n.x+(n.entranceSide??1)*n.rx,n.x-n.rx<re.min+3||n.x+n.rx>=317)return!1;let e=n.id.startsWith("nanjing-")?0:1;if(F.some(t=>Math.abs(t.x-n.x)<=t.rx+n.rx+e&&Math.abs(t.z-n.z)<=t.rz+n.rz+e)||F.some(t=>{let i=Ra(t);return Math.abs(i.x-n.x)<=n.rx+1&&Math.abs(i.z-n.z)<=n.rz+1})||Object.values(R).some(t=>Math.abs(t.x-n.x)<n.rx+13&&Math.abs(t.z-n.z)<n.rz+14)||n.bank==="east"&&Math.hypot(n.x-U.x,n.z-U.z)<Math.max(n.rx,n.rz)+15)return!1;for(let t=n.x-n.rx-1;t<=n.x+n.rx+1;t++)for(let i=n.z-n.rz-1;i<=n.z+n.rz+1;i++)if((n.bank==="west"?t>=I(i)-101||i>=202&&t<102-N:t<=I(i)+11||Dh(t,i))||Uh(t,i)||n.bank==="west"&&ft.some(r=>Math.abs(i-r.z)<=r.width))return!1;return Je.push(n),F.push(n),!0}for(let n of[ae,F])for(let e=n.length-1;e>=0;e--)["jinmao-podium","swfc-podium"].includes(n[e].id)&&(ut.add(n[e].id),n.splice(e,1));for(let n of[{id:"jinmao-podium",name:"\u91D1\u8302\u5546\u4E1A\u88D9\u623F",x:166,z:79,rx:3,rz:4,h:6,kind:"mall",form:"terrace"},{id:"swfc-podium",name:"\u73AF\u7403\u91D1\u878D\u4E2D\u5FC3\u88D9\u623F",x:238,z:99,rx:4,rz:4,h:8,kind:"mall",form:"terrace"},{id:"shangrila-river",name:"\u9999\u683C\u91CC\u62C9 \xB7 \u6D66\u6C5F\u697C",x:203,z:126,rx:5,rz:5,h:38,kind:"hotel",form:"terrace"},{id:"pudong-infill-southeast-1",name:"\u6EE8\u6C5F\u5546\u4E1A\u697C",x:214,z:146,rx:4,rz:3,h:18,kind:"glass",form:"setback"},{id:"pudong-infill-southeast-2",name:"\u6C64\u81E3\u4E00\u54C1 \xB7 A\u680B\u6C5F\u666F\u516C\u5BD3",x:224,z:160,rx:4,rz:6,h:60,kind:"hotel",form:"landmark"}]){for(let e of[ae,$e,F])for(let t=e.length-1;t>=0;t--){let i=e[t];i.bank==="east"&&/back|infill|front|density/.test(i.id)&&Math.abs(i.x-n.x)<=i.rx+n.rx+2&&Math.abs(i.z-n.z)<=i.rz+n.rz+2&&(ut.add(i.id),e.splice(t,1))}ht({...n,bank:"east",entranceSide:-1})}for(let n of[{id:"ifc-retail-extension",name:"\u56FD\u91D1\u4E2D\u5FC3\u5546\u4E1A\u88D9\u623F",x:168,z:24,rx:9,rz:2,h:8,form:"terrace",kind:"mall"},{id:"pudong-infill-retail-east",name:"\u9646\u5BB6\u5634\u5546\u4E1A\u697C",x:185,z:23,rx:5,rz:3,h:22,form:"slab",kind:"glass"}])ht({...n,bank:"east",entranceSide:-1});for(let n of[{id:"nanjing-infill-corner-north",name:"\u5357\u4EAC\u4E1C\u8DEF\u6CBF\u8857\u5546\u53A6",x:-21,z:55,rx:4,rz:5,h:13,entranceSide:1},{id:"nanjing-infill-corner-south",name:"\u7F8E\u4F26\u5927\u697C\u5546\u4E1A\u7EC4\u56E2",x:-12,z:77,rx:4,rz:5,h:13,entranceSide:-1}])ht({...n,kind:"baroque",form:"terrace",district:"historic-block",bank:"west",entranceAxis:"z",shop:!0});for(let n of[-1,1])for(let e=Vr+10;e<=4;e+=13){let t=66+n*11,i={id:`nanjing-infill-${n}-${e}`,name:"\u5357\u4EAC\u4E1C\u8DEF\u6CBF\u8857\u5546\u53A6",x:e,z:t,rx:5,rz:5,h:11+(Math.abs(e)+t)%9,kind:"baroque",form:Math.abs(e)%3?"terrace":"deco",district:"historic-block",bank:"west",entranceAxis:"z",entranceSide:-n,shop:!0};ht(i)}for(let[n,e]of[-108,-92,-75,-58,-42,-27].entries())ht({id:"hankou-infill-"+e,name:"\u6C49\u53E3\u8DEF\u6CBF\u8857\u5546\u4F4F\u697C",x:e,z:109,rx:5,rz:3,h:10+n%3*2,kind:n%2?"brick":"baroque",form:n%3?"terrace":"deco",district:"historic-block",bank:"west",entranceAxis:"z",entranceSide:1});for(let n=-137;n<=233;n+=9)for(let e=-207;e<=127;e+=9){let t=8+(Math.abs(e)*7+Math.abs(n)*3)%12;ht({id:`bund-infill-tight-${e}-${n}`,name:"\u5916\u6EE9\u5386\u53F2\u8857\u574A",x:e,z:n,rx:3,rz:3,h:t,kind:(e+n)%3?"baroque":"brick",form:(e+n)%4?"terrace":"warehouse",district:"historic-block",bank:"west",entranceSide:1,shop:!0})}for(let n=-5;n<=179;n+=9)for(let e=146;e<=302;e+=9)ht({id:`pudong-infill-tight-${e}-${n}`,name:"\u9646\u5BB6\u5634\u5546\u4F4F\u8857\u574A",x:e,z:n,rx:3,rz:3,h:15+(e*3+Math.abs(n))%23,kind:(e+n)%4?"glass":"hotel",form:(e+n)%3?"setback":"slab",bank:"east",entranceSide:-1});for(let[n,e]of[[-255,-100],[-234,-90],[-252,-78],[-255,26],[-235,30],[-253,56],[-242,76],[-228,80],[-252,117],[-235,123]])ht({id:`west-infill-${n}-${e}`,name:"\u6D66\u897F\u6CBF\u8857\u8857\u574A",x:n,z:e,rx:5,rz:4,h:9+(n+e+400)%8,kind:"brick",form:"terrace",bank:"west",entranceSide:1});var xi=Je.filter(n=>n.id.startsWith("nanjing-")).sort((n,e)=>n.x-e.x);xi.length&&(xi[0].name="\u6C38\u5B89\u767E\u8D27 \xB7 \u5357\u4EAC\u4E1C\u8DEF",xi[2].name="\u5148\u65BD\u516C\u53F8\u5386\u53F2\u5546\u53A6",xi.at(-1).name="\u7F8E\u4F26\u5927\u697C \xB7 \u5916\u6EE9\u4E2D\u592E");var Br=it.find(n=>n.id==="nanpu");for(let n of[It,Cn,ae,$e,Je,F])for(let e=n.length-1;e>=0;e--){let t=n[e];Br.samples.some(i=>Math.abs(i.x-t.x)<=t.rx+Br.width+2&&Math.abs(i.z-t.z)<=t.rz+Br.width+2)&&(ut.add(t.id),n.splice(e,1))}var da=new Set;for(let n of ft)n.kind==="road"&&(n.width=4);for(let n of ke){if(n.width=Math.max(4,n.width),da.has(n.samples)||n.samples.length<3)continue;da.add(n.samples);let e=n.samples.map(o=>[o.x,o.z,o.y]);if(n.id==="north-bund"){let o=e.findIndex(a=>a[1]<=-52);e=[[J(14),14,26],[pe.x,5,26],[pe.x,-45,26],e[o],...e.slice(o+1)]}e=e.map(([o,a,s])=>Math.abs(o-(J(a)-2))<.8&&a>=14?[o+2+(a>112&&a<136?4*Math.sin(Math.PI*(a-112)/24):0),a,s]:[o,a,s]);let t=e.filter((o,a)=>a===0||a===e.length-1||Math.abs((o[0]-e[a-1][0])*(e[a+1][1]-o[1])-(o[1]-e[a-1][1])*(e[a+1][0]-o[0]))>.001),i=Math.hypot(e[0][0]-e.at(-1)[0],e[0][1]-e.at(-1)[1])<.1,r=Y(i?tn(t,7):e);n.samples.splice(0,n.samples.length,...r),n.samples.lengthMeters=r.lengthMeters}var bi=An.find(n=>n.id==="bridge").samples,va=Y(tn(bi.map(n=>({...n,x:Math.abs(n.x-(J(n.z)-2))<.8&&n.z>=14?n.x+2+(n.z>112&&n.z<136?4*Math.sin(Math.PI*(n.z-112)/24):0):n.x})).filter((n,e,t)=>e===0||e===t.length-1||Math.abs((n.x-t[e-1].x)*(t[e+1].z-n.z)-(n.z-t[e-1].z)*(t[e+1].x-n.x))>.001).map(n=>[n.x,n.z,n.y]),7));bi.splice(0,bi.length,...va);bi.lengthMeters=va.lengthMeters;var Nh=[[313,226],[359,226],[359,275],[363,275],[363,306],[373,306],[373,311],[363,311],[363,275],[359,275],[359,271],[313,271],[313,226]],Oh=[[-249,209],[-151,209],[-151,253],[-249,253],[-249,209]],kh=[...ce.road.slice().reverse(),[-234,179]],Bh=[[-211,178],[-211,145],[-121,145],[-121,126],[-19,126]];An.push({id:"expo-local",samples:Y(tn(Nh,2.8)),cars:4,lane:1,oneWay:!0},{id:"puxi-local",samples:Y(tn(Oh,2.8)),cars:4,lane:1.05},{id:"wukang-local",samples:Y(Nr(kh)),cars:3,lane:0,oneWay:!0},{id:"historic-local",samples:Y(Nr(Bh,1.1)),cars:3,lane:0,oneWay:!0});var Ea=ke.slice();ke.push(...Si,...vi,{id:"wukang-road",name:"\u6B66\u5EB7\u8DEF",width:Vi,samples:Y(ce.road),regionalVoxels:!0});var Fh=it.filter(n=>n.id==="sand"||n.id==="home");for(let n of[ae,$e,Je,F])for(let e=n.length-1;e>=0;e--){let t=n[e];/^bund-(?:back|infill)/.test(t.id)&&Fh.some(i=>i.samples.some(r=>Math.abs(r.x-t.x)<=t.rx+i.width+1&&Math.abs(r.z-t.z)<=t.rz+i.width+1))&&(ut.add(t.id),n.splice(e,1))}for(let n of[It,Cn,ae,$e,Je,F])for(let e=n.length-1;e>=0;e--){let t=n[e],i=Re(t.x-t.rx,t.z-t.rz)||Re(t.x+t.rx,t.z+t.rz)||Re(t.x,t.z),r=t.bank==="west"&&fa(Si,t)||Ea.some(o=>o.samples.some((a,s)=>s%3===0&&Math.abs(a.x-t.x)<=t.rx+o.width+.8&&Math.abs(a.z-t.z)<=t.rz+o.width+.8));(i||r&&/back|infill|front|density/.test(t.id)&&t.id!=="pudong-infill-southeast-2")&&(ut.add(t.id),n.splice(e,1))}for(let[n,e]of Je.filter(t=>t.id.startsWith("nanjing-")).entries())e.streetIndex=n;for(let n of[ae,$e,Je,F])for(let e=n.length-1;e>=0;e--){let t=n[e];if(!/back|infill|density/.test(t.id))continue;let i=!1;for(let r=t.x-t.rx-1;r<=t.x+t.rx+1&&!i;r++)for(let o=t.z-t.rz-1;o<=t.z+t.rz+1;o++)if(mi(r,o)||oa(r,o)||Gn(r,o)){i=!0;break}i&&(ut.add(t.id),n.splice(e,1))}var Ta=[...Cn,...ae,...$e,...Je],Pt=[...It,...Ta],Hh=Pt.find(n=>n.id==="bund-infill-tight--207--92");Object.assign(Hh,{x:-222,z:-111,front:-219});function Ra(n,e=2.5){let t=n.entranceSide??1;return n.entranceAxis==="z"?{x:n.x+.5,z:n.z+t*(n.rz+e)}:{x:n.x+t*(n.rx+e),z:n.z+.5}}function wa(n,e,t){return e>=25&&Pt.some(i=>Math.abs(n-i.x)<=i.rx+1&&Math.abs(t-i.z)<=i.rz+1)}function Gh(n,e){let{x:t,z:i,h:r,rx:o,rz:a}=e,s=e.entranceSide??1,c=$n(e);if(n.fill(t-o,18,i-a,t+o,25,i+a,3),n.fill(t-o,26,i-a,t+o,26+r,i+a,0),c.form!=="landmark")cs(n,e,c);else{let f=["glass","gold","hotel"].includes(e.kind);for(let l=26;l<26+r;l++)for(let u=t-o;u<=t+o;u++)for(let h=i-a;h<=i+a;h++){if(u!==t-o&&u!==t+o&&h!==i-a&&h!==i+a)continue;let d=l%4>=1&&l%4<=2&&(u===t+o||u===t-o?Math.abs(h-i)%3===1:Math.abs(u-t)%3===1);n.set(u,l,h,f?l%8===0||Math.abs(u-t)===o&&Math.abs(h-i)===a?9:e.kind==="gold"?6:11:d?11:l%4===0?9:e.kind==="brick"?8:c.wall)}n.fill(t-o-1,26+r,i-a-1,t+o+1,26+r,i+a+1,9)}for(let f=t-o+1;f<t+o;f++)for(let l=i-a+1;l<i+a;l++)n.set(f,25,l,(f+l)%2?9:6);if(e.entranceAxis==="z"){let f=i+s*a,l=f+s*4;n.fill(t-1,26,f,t+1,29,f,0),n.fill(t-1,25,Math.min(f,l),t+1,25,Math.max(f,l),9),n.fill(t-1,26,Math.min(f+s,l),t+1,29,Math.max(f+s,l),0)}else{let f=t+s*o,l=f+s*4;n.fill(f,26,i-1,f,29,i+1,0),n.fill(Math.min(f,l),25,i-1,Math.max(f,l),25,i+1,9),n.fill(Math.min(f+s,l),26,i-1,Math.max(f+s,l),29,i+1,0)}if(e.id==="pudong-infill-southeast-2")for(let f=29;f<26+r;f+=4)Math.abs(f-77)>1&&n.fill(t-o+1,f,i-a+1,t+o-1,f,i+a-1,9);for(let f of[-a+2,a-2])n.fill(t-o+2,26,i+f,t+o-2,26,i+f,7),n.set(t-s*(o-2),27,i+f,12);if(e.id.startsWith("nanjing-")&&e.entranceAxis==="z")for(let f of[-a+2,a-2])n.fill(t-1,26,i+f,t+1,27,i+f,0);if(c.form==="landmark"){if(e.kind==="copper"){n.fill(t-3,27+r,i-3,t+3,31+r,i+3,9);for(let f=0;f<5;f++)n.fill(t-4+f,32+r+f,i-4+f,t+4-f,32+r+f,i+4-f,5)}if(e.kind==="steps"||e.kind==="glass")for(let f=0;f<3;f++)n.fill(t-o+1+f,27+r+f,i-a+1,t+o-1-f,27+r+f,i+a-1,9);if(e.kind==="clock"&&(n.fill(t-3,27+r,i-3,t+3,39+r,i+3,9),n.fill(t-2,40+r,i-2,t+2,41+r,i+2,9),n.set(t,42+r,i,12)),e.kind==="dome")for(let f=0;f<=5;f++)n.disc(t,27+r+f,i,Math.sqrt(Math.max(0,25-f*f)),9);if(e.kind==="baroque"){for(let f of[-o+1,o-1])n.fill(t+f,27+r,i-2,t+f,29+r,i+2,9);n.fill(t-2,27+r,i-2,t+2,29+r,i+2,9)}if(e.kind==="brick")for(let f=0;f<4;f++)n.fill(t-o,27+r+f,i-a+f,t+o,27+r+f,i+a-f,8)}}function Aa(n){for(let t=re.min;t<re.max;t++)for(let i=re.minZ;i<=234;i++){if(n.get(t,25,i)!==1||t<102-N&&i>=202)continue;let r=t-I(i);t>=178&&t<=214&&i>=40&&i<=58||r>10&&r<18||(r<-45||r>18)&&n.set(t,25,i,(Math.floor(t/6)+Math.floor(i/6))%5===0?1:9)}for(let t of Ea)for(let i of t.samples){let r=Math.round(i.x),o=Math.round(i.z);for(let a=-t.width-2;a<=t.width+2;a++)for(let s=-t.width-2;s<=t.width+2;s++){let c=r+a,f=o+s;ji(c,f)||Object.values(R).some(l=>Math.abs(c+.5-l.x)<=12&&Math.abs(f+.5-l.z)<=13)||(n.fill(c,23,f,c,24,f,3),n.set(c,25,f,Math.abs(a)<=t.width&&Math.abs(s)<=t.width?3:9),n.fill(c,26,f,c,32,f,0))}}let e=ft.find(t=>t.id==="nanjing");for(let t=Vr;t<=J(e.z)-4;t++)for(let i=e.z-e.width;i<=e.z+e.width;i++)n.fill(t,24,i,t,24,i,3),n.set(t,25,i,Math.abs(i-e.z)<1?6:9),n.fill(t,26,i,t,34,i,0);for(let t of Pt)Gh(n,t);Ur(n,Si),Ur(n,vi),n.fill(Z.x-7,82,Z.z-6,Z.x+7,82,Z.z+6,9),n.fill(Z.x-7,83,Z.z-6,Z.x+7,89,Z.z+6,0)}var Wh=qs(ke);var Xr=[{id:"stele-66",west:-36,east:-21,z:66,halfZ:3.8,roadWest:-31,roadEast:-25},{id:"bund-66",west:8.7,east:28.1,z:66,halfZ:3.8,roadWest:13,roadEast:23}];var Vh=ft.flatMap(n=>["bund","stele"].map(e=>{let t=e+"-"+n.z,i=Xr.find(f=>f.id===t),r=(e==="bund"?J(n.z):Ze(n.z))+.5,o=Math.min(i?.roadWest??r-4,r-4),a=Math.max(i?.roadEast??r+4,r+4),s=Math.floor((a-o)/1.1),c=(a-o)/s;return{id:t,west:o,east:a,z:i?.z??n.z+.5,depth:5.2,stripes:Array.from({length:s},(f,l)=>o+(l+.5)*c)}}));var Xh=new se(1,1,1),Yr=Xh.attributes.uv;for(let n=0;n<6;n++)for(let e=n*4;e<n*4+4;e++){let t=Yr.getX(e),i=Yr.getY(e);Yr.setXY(e,(n%3+t)/3,(1-Math.floor(n/3)+i)/2)}var wi=Ys(0),Zr=new xe;Zr.position.set(wi.x,wi.y,wi.z);Zr.rotation.y=wi.yaw;var Ca=Lr(Zr,{x:1.7,z:4.8}),Zh={x:42,y:26.04,z:Ca.z,endX:61,entry:Ca,deck:23.36},r1=new se(1,1,1);var qh=[{name:"\u938F\u91D1\u9B54\u90FD",washA:new M("#2668d8"),washB:new M("#e8a444"),crownA:new M("#6cb8ff"),crownB:new M("#ffda82"),washOpacity:.34,mediaOpacity:.56,interiorTint0:new M("#fff9ee"),interiorTint1:new M("#f4f9ff"),pearl:new M("#ff489e"),pearlSpire:new M("#a6ecff"),jinmao:new M("#ffcf6a"),swfc:new M("#4aa8ff"),swfcRim:new M("#7cd6ff"),shanghai:new M("#eef6ff"),aurora:new M("#dcefff")},{name:"\u8D5B\u535A\u5E7B\u5F69",washA:new M("#5a38e8"),washB:new M("#18b8f0"),crownA:new M("#9c78ff"),crownB:new M("#4ce6ff"),washOpacity:.42,mediaOpacity:.68,interiorTint0:new M("#ebefff"),interiorTint1:new M("#dff5ff"),pearl:new M("#c852ff"),pearlSpire:new M("#66f2ff"),jinmao:new M("#f0dca8"),swfc:new M("#2cd4ff"),swfcRim:new M("#84f2ff"),shanghai:new M("#b8e6ff"),aurora:new M("#9ec8ff")},{name:"\u8DE8\u5E74\u76DB\u5178",washA:new M("#d82848"),washB:new M("#f0ac38"),crownA:new M("#ff546e"),crownB:new M("#ffd86e"),washOpacity:.4,mediaOpacity:.66,interiorTint0:new M("#ffecd0"),interiorTint1:new M("#ffe4da"),pearl:new M("#ff3464"),pearlSpire:new M("#ffe89c"),jinmao:new M("#ffd258"),swfc:new M("#e69a52"),swfcRim:new M("#ffd688"),shanghai:new M("#ffebb4"),aurora:new M("#ffaa8e")},{name:"\u9AD8\u5B9A\u5185\u900F",washA:new M("#2c5a9e"),washB:new M("#d4b274"),crownA:new M("#8ac0f4"),crownB:new M("#f2d698"),washOpacity:.08,mediaOpacity:.24,interiorTint0:new M("#ffffff"),interiorTint1:new M("#f6faff"),pearl:new M("#e6589c"),pearlSpire:new M("#bfeaff"),jinmao:new M("#f5d58c"),swfc:new M("#5a98d8"),swfcRim:new M("#90c8f6"),shanghai:new M("#f2f7fc"),aurora:new M("#e2f0ff")}],$h=14,Jh=4,g1=$h+Jh;var y1={phaseIndex:0,name:qh[0].name,washA:new M,washB:new M,crownA:new M,crownB:new M,washOpacity:.34,mediaOpacity:.56,interiorTint0:new M("#ffffff"),interiorTint1:new M("#ffffff"),pearl:new M,pearlSpire:new M,jinmao:new M,swfc:new M,swfcRim:new M,shanghai:new M,aurora:new M};var C1=[[J(14),14],[Ze(14),14],[J(206),206],[J(238),238],[Ze(238),238],[(J(206)+J(238))/2,222],[(J(206)+Ze(238))/2,222],[213,31],[226,12,12,8],[210,12],[282,206],[260,65],[291,22],[210,-8],[167,12],[J(-140),-140],[Ze(-140),-140]];var q1=new Float64Array(13),$1=new Float64Array(13),J1=new Float64Array(13),j1=new Float64Array(13),K1=new Uint8Array(13);var Ia=[];for(let n=4;n<=18;n++)for(let e=4;e<=18;e++)Ia.push({x:n,z:e,d:(n-7)**2+(e-7)**2});Ia.sort((n,e)=>n.d-e.d||n.x-e.x||n.z-e.z);var td=.9,r2=td**2;var Pa=wa,nd=Ki+2;function La(n){for(let e=nd;e<=242;e++){let t=_i(e),i=Math.round(J(e));for(let r=i-5;r<=t+2;r++)n.fill(r,18,e,r,24,e,3),n.set(r,25,e,r>=t-10?9:r>=i-3&&r<=i+3?3:1),n.fill(r,26,e,r,38,e,0)}Aa(n),n.fill(258,25,214,262,25,218,7),n.fill(258,26,214,262,30,230,0),n.fill(258,24,219,262,24,220,7),n.fill(258,23,221,262,23,222,7),n.fill(258,22,223,262,22,230,7);for(let e=178;e<=214;e++)for(let t=40;t<=58;t++)(Math.abs(e-195)<2||Math.abs(t-49)<2)&&n.set(e,25,t,6);n.fill(200,21,43,208,24,47,0),n.fill(200,20,43,208,20,47,6);for(let[e,t]of[[120,308],[137,304],[140,314],[117,315],[132,315],[124,313]]){n.fill(e,26,t,e,30,t,4);for(let i=-2;i<=2;i++)for(let r=-2;r<=2;r++)Math.abs(i)+Math.abs(r)<4&&n.fill(e+i,30,t+r,e+i,32,t+r,5)}}var Fm=new se(1,1,1),Hm=new En(1,8,6),Gm=new Kt(1,1,1,12);var Lt=It.find(n=>n.id==="peace"),$m={y:42,lift:{x:Lt.x+3.5,y:26,z:Lt.z+.5},arrival:{x:Lt.x+3.5,y:42,z:Lt.z+.5},counter:{x:Lt.x-3.5,y:42,z:Lt.z+.5}};function Da(n){let e=Lt,{x:t,z:i}=e;n.fill(t-e.rx+1,41,i-e.rz+1,t+e.rx-1,41,i+e.rz-1,9),n.fill(t-e.rx+1,42,i-e.rz+1,t+e.rx-1,44,i+e.rz-1,0),n.fill(t-e.rx+1,45,i-e.rz+1,t+e.rx-1,45,i+e.rz-1,9),n.fill(t+e.rx,43,i-e.rz+2,t+e.rx,44,i+e.rz-2,0);for(let r of[-3,3])for(let o of[-2,1])n.set(t+o,42,i+r,4);n.fill(t-e.rx+1,42,i-1,t-e.rx+2,42,i+1,8);for(let r of[-5,5])for(let o of[-4,4])n.fill(t+r,42,i+o,t+r,44,i+o,8);n.fill(t-e.rx+3,42,i-1,t+e.rx-1,44,i+1,0),n.fill(t+2,26,i-1,t+4,30,i+1,0),n.set(t+3,25,i,12),n.set(t+3,41,i,12)}var Nt={x:-94,z:-40},Km=-Math.PI/2,Dt=n=>({x:Nt.x-n.z,y:n.y,z:Nt.z+n.x}),rn=n=>({x:n.z-Nt.z,y:n.y,z:Nt.x-n.x}),dt=[{id:"nanjing10",name:"\u5357\u4EAC\u4E1C\u8DEF",english:"East Nanjing Road",platformLabel:"B3",x:164,z:0,color:"#c6b3d0",sharedConcourse:!0,exits:[]},{id:"yuyuan",name:"\u8C6B\u56ED",english:"Yuyuan Garden",platformLabel:"B2",x:256,z:0,color:"#ae5142",exits:[{number:1,x:252,z:-8,dir:1,width:1.4,label:"\u8C6B\u56ED\u897F\u5317\u95E8 \xB7 \u6CB3\u5357\u5357\u8DEF"},{number:4,x:302,z:-8,dir:-1,width:1.4,label:"\u8C6B\u56ED\u897F\u95E8 \xB7 \u798F\u4F51\u8DEF"}]}],$r=dt.flatMap(n=>[...n.exits.map(e=>({station:n.id,exit:e.number,...e,from:26,to:16,length:18,kind:"entrance"})),{station:n.id,x:n.x-12,z:3,dir:1,from:16,to:6,length:18,width:1.5,kind:"platform"}]),Qm=dt.map(n=>({...n,...Dt({...n,y:16}),line:10,exits:n.exits.map(e=>({...e,...Dt({...e,y:26}),axis:"z"}))})),Ut=[[-100,79],[-100,85],[-114,85],[-114,124],[-107,124]];function Ua(n,e,t,i){let r=i[0]-t[0],o=i[1]-t[1],a=Math.max(0,Math.min(1,((n-t[0])*r+(e-t[1])*o)/(r*r+o*o||1)));return Math.hypot(n-t[0]-a*r,e-t[1]-a*o)}var Na=n=>n.y>=15&&n.y<22.5&&Ut.some((e,t)=>t&&Ua(n.x,n.z,Ut[t-1],e)<4.2),Oa=(n,e)=>$r.find(t=>{let i=(n-t.x)*t.dir;return i>=-2&&i<=t.length+2&&Math.abs(e-t.z)<t.width});var id=n=>dt.find(e=>Math.abs(n.x-e.x)<37&&Math.abs(n.z)<17&&n.y>=2.7&&n.y<23),rd=n=>!!id(n)||!!Oa(n.x,n.z)&&n.y<25.8||n.y>=2.7&&n.y<11&&n.x>127&&n.x<293&&Math.abs(n.z)<13,ka=n=>rd(rn(n));function Ba(n,e,t){let i=rn({x:n,y:e,z:t});return i.x>=127&&i.x<=293&&Math.abs(i.z)<=12&&e>=2&&e<=10||dt.some(r=>Math.abs(i.x-r.x)<=36&&Math.abs(i.z)<=16&&e>=15&&e<=22)||$r.some(r=>{let o=(i.x-r.x)*r.dir,a=r.from+(r.to-r.from)*Math.max(0,Math.min(1,o/r.length));return o>=-3&&o<=r.length+3&&Math.abs(i.z-r.z)<=r.width+1&&e>=Math.floor(a)-1&&e<=Math.ceil(a)+3})?!0:e>=15&&e<=22&&Ut.some((r,o)=>o&&Ua(n,t,Ut[o-1],r)<=3.1)}function Fa(n,e,t=[]){let i={set(o,a,s,c){let f=Dt({x:o,y:a,z:s});return n.set(f.x,a,f.z,c)},get(o,a,s){let c=Dt({x:o,y:a,z:s});return n.get(c.x,a,c.z)},fill(o,a,s,c,f,l,u){let h=Dt({x:o,y:a,z:s}),d=Dt({x:c,y:f,z:l});n.fill(Math.min(h.x,d.x),a,Math.min(h.z,d.z),Math.max(h.x,d.x),f,Math.max(h.z,d.z),u)}};e(i,{stations:dt,ramps:$r,lineZ:()=>0,minX:127,maxX:293,mirrorZ:!0});let r=new Map;for(let o=1;o<Ut.length;o++){let a=Ut[o-1],s=Ut[o],c=Math.ceil(Math.hypot(s[0]-a[0],s[1]-a[1])*2);for(let f=0;f<=c;f++){let l=Math.round(a[0]+(s[0]-a[0])*f/c),u=Math.round(a[1]+(s[1]-a[1])*f/c);r.set(l+","+u,{x:l,z:u})}}for(let{x:o,z:a}of r.values())n.fill(o-3,15,a-3,o+3,22,a+3,9);for(let{x:o,z:a}of r.values())n.fill(o-2,16,a-2,o+2,21,a+2,0),n.fill(o-2,15,a-2,o+2,15,a+2,9);for(let o of t)n.fill(o.x-35,16,o.z-15,o.x+35,21,o.z+15,0);for(let o of dt)i.fill(o.x-35,16,o.z-15,o.x+35,21,o.z+15,0)}var be={id:"jingan",name:"\u9759\u5B89\u5BFA",english:"Jing'an Temple",x:-300,z:32,hallY:16,platformY:6,color:"#bdad79",exits:[{number:6,x:-300,z:23,dir:-1,width:1.3,label:"\u5357\u4EAC\u897F\u8DEF \xB7 \u9759\u5B89\u5BFA\u5C71\u95E8"}]},Me=24,pt=Math.PI*3/4,je=Math.SQRT1_2,zi=296,Ai=zi+Me*pt,Ha=Nt.z+zi,eo=-94+Me*(Math.cos(pt)-1),jr=Ha+Me*Math.sin(pt),Ga=Ai+(166+eo)/je,Ii=62,Ci=Ga+Ii,Kr=Ci+Me*Math.PI/4,Wa=-166-Ii*je-Me*je,Qr=Kr+263+Wa,Ke=[{id:"xintiandi",name:"\u4E00\u5927\u4F1A\u5740\xB7\u65B0\u5929\u5730",english:"Xintiandi",x:Ga,z:0,platformLabel:"B2",color:"#a86352",exits:[{number:6,x:800,z:-9,dir:1,width:1.4,label:"\u5174\u4E1A\u8DEF \xB7 \u4E2D\u5171\u4E00\u5927\u4F1A\u5740",separate:!0}]},{id:"library",name:"\u4E0A\u6D77\u56FE\u4E66\u9986",english:"Shanghai Library",x:Qr,z:0,platformLabel:"B2",color:"#6e9091",exits:[{number:1,x:Qr+9,z:jr-(166+eo)-Ii*je+Me*(Math.sin(pt)-1)-201,dir:-1,width:1.4,label:"\u6DEE\u6D77\u4E2D\u8DEF \xB7 \u6B66\u5EB7\u8DEF"}]}];function Va(n){let e=i=>({x:-94,z:Nt.z+i,dx:0,dz:1});if(n<=zi)return e(n);if(n<=Ai){let i=(n-zi)/Me;return{x:-94+Me*(Math.cos(i)-1),z:Ha+Me*Math.sin(i),dx:-Math.sin(i),dz:Math.cos(i)}}if(n<=Ci){let i=(n-Ai)*je;return{x:eo-i,z:jr-i,dx:-je,dz:-je}}let t=jr-(Ci-Ai)*je;if(n<=Kr){let i=pt-(n-Ci)/Me;return{x:-166-Ii*je-Me*(Math.cos(i)-Math.cos(pt)),z:t-Me*(Math.sin(i)-Math.sin(pt)),dx:-Math.sin(i),dz:Math.cos(i)}}return{x:Wa-(n-Kr),z:t+Me*(Math.sin(pt)-1),dx:-1,dz:0}}var to=Ke.flatMap(n=>[...n.exits.map(e=>({station:n.id,exit:e.number,...e,from:26,to:16,length:18,kind:"entrance"})),{station:n.id,x:n.x-12,z:3,dir:1,from:16,to:6,length:18,width:1.5,kind:"platform"}]),Pi=[...be.exits.map(n=>({station:be.id,exit:n.number,...n,from:26,to:16,length:18,kind:"entrance"})),{station:be.id,x:be.x-12,z:be.z+3,dir:1,from:16,to:6,length:18,width:1.5,kind:"platform"}],Xa=(n,e,t,i,r=0,o=0)=>({x:n,z:e,dx:t,dz:i,localX:r,localZ:o}),Pn=new Map(Ke.map(n=>{let e=Va(n.x);return[n.id,Xa(e.x,e.z,e.dx,e.dz,n.x,0)]})),Ot=to.find(n=>n.separate),Ya=Xa(-158,203,-1,0,Ot.x,Ot.z);function Za(n,e){let t=n.x-e.localX,i=n.z-e.localZ;return{x:e.x+t*e.dx-i*e.dz,y:n.y,z:e.z+t*e.dz+i*e.dx}}function zn(n,e){let t=n.x-e.x,i=n.z-e.z;return{x:e.localX+t*e.dx+i*e.dz,y:n.y,z:e.localZ-t*e.dz+i*e.dx}}var od=(n,e)=>Za({...n,y:26},n.separate?Ya:Pn.get(e.id)),no=(n,e)=>n>=-315&&n<=-116&&e>=150&&e<=283;function io(n){if(!no(n.x,n.z)){let r=rn(n);return r.x<=310?r:{x:-2e3,y:n.y,z:-2e3}}let e=zn(n,Ya),t=(e.x-Ot.x)*Ot.dir;if(t>=-5&&t<=Ot.length+2.5&&Math.abs(e.z-Ot.z)<2.05&&n.y>=26-Math.max(0,t)*10/18-1.1)return e;for(let r of Ke){let o=zn(n,Pn.get(r.id));if(Math.abs(o.x-r.x)<=37.5&&Math.abs(o.z)<=17.5||!r.exits[0].separate&&Math.abs(o.z-r.exits[0].z)<2.8&&Math.abs(o.x-r.exits[0].x)<23)return o}let i=rn(n);return i.x<=310?i:{x:-2e3,y:n.y,z:-2e3}}var sd=n=>Ke.find(e=>Math.abs(n.x-e.x)<37&&Math.abs(n.z)<17&&n.y>=2.7&&n.y<23),ro=(n,e)=>to.find(t=>{let i=(n-t.x)*t.dir;return i>=-2&&i<=t.length+2&&Math.abs(e-t.z)<t.width}),oo=(n,e)=>n?n.from+(n.to-n.from)*Math.max(0,Math.min(1,(e-n.x)*n.dir/n.length)):null;var qa=Ke[0],$a=Pn.get("xintiandi"),Jr=(n,e)=>{let t=Za({x:qa.x+n,y:16,z:e},$a);return[t.x,t.z]},In=[[-176,203],[-179,203],[-179,199],Jr(32,24),Jr(-22,24),Jr(-22,13)];function so(n,e,t,i){let r=i[0]-t[0],o=i[1]-t[1],a=Math.max(0,Math.min(1,((n-t[0])*r+(e-t[1])*o)/(r*r+o*o||1)));return Math.hypot(n-t[0]-a*r,e-t[1]-a*o)}var ad=n=>n.y>=15&&n.y<22.5&&In.some((e,t)=>t&&so(n.x,n.z,In[t-1],e)<3.5);function ao(n){if(!no(n.x,n.z)||n.y<2.7||n.y>=25.8)return!1;let e=io(n);return!!sd(e)||!!ro(e.x,e.z)&&n.y<25.8||ad(n)}var ng=[{...be.exits[0],id:"metro-jingan",line:2,name:"2\u53F7\u7EBF \xB7 \u9759\u5B89\u5BFA",x:-297,y:26,z:23},...Ke.map(n=>{let e=n.exits[0];return{...od({...e,x:e.x-3*e.dir},n),id:"metro-10-"+n.id,name:"10\u53F7\u7EBF \xB7 "+n.name,line:10}})],ig=[...dt,...Ke];function Ln(n){let e=Math.max(0,Math.min(1,(-130-n)/134));return 66+(be.z-66)*e*e*(3-2*e)}function lo(n,e){return Pi.find(t=>{let i=(n-t.x)*t.dir;return i>=-2&&i<=t.length+2&&Math.abs(e-t.z)<t.width})}function Ja(n){return Math.abs(n.x-be.x)<37&&Math.abs(n.z-be.z)<17&&n.y>=2.7&&n.y<23?be:void 0}function co(n){return!!Ja(n)||!!lo(n.x,n.z)&&n.y<25.8||n.y>=2.7&&n.y<11&&n.x>=-335&&n.x<=-130&&Math.abs(n.z-Ln(n.x))<13}var Li=(n,e)=>n+","+e;function ld(n,e,t,i,r,o){let a=new Map;for(let s=n;s<=e;s+=.35){let c=t(s);for(let f of i){let l=c.x-c.dz*f,u=c.z+c.dx*f;for(let h=Math.floor(l-o);h<=l+o;h++)for(let d=Math.floor(u-o);d<=u+o;d++){let p=(h+.5-l)**2+(d+.5-u)**2;if(p<=o**2){let m=Li(h,d),g=a.get(m);g?p<=r**2&&(g.inner=!0):a.set(m,{x:h,z:d,inner:p<=r**2})}}}}return a}var cd,fo=()=>cd??=ld(284,Qr+37,Va,[-8,8],3.5,4.5);function ja(n){return n.y>=2.7&&n.y<11&&n.z>=153&&n.z<=295&&n.x<=-76&&n.x>=-306&&!!fo().get(Li(Math.floor(n.x),Math.floor(n.z)))?.inner}function Ka(n,e,t){if(e<2||e>30)return!1;if(n>=-336&&n<=-130&&e>=2&&e<=11&&Math.abs(t-Math.round(Ln(n)))<=13||(co({x:n,y:e,z:t})||ao({x:n,y:e,z:t}))&&e>=2&&e<=25||e>=2&&e<=10&&n<=-76&&n>=-306&&t>=153&&t<=295&&fo().has(Li(n,t))||e>=15&&e<=22&&In.some((o,a)=>a&&so(n+.5,t+.5,In[a-1],o)<=3.5))return!0;if(no(n,t))for(let o of Ke){let a=zn({x:n+.5,y:e,z:t+.5},Pn.get(o.id));if(e<=22&&a.x>=o.x-37&&a.x<o.x+38&&a.z>=-16&&a.z<17)return!0}let i=io({x:n+.5,y:e,z:t+.5}),r=ro(i.x,i.z)??lo(n+.5,t+.5);if(r){let o=oo(r,r.station==="jingan"?n+.5:i.x);if(e>=Math.floor(o)-1&&e<=Math.ceil(o)+3)return!0}return e>=15&&(n>=-277&&n<=-249&&t>=199&&t<=203||n>=-181&&n<=-154&&t>=202&&t<=204)}function fd(n,e,t){let i=Pn.get(t.id),r={...i,localX:0},o=new Int8Array(3360*31).fill(-1),a=(f,l,u)=>(l*42+u+21)*80+f+40,s={fill(f,l,u,h,d,p,m){for(let g=f;g<=h;g++)for(let y=u;y<=p;y++)for(let b=l;b<=d;b++)o[a(g,b,y)]=m}},c=to.filter(f=>f.station===t.id&&!f.separate).map(f=>({...f,x:Math.round(f.x-t.x)}));e(s,{stations:[{...t,x:0}],ramps:c,minX:-37,maxX:37,lineZ:()=>0});for(let f=Math.floor(r.x)-42;f<=r.x+42;f++)for(let l=Math.floor(r.z)-42;l<=r.z+42;l++){let u=zn({x:f+.5,z:l+.5},r),h=Math.floor(u.x),d=Math.floor(u.z);if(!(h<-40||h>=40||d<-21||d>=21))for(let p=2;p<=29;p++){let m=o[a(h,p,d)];m>=0&&n.set(f,p,l,m)}}}function ud(n){let e=In,t=new Map;for(let i=1;i<e.length;i++){let r=e[i-1],o=e[i];for(let a=Math.floor(Math.min(r[0],o[0])-4);a<=Math.max(r[0],o[0])+4;a++)for(let s=Math.floor(Math.min(r[1],o[1])-4);s<=Math.max(r[1],o[1])+4;s++){let c=so(a+.5,s+.5,r,o);if(c<3.5){let f=Li(a,s);t.set(f,{x:a,z:s,inner:t.get(f)?.inner||c<2.55})}}}for(let{x:i,z:r,inner:o}of t.values()){let a=zn({x:i+.5,z:r+.5},$a);!o&&Math.abs(a.x-qa.x)<35&&a.z>=-15&&a.z<16||(n.set(i,15,r,9),n.set(i,22,r,9),n.fill(i,16,r,i,21,r,o?0:9))}}function Qa(n,e){e(n,{stations:[be],ramps:Pi,lineZ:Ln,minX:-335,maxX:-130});for(let{x:t,z:i,inner:r}of fo().values())t>-110&&i<246||(n.set(t,2,i,3),n.set(t,5,i,3),n.set(t,10,i,3),n.fill(t,3,i,t,4,i,r?0:3),n.fill(t,6,i,t,9,i,r?0:3));for(let t of Ke)fd(n,e,t);ud(n),e(n,{stations:[],ramps:[{...Ot,x:-158,z:203,dir:-1}],minX:1,maxX:0})}var Qe=[{id:"nanjing",name:"\u5357\u4EAC\u4E1C\u8DEF",english:"East Nanjing Road",x:-94,z:66,hallY:16,platformY:6,color:"#8bc9b9",exits:[{number:1,x:-135,z:61.95,dir:1,width:1,label:"\u5357\u4EAC\u4E1C\u8DEF\u5317\u4FA7 \xB7 \u6CB3\u5357\u4E2D\u8DEF"},{number:4,x:-107,z:70.95,dir:-1,width:1,label:"\u5357\u4EAC\u4E1C\u8DEF\u5357\u4FA7 \xB7 \u5F80\u5916\u6EE9"}]},{id:"lujiazui",name:"\u9646\u5BB6\u5634",english:"Lujiazui",x:174,z:31,hallY:16,platformY:6,color:"#c9b1c7",exits:[{number:1,x:153,z:24,dir:1,label:"\u4E16\u7EAA\u5927\u9053 \xB7 \u4E1C\u65B9\u660E\u73E0\u65B9\u5411"},{number:3,x:205,z:24,dir:-1,label:"\u4E16\u7EAA\u5927\u9053 \xB7 \u94F6\u57CE\u4E2D\u8DEF\u65B9\u5411"}]}],mt={id:"centuryPark",name:"\u4E16\u7EAA\u516C\u56ED",english:"Century Park",x:349,z:47,hallY:16,platformY:6,color:"#91b38e",exits:[{number:2,x:315,z:34,dir:1,width:1.4,label:"\u4E16\u7EAA\u516C\u56ED \xB7 \u897F\u5165\u53E3"}],localGuide:["\u4E16\u7EAA\u516C\u56ED\u600E\u4E48\u8D70\uFF1F","\u4ECE2\u53F7\u53E3\u51FA\u7AD9\uFF0C\u5411\u5357\u6CBF\u4EBA\u884C\u9053\u8D70\u5230\u4E16\u7EAA\u516C\u56ED\u897F\u5165\u53E3\uFF0C\u53EF\u53BB\u4E16\u7EAA\u82B1\u949F\u548C\u955C\u5929\u6E56\u3002"]};var el=n=>[...n.exits.map(e=>({station:n.id,exit:e.number,x:e.x,z:e.z,dir:e.dir,from:26,to:16,length:18,width:e.width??1.5,kind:"entrance"})),{station:n.id,x:n.x-12,z:n.z+3,dir:1,from:16,to:6,length:18,width:1.5,kind:"platform"}],Di=Qe.flatMap(el),Ui=el(mt),lg=[be,...Qe,mt],cg=[...Pi,...Di,...Ui],tl=(n,e,t)=>n.find(i=>{let r=(e-i.x)*i.dir;return r>=-2&&r<=i.length+2&&Math.abs(t-i.z)<i.width});function hd(n,e){return tl(Di,n,e)}function dd(n){return Qe.find(e=>Math.abs(n.x-e.x)<37&&Math.abs(n.z-e.z)<17&&n.y>=2.7&&n.y<23)}function pd(n){return!!dd(n)||!!hd(n.x,n.z)&&n.y<25.8||n.y>=2.7&&n.y<11&&n.x>-133&&n.x<212&&Math.abs(n.z-uo(n.x))<13}function uo(n){let e=Qe[0],t=Qe[1],i=Math.max(0,Math.min(1,(n-(e.x+36))/(t.x-36-(e.x+36))));return e.z+(t.z-e.z)*(i*i*(3-2*i))}var on=214,ho=mt.x+36;function po(n){if(n<-94)return Ln(n);if(n<on)return uo(n);let e=Qe[1].z,t=Math.min(1,(n-on)/(mt.x-36-on));return e+(mt.z-e)*t*t*(3-2*t)}function md(n){let e=mt;return Math.abs(n.x-e.x)<37&&Math.abs(n.z-e.z)<17&&n.y>=2.7&&n.y<23?e:void 0}function gd(n){return pd(n)||co(n)||!!md(n)||n.y<25.8&&n.y>=15&&!!tl(Ui,n.x,n.z)||n.x>=on-2&&n.x<=ho+1&&n.y>=2.7&&n.y<11&&Math.abs(n.z-po(n.x))<13}function yd(n,e,t){if(n<on||n>ho||e<2||e>29)return!1;let{x:i,z:r}=mt;return e<=10&&Math.abs(t-Math.round(po(n)))<=12||Math.abs(n-i)<=36&&(e>=15&&e<=22&&Math.abs(t-r)<=16||e<=11&&Math.abs(t-r)<=12)?!0:Ui.some(o=>{let a=(n-o.x)*o.dir;if(a<-3||a>o.length+3||t<Math.floor(o.z-(o.width??1.5)+.001)||t>Math.floor(o.z+(o.width??1.5)-.001))return!1;let s=oo(o,n);return e>=Math.floor(s)-1&&e<=Math.ceil(s)+3})}function nl(n,e,t){return Ba(n,e,t)||Ka(n,e,t)||yd(n,e,t)||xd({x:n,y:e,z:t})||Di.some(i=>Math.abs(t-i.z)<2&&(n-i.x)*i.dir>=-2&&(n-i.x)*i.dir<=i.length+1&&e>=i.to-1&&e<=29)}function Dn(n,{stations:e=Qe,ramps:t=Di,lineZ:i=uo,minX:r=-133,maxX:o=213,mirrorZ:a=!1}={}){for(let s=r;s<=o;s++){let c=Math.round(i(s));n.fill(s,2,c-12,s,10,c+12,3),n.fill(s,3,c-11,s,9,c+11,0),n.fill(s,5,c-5,s,5,c+5,9)}for(let s of e)n.fill(s.x-36,15,s.z-16,s.x+36,22,s.z+16,9),n.fill(s.x-35,16,s.z-15,s.x+35,21,s.z+15,0),n.fill(s.x-36,2,s.z-12,s.x+36,11,s.z+12,9),n.fill(s.x-35,3,s.z-11,s.x+35,10,s.z+11,0),n.fill(s.x-35,5,s.z-5,s.x+35,5,s.z+5,9);for(let s of e)for(let c of[s.x-36,s.x+36])for(let f of[-1,1])n.fill(c,3,s.z+f*8-2,c,10,s.z+f*8+2,0);for(let s of t)for(let c=-3;c<=s.length+3;c++){let f=s.x+c*s.dir,l=s.from+(s.to-s.from)*Math.max(0,Math.min(1,c/s.length)),u=c<=0||c>=s.length;if(s.kind==="entrance"&&s.station==="nanjing"){let d=s.z<66,p=d?61:70,m=d?62:71,g=d?59:68,y=d?63:73;if(c<=0)n.fill(f,26,p,f,29,m,0),n.fill(f,25,g,f,25,y,9);else if(c>=s.length)n.fill(f,15,p,f,15,m,9),n.fill(f,16,p,f,21,m,0),n.fill(f,22,g,f,25,y,9);else{n.fill(f,26,p,f,29,m,0);for(let b=g;b<=y;b++)b>=p&&b<=m||n.set(f,25,b,9);if(c<=6)n.fill(f,Math.floor(l)-1,p,f,Math.ceil(l)+3,m,0);else{n.fill(f,25,p,f,25,m,9);let b=Math.min(24,Math.ceil(l)+3);n.fill(f,Math.floor(l)-1,p,f,b,m,0),b<24&&n.fill(f,b+1,p,f,24,m,3)}}}else{let d=s.width??1.5,p=a?Math.ceil(s.z-d+.001):Math.floor(s.z-d+.001),m=a?Math.ceil(s.z+d-.001):Math.floor(s.z+d-.001),g=Math.floor(s.z)-1,y=Math.floor(s.z)+1,b=Math.floor(l)-(u?0:1),E=Math.ceil(l)+3;s.kind==="entrance"&&s.station==="lujiazui"?(n.fill(f,b,g,f,E,y,0),b<=24&&n.fill(f,b,p,f,Math.min(24,E),m,0),u&&n.fill(f,Math.floor(l)-1,g,f,Math.floor(l)-1,y,9)):(n.fill(f,b,p,f,E,m,0),u&&n.fill(f,Math.floor(l)-1,p,f,Math.floor(l)-1,m,9))}}for(let s of e)n.fill(s.x-35,16,s.z-15,s.x+35,21,s.z+15,0)}function il(n){Dn(n,{stations:[mt],ramps:Ui,lineZ:po,minX:on,maxX:ho})}function xd(n){return gd(n)||ka(n)||Na(n)||ao(n)||ja(n)}var gt=Pt.find(n=>n.id==="peace"),Ni=Pt.find(n=>n.id==="pudong-infill-southeast-2"),rl=[{id:"peace-suite",name:"\u6211\u7684\u5916\u6EE9\u603B\u7EDF\u5957\u623F",x:gt.x,z:gt.z,y:47,rx:6,rz:5,view:1,balcony:!0,balconyDepth:3,lobby:{x:gt.x+3.5,y:26,z:gt.z+.5},target:{x:189.5,y:80,z:106.5}},{id:"tomson-suite",name:"\u6211\u7684\u6C64\u81E3\u4E00\u54C1\u6C5F\u666F\u5957\u623F",x:Ni.x,z:Ni.z,y:77,rx:4,rz:6,view:-1,balcony:!0,balconyDepth:2,lobby:{x:Ni.front-1.5,y:26,z:Ni.z+.5},target:{x:55,y:31,z:137}}];function ol(n){for(let e of rl){let{x:t,z:i,y:r,rx:o,rz:a}=e;if(n.fill(t-o,r-1,i-a,t+o,r+4,i+a,9),n.fill(t-o+1,r,i-a+1,t+o-1,r+3,i+a-1,0),n.fill(t+e.view*o,r,i-a+1,t+e.view*o,r+3,i+a-1,0),n.fill(t-1,r,i-a,t+1,r+2,i-a,0),e.balcony){let s=t+e.view*o,c=s+e.view*e.balconyDepth;n.fill(Math.min(s,c),r-1,i-a+1,Math.max(s,c),r-1,i+a-1,9),n.fill(Math.min(s,c),r,i-a+1,Math.max(s,c),r+3,i+a-1,0)}}n.fill(gt.x+2,26,gt.z-3,gt.x+5,29,gt.z+2,0)}function sl(n,e,t){return rl.some(i=>e>=i.y-1&&e<=i.y+4&&Math.abs(n-i.x)<=i.rx+(i.balconyDepth??0)&&Math.abs(t-i.z)<=i.rz)}var Ie={bounds:{minX:316,maxX:383,minZ:45,maxZ:124},arrival:{x:321.5,y:26,z:58.5,name:"\u4E16\u7EAA\u516C\u56ED \xB7 \u897F\u5165\u53E3",viewTarget:{x:331,y:27.8,z:66}},lake:{x:342,z:85},flowerClock:{minX:326,maxX:336,minZ:62,maxZ:71},bridge:{rails:[356,360],fromZ:82,toZ:96},signs:[[324.5,30.1,58.5,"\u4E16\u7EAA\u516C\u56ED \xB7 \u955C\u5929\u6E56 / \u4E16\u7EAA\u82B1\u949F"],[342.5,29,67.5,"\u955C\u5929\u6E56 \xB7 \u6E56\u6EE8\u89C2\u666F\u53F0"],[358.5,29.4,80.5,"\u4E91\u5E06\u6865 \xB7 \u9E1F\u7C7B\u4FDD\u62A4\u533A"],[369.5,29.2,60.5,"\u4E61\u571F\u7530\u56ED\u533A \xB7 \u7530\u57C2\u4E0E\u82B1\u5703"],[355.5,29,112.5,"\u758F\u6797\u8349\u576A \xB7 \u6162\u8DD1\u9053"]]},{bounds:yt}=Ie;var Un=(n,e,t,i,r,o)=>((n-t)/r)**2+((e-i)/o)**2,Md=[[320,59],[335,59],[347,61],[354,66],[358,74],[358,99],[354,105],[347,111],[335,111],[327,105],[322,94],[321,77],[320,69],[320,59]],bd=[[[308,58],[323,58]],[[338,59],[341,67]],[[352,64],[359,57],[371,58],[378,65],[380,76],[380,97],[375,107],[367,111],[347,111]],[[353,115],[352,124],[352,127]],[[333,110],[344,118],[352,118]]],mo={walking:[[321,69],[321,76],[322,92],[323,99],[328,104],[329,107],[324,107],[322,106],[321,102],[320,95],[319,87],[319,75],[321,69]],running:[[327,108],[334,115],[344,119],[357,119],[367,113],[366,109],[352,109],[337,108],[327,108]],cycling:[[358,74],[358,99],[362,104],[371,108],[378,102],[380,96],[380,74],[376,63],[370,59],[363,61],[358,67],[358,74]]};function al(n,e,t){if(n<yt.minX||n>yt.maxX||e<yt.minZ||e>yt.maxZ)return t;let i=(Math.sin(n*1.2+e*.65)+Math.cos(e*.8-n*.4))*.026,r=Math.min(Un(n,e,342,85,13.8,17.8),Un(n,e,337,92,8.8,10.2)),o=Un(n,e,369,88,8.8,15.5),a=Un(n,e,370,88,3.5,6)<=1+i,s=Un(n,e,356,88,11.5,4.5),c=Math.min(r,s,a?1/0:o)-i;return c<.8?18:c<=1?21:c<1.13?24:t}var _d=(n,e,t,i,r,o)=>{let a=r-t,s=o-i,c=Math.max(0,Math.min(1,((n-t)*a+(e-i)*s)/(a*a+s*s)));return(n-t-c*a)**2+(e-i-c*s)**2};function Nn(n,e,t,i=6){for(let r=1;r<e.length;r++){let[o,a]=e[r-1],[s,c]=e[r];for(let f=Math.floor(Math.min(o,s)-t);f<=Math.max(o,s)+t;f++)for(let l=Math.floor(Math.min(a,c)-t);l<=Math.max(a,c)+t;l++){let u=n.surfaceAt(f,l);u<25||_d(f,l,o,a,s,c)>t**2||n.fill(f,u-1,l,f,25,l,i)}}}function Oi(n,e,t,i,r=2){if(n.get(e,25,t)===1){n.fill(e,26,t,e,25+i,t,4);for(let o=i-1;o<=i+1;o++)n.disc(e,26+o,t,o===i-1?r-.45:r,5);n.set(e,28+i,t,5)}}function Sd(n){n.fill(316,25,54,333,25,61,9);for(let o of[54,62])n.fill(318,26,o,319,30,o,9),n.fill(320,26,o,320,29,o,4);n.fill(317,30,54,321,30,62,9),n.fill(318,31,55,320,31,61,3);let{minX:e,maxX:t,minZ:i,maxZ:r}=Ie.flowerClock;n.fill(e-1,25,i-1,t,25,r,9),n.fill(e,26,i,t-1,26,r-1,5),n.fill(332,27,i,t-1,27,r-1,5)}function vd(n){n.fill(339,25,64,343,25,72,7);for(let r of[68,71])for(let o of[339,343])n.fill(o,n.surfaceAt(o,r)-1,r,o,26,r,4);n.fill(339,26,72,343,26,72,4);for(let r of[339,343])n.fill(r,26,69,r,26,72,4);let{rails:e,fromZ:t,toZ:i}=Ie.bridge;for(let r=t-2;r<=i+1;r++){for(let o=357;o<=359;o++)n.fill(o,24,r,o,25,r,9);if(r>=t&&r<i)for(let o of e)n.set(o,26,r,9)}for(let r of[t+1,i-2])for(let o of e)n.fill(o,n.surfaceAt(o,r)-1,r,o,27,r,9);for(let r=69;r<=103;r++)for(let o=327;o<=378;o++)n.surfaceAt(o,r)!==25||n.get(o,25,r)||(o<356?n.set(o,24,r,(o*3+r*5)%7<2?3:6):(n.set(o,24,r,2),(o+r*3)%5<2&&n.set(o,25,r,5)))}function Ed(n){for(let[e,t,i,r]of[[321,49,6,2],[326,49,5,2],[338,52,6,2],[345,52,5,2],[352,52,6,2],[359,49,5,2],[317,73,7,2],[318,81,6,2],[325,84,5,2],[317,89,6,2],[318,101,7,2],[321,113,6,2],[328,117,7,2],[338,120,5,2],[363,120,6,2],[376,115,5,2],[371,86,5,2],[369,90,5,2],[376,69,5,2],[374,51,6,2],[379,49,5,2]])Oi(n,e,t,i,r);for(let e=324;e<=330;e+=3)for(let t of[99,105,113])n.get(e,25,t)===1&&Oi(n,e,t,4,2);for(let[e,t,i]of[[326,96,5],[327,102,5],[332,107,5],[331,111,6],[333,115,5]])Oi(n,e,t,i,2.4);for(let[e,t,i]of[[334,70,5],[349,66,6],[352,102,6],[364,76,5],[374,100,6]])if(Oi(n,e,t,i,2.6),n.get(e,26,t)===4)for(let[r,o]of[[-2,0],[2,0],[0,2]])n.set(e+r,25+i,t+o,5),n.set(e+r,24+i,t+o,5);for(let e=363;e<=372;e+=2)for(let t=47;t<=54;t++)n.set(e,25,t,2),(t+e)%3!==1&&n.set(e,26,t,12);for(let e of[372,377])for(let t of[110,113])n.fill(e,26,t,e,29,t,4);n.fill(371,29,109,378,29,114,9),n.fill(372,30,110,377,30,113,4),n.fill(372,25,110,377,25,113,7);for(let[e,t]of[[333,72],[347,62],[345,114],[363,120]])n.surfaceAt(e,t)===26&&n.fill(e-1,26,t,e+1,26,t,7)}function ll(n){for(let e=yt.minX;e<=yt.maxX;e++)for(let t=yt.minZ;t<=yt.maxZ;t++){let i=n.surfaceAt(e,t);i>=25&&n.set(e,i-1,t,1)}Nn(n,Md,1.45);for(let e of bd)Nn(n,e,1.35);Nn(n,mo.walking,1.2),Nn(n,mo.running,1.4,8),Nn(n,mo.cycling,1.35,3),Sd(n),vd(n),Ed(n)}var Td=[[173,216],[234,249],[259,267],[284,289],[308,293],[338,291],[357,299]];function Rd(n,e){for(let t=1;t<n.length;t++){let[i,r]=n[t-1],[o,a]=n[t];if(e<=o)return Math.round(r+(a-r)*(e-i)/(o-i))}return n.at(-1)[1]}function et(n){return n<=234?Math.ceil(pn(n))+2:Rd(Td,n)}function fl(n,e){if(e<174||e>357)return!1;let t=et(e);return n>=t&&n<=t+(e<214?3:10)}var kt={palace:{x:340,z:334,rx:23,rz:19,top:52},arena:{x:326,z:294,rx:21,rz:15,top:43},arrival:{x:377.5,y:26,z:303.5,name:"\u4E2D\u534E\u827A\u672F\u5BAB \xB7 \u4E16\u535A\u56ED",viewTarget:{x:340,y:39,z:334}},concert:{x:326.5,y:26,z:310.5,name:"\u6885\u8D5B\u5FB7\u65AF-\u5954\u9A70\u6587\u5316\u4E2D\u5FC3",viewTarget:{x:326,y:31,z:294}},river:{x:296.5,y:26,z:315.5,name:"\u4E16\u535A\u6EE8\u6C5F \xB7 \u4E09\u9053",viewTarget:{x:286,y:25,z:291}},bicycle:{x:302.5,z:316.5},bounds:{minX:215,maxX:394,minZ:173,maxZ:357},signs:[[215.5,28.6,174.5,"\u6D66\u4E1C\u6EE8\u6C5F \xB7 \u5357\u884C\uFF1A\u5357\u6D66\u5927\u6865 / \u4E16\u535A\u56ED"],[244.5,28.7,218.5,"\u4E16\u535A\u6EE8\u6C5F \xB7 \u6F2B\u6B65\u9053 / \u8DD1\u6B65\u9053 / \u9A91\u884C\u9053"],[298.5,28.6,314.5,"\u4E16\u535A\u56ED \xB7 \u5411\u4E1C\uFF1A\u4E2D\u534E\u827A\u672F\u5BAB"],[304.5,28.4,271.5,"\u6D66\u4E1C\u5357\u6BB5 \xB7 \u5858\u6865 / \u5357\u7801\u5934"],[276.5,29,246.5,"\u5357\u7801\u5934 \xB7 \u6EE8\u6C5F\u827A\u672F\u4ED3"],[326.5,29.5,308.5,"\u6885\u8D5B\u5FB7\u65AF-\u5954\u9A70\u6587\u5316\u4E2D\u5FC3 \xB7 \u5357\u5165\u53E3"],[332.5,30,319.5,"\u4E2D\u534E\u827A\u672F\u5BAB \xB7 2010 \u4E0A\u6D77\u4E16\u535A\u4F1A\u4E2D\u56FD\u9986"],[309.5,29,326.5,"\u4E16\u535A\u8F74 \xB7 \u4E16\u535A\u6E90\u4E0E\u9633\u5149\u8C37"],[319.5,30.3,350.5,"\u4E2D\u534E\u827A\u672F\u5BAB\u7AD9 \xB7 \u5730\u94C1 8 \u53F7\u7EBF \xB7 3\u53F7\u53E3\u5730\u9762\u6807\u8BC6"]]};var go=-224,ul=Array.from({length:582},(n,e)=>{let t=e+go;return t<=234?Math.floor(pn(t))+2:et(t)}),cl=(n,e,t,i=0)=>Math.abs(n-t.x)<=t.rx+i&&Math.abs(e-t.z)<=t.rz+i;function hl(n,e,t){return e>=25&&t>=235&&t<=357&&(n>=et(t)&&n<=et(t)+10||cl(n,t,kt.palace,2)||cl(n,t,kt.arena,2))}function wd(n){for(let e=174;e<=357;e++){let t=et(e),i=et(e-1),r=(e<214?3:10)+Math.max(0,i-t);for(let a=0;a<=r;a++){let s=t+a;e<=234&&n.get(s,25,e)===0&&n.fill(s,21,e,s,24,e,3);let c=a===0?3:a<=3?9:a<=5?8:a===6||a===10?1:3;n.set(s,25,e,a===8&&e%7<2?9:c)}let o=et(e+1);e>=179&&(e<195||e>213)&&(e<340||e>344)&&e!==357&&(n.fill(t,26,e,Math.max(t,o-1),26,e,9),e%12===2&&(n.fill(t,27,e,t,28,e,3),n.set(t,29,e,12)))}}function Ad(n){let{x:e,z:t}=kt.palace;n.fill(e-23,25,t-20,e+23,25,t+20,9);for(let i of[-9,9])for(let r of[-7,7])n.fill(e+i-2,26,t+r-2,e+i+2,39,t+r+2,8),n.fill(e+i,27,t+r-2,e+i,36,t+r-2,3),n.fill(e+i,27,t+r+2,e+i,36,t+r+2,3);for(let[i,r,o]of[[37,11,9],[39,13,11],[41,15,13],[43,17,15],[45,19,16],[47,21,18],[49,23,19]]){n.fill(e-r+1,i+1,t-o+1,e+r-1,i+1,t+o-1,3);for(let a of[-9,-5,-1,4,8])n.fill(e+a,i,t-o,e+a+1,i+1,t+o,8);for(let a of[-7,-3,2,6])n.fill(e-r,i,t+a,e+r,i+1,t+a+1,8);for(let a of[-1,1])n.fill(e-r,i+1,t+a*o,e+r,i+1,t+a*o,8),n.fill(e+a*r,i+1,t-o,e+a*r,i+1,t+o,8)}n.fill(e-23,51,t-19,e+23,51,t+19,8),n.fill(e-18,52,t-15,e+18,52,t+15,3);for(let i of[-16,0,16])n.fill(e+i,26,t-22,e+i,34,t-22,9),n.fill(e+i+1,32,t-22,e+i+4,34,t-22,8),n.set(e+i+1,34,t-22,12);n.fill(e-19,25,t-1,e+7,25,t+1,6)}function Cd(n){let{x:e,z:t,rx:i,rz:r}=kt.arena;for(let[o,a,s]of[[26,.78,3],[27,.82,3],[28,.85,3],[29,.9,3],[30,.94,3],[31,.97,3],[32,1,9],[33,1,11],[34,1,11],[35,1,9],[36,.99,9],[37,.96,9],[38,.9,9],[39,.82,9],[40,.7,9],[41,.53,9],[42,.31,9]]){let c=i*a,f=r*a;for(let l=-Math.floor(c);l<=c;l++)for(let u=-Math.floor(f);u<=f;u++){if((l/c)**2+(u/f)**2>1)continue;let d=(l/(c-1.7))**2+(u/(f-1.7))**2;(o>=39||d>1)&&n.set(e+l,o,t+u,s)}}for(let o=-16;o<=16;o++)for(let a=-12;a<=12;a++){let s=Math.hypot(o/16,a/12);if(s>1)continue;n.set(e+o,25,t+a,6);let c=Math.abs(o)<=2&&a>0;if(s<.56||c||a<-6&&Math.abs(o)<=8)continue;let f=Math.min(5,Math.floor((s-.56)*13));f&&n.fill(e+o,26,t+a,e+o,25+f,t+a,Math.abs(a)<=1?9:7)}n.fill(e-2,26,t+7,e+2,29,t+15,0),n.fill(e-2,25,t+8,e+2,25,t+17,9),n.fill(e-7,26,t-8,e+7,27,t-4,3),n.fill(e-6,28,t-8,e+6,32,t-8,11),n.fill(e-5,30,t-7,e+5,31,t-7,12),n.fill(e-2,35,t-2,e+2,37,t+2,3);for(let o of[-1,1])n.fill(e-1,36,t+2*o,e+1,36,t+2*o,12),n.fill(e+2*o,36,t-1,e+2*o,36,t+1,12)}function zd(n){for(let e=314;e<=351;e++)n.fill(et(e)+10,25,e,308,25,e,9);n.fill(302,25,314,310,25,351,9);for(let e of[319,345])for(let t=0;t<4;t++){let i=1+t,r=26+t*2;for(let o of[-1,1])n.fill(309-i,r,e+o*i,309+i,r+1,e+o*i,11),n.fill(309+o*i,r,e-i,309+o*i,r+1,e+i,11)}for(let e of[316,322])n.fill(e,26,351,e,28,352,9);n.fill(316,29,351,322,29,352,11),n.fill(315,25,348,323,25,355,9);for(let[e,t]of[[305,333],[314,355]]){n.fill(e-2,25,t-2,e+2,25,t+2,9);for(let i of[-2,2])for(let r of[-2,2])n.fill(e+i,26,t+r,e+i,28,t+r,3);n.fill(e-2,29,t-2,e+2,29,t+2,9)}}function Id(n){for(let[e,t,i,r]of[[371,325,6,4],[368,345,7,4]]){n.fill(e,25,t,e+i,25,t+r,9),n.fill(e,29,t,e+i,29,t+r,9),n.fill(e+1,30,t+1,e+i-1,30,t+r-1,3);for(let o of[0,i])n.fill(e+o,26,t,e+o,28,t+r,9);n.fill(e,26,t,e+i,28,t,11)}for(let[e,t]of[[304,327],[304,341],[372,319],[375,338]])n.fill(e,26,t,e,29,t,4),n.fill(e-1,29,t-1,e+1,30,t+1,5),n.set(e,31,t,5)}var Pd=[[330,234,6,4,15],[345,234,5,4,18],[377,233,7,4,13],[333,259,7,5,12],[350,260,4,4,16],[378,258,7,5,11],[352,283,5,4,12],[380,282,8,5,8],[327,220,5,3,10],[345,220,5,3,12],[375,217,6,4,10],[322,241,4,3,8],[347,244,4,2,7],[370,243,5,3,11],[324,265,4,3,7],[371,265,4,2,8],[289,233,6,4,11],[299,256,5,5,12],[307,286,5,3,8],[380,319,6,3,10],[387,330,5,4,13],[385,348,6,4,9]],Ld=[[331,-114,6,4,11],[354,-106,7,5,14],[369,-89,5,4,17],[394,-63,4,5,13],[337,-39,6,4,14],[352,-43,5,5,19],[370,-22,5,4,11],[395,-21,3,5,16],[331,12,5,5,15],[350,16,7,5,14],[373,20,6,4,17],[391,23,5,5,12],[340,34,6,3,10],[369,34,5,4,11],[391,56,4,5,15],[392,87,4,5,12],[391,113,4,5,17],[335,143,6,5,16],[354,142,7,4,12],[377,143,6,4,15],[391,153,4,4,11],[329,166,5,4,16],[345,168,6,5,18],[371,171,7,5,13],[389,182,5,5,14],[329,192,5,4,12],[354,198,5,4,14],[373,198,6,5,12]];function Dd(n,e,t,i,r,o,a,s){let c=25+a,f=s===1,l=f?8:9;for(let u=t-r-1;u<=t+r+1;u++)for(let h=i-o-1;h<=i+o+1;h++)if(e(u,h)&&!pa(u,h,2)||!n.get(u,25,h)||n.get(u,26,h)||n.get(u,28,h)||Math.abs(u-t)<=r&&Math.abs(h-i)<=o&&n.get(u,25,h)===3)return;n.fill(t-r,25,i-o,t+r,25,i+o,9),n.fill(t-r,26,i-o,t+r,c,i+o,l),n.fill(t-r+1,c+1,i-o+1,t+r-1,c+1,i+o-1,s===2?9:3);for(let u=28;u<c-1;u+=3)for(let h of[-1,1]){for(let d=1-r;d<r-1;d+=3)n.fill(t+d,u,i+h*o,t+d+1,u+1,i+h*o,11),s===0&&u>29&&d%2===0&&n.fill(t+d,u-1,i+h*(o+1),t+d+1,u-1,i+h*(o+1),9);for(let d=1-o;d<o;d+=3)n.set(t+h*r,u,i+d,11);f&&n.fill(t-r,u-1,i+h*o,t+r,u-1,i+h*o,9)}if(s===2){n.fill(t-r,26,i+o,t+r,28,i+o,11);for(let u of[-r,0,r])n.fill(t+u,26,i+o,t+u,29,i+o,3);n.fill(t-r,29,i+o,t+r,29,i+o+1,9)}if(f)for(let u=1-o;u<o;u++){let h=c+o-Math.abs(u);n.fill(t-r+1,c+1,i+u,t+r-1,h,i+u,8)}}function Ud(n,e){let t=Ie.bounds;n.fill(t.minX-3,25,t.minZ-3,t.maxX+3,25,t.minZ-2,3),n.fill(t.minX-3,25,t.maxZ+2,t.maxX+3,25,t.maxZ+3,3),n.fill(t.minX-3,25,t.minZ-2,t.minX-2,25,t.maxZ+2,3),n.fill(t.maxX+2,25,t.minZ-2,t.maxX+3,25,t.maxZ+2,3);for(let[o,a]of[...Pd,...Ld].entries())Dd(n,e,...a,o%3);let i=276,r=239;n.fill(i-5,25,r-6,i+5,25,r+6,9);for(let o of[-4,0,4])n.fill(i-3,26,r+o-1,i+3,34,r+o+1,3),n.fill(i-4,34,r+o-1,i+4,35,r+o+1,9);n.fill(i-4,30,r-6,i-4,32,r+6,11),n.fill(i-5,33,r-6,i-3,33,r+6,9),n.fill(i+3,36,r-5,i+3,39,r-4,8)}function dl(n,e){wd(n),n.fill(298,25,311,325,25,318,9),n.fill(310,25,317,316,25,348,9),n.fill(325,25,305,332,25,318,9),n.fill(310,25,346,320,25,360,9),Ad(n),Cd(n),zd(n),Id(n),Ud(n,e);for(let t=311;t<=315;t++){let i=et(t)+5;n.set(i,25,t,8)}}var pl=[{left:-261,right:-247,back:5,front:7,doors:[-258,-250],accent:9},{left:-244,right:-229,back:1,front:7,doors:[-241,-232],accent:3},{left:-226,right:-215,back:1,front:7,doors:[-222],accent:9}],ml={bounds:{minX:-276,maxX:-215,minZ:1,maxZ:48},exhibition:{minX:-276,maxX:-246,minZ:20,maxZ:48},spire:{x:-268+.5,y:59.95,z:36+.5},arrival:{x:-268+.5,y:26,z:22.5,name:"\u4E0A\u6D77\u5C55\u89C8\u4E2D\u5FC3",viewTarget:{x:-268+.5,y:39,z:36+.5}},signs:[[-268+.5,33.5,29-2.15,"\u4E0A\u6D77\u5C55\u89C8\u4E2D\u5FC3"],[-237.5,30.65,8.85,"\u6052\u9686\u5E7F\u573A"]]};function Nd(n){n.fill(-276,25,20,-262,25,32,9),n.fill(-270,25,20,-266,25,35,6);for(let s of[-1,1]){let c=-268+s*5;n.fill(c-1,25,22,c+1,25,25,1),n.set(c,26,23,5),n.set(c,26,24,5)}n.fill(-275,26,32,-262,35,41,9),n.fill(-273,26,32,-264,31,39,0),n.fill(-270,25,32,-266,25,39,6),n.fill(-274,32,28,-262,33,32,9),n.fill(-275,34,27,-262,34,41,9),n.fill(-274,35,29,-263,35,40,6);for(let s of[-274,-272,-264,-262])n.fill(s,26,29,s,31,29,9),n.set(s,26,28,6),n.set(s,31,28,6);for(let s of[-274,-272,-264,-262])n.fill(s,28,32,s,30,32,3);n.fill(-271,36,30,-265,36,33,9),n.fill(-270,37,31,-266,37,33,6);let i=-276,r=-246,o=35,a=48;n.fill(i,25,o,r,25,a,9),n.fill(i,26,42,r,31,a,9),n.fill(-261,26,o,r,31,41,9),n.fill(i,32,42,r,32,a,6),n.fill(-261,32,o,r,32,41,6);for(let s=-260;s<r;s+=3)n.fill(s,27,o,s,29,o,3);for(let s=i+2;s<r;s+=3)n.fill(s,27,a,s,29,a,3);for(let s of[i+2,r-2])n.fill(s-1,32,44,s+1,34,46,9),n.fill(s-1,35,44,s+1,35,46,7),n.set(s,36,45,7);n.fill(-271,36,33,-265,40,39,9),n.fill(-270,41,34,-266,45,38,9);for(let s of[34,38])for(let c of[-269,-267])n.fill(c,42,s,c,44,s,3);n.fill(-271,45,33,-265,45,39,6),n.fill(-270,46,34,-266,47,38,7),n.fill(-269,48,35,-267,49,37,7),n.fill(-268,50,36,-268,58,36,7)}function Od(n,{left:e,right:t,back:i,front:r,doors:o,accent:a}){n.fill(e,25,i,t,25,r+1,9),n.fill(e,26,i,t,30,r,9),n.fill(e+1,26,i+1,t-1,29,r-1,0),n.fill(e,31,i,t,31,r-1,a);for(let s=e+1;s<t;s++){if(o.includes(s)){n.fill(s-1,26,r-1,s,28,r,0);continue}o.includes(s+1)||(s-e)%4===0&&!o.includes(s-1)||n.fill(s,27,r,s,29,r,11)}for(let s of o)n.fill(s-2,29,r+1,s+1,29,r+1,a)}function gl(n){Nd(n);for(let e of pl)Od(n,e)}var xg=pl.flatMap(({doors:n,front:e})=>n.map(t=>[t,e+2]));var kd=[{wall:8,stone:6,roof:3,awning:7},{wall:9,stone:6,roof:3,awning:8},{wall:6,stone:9,roof:8,awning:4}];function Bd(n,e,t,i,r,o,a){let{wall:s,stone:c,awning:f}=a;for(let l=e;l<=t;l++){let u=l-e,h=l===t||u%4===0;if(n.fill(l,26,i,l,r,i,h?c:s),!h){u%4===2&&l<=t-2?(n.fill(l,26,i,l,28,i,4),n.set(l,29,i,9)):n.fill(l,27,i,l,29,i,11);for(let d=32;d+2<r;d+=4)n.set(l,d,i,c),u%4!==3&&n.fill(l,d+1,i,l,d+2,i,11)}}n.fill(e,30,i+o,t,30,i+o,c),n.fill(e,r,i+o,t,r,i+o,c);for(let l=e+1;l+2<t;l+=8)n.fill(l,29,i+o,l+2,29,i+o,f),n.set(l+1,29,i+o,c)}function sn(n,[e,t,i,r,o,a]){let s=kd[a],c=Math.sign(r-i),f=Math.min(i,r),l=Math.max(i,r);n.fill(e,25,f,t,25,l,9),n.fill(e,26,f,t,o,l,s.wall);for(let u=27;u<o-2;u+=4)for(let h of[e,t])for(let d=f+2;d<=l-2;d+=3)n.fill(h,u,d,h,u+1,d,11);for(let u=e+2;u<=t-2;u+=3)n.fill(u,28,i,u,29,i,11);Bd(n,e,t,r,o,c,s),n.fill(e,o,f,t,o,l,s.stone),n.fill(e+1,o+1,f+1,t-1,o+1,l-1,s.roof),a!==1&&l-f>=5&&n.fill(e+2,o+2,f+2,t-2,o+2,l-2,s.roof),a===1&&n.fill(e+2,o+2,f+1,e+3,o+2,f+1,3)}function ki([n,e,t,i]){let r=Math.sign(i-t),o=(e-n+1)/2;return{x:n+o,y:28.65,z:i+(r>0?1.42:-.42),radiusSq:o**2+12,strength:.94}}var yl=[[-193,-183,3,7,35,0],[-182,-173,0,7,36,1],[-167,-159,3,7,37,2],[-158,-148,3,6,34,0],[-147,-132,3,7,36,1],[-126,-116,3,7,35,0],[-115,-103,3,6,37,2],[-102,-91,3,7,36,1],[-85,-75,3,7,34,0],[-74,-63,1,7,36,2],[-57,-46,3,7,37,1],[-45,-37,1,7,35,0],[-36,-31,3,7,34,2],[-198,-186,29,21,36,1],[-174,-163,29,21,35,0],[-157,-145,28,21,37,2],[-144,-132,29,22,36,1],[-131,-115,29,21,35,0],[-108,-96,28,21,36,1],[-85,-74,29,21,37,2],[-73,-68,29,21,34,0],[-51,-38,24,21,35,1]],Hd={minX:-202,maxX:-31,minZ:-22,maxZ:40,minY:25,maxY:39},Gd=[-196,-170,-129,-88,-60],Wd=[-160,-110,-88,-54],Vd=n=>Math.ceil(Le(n)+De(n))+2;function Xd(n,e,t){n.fill(e,25,t-1,e,25,t+1,1),n.fill(e,26,t,e,29,t,4),n.disc(e,29,t,1,5),n.disc(e,30,t,2,5),n.disc(e,31,t,1,5)}function xl(n,e){for(let t=-201;t<=-31;t++)for(let i of[8,9,10,18,19,20]){let r=n.get(t,25,i);r&&r!==3&&!e(t,i)&&!n.get(t,26,i)&&n.set(t,25,i,9)}for(let t of yl)sn(n,t);for(let t of Gd)for(let i=t-1;i<=t+1;i++)n.fill(i,25,Vd(i),i,25,8,9);for(let t of Wd)n.fill(t-1,25,19,t+1,25,39,9);for(let[t,i]of[[-200,6],[-93,22],[-57,21]])Xd(n,t,i)}var Eg=yl.map(ki),Tg={...Hd,minZ:5,maxZ:24,maxY:31};var _l=[[-156,-152,86,93,34,0],[-140,-135,86,93,36,1],[-117,-110,86,93,35,2],[-91,-83,86,93,34,1],[-26,-22,87,93,33,0],[-180,-175,112,106,34,0],[-160,-152,113,105,35,1],[-137,-129,112,105,33,2],[-117,-112,112,105,34,0],[-94,-91,111,106,33,2],[-86,-83,111,105,33,0],[-21,-15,111,105,36,1],[-117,-112,116,120,34,0],[-108,-100,117,121,35,2],[-99,-91,116,120,34,1],[-86,-78,116,120,36,0],[-77,-72,117,121,33,2],[-67,-61,116,120,35,1],[-60,-54,116,120,33,0],[-49,-38,116,121,36,2],[-33,-20,116,120,34,0],[-116,-112,137,132,34,1],[-108,-100,137,132,35,0],[-99,-91,137,133,34,2],[-86,-78,137,132,33,0],[-77,-72,137,132,35,1],[-67,-60,137,133,34,2],[-59,-56,137,132,33,0],[-52,-44,137,132,35,1],[-40,-33,137,133,34,0],[-29,-20,137,132,36,2]],Sl=[[-116,-112,156,160,34,0],[-94,-90,156,160,34,2],[-67,-56,155,160,35,0],[-52,-44,156,160,34,2],[-40,-33,156,160,33,0],[-16,-7,156,160,35,2],[-3,6,156,160,34,0],[9,16,156,160,33,2],[20,27,154,160,35,0],[30,37,154,160,36,2],[41,47,155,160,34,0],[-116,-112,173,168,33,2],[-94,-90,173,168,34,0],[-67,-56,173,168,34,2],[-52,-44,173,168,35,0],[-40,-33,173,168,33,0],[-29,-19,173,168,34,2],[-16,-7,173,168,34,0],[-3,6,173,168,35,2],[9,16,173,168,34,0],[20,26,173,168,34,1],[30,38,173,168,35,2],[43,51,172,168,34,0]],vl=[[13,20,137,141,37,0],[56,60,136,142,36,1],[12,22,196,189,37,2],[37,46,195,188,39,1],[50,60,197,188,36,0]];var Ml={minX:-116,maxX:48},Yd={minX:-180,maxX:61,minZ:86,maxZ:198,minY:25,maxY:41},Zd=[-110,-88,-69,-51,-35],bl=[-110,-88,-69,-54,-42,-31];function qd(n,e,t,i,r,o){let a=Math.sign(r-i),s=Math.floor((e+t)/2);n.fill(e,31,r,t,o,r,9);for(let c=e+1;c<t;c+=3)n.fill(c,32,r,c,o-1,r,11),n.set(c,o-1,r,6);for(let c of[e,t])n.fill(c,26,r,c,o,r,6),n.fill(c,30,r+a,c,o,r+a,9);n.fill(s,26,r,s,29,r,3),n.fill(s-1,30,r+a,s+1,31,r+a,6),n.fill(e,o,r+a,t,o,r+a,6),n.fill(e,o+1,r,t,o+1,r,9)}function $d(n,e,t,i,r,o){let a=Math.sign(r-i),s=Math.floor((e+t)/2);n.fill(e,30,r,t,o,r,8);for(let u=e+1;u<t-1;u+=4)n.fill(u,32,r,u+1,o-1,r,11),n.fill(u,31,r+a,u+1,31,r+a,6);n.fill(e,o,r+a,t,o,r+a,8);let c=Math.min(3,Math.floor((t-e)/2)),f=Math.min(r,r-a),l=Math.max(r,r-a);n.fill(s-c,o+1,f,s+c,o+1,l,8),n.fill(s-c+1,o+2,f,s+c-1,o+2,l,8),n.set(s,o+3,r,6)}function Jd(n,[e,t,i,r,o,a]){let s=Math.sign(r-i),c=Math.floor((e+t)/2),f=a===0?4:8;n.fill(e+1,27,r,t-1,29,r,11),n.fill(c,26,r,c,29,r,4),n.fill(e,30,r+s,t,30,r+s,f),n.fill(e,30,r,t,30,r,7),n.fill(e+1,o+1,r,t-1,o+1,r,3)}function jd(n){n.fill(-137,35,105,-129,35,105,9),n.fill(-135,36,105,-131,37,106,9),n.fill(-134,38,105,-132,38,106,6),n.fill(-136,30,105,-135,34,105,9),n.fill(-131,30,105,-130,34,105,9),n.fill(-85,37,119,-79,37,120,8),n.fill(-84,38,119,-80,38,120,8),n.fill(-83,39,119,-81,39,120,8),n.fill(-82,40,119,-82,40,120,9),n.fill(-85,32,120,-79,32,120,6)}function yo(n,e,t,i,r=9){let o=n.get(e,25,t);o&&o!==3&&!i(e,t)&&!n.get(e,26,t)&&n.set(e,25,t,r)}function El(n,e){for(let t of _l){sn(n,t);let[i,r,o,a,s]=t;(a<110?qd:$d)(n,i,r,o,a,s)}jd(n);for(let[t,i,r,o,a,s]of Sl){let c=[t,i,r,o,a-2,s];sn(n,c),Jd(n,c)}for(let t of vl)sn(n,t);for(let t=Ml.minX;t<=Ml.maxX;t++)for(let i=161;i<=167;i++)yo(n,t,i,e,i===164?6:9);for(let[t,i,r]of[[Zd,104,122],[bl,131,137]])for(let o of t)for(let a=o-1;a<=o+1;a++)for(let s=i;s<=r;s++)yo(n,a,s,e);for(let t of bl)for(let i=t-1;i<=t+1;i++)for(let r=138;r<=160;r++)yo(n,i,r,e)}var Cg=[..._l,...Sl,...vl].map(ki),zg={...Yd,minZ:88,maxY:31};var tt={west:-226,east:-211,north:-79,south:-49,top:47},an={west:-246,east:-227,north:-73,south:-55},V={x:-201,north:-42,south:-17,half:2},Kd=[{z:-63,y:42,cells:[[0,0],[1,0],[0,1],[1,1],[2,1],[0,2],[1,2],[1,-1]]},{z:-55,y:39,cells:[[0,0],[1,0],[0,1],[1,1],[1,-1],[2,1]]},{z:-65,y:33,cells:[[0,0],[1,0],[1,1]]},{z:-75,y:37,cells:[[0,0],[0,1]]},{z:-70,y:41,cells:[[0,0]]},{z:-58,y:34,cells:[[0,0]]}],Tl={bounds:{minX:an.west,maxX:V.x+V.half,minZ:tt.north,maxZ:V.south},warehouse:tt,bridge:V,arrival:{x:-241.5,y:26,z:-65.5,mapX:-219,mapZ:-63,name:"\u56DB\u884C\u4ED3\u5E93 \xB7 \u664B\u5143\u7EAA\u5FF5\u5E7F\u573A",viewTarget:{x:-225.9,y:35,z:-63}},signs:[[-216.5,29,-44.5,"\u5149\u590D\u8DEF \xB7 \u56DB\u884C\u4ED3\u5E93\u5357\u5165\u53E3"]]};function Rl(n,e,t){return n>=tt.west&&n<=tt.east&&t>=tt.north&&t<=tt.south&&e>=25&&e<=tt.top+2||Math.abs(n-V.x)<=V.half&&t>=V.north&&t<=V.south&&e>=25&&e<=27}function Qd(n){let{west:e,east:t,north:i,south:r,top:o}=tt;n.fill(e,25,i,t,o,r,9),n.fill(e+1,26,i+1,t-1,31,r-1,0),n.fill(e+1,25,i+1,t-1,25,r-1,3);for(let a of[27,32,36,40,44]){for(let s of[-224,-221,-218,-215])for(let c of[i,r])n.fill(s,a,c,s+1,a+1,c,11),n.fill(s,a+2,c,s+1,a+2,c,6);if(a>30)for(let s of[-76,-72,-68,-64,-60,-56,-52])n.fill(t,a,s,t,a+1,s+1,11)}for(let a of[-225,-222,-219,-216,-213])n.fill(a,26,r,a,45,r,6);n.fill(-220,26,r,-218,29,r,0),n.fill(-222,30,r,-216,31,r,6),n.fill(e,46,r,t,46,r,6),n.fill(e,o+1,i,t,o+1,i,3),n.fill(e,o+1,r,t,o+1,r,3);for(let a of[e,t])n.fill(a,o+1,i,a,o+1,r,3);n.fill(-223,46,i+3,-215,o+2,r-3,9),n.fill(e+1,47,i,e+1,47,r,6);for(let{z:a,y:s,cells:c}of Kd)for(let[f,l]of c)n.set(e,s+l,a+f,0),n.set(e+1,s+l,a+f,8);n.fill(e,26,-67,e,29,-65,0),n.fill(-225,26,-77,-222,26,-77,7),n.fill(-217,26,-77,-214,26,-77,7)}function wl(n){Qd(n);for(let e=an.west;e<=V.x+2;e++){let t=Math.ceil(Le(e)-De(e))-1,i=e<=an.east?an.south:t,r=e<=an.east?an.north:tt.south+1;for(let o=r;o<=Math.min(t,i);o++)n.get(e,25,o)&&!n.get(e,26,o)&&n.set(e,25,o,o===-66?6:9)}n.fill(-241,26,-72,-236,27,-71,3),n.fill(V.x-V.half,25,V.north,V.x+V.half,25,V.south,9);for(let e of[-1,1]){let t=V.x+e*V.half;n.fill(t,26,V.north+1,t,26,V.south-1,3)}n.fill(V.x,20,-32,V.x,24,-31,3)}var ep={west:118,east:136,north:334,south:346,floor:25};function Al(n){let{west:e,east:t,north:i,south:r,floor:o}=ep,a=e+9;n.fill(e,o,i,t,o,r,1);for(let s=e;s<=t;s++)n.set(s,o+1,r,(s-e)%3===0?4:7),Math.abs(s-a)>1&&n.set(s,o+1,i,(s-e)%3===0?4:7);for(let s=i+1;s<r;s++)for(let c of[e,t])n.set(c,o+1,s,(s-i)%3===0?4:7);for(let s of[a-2,a+2])n.fill(s,o+1,i,s,o+2,i,4)}var Bt=re.min,cn=re.max,ln=re.minZ,On=cn-Bt,xo=cn-ln,Mo=144;var xt=16,Bi=22.25;function bo(n,e,t,i,r,o=!1){n==="harbor"&&(i=i.map(([s,c,...f])=>[s+dn.dx,c+dn.dz,...f])),n==="cliff"&&(i=i.map(([s,c,...f])=>[s+157,c,...f])),n==="forest"&&(i=i.map(([s,c,...f])=>[s+157+le.forest.dx,c+91+le.forest.dz,...f]));let a=i.map(([s,c,f=0,l=1],u)=>({x:s+.5,y:r+f,z:c+.5,radius:l,stage:Math.floor(u/5)+1}));return{id:n,name:e,description:t,platforms:a,start:a[0],fallY:r-1.5,sprint:o,bounds:{x1:Math.min(...i.map(s=>s[0]))-2,x2:Math.max(...i.map(s=>s[0]))+2,z1:Math.min(...i.map(s=>s[1]))-2,z2:Math.max(...i.map(s=>s[1]))+2}}}var kn=[bo("harbor","\u6D77\u6E2F\u6298\u7EBF","12 \u5173 \xB7 \u5BBD\u5E73\u53F0\u3001\u77ED\u957F\u95F4\u9694\u4E0E\u8F6C\u5F2F\uFF0C\u9002\u5408\u70ED\u8EAB\u3002",[[69,70],[72,70],[76,71,1],[79,74,1],[81,77,2],[85,78,2],[89,77,2],[91,73,1],[95,71,1],[98,73,2],[101,77,2],[105,79,3]],26),bo("forest","\u6797\u95F4\u8E0F\u53F6","24 \u5173 \xB7 \u5C0F\u5E73\u53F0\u3001\u4FA7\u8DF3\u548C\u9AD8\u4F4E\u843D\u5DEE\uFF0C\u6CBF\u6797\u51A0\u7ED5\u884C\u3002",[[158,161,0],[161,163,1],[165,164,1],[169,167,0],[171,171,1,0],[174,174,2],[178,175,2],[181,172,1,0],[184,169,2],[188,170,2],[191,174,3],[193,178,3,0],[190,182,2],[186,184,3],[183,188,4],[187,191,4],[191,194,4],[195,192,5],[198,188,5],[202,190,4],[205,194,5],[202,198,5],[198,202,6],[194,204,6]],45),bo("cliff","\u4E91\u7AEF\u75BE\u8DD1","30 \u5173 \xB7 \u7A84\u53F0\u3001\u8FDC\u8DF3\u548C\u6298\u8FD4\uFF1B\u8FDC\u8DF3\u9700\u8981\u6309\u4F4F Shift\u3002",[[185,49,0],[190,49,0,0],[194,50,1],[199,51,1],[203,54,1,0],[206,58,2],[210,61,2],[215,61,2],[219,64,3],[222,68,3],[219,72,3,0],[214,73,2],[209,74,2],[205,78,3],[201,81,3],[197,83,4],[193,86,4],[189,89,4],[185,92,4],[181,95,5],[177,98,5],[174,102,4],[178,105,4],[182,108,5],[187,109,5],[192,108,6],[196,112,6],[200,115,5],[204,119,6],[209,120,7]],52,!0)],_o=kn[0].platforms;var Be={yuyuan:en.arrival,waibaidu:{x:pe.x+5.2,y:26,z:pe.south-1,name:"\u5916\u767D\u6E21\u6865 \xB7 \u82CF\u5DDE\u6CB3\u53E3"},village:{x:75,y:26,z:329,name:"\u6CAA\u5B9D\u9F99\u6751"},gallery:{x:92,y:26,z:329,name:"\u6D82\u9E26\u8857"},tower:{x:126,y:26,z:54,name:"\u4E1C\u65B9\u660E\u73E0"},deck:{...Qi.arrival,name:"\u4E1C\u65B9\u660E\u73E0 \xB7 \u73BB\u7483\u89C2\u666F\u5C42"},race:{...kn[0].start,name:"\u6D77\u6E2F\u8DD1\u9177"},spring:{x:95,y:26,z:339,name:"\u5F39\u8DF3\u5E7F\u573A"},dock:{x:260.5,y:23,z:228.5,name:"\u6F5C\u6C34\u8865\u7ED9\u7AD9"},reef:{x:284,y:9,z:287,name:"\u73CA\u745A\u82B1\u56ED"},temple:{x:273.5,y:9,z:301.5,name:"\u6D77\u5E95\u795E\u6BBF"},forest:le.forest.arrival,mountain:le.mountain.arrival,outer:le.outer.arrival,desert:{x:65,y:29,z:230,name:"\u91D1\u6C99\u5C9B"},shanghai:{x:R.shanghai.x,y:26,z:R.shanghai.z-3,name:"\u4E0A\u6D77\u4E2D\u5FC3\u5927\u53A6"},towerOffice:{x:R.shanghai.x,y:46,z:R.shanghai.z-3,name:"\u4E0A\u6D77\u4E2D\u5FC3 \xB7 \u529E\u516C\u5C42"},duoyun:{x:R.shanghai.x,y:66,z:R.shanghai.z-3,name:"52F \xB7 \u6735\u4E91\u4E66\u9662"},skyGarden:{x:R.shanghai.x,y:86,z:R.shanghai.z+4,name:"\u4E0A\u6D77\u4E2D\u5FC3 \xB7 \u7A7A\u4E2D\u82B1\u56ED"},skyDeck:{x:R.shanghai.x,y:136,z:R.shanghai.z,name:"\u4E0A\u6D77\u4E2D\u5FC3 \xB7 \u5DC5\u5CF0\u89C2\u666F\u53F0"},jinmao:{x:R.jinmao.x,y:26,z:R.jinmao.z+9,name:"\u91D1\u8302\u5927\u53A6"},jinmaoDeck:{x:R.jinmao.x,y:91,z:R.jinmao.z,name:"\u91D1\u8302 \xB7 \u89C2\u666F\u53F0"},swfc:{x:R.swfc.x+11,y:26,z:R.swfc.z,name:"\u73AF\u7403\u91D1\u878D\u4E2D\u5FC3"},swfcDeck:{x:R.swfc.x,y:96,z:R.swfc.z,name:"\u73AF\u7403 \xB7 \u4E91\u7AEF\u5929\u6865"},magnolia:{x:Z.x+10.5,y:26,z:Z.z+.5,name:"\u767D\u7389\u5170\u5E7F\u573A"},helipad:{x:Z.x+4.5,y:83,z:Z.z+4.5,name:"\u767D\u7389\u5170 \xB7 \u76F4\u5347\u673A\u5E73\u53F0"},northBund:{x:145.5,y:26,z:-130.5,name:"\u5317\u5916\u6EE9\u89C2\u666F\u70B9"},bund:{x:_i(84)-10.5,y:26,z:84.5,name:"\u5916\u6EE9\u89C2\u666F\u6B65\u9053"},nanpu:{x:236.5,y:31,z:206.5,name:"\u5357\u6D66\u98CE\u683C\u659C\u62C9\u6865"},bankStreet:{x:29.5,y:26,z:94.5,name:"\u5916\u6EE9\u4E07\u56FD\u5EFA\u7B51\u8857"},southPark:{x:195.5,y:26,z:48.5,name:"\u9646\u5BB6\u5634\u4E2D\u5FC3\u7EFF\u5730"},survivalCamp:{x:130.5,y:26,z:309.5,name:"\u751F\u5B58\u8425\u5730"}},ly={...R.shanghai,base:26};Be.expo=kt.arrival;Be.expoRiver=kt.river;Be.centuryPark=Ie.arrival;Be.xintiandi=wn.arrival;Be.wukang=ce.arrival;Be.puxiResidences=Hn.arrival;Be.fuxingPark=Yi.arrival;Be.jingan=Xn.arrival;Be.exhibition=ml.arrival;Be.sihang=Tl.arrival;function So(n,e){let t=Math.max(0,Math.min(1,(n-26)/110)),i=9*(1-.43*t),r=t*Math.PI*2/3;return i*(.87+.13*Math.cos((e-r)*3))}var cy=[{id:"village",name:"\u51FA\u53D1\u4E4B\u5149",x:78.5,y:27.5,z:327.5},{id:"gallery",name:"\u6D82\u9E26\u4E4B\u5149",x:93,y:27.5,z:329,requires:"paint"},{id:"forest",name:"\u68EE\u6797\u4E4B\u5149",x:63.5,y:30.5,z:339.5},{id:"deck",name:"\u4E91\u7AEF\u4E4B\u5149",...Qi.crystal},{id:"race",name:"\u8DC3\u52A8\u4E4B\u5149",x:_o.at(-1).x,y:_o.at(-1).y+1.5,z:_o.at(-1).z}],tp=[[65,230,27,28,0],...Object.values(le).map(n=>[n.x,n.z,n.radius,n.peak,n.noiseOffset])],Fi=class{constructor({data:e,surface:t,generate:i=!0}={}){this.data=e??new Uint8Array(On*xo*Mo),this.surface=t??new Uint16Array(On*xo),i&&this.generate()}index(e,t,i){return(t*xo+i-ln)*On+e-Bt}valid(e,t,i){return e>=Bt&&i>=ln&&t>=0&&e<cn&&i<cn&&t<Mo}get(e,t,i){return this.valid(e,t,i)?this.data[this.index(e,t,i)]:0}set(e,t,i,r){return this.valid(e,t,i)?(this.data[this.index(e,t,i)]=r,!0):!1}ground(e,t){for(let i=Mo-1;i>=0;i--)if(this.get(e,i,t))return i+1;return 0}protected(e,t,i){return t===0||Rl(e,t,i)||hl(e,t,i)||qo(e,t,i)||t>=25&&(mi(e,i)||Gn(e,i))||Ho(e,t,i)||sl(e,t,i)||nl(e,t,i)||Pa(e,t,i)||ns(e,t,i)||e>=113&&e<=139&&i>=29&&i<=56&&t>=25||e>=86&&e<=98&&i>=323&&i<=328&&t>=25||kn.some(r=>e>=r.bounds.x1&&e<=r.bounds.x2&&i>=r.bounds.z1&&i<=r.bounds.z2&&t>=r.fallY-2)||e>=61&&e<=66&&i>=337&&i<=342&&t>=25||e>=94&&e<=97&&i>=338&&i<=341&&t>=25||e>=257&&e<=263&&i>=214&&i<=230&&t>=21||e>=262&&e<=278&&i>=292&&i<=308&&t>=6}surfaceAt(e,t){return this.valid(Math.floor(e),0,Math.floor(t))&&this.surface[(Math.floor(t)-ln)*On+Math.floor(e)-Bt]||1}fill(e,t,i,r,o,a,s){for(let c=e;c<=r;c++)for(let f=t;f<=o;f++)for(let l=i;l<=a;l++)this.set(c,f,l,s)}disc(e,t,i,r,o){for(let a=Math.ceil(e-r);a<=e+r;a++)for(let s=Math.ceil(i-r);s<=i+r;s++)Math.hypot(a-e,s-i)<=r&&this.set(a,t,s,o)}orb(e,t,i,r){for(let o=Math.floor(e-r);o<=Math.ceil(e+r);o++)for(let a=Math.floor(t-r);a<=Math.ceil(t+r);a++)for(let s=Math.floor(i-r);s<=Math.ceil(i+r);s++){let c=Math.hypot(o-e,a-t,s-i);c<=r&&c>r-1.3&&this.set(o,a,s,Math.abs(a-t)<=1?11:10)}}generate(){for(let l=Bt;l<cn;l++)for(let u=ln;u<cn;u++){let h=6+Math.floor(Math.sin(l*.14)+Math.cos(u*.17));for(let[m,g,y,b,E]of tp){let T=Math.hypot(l-m,u-g);T<y&&(h=Math.max(h,Math.floor(b-Math.max(0,T-y*.53)*.8+Math.sin((l-E)*.2)*1.4)))}(l>=69&&l<=82&&u>=312&&u<=334||l>=82&&l<=139&&u>=315&&u<=358)&&(h=25),h=es(l,u,h);let d=ul[u-go];d!==void 0&&l>=d&&!(l>=254&&l<=266&&u>=219&&u<=236)&&(h=25),l>=Ie.bounds.minX&&l<=Ie.bounds.maxX&&u>=Ie.bounds.minZ&&u<=Ie.bounds.maxZ&&(h=al(l,u,h)),u<-147&&(h=Qo(l,u,h)),this.surface[(u-ln)*On+l-Bt]=h+1;let p=Math.hypot(l-65,u-230)<28;for(let m=0;m<=h;m++)this.set(l,m,u,m===h?h<Bi||p?6:1:m<h-3?3:2)}let e=this,t=(l,u)=>({set:(h,d,p,m)=>e.set(h+l,d+xt,p+u,m),get:(h,d,p)=>e.get(h+l,d+xt,p+u),ground:(h,d)=>e.ground(h+l,d+u)-xt,fill:(h,d,p,m,g,y,b)=>e.fill(h+l,d+xt,p+u,m+l,g+xt,y+u,b),disc:(h,d,p,m,g)=>e.disc(h+l,d+xt,p+u,m,g),orb:(h,d,p,m)=>e.orb(h+l,d+xt,p+u,m)}),i=t(dn.dx,dn.dz),r=1729,o=()=>(r=Math.imul(r,1664525)+1013904223>>>0,r/4294967296);for(let l=0;l<160;l++){let u=5+Math.floor(o()*115),h=5+Math.floor(o()*105),d=i.ground(u,h);if(d<9||d>15||u>31&&u<107&&h>27&&h<82||u>=24&&u<=34&&h>=55&&h<=65||i.get(u,d-1,h)!==1)continue;let p=4+Math.floor(o()*2);for(let m=0;m<p;m++)i.set(u,d+m,h,4);for(let m=-2;m<=2;m++)for(let g=-2;g<=2;g++)for(let y=-1;y<=1;y++)Math.abs(m)+Math.abs(g)+Math.abs(y)<5&&!i.get(u+m,d+p+y,h+g)&&i.set(u+m,d+p+y,h+g,5);i.set(u,d+p+2,h,5)}for(let l=36;l<=42;l++)for(let u=33;u<=39;u++)if(i.set(l,10,u,7),l===36||l===42||u===33||u===39)for(let h=11;h<=14;h++)u===39&&(l===39||l===40)&&h<14||(l===36||l===42)&&u===36&&(h===12||h===13)||i.set(l,h,u,(l===36||l===42)&&(u===33||u===39)?4:7);for(let l=35;l<=43;l++)for(let u=32;u<=40;u++)i.set(l,15+Math.min(l-35,43-l),u,8);i.fill(39,9,40,40,9,50,6),i.fill(40,9,49,94,9,51,6),i.fill(59,9,50,61,9,72,6),i.fill(60,9,70,69,9,72,6),i.fill(52,9,44,62,15,45,9),i.fill(52,15,45,62,15,45,10),i.fill(52,9,46,62,9,48,8),i.fill(54,10,39,60,13,40,8),i.fill(53,14,38,61,14,41,7);{let l=t(36,0);l.disc(90,9,42,12,9),l.disc(90,10,42,10,3);for(let u=11;u<=22;u++){let h=Math.round(7.6*(23-u)/12);for(let d of[0,2.094,4.189]){let p=Math.round(90+Math.cos(d)*h),m=Math.round(42+Math.sin(d)*h);l.set(p,u,m,9)}}l.orb(90,26,42,3.6);for(let u=30;u<=50;u++)for(let h of[0,2.094,4.189]){let d=Math.round(90+Math.cos(h)*2),p=Math.round(42+Math.sin(h)*2);l.set(d,u,p,9)}l.fill(89,51,41,91,52,43,9),l.orb(90,54,42,3.4),l.fill(90,58,42,90,66,42,9),l.orb(90,67,42,1.4),l.fill(90,68,42,90,U.top-xt,42,9),l.disc(90,27,42,3.6,9),l.disc(90,53,42,3.4,9);for(let u=0;u<360;u+=10){let h=u*Math.PI/180;l.set(Math.round(90+Math.cos(h)*3.4),54,Math.round(42+Math.sin(h)*3.4),11)}l.fill(89,9,52,91,9,54,12),l.fill(85,10,52,87,10,52,7),l.fill(94,10,52,96,10,52,7)}os(this),i.fill(59,9,58,61,9,60,12),i.fill(26,0,57,31,12,62,3),i.fill(26,13,57,31,20,62,0),i.fill(26,12,57,31,12,62,7);for(let l=0;l<4;l++)i.fill(29,12-l,63+l,30,12-l,63+l,7);for(let l=192;l<258;l+=7)for(let u=327;u<396;u+=9){let h=this.surfaceAt(l,u);if(!(h<=Bi+1||kn.some(d=>l>=d.bounds.x1&&l<=d.bounds.x2&&u>=d.bounds.z1&&u<=d.bounds.z2))){this.fill(l,h,u,l,h+4,u,4);for(let d=-2;d<=2;d++)for(let p=-2;p<=2;p++)for(let m=3;m<=5;m++)Math.abs(d)+Math.abs(p)<4&&this.set(l+d,h+m,u+p,5)}}for(let l of kn){let u=l.bounds;this.fill(u.x1,Math.floor(l.fallY)-1,u.z1,u.x2,65,u.z2,0);for(let[h,d]of l.platforms.entries()){let p=Math.floor(d.x),m=Math.floor(d.z),g=d.radius;this.fill(p-g,d.y-1,m-g,p+g,d.y-1,m+g,h%5===0?12:l.id==="forest"?5:l.id==="cliff"?10:11),this.set(p,d.y-1,m,12)}}let a=R.shanghai.x-136.5,s=R.shanghai.z-38.5,c={fill:(l,u,h,d,p,m,g)=>this.fill(l+a,u,h+s,d+a,p,m+s,g),set:(l,u,h,d)=>this.set(l+a,u,h+s,d),disc:(l,u,h,d,p)=>this.disc(l+a,u,h+s,d,p)};c.fill(125,20,25,147,25,51,3),c.fill(125,25,25,147,25,51,9);for(let l=26;l<136;l++)for(let u=126;u<=146;u++)for(let h=28;h<=48;h++){let d=u+.5-136.5,p=h+.5-38.5,m=Math.hypot(d,p),g=Math.atan2(p,d),y=So(l,g);m<=y&&m>=y-1.05&&c.set(u,l,h,l%10===5?9:11)}for(let l of[25,45,65,85,105,125,135]){let u=l>=135?5:Math.floor(So(l,0));c.disc(136,l,38,u,9),l<135&&(c.fill(135,l+1,37,137,l+5,39,0),c.fill(132,l+1,36,140,l+3,43,0))}c.fill(134,26,42,138,31,49,0),c.fill(135,25,46,137,25,49,12),c.fill(133,85,35,139,85,44,9),c.fill(133,86,35,139,89,44,0),c.fill(135,85,41,137,85,43,12);for(let l of[131,141])c.set(l,85,38,7),c.fill(l,86,38,l,88,38,5),c.set(l,89,38,12);c.disc(136,135,38,5,9),c.fill(134,136,36,138,140,40,0),c.fill(134,135,37,138,135,39,12);for(let l=136;l<=141;l++){let u=5-(l-136)*.65;for(let h=0;h<Math.PI*2;h+=.2)c.set(Math.round(136+Math.cos(h)*u),l,Math.round(38+Math.sin(h)*u),11)}c.fill(135,136,37,137,141,39,0),c.fill(135,136,41,137,139,44,0);let f={fill:(l,u,h,d,p,m,g)=>this.fill(l+140,u,h+155,d+140,p,m+155,g),set:(l,u,h,d)=>this.set(l+140,u,h+155,d),surfaceAt:(l,u)=>this.surfaceAt(l+140,u+155)};f.fill(122,6,137,138,7,153,9),f.fill(125,8,140,135,8,150,12);for(let l of[123,137])for(let u of[138,152])f.fill(l,8,u,l,15,u,9);f.fill(122,16,137,138,16,153,11),f.fill(128,9,141,132,10,149,9);for(let l=0;l<32;l++){let u=140+l*7%23,h=119+l*11%29,d=f.surfaceAt(u,h);d>Bi-5||(f.set(u,d,h,l%2?10:12),f.set(u,d+1,h,l%2?10:11),l%3===0&&(f.set(u-1,d+1,h,10),f.set(u+1,d+1,h,10)))}f.fill(98,6,119,107,6,124,7),f.fill(99,7,119,106,8,119,7),f.fill(99,7,124,106,8,124,7),f.fill(103,7,122,103,13,122,4);for(let l=0;l<55;l++){let u=115+l*13%60,h=103+l*19%55,d=f.surfaceAt(u,h);if(d<Bi-7)for(let p=0;p<2+l%4;p++)f.set(u,d+p,h,5)}this.fill(283,8,286,285,8,288,6),this.fill(283,9,286,285,12,288,0),is(this),La(this),dl(this,qe),ll(this),la(this),Do(this),ko(this),jo(this,qe),gl(this),rs(this,(l,u)=>qe(l,u)||fl(l,u)),Go(this,ke,Bt),Ko(this,qe),Da(this),ta(this),Dn(this),Fa(this,Dn,Qe),ol(this),ss(this,So),xl(this,qe),El(this,qe),Qa(this,Dn),il(this),wl(this),Al(this)}};function np(n,e){if(!(n?.ends instanceof Uint32Array)||!(n.values instanceof Uint8Array)||n.ends.length!==n.values.length)return!1;if(!e)return n.ends.length===0;if(!n.ends.length||n.ends.at(-1)!==e)return!1;let t=0;for(let i of n.ends){if(i<=t||i>e)return!1;t=i}return!0}function Cl(n,e){if(!(n instanceof Uint8Array))throw new TypeError("Expected voxel bytes");let t=n.length,i=np(e,t),r=i?e.ends.length:t?1:0;if(!i)for(let c=1;c<t;c++)n[c]!==n[c-1]&&r++;if(!i&&r*5>=t){let c=n.slice();return{byteLength:c.byteLength,kind:"raw",get:f=>c[f],restore(f){if(!(f instanceof Uint8Array)||f.length!==t)throw new RangeError("Baseline size mismatch");f.set(c)}}}let o=i?e.ends:new Uint32Array(r),a=i?e.values:new Uint8Array(r),s=0;if(!i)for(let c=1;c<=t;c++)(c===t||n[c]!==n[c-1])&&(o[s]=c,a[s++]=n[c-1]);return{runs:{ends:o,values:a},byteLength:o.byteLength+a.byteLength,kind:"rle",get(c){if(!Number.isInteger(c)||c<0||c>=t)return;let f=0,l=r-1;for(;f<l;){let u=f+l>>>1;o[u]<=c?f=u+1:l=u}return a[f]},restore(c){if(!(c instanceof Uint8Array)||c.length!==t)throw new RangeError("Baseline size mismatch");let f=0;for(let l=0;l<r;l++)c.fill(a[l],f,o[l]),f=o[l]}}}var Mt=(n,e)=>Number.isSafeInteger(n)&&n>0&&n<=e,zl=n=>typeof n=="string"&&/^[0-9a-f]{64}$/.test(n);function Il(n){if(!n||n.format!==1||typeof n.revision!="string"||!n.revision.length||n.revision.length>128||!Number.isSafeInteger(n.maxBlockId)||n.maxBlockId<0||n.maxBlockId>255||!Mt(n.size,1024)||!Mt(n.height,512)||!Mt(n.voxelLength,67108864)||!Mt(n.surfaceLength,1048576)||!Mt(n.depth??n.size,1024)||n.surfaceLength!==n.size*(n.depth??n.size)||n.voxelLength!==n.surfaceLength*n.height||!Mt(n.runCount,n.voxelLength)||!Mt(n.packedByteLength,16777216)||!Mt(n.compressedByteLength,8388608)||!zl(n.packedSha256)||!zl(n.compressedSha256))throw new Error("Invalid world snapshot manifest");return n}function ip(n,e){let t=Il(e),i=n instanceof Uint8Array?n:n instanceof ArrayBuffer?new Uint8Array(n):null;if(!i||i.byteLength!==t.packedByteLength||i.byteLength<32)throw new Error("Invalid world snapshot length");let r=new DataView(i.buffer,i.byteOffset,i.byteLength),o=r.getUint32(28,!0);if(r.getUint32(0,!0)!==1398229314||r.getUint16(4,!0)!==1||r.getUint16(6,!0)!==32||r.getUint32(8,!0)!==t.size||r.getUint32(12,!0)!==t.height||r.getUint32(16,!0)!==t.voxelLength||r.getUint32(20,!0)!==t.surfaceLength||r.getUint32(24,!0)!==t.runCount||o<t.runCount*2||o>t.runCount*6||32+o+t.surfaceLength*2!==i.byteLength)throw new Error("Invalid world snapshot header");let a=new Uint8Array(t.voxelLength),s=new Uint32Array(t.runCount),c=new Uint8Array(t.runCount),f=new Uint16Array(t.surfaceLength),l=32+o,u=32,h=0,d=-1;for(let p=0;p<t.runCount;p++){if(u>=l)throw new Error("Truncated world snapshot run");let m=i[u++];if(m>t.maxBlockId||m===d)throw new Error("Invalid world snapshot voxel");let g=0,y=1,b=0,E=0;do{if(u>=l||E++>=4)throw new Error("Invalid world snapshot run length");b=i[u++],g+=(b&127)*y,y*=128}while(b&128);if(g===0||E>1&&(b&127)===0||g>t.voxelLength-h)throw new Error("Invalid world snapshot run range");let T=h+g;a.fill(m,h,T),s[p]=T,c[p]=m,h=T,d=m}if(h!==t.voxelLength||u!==l)throw new Error("Incomplete world snapshot");for(let p=0;p<f.length;p++){let m=r.getUint16(l+p*2,!0);if(m>t.height)throw new Error("Invalid world snapshot surface");f[p]=m}return{data:a,surface:f,baseline:{ends:s,values:c}}}async function Pl(n,e){let t=n.getReader(),i=[],r=0;try{for(;;){let{value:s,done:c}=await t.read();if(c)break;if(r+=s.byteLength,r>e)throw new Error("World snapshot exceeds expected size");i.push(s)}let o=new Uint8Array(r),a=0;for(let s of i)o.set(s,a),a+=s.byteLength;return o}catch(o){throw await t.cancel().catch(()=>{}),o}finally{t.releaseLock()}}async function rp(n,e){if(typeof DecompressionStream!="function")throw new Error("World snapshot decompression unavailable");return Pl(new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip")),e)}async function Ll(n,e,{fetch:t=globalThis.fetch,decompress:i=rp,crypto:r=globalThis.crypto,timeoutMilliseconds:o=8e3,expectedRevision:a=e?.revision}={}){let s=Il(e);if(s.revision!==a)throw new Error("World snapshot revision mismatch");if(typeof t!="function"||!r?.subtle?.digest)throw new Error("World snapshot APIs unavailable");let c=new AbortController,f=setTimeout(()=>c.abort(),o),l=async u=>Array.from(new Uint8Array(await r.subtle.digest("SHA-256",u)),h=>h.toString(16).padStart(2,"0")).join("");try{let u=await t(n,{cache:"force-cache",signal:c.signal});if(!u.ok)throw new Error("World snapshot fetch failed");if(!u.body?.getReader)throw new Error("World snapshot streaming unavailable");let h=Math.max(s.compressedByteLength,s.packedByteLength),d=await Pl(u.body,h),p=d.byteLength===s.packedByteLength&&d.byteLength>=32&&new DataView(d.buffer,d.byteOffset,d.byteLength).getUint32(0,!0)===1398229314,m=d;if(!p){if(d.byteLength!==s.compressedByteLength||await l(d)!==s.compressedSha256)throw new Error("World snapshot compressed hash mismatch");m=await i(d,s.packedByteLength)}if(!(m instanceof Uint8Array)||m.byteLength!==s.packedByteLength||await l(m)!==s.packedSha256)throw new Error("World snapshot hash mismatch");return ip(m,s)}finally{clearTimeout(f)}}var vo={file:"world-snapshot-5bac306daf65.bin.gz",format:1,revision:"fuzhou-bridgehead-v111",maxBlockId:12,size:736,depth:624,height:144,voxelLength:66134016,surfaceLength:459264,runCount:650995,packedByteLength:2269979,compressedByteLength:278615,packedSha256:"5c5fcd48792586e616dfbe81e3955a0f74cf921327be751f7ae6a88477a286bf",compressedSha256:"5bac306daf65cce547438bd913f291b2819962f47f4143a01c9485e3542f7e72",voxelSha256:"78833ac9d76eeadac31c792f2c84efa0b824bb066f6fcc1dfcc247ef8bf4a531",surfaceSha256:"a36d3bd0f47bbf442007c2bfe810fbbf984e3160b2b842a3e819fe264d44bc5b"};self.onmessage=async({data:n}={})=>{try{let e,t="generated";if(vo&&n?.snapshot!==!1)try{e=await Ll(new URL("./"+vo.file,import.meta.url),vo,{timeoutMilliseconds:15e3}),t="snapshot"}catch{}e||(e=new Fi,e.baseline=Cl(e.data).runs);let i=[e.data.buffer,e.surface.buffer];e.baseline&&i.push(e.baseline.ends.buffer,e.baseline.values.buffer),self.postMessage({data:e.data,surface:e.surface,baseline:e.baseline,source:t},i)}catch(e){self.postMessage({error:String(e?.message??e)})}};
