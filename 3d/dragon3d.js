import * as T from 'three';
export const V=(x,y,z)=>new T.Vector3(x,y,z);
export const mat=(c,r=.5,o={})=>new T.MeshPhysicalMaterial({color:c,roughness:r,...o});
const skin={roughness:.48,clearcoat:.25,clearcoatRoughness:.45,sheen:.5,sheenColor:new T.Color('#d8fff0'),sheenRoughness:.5};
const M={skin:mat('#3cc79a',.48,skin),vskin:mat('#ffffff',.48,{...skin,vertexColors:true}),or:mat('#ff8420',.42,{clearcoat:.4}),or2:mat('#d95f14',.45),nail:mat('#fff0cf',.3,{clearcoat:.6}),
 dark:mat('#33211b',.35,{clearcoat:.5}),mouth:mat('#7a1f30',.5),tongue:mat('#ff7f8e',.3,{clearcoat:.7}),white:mat('#ffffff',.12,{clearcoat:1}),hi:new T.MeshBasicMaterial({color:'#fff'}),tear:mat('#8fd4ff',.05,{transparent:true,opacity:.85,clearcoat:1}),spot:mat('#3fb18c',.5)};
const add=(p,g,m,x=0,y=0,z=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o};
const HR=[2.95,2.32,2.4],nd=(x,y,z)=>V(x,y,z).normalize(),MZ=nd(0,-.40,1),CH=[nd(-.80,-.42,.62),nd(.80,-.42,.62)];
const gs=(a,w)=>Math.exp(-(a*a)/(w*w));
function P(d,pf){const b=1+.15*gs(d.angleTo(MZ),.42)+CH.reduce((s,c)=>s+(.05+.2*pf)*gs(d.angleTo(c),.42),0);return V(HR[0]*d.x*b,(HR[1]*d.y-(d.y<0?.0:0))*b,HR[2]*d.z*b)}
function at(x,y,pf,off=0){const d=V(x/HR[0],y/HR[1],0);for(let i=0;i<10;i++){d.z=Math.sqrt(Math.max(.02,1-d.x*d.x-d.y*d.y));const u=d.clone().normalize(),p=P(u,pf);d.x+=(x-p.x)/HR[0]*.8;d.y+=(y-p.y)/HR[1]*.8}
 d.z=Math.sqrt(Math.max(.02,1-d.x*d.x-d.y*d.y));const u=d.normalize(),p=P(u,pf);return p.add(V(u.x/HR[0],u.y/HR[1],u.z/HR[2]).normalize().multiplyScalar(off))}
