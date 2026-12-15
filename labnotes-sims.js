
(function(){
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
let styled=false;
function addCss(){if(styled)return;styled=true;const s=document.createElement('style');s.textContent=`.lsp{--on:#9a6bff;display:block;width:var(--w,min(340px,calc(100vw - 40px)));margin:0 auto;container-type:inline-size;color:#fff;font:400 16px/1.4 "DM Sans",system-ui,sans-serif;text-align:left}
.lsp *{box-sizing:border-box}
.lsp button{font:inherit;color:inherit;background:none;border:0;cursor:pointer}
.lsp :focus-visible{outline:3px solid var(--on);outline-offset:3px}
.l-body{display:block;padding:2.2cqw;border-radius:12.5cqw;background:#050506;box-shadow:0 0 0 1px #5a5a5e,0 24px 48px #000a}
.l-scr{aspect-ratio:360/760;border-radius:10.6cqw;overflow:clip;display:flex;flex-direction:column;background:#000;font-size:4.1cqw;line-height:1.35}
.l-bar{display:flex;justify-content:space-between;padding:2.8cqw 7cqw 1cqw;font-weight:700;font-size:3.3cqw;position:relative}
.l-bar::after{content:"";position:absolute;left:50%;top:2.6cqw;width:3.8cqw;height:3.8cqw;margin-left:-1.9cqw;border-radius:50%;box-shadow:0 0 0 .3cqw #444}
.l-bar svg{width:11cqw;height:3cqw;fill:currentColor}
.l-head{display:block;padding:3cqw 6cqw 0}
.l-head b{display:block;font:600 1.95em/1 "Hanken Grotesk","DM Sans",sans-serif;letter-spacing:-.025em}
.l-goal{display:block;font-size:.92em;color:#bbb;margin-top:2.6cqw;min-height:2.7em}
.l-stage{display:block;flex:1 0 auto;aspect-ratio:360/390}
.l-stage svg{direction:ltr;display:block;width:100%;height:100%;touch-action:manipulation;user-select:none}
.lsp text{font-family:"DM Sans",system-ui,sans-serif}
.l-move{pointer-events:none}
.l-key{cursor:pointer;outline:none;-webkit-tap-highlight-color:transparent}
.l-key .l-top{transition:transform .12s cubic-bezier(.23,1,.32,1)}
.l-key:active .l-top{transform:translateY(4px)}
.l-key:focus-visible{filter:drop-shadow(0 0 4px var(--on))}
@media(hover:hover) and (pointer:fine){.l-key:hover:not(:active) .l-top{transform:translateY(-5px)}}
.l-say{margin:0 6cqw;background:#fff;color:#000;border-radius:4cqw;padding:3cqw 4cqw;font-weight:700;font-size:1.02em;line-height:1.25;min-height:4.4em;display:flex;align-items:center}
.l-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:2cqw;padding:2.4cqw 6cqw}
.l-stats b{display:block;font:600 2em/1 "Hanken Grotesk","DM Sans",sans-serif;font-variant-numeric:tabular-nums}
.l-stats small{display:block;font-size:.76em;color:#aaa;line-height:1.2;min-height:2.4em}
.l-tools{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:1.6cqw;padding:0 6cqw 2cqw}
.l-tools button{background:#1c1c1c;border-radius:4cqw;padding:2.6cqw 1cqw;font-weight:700;font-size:.88em;line-height:1.15;min-height:max(13cqw,44px);box-shadow:0 1.4cqw 0 #0e0e0e;margin-bottom:1.4cqw;transition:transform .1s cubic-bezier(.23,1,.32,1),box-shadow .1s cubic-bezier(.23,1,.32,1)}
.l-tools button:active:not(:disabled){transform:translateY(1.4cqw);box-shadow:0 0 0 #0e0e0e}
.l-tools button small{display:block;font-weight:500;color:#aaa;font-size:.86em}
.l-tools button.main{background:#fff;color:#000;box-shadow:0 1.4cqw 0 #8d8d8d}.l-tools button.main small{color:#555}
.l-tools button.no{background:var(--on);color:#000;box-shadow:0 1.4cqw 0 #5c4099}.l-tools button.no small{color:#000}
.l-tools button:disabled{opacity:.35;cursor:default}
.l-nav{display:flex;justify-content:space-around;align-items:center;height:10cqw}
.l-nav svg{width:4cqw;height:4cqw;fill:none;stroke:currentColor;stroke-width:1.5;opacity:.6}
@media(prefers-reduced-motion:reduce){.l-key .l-top,.l-tools button{transition:none}}`;document.head.appendChild(s)}
const C=Math.cos(Math.PI/6);
const TONE={white:['#fff','#bdbdbd','#8a8a8a'],grey:['#777','#555','#3c3c3c'],orange:['#9a6bff','#7e58d1','#5c4099'],ghost:['#0c0c0c','#0c0c0c','#0c0c0c']};
const pts=a=>a.map(p=>p.map(n=>n.toFixed(1)).join(',')).join(' ');

function box(cx,cy,size,h,tone){
 const a=size/2,t=TONE[tone],q=(x,y,z)=>[cx+(x-y)*C,cy+(x+y)/2-z];
 const top=[q(-a,-a,h),q(a,-a,h),q(a,a,h),q(-a,a,h)],left=[q(-a,a,h),q(a,a,h),q(a,a,0),q(-a,a,0)],right=[q(a,a,h),q(a,-a,h),q(a,-a,0),q(a,a,0)];
 const edge=tone==='ghost'?'stroke="#888" stroke-width="1.5" stroke-dasharray="4 4"':'';
 return [[left,t[1]],[right,t[2]],[top,t[0]]].map(([p,f])=>`<polygon points="${pts(p)}" fill="${f}" ${edge}/>`).join('');
}
const tx=(x,y,s,fill='#fff',size=13.5,anchor='middle',w=600)=>`<text x="${x}" y="${y}" fill="${fill}" font-size="${size}" font-weight="${w}" text-anchor="${anchor}">${s}</text>`;
const S=LN.shape;
const pill=(x,y,s,w=38)=>`<rect x="${x-w/2}" y="${y-11}" width="${w}" height="17" rx="8.5" fill="#9a6bff"/>${tx(x,y+2,s,'#000',13.5,'middle',700)}`;
const dot=(x,y,f='#9a6bff',r=4.5)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const wire=(a,b,x,y,on=true)=>`<path d="M${a} ${b}L${x} ${y}" stroke="${on?'#666':'#333'}" stroke-width="2" fill="none" ${on?'':'stroke-dasharray="3 6"'}/>`;
const plus=(x,y)=>`<path d="M${x-8} ${y}h16M${x} ${y-8}v16" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`;

const key=(act,label,hit,inside)=>`<g class="l-key" tabindex="0" role="button" data-a="${act}" aria-label="${label}"><rect x="${hit[0]}" y="${hit[1]}" width="${hit[2]}" height="${hit[3]}" fill="transparent"/><g class="l-top">${inside}</g></g>`;
const BAR='<div class="l-bar" aria-hidden="true">9:41<svg viewBox="0 0 44 12"><path d="M8 11.5 0 3.2a11.6 11.6 0 0116 0zM19 12h11V1zM35 1h8v11h-8z"/></svg></div>';
const NAV='<div class="l-nav" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M11 2L4 8l7 6z"/></svg><svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="6"/></svg><svg viewBox="0 0 16 16"><rect x="3" y="3" width="10" height="10" rx="1.5"/></svg></div>';
function phone(host,title,view,press,moving,step){
 const el=document.createElement('span');el.className='lsp';
 el.innerHTML=`<span class="l-body"><span class="l-scr">${BAR}<span class="l-head"><b>${title}</b><span class="l-goal"></span></span><span class="l-stage"><svg viewBox="0 0 360 390" role="group" aria-label="${title}"><g></g><g class="l-move"></g></svg></span><span class="l-say" aria-live="polite"></span><span class="l-stats"></span><span class="l-tools"></span>${NAV}</span></span>`;
 host.replaceChildren(el);
 const q=s=>el.querySelector(s),[things,move]=el.querySelectorAll('.l-stage svg>g');
 const cache=new Map();
 const set=(node,html)=>{if(cache.get(node)===html)return;cache.set(node,html);
  const had=node.contains(document.activeElement)?document.activeElement.dataset.a:null;node.innerHTML=html;
  if(had!=null)node.querySelector(`[data-a="${had}"]`)?.focus({preventScroll:true})};
 function paint(now=0){
  const v=view();
  set(q('.l-goal'),v.goal);set(things,v.stage);set(q('.l-say'),v.say);
  set(q('.l-stats'),v.stats.map(([n,l])=>`<span><b>${n}</b><small>${l}</small></span>`).join(''));
  set(q('.l-tools'),v.tools.map(b=>`<button data-a="${b.a}" class="${b.tone||''}" ${b.off?'disabled':''}>${b.name}<small>${b.sub||''}</small></button>`).join(''));
  move.innerHTML=moving?moving(now):'';
 }
 const fire=a=>{press(a);paint(performance.now())};
 el.addEventListener('click',e=>{const k=e.target.closest('[data-a]');if(k)fire(k.dataset.a)});
 el.addEventListener('keydown',e=>{const k=e.target.closest('g.l-key');if(k&&(e.key==='Enter'||e.key===' ')){e.preventDefault();fire(k.dataset.a)}});
 paint();
 if(!still){let last=0,raf=0,seen=true;const loop=now=>{const dt=Math.min(.05,(now-last)/1000||0);last=now;step?.(dt,now);paint(now);raf=seen&&!document.hidden?requestAnimationFrame(loop):0};
  const wake=()=>{if(!raf&&seen&&!document.hidden){last=performance.now();raf=requestAnimationFrame(loop)}};
  new IntersectionObserver(e=>{seen=e[0].isIntersecting;wake()},{threshold:.1}).observe(el);document.addEventListener('visibilitychange',wake);wake()}
}
const SIM={
cache(host){
{
const ICON=[(x,y,f)=>`<circle cx="${x}" cy="${y}" r="13" fill="${f}"/>`,(x,y,f)=>`<rect x="${x-12}" y="${y-12}" width="24" height="24" rx="3" fill="${f}"/>`,(x,y,f)=>`<path d="M${x} ${y-15}l15 26h-30z" fill="${f}"/>`];
let truth=0,copy=null,trip=null,got=null,last=null,all=[],olds=0;
const Y={server:96,cache:220,you:340};
const answer=()=>{got=trip.value;last=trip.hit?80:640;all.push(last);if(got!==truth)olds++;trip=null};
phone(host,'Cache',()=>{
 const stale=copy!==null&&copy!==truth;
 let o=wire(180,Y.server+8,180,Y.cache-44)+wire(180,Y.cache+14,180,Y.you-20);
 o+=key('change','Change the value on the server',[120,0,120,126],S('server',180,Y.server,'white',1.15)+ICON[truth](180,Y.server-84,'#fff'))+tx(252,Y.server-16,'server','#fff',13.5,'start')+tx(252,Y.server-2,'far','#999',13.5,'start',500);
 o+=copy===null?S('cache',180,Y.cache,'ghost')+tx(248,Y.cache-8,'empty cache','#999',13.5,'start')
  :key('clear','Empty the cache',[128,152,104,104],S('cache',180,Y.cache,stale?'orange':'grey')+ICON[copy](180,Y.cache-40,stale?'#9a6bff':'#fff'))+tx(248,Y.cache-8,'cache','#fff',13.5,'start')+tx(248,Y.cache+6,'close','#999',13.5,'start',500);
 if(stale)o+=pill(112,Y.cache-16,'old');
 o+=key('ask','Ask for the value',[136,296,88,80],S('person',180,Y.you+12,'white'))+tx(214,Y.you-2,'you','#fff',13.5,'start');
 if(got!==null&&!trip)o+=ICON[got](122,Y.you-14,got===truth?'#fff':'#9a6bff')+tx(122,Y.you+18,got===truth?'you got':'you got, old',got===truth?'#999':'#9a6bff',12.5);
 const say=trip?(trip.hit?'The copy is close. Short trip.':'No copy yet. All the way to the server.')
  :stale?'The server changed. The cache does not know.'
  :last===null?'Press Ask.'
  :got!==truth?'Fast, and wrong. That was the old value.'
  :last===80?'Fast, because a copy was close.':'Slow once. A copy was kept.';
 return{goal:'Ask twice. Then change the value on the server.',stage:o,say,
  stats:[[last===null?'–':last,'this answer, ms'],[all.length?Math.round(all.reduce((a,b)=>a+b)/all.length):'–','average, ms'],[olds,'old answers']],
  tools:[{a:'ask',name:'Ask',sub:'for the value',tone:'main',off:!!trip},{a:'change',name:'Change',sub:'on the server',off:!!trip},{a:'clear',name:'Empty',sub:'the cache',off:!!trip||copy===null}]};
},a=>{
 if(trip)return;
 if(a==='change')truth=(truth+1)%3;
 else if(a==='clear')copy=null;
 else{const hit=copy!==null;got=null;trip={hit,t:0,dur:hit?.5:1.5,value:hit?copy:truth};if(still){copy=trip.value;answer()}}
},()=>{
 if(!trip)return '';
 const top=trip.hit?Y.cache:Y.server,p=trip.t/trip.dur,up=p<.5,k=up?p*2:(1-p)*2,y=Y.you-24+(top-Y.you+24)*k;
 return up?dot(180,y,'#9a6bff',8):ICON[trip.value](180,y,trip.value===truth?'#fff':'#9a6bff');
},dt=>{if(!trip)return;trip.t+=dt;if(trip.t>=trip.dur){copy=trip.value;answer()}});
}
},
funnel(host){
const BASE=[50,40,10],NAMES=['Sign up','Try','Buy'],GOAL=40;
let pick=null,since=1e9,tried=new Set();
const rates=()=>BASE.map((v,i)=>v+(i===pick?10:0));
const counts=()=>rates().reduce((a,p)=>[...a,a[a.length-1]*p/100],[1000]);
phone(host,'Funnel',()=>{
 const N=counts(),buyers=Math.round(N[3]),win=buyers>=GOAL,S=8;
 let o='';
 N.forEach((people,f)=>{
  const cy=50+f*94,cx=134;let art='';

  for(let d=0;d<19;d++)for(let i=0;i<10;i++){const j=d-i;if(j<0||j>9)continue;
   const k=i*10+j,x=cx+(i-j)*C*S,y=cy+(i+j-9)*S/2,have=people/10-k;
   if(have>0)art+=box(x,y,S-1,Math.max(2,6*Math.min(1,have)),'white');
   else if(f===3&&k<GOAL/10)art+=box(x,y,S-1,6,'ghost').replace(/#888/g,'#9a6bff');
   else art+=`<polygon points="${pts([[x,y-3.5],[x+6,y],[x,y+3.5],[x-6,y]])}" fill="#222"/>`}
  const label=tx(230,cy-6,f?NAMES[f-1].toLowerCase()+' '+rates()[f-1]+'%':'visitors',f&&pick===f-1?'#fff':'#999',13,'start')+tx(230,cy+20,Math.round(people).toLocaleString('en'),f===3&&!win?'#9a6bff':'#fff',26,'start',700);
  o+=f?key('g'+(f-1),'Improve '+NAMES[f-1],[46,cy-42,296,86],art+label):art+label});
 const say=pick===null?'Where would 10 more points help most?'
  :win?'Same 10 points. On the weakest step they double the buyers.'
  :`${buyers} buyers. Try another step.`;
 return{goal:`Reach ${GOAL} buyers. Improve one step.`,stage:o,say,
  stats:[[buyers,'buyers'],[GOAL,'the goal'],[tried.size,'steps tried']],
  tools:NAMES.map((name,i)=>({a:'g'+i,name,sub:pick===i?rates()[i]+'% now':'+10 points',tone:pick===i?(win?'main':'no'):''}))};
},a=>{const i=+a[1];pick=pick===i?null:i;if(pick!==null)tried.add(i)});
},
loop(host){
{
const DRAFTS=[
 {lines:['New! You can share','boards. Enjoy!'],date:false,two:false},
 {lines:['You can share boards','from January 3.'],date:true,two:false},
 {lines:['Share boards from','January 3.','שיתוף לוחות מ־3 בינואר'],date:true,two:true}];
let d=0,verdict=null,back=0,written=1,passed=0,flight=null;
const ok=()=>DRAFTS[d].date&&DRAFTS[d].two;
phone(host,'Loop lab',()=>{
 const D=DRAFTS[d],right=verdict!==null&&(verdict==='pass')===ok();
 let o=`<rect x="30" y="8" width="300" height="142" rx="18" fill="#fff"/>`+D.lines.map((l,i)=>tx(180,52+i*32+(D.lines.length<3?14:0),l,'#000',21,'middle',700)).join('');
 [['a date',D.date],['two languages',D.two]].forEach(([name,has],i)=>{const x=30+i*154,bad=verdict!==null&&!has;
  o+=`<rect x="${x}" y="162" width="146" height="34" rx="17" fill="${bad?'#9a6bff':'#1c1c1c'}"/>`+tx(x+73,184,(verdict===null?'needs ':has?'✓ ':'✕ ')+name,bad?'#000':'#fff',13)});
 o+=`<path d="M92 270C130 216 230 216 268 270M268 320C230 372 130 372 92 320" stroke="#666" stroke-width="2" fill="none"/>`;
 o+=S('writer',92,318,'grey')+tx(92,366,'writer model')+S('person',268,330,'white',1.1)+tx(268,366,'checker: you');

 for(let i=0;i<Math.min(6,back);i++)o+=box(32,322-i*11,30,8,'orange');
 if(back)o+=tx(32,354,'returns','#9a6bff',13.5,'middle',700);
 const say=verdict===null?'Does this draft pass?'
  :!right?(ok()?'Look again. Nothing is missing here.':'Look again. Something is missing.')
  :ok()?'Passed. The loop stops here.':'Right. It goes back with a note.';
 return{goal:'An announcement needs a date and two languages.',stage:o,say,
  stats:[[written,'drafts written'],[back,'sent back'],[passed,'passed']],
  tools:verdict===null?[{a:'pass',name:'Pass',sub:'it is ready',tone:'main'},{a:'back',name:'Send back',sub:'with a note',tone:'no'}]
   :[{a:'go',name:right?(ok()?'Start over':'Next draft'):'Try again',tone:'main'}]};
},a=>{
 if(a==='pass'||a==='back'){verdict=a;if((a==='pass')===ok()){if(a==='pass')passed++;else{back++;flight=still?null:0}}return}
 if(a!=='go')return;
 const right=(verdict==='pass')===ok();verdict=null;
 if(!right)return;
 if(ok()){d=0;back=0;written=1;passed=0}else{d++;written++}
},()=>{
 if(flight===null)return '';

 const p=flight,m=1-p,x=m*m*m*268+3*m*m*p*230+3*m*p*p*130+p*p*p*92,y=m*m*m*320+3*m*m*p*372+3*m*p*p*372+p*p*p*320;
 return `<rect x="${x-13}" y="${y-10}" width="26" height="20" rx="4" fill="#9a6bff"/><path d="M${x-7} ${y-3}h14M${x-7} ${y+3}h9" stroke="#000" stroke-width="2"/>`;
},dt=>{if(flight===null)return;flight+=dt/.9;if(flight>=1)flight=null});
}
}
};
const STATIC={
brief:`<span class="ln-b"><span class="ln-s">
<span class="ln-bar"><span>9:41</span><span>▾ ◢ ▮</span></span>
<span class="ln-h"><b>Daily brief</b><span>Real sources, verbatim quotes</span></span>
<span class="ln-list">
<span class="ln-c ln-on"><small>Lenny’s Newsletter · Product cycle</small><b>Be brief. Be brilliant. Be gone.</b><i>What does this change this week?</i></span>
<span class="ln-c"><small>Product Talk · Product cycle</small><b>Managing Discovery Cycles &amp; Showing Your Work</b><i>What does this change this week?</i></span>
<span class="ln-c"><small>UX Collective · Product cycle</small><b>The human-centered approach designers bring to AI evals</b><i>What does this change this week?</i></span>
</span>
<span class="ln-tabs"><span class="ln-on">Today</span><span>Learn</span><span>Practice</span><span>Work</span><span>Progress</span></span>
<span class="ln-nv"><svg viewBox="0 0 16 16"><path d="M11 2L4 8l7 6z"/></svg><svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="6"/></svg><svg viewBox="0 0 16 16"><rect x="3" y="3" width="10" height="10" rx="1.5"/></svg></span>
</span></span>`,
path:`<span class="ln-b"><span class="ln-s">
<span class="ln-bar"><span>9:41</span><span>▾ ◢ ▮</span></span>
<span class="ln-h"><b>Learning path</b><span>Product management</span></span>
<span class="ln-chips"><span class="ln-on">Beginner</span><span>1–2 years</span><span>Experienced</span></span>
<span class="ln-path">
<span class="ln-step"><span class="ln-dot ln-now">1</span><span class="ln-c ln-on"><small>Now</small><b>The role</b><ul><li>What is a Product Manager?</li><li>Product vs feature teams</li><li>The four big risks</li><li>Stakeholder interviews</li></ul></span></span>
<span class="ln-step"><span class="ln-dot">2</span><span class="ln-c"><b>Understand users</b></span></span>
<span class="ln-step"><span class="ln-dot">3</span><span class="ln-c"><b>Problem and strategy</b></span></span>
<span class="ln-step"><span class="ln-dot">4</span><span class="ln-c"><b>Decide and define</b></span></span>
</span>
<span class="ln-go">Next step</span>
<span class="ln-nv"><svg viewBox="0 0 16 16"><path d="M11 2L4 8l7 6z"/></svg><svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="6"/></svg><svg viewBox="0 0 16 16"><rect x="3" y="3" width="10" height="10" rx="1.5"/></svg></span>
</span></span>`
};
const STATIC_CSS=`
.lsp .ln-b{display:block;padding:2.2cqw;border-radius:12.5cqw;background:#050506;box-shadow:0 0 0 1px #5a5a5e}
.lsp .ln-s{aspect-ratio:360/760;border-radius:10.6cqw;overflow:clip;display:flex;flex-direction:column;background:#000;font-size:4.1cqw;line-height:1.35;position:relative}
.lsp .ln-bar{display:flex;justify-content:space-between;padding:2.8cqw 7cqw 1cqw;font-weight:700;font-size:3.3cqw}
.lsp .ln-nv{display:flex;justify-content:space-around;align-items:center;height:10cqw;margin-top:auto}
.lsp .ln-nv svg{width:4cqw;height:4cqw;fill:none;stroke:#fff;stroke-width:1.5;opacity:.6}
.lsp .ln-h{padding:3cqw 6cqw 0}
.lsp .ln-h b{display:block;font:600 1.95em/1 "Hanken Grotesk",sans-serif;letter-spacing:-.025em}
.lsp .ln-h span{display:block;color:#bbb;font-size:.92em;margin-top:1.6cqw}
.lsp .ln-list{padding:3.4cqw 5cqw 0;display:grid;gap:2.6cqw}
.lsp .ln-c{background:#1c1c1c;border-radius:4.4cqw;padding:3.4cqw 4.2cqw}
.lsp .ln-c.ln-on{background:#fff;color:#000}
.lsp .ln-c small{display:block;font-size:.8em;color:#aaa}
.lsp .ln-c.ln-on small{color:#555}
.lsp .ln-c b{display:block;font-size:1.12em;line-height:1.2;margin:1.2cqw 0 2cqw}
.lsp .ln-c i{display:flex;align-items:center;gap:1.8cqw;font-style:normal;font-size:.84em;font-weight:600}
.lsp .ln-c i::before{content:"";width:2.6cqw;height:2.6cqw;border-radius:50%;background:#9a6bff}
.lsp .ln-tabs{display:flex;flex-wrap:wrap;justify-content:space-around;padding:2.4cqw 2cqw 0;font-size:.8em;font-weight:600;color:#aaa;border-top:1px solid #222;margin-top:auto}
.lsp .ln-tabs span{padding:1.6cqw 1cqw 2.2cqw;position:relative}
.lsp .ln-tabs .ln-on{color:#fff}
.lsp .ln-tabs .ln-on::after{content:"";position:absolute;left:20%;right:20%;bottom:0;height:.8cqw;border-radius:9cqw;background:#9a6bff}
.lsp .ln-chips{display:flex;gap:1.8cqw;padding:3cqw 5cqw 0}
.lsp .ln-chips span{flex:1;text-align:center;border:1px solid #555;border-radius:99px;padding:2.6cqw 0;font-size:.82em;font-weight:600}
.lsp .ln-chips .ln-on{background:#fff;color:#000;border-color:#fff}
.lsp .ln-path{position:relative;padding:3.4cqw 5cqw 0 5cqw;display:grid;gap:2.6cqw}
.lsp .ln-step{display:grid;grid-template-columns:7cqw 1fr;gap:3cqw;align-items:start}
.lsp .ln-dot{width:7cqw;height:7cqw;border-radius:50%;border:2px solid #555;display:grid;place-items:center;font-size:.8em;font-weight:700;margin-top:3cqw;background:#000;position:relative;z-index:1}
.lsp .ln-dot.ln-now{background:#9a6bff;border-color:#9a6bff;color:#000}
.lsp .ln-path::before{content:"";position:absolute;inset-inline-start:8.5cqw;top:8cqw;bottom:6cqw;width:2px;background:#333}
.lsp .ln-step ul{list-style:none;margin-top:1.6cqw;display:grid;gap:.8cqw;font-size:.88em;color:#444}
.lsp .ln-step ul li:first-child{font-weight:700;color:#000}
.lsp .ln-step .ln-c b{margin:0}
.lsp .ln-go{margin:3cqw 5cqw 0;border-radius:4cqw;background:#fff;color:#000;text-align:center;font-weight:700;padding:3.4cqw;box-shadow:0 1.4cqw 0 #8d8d8d}`;
window.LN_SIM=(name,host)=>{addCss();if(STATIC[name]){if(!document.getElementById('ln-static-css')){const t=document.createElement('style');t.id='ln-static-css';t.textContent=STATIC_CSS;document.head.appendChild(t)}host.innerHTML='<span class="lsp">'+STATIC[name]+'</span>';return}SIM[name](host)};
})();
