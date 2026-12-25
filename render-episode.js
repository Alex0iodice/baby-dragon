const {chromium}=require('playwright');const {frame,T}=require('./episode1.js');const fs=require('fs');
const out=process.argv[2],only=process.argv[3]&&process.argv[3].split(',').map(Number);
(async()=>{fs.mkdirSync(out,{recursive:true});const b=await chromium.launch();
const list=only?only.map(t=>[t,`s${String(t).padStart(5,'0')}.jpg`]):Array.from({length:T*30},(_,i)=>[i/30,`f${String(i).padStart(4,'0')}.jpg`]);
let k=0;await Promise.all(Array.from({length:only?1:4},async()=>{const p=await b.newPage({viewport:{width:1080,height:1920}});await p.setContent('<style>body{margin:0;overflow:hidden}</style><div id=x></div>');
while(k<list.length){const[t,n]=list[k++];await p.evaluate(h=>{document.getElementById('x').innerHTML=h},frame(t));await p.screenshot({path:out+'/'+n,type:'jpeg',quality:94});}}));await b.close()})();
