const {dragon}=require('./dragon.js');
const T=25, cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)), sg=(t,a,b)=>cl((t-a)/(b-a)), es=x=>x*x*(3-2*x), S=(t,a,b)=>es(sg(t,a,b)), mix=(a,b,x)=>a+(b-a)*x;
const back=x=>x<=0?0:x>=1?1:1+2.7*Math.pow(x-1,3)+1.7*Math.pow(x-1,2);
const osc=(t,k)=>Math.sin(2*Math.PI*k*t/T);
const PINK=['#ff9ec4','#e76a9d'],LEM=['#ffe07a','#e0ae35'],BLU=['#b9a6f5','#8a72d6'];
// ice cream: rim at (500,y). melt 0..1
function cone(y,c,m,pop,t){ if(pop<=0)return'';
 const rx=mix(88,66,m), ry=88*(1-m), cy=y-58*(1-m)-4;
 const dr=(x,l)=>l>2?`<path d="M${x} ${y-4}V${y+l}" stroke="${c[1]}" stroke-width="32" stroke-linecap="round"/><path d="M${x} ${y-6}V${y+l}" stroke="${c[0]}" stroke-width="22" stroke-linecap="round"/>`:'';
 const run=Math.sin(Math.PI*Math.min(1,m*.95))*1;
 return `<g transform="translate(500 ${y+60}) scale(${pop}) translate(-500 ${-y-60})">
 <path d="M424 ${y-6}L500 ${y+165}L576 ${y-6}Z" fill="#f2b566" stroke="#a9682a" stroke-width="9" stroke-linejoin="round"/>
 <path d="M452 ${y+52}L530 ${y-4}M476 ${y+104}L562 ${y+22}M548 ${y+52}L470 ${y-4}M524 ${y+104}L438 ${y+22}" stroke="#cf8a3c" stroke-width="6"/>
 ${dr(450,run*70)}${dr(498,run*105)}${dr(546,run*55)}
 ${m<.985?`<ellipse cx="500" cy="${cy}" rx="${rx}" ry="${ry}" fill="${c[0]}" stroke="${c[1]}" stroke-width="8"/><ellipse cx="468" cy="${cy-ry*.45}" rx="${20*(1-m)}" ry="${12*(1-m)}" fill="#fff" opacity=".8"/>`:''}
 <ellipse cx="500" cy="${y-2}" rx="80" ry="${15}" fill="${m>.97?'#c27f38':c[0]}" stroke="${m>.97?'#a9682a':c[1]}" stroke-width="7"/></g>`;}
function arms(y,k){const p=s=>{const f=x=>500+s*(x-500);const d=`M${f(368)} 690Q${f(330)} ${mix(790,y+120,k)} ${f(446)} ${y+62}`;
 return `<path d="${d}" fill="none" stroke="#2f6b5b" stroke-width="66" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#93e3c6" stroke-width="49" stroke-linecap="round"/>`};return p(1)+p(-1);}
