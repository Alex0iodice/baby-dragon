const {dragon}=require('./dragon.js');const {cl,sg,mix,S,back,breath,arms,bg:meadow}=require('./episode1.js');
const sin=Math.sin,PI=Math.PI,bump=(t,a,b)=>sin(PI*sg(t,a,b)),btw=(t,a,b)=>t>=a&&t<b;
const star=(x,y,s,c='#fff3a8')=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0-26L7-7L26 0L7 7L0 26L-7 7L-26 0L-7-7Z" fill="${c}"/>`;
const C=['#ff9ec4','#ffe07a','#b9a6f5','#8fe3ff','#ffffff'],rnd=i=>{const x=sin(i*127.1+3.7)*43758.5;return x-Math.floor(x)};
const burst=(t,a,x,y,n,r,d=.9)=>{const u=sg(t,a,a+d);if(u<=0||u>=1)return'';let o='';for(let i=0;i<n;i++){const g=rnd(i)*2*PI,q=r*(.35+.65*rnd(i+50))*(1-(1-u)**3);o+=star(x+Math.cos(g)*q,y+sin(g)*q+120*u*u,(1-u)*(.6+rnd(i+9)),C[i%5])}return o};
const twk=(t,x,y,w,h,n)=>{let o='';for(let i=0;i<n;i++)o+=star(x+rnd(i+x)*w,y+rnd(i+y+30)*h,.25+.7*Math.abs(sin(t*4+i*1.7)),C[i%5]);return o};
const rect=(f,a='')=>`<rect x="-1500" y="-2400" width="4000" height="6000" fill="${f}" ${a}/>`;
function hero(t,p){const o={flap:4*sin(t*9),tail:6*sin(t*7),...p.o};o.noArm=(p.hold||0)>0;let f=dragon(p.mood||'happy',p.id||'d',o);if(p.noShadow)f=f.replace(/<ellipse cx="510" cy="945"[^>]*>/,'');
 const i=f.indexOf('<!--head-->'),b=sin(t*7.5),sq=(p.sq||0)+.012*b,ds=p.ds||1;
 return `<g transform="translate(${500+(p.dx||0)+(p.shx||0)} ${945+(p.dy||0)}) scale(${ds*(p.flip??1)} ${ds}) translate(0 -400) rotate(${p.rot||0}) translate(0 400) scale(${1+sq*.6} ${1-sq}) translate(-500 -945)">${f.slice(0,i)}<g transform="translate(0 ${(p.hd||0)+3*b}) rotate(${p.hr||0} 500 600)">${f.slice(i)}</g>${p.item||''}${p.hold>0?arms(mix(800,p.cy||770,p.hold),p.hold):''}${p.local||''}</g>`;}