export const heartGeo=()=>ext(k=>{k.moveTo(0,0);k.bezierCurveTo(-.75,.5,-.95,1.1,-.5,1.32);k.bezierCurveTo(-.2,1.46,0,1.2,0,1.05);k.bezierCurveTo(0,1.2,.2,1.46,.5,1.32);k.bezierCurveTo(.95,1.1,.75,.5,0,0)},.18,.14);export {M,ext};
// tapered tube
export function tube(pts,rad,seg=36,rs=16){const c=new T.CatmullRomCurve3(pts),g=new T.TubeGeometry(c,seg,1,rs,false),p=g.attributes.position;for(let i=0;i<=seg;i++){const q=c.getPointAt(i/seg),r=rad(i/seg);for(let j=0;j<=rs;j++){const k=i*(rs+1)+j;p.setXYZ(k,q.x+(p.getX(k)-q.x)*r,q.y+(p.getY(k)-q.y)*r,q.z+(p.getZ(k)-q.z)*r)}}return g}
const round=(u,r)=>r*Math.sqrt(Math.max(.0005,1-Math.pow(Math.abs(2*u-1),14)));
function ext(pts,d=.12,b=.1){const s=new T.Shape();pts(s);return new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:6,curveSegments:24})}
const colSphere=(g,f)=>{const p=g.attributes.position,c=new Float32Array(p.count*3);for(let i=0;i<p.count;i++){const k=f(p.getX(i),p.getY(i),p.getZ(i));c.set([k.r,k.g,k.b],i*3)}g.setAttribute('color',new T.BufferAttribute(c,3))};
const ss=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
const M0=M;export function makeDragon(pal){const M=pal?{...M0,skin:mat(pal.s,.48,skin),or:mat(pal.o,.42,{clearcoat:.4}),or2:mat(pal.o2,.45),spot:mat(pal.d,.5)}:M0,root=new T.Group(),body=new T.Group(),head=new T.Group();root.add(body,head);
 const cT=new T.Color(pal?pal.s:'#3cc79a'),cL=new T.Color(pal?pal.l:'#86ecc8'),cream=new T.Color('#ffefc9'),rib=new T.Color('#efc98d'),pink=new T.Color('#ff6f86');
 // body
 const bg=new T.SphereGeometry(1,120,100);{const p=bg.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i),w=1-.17*ss(-.2,1,y);p.setXYZ(i,p.getX(i)*1.92*w,2.02+y*1.95,p.getZ(i)*1.62*w)}bg.computeVertexNormals();
  colSphere(bg,(x,y,z)=>{const e=Math.hypot(x/1.22,(y-1.95)/1.72),k=z>0?1-ss(.94,1.0,e):0,s=Math.abs(((y-.1*x*x+.12)%.62+.62)%.62-.31),r=(1-ss(.012,.045,s))*k*.8;return cT.clone().lerp(cL,.35*ss(0,3.6,y)).lerp(cream,k).lerp(rib,r)})}
 add(body,bg,M.vskin);
 const wings=[],ears=[];
 for(const s of[-1,1]){const w=new T.Group();w.position.set(s*1.35,2.7,-.75);const g=ext(k=>{k.moveTo(0,-.45);k.lineTo(0,.42);k.quadraticCurveTo(1.0,1.6,2.05,1.35);k.quadraticCurveTo(1.7,.95,1.85,.5);k.quadraticCurveTo(1.4,.55,1.3,.0);k.quadraticCurveTo(.75,.1,0,-.45)},.05,.08);const mm=add(w,g,M.or);for(const e of[[1.75,1.12],[1.55,.45]])add(w,tube([V(.05,.1,.12),V(e[0]*.5,e[1]*.62+.12,.17),V(e[0],e[1],.14)],u=>.075*(1-.6*u),14,8),M.or2);w.scale.set(s,1,1);w.rotation.y=-s*.3;body.add(w);wings.push(w);
  const f=add(body,new T.SphereGeometry(1,40,32),M.skin,s*1.0,.42,1.15);f.scale.set(.8,.5,.95);for(const i of[-1,0,1]){const n=add(body,new T.SphereGeometry(.15,20,16),M.nail,s*1.0+i*.4,.34,2.02-.1*Math.abs(i));n.scale.set(1,.85,.8)}}
 const tail=new T.Group();tail.position.set(1.1,.7,-.7);add(tail,tube([V(-.4,.1,.2),V(.9,-.15,0),V(2.0,.1,.1),V(2.35,.95,.2)],u=>mixn(.62,.24,u),40,20),M.skin);
 const hg=ext(k=>{k.moveTo(0,0);k.bezierCurveTo(-.75,.5,-.95,1.1,-.5,1.32);k.bezierCurveTo(-.2,1.46,0,1.2,0,1.05);k.bezierCurveTo(0,1.2,.2,1.46,.5,1.32);k.bezierCurveTo(.95,1.1,.75,.5,0,0)},.18,.14);const heart=add(tail,hg,M.or,2.38,.95,.1);heart.rotation.z=-.12;body.add(tail);
 // head
 const hgeo=new T.SphereGeometry(1,150,110),dirs=[];{const p=hgeo.attributes.position;for(let i=0;i<p.count;i++)dirs.push(V(p.getX(i),p.getY(i),p.getZ(i)).normalize());let i=0;colSphere(hgeo,()=>{const d=dirs[i++];const k=CH.reduce((s,c)=>Math.max(s,1-ss(.1,.36,d.angleTo(c))),0);return cT.clone().lerp(cL,.55*ss(-.5,1,d.y)).lerp(pink,.85*k)})}
 const hm=add(head,hgeo,M.vskin);hm.frustumCulled=false;let lastP=-1;
 const setPuff=pf=>{if(Math.abs(pf-lastP)<.001)return;lastP=pf;const p=hgeo.attributes.position;dirs.forEach((d,i)=>{const q=P(d,pf);p.setXYZ(i,q.x,q.y,q.z)});p.needsUpdate=true;hgeo.computeVertexNormals()};
 for(const s of[-1,1]){const h=new T.Group();h.position.set(s*1.25,1.85,-.05);h.rotation.z=-s*.3;add(h,new T.LatheGeometry([[.5,-.3],[.47,.1],[.4,.45],[.28,.8],[.14,1.03],[.001,1.1]].map(a=>new T.Vector2(...a)),32),M.or);for(const y of[.28,.62])add(h,new T.TorusGeometry(y<.5?.44:.35,.035,10,32),M.or2,0,y,0).rotation.x=Math.PI/2;head.add(h);
  const e=new T.Group();e.position.set(s*2.65,-.15,-.3);add(e,ext(k=>{k.moveTo(0,-.55);k.lineTo(0,.6);k.quadraticCurveTo(.7,1.15,1.3,.8);k.quadraticCurveTo(1.02,.5,1.1,.12);k.quadraticCurveTo(.72,.12,.65,-.3);k.quadraticCurveTo(.3,-.25,0,-.55)},.08,.1),M.skin);const inn=add(e,ext(k=>{k.moveTo(.1,-.2);k.lineTo(.1,.4);k.quadraticCurveTo(.6,.8,.95,.66);k.quadraticCurveTo(.75,.4,.8,.2);k.quadraticCurveTo(.5,.2,.45,-.05);k.quadraticCurveTo(.3,-.05,.1,-.2)},.02,.04),M.or,0,0,.18);e.scale.set(s,1,1);head.add(e);ears.push(e)}
 const crest=add(head,new T.LatheGeometry([[.42,-.3],[.4,.1],[.28,.5],[.12,.78],[.001,.84]].map(a=>new T.Vector2(...a)),32),M.or,0,2.15,.25);crest.scale.z=.8;
 for(const a of[[-.45,1.62,.13],[0,1.74,.17],[.45,1.62,.13]]){const q=at(a[0],a[1],0,0),m=add(head,new T.SphereGeometry(a[2],20,16),M.spot);m.position.copy(q);m.scale.set(1,1,.35);m.lookAt(q.clone().multiplyScalar(2));m.castShadow=false}
 // eyes
 const cv=document.createElement('canvas');cv.width=4;cv.height=256;const cx=cv.getContext('2d'),gr=cx.createLinearGradient(0,0,0,256);for(const[a,b]of[[0,'#1c0f0a'],[.5,'#1c0f0a'],[.56,'#8a3c06'],[.75,'#e88a14'],[.92,'#ffc23a'],[1,'#7a3a08']])gr.addColorStop(a,b);cx.fillStyle=gr;cx.fillRect(0,0,4,256);const tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;
 const iris=mat('#fff',.1,{map:tx,clearcoat:1});const eyes=[-1,1].map(s=>{const g=new T.Group(),b=new T.Group();g.add(b);add(b,new T.SphereGeometry(1,48,36),M.white);const l=new T.Group();b.add(l);const c=add(l,new T.SphereGeometry(1.012,48,24,0,Math.PI*2,0,.93),iris);c.rotation.x=Math.PI/2;c.castShadow=false;const H=(x,y,r)=>{const q=nd(x,y,1).multiplyScalar(1.02),m=add(l,new T.SphereGeometry(r,20,16),M.hi,q.x,q.y,q.z);m.castShadow=false;m.scale.z=.3;m.lookAt(q.clone().multiplyScalar(3))};H(-.3,.42,.2);H(.33,-.32,.09);head.add(g);return{g,l,s}});
 const face=new T.Group(),armG=new T.Group();head.add(face);root.add(armG);
 const clear=g=>{for(const c of[...g.children]){g.remove(c);c.geometry.dispose()}};
 const line=(pts,r,m,pf,off=.02)=>{const q=pts.map(p=>at(p[0],p[1],pf,off));for(const e of[q[0],q[q.length-1]]){const c=add(face,new T.SphereGeometry(r,14,10),m);c.position.copy(e)}return add(face,tube(q,()=>r,28,12),m)};
 const decal=(cx,cy,f,off,m,pf)=>{const R=10,N=44,pos=[],id=[];for(let r=0;r<=R;r++)for(let j=0;j<N;j++){const[a,b]=f(j/N*2*Math.PI),k=r/R,q=at(cx+a*k,cy+b*k,pf,off);pos.push(q.x,q.y,q.z)}for(let r=0;r<R;r++)for(let j=0;j<N;j++){const a=r*N+j,b=r*N+(j+1)%N,c=a+N,d=b+N;id.push(a,c,b,b,c,d)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(id);g.computeVertexNormals();const o=add(face,g,m);o.castShadow=false;return o};
 function pose(p){const o=p.o||{},pf=o.puff??(p.mood==='puffed'?1:0),eyesN=o.eyes||(p.mood==='excited'?'happy':'open'),mo=o.mouth||p.mood,br=o.brow||p.mood,lk=o.look||[0,p.mood==='sad'?5:0],bl=Math.min(1,o.blink||0);setPuff(pf);clear(face);
  const er=(o.eyeR||70-10*pf)/100;
  for(const e of eyes){const x=e.s*1.28,q=at(x,.12,pf,0);e.g.visible=eyesN==='open'&&bl<.7;e.g.position.set(q.x,q.y,q.z-.2);e.g.rotation.set(-.03,e.s*.3,0);e.g.scale.set(er*1.1,er*1.24*(1-bl),er*.72);e.l.rotation.set(lk[1]*.022,lk[0]*.024-e.s*.2,0);
   if(eyesN==='happy')line([[x-.6,-.05],[x-.33,.42],[x,.58],[x+.33,.42],[x+.6,-.05]],.095,M.dark,pf,.03);else if(!e.g.visible)line([[x-.6,.12],[x-.3,-.05],[x,-.12],[x+.3,-.05],[x+.6,.12]],.085,M.dark,pf,.03);
   const n=at(e.s*.24,-.62,pf,0),m=add(face,new T.SphereGeometry(.075,16,12),M.spot);m.position.copy(n);m.scale.set(.8,1.2,.5);
   const B={puffed:[[.92,1.12],[.35,.9]],sad:[[.95,1.06],[.42,1.42]],happy:null,excited:null}[br];if(B){const y=er>.75?.14:0;line([[e.s*(1.3+(B[0][0]-.5)),B[0][1]+y],[e.s*(1.28),(B[0][1]+B[1][1])/2+.1+y],[e.s*(1.28-(.9-B[1][0])),B[1][1]+y]],.085,M.dark,pf,.05)}}
  const tooth=(x,y,s=1)=>{const q=at(x,y,pf,.05),m=add(face,new T.ConeGeometry(.11*s,.26*s,16),M.white);m.position.copy(q);m.rotation.x=Math.PI-.1};
  if(mo==='happy'){line([[-.62,-.93],[-.35,-1.12],[0,-1.2],[.35,-1.12],[.62,-.93]],.062,M.dark,pf);tooth(.3,-1.27)}
  else if(mo==='puffed')line([[-.2,-1.04],[-.1,-.98],[0,-1.04],[.1,-1.1],[.2,-1.04]],.06,M.dark,pf);
  else if(mo==='sad'){line([[-.5,-1.22],[-.25,-1.04],[0,-.99],[.25,-1.04],[.5,-1.22]],.062,M.dark,pf);tooth(.26,-1.14,.8)}
  else{const f=a=>[.8*Math.cos(a),Math.sin(a)>0?.16*Math.sin(a):.78*Math.sin(a)];decal(0,-.98,f,.02,M.mouth,pf);const pts=[];for(let i=0;i<=40;i++){const[a,b]=f(i/40*2*Math.PI);pts.push(at(a,-.98+b,pf,.03))}add(face,tube(pts,()=>.055,80,8),M.dark);const tg=add(face,new T.SphereGeometry(1,28,20),M.tongue);const q=at(0,-1.45,pf,-.02);tg.position.copy(q);tg.scale.set(.42,.22,.13);tooth(.36,-.98,1.1);
   if(o.lick){const a=at(0,-1.35,pf,.05),k=o.lick;add(face,tube([a,V(0,a.y-.35,a.z+.35),V(0,a.y-.85*k,a.z+.4)],u=>round(u*.5+.5,.27),24,16),M.tongue).scale.x=1.1}}
  if(o.smear)[['#ff7fb4',-.75,-1.2,.17],['#ffd34d',.85,-1.05,.14],['#a48cf0',.05,-.55,.12]].forEach(([c,x,y,r])=>{const m=add(face,new T.SphereGeometry(r*o.smear,16,12),mat(c,.25,{clearcoat:.8}));m.position.copy(at(x,y,pf,0));m.scale.z*=.5});
  if(o.tear>0){const m=add(face,new T.SphereGeometry(.2*o.tear,20,16),M.tear);m.position.copy(at(-1.5,-.72-(o.tearY||0),pf,.04));m.scale.y=1.3}
  const hd=(p.hd||0)/100,bend=ss(.9,2.6,hd);head.position.set(0,5.55-hd,.15+Math.max(0,hd)*.42+bend*.75);head.rotation.set(Math.max(0,hd)*.16+Math.min(0,hd)*.5-(bend*.22),(p.yaw||0),-(p.hr||0)*Math.PI/180);
  body.scale.set(1+(p.sq||0)*.6,1-(p.sq||0),1+(p.sq||0)*.6);tail.rotation.y=(o.tail||0)*.04;tail.rotation.z=(o.tail||0)*.012;wings.forEach((w,i)=>{const s=i?1:-1;w.rotation.y=-s*(.3+(o.flap||0)*.03);w.rotation.z=s*(.05+(o.flap||0)*.012)});ears.forEach((e,i)=>{const s=i?1:-1;e.rotation.z=s*(.05+(o.ear||0));e.rotation.y=-s*.25});
  clear(armG);for(const s of[-1,1]){let a;const h=p.hold||0;if(p.mood==='excited'&&h<.5)a=[V(s*1.2,2.75,.7),V(s*2.15,2.65,1.45),V(s*2.5,3.65,2.0)];else{const r=[V(s*1.35,2.95,.6),V(s*1.85,2.2,1.35),V(s*1.4,1.55,1.95)],y=(945-(p.cy||770))/100-.62,q=[V(s*1.4,2.95,.65),V(s*1.85,Math.max(1.5,y+.5),1.7),V(s*.42,y,2.62)];a=r.map((v,i)=>v.lerp(q[i],h))}add(armG,tube(a,u=>.35+.07*u,30,20),M.skin);const c=add(armG,new T.SphereGeometry(.45,24,18),M.skin);c.position.copy(a[2]);const c0=add(armG,new T.SphereGeometry(.35,20,16),M.skin);c0.position.copy(a[0])}
 }
 return{root,pose,head,wings,face,eyes,tail,body,mouthAt:(dy=0,o=0)=>head.localToWorld(at(0,-1.05+dy,lastP,o))}}
const mixn=(a,b,x)=>a+(b-a)*x;