function puddle(l){return l.map(([c,s,dx,dy,r])=>s<=0?'':`<g transform="translate(${500+dx} ${948+dy}) scale(${s*r} ${s*r})"><path d="M-250 0C-262 -40 -150 -34 -120 -46C-60 -66 40 -58 90 -46C150 -40 262 -40 252 4C246 44 150 32 110 46C40 64 -50 58 -100 44C-150 40 -240 42 -250 0Z" fill="${c[0]}" stroke="${c[1]}" stroke-width="8"/><ellipse cx="-110" cy="-14" rx="46" ry="9" fill="#fff" opacity=".65"/></g>`).join('');}
function fall(t,a,y0,c){const x=sg(t,a,a+.32);return x<=0||x>=1?'':`<ellipse cx="500" cy="${mix(y0,940,x*x)}" rx="44" ry="${54+30*x}" fill="${c[0]}" stroke="${c[1]}" stroke-width="8"/>`;}
function splash(t,a,c){const x=sg(t,a,a+.6);if(x<=0||x>=1)return'';return[-3,-2,-1,1,2,3].map(i=>`<circle cx="${500+i*105*x}" cy="${930-(260-Math.abs(i)*30)*4*x*(1-x)*.7}" r="${17*(1-x*.6)}" fill="${c[0]}" stroke="${c[1]}" stroke-width="5"/>`).join('');}
function breath(t,a,b,x0,y0,n,sz){let o='';for(let i=0;i<n;i++){const u=sg(t,a+i*(b-a)/n*.7,a+i*(b-a)/n*.7+(b-a)*.6);if(u<=0||u>=1)continue;const s=(i%2?1:-1);o+=`<circle cx="${x0+s*(14+i*6)*u*2}" cy="${y0+95*u}" r="${sz*(.4+u)}" fill="${i%2?'#ffd9a0':'#ffb469'}" opacity="${.75*Math.sin(Math.PI*u)}"/>`}return o;}
function stars(t,a,y){const x=sg(t,a,a+.55);if(x<=0||x>=1)return'';let o='';for(let i=0;i<8;i++){const g=i*Math.PI/4+.3,r=90+150*es(x);o+=`<path transform="translate(${500+Math.cos(g)*r} ${y+Math.sin(g)*r}) scale(${(1-x)*1.3})" d="M0-26L7-7L26 0L7 7L0 26L-7 7L-26 0L-7-7Z" fill="#fff3a8" stroke="#f0b429" stroke-width="4"/>`}return o;}
function bg(t){const d=osc(t,1)*30,cloud=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="#fff" opacity=".93"><ellipse cx="0" cy="0" rx="120" ry="44"/><circle cx="-45" cy="-30" r="50"/><circle cx="32" cy="-44" r="62"/></g>`;
 const fl=(x,y,c)=>`<g transform="translate(${x} ${y})"><path d="M0 0v34" stroke="#4d9e54" stroke-width="7"/>${[0,72,144,216,288].map(a=>`<circle r="11" cx="${15*Math.cos(a/57.3)}" cy="${15*Math.sin(a/57.3)}" fill="${c}"/>`).join('')}<circle r="9" fill="#ffd34d"/></g>`;
 return `<rect x="-900" y="-1200" width="2800" height="3600" fill="url(#sky)"/><circle cx="880" cy="-190" r="150" fill="#fff0b0" opacity=".5"/><circle cx="880" cy="-190" r="100" fill="#ffe071"/>
 ${cloud(190+d,-210,1.1)}${cloud(640-d,-60,.75)}${cloud(-60-d,40,.8)}
 <ellipse cx="80" cy="860" rx="640" ry="330" fill="#a9dd93"/><ellipse cx="960" cy="880" rx="620" ry="290" fill="#97d385"/>
 <g transform="translate(-20 470)"><path d="M20 -40V210M260 -40V210" stroke="#fff" stroke-width="13"/><path d="M-20 -30Q140 -170 300 -30Z" fill="#ff8a8a"/><path d="M60 -30Q90 -110 140 -100V-30ZM220 -30Q190 -110 140 -100" fill="#fff"/><rect y="150" width="280" height="150" rx="18" fill="#fff4dc" stroke="#e9c78f" stroke-width="7"/><path d="M118 205L140 270L162 205Z" fill="#f2b566"/><circle cx="140" cy="195" r="27" fill="#ff9ec4"/><circle cx="55" cy="305" r="34" fill="#8b6a4f"/><circle cx="225" cy="305" r="34" fill="#8b6a4f"/></g>
 <path d="M-900 800Q500 700 1900 800V2400H-900Z" fill="#7fc873"/><ellipse cx="500" cy="960" rx="560" ry="125" fill="#93d686"/>
 ${fl(60,1100,'#fff')}${fl(210,1230,'#ffb3cf')}${fl(830,1190,'#fff')}${fl(950,1060,'#ffb3cf')}${fl(560,1290,'#fff')}${fl(-20,1330,'#cbb8ff')}${fl(1010,1340,'#fff')}`;}
function frame(t){
 let mood='happy',o={},hd=0,hr=0,sq=0,z=1.1,fy=620,cy=770,c=null,m=0,pop=1,hold=1,pud=[],under='',over='',jump=0,shx=0;
 const bob=osc(t,30);
 if(t<3){ mood='excited';c=PINK;z=1.4+.05*S(t,0,1.2);
  o.mouth='excited';hd=-26*S(t,.2,.7)+62*S(t,.8,1.25)-36*S(t,1.9,2.1);cy=770-62*S(t,.8,1.3)+62*S(t,1.9,2.2);m=S(t,1.2,2);
  over=breath(t,.95,1.9,500,585+hd,8,34)+fall(t,1.8,cy+20,PINK)+splash(t,2.1,PINK);
  if(t>1.85){o.eyes='open';o.mouth='puffed';o.brow='happy';o.eyeR=76;o.look=[0,t>2.35?15:3];o.blink=Math.sin(Math.PI*sg(t,2.55,2.75));}
  pud=[[PINK,back(sg(t,2.1,2.5)),0,0,.8]];
 }else if(t<8){ c=LEM;z=1.12;pop=back(sg(t,3.35,3.75));hold=S(t,3.2,3.5);
  o.look=[0,15*S(t,3.8,4.1)];o.brow='happy';if(t<3.3){o.mouth='puffed'}
  hd=48*S(t,4.4,6)-48*S(t,7.1,7.4);cy=770-60*S(t,4.4,6)+60*S(t,7.1,7.4);
  if(t>5&&t<6.9)o.mouth='excited';if(t>=6.9)o.mouth='puffed';
  m=S(t,5.9,7.1);hr=13*back(sg(t,7.3,7.6));o.blink=Math.sin(Math.PI*sg(t,4.15,4.33))+Math.sin(Math.PI*sg(t,7.62,7.8));if(t>7.2){o.eyeR=76;o.look=[0,5]}
  over=stars(t,3.4,770)+breath(t,5.3,7,500,580+hd,9,28)+fall(t,6.75,cy+20,LEM)+splash(t,7.05,LEM);
  pud=[[PINK,1,0,0,.8],[LEM,back(sg(t,7.05,7.45)),70,14,.72]];
 }else if(t<13){ c=BLU;mood='puffed';pop=back(sg(t,8.15,8.5));hold=S(t,8,8.3);const p=back(sg(t,8.8,9.2));
  z=1.12+.36*S(t,9.2,11.3)-.2*S(t,11.9,12.2);
  o.puff=cl(p,0,1.15)*(1-S(t,11.4,11.65));o.look=[0,14];if(t<8.75){o.mouth='happy';o.brow='happy'}
  hd=-22*S(t,8.55,8.85)+70*S(t,9.3,11.2)-46*S(t,11.9,12.2);cy=770-55*S(t,9.3,11.2)+55*S(t,11.9,12.2);
  shx=t<11.4?Math.sin(t*75)*7*S(t,9.6,11.3):0;m=S(t,11.5,12.05);
  if(t>11.75){o.brow='sad';o.eyeR=78;o.look=[0,t>12.45?15:0]}
  over=stars(t,8.2,770)+breath(t,11.38,12,500,535+hd,4,24)+fall(t,11.95,cy+20,BLU)+splash(t,12.25,BLU);
  pud=[[PINK,1,0,0,.8],[LEM,1,70,14,.72],[BLU,back(sg(t,12.25,12.65)),-90,16,.7]];
 }else if(t<19){ mood='sad';o.noTear=1;z=1.02+.12*S(t,13,17);sq=.05*S(t,13.1,13.8);hd=26*S(t,13.1,13.8);hold=0;
  o.look=[0,t<14.4?15:t<16.8?4:15];o.blink=Math.sin(Math.PI*sg(t,14.3,14.6))+Math.sin(Math.PI*sg(t,16.2,16.5));hr=-3*S(t,13.4,14.2);
  const g=S(t,14.7,15.4),f=sg(t,15.5,16.7),y=f<.6?mix(462,585,f/.6):mix(585,930,Math.pow((f-.6)/.4,2));
  if(g>0&&f<1)over=`<path transform="translate(${mix(302,280,Math.min(1,f*1.6))} ${y+hd}) scale(${g*1.15})" d="M0 0Q-28 46 0 58Q28 46 0 0Z" fill="#8fd4ff" stroke="#4c9fd4" stroke-width="5"/>`;
  const rp=sg(t,16.7,17.3);if(rp>0&&rp<1)under=`<ellipse cx="290" cy="940" rx="${80*rp}" ry="${20*rp}" fill="none" stroke="#fff" stroke-width="7" opacity="${1-rp}"/>`;
  if(t>17.3){o.brow='happy';hr=-3+11*S(t,17.5,18);o.look=[0,15]}
  pud=[[PINK,1,0,0,.8],[LEM,1,70,14,.72],[BLU,1,-90,16,.7]];
 }else{ hold=0;z=1.14-.09*S(t,19,19.5)+.35*S(t,23.2,24.7);
  const dn=S(t,19.05,19.55),wow=S(t,20,20.25),dn2=S(t,20.75,21.05),up=S(t,22.35,22.65);
  const D=dn*(1-wow)+wow*dn2*(1-up);hd=300*D;sq=.07*D;const lick=(t>19.55&&t<20)||(t>21.05&&t<22.35);
  if(lick)hd+=16*Math.sin(t*22);
  o.look=[0,D>.3?15:0];o.brow='happy';o.mouth='happy';
  if(t>20.05&&t<20.8){o.eyeR=82;o.mouth='excited';jump=-34*Math.sin(Math.PI*sg(t,20.1,20.45))}
  if(D>.5){o.mouth='excited';if(t>21)o.eyes='happy'}
  if(t>=22.35){mood='excited';o.mouth='excited';o.eyes='happy';jump=-46*Math.abs(Math.sin(Math.PI*sg(t,22.65,23.55)*3))*(t<23.55?1:0)}
  if(lick)over=`<path d="M462 ${560+hd}V${612+hd+14*Math.sin(t*22)}Q500 ${668+hd+14*Math.sin(t*22)} 538 ${612+hd+14*Math.sin(t*22)}V${560+hd}Z" fill="#ff8f97" stroke="#c9505f" stroke-width="7" stroke-linejoin="round"/><path d="M500 ${575+hd}V${612+hd}" stroke="#c9505f" stroke-width="5" stroke-linecap="round"/>`;
  const sm=S(t,20,20.1)*(1-S(t,23.3,23.6));
  if(sm>0)o.smear=sm;
  const pz=1-.1*S(t,19.6,20)-.9*S(t,21.05,22.3);pud=[[PINK,pz,0,0,.8],[LEM,pz,70,14,.72],[BLU,pz,-90,16,.7]].map(p=>p[1]<.02?[p[0],0]:p);
  if(t>23.55){c=PINK;pop=back(sg(t,23.65,24));hold=S(t,23.55,23.85);over=stars(t,23.7,770)}
 }
 o.noArm=hold>0;o.tail=(mood==='sad'?2:6)*osc(t,mood==='sad'?10:30);o.flap=(mood==='excited'?8:3)*osc(t,40);o.id='d';
 const full=dragon(mood,'d',o),i=full.indexOf('<!--head-->');
 const by=sq+.012*bob, body=`<g transform="translate(${shx} ${jump}) translate(500 945) scale(${1+by*.6} ${1-by}) translate(-500 -945)">`;
 const smear=o.smear?`<g opacity="${o.smear}"><circle cx="420" cy="${560}" r="19" fill="#ff9ec4"/><circle cx="590" cy="548" r="15" fill="#ffe07a"/><circle cx="500" cy="470" r="13" fill="#b9a6f5"/></g>`:'';
 const kit=c?cone(cy,c,m,pop,t):'';
 return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920"><defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset=".15" stop-color="#7fd0f7"/><stop offset=".55" stop-color="#d9f4ff"/></linearGradient></defs>
 <g transform="translate(540 940) scale(${z}) translate(-500 ${-fy})">${bg(t)}${body}${full.slice(0,i)}</g>${puddle(pud)}${under}
 ${body}<g transform="translate(0 ${hd+3*bob}) rotate(${hr} 500 600)">${full.slice(i)}${smear}</g>${kit}${hold>0?arms(mix(800,cy,hold),hold):''}</g>${over}</g></svg>`;
}
module.exports={frame,T,cl,sg,es,mix,S,back,breath,stars,arms,bg,splash,PINK};
