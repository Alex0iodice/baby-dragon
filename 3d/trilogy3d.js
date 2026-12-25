import * as T from 'three';import {makeDragon,V,mat,tube,heartGeo,M} from './dragon3d.js';import {setup,place,rnd,PC} from './common.js';import {meadow} from './meadow.js';import {S,sg,cl,mix,back} from './state1.js';
const sin=Math.sin,cos=Math.cos,PI=Math.PI,bump=(t,a,b)=>sin(PI*sg(t,a,b)),btw=(t,a,b)=>t>=a&&t<b,SP=(r,a=32,b=24)=>new T.SphereGeometry(r,a,b),CY=(a,b,h,n=28)=>new T.CylinderGeometry(a,b,h,n);
const mk=(sc,pal)=>{const D=makeDragon(pal);D.pivot=new T.Group();D.pivot.add(D.root);sc.add(D.pivot);return D};
const live=(t,p)=>({mood:'happy',...p,o:{flap:4*sin(t*9),tail:6*sin(t*7),...p.o},sq:(p.sq||0)+.012*sin(t*7.5),hd:(p.hd||0)-3*sin(t*7.5)});
const blinks=(t,...a)=>a.reduce((s,x)=>s+bump(t,x,x+.2),0);
// ---- egg, unit radius, 2.6 tall, origin = centre. Two halves meeting on a zigzag
const prof=f=>[Math.max(.0005,cos(f)*(1-.15*sin(f))),1.3*sin(f)],cut=a=>{const u=(((a/(2*PI)*10+.25)%1)+1)%1;return .05+.2*(Math.abs(u-.5)*4-1)};
const pt=(a,f,o=0)=>{const[r,y]=prof(f);return V((r+o)*sin(a),y,(r+o)*cos(a))};
const SPT=[[.45,.75,.3],[-.55,.55,.24],[-.1,-.45,.3],[.9,-.2,.27],[-1.1,-.35,.3],[1.7,.6,.3],[-1.9,.5,.32],[2.6,-.3,.33],[-2.7,.2,.25],[.0,1.2,.17],[1.6,-.7,.26],[-1.8,-.8,.24],[3.1,.85,.22],[.55,-.95,.2]].map(([a,f,s])=>[pt(a,f),s]);
const zig=(a0,a1,o,r,n=200)=>{const q=[];for(let i=0;i<=n;i++){const a=mix(a0,a1,i/n);q.push(pt(a,cut(a),o))}return tube(q,()=>r,n,6)};
function egg(p){const G=new T.Group();p.add(G);const m=mat('#fff',.3,{vertexColors:true,side:2,clearcoat:.7,emissive:'#ffcf6b',emissiveIntensity:0}),c1=new T.Color('#fff3dc'),c2=new T.Color('#b48bff'),c3=new T.Color('#ffc94f'),half=top=>{const g=new T.Group(),R=70,N=200,P=[],nn=[],C=[],I=[];for(let i=0;i<=R;i++)for(let j=0;j<=N;j++){const a=j/N*2*PI,k=cut(a),f=top?mix(k,PI/2,i/R):mix(-PI/2,k,i/R),v=pt(a,f),e=.002,A=prof(Math.min(PI/2,f+e)),B=prof(Math.max(-PI/2,f-e)),n=V((A[1]-B[1])*sin(a),-(A[0]-B[0]),(A[1]-B[1])*cos(a)).normalize();P.push(v.x,v.y,v.z);nn.push(n.x,n.y,n.z);const c=c1.clone();SPT.forEach(([q,s],z)=>{const d=v.distanceTo(q);if(d<s*1.08)c.lerp(z%3===2?c3:c2,cl((s*1.08-d)/(s*.1)))});C.push(c.r,c.g,c.b);if(i<R&&j<N){const x=i*(N+1)+j;I.push(x,x+1,x+N+1,x+1,x+N+2,x+N+1)}}
  const b=new T.BufferGeometry();b.setAttribute('position',new T.Float32BufferAttribute(P,3));b.setAttribute('normal',new T.Float32BufferAttribute(nn,3));b.setAttribute('color',new T.Float32BufferAttribute(C,3));b.setIndex(I);const o=new T.Mesh(b,m);o.castShadow=o.receiveShadow=true;g.add(o);const rim=new T.Mesh(zig(0,2*PI,-.01,.035),mat('#fffaf0',.5));rim.visible=false;g.add(rim);g.rim=rim;G.add(g);return g};
 const top=half(true),bot=half(false),cm=new T.MeshBasicMaterial({color:'#5b3a2a'}),cr=[.42,1.15,PI].map((w,i)=>{const g=new T.Group();g.add(new T.Mesh(zig(-w,w,.004,.03+.006*i),cm));for(const[a,f]of[[[.1,.55],[-.35,-.5]],[[.6,.8],[-.7,-.6]],[[-.9,.6],[1.1,-.5]]].slice(0,i+1).flat()){const k=cut(a),q=[0,.33,.66,1].map((u,z)=>pt(a+(z%2?.1:-.06)*(z?1:0),k+f*u,.004));g.add(new T.Mesh(tube(q,u=>.032*(1-.75*u),18,6),cm))}G.add(g);return g});
 return{G,top,bot,m,cm,crack(k,glow=0){cr.forEach((g,i)=>g.visible=k===i+1);cm.color.set('#5b3a2a').lerp(new T.Color('#ffc21a'),glow);m.emissiveIntensity=.28*glow}}}