const wrap=(s,z,fx,fy,sx=0,sy=0)=>`<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920"><defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset=".15" stop-color="#7fd0f7"/><stop offset=".55" stop-color="#d9f4ff"/></linearGradient><linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#ffd1ea"/><stop offset=".5" stop-color="#fff0a8"/><stop offset="1" stop-color="#c7b8ff"/></linearGradient><linearGradient id="night" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#1d2452"/><stop offset="1" stop-color="#54529b"/></linearGradient><filter id="sil"><feColorMatrix values="0 0 0 0 .23 0 0 0 0 .16 0 0 0 0 .42 0 0 0 .8 0"/></filter></defs><g transform="translate(${540+sx} ${940+sy}) scale(${z}) translate(${-fx} ${-fy})">${s}</g></svg>`;
// ---------- 2: glitter sneeze
function ep2(t){const SN=[2,5.4,8.8,14.2],hit=k=>t>SN[k]+.18,all=hit(3);
 const g=(on,c)=>on?'url(#gold)':c,L='stroke="#8a6b52" stroke-width="7" stroke-linejoin="round"';
 const teapot=`<g transform="translate(130 105)"><path d="M70 -20Q125 -40 120 -80" fill="none" stroke="${hit(0)?'#ffd96a':'#6fa8dc'}" stroke-width="20" stroke-linecap="round"/><path d="M-62 -10Q-115 -20 -100 -60Q-90 -80 -58 -62" fill="none" stroke="${hit(0)?'#ffd96a':'#6fa8dc'}" stroke-width="15"/><ellipse cx="0" cy="-18" rx="76" ry="62" fill="${g(hit(0),'#8fc1ee')}" ${L}/><circle cx="0" cy="-88" r="13" fill="${g(hit(0),'#6fa8dc')}" ${L}/></g>`;
 const clock=`<g transform="translate(500 -120)"><circle r="92" fill="${g(hit(1),'#fff')}" ${L}/><path d="M0 0V-58M0 0L${40*Math.cos(t)} ${40*sin(t)}" stroke="#8a6b52" stroke-width="10" stroke-linecap="round"/></g>`;
 const plant=`<g transform="translate(870 105)"><g fill="${g(hit(2),'#6fbf73')}" ${L}><path d="M0 -50Q-90 -90 -70 -160Q0 -140 0 -50Z"/><path d="M0 -50Q90 -90 70 -160Q0 -140 0 -50Z"/><path d="M0 -50Q-45 -140 0 -205Q45 -140 0 -50Z"/></g><path d="M-55 -55H55L40 42H-40Z" fill="${g(hit(2),'#e58a5c')}" ${L}/></g>`;
 const room=rect(all?'#ffe3f3':'#ffeccb')+`<g stroke="${all?'#ffc9e6':'#f9dcae'}" stroke-width="26">${Array.from({length:14},(_,i)=>`<path d="M${-500+i*150} -1500V800"/>`).join('')}</g>
 <rect x="0" y="146" width="250" height="24" rx="8" fill="#c08a5a"/><rect x="750" y="146" width="250" height="24" rx="8" fill="#c08a5a"/>
 <rect x="-400" y="560" width="1800" height="290" fill="${g(all,'#9fd3c7')}"/><rect x="-400" y="530" width="1800" height="46" fill="#fff" stroke="#d9c3a0" stroke-width="6"/>${[-60,190,690,940].map(x=>`<rect x="${x}" y="610" width="200" height="190" rx="14" fill="none" stroke="#fff" stroke-width="9" opacity=".7"/>`).join('')}
 <rect x="-1500" y="840" width="4000" height="2400" fill="${all?'#f6c9e4':'#e9b98a'}"/><g stroke="${all?'#fff':'#dba673'}" stroke-width="8" opacity=".6"><path d="M-900 1010H1900M-900 1200H1900M-900 1420H1900"/></g>${teapot}${clock}${plant}
 ${hit(0)?twk(t,20,0,220,140,6):''}${hit(1)?twk(t,400,-220,200,200,6):''}${hit(2)?twk(t,770,-110,200,240,6):''}${all?twk(t,-40,-420,1080,1500,40):''}`;
 let p={mood:'happy',o:{},hd:0,hr:0},ov='',sh=0;
 for(const [k,s] of SN.entries()){const w=k===3?3.6:1.5;if(btw(t,s-w,s)){const u=S(t,s-w,s-.1);p.hd=-34*u;p.hr=(k%2?5:-5)*u;p.o={mouth:k===3&&t<s-.7?'puffed':'excited',brow:'sad',eyes:'open',look:[0,-15],blink:k===3?0:.75*u*bump(t,s-w,s+.6),puff:k===3?u:0};if(k===3){p.shx=sin(t*70)*7*u;p.o.brow=t<s-.7?'puffed':'sad'}}
  if(btw(t,s,s+.38)){p.hd=70*bump(t,s-.12,s+.4);p.sq=.09;p.o={mouth:'excited',eyes:'happy'};p.hr=0;sh=k===3?26:9}
  const tg=[[130,80],[500,-120],[870,40],[500,300]][k],u=sg(t,s,s+.35);if(u>0&&u<1)for(let i=0;i<14;i++)ov+=star(mix(500,tg[0],u)+(rnd(i)-.5)*170,mix(540,tg[1],u)+(rnd(i+20)-.5)*170,.5+rnd(i+4),C[i%5]);
  ov+=burst(t,s+.15,...tg,k===3?60:18,k===3?900:190,k===3?1.8:.9);
  if(btw(t,s+.38,s+(k===3?1:1.5)))p.o={mouth:'happy',eyeR:80,look:[[-13,13,13,0][k],-12]};}
 if(t>15.2){p.mood='excited';p.dy=-60*Math.abs(sin((t-15.2)*5.2))*(t<18.6?1:0)}
 if(t>18.7){p.mood='happy';const u=S(t,18.8,19.8);p.o={mouth:u>.3?'puffed':'happy',look:[0,-15*u],brow:'sad'};p.hd=-20*u}
 const fl=bump(t,14.2,14.9)*.75;
 return wrap(room+hero(t,p)+ov+(fl>0?rect('#fff',`opacity="${fl}"`):''),1.02+.1*S(t,11,14)-.1*S(t,14.2,14.5),500,470,sin(t*90)*sh,sin(t*77)*sh);}
