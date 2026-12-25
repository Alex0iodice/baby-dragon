const {chromium}=require('playwright');const {dragon}=require('./dragon.js');const fs=require('fs');
const svg=(m,i,s)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" width="${s}" height="${s}">${dragon(m,i)}</svg>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1080},deviceScaleFactor:2});
const css='<style>body{margin:0;background:#fff6e6;width:1080px;height:1080px;display:grid;place-items:center}</style>';
await p.setContent(css+svg('happy','a',1040));await p.screenshot({path:'baby-dragon.png'});
await p.setContent('<style>body{margin:0}</style>'+svg('happy','a',1080));await p.screenshot({path:'baby-dragon-transparent.png',omitBackground:true});
await p.setContent(css+'<div style="display:grid;grid-template-columns:1fr 1fr;gap:20px">'+['happy','excited','puffed','sad'].map((m,i)=>svg(m,'m'+i,510)).join('')+'</div>');await p.screenshot({path:'baby-dragon-moods.png'});
await b.close()})();
