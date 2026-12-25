const {chromium}=require('playwright'),fs=require('fs');const E=require('./season.js');const [,,n,out,only]=process.argv;
(async()=>{fs.mkdirSync(out,{recursive:true});const b=await chromium.launch();const l=only?only.split(',').map(Number):Array.from({length:600},(_,i)=>i/30);let k=0;
await Promise.all(Array.from({length:only?1:2},async()=>{const p=await b.newPage({viewport:{width:1080,height:1920}});await p.setContent('<style>body{margin:0;overflow:hidden}</style><div id=x></div>');
while(k<l.length){const i=k++;await p.evaluate(h=>{document.getElementById('x').innerHTML=h},E[n](l[i]));await p.screenshot({path:`${out}/f${String(i).padStart(4,'0')}.jpg`,type:'jpeg',quality:94})}}));await b.close()})();
