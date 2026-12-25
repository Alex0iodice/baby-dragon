// Baby dragon, drawn in a 1000x1000 box. mood: happy | excited | puffed | sad
function dragon(mood='happy', id='d', o={}){
 const eyes=o.eyes||(mood==='excited'?'happy':'open'), mouthN=o.mouth||mood, browN=o.brow||mood, pf=o.puff??(mood==='puffed'?1:0), lk=o.look||[0,mood==='sad'?5:0], blink=o.blink||0, L=(a,b)=>a+(b-a)*pf;
 const O='#2f6b5b', sw=9;
 const eye=(x)=>{
  if(eyes==='happy') return `<path d="M${x-62} 402 Q${x} 300 ${x+62} 402" fill="none" stroke="#3a2a22" stroke-width="17" stroke-linecap="round"/>`;
  if(blink>.6) return `<path d="M${x-62} 385 Q${x} 425 ${x+62} 385" fill="none" stroke="#3a2a22" stroke-width="15" stroke-linecap="round"/>`;
  const r=o.eyeR||L(70,60), cx=x+(x<500?7:-7)+lk[0], cid=id+'c'+x;
  return `<g transform="translate(0 ${375*blink}) scale(1 ${1-blink})"><clipPath id="${cid}"><ellipse cx="${x}" cy="375" rx="${r}" ry="${r+10}"/></clipPath><ellipse cx="${x}" cy="375" rx="${r}" ry="${r+10}" fill="#fff"/><g clip-path="url(#${cid})">
  <ellipse cx="${cx}" cy="${382+lk[1]}" rx="${r-15}" ry="${r-6}" fill="url(#${id}iris)"/>
  <ellipse cx="${cx}" cy="${386+lk[1]}" rx="${r-34}" ry="${r-26}" fill="#2b1a12"/>
  <circle cx="${x-12+lk[0]}" cy="${352+lk[1]}" r="19" fill="#fff"/><circle cx="${x+24+lk[0]}" cy="${414+lk[1]*.6}" r="9" fill="#fff" opacity=".9"/></g><ellipse cx="${x}" cy="375" rx="${r}" ry="${r+10}" fill="none" stroke="${O}" stroke-width="6"/></g>`;};
 const brow={happy:'',excited:'',puffed:`<path d="M318 278l78 20M682 278l-78 20"/>`,sad:`<path d="M312 296q36-34 84-40M688 296q-36-34-84-40"/>`}[browN];
 const mouth={
  happy:`<path d="M440 492Q500 548 560 492" fill="none" stroke="#3a2a22" stroke-width="10" stroke-linecap="round"/><path d="M520 517l15 27 14-37z" fill="#fff" stroke="#3a2a22" stroke-width="5" stroke-linejoin="round"/>`,
  excited:`<path d="M420 478Q500 500 580 478Q574 588 500 590Q426 588 420 478Z" fill="#7d2b36" stroke="#3a2a22" stroke-width="9" stroke-linejoin="round"/><path d="M450 562Q500 520 550 562Q528 586 500 586Q470 586 450 562Z" fill="#ff8f97"/><path d="M530 492l15 30 16-34z" fill="#fff"/>`,
  puffed:`<path d="M480 514q10-12 20 0t20 0" fill="none" stroke="#3a2a22" stroke-width="10" stroke-linecap="round"/>`,
  sad:`<path d="M450 532Q500 490 550 532" fill="none" stroke="#3a2a22" stroke-width="10" stroke-linecap="round"/><path d="M518 512l13 25 13-17z" fill="#fff" stroke="#3a2a22" stroke-width="5" stroke-linejoin="round"/>`}[mouthN];
 const ck=L(44,74);
 const wing=`<path d="M335 660Q215 545 140 585Q172 615 160 655Q205 650 212 698Q258 684 340 735Z" fill="url(#${id}w)" stroke="#b9581c" stroke-width="${sw}" stroke-linejoin="round"/><path d="M325 690Q240 625 170 605M320 705Q260 665 190 660" fill="none" stroke="#d9752e" stroke-width="6" stroke-linecap="round"/>`;
 const horn=`<path d="M345 200Q300 120 335 78Q398 92 418 172Z" fill="url(#${id}w)" stroke="#b9581c" stroke-width="${sw}" stroke-linejoin="round"/><path d="M328 146q34-4 66-22" fill="none" stroke="#d9752e" stroke-width="6" stroke-linecap="round"/>`;
 const arm=o.noArm?'':mood==='excited'
  ?`<path d="M362 690Q290 660 268 600Q262 566 296 562Q326 566 334 606Q360 640 396 650Z" fill="url(#${id}b)" stroke="${O}" stroke-width="${sw}" stroke-linejoin="round"/>`
  :`<path d="M372 660Q312 700 322 760Q334 790 366 776Q392 750 408 700" fill="url(#${id}b)" stroke="${O}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round"/>`;
 const foot=`<ellipse cx="408" cy="902" rx="78" ry="46" fill="url(#${id}b)" stroke="${O}" stroke-width="${sw}"/><g fill="#fff3d6" stroke="${O}" stroke-width="5"><ellipse cx="362" cy="918" rx="15" ry="13"/><ellipse cx="400" cy="927" rx="16" ry="13"/><ellipse cx="438" cy="922" rx="15" ry="13"/></g>`;
 const ear=`<path d="M215 400Q120 330 92 380Q118 400 108 432Q140 436 146 470Q190 462 228 476Z" fill="#7fd6b8" stroke="${O}" stroke-width="${sw}" stroke-linejoin="round"/><path d="M210 425Q160 390 130 392" fill="none" stroke="#58b596" stroke-width="7" stroke-linecap="round"/>`;
 const m=s=>s+`<g transform="matrix(-1 0 0 1 1000 0)">${s}</g>`;
 return `<defs>
 <radialGradient id="${id}b" cx=".4" cy=".25" r=".85"><stop offset="0" stop-color="#c4f5df"/><stop offset=".55" stop-color="#93e3c6"/><stop offset="1" stop-color="#62c3a3"/></radialGradient>
 <linearGradient id="${id}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc07a"/><stop offset="1" stop-color="#f58b3c"/></linearGradient>
 <radialGradient id="${id}t" cx=".5" cy=".3" r=".8"><stop offset="0" stop-color="#fffaea"/><stop offset="1" stop-color="#ffe5b4"/></radialGradient>
 <linearGradient id="${id}iris" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b85c0c"/><stop offset="1" stop-color="#ffc53d"/></linearGradient></defs>
 <ellipse cx="510" cy="945" rx="285" ry="28" fill="#7a5a3a" opacity=".16"/>
 <g transform="translate(0 ${o.flap||0})">${m(wing)}</g>
 <g transform="rotate(${o.tail||0} 640 880)"><path d="M620 880Q800 915 846 826" fill="none" stroke="${O}" stroke-width="72" stroke-linecap="round"/><path d="M620 880Q800 915 846 826" fill="none" stroke="#7fd6b8" stroke-width="54" stroke-linecap="round"/>
 <path transform="translate(26 42)" d="M826 798C760 752 742 700 778 678C804 664 824 684 830 704C842 686 868 674 888 694C914 726 880 770 826 798Z" fill="url(#${id}w)" stroke="#b9581c" stroke-width="${sw}" stroke-linejoin="round"/></g>
 <path d="M500 560C660 560 706 700 690 800C676 900 600 922 500 922C400 922 324 900 310 800C294 700 340 560 500 560Z" fill="url(#${id}b)" stroke="${O}" stroke-width="${sw}"/>
 <path d="M500 610C602 610 626 710 616 790C606 872 566 900 500 900C434 900 394 872 384 790C374 710 398 610 500 610Z" fill="url(#${id}t)"/>
 <g fill="none" stroke="#f1c98a" stroke-width="7" stroke-linecap="round"><path d="M412 724Q500 750 588 724M406 786Q500 812 594 786M424 846Q500 868 576 846"/></g>
 ${m(foot)}${m(arm)}
 <!--head-->${m(ear)}${m(horn)}
 <path d="M500 142C690 142 ${L(800,826)} 270 ${L(794,822)} 400C${L(786,828)} ${L(540,556)} 660 612 500 612C340 612 ${L(214,172)} ${L(540,556)} ${L(206,178)} 400C${L(200,174)} 270 310 142 500 142Z" fill="url(#${id}b)" stroke="${O}" stroke-width="${sw}"/>
 <path d="M462 152Q474 104 500 88Q526 104 538 152Q500 172 462 152Z" fill="url(#${id}w)" stroke="#b9581c" stroke-width="7" stroke-linejoin="round"/>
 <g fill="#62c3a3" opacity=".75"><circle cx="452" cy="222" r="13"/><circle cx="500" cy="206" r="16"/><circle cx="548" cy="222" r="13"/></g>
 <g fill="#ffb0ae" opacity=".92"><ellipse cx="${L(290,272)}" cy="488" rx="${ck}" ry="${ck*.72}"/><ellipse cx="${L(710,728)}" cy="488" rx="${ck}" ry="${ck*.72}"/></g>
 ${eye(368)}${eye(632)}
 <g fill="none" stroke="${O}" stroke-width="13" stroke-linecap="round">${brow}</g>
 <g fill="#3f8f78"><ellipse cx="478" cy="458" rx="7" ry="10"/><ellipse cx="522" cy="458" rx="7" ry="10"/></g>
 ${mouth}
 ${mood==='sad'&&!o.noTear?`<path d="M300 462Q272 508 300 520Q328 508 300 462Z" fill="#8fd4ff" stroke="#4c9fd4" stroke-width="5"/>`:''}`;
}
if(typeof module!=='undefined') module.exports={dragon};