// ---------- 3: marshmallow
const mm=(x,y,w,h,c,s)=>`<path d="M${x-w} ${y-h*.7}Q${x-w} ${y-h} ${x} ${y-h}Q${x+w} ${y-h} ${x+w} ${y-h*.7}V${y+h*.7}Q${x+w} ${y+h} ${x} ${y+h}Q${x-w} ${y+h} ${x-w} ${y+h*.7}Z" fill="${c}" stroke="${s}" stroke-width="9"/><ellipse cx="${x}" cy="${y-h*.68}" rx="${w*.86}" ry="${h*.2}" fill="#fff" opacity=".45"/>`;
const toast=u=>`rgb(${mix(255,240,u)|0},${mix(250,184,u)|0},${mix(243,104,u)|0})`,tst=u=>`rgb(${mix(216,184,u)|0},${mix(200,112,u)|0},${mix(200,48,u)|0})`;
const flame=(x,y,s,t)=>`<g transform="translate(${x} ${y}) scale(${s*(1+.08*sin(t*17))} ${s*(1+.14*sin(t*21))})"><path d="M0 0C-70 0 -80 -70 -40 -110C-40 -80 -20 -80 -15 -100C-20 -150 10 -180 20 -200C20 -150 80 -110 70 -50C66 -15 40 0 0 0Z" fill="#ff8a3c"/><path d="M0 -5C-40 -5 -42 -50 -15 -75C-10 -60 0 -60 8 -100C40 -70 46 -8 0 -5Z" fill="#ffd95a"/></g>`;
function ep3(t){let p={mood:'happy',o:{look:[0,12]},hd:0},ov='',sh=0;const LAND=11.6,down=t>=LAND;
 let sk='';for(let i=0;i<46;i++)sk+=`<circle cx="${-300+rnd(i)*1600}" cy="${-700+rnd(i+70)*1150}" r="${2+4*rnd(i+7)}" fill="#fff" opacity="${.4+.6*Math.abs(sin(t*1.5+i))}"/>`;
 const tree=(x,s)=>`<g transform="translate(${x} 800) scale(${s})"><path d="M-20 0V-90H20V0Z" fill="#4a3a52"/><path d="M-130 -70L0 -270L130 -70ZM-105 -190L0 -370L105 -190ZM-75 -300L0 -450L75 -300Z" fill="#2c5a5a"/></g>`;
 const bgd=rect('url(#night)')+sk+`<circle cx="830" cy="-210" r="95" fill="#fff4cf"/><circle cx="790" cy="-235" r="85" fill="#2b3167"/>${tree(20,1.2)}${tree(230,.85)}${tree(960,1.25)}${tree(760,.8)}<path d="M-1500 780Q500 700 2500 780V3600H-1500Z" fill="#3f7a5c"/><ellipse cx="500" cy="965" rx="560" ry="130" fill="#56956c"/>`;
 const fire=`<ellipse cx="500" cy="1215" rx="330" ry="60" fill="#ffb84d" opacity=".25"/>${flame(500,1210,1.15,t)}<g stroke="#5e3a26" stroke-width="34" stroke-linecap="round"><path d="M400 1222L590 1190M600 1222L410 1190"/></g>`;
 const u=S(t,2.2,4.2),eat=S(t,7,7.25),hold=1-S(t,7.7,8);
 if(!down){const cy=770-70*S(t,6.2,6.9)+70*S(t,7.3,7.6);p.hold=hold;p.cy=cy;
  p.item=hold>0?`<g opacity="${hold}"><path d="M500 ${cy-70}V${cy+165}" stroke="#a9682a" stroke-width="17" stroke-linecap="round"/>${eat<1?mm(500,cy-62,62*(1-eat),56*(1-eat),toast(u),tst(u)):''}</g>`:'';
  if(btw(t,1.9,4.2)){p.o={mouth:'puffed',look:[0,14],puff:.6*bump(t,1.9,4.2)};const k=bump(t,2.1,4.2);p.local=`<g opacity=".92" transform="translate(500 ${555}) rotate(180)">${flame(0,0,.42*k,t)}</g>`}
  if(btw(t,4.3,6)){p.mood='excited';ov=burst(t,4.35,500,710,14,230);p.o={}}
  if(btw(t,6,7.2)){p.o={mouth:'excited',look:[0,12]};p.hd=30*S(t,6.2,6.9)*(1-eat)}
  if(btw(t,7.2,9.3)){p.mood='happy';p.o={eyes:'happy',mouth:t<8.1&&sin(t*24)>0?'puffed':'happy',puff:t<8.1?.6:0}}
  if(t>=9.3){p.o={mouth:'puffed',look:[0,-15*S(t,9.3,9.8)],eyeR:t>10.4?82:70,brow:t>10.4?'sad':'happy'};p.hd=-18*S(t,9.3,9.8)}
  const s=S(t,9.4,LAND);if(s>0)p.behindShadow=`<ellipse cx="500" cy="955" rx="${430*s}" ry="${80*s}" fill="#1f3d33" opacity="${.5*s}"/>`;
  let y=mix(-1500,640,sg(t,LAND-.45,LAND)**2);ov+=t>LAND-.45?mm(500,y,400,310,toast(0),tst(0)):'';
  return wrap(bgd+(p.behindShadow||'')+hero(t,p)+fire+ov,1.05-.13*S(t,9.3,10.3),500,560-60*S(t,9.3,10.3));}
 sh=24*(1-sg(t,LAND,LAND+.5));const q=1+.22*bump(t,LAND,LAND+.25)-.08*bump(t,LAND+.25,LAND+.5),g=S(t,16,17.6),up=back(sg(t,14.1,14.5));
 const wob=btw(t,13.1,14.1)?sin(t*42)*9:0,h=310/q,top=950-2*h;
 p={mood:t>17.8||t<15.2&&t>14.5?'excited':'happy',noShadow:1,dy:top-945+mix(430,335,up)+(t>17.8?-14*Math.abs(sin(t*8)):0),o:{}};
 if(btw(t,15.2,17.7)){p.mood='happy';p.o={mouth:'puffed',look:[0,15],puff:.8*bump(t,15.2,17.7)}}
 const D=t>14.1?hero(t,{...p,ds:1,o:{...p.o}}):'';
 const ends=`<g transform="translate(860 930) rotate(${20+14*sin(t*(btw(t,12.4,14.1)?16:3))})"><path d="M-60 0Q30 10 52 -40" fill="none" stroke="#2f6b5b" stroke-width="66" stroke-linecap="round"/><path d="M-60 0Q30 10 52 -40" fill="none" stroke="#7fd6b8" stroke-width="48" stroke-linecap="round"/><path transform="translate(58 -50) scale(.95)" d="M0 0C-66 -46 -84 -98 -48 -120C-22 -134 -2 -114 4 -94C16 -112 42 -124 62 -104C88 -72 54 -28 0 0Z" fill="#f9a04f" stroke="#b9581c" stroke-width="9"/></g>`;
 const breathF=btw(t,15.4,17.5)?`<g transform="translate(500 ${top+45}) rotate(180)">${flame(0,0,.9*bump(t,15.4,17.5),t)}</g>`:'';
 const bod=`<g transform="translate(${wob} 0)">${mm(500,950-h,400*q,h,toast(g),tst(g))}</g>`;
 return wrap(bgd+ends+D+bod+breathF+(D&&0?'':'')+fire+burst(t,LAND,500,930,20,520)+burst(t,17.8,500,500,34,620,1.4),.92,500,500,sin(t*80)*sh,sin(t*95)*sh);}
