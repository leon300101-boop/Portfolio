
(function(){
const V='#9a6bff',ML=6,CAP=80;
const INC=[
 {key:'spike',name:'Traffic',goal:'Traffic tripled. Make the waiting line go away.',load:320,n:2,db:400,dead:false,rep:0,ver:9,levers:['out']},
 {key:'dead',name:'Dead server',goal:'A server died. Stop the errors.',load:160,n:3,db:300,dead:true,rep:0,ver:9,levers:['over','out']},
 {key:'slow',name:'Slow database',goal:'The database is the bottleneck. Take the reads off it.',load:240,n:3,db:200,dead:false,rep:0,ver:9,levers:['rep','out']},
 {key:'stale',name:'Stale read',goal:'Write, then read at once. Which version do you get?',load:160,n:3,db:300,dead:false,rep:1,ver:9,levers:['wr','sync','rep']}
];
let styled=false;
function css(){
 if(styled)return;styled=true;
 const st=document.createElement('style');
 st.textContent=`
.lr{--on:${V};display:block;width:var(--w,min(340px,calc(100vw - 40px)));margin:0 auto;border:2px solid #2d2d2d;border-radius:36px;background:#000;overflow:hidden;color:#fff;font:15px/1.4 "DM Sans",system-ui,sans-serif;text-align:left;container-type:inline-size;box-shadow:0 24px 48px #000a}
.lr *{box-sizing:border-box}
.lr .sb{display:flex;justify-content:space-between;padding:12px 22px 2px;font-size:13px;font-weight:700}
.lr .nb{display:flex;justify-content:space-around;padding:8px 0 12px}
.lr .nb svg{width:14px;height:14px;fill:none;stroke:#bbb;stroke-width:2}
.lr h3{font:600 24px/1 "Hanken Grotesk","DM Sans",sans-serif;letter-spacing:-.02em;padding:6px 18px 0}
.lr .tabs{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;padding:10px 14px 0}
.lr button{font:inherit;color:inherit;cursor:pointer}
.lr .tabs button{border:1px solid #555;background:none;border-radius:99px;min-height:44px;font-weight:600;font-size:12.5px;line-height:1.1;padding:0 3px}
.lr .tabs button[aria-pressed=true]{background:#fff;color:#000;border-color:#fff}
.lr .goal{display:block;padding:8px 18px 0;color:#bbb;font-size:14.5px;min-height:3.1em}
.lr svg.scene{display:block;width:100%;height:auto;direction:ltr}
.lr .say{margin:0 16px;background:#fff;color:#000;border-radius:16px;padding:11px 14px;font-weight:700;line-height:1.25;min-height:3.9em;display:flex;align-items:center}
.lr .stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(4.2em,1fr));gap:6px;padding:12px 16px 4px}
.lr .stats b{display:block;white-space:nowrap;font:600 26px/1 "Hanken Grotesk","DM Sans",sans-serif;font-variant-numeric:tabular-nums}
.lr .stats b em{font:500 12px/1 "DM Sans",system-ui,sans-serif;color:#bbb;margin-left:2px}
.lr .stats i{display:block;white-space:nowrap;font-style:normal;font-size:12px;color:#999;margin-top:2px;min-height:1.3em}
.lr .stats small{display:block;font-size:12.5px;color:#bbb;line-height:1.15}
.lr .stats .bad b{color:var(--on)}
.lr .tools{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:8px;padding:8px 16px 4px}
.lr .tools button{background:#1c1c1c;border:0;border-radius:14px;padding:9px 4px;font-weight:700;font-size:14px;line-height:1.15;min-height:54px;box-shadow:0 5px 0 #0e0e0e;margin-bottom:5px;transition:transform .1s cubic-bezier(.23,1,.32,1),box-shadow .1s cubic-bezier(.23,1,.32,1)}
.lr .tools button small{display:block;font-weight:500;color:#aaa;font-size:12px}
.lr .tools button:active:not(:disabled){transform:translateY(5px);box-shadow:0 0 0 #0e0e0e}
.lr .tools button.main{background:#fff;color:#000;box-shadow:0 5px 0 #8d8d8d}.lr .tools button.main small{color:#555}
.lr .tools button.no{background:var(--on);color:#000;box-shadow:0 5px 0 #5c4099}.lr .tools button.no small{color:#000}
.lr .tools button:disabled{opacity:.35;cursor:default}
.lr .mini{display:flex;gap:8px;padding:2px 16px 6px;align-items:center;color:#aaa;font-size:13px}
.lr .mini button{background:#1c1c1c;border:0;border-radius:99px;min-height:44px;min-width:44px;font-weight:700;font-size:20px}
.lr .mini span{flex:1;text-align:center}
.lr :focus-visible{outline:3px solid var(--on);outline-offset:2px}
.lr .key{cursor:pointer}.lr .lift{transition:transform .12s cubic-bezier(.23,1,.32,1)}
@media(hover:hover) and (pointer:fine){.lr .key:hover .lift{transform:translateY(-4px)}}
@media(prefers-reduced-motion:reduce){.lr .lift,.lr .tools button{transition:none}}
.lr text{font-family:"DM Sans",system-ui,sans-serif}`;
 document.head.appendChild(st);
}
window.LN_ROOM=function(host){
 css();
 host.innerHTML=`<span class="lr" role="group" aria-label="Playable control room">
 <span class="sb"><span>9:41</span><span aria-hidden="true">▾ ◢ ▮</span></span>
 <h3>Control room</h3><span class="tabs" data-r="tabs"></span>
 <span class="goal" data-r="goal"></span>
 <svg class="scene" data-r="scene" viewBox="0 0 360 400" role="img" aria-label="Users, a balancer, servers and a database"></svg>
 <span class="say" data-r="say" aria-live="polite"></span>
 <span class="stats" data-r="stats"></span>
 <span class="mini" data-r="mini"></span>
 <span class="tools" data-r="tools"></span>
 <span class="nb" aria-hidden="true"><svg viewBox="0 0 14 14"><path d="M10 2 4 7l6 5z"/></svg><svg viewBox="0 0 14 14"><circle cx="7" cy="7" r="5"/></svg><svg viewBox="0 0 14 14"><rect x="2" y="2" width="10" height="10" rx="2"/></svg></span>
</span>`;
 const root=host.firstElementChild,$=n=>root.querySelector('[data-r='+n+']');
 const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let s,SL=[],DBP=[],timer=0;

 function reset(k){const c=INC[k];s={k,db:c.db,load:c.load,n:c.n,dead:c.dead,over:false,rep:c.rep,ver:c.ver,copyVer:c.ver,sync:false,q:0,moves:0,msg:c.goal,got:null,was:null};s.was=calc();if(still)s.q=steady()}
 function calc(){
  const up=s.dead&&!s.over?s.n-1:s.n,failed=s.dead&&!s.over?s.load/s.n:0,L2=s.load-failed;
  const dbCap=s.db+s.rep*150,cap=Math.min(up*CAP,dbCap),served=Math.min(L2,cap),over=L2-served;
  const resp=Math.round(80+s.q*1.3+(L2>dbCap?40:0)+(s.sync&&s.rep?60:0));
  const err=Math.round(Math.min(100,(failed+(s.q>=110?over:0))/s.load*100));
  const cost=s.n*2+s.rep*3+(s.sync&&s.rep?2:0)+(s.over?1:0);
  return {up,failed,L2,cap,served,over,resp,err,cost,queue:Math.round(s.q/10)*10};
 }
 function steady(){const m=calc();return m.L2-m.served>0?120:0}
 const solved=m=>INC[s.k].key!=='stale'&&m.err<2&&s.q<15&&m.resp<160;
 function text(){const m=calc();
  if(s.got!==null)return s.got<s.ver?`Wrote v${s.ver}, read a copy at once: got v${s.got}. A stale read.`:`Wrote v${s.ver}, read at once: got v${s.got}. Fresh, and it cost more time.`;
  if(s.moves&&solved(m))return `Solved in ${s.moves} ${s.moves===1?'move':'moves'}. Cost went from ${s.was.cost} to ${m.cost}.`;
  return s.msg}
 const lev={
  out:{label:()=> 'Add a server',sub:'cost +2',dis:()=>s.n>=ML,go(){s.n++;s.msg=s.dead&&!s.over?'A server was added. The dead one still gets its share.':'One more server. The load splits wider.'}},
  over:{label:()=>'Fail over',sub:'use the standby',dis:()=>s.over,go(){s.over=true;s.msg="The standby takes the dead one's place."}},
  rep:{label:()=>'Add a copy',sub:'cost +3',dis:()=>s.rep>=2,go(){s.rep++;s.msg='A copy of the database takes the reads.'}},
  wr:{label:()=>'Write + read',sub:'at once',dis:()=>!s.rep,go(){s.ver++;if(s.sync)s.copyVer=s.ver;s.got=s.copyVer;setTimeout(()=>{if(!s.sync){s.copyVer=s.ver;draw()}},3200)}},
  sync:{label:()=>s.sync?'Sync: on':'Sync: off',sub:'slower, never old',dis:()=>!s.rep,go(){s.sync=!s.sync;if(s.sync)s.copyVer=s.ver;s.msg=s.sync?'Copies now wait for every write. Reads are fresh, and slower.':'Copies catch up when they can. Reads can be old.'}}
 };

 const tx=(x,y,t,fill='#fff',size=13.5,a='middle',w=700)=>`<text x="${x}" y="${y}" fill="${fill}" font-size="${size}" font-weight="${w}" text-anchor="${a}">${t}</text>`;
 const S=(k,x,y,t,sc)=>LN.shape(k,x,y,t,sc);
 const wire=(x1,y1,x2,y2)=>`<path d="M${x1} ${y1}C${x1} ${(y1+y2)/2} ${x2} ${(y1+y2)/2} ${x2} ${y2}" fill="none" stroke="#3a3a3a" stroke-width="3" stroke-linecap="round"/>`;
 const key=(a,label,b,art)=>`<g class="key" data-a="${a}" tabindex="0" role="button" aria-label="${label}"><rect x="${b[0]}" y="${b[1]}" width="${b[2]}" height="${b[3]}" fill="transparent"/><g class="lift">${art}</g></g>`;
 const plus=(x,y)=>`<circle cx="${x}" cy="${y}" r="11" fill="#fff"/><path d="M${x-5} ${y}h10M${x} ${y-5}v10" stroke="#000" stroke-width="2.4" stroke-linecap="round"/>`;

 function layout(){
  const k=INC[s.k].key,show=s.n<ML&&k!=='stale'&&!(k==='dead'&&s.over),cnt=s.n+(show?1:0),sp=Math.min(70,330/cnt),sc=cnt>5?.6:cnt>3?.72:.85;
  SL=[];for(let i=0;i<cnt;i++)SL.push({x:180+(i-(cnt-1)/2)*sp,y:215,i,sc,ghost:i>=s.n,dead:s.dead&&!s.over&&i===1,standby:s.dead&&s.over&&i===1});
  DBP=[{x:180,y:340,sc:.82,src:true}];if(s.rep>=1)DBP.push({x:62,y:340,sc:.66});if(s.rep>=2)DBP.push({x:298,y:340,sc:.66});
 }
 function scene(){
  layout();const m=calc();let o='';
  SL.forEach(v=>{if(!v.ghost)o+=wire(180,100,v.x,v.y-30*v.sc)});
  SL.forEach(v=>{if(!v.ghost&&!v.dead)DBP.forEach(d=>o+=wire(v.x,v.y+8,d.x,d.y-30*d.sc))});
  o+=S('person',180,38,'grey',.7)+tx(214,32,'users','#fff',13.5,'start')+tx(214,48,s.load+' a second','#aaa',13.5,'start',500);
  o+=S('balancer',180,96,'white',.9)+tx(236,100,'balancer','#fff',13.5,'start');
  SL.forEach(v=>{
   if(v.ghost){o+=key('out','Add a server',[v.x-30,v.y-60,60,92],S('server',v.x,v.y,'ghost',v.sc)+plus(v.x,v.y-34*v.sc)+tx(v.x,v.y+30,'add','#aaa',13));return}
   if(v.dead){o+=key('over','Fail over to the standby',[v.x-30,v.y-60,60,92],S('server',v.x,v.y,'orange',v.sc)+tx(v.x,v.y+30,'dead',V,13.5));return}
   if(v.standby){o+=S('server',v.x,v.y,'white',v.sc)+tx(v.x,v.y+30,'was standby','#aaa',12.5);return}
   o+=S('server',v.x,v.y,'white',v.sc)+tx(v.x,v.y+30,'server '+(v.i+1),'#fff',13);
   if(m.over>10&&v.i===0)o+=`<rect x="${v.x-20}" y="${v.y-70}" width="40" height="18" rx="9" fill="${V}"/>`+tx(v.x,v.y-57,'full','#000',12.5);
  });
  DBP.forEach(d=>{
   if(d.src)o+=S('database',d.x,d.y,'white',d.sc)+tx(d.x,d.y+30,'source','#fff',13.5)+tx(d.x,d.y-48*d.sc-8,'v'+s.ver,'#fff',14);
   else{const old=s.copyVer<s.ver;o+=S('database',d.x,d.y,old?'orange':'white',d.sc)+tx(d.x,d.y+30,old?'old copy':'copy','#fff',13)+tx(d.x,d.y-48*d.sc-8,'v'+s.copyVer,old?V:'#fff',14)}
  });
  if(s.rep<2&&INC[s.k].levers.includes('rep')){const x=298,y=340;o+=key('rep','Add a copy',[x-34,y-50,68,84],S('database',x,y,'ghost',.66)+plus(x,y-30)+tx(x,y+30,'add','#aaa',13))}
  const b=Math.min(12,Math.round(s.q/10));
  if(b){for(let i=0;i<b;i++)o+=S('count',44+(i%4)*18,96+Math.floor(i/4)*15,'orange',1);o+=tx(62,80,'waiting',V,13.5)}
  return o;
 }
 function draw(){
  const m=calc(),c=INC[s.k],act=document.activeElement,keep=root.contains(act)&&act.dataset.a?act.dataset.a:'';
  $('scene').innerHTML=`<g>${scene()}</g><g data-r="mv" pointer-events="none"></g>`;
  $('goal').textContent=c.goal;$('say').textContent=text();
  const w=s.was,cell=(n,v,was,bad,u='')=>`<span class="${bad?'bad':''}"><small>${n}</small><b>${v}${u?'<em>'+u+'</em>':''}</b><i>${was!==v?'was '+was+u:'&nbsp;'}</i></span>`;
  $('stats').innerHTML=cell('Waiting',Math.round(s.q),w.queue,s.q>20)+cell('Response',m.resp,w.resp,m.resp>160,' ms')+cell('Errors',m.err,w.err,m.err>1,'%')+cell('Cost',m.cost,w.cost,false);
  $('mini').innerHTML=`<button data-a="less" aria-label="Less traffic">−</button><span>${s.load} requests a second</span><button data-a="more" aria-label="More traffic">+</button>`;
  $('tools').innerHTML=c.levers.map((k,i)=>{const l=lev[k];return `<button class="${i===0?'main':''}${k==='over'&&s.dead&&!s.over?' no':''}" data-a="lv${k}" ${l.dis()?'disabled':''}>${l.label()}<small>${l.sub}</small></button>`}).join('')+(c.key==='stale'?'':'');
  if(keep){const t=root.querySelector('[data-a="'+keep+'"]');if(t&&!t.disabled)t.focus({preventScroll:true})}
 }
 $('tabs').innerHTML=INC.map((c,i)=>`<button data-a="tab${i}" aria-pressed="${i===0}">${c.name}</button>`).join('');
 function pick(i){reset(i);root.querySelectorAll('.tabs button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i));draw()}
 root.addEventListener('click',e=>{
  const t=e.target.closest('[data-a]');if(!t)return;const a=t.dataset.a;
  if(a.startsWith('tab'))return pick(+a.slice(3));
  if(a==='less'||a==='more'){s.load=Math.max(80,Math.min(400,s.load+(a==='more'?40:-40)));s.moves++;if(still)s.q=steady();return draw()}
  const k=a.slice(2);if(!lev[k]||lev[k].dis())return;
  if(k!=='wr')s.got=null;lev[k].go();s.moves++;if(still)s.q=steady();draw();
 });
 root.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('.key')){e.preventDefault();e.target.dispatchEvent(new MouseEvent('click',{bubbles:true}))}});

 let T=0,prev=0,raf=0,shown=-1,seen=true;
 function frame(){
  const ups=SL.filter(v=>!v.ghost&&!v.dead&&!v.standby),dead=SL.find(v=>v.dead),src=DBP[0];let o='';
  const per=Math.max(1,Math.ceil(Math.min(8,Math.max(2,Math.round(s.load/45)))/Math.max(1,ups.length)));
  ups.forEach((v,i)=>{for(let j=0;j<per;j++){const p=(T*.55+j/per+i*.13)%1;o+=`<circle cx="${(180+(v.x-180)*p).toFixed(1)}" cy="${(100+(v.y-30*v.sc-100)*p).toFixed(1)}" r="4.5" fill="${V}"/>`}
   const p=(T*.45+i*.2)%1;o+=`<circle cx="${(v.x+(src.x-v.x)*p).toFixed(1)}" cy="${(v.y+8+(src.y-30*src.sc-v.y-8)*p).toFixed(1)}" r="3.8" fill="${V}"/>`});
  if(dead)for(let j=0;j<2;j++){const p=(T*.5+j*.5)%1;o+=`<circle cx="${(180+(dead.x-180)*p).toFixed(1)}" cy="${(100+(dead.y-30*dead.sc-100)*p).toFixed(1)}" r="4.5" fill="none" stroke="${V}" stroke-width="2"/>`}
  const mv=$('scene').querySelector('[data-r=mv]');if(mv)mv.innerHTML=o;
 }
 function loop(now){
  const dt=Math.min(.05,(now-prev)/1000);prev=now;T+=dt;
  const m=calc(),gap=m.L2-m.served;s.q=Math.max(0,Math.min(120,s.q+(gap>0?gap:Math.min(gap,-40))*dt*.3));
  const nb=Math.round(s.q/10);if(nb!==shown){shown=nb;draw()}
  frame();raf=seen&&!document.hidden?requestAnimationFrame(loop):0;
 }
 const wake=()=>{if(!still&&!raf&&seen&&!document.hidden){prev=performance.now();raf=requestAnimationFrame(loop)}};
 pick(0);
 if(still)frame();else{
  new IntersectionObserver(e=>{seen=e[0].isIntersecting;wake()},{threshold:.1}).observe(root);
  document.addEventListener('visibilitychange',wake);wake();
 }
};
})();