const label=(cam,sc,lines)=>{sc.add(cam);const c=document.createElement('canvas');c.width=1024;c.height=420;const x=c.getContext('2d');x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';lines.forEach(([s,k,col],i)=>{const y=lines.length===1?210:130+i*160;x.font=`900 ${k}px "Baloo 2","Fredoka","Nunito","DejaVu Sans",sans-serif`;x.lineWidth=30;x.strokeStyle='#4a2a7a';x.strokeText(s,512,y);x.fillStyle=col;x.fillText(s,512,y)});const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;const m=new T.Mesh(new T.PlaneGeometry(1.32,.541),new T.MeshBasicMaterial({map:t,transparent:true,depthTest:false,depthWrite:false,toneMapped:false,fog:false}));m.renderOrder=99;m.position.set(0,.74,-5);cam.add(m);return k=>{m.visible=k>.01;m.scale.setScalar(Math.max(.001,k))}};
const hearts=(sc,n=22)=>{const g=heartGeo(),m=mat('#ff5f8f',.25,{clearcoat:1,emissive:'#ff3f7a',emissiveIntensity:.35}),L=Array.from({length:n},()=>{const o=new T.Mesh(g,m);sc.add(o);return o});let k=0;return{begin(){k=0},burst(t,a,x,y,z,N,rad,d=1.8){const u=(t-a)/d;if(u<=0||u>=1)return;for(let i=0;i<N&&k<n;i++,k++){const o=L[k];o.visible=true;o.position.set(x+(rnd(i+3)-.5)*rad*2*(.4+u)+.2*sin(t*4+i),y+(1+2.8*rnd(i+11))*u*1.5,z+rnd(i+5));o.scale.setScalar(bump(u,0,1)*(.22+.25*rnd(i+17)));o.rotation.set(0,.5*sin(t*3+i),.25*sin(t*2+i))}},end(){for(let i=k;i<n;i++)L[i].visible=false}}};
const seat=(D,E,s,wob=0,y=.98,z=3.35)=>{const w=D.root.localToWorld(V(0,y+1.3*s,z));E.G.position.copy(w);E.G.scale.setScalar(s*D.pivot.scale.x);E.G.rotation.set(0,0,D.pivot.rotation.z+wob)};
const E={};
// ================= PART 1
E[7]=()=>{const c=setup(W,Hh,{fog:'#d5efff',fogN:42,fogF:100}),{sc,add,P,cam}=c,D=mk(sc),G=egg(sc),H=hearts(sc);meadow(sc,add);const txt=label(cam,sc,[['To be','150','#ffffff'],['continued...',150,'#ffe04a']]);
 const X=2.25,Z=3.1,s=.95,warm=new T.PointLight('#ffb04a',0,9,1.8);sc.add(warm);
 return t=>{let p={dx:-85,o:{look:[0,0]}},ex=X,ey=0,er=0,held=0;const pick=S(t,8.2,8.9);
  if(t<1.15){p.o.look=[14*S(t,.3,.6),8];p.mood='happy';p.hr=6*S(t,.3,.6)}
  else if(t<2.5){p.dy=-130*bump(t,1.15,1.65);p.sq=.09*bump(t,1.65,1.9);p.o={mouth:'excited',eyeR:80,look:[13,14],brow:'sad'};p.hr=6}
  else if(t<3.6){p.o={eyeR:76,look:[13,13],mouth:'puffed',brow:'happy',blink:blinks(t,2.7,3.05)};p.hr=6+10*S(t,2.6,3);p.hd=20*S(t,2.6,3)}
  else if(t<4.9){const k=t<4.2?bump(t,3.65,3.85)+bump(t,3.9,4.1):0;p.o={look:[13,12],mouth:'happy',eyeR:74};p.hr=10+14*k;p.hd=20+45*k;p.dx=-85+38*k}
  else if(t<6.2){p.dy=-95*bump(t,5.55,5.95);p.o={mouth:t>5.5?'excited':'puffed',eyeR:82,look:[13,12],brow:'sad'};p.hr=8}
  else if(t<8.2){const u=S(t,6.2,6.8)*(1-S(t,7.9,8.2));p.hr=24*u;p.hd=95*u;p.dx=-85+45*u;p.o={eyes:t>7.1?'happy':'open',look:[13,8],mouth:'happy',ear:.12*sin(t*20)*u}}
  if(t>=8.2){held=1;p.hold=S(t,8.2,8.7);p.dx=-85*(1-S(t,8.4,9.2));p.cy=770;
   if(t<10.4){p.o={eyes:t>9?'happy':'open',look:[4,14],mouth:'happy'};p.hd=36*S(t,8.9,9.4);p.hr=9*sin((t-9)*3)*S(t,9,9.4)}
   else if(t<11.3){p.o={look:[0,14],brow:'sad',mouth:'puffed',eyeR:78,blink:blinks(t,10.9)};p.hd=26}
   else if(t<13.1){const u=S(t,11.3,11.6);p.o={look:[0,14],mouth:t>11.65&&t<12.95?'excited':'puffed',puff:t<11.65?u:1-S(t,11.65,12.9),brow:'happy'};p.hd=-20*bump(t,11.3,11.7)+48*S(t,11.6,11.9)*(1-S(t,12.9,13.1))}
   else if(t<17){p.mood='excited';p.o={mouth:'excited',eyes:'happy'};p.dy=-55*Math.abs(sin((t-13.6)*PI*2))*S(t,13.6,13.7)*(1-S(t,16.5,17));p.rot=7*sin((t-13.6)*PI*2)*S(t,13.6,14);p.hr=8*sin((t-13.6)*PI*2)}
   else{const w=S(t,17,17.15);p.o={look:[0,t>18.75?0:15],eyeR:76+10*S(t,18.35,18.5),mouth:t>18.4?'excited':'puffed',brow:'sad',blink:blinks(t,17.7,17.95)};p.hd=t>18.75?0:24*w}}
  place(D,live(t,p),0);
  if(t<1.15){const u=1-(1-sg(t,0,1.15))**1.3;ex=mix(6.2,X,u);er=-2*PI*(1-u)*.72}
  if(btw(t,1.15,2)){er=.3*sin((t-1.15)*16)*(1-sg(t,1.15,2))}
  if(btw(t,3.65,4.3))er=-.13*(bump(t,3.7,3.9)+bump(t,3.95,4.15));
  if(btw(t,4.9,5.5)){er=.2*(bump(t,4.9,5.05)-bump(t,5.05,5.2)+bump(t,5.2,5.35)-bump(t,5.35,5.5));ey=.35*(bump(t,4.95,5.15)+bump(t,5.25,5.45))}
  if(btw(t,6.8,7.9))er=.06*sin(t*9);
  const wob=btw(t,10.4,11.6)?.05*sin(t*75):btw(t,17,17.5)?.1*sin(t*60)*(1-sg(t,17,17.5)):btw(t,18.3,18.9)?.13*sin(t*60)*(1-sg(t,18.3,18.9)):0;
  if(held){seat(D,G,s,wob);const a=V(X,1.3*s,Z);a.y+=1.2*bump(t,8.2,8.9);G.G.position.lerpVectors(a,G.G.position.clone(),pick)}else{G.G.position.set(ex,ey+1.3*s*(1-.14*Math.abs(sin(er))),Z);G.G.scale.setScalar(s);G.G.rotation.set(0,0,er)}
  const glow=S(t,11.8,13.1)*(1-S(t,15.5,17));G.crack(t<17?0:t<18.3?1:2,0);G.m.emissiveIntensity=.35*glow;warm.position.copy(G.G.position).add(V(0,.3,1.6));warm.intensity=26*glow;
  P.begin();P.burst(t,1.15,1.6,1.3,3.8,16,1.7,.6);P.burst(t,3.72,1.6,1.9,4.3,6,.8,.4);P.burst(t,3.97,1.6,1.9,4.3,6,.8,.4);P.burst(t,5,X,2.7,3.6,10,1.4,.5);P.burst(t,5.3,X,2.7,3.6,10,1.4,.5);if(btw(t,11.65,13)){const m=D.mouthAt(0,.2);for(let i=0;i<26;i++){const u=(t*1.4+rnd(i))%1;P.put(mix(m.x,G.G.position.x,u)+(rnd(i+3)-.5)*1.7*u,mix(m.y,G.G.position.y,u),m.z+.3+1.1*u,.13*sin(PI*u),1,t+i)}}P.burst(t,13.1,0,2.4,3.8,50,4.4,1.2);P.burst(t,17,0,2.4,4.4,16,1.6,.5);P.burst(t,18.3,0,2.4,4.4,30,2.6,.7);P.end();
  H.begin();H.burst(t,9,0,6.2,1.5,8,2.6,1.6);H.burst(t,13.7,0,6,1.5,14,3.4,2.6);H.end();txt(back(sg(t,19,19.3)));
  const sh=btw(t,18.3,18.6)?.09:0,zm=S(t,17,19);c.look(V(0,mix(3.9,3.5,zm),.8),29.5-2.5*S(t,6.2,7)*(1-S(t,8.2,8.8))-5.5*zm*(1-S(t,18.7,19.1)*.75),.17*sin(t*.6-.3),.12,sin(t*90)*sh,sin(t*77)*sh)}};
// ================= PART 2
const VT=(()=>{const a=[0],h=1/240;for(let i=1;i<=20*240;i++){const t=i*h;a.push(a[i-1]+h*10*S(t,1.9,3)*(1-.8*bump(t,10.9,12.9))*(1-S(t,15,16.5)))}return a})(),scr=t=>VT[Math.max(0,Math.min(4800,Math.round(t*240)))];
E[8]=()=>{const c=setup(W,Hh,{fog:'#d5efff',fogN:42,fogF:105}),{sc,add,P,cam}=c,D=mk(sc),G=egg(sc),H=hearts(sc);const txt=label(cam,sc,[['To be',150,'#ffffff'],['continued...',150,'#ffe04a']]);
 const gm=mat('#55b548',.95),gd=add(sc,new T.PlaneGeometry(260,160),gm,0,0,-40);gd.rotation.x=-PI/2;const path=add(sc,new T.PlaneGeometry(260,5.6),mat('#e9c98e',.95),0,.012,1);path.rotation.x=-PI/2;
 const L=36,gr=new T.Group();sc.add(gr);{const N=9000,bl=new T.InstancedMesh(new T.ConeGeometry(.05,.46,4),mat('#fff',.9),N*3),o=new T.Object3D(),cc=new T.Color(),A=new T.Color('#3f9a37'),B=new T.Color('#8bd866');for(let i=0;i<N;i++){const zz=rnd(i+.5)<.35?4+rnd(i+2)*5:-2-rnd(i+2)*13,x=rnd(i)*L;o.rotation.set((rnd(i+9)-.5)*.7,rnd(i)*3,(rnd(i+5)-.5)*.7);o.scale.set(1,.6+.8*rnd(i+3),1);cc.copy(A).lerp(B,rnd(i+7));for(let k=0;k<3;k++){o.position.set(x+(k-1.5)*L,.15,zz);o.updateMatrix();bl.setMatrixAt(i*3+k,o.matrix);bl.setColorAt(i*3+k,cc)}}bl.frustumCulled=false;bl.receiveShadow=true;gr.add(bl);for(let i=0;i<60;i++)for(let k=0;k<3;k++){const q=add(gr,SP(.09+.1*rnd(i),8,6),mat('#d3ae70',.9),rnd(i+40)*L+(k-1.5)*L,.03,-1.4+4.8*rnd(i+80));q.scale.y=.5}}
 const roll=[];const put=(g,x,z,span)=>{g.userData={x,span};g.position.z=z;sc.add(g);roll.push(g)};
 for(let i=0;i<12;i++){const g=new T.Group();add(g,CY(.35,.5,3,14),mat('#a8713f',.8),0,1.5,0);for(const[p,q,u,k]of[[0,4.3,0,1.8],[-1.2,3.6,.3,1.2],[1.2,3.7,.2,1.25],[.2,5.5,-.2,1.2]])add(g,SP(k,28,20),mat(i%3?'#3fa650':'#5dbb4e',.85),p,q,u);g.scale.setScalar(.9+.5*rnd(i));put(g,i*6.5,-8-7*rnd(i+4),78)}
 for(let i=0;i<30;i++){const g=new T.Group();add(g,CY(.035,.035,.55,6),gm,0,.27,0);const pm=mat(['#fff','#ff9ec4','#cbb8ff'][i%3],.6);for(let j=0;j<5;j++)add(g,SP(.15,12,10),pm,cos(j*1.257)*.17,.6+sin(j*1.257)*.17,0).scale.z=.5;add(g,SP(.11,12,10),mat('#ffc928',.5),0,.6,.06);put(g,i*1.3,i%2?4.6+2.6*rnd(i):-2.6-3*rnd(i+9),39)}
 for(let i=0;i<16;i++){const g=new T.Group(),w=mat('#fff',.6);add(g,new T.BoxGeometry(.3,1.7,.16),w,0,.85,0);for(const y of[.6,1.2])add(g,new T.BoxGeometry(2.4,.2,.1),w,1.2,y,-.05);put(g,i*2.4,-3.2,38.4)}
 const far=[];for(let i=0;i<9;i++){const o=add(sc,SP(9+5*rnd(i),40,28),mat(['#66bf55','#57b04b','#7ccb6a'][i%3],.95),0,-6,-34,false);far.push(o)}
 const cl2=[];for(let i=0;i<9;i++){const o=new T.Group();for(const[p,q,k]of[[0,0,1.6],[-1.7,-.3,1.1],[1.7,-.25,1.2],[.6,.8,1.1]])add(o,SP(k,24,18),mat('#fff',1,{emissive:'#cfe6ff',emissiveIntensity:.35,fog:false}),p,q,0,false);o.scale.setScalar(1.1+.8*rnd(i+3));o.position.set(0,12+12*rnd(i),-26);sc.add(o);cl2.push(o)}
 const EX=2.3,EZ=1.9,s=.85,log=new T.Group();{const l=add(log,CY(.62,.62,5.4,28),mat('#8f5a34',.85),0,.55,.6);l.rotation.x=PI/2;for(const k of[-1,1]){const e=add(log,CY(.52,.52,.06,28),mat('#efcf97',.7),0,.55,.6+k*2.71);e.rotation.x=PI/2;const e2=add(log,new T.TorusGeometry(.28,.03,8,28),mat('#c99a5c',.7),0,.55,.6+k*2.75)}sc.add(log)}
 const LX=scr(5.1)+EX,MX=scr(14)+EX,mu=new T.Group();add(mu,CY(.5,.65,1.1),mat('#fff3dc',.6),0,.5,0);const cap=new T.Group();cap.position.y=1;mu.add(cap);add(cap,new T.SphereGeometry(1.35,48,24,0,2*PI,0,PI/2),mat('#ff4a5c',.25,{clearcoat:1,side:2})).scale.y=.75;add(cap,CY(1.33,1.2,.12,48),mat('#ffe9cf',.6),0,0,0);for(const[a,f,r]of[[.2,.5,.27],[-.8,.75,.22],[1.2,.8,.24],[2.4,.6,.25],[-2,.6,.25],[0,1.15,.18]]){const q=V(1.35*sin(f)*sin(a),1.01*cos(f),1.35*sin(f)*cos(a)),d=add(cap,SP(r,18,14),M.white);d.position.copy(q);d.scale.z=.25;d.lookAt(q.clone().multiplyScalar(3))}mu.position.z=EZ;sc.add(mu);
 const wrap=(x,sp,d=13)=>((x+d)%sp+sp)%sp-d;
 return t=>{const q=scr(t);gr.position.x=-(q%L);roll.forEach(g=>g.position.x=wrap(g.userData.x-q,g.userData.span,g.userData.span*.45));far.forEach((o,i)=>o.position.x=wrap(i*13-q*.25,117,50));cl2.forEach((o,i)=>o.position.x=wrap(i*8-q*.12,72,32));log.position.x=LX-q;log.visible=Math.abs(LX-q)<30;mu.position.x=MX-q;mu.visible=Math.abs(MX-q)<30;cap.scale.set(1+.25*bump(t,13.95,14.3),1-.45*bump(t,13.95,14.2)+.2*bump(t,14.2,14.45),1+.25*bump(t,13.95,14.3));
  let p={ds:.85,o:{}},yaw=.95*S(t,1.9,2.4),dx=-1.75*S(t,1.9,2.7),alt=0,lean=0;const run=()=>{p.dy=-75*Math.abs(sin(t*8.5));lean=.16;p.o={eyes:'open',mouth:'excited',eyeR:78,brow:'sad',look:[4,2],flap:9*sin(t*17)};p.mood='excited'};
  if(t<.6){p.hold=1;p.cy=770;p.o={look:[0,14],eyeR:80,mouth:'puffed',brow:'sad'};p.hd=20}
  else if(t<1.9){p.hold=1-S(t,.6,.8);p.o={look:[13,mix(-8,13,S(t,.7,1.3))],eyeR:84,mouth:'excited',brow:'sad'};p.hr=8*S(t,.8,1.2);p.dy=-60*bump(t,1.35,1.7)}
  else if(t<5.45)run();
  else if(t<6.5){lean=2*PI*S(t,5.5,6.45);alt=2.6*bump(t,5.45,6.5);p.o={eyes:'open',mouth:'excited',eyeR:86,brow:'sad'};p.mood='excited';dx+=.6*bump(t,5.45,6.5)}
  else if(t<7.1){p.sq=.14*bump(t,6.5,6.8);p.o={mouth:'puffed',eyeR:80,look:[12*sin(t*16),12*cos(t*16)],brow:'sad'};p.hr=9*sin(t*13)}
  else if(t<8.2)run();
  else if(t<10.6){const u=S(t,8.2,9.1);alt=2.9*u+.25*sin(t*6);dx=mix(-1.75,.1,S(t,8.6,10.3));lean=.3*u;p.mood='excited';p.o={mouth:t<9.3?'excited':'happy',eyes:btw(t,8.9,9.7)?'happy':'open',brow:'happy',look:[6,14],flap:24*sin(t*24)}}
  else if(t<11.1){const u=sg(t,10.6,11.1);alt=mix(2.9,-1.75,u*u);dx=mix(.1,.5,u);lean=mix(.3,1.42,S(t,10.6,10.95));p.mood='excited';p.o={eyes:'open',mouth:'excited',eyeR:80,brow:'puffed',flap:14}}
  else if(t<12.2){alt=-1.75;dx=.5-1.2*S(t,11.1,12.2);lean=1.42;p.sq=.16*bump(t,11.1,11.45);p.o={mouth:'sad',eyes:'open',blink:1,brow:'sad',flap:0};p.mood='excited'}
  else if(t<12.75){const u=S(t,12.2,12.65);alt=-1.75*(1-u);dx=-.7-.8*u;lean=1.42*(1-u);p.hr=10*sin(t*30)*u;p.o={mouth:'puffed',eyeR:80,brow:'puffed'}}
  else if(t<16.1){run();dx=mix(-1.5,-.1,S(t,14.4,15.9));yaw=.95*(1-S(t,15.5,16.1));p.o.look=t>14.3?[4,-15]:[4,2];p.dy*=1-S(t,15.6,16.1);lean*=1-S(t,15.6,16.1);if(t>14.4)p.hd=-22}
  else if(t<16.8){dx=-.1;yaw=0;p.hold=S(t,16.1,16.5);p.cy=mix(690,770,S(t,16.5,16.8));p.hd=-26;p.o={mouth:'excited',look:[0,-15],eyeR:80,brow:'sad'}}
  else{dx=-.1;yaw=0;p.hold=1;p.cy=770;p.sq=.13*bump(t,16.8,17.1);if(t<18.2){p.o={eyes:t>17.05?'happy':'open',mouth:t>17.05?'happy':'puffed',look:[0,14]};p.hd=34;p.hr=7*sin((t-17)*4)*S(t,17,17.4)}else{p.o={look:[0,t>18.8?0:15],eyeR:86,mouth:t>18.5?'excited':'puffed',brow:'sad'};p.hd=t>18.8?0:20}}
  p.dx=dx*100;p.flip={a:yaw};p.lean=lean;place(D,live(t,p),0,alt);
  // egg
  let ex=EX,ey=0,a=0,held=0;const RA=q/1.12;
  if(t<.6)held=1;else if(t<1.35){const u=sg(t,.6,1.35);seat(D,G,s);const h=G.G.position.clone();G.G.position.set(mix(h.x,EX,u),mix(h.y,1.3*s,u)+4.2*u*(1-u),mix(h.z,EZ,u));G.G.scale.setScalar(s);G.G.rotation.set(0,0,-2*PI*u);held=2}
  else if(t<1.9){a=.22*sin((t-1.35)*17)*(1-.4*sg(t,1.35,1.9))}
  else if(t<14){a=-RA/s*.95;ey=2.3*bump(t,4.75,5.5)+.28*Math.abs(sin(t*6.3))*S(t,2.2,2.6);ex=EX+.35*sin(t*2)*S(t,2.5,3)+4.6*S(t,10.75,11.6)*(1-S(t,12.3,13.5));ey+=1.3*bump(t,10.75,11.3);ex=mix(ex,EX,S(t,13.4,13.9));ey+=1.15*bump(t,13.7,14.3)}
  else if(t<16.8){const u=sg(t,14,16.8),h=D.root.localToWorld(V(0,.98+1.3*s,3.35));ex=mix(EX,h.x,S(t,14.2,16.4));G.G.position.set(ex,mix(2.6,h.y,u)+4*8*u*(1-u),mix(EZ,h.z,S(t,15.4,16.8)));G.G.scale.setScalar(s);const a0=-scr(14)/1.12/s*.95,a1=(Math.floor(a0/(2*PI))-2)*2*PI;G.G.rotation.set(0,0,mix(a0,a1,u));held=2}
  else held=1;
  if(held===1)seat(D,G,s,btw(t,18.2,18.9)?.14*sin(t*60)*(1-sg(t,18.2,18.9)):t<.6?.12*sin(t*50):0);if(!held){G.G.position.set(ex,ey+1.3*s*(1-.2*Math.abs(sin(a))),EZ);G.G.scale.setScalar(s);G.G.rotation.set(0,0,a)}
  G.crack(t<18.2?2:3,S(t,18.2,18.8)*(.75+.25*sin(t*14)));
  P.begin();const E0=G.G.position;P.burst(t,1.35,EX,.4,EZ+.6,12,1.4,.5);P.burst(t,6.5,-1.75,.4,2,20,2.8,.6);P.burst(t,8.3,-1.6,1.5,1.5,24,3,.7);P.burst(t,11.1,1.6,.6,2.6,40,4,.8);P.burst(t,14,EX,2.2,EZ+.8,36,3.2,.8);P.burst(t,16.8,-.1,3,3.4,46,4.4,1);P.burst(t,18.2,-.1,2.6,3.8,30,2.8,.8);
  if(btw(t,2,14))for(let i=0;i<12;i++){const u=(t*2.2+rnd(i))%1;P.put(E0.x-.6-3.2*u,.15+.7*u*rnd(i+4),EZ+(rnd(i+8)-.3),.1*(1-u),1,t*3)}
  if(btw(t,11.2,12.6))for(let i=0;i<6;i++){const g=i*1.047+t*5;P.put(D.pivot.position.x+2.2+1.5*cos(g),2.9+.4*sin(g),1.4+1.2*sin(g),.24,1,t)}P.end();
  H.begin();H.burst(t,17.05,0,5.6,1.5,12,3,1.6);H.end();txt(back(sg(t,19,19.3)));
  const sh=(btw(t,11.1,11.5)?.22:btw(t,6.5,6.7)||btw(t,18.2,18.5)?.1:0),up=S(t,14,14.7)*(1-S(t,16.1,16.8)),ro=.13*S(t,2,3)*(1-S(t,14.2,15.4)),zm=S(t,17.8,18.9);c.look(V(.25*S(t,2,3)*(1-S(t,15,16)),mix(3.9,6.2,up)+.8*S(t,8.3,9)*(1-S(t,10.6,11.2))-.5*zm,.8),mix(29.5,37,up)-3.5*zm*(1-.6*S(t,18.9,19.1)),mix(.1*sin(t*.6),0,0),.13,sin(t*90)*sh,sin(t*77)*sh,ro)}};
// ================= PART 3
E[9]=()=>{const c=setup(W,Hh,{sky:[[0,'#5a62c9'],[.35,'#c77fc6'],[.6,'#ff9f7a'],[.78,'#ffe0a0']],fog:'#ffc09a',fogN:36,fogF:90,sun:'#ffd3a0',sunI:2.5,sunP:[-8,9,10],hemi:['#ffd0e8','#7a9a5a',.55],rim:'#ff8fc0',rimI:2.2,env:.36}),{sc,add,P,cam,r}=c,D=mk(sc),B=mk(sc,{s:'#a874f5',l:'#d9baff',o:'#ffbe2e',o2:'#e8940f',d:'#8650d6'}),G=egg(sc),H=hearts(sc,34);meadow(sc,add);add(sc,SP(3.4,48,32),new T.MeshBasicMaterial({color:'#fff0b8',fog:false,toneMapped:false}),6.5,9,-60,false);
 const txt=label(cam,sc,[['Hello,',150,'#ffffff'],['baby sister!',150,'#ffe04a']]);B.wings.forEach(w=>w.scale.multiplyScalar(.7));
 const NX=1.75,NZ=2.3,s=1.32,nest=new T.Group();nest.position.set(NX,0,NZ);sc.add(nest);{const im=new T.InstancedMesh(CY(.05,.065,1.5,7),mat('#fff',.85),260),o=new T.Object3D(),cc=new T.Color();for(let i=0;i<260;i++){const a=rnd(i)*2*PI,h=rnd(i+7);o.position.set(sin(a)*(1.32+.3*rnd(i+3)+.12*h),.1+.62*h,cos(a)*(1.32+.3*rnd(i+3)+.12*h));o.rotation.set(0,a,0);o.rotateZ(PI/2+(rnd(i+5)-.5)*.6);o.rotateX((rnd(i+6)-.5)*.6);o.updateMatrix();im.setMatrixAt(i,o.matrix);im.setColorAt(i,cc.set(['#b98548','#8f5f33','#d6a763','#a87440'][i%4]))}im.castShadow=im.receiveShadow=true;nest.add(im);add(nest,CY(1.4,1.2,.3),mat('#c99a5c',.95),0,.12,0)}
 const beam=new T.PointLight('#ffd76a',0,14,1.7);beam.position.set(NX,2.2,NZ+2.2);sc.add(beam);const BT=8.4,k=.43,HAT=10.2;sc.attach(G.top);
 return t=>{let p={dx:-150,ds:.88,o:{}};const sn=[1,2.2,3.4],ck=t<1?1:t<2.2?2:3;
  if(t<4.6){const j=sn.reduce((a,x)=>a+bump(t,x,x+.4),0);p.o={look:[13,9],eyeR:78+6*j,mouth:j>.2?'excited':'puffed',brow:'sad',blink:blinks(t,1.8,3)};p.hr=6;p.dy=-55*j}
  else if(t<6.5){const u=S(t,4.7,5.6);p.hr=6+15*u;p.hd=60*u;p.dx=-150+20*u;p.o={look:[13,8],eyeR:80,mouth:'puffed',brow:'happy',blink:blinks(t,5.4,5.9)}}
  else if(t<BT){p.dx=-150-15*S(t,6.5,6.8);p.o={look:[13+2*sin(t*18),8],eyeR:86,mouth:'excited',brow:'sad'};p.shx=5*sin(t*60)*S(t,7.2,8.3);p.hd=-14}
  else if(t<HAT){const u=1-S(t,9,9.4);p.lean=-.16*u;p.o={look:[12,t>9.5?-14*S(t,9.6,9.8)+8:8],eyeR:86,mouth:'excited',brow:t<9?'sad':'happy',eyes:t<8.9?'happy':'open'};p.mood='excited'}
  else if(t<11.9){p.sq=.12*bump(t,HAT,HAT+.3);p.hd=45*bump(t,HAT,HAT+.35);p.o={look:t<10.8?[0,-15]:[13,9],mouth:t<10.8?'puffed':'happy',eyeR:80,blink:blinks(t,HAT+.35,HAT+.62)};p.hr=t>10.8?8:0}
  else if(t<13){p.o={look:[13,9],eyeR:82,mouth:'puffed',brow:'sad'};p.hr=9;p.lean=-.1*S(t,12.4,12.9)}
  else if(t<14.6){p.mood='excited';p.o={mouth:'excited',eyes:'happy'};p.dy=-75*Math.abs(sin((t-13.3)*PI*1.6))*S(t,13.3,13.4);p.lean=-.2*bump(t,13,13.4)}
  else if(t<16){p.o={look:[13,mix(8,14,S(t,15,15.6))],mouth:'excited',eyeR:78,brow:'happy'};p.hr=8;p.dx=-150+45*S(t,14.6,15.8)}
  else if(t<17.3){p.dx=-105;p.o={eyes:'happy',mouth:'happy'};p.hr=15*S(t,16,16.4);p.hd=70*S(t,16,16.4);p.rot=4*sin((t-16)*4)}
  else{p.dx=-105;p.mood='excited';p.o={mouth:'excited',eyes:'happy'};const f=1-S(t,19,19.2);p.dy=-70*Math.abs(sin((t-17.3)*PI*2))*f;p.rot=6*sin((t-17.3)*PI*2)*f}
  place(D,live(t,p),-.4);
  // egg
  const hop=btw(t,6.5,BT)?S(t,6.5,6.7):0,wb=t<BT?sn.reduce((a,x)=>a+(btw(t,x,x+.6)?.13*sin((t-x)*45)*(1-sg(t,x,x+.6)):0),0)+hop*.17*sin(t*(20+6*(t-6.5))):0,by=1.3*s+.12;G.G.position.set(NX,by+hop*.75*Math.abs(sin((t-6.5)*PI*2.1)),NZ);G.G.scale.setScalar(s*(1+.05*S(t,7.9,8.38)*(1-S(t,BT,BT+.1))));G.G.rotation.set(0,0,wb);const open=t>=BT;G.crack(open?0:ck,cl(.25*(ck-1)+S(t,6.5,8)*.6)*(.8+.2*sin(t*13)));if(open)G.m.emissiveIntensity=.12*(1-S(t,BT,10));G.top.rim.visible=G.bot.rim.visible=open;
  if(!open){G.G.updateMatrixWorld(true);if(G.top.parent!==G.G)G.G.add(G.top);G.top.position.set(0,0,0);G.top.rotation.set(0,0,0);G.top.scale.setScalar(1)}
  else if(t<HAT){if(G.top.parent!==sc)sc.add(G.top);D.pivot.updateMatrixWorld(true);const u=sg(t,BT,HAT),e=D.head.localToWorld(V(0,2.05,.2));G.top.scale.setScalar(s);G.top.position.set(mix(NX,e.x,S(t,BT+.2,HAT)),mix(by,e.y,u)+4*7.5*u*(1-u),mix(NZ,e.z,S(t,BT,HAT)));G.top.rotation.set(0,0,4*PI*u)}
  else{if(G.top.parent!==D.head)D.head.add(G.top);G.top.scale.setScalar(s/.88);G.top.position.set(0,1.95+.25*bump(t,HAT,HAT+.25),.2);G.top.rotation.set(-.05,.4,.08+.05*sin(t*7))}
  // sister
  B.pivot.visible=open;if(open){const out=S(t,14.7,15.6);let b={ds:k,dx:NX*100,o:{},hd:0},alt=.35,z=NZ;const pp=back(sg(t,BT,BT+.35));b.ds=k*mix(.6,1,pp);B.tail.visible=t>14.7;
   if(t<9.1)b.o={blink:1,mouth:'happy',flap:0};
   else if(t<10.3)b.o={blink:1-S(t,9.1,9.35)+blinks(t,9.5),eyeR:84,mouth:'puffed',look:[mix(0,-12,S(t,9.9,10.1)),-4]},b.hr=-6*S(t,9.9,10.1);
   else if(t<11.9)b.o={eyes:'happy',mouth:'excited'},b.mood='excited',b.sq=.06*sin(t*22),b.hr=7*sin(t*11);
   else if(t<13){const u=S(t,11.9,12.9);b.hd=-34*u;b.o={mouth:'excited',brow:'sad',look:[0,-15],blink:.75*bump(t,11.9,13.8)};b.hr=-5*u}
   else if(t<13.45){b.hd=80*bump(t,12.9,13.45);b.sq=.12;b.o={eyes:'happy',mouth:'excited'}}
   else if(t<14.7){b.o={eyeR:86,mouth:t<13.9?'puffed':'happy',look:[-10,-3],blink:blinks(t,13.75)}}
   else if(t<15.6){const u=sg(t,14.7,15.6);b.dx=mix(NX*100,95,u);z=mix(NZ,4.1,u);alt=mix(.35,0,u)+4*2.1*u*(1-u);b.o={eyes:'happy',mouth:'excited',flap:22*sin(t*30)};b.mood='excited';b.rot=-360*S(t,14.8,15.5)}
   else if(t<17.3){b.dx=mix(95,55,S(t,15.6,16.2));z=4.1;b.sq=.1*bump(t,15.6,15.85);b.o={eyes:t>15.95?'happy':'open',mouth:'happy',look:[-12,-10]};b.hr=-14*S(t,15.9,16.3);b.rot=4*sin((t-16)*4)*S(t,16,16.2)}
   else{b.dx=mix(55,130,S(t,17.3,17.7));z=4.1;b.mood='excited';b.o={mouth:'excited',eyes:'happy',flap:12*sin(t*20)};const f=1-S(t,19,19.2);b.dy=-85*Math.abs(sin((t-17.3)*PI*2+PI/2*0))*f;b.rot=-10*sin((t-17.3)*PI*2)*f}
   place(B,live(t,b),z,alt)}
  const fl=bump(t,BT-.05,BT+.7);beam.intensity=22*S(t,1,3.4)*(t<BT?1:0)+30*hop+130*fl;r.toneMappingExposure=.92*(1+2.2*fl+.0*t);
  P.begin();sn.forEach(x=>P.burst(t,x,NX,2.4,NZ+1.6,20,2,.6));P.burst(t,BT,NX,2.6,NZ+1,130,8.5,1.6);P.burst(t,HAT,D.pivot.position.x,8.2,1,20,2.2,.6);P.burst(t,13,NX,2.6,NZ+1.4,120,6.5,1.5);if(btw(t,13.1,16))P.twk(t,0,4.5,3,8,8,40*(1-sg(t,14.5,16))|0,2);P.burst(t,15.6,.95,.4,4.6,18,2,.6);P.burst(t,19.1,0,6,2,110,8,1.3);if(btw(t,6.5,BT)||btw(t,3.4,6.5))for(let i=0;i<16;i++){const u=(t*.8+rnd(i))%1,g=rnd(i+3)*2*PI;P.put(NX+sin(g)*(1.4+u),1.2+3.6*u,NZ+cos(g),.13*bump(u,0,1),1,t)}P.end();
  H.begin();H.burst(t,9.2,NX,3.2,NZ,8,1.3,1.6);H.burst(t,16.2,-.1,6,2.5,16,3,2.2);H.burst(t,17.6,0,6,2,18,3.6,2.2);H.end();txt(back(sg(t,18.2,18.55)));
  const sh=btw(t,BT,BT+.5)?.22*(1-sg(t,BT,BT+.5)):btw(t,HAT,HAT+.2)?.08:btw(t,13,13.3)?.08:0,cu=S(t,9,9.6)*(1-S(t,9.9,10.3)),bu=S(t,6.5,8.3)*(1-S(t,BT,BT+.3)),hu=S(t,15.8,16.4)*(1-S(t,17.2,17.6));c.look(V(mix(mix(0,1.0,Math.max(cu,bu*.5)),-.2,hu),3.9-.8*cu-.3*bu-.2*hu,.8),30.5-9*cu-3*bu-4*hu,.12*sin(t*.6-.4),.13,sin(t*90)*sh,sin(t*77)*sh)}};
let W,Hh;window.init=(w,h,e)=>{W=w;Hh=h;window.draw=E[e]()};