// ---------- 4: sleeping cat
function cat(t,wake,q){const O='#a85f2b',br=1+.018*sin(t*2.4),ey=x=>wake>.15?`<ellipse cx="${x}" cy="-84" rx="24" ry="${26*wake}" fill="#fff" stroke="${O}" stroke-width="5"/><ellipse cx="${x+(q.lx||0)}" cy="-84" rx="10" ry="${20*wake}" fill="#2b1a12"/>`:`<path d="M${x-22} -84Q${x} -66 ${x+22} -84" fill="none" stroke="#5e3318" stroke-width="8" stroke-linecap="round"/>`;
 return `<g transform="translate(${q.x} ${q.y})"><ellipse cx="20" cy="66" rx="290" ry="30" fill="#5b3a55" opacity=".2"/><path d="M230 20Q330 40 300 -50" fill="none" stroke="${O}" stroke-width="56" stroke-linecap="round"/><path d="M230 20Q330 40 300 -50" fill="none" stroke="#f8b26a" stroke-width="40" stroke-linecap="round"/>
 <g transform="scale(1 ${br})"><path d="M-160 60C-200 -120 60 -190 190 -90C290 -10 250 62 200 62Z" fill="#f8b26a" stroke="${O}" stroke-width="9"/><path d="M60 -134l14 60M118 -122l8 56M172 -92l0 48" stroke="#df8a3e" stroke-width="17" stroke-linecap="round"/></g>
 <g transform="translate(-130 ${-26*(q.lift||0)}) rotate(${q.r||0})"><path d="M-100 -120L${-94+(q.ear||0)} -214L-30 -168ZM100 -120L94 -214L30 -168Z" fill="#f8b26a" stroke="${O}" stroke-width="9" stroke-linejoin="round"/><ellipse cx="0" cy="-70" rx="125" ry="104" fill="#f8b26a" stroke="${O}" stroke-width="9"/><path d="M-22 -166v40M0 -170v52M22 -166v40" stroke="#df8a3e" stroke-width="13" stroke-linecap="round"/>${ey(-46)}${ey(46)}<ellipse cx="0" cy="-32" rx="50" ry="33" fill="#fff3df"/><path d="M-11 -52h22l-11 13z" fill="#e8747c"/><path d="${q.smile?'M-30 -34Q-15 -4 0 -32Q15 -4 30 -34':'M-18 -30Q-8 -20 0 -32Q8 -20 18 -30'}" fill="none" stroke="#5e3318" stroke-width="6" stroke-linecap="round"/><path d="M-70 -40l-62 -10M-70 -26l-62 8M70 -40l62 -10M70 -26l62 8" stroke="#fff" stroke-width="5"/></g>
 <ellipse cx="-190" cy="52" rx="54" ry="27" fill="#fff3df" stroke="${O}" stroke-width="8"/><ellipse cx="-80" cy="56" rx="54" ry="27" fill="#fff3df" stroke="${O}" stroke-width="8"/></g>`;}
