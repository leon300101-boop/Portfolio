
(function(){
const CREAM='#fff',PERI='#bdbdbd',APR='#9a6bff';
const txt=(x,y,s,o={})=>`<text x="${x}" y="${y}" fill="${o.fill||CREAM}" font-size="${o.size||13}" font-weight="${o.w||500}" text-anchor="${o.a||'middle'}"${o.cls==='halo'?' paint-order="stroke" stroke="#000" stroke-width="8" stroke-linejoin="round"':o.cls==='m'?' font-family="DM Mono,monospace"':''}>${s}</text>`;

const step=(attr,dur,pairs)=>`<animate attributeName="${attr}" dur="${dur}s" repeatCount="indefinite" values="${pairs.map(p=>p[1]).join(';')}" keyTimes="${pairs.map(p=>p[0]).join(';')}"/>`;
const dot=(path,dur,begin,color=APR,r=6)=>`<circle r="${r}" fill="${color}" opacity="0"><animateMotion dur="${dur}s" begin="${begin}s" repeatCount="indefinite" path="${path}"/><set attributeName="opacity" to="1" begin="${begin}s"/></circle>`;
const node=(x,y,w,h,label,stroke=PERI,extra='')=>`<g>${extra}<rect x="${x-w/2}" y="${y-h/2}" width="${w}" height="${h}" rx="14" fill="#1c1c1c" stroke="${stroke}" stroke-width="3"/>${label?txt(x,y+h/2+20,label):''}</g>`;
const rows=(x,y)=>[-12,0,12].map(d=>`<rect x="${x-22}" y="${y+d-2}" width="30" height="4" rx="2" fill="#777"/><circle cx="${x+18}" cy="${y+d}" r="3" fill="${APR}"/>`).join('');

const scenes={
 scale(){
  const s=[[88,246],[200,246],[312,246]];
  let o='';
  o+=`<path d="M200 140L88 246L200 352M200 140V352M200 140L312 246L200 352" fill="none" stroke="#444" stroke-width="2" stroke-dasharray="3 7"/>`;
  o+=node(200,136,74,52,'')+`<path d="M200 120v12m0 0l-16 18m16-18l16 18m-16-18v18" stroke="${CREAM}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  s.forEach(([x,y],i)=>{
   const g=node(x,y,66,62,'')+rows(x,y);
   o+=i===1?`<g>${g}<rect x="${x-33}" y="${y-31}" width="66" height="62" rx="14" fill="none" stroke="${APR}" stroke-width="4">${step('opacity',7,[[0,0],[.12,1],[.4,1],[.5,0],[1,0]])}</rect></g>`
      :`<g opacity="0">${g}${step('opacity',7,[[0,0],[.36,0],[.46,1],[.96,1],[1,0]])}</g>`;
  });
  o+=`<path d="M170 338v28c0 8 13 14 30 14s30-6 30-14v-28" fill="#1c1c1c" stroke="${PERI}" stroke-width="3"/><ellipse cx="200" cy="338" rx="30" ry="12" fill="#2a2a2a" stroke="${PERI}" stroke-width="3"/>`;
  for(let i=0;i<5;i++)o+=dot('M200 140L200 246L200 340',2,i*.4);
  for(let i=0;i<3;i++)o+=`<g opacity="0">${step('opacity',7,[[0,0],[.42,0],[.5,1],[.96,1],[1,0]])}${dot('M200 140L88 246L200 340',2.1,i*.7,CREAM,5)}${dot('M200 140L312 246L200 340',2.1,i*.7+.35,CREAM,5)}</g>`;
  o+=`<g>${txt(322,140,'load ↑',{fill:APR,size:17,w:700})}${step('opacity',7,[[0,1],[.45,1],[.5,0],[1,0]])}</g><g opacity="0">${txt(322,140,'scaled out',{fill:PERI,size:17,w:700})}${step('opacity',7,[[0,0],[.45,0],[.5,1],[.96,1],[1,0]])}</g>`;
  return o;
 },
 loop(){
  const orbit='M85 236C85 180 138 150 200 150S315 180 315 236S262 322 200 322S85 292 85 236Z';
  let o=`<path d="${orbit}" fill="none" stroke="#444" stroke-width="10"/><path d="${orbit}" fill="none" stroke="${PERI}" stroke-width="2" stroke-dasharray="4 10"><animate attributeName="stroke-dashoffset" from="28" to="0" dur="1s" repeatCount="indefinite"/></path>`;
  const c=(x,y,l,ic)=>`<circle cx="${x}" cy="${y}" r="36" fill="#1c1c1c" stroke="${PERI}" stroke-width="3"/>${ic}${txt(x,y+62,l,{cls:'halo',size:15,w:700})}`;
  o+=c(85,236,'Writer',`<path d="M71 250l4-14 20-20 10 10-20 20z" fill="none" stroke="${CREAM}" stroke-width="3" stroke-linejoin="round"/>`);
  o+=c(315,236,'Checker',`<circle cx="311" cy="232" r="12" fill="none" stroke="${CREAM}" stroke-width="3"/><path d="M320 241l10 10" stroke="${CREAM}" stroke-width="3" stroke-linecap="round"/>`);
  o+=dot(orbit,2.4,0,APR,9);
  ['1','2','3'].forEach((n,i)=>{const a=i/3,b=(i+1)/3;
   o+=`<g opacity="0">${txt(200,246,n+' / 3',{size:36,w:700})}${step('opacity',7.2,i===0?[[0,1],[b-.01,1],[b,0],[1,0]]:i===2?[[0,0],[a-.01,0],[a,1],[1,1]]:[[0,0],[a-.01,0],[a,1],[b-.01,1],[b,0],[1,0]])}</g>`});
  o+=txt(200,268,'ROUND',{fill:'#aaa',size:11,cls:'m'});
  o+=`<g transform="translate(300 98)"><rect width="46" height="56" rx="9" fill="#1c1c1c" stroke="${CREAM}" stroke-width="3"/><path d="M11 18h24M11 28h24M11 38h14" stroke="${CREAM}" stroke-width="3" stroke-linecap="round"/></g>`;
  o+=`<g transform="translate(54 322)"><rect width="46" height="56" rx="9" fill="#1c1c1c" stroke="${APR}" stroke-width="3">${step('fill',7.2,[[0,'#1c1c1c'],[.82,'#1c1c1c'],[.88,APR],[1,APR]])}</rect><path d="M11 30l9 9 16-19" fill="none" stroke="${CREAM}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" opacity="0">${step('opacity',7.2,[[0,0],[.84,0],[.9,1],[1,1]])}</path></g>`;
  return o;
 },
 cache(){
  const P=[92,160],C=[304,218],S=[120,322];
  let o=`<path d="M92 160C190 118 270 140 304 218C276 296 204 336 120 322" fill="none" stroke="#444" stroke-width="3" stroke-dasharray="3 8"/>`;
  o+=`<rect x="62" y="110" width="60" height="102" rx="14" fill="#1c1c1c" stroke="${PERI}" stroke-width="3"/><rect x="80" y="117" width="24" height="7" rx="3.5" fill="#000"/>${txt(92,234,'Phone')}`;
  o+=node(C[0],C[1],92,74,'')+`<rect x="274" y="197" width="60" height="42" rx="7" fill="none" stroke="#777" stroke-width="2" stroke-dasharray="5 5"/><rect x="282" y="205" width="44" height="26" rx="5" fill="${APR}" opacity="0">${step('opacity',6,[[0,0],[.5,0],[.56,1],[.97,1],[1,0]])}</rect>${txt(304,276,'Cache')}`;
  o+=node(S[0],S[1],96,78,'')+rows(S[0],S[1])+txt(120,381,'Server');
  const t=(path,keys)=>`<circle r="10" fill="${APR}"><animateMotion dur="6s" repeatCount="indefinite" path="${path}" keyPoints="${keys[0]}" keyTimes="${keys[1]}" calcMode="linear"/></circle>`;

  o+=t('M92 160C190 118 270 140 304 218C276 296 204 336 120 322',['0;0.5;1;0.5;0;0.5;0;0.5;0','0;0.16;0.32;0.48;0.62;0.72;0.8;0.9;1']);
  o+=`<g>${txt(250,330,'far',{fill:'#aaa',size:20,w:700})}${step('opacity',6,[[0,1],[.6,1],[.65,0],[1,0]])}</g><g opacity="0">${txt(214,128,'near',{fill:APR,size:22,w:700})}${step('opacity',6,[[0,0],[.62,0],[.68,1],[.97,1],[1,0]])}</g>`;
  return o;
 }
};

const L=(x,y,s,o={})=>txt(x,y,s,Object.assign({a:'start'},o));
const box=(x,y,w,h,fill='#1c1c1c',st='#444',r=14)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${st}" stroke-width="1.5"/>`;
const btn=(y,label)=>box(16,y,328,58,APR,APR,16)+txt(180,y+36,label,{fill:'#000',size:19,w:700});
const stats=(a)=>a.map((s,i)=>box(16+i*112,512,104,66)+txt(68+i*112,536,s[0],{fill:'#aaa',size:12})+txt(68+i*112,564,s[1],{size:21,w:700})).join('');
const shell=(title,sub,body,bg='#000')=>`<rect width="360" height="760" rx="30" fill="${bg}"/>`
 +L(24,30,'9:41',{size:14,w:700})+`<circle cx="180" cy="24" r="8" fill="#000"/><path d="M290 30l-8-10q8-6 16 0zM306 30h13V17z" fill="${CREAM}"/><rect x="326" y="18" width="9" height="13" rx="2" fill="${CREAM}"/>`
 +L(20,78,title,{size:27,w:700})+(sub?L(20,102,sub,{fill:'#aaa',size:14}):'')+body
 +`<path d="M80 726l-11 8 11 8z" fill="none" stroke="#888" stroke-width="2"/><circle cx="180" cy="734" r="8" fill="none" stroke="#888" stroke-width="2"/><rect x="271" y="727" width="14" height="14" rx="2" fill="none" stroke="#888" stroke-width="2"/>`
 +`<rect x="1.5" y="1.5" width="357" height="757" rx="29" fill="none" stroke="#3a3a46" stroke-width="3"/>`;
const stage=k=>box(16,118,328,376,'#141414','#333',18)+`<g transform="translate(-20 42) translate(200 240) scale(.94) translate(-200 -240)">${scenes[k]()}</g>`;
const sh=(k,x,y,t,sc)=>LN.shape(k,x,y,t,sc);
const stg=inner=>`<g transform="translate(0 118)">${inner}</g>`;
const wr=(x1,y1,x2,y2)=>`<path d="M${x1} ${y1}C${x1} ${(y1+y2)/2} ${x2} ${(y1+y2)/2} ${x2} ${y2}" fill="none" stroke="#3a3a3a" stroke-width="3" stroke-linecap="round"/>`;
const lab=(x,y,s,o={})=>txt(x,y,s,Object.assign({size:13.5,w:700},o));
const wbtn=(y,label)=>`<rect x="16" y="${y+5}" width="328" height="58" rx="16" fill="#8d8d8d"/><rect x="16" y="${y}" width="328" height="58" rx="16" fill="#fff"/>`+txt(180,y+36,label,{fill:'#000',size:19,w:700});
const S={
 scale:()=>shell('Control room','Traffic tripled',stg([-70,0,70].map(x=>wr(180,100,180+x,185)+wr(180+x,222,180,306)).join('')
   +sh('person',180,38,'grey',.7)+lab(214,32,'users',{a:'start'})+sh('balancer',180,96,'white',.9)
   +[-70,0,70].map((x,i)=>sh('server',180+x,215,i===0?'orange':'white',.72)).join('')
   +sh('database',180,340,'white',.82)+lab(180,372,'source'))+stats([['Waiting','115'],['Response','230'],['Errors','50%']])+wbtn(596,'Add a server')),
 loop:()=>shell('Loop lab','Writer and checker, until it passes',stg(`<rect x="30" y="8" width="300" height="142" rx="18" fill="#fff"/>`+txt(180,66,'New! You can share',{fill:'#000',size:21,w:700})+txt(180,98,'boards. Enjoy!',{fill:'#000',size:21,w:700})
   +`<rect x="30" y="162" width="146" height="34" rx="17" fill="#1c1c1c"/><rect x="184" y="162" width="146" height="34" rx="17" fill="#1c1c1c"/>`+txt(103,184,'needs a date',{size:13,w:700})+txt(257,184,'needs two languages',{size:13,w:700})
   +`<path d="M92 270C130 216 230 216 268 270M268 320C230 372 130 372 92 320" stroke="#666" stroke-width="2" fill="none"/>`+sh('writer',92,318,'grey')+lab(92,366,'writer model')+sh('person',268,330,'white',1.1)+lab(268,366,'checker: you'))
   +stats([['Written','1'],['Sent back','0'],['Passed','0']])+wbtn(596,'Pass')),
 cache:()=>shell('Cache','Ask twice, then change the value',stg(wr(180,104,180,176)+wr(180,234,180,320)+sh('server',180,96,'white',1.15)+lab(252,80,'server',{a:'start'})+sh('cache',180,220,'orange')+lab(248,212,'cache',{a:'start'})+sh('person',180,352,'white')+lab(214,338,'you',{a:'start'}))
   +stats([['This answer','80 ms'],['Average','360 ms'],['Old answers','1']])+wbtn(596,'Ask')),
 funnel:()=>shell('Funnel','Where would 10 more points help?',[['visitors','1,000',9],['sign up 50%','500',5],['try 40%','200',3],['buy 10%','20',1]].map((r,i)=>{const y=150+i*86;let g='';for(let k=0;k<r[2];k++)g+=sh('count',58+(k%5)*22+(k>4?11:0),y+(k>4?10:0),i===3?'orange':'white',1.1);return g+lab(210,y-6,r[0],{a:'start',fill:'#aaa',size:13,w:500})+txt(210,y+26,r[1],{a:'start',size:26,w:700,fill:i===3?'#9a6bff':'#fff'})}).join('')
   +stats([['Buyers','20'],['Goal','40'],['Tried','0']])+wbtn(596,'Improve a step')),
 path:()=>shell('Learning path','Product management',['Beginner','1–2 years','Experienced'].map((t,i)=>`<rect x="${16+i*112}" y="118" width="104" height="40" rx="20" fill="${i?'none':'#fff'}" stroke="${i?'#555':'#fff'}"/>`+txt(68+i*112,143,t,{size:13,w:700,fill:i?'#fff':'#000'})).join('')
   +`<path d="M40 196V590" stroke="#333" stroke-width="3"/><rect x="70" y="174" width="274" height="232" rx="18" fill="#fff"/>`+L(88,206,'The role',{size:18,w:700,fill:'#000'})+['What is a Product Manager?','Product vs feature teams','The four big risks','Stakeholder interviews'].map((t,i)=>L(88,244+i*34,t,{fill:i?'#444':'#000',size:14,w:i?500:700})).join('')
   +['Understand users','Problem and strategy','Decide and define'].map((t,i)=>`<rect x="70" y="${420+i*58}" width="274" height="48" rx="14" fill="#1c1c1c"/>`+L(88,450+i*58,t,{size:16,w:700})).join('')
   +[190,444,502,560].map((y,i)=>`<circle cx="40" cy="${y}" r="17" fill="${i?'#000':'#9a6bff'}" stroke="${i?'#555':'#9a6bff'}" stroke-width="2.5"/>`+txt(40,y+5,i+1,{size:14,w:700,fill:i?'#fff':'#000'})).join('')+wbtn(612,'Next step')),
 brief:()=>shell('Daily brief','Real sources, verbatim quotes',[['Lenny’s Newsletter · Product cycle','Be brief. Be brilliant.','Be gone.'],['Product Talk · Product cycle','Managing Discovery Cycles','& Showing Your Work'],['UX Collective · Product cycle','The human-centered approach','designers bring to AI evals']]
   .map((c,i)=>{const y=124+i*170;return `<rect x="16" y="${y}" width="328" height="154" rx="18" fill="${i?'#1c1c1c':'#fff'}"/>`+L(32,y+30,c[0],{fill:i?'#aaa':'#555',size:12})+L(32,y+62,c[1],{size:19,w:700,fill:i?'#fff':'#000'})+L(32,y+88,c[2],{size:19,w:700,fill:i?'#fff':'#000'})+`<circle cx="38" cy="${y+122}" r="5" fill="#9a6bff"/>`+L(52,y+127,'What does this change this week?',{fill:i?'#fff':'#000',size:13,w:600})}).join('')
   +['Today','Learn','Practice','Work','Progress'].map((t,i)=>txt(46+i*67,676,t,{fill:i?'#aaa':'#fff',size:12,w:700})).join('')+`<rect x="26" y="686" width="40" height="3" rx="1.5" fill="#9a6bff"/>`)
};
const at=(k,x,y,sc,extra='')=>`<g transform="translate(${x} ${y}) scale(${sc})" ${extra}>${S[k]()}</g>`;
const logo=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s/512})"><rect y="16" width="512" height="496" rx="120" fill="#8d8d8d"/><rect width="496" height="496" rx="120" fill="#fff" transform="translate(8 0)"/><g transform="translate(8 -8)"><rect x="103" y="71" width="306" height="370" rx="50" fill="none" stroke="#000" stroke-width="30"/><path d="M175 184h163M175 256h163M175 328h90" stroke="#000" stroke-width="31" stroke-linecap="round"/><circle cx="348" cy="328" r="31" fill="#9a6bff"/></g></g>`;
const INK='#000';
const shadow=(x,y,sc)=>`<rect x="${x+8*sc*2}" y="${y+14*sc*2}" width="${360*sc}" height="${760*sc}" rx="${30*sc}" fill="#000" opacity=".26"/>`;
const title=(c)=>logo(20,18,54)+L(86,53,'Lab Notes',{size:24,w:700,fill:c});

function wall(){
 const STEP=300,SC=.35;
 const col=(keys,x,dir)=>`<g transform="translate(${x} 0)"><g><animateTransform attributeName="transform" type="translate" dur="30s" repeatCount="indefinite" values="${dir>0?'0 0;0 -900':'0 -900;0 0'}"/>${[0,1,2,3,4,5].map(i=>shadow(0,i*STEP-230,SC)+at(keys[i%3],0,i*STEP-230,SC)).join('')}</g></g>`;
 return `<g transform="rotate(-13 200 250)">${col(['path','scale','brief'],-42,1)}${col(['loop','funnel','cache'],137,-1)}${col(['scale','brief','path'],316,1)}</g>`;
}
const orange=id=>`<linearGradient id="or${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c4a6ff"/><stop offset=".65" stop-color="#9a6bff"/><stop offset="1" stop-color="#7e58d1"/></linearGradient><linearGradient id="tp${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c4a6ff"/><stop offset=".6" stop-color="#c4a6ff" stop-opacity=".92"/><stop offset="1" stop-color="#c4a6ff" stop-opacity="0"/></linearGradient>`;
const rings=`<g fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="2.5"><circle cx="330" cy="120" r="60"/><circle cx="330" cy="120" r="110"/><circle cx="330" cy="120" r="165"/><circle cx="330" cy="120" r="225"/><circle cx="330" cy="120" r="290"/></g>`;


function wall2(o){
 const sc=o.sc,STEP=Math.round(760*sc+34),loop=STEP*3;
 const rim=y=>`<rect y="${y}" width="${360*sc}" height="${760*sc}" rx="${30*sc}" fill="none" stroke="${PERI}" stroke-opacity=".55" stroke-width="1.3"/>`;
 const col=([keys,x,dir,op])=>`<g transform="translate(${x} 0)" opacity="${op}"><g><animateTransform attributeName="transform" type="translate" dur="${o.dur}s" repeatCount="indefinite" values="${dir>0?`0 0;0 -${loop}`:`0 -${loop};0 0`}"/>${[0,1,2,3,4,5].map(i=>{const y=i*STEP-STEP+40;return shadow(0,y,sc)+at(keys[i%3],0,y,sc)+rim(y)}).join('')}</g></g>`;
 return `<g transform="rotate(${o.tilt} 200 250)">${o.cols.map(col).join('')}</g>`;
}


window.LN_BUILD=o=>{
 const id=o.id;
 const bg=`<linearGradient id="or${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${o.from}"/><stop offset="1" stop-color="${o.to}"/></linearGradient>`;
 const top=`<linearGradient id="tp${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${o.from}"/><stop offset=".55" stop-color="${o.from}" stop-opacity=".9"/><stop offset="1" stop-color="${o.from}" stop-opacity="0"/></linearGradient>`;
 const screens=o.cols?wall2(o):o.still?`<g>${[['loop',14,150],['scale',141,118],['path',268,150]].map(([k,x,y])=>shadow(x,y,.33)+at(k,x,y,.33)).join('')}</g>`
  :wall().replace(/dur="30s"/g,`dur="${o.dur}s"`);
 const fade=(o.dim?`<rect width="400" height="500" fill="${o.to}" opacity="${o.dim}"/>`:'')
  +(o.cols?`<rect y="380" width="400" height="120" fill="url(#bt${id})"/>`:'');
 const glow=o.cols?`<ellipse cx="200" cy="260" rx="210" ry="230" fill="url(#gl${id})"/>`:'';
 const extra=o.cols?`<radialGradient id="gl${id}"><stop offset="0" stop-color="${PERI}" stop-opacity=".34"/><stop offset="1" stop-color="${PERI}" stop-opacity="0"/></radialGradient><linearGradient id="bt${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${o.to}" stop-opacity="0"/><stop offset="1" stop-color="${o.to}" stop-opacity=".92"/></linearGradient>`:'';

 return `<svg class="lay" viewBox="0 0 400 500" direction="ltr" aria-hidden="true"><defs>${bg}${top}${extra}</defs><rect width="400" height="500" fill="url(#or${id})"/>${glow}<g class="lnz">${screens}</g>${fade}<rect width="400" height="124" fill="url(#tp${id})"/>${title(o.ink)}</svg>`
  .replace(/<text /g,'<text style="font-family:DM Sans,system-ui,sans-serif" ');
};
window.LN_TILE=LN_BUILD({id:'ln',from:'#1c1c1c',to:'#000',ink:CREAM,dur:70,sc:.43,tilt:-11,
 cols:[[['path','scale','brief'],-55,1,.42],[['loop','funnel','cache'],123,-1,1],[['scale','brief','path'],301,1,.42]]});


window.LN_SCREEN=k=>`<svg viewBox="0 0 360 760" direction="ltr" aria-hidden="true">${S[k]()}</svg>`.replace(/<text /g,'<text style="font-family:DM Sans,system-ui,sans-serif" ');
window.LN_MARK=`<svg viewBox="0 0 512 512" aria-hidden="true">${logo(0,0,512)}</svg>`;


const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const seen=new IntersectionObserver(es=>es.forEach(e=>{const s=e.target.querySelector('svg.lay');if(s&&!still)s[e.isIntersecting?'unpauseAnimations':'pauseAnimations']()}));
const watch=()=>document.querySelectorAll('.slot.p-boot').forEach(el=>{const s=el.querySelector('svg.lay');if(!s)return;if(still){s.setCurrentTime(1);s.pauseAnimations()}seen.unobserve(el);seen.observe(el)});
document.addEventListener('DOMContentLoaded',()=>{watch();const c=document.getElementById('work');if(c)new MutationObserver(watch).observe(c,{childList:true,subtree:true})});
})();