const cookie=(x,y,s,b=0)=>`<g transform="translate(${x} ${y}) scale(${s})"><circle r="46" fill="#e0a45c" stroke="#a86a2c" stroke-width="7"/>${[[-16,-14],[14,-20],[20,12],[-10,18]].map(c=>`<circle cx="${c[0]}" cy="${c[1]}" r="8" fill="#5e3318"/>`).join('')}</g>`;
function ep4(t){const R=[3.2,8,13.2],st=[1,1.5,2.4];
 const room=rect('#5c5a94')+`<g stroke="#67659f" stroke-width="30">${Array.from({length:14},(_,i)=>`<path d="M${-500+i*150} -1500V800"/>`).join('')}</g><rect x="60" y="-210" width="360" height="400" rx="16" fill="#1d2452" stroke="#e9c9a0" stroke-width="22"/><circle cx="310" cy="-90" r="52" fill="#fff4cf"/>${[[130,-140],[200,20],[110,100],[350,90]].map((s,i)=>star(s[0],s[1],.4+.2*sin(t*2+i))).join('')}<path d="M240 -205V190M65 -10H415" stroke="#e9c9a0" stroke-width="12"/>
 <rect x="-1500" y="700" width="4000" height="3000" fill="#8a5f78"/><rect x="-1500" y="690" width="4000" height="26" fill="#e9c9a0"/><ellipse cx="440" cy="1130" rx="620" ry="190" fill="#e0879a"/><ellipse cx="440" cy="1130" rx="530" ry="150" fill="none" stroke="#fff" stroke-width="10" opacity=".45"/>
 <path d="M800 700V850M960 700V850" stroke="#a9682a" stroke-width="24"/><rect x="750" y="670" width="270" height="36" rx="12" fill="#c98a4b" stroke="#a9682a" stroke-width="7"/>`;
 const plate=t<17?`<ellipse cx="885" cy="664" rx="105" ry="20" fill="#fff" stroke="#c9b8d8" stroke-width="6"/>${cookie(840,622,.85)}${cookie(925,622,.85)}${cookie(884,570,.85)}`:`<ellipse cx="885" cy="664" rx="105" ry="20" fill="#fff" stroke="#c9b8d8" stroke-width="6"/>${cookie(884,622,.85)}`;
 const x=mix(-560,-300,S(t,0,3))+190*S(t,5.6,7.9)+250*S(t,11.2,13)-(t>=17?120:0),walk=btw(t,0,3)||btw(t,5.6,7.9)||btw(t,11.2,13);
 let p={dx:x,dy:-60,ds:.62,o:{look:[8,14],mouth:'puffed'},noShadow:0},w=0,q={x:430,y:1160,lx:0},ov='',sh=0;
 if(walk){p.rot=6*sin(t*11);p.dy-=20*Math.abs(sin(t*11))}
 R.forEach((r,k)=>{if(btw(t,r,r+.9)){p.sq=.035*st[k]*sin(t*46);p.o={mouth:'puffed',eyeR:80,look:[0,15],brow:'sad'};if(k===2)sh=9;const v=sg(t,r,r+.9);for(let i=0;i<3;i++){const e=(v+i/3)%1;ov+=`<ellipse cx="${500+x}" cy="775" rx="${(90+130*e)*Math.sqrt(st[k])}" ry="${(70+100*e)*Math.sqrt(st[k])}" fill="none" stroke="#fff3a8" stroke-width="9" opacity="${1-e}" stroke-dasharray="34 22"/>`}}});
 if(btw(t,3.9,5.5)){w=.45*bump(t,4,5.4);q.ear=16*sin(t*30)*(t<4.5?1:0)}
 if(btw(t,8.8,11)){w=S(t,8.8,9.1)*(1-S(t,10.5,10.9));q.lift=w;q.lx=9*sin((t-8.8)*2.6)}
 if(t>=14){w=S(t,14,14.25);q.lift=1;q.lx=13;q.r=4}
 if(btw(t,4.1,5.5)||btw(t,8.9,11)){p.mood='excited';p.o={eyes:'open',mouth:'puffed',eyeR:82,look:[0,5],flap:0,tail:0,puff:.4}}
 if(btw(t,14.1,15.4)){p.o={eyeR:84,mouth:'sad',brow:'sad',look:[-8,14]};p.shx=sin(t*60)*4}
 if(btw(t,15.4,16.3)){q.x+=5*sin(t*50);const v=sg(t,15.4,16.3);for(let i=0;i<3;i++){const e=(v+i/3)%1;ov+=`<ellipse cx="520" cy="1120" rx="${110+130*e}" ry="${70+90*e}" fill="none" stroke="#fff3a8" stroke-width="9" opacity="${1-e}" stroke-dasharray="34 22"/>`}p.o={eyeR:84,mouth:'puffed',look:[-10,14]};q.lx=0}
 if(btw(t,16.3,17)){p.mood='excited';p.o={};q.smile=1}
 if(t>=17){q.smile=1;w=.0;q.lift=.6;p.mood='happy';p.o={eyes:'happy',mouth:sin(t*17)>0?'excited':'happy'};p.hold=1;p.cy=740;const b=1-.16*Math.floor(sg(t,17.2,20)*3);p.item=cookie(500,700,1.5*b);ov+=cookie(300,1150,.95*b);q.r=3*sin(t*17)}
 if(w<.1&&t<14)for(let i=0;i<3;i++){const e=(t*.45+i/3)%1;ov+=`<text x="${330+90*e+14*sin(e*9)}" y="${930-230*e}" font-family="Arial,sans-serif" font-weight="bold" font-size="${38+36*e}" fill="#fff" opacity="${bump(e,0,1)}">Z</text>`}
 return wrap(room+plate+hero(t,p)+cat(t,w,q)+ov,1,500,560,sin(t*80)*sh,sin(t*95)*sh);}
// ---------- 5: balloon
const ball=(x,y,r,k=1)=>`<path d="M${x-14} ${y+r*1.16+18}L${x} ${y+r*1.08}L${x+14} ${y+r*1.16+18}Z" fill="#e0525f"/><ellipse cx="${x}" cy="${y}" rx="${r*k}" ry="${r*1.12/k}" fill="#ff7582" stroke="#d14552" stroke-width="8"/><ellipse cx="${x-r*.36}" cy="${y-r*.45}" rx="${r*.17}" ry="${r*.28}" fill="#fff" opacity=".75" transform="rotate(25 ${x-r*.36} ${y-r*.45})"/>`;
function ep5(t){const POP=13.6;let p={o:{},noShadow:t>6.9&&t<19},ov='',back1='',alt=0;
 alt=2300*S(t,6.8,11)-(t>14.5?1100*sg(t,14.5,15.6)**2:0)-1200*S(t,16.2,19.1);if(t>=19.1)alt=0;
 let cl2='';for(let i=0;i<9;i++){const x=(rnd(i)*1300-150+t*18*(i%2?1:-1)),y=-500-i*300;cl2+=`<g transform="translate(${x} ${y}) scale(${.8+.6*rnd(i+3)})" fill="#fff" opacity=".95"><ellipse rx="130" ry="46"/><circle cx="-48" cy="-32" r="54"/><circle cx="34" cy="-46" r="66"/></g>`}
 const B=rect('#7fd0f7')+`<g transform="translate(0 ${alt})">${meadow(t)}${cl2}</g>`;
 let r=0;[0.6,2.1,3.6].forEach((a,i)=>{r+=[45,55,70][i]*S(t,a+.55,a+1.3);if(btw(t,a,a+.55)){p.o={mouth:'puffed',puff:S(t,a,a+.5),look:[0,8]};p.hd=-20*S(t,a,a+.5)}if(btw(t,a+.55,a+1.35)){p.o={mouth:'puffed',puff:1-S(t,a+.55,a+1.3),eyes:'happy'};p.sq=.03}});
 if(t<5.1){p.hold=1;p.cy=800;ov=r>0?`<g transform="translate(0 ${p.hd||0})">${ball(500,560+r*1.16+18,r+8,1).replace(/<path[^>]*>/,'')}<ellipse cx="500" cy="552" rx="15" ry="12" fill="#e0525f"/></g>`:`<ellipse cx="500" cy="660" rx="26" ry="44" fill="#ff7582" stroke="#d14552" stroke-width="7"/>`;}
 else if(t<POP){const u=S(t,5.1,5.8),sw=14*sin(t*1.9)*S(t,6.8,8),by=mix(640,-150,u)+10*sin(t*2.5);p.rot=sw*.5;p.dx=sw*5;p.dy=-24*sin(t*2.2)*S(t,6.8,7.6);
  p.hold=1;p.cy=740;p.item=`<path d="M500 ${by+200}Q${500+18*sin(t*3)} ${(by+800)/2+100} 500 800" fill="none" stroke="#fff" stroke-width="7"/>${ball(500,by,178)}`;
  p.mood=btw(t,5.9,6.8)||btw(t,8.4,11)?'excited':'happy';p.o=btw(t,6.8,8.4)?{eyeR:82,mouth:'puffed',look:[0,15]}:btw(t,5.1,5.9)?{look:[0,-12]}:{};
  if(t>11){p.mood='happy';p.o={look:[12,-14],mouth:t>12.5?'puffed':'happy',brow:t>12.5?'sad':'happy',eyeR:t>12.5?82:70};}
  if(t>10.8){const u=S(t,10.8,12.3),pk=t>12.7?26*Math.abs(sin((t-12.7)*10)):0,bx=mix(1250,790,u)-pk+(p.dx||0)*2,yy=-150+20*sin(t*8);ov=`<g transform="translate(${bx} ${yy})"><path d="M20 -10Q50 ${-95*sin(t*22)} 92 ${-60*sin(t*22)}Q70 0 40 14Z" fill="#4c86d6" stroke="#2f5da3" stroke-width="6"/><ellipse cx="20" cy="6" rx="58" ry="44" fill="#6aa5f0" stroke="#2f5da3" stroke-width="7"/><path d="M-34 -4L-78 8L-34 22Z" fill="#ffb03b" stroke="#c77a12" stroke-width="5"/><circle cx="-12" cy="-10" r="12" fill="#fff"/><circle cx="-15" cy="-10" r="7" fill="#2b1a12"/></g>`;}
 }else if(t<14.5){p.mood='excited';p.o={eyes:'open',eyeR:84,mouth:'puffed',look:[0,t>14.05?15:2],flap:0,tail:0};ov=burst(t,POP,500,-150,26,420);}
 else if(t<16.2){p.mood='excited';p.o={eyes:'open',eyeR:84,mouth:'excited',brow:'sad',look:[0,10],flap:t>15.4?30*sin(t*70):-24};p.shx=5*sin(t*70);p.rot=t<15.6?7*sin(t*20):0;p.dy=60*bump(t,14.5,16.2);for(let i=0;i<7;i++)back1+=t<15.6?`<path d="M${rnd(i)*1000} ${-300+((rnd(i+4)*1500-t*2200)%1500+1500)%1500}v-190" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".8"/>`:'';}
 else if(t<19.1){p.mood='excited';p.o={flap:26*sin(t*60),eyes:t<17?'open':'happy',eyeR:80,mouth:'excited'};p.dy=-22*sin(t*5);p.rot=5*sin(t*3);p.dx=60*sin((t-16.2)*2.2);ov=burst(t,17,500,500,24,520,1.2);}
 else{p.mood='excited';p.sq=.12*bump(t,19.1,19.5);p.dy=t>19.5?-40*bump(t,19.5,20):0;}
 return wrap(B+back1+hero(t,p)+ov,1.05-.2*S(t,5.1,6)+.12*S(t,14.5,15),500,mix(620,400,S(t,5.1,6)*(1-S(t,13.8,14.8))));}
// ---------- 6: shadow dance-off
function ep6(t){const beat=Math.abs(sin(t*2*PI)),hue=['#ff9ec4','#ffe07a','#b9a6f5','#8fe3ff'];let lit='';if(btw(t,3,12.4)||t>15.4)hue.forEach((c,i)=>{lit+=`<path d="M${170+i*220} -900L${60+i*240+150*sin(t*2+i)} 960L${330+i*240+150*sin(t*2+i)} 960Z" fill="${c}" opacity="${.13+.1*((Math.floor(t*2)+i)%2)}"/>`});
 const room=rect('#ffdca8')+`<ellipse cx="560" cy="380" rx="780" ry="800" fill="#fff0cf"/>`+lit+`<rect x="-1500" y="860" width="4000" height="3000" fill="#c98a5e"/><rect x="-1500" y="846" width="4000" height="24" fill="#fff6e6"/><g stroke="#b97a4e" stroke-width="7"><path d="M-900 1020H1900M-900 1200H1900M-900 1420H1900"/></g><ellipse cx="500" cy="1010" rx="560" ry="100" fill="#f08a9b"/><ellipse cx="500" cy="1010" rx="490" ry="78" fill="none" stroke="#fff" stroke-width="9" opacity=".5"/>`;
 let a={mood:'happy',o:{}},s={mood:'happy',o:{}},ov='';const spin=(u,n)=>Math.cos(2*PI*n*u);
 if(t<3){a.o={look:[t>.6?14:0,-6],eyeR:t>.6?80:70,mouth:t>.6?'puffed':'happy'};if(btw(t,1.5,3)){a.mood='excited';a.o={eyes:'open',mouth:'happy'};a.rot=7*sin(t*12)}const d=t-.0;if(btw(d,1.7,3)){s.mood='excited';s.rot=7*sin(t*12-1)}}
 else if(t<6){if(t<4.5){a.mood='excited';a.dy=-70*Math.abs(sin((t-3)*2*PI));a.o={eyes:'happy'};}else{a.o={eyeR:80,look:[14,-8],mouth:'puffed'};s.mood='excited';s.dy=-190*Math.abs(sin((t-4.5)*2*PI));s.rot=14*sin(t*13)}}
 else if(t<9){if(t<7.4){a.mood='excited';a.flip=spin(S(t,6.1,7.2),2)}else{a.o={eyeR:82,look:[14,-8],mouth:'puffed'};s.mood='excited';s.flip=spin(S(t,7.5,8.8),5);s.dy=-90*bump(t,7.5,8.8)}}
 else if(t<12.4){if(t<10.5){a.mood='excited';a.rot=15*sin(t*13);a.dx=50*sin(t*6.5);a.o={mouth:'puffed',brow:'puffed',eyes:'open'}}else{a.o={eyeR:84,look:[14,-10],mouth:'excited'};s.mood='excited';s.rot=360*S(t,10.7,11.7);s.dy=-330*bump(t,10.6,11.8);ov=burst(t,11.8,740,620,24,360)}}
 else if(t<15.4){a.mood='sad';a.o={noTear:1,look:[0,15]};a.hd=22;a.sq=.04;if(t>13.6){s.mood='excited';s.rot=-10*S(t,13.6,14);s.dx=-60*S(t,13.6,14.2);}if(t>14.1){a.mood='happy';a.hd=0;a.sq=0;a.o={look:[14,-6],eyeR:78}}if(t>14.7){a.mood='excited';a.rot=10;a.dx=50;a.o={};ov=burst(t,14.75,520,620,20,300,.6)}}
 else{const m={mood:'excited',rot:13*sin(t*2*PI),dy:-60*Math.abs(sin(t*2*PI)),flip:btw(t,17,18.2)?spin(S(t,17,18.2),3):1};if(t>19.1){m.rot=-9;m.dy=0;m.flip=1}a={...m,o:{}};s={...m,o:{}};ov=burst(t,19.1,500,420,44,800,1.1)+burst(t,15.5,500,420,24,600,1)}
 const x=k=>k||0;
 const sh=`<g filter="url(#sil)" opacity=".85">${hero(t,{...s,id:'s',dx:180+x(s.dx),dy:-60+x(s.dy),ds:.82,noShadow:1})}</g>`;
 return wrap(room+sh+hero(t,{...a,dx:-225+x(a.dx),dy:75+x(a.dy),ds:.64})+ov,1.0,500,530);}
module.exports={2:ep2,3:ep3,4:ep4,5:ep5,6:ep6};
