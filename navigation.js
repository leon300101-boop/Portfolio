
(function(){
const h=document.querySelector('header'),nav=h&&h.querySelector('nav.top'),logo=h&&h.querySelector('.logo');
if(!h||!nav||!logo)return;
logo.setAttribute('aria-label','Leon Maimon, home');
logo.innerHTML='<span class="lg" aria-hidden="true">L<span class="lx">eon&nbsp;</span>M<span class="lx lx2">aimon</span>.</span>';
logo.classList.add('open');
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)setTimeout(()=>logo.classList.remove('open'),2600);
nav.id='sitenav';
const b=h.querySelector('.bb')||document.createElement('button');b.type='button';b.className='bb';b.setAttribute('aria-label','Menu');b.setAttribute('aria-expanded','false');b.setAttribute('aria-controls','sitenav');b.innerHTML='<span></span><span></span>';
if(!b.parentNode)h.appendChild(b);
const set=o=>{b.setAttribute('aria-expanded',o);nav.classList.toggle('open',o);h.classList.toggle('mopen',o)};
b.addEventListener('click',()=>set(b.getAttribute('aria-expanded')!=='true'));
nav.addEventListener('click',e=>{if(e.target.closest('a'))set(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&b.getAttribute('aria-expanded')==='true'){set(false);b.focus()}});
matchMedia('(min-width:861px)').addEventListener('change',e=>{if(e.matches)set(false)});
})();
(function(){
const I={work:'<rect x="3" y="7" width="18" height="13"/><path d="M9 7V4h6v3M3 13h18"/>',writing:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13 7l4 4"/>',about:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>',contact:'<rect x="3" y="5" width="18" height="14"/><path d="M3 7l9 7 9-7"/>'};
document.querySelectorAll('nav.top a').forEach(a=>{const t=a.textContent.trim(),k=t.toLowerCase();if(!I[k])return;a.setAttribute('aria-label',t);a.innerHTML='<svg class="ni" viewBox="0 0 24 24" aria-hidden="true">'+I[k]+'</svg><span class="nt">'+t+'</span>'});
})();


(function(){
const K='lm_for',ok=v=>v==='recruiter'||v==='everyone';
const cur=()=>{const v=new URLSearchParams(location.search).get('for');if(ok(v)){try{sessionStorage.setItem(K,v)}catch(e){}return v}try{const s=sessionStorage.getItem(K);return ok(s)?s:null}catch(e){return null}};
const fix=a=>{const v=cur();if(!v)return;const h=a.getAttribute('href');if(!h||/^(https?:|mailto:|tel:|#)/.test(h))return;const m=h.match(/^([a-z-]+-mvp\.html)(\?[^#]*)?(#.*)?$/);if(!m)return;const q=new URLSearchParams(m[2]||'');q.set('for',v);a.setAttribute('href',m[1]+'?'+q.toString()+(m[3]||''))};
document.querySelectorAll('a[href]').forEach(fix);
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href]');if(a)fix(a)},true);
window.lmAud=()=>cur();
if(/(project|showcase)-mvp\.html$/.test(location.pathname)){const w=[...document.querySelectorAll('header nav.top a')].find(a=>/#work$/.test(a.getAttribute('href')||''));if(w)w.setAttribute('aria-current','page')}
let t=document.getElementById('lmToast'),h;
if(!t){t=document.createElement('div');t.id='lmToast';t.className='lmToast';t.setAttribute('role','status');t.setAttribute('aria-live','polite');t.innerHTML='<b></b><span></span><button type="button" aria-label="Close">\u00d7</button><i></i>';document.body.appendChild(t)}
const hide=()=>{t.classList.remove('on');clearTimeout(h)};
t.querySelector('button').addEventListener('click',hide);
document.addEventListener('keydown',e=>{if(e.key==='Escape')hide()});
window.lmToast=(a,b)=>{t.querySelector('b').textContent=a;t.querySelector('span').textContent=b;t.classList.remove('on');void t.offsetWidth;t.classList.add('on');clearTimeout(h);h=setTimeout(hide,4000)};
window.LM_PROJECTS=[
 {t:'Wildland Adventure',tag:'Moon Active \u00b7 Product Level Designer',w:{recruiter:1,everyone:4}},
 {t:'Magicaland Adventure',tag:'Moon Active \u00b7 Product Level Designer',w:{recruiter:2,everyone:3}},
 {t:'Towns',tag:'BRAVONDER \u00b7 Product & design',w:{recruiter:4,everyone:2}},
 {t:'NimNum',tag:'Product Manager, UX/UI',w:{recruiter:5,everyone:5}},
 {t:'Jerusalem Compass',tag:'Product Manager, UX/UI',w:{recruiter:5.5,everyone:5.5}},
 {t:'Accessible Brain Training',tag:'Effectivate \u00b7 Product Game Designer',lock:1,w:{recruiter:6,everyone:6}},
 {t:'Push or Collect',tag:'Solo \u00b7 Game, end to end',w:{recruiter:10,everyone:10}},
 {t:'Lab Notes',tag:'Solo \u00b7 App, live in pilot',w:{recruiter:12,everyone:12}},
 {t:'Jenny Maimon',tag:'Client website \u00b7 Solo, end to end',w:{recruiter:13,everyone:13}}];
window.lmSlug=x=>x.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
})();


(function(){
if(/work-showcase\.html$/.test(location.pathname))return;
const t=document.createElement('button');t.type='button';t.className='toTop';t.setAttribute('aria-label','Back to top');document.body.appendChild(t);
const b=document.querySelector('.bb');
const sync=()=>{document.body.classList.toggle('ttOn',scrollY>innerHeight);document.body.classList.toggle('menuOpen',!!b&&b.getAttribute('aria-expanded')==='true')};
addEventListener('scroll',sync,{passive:true});addEventListener('resize',sync);if(b)new MutationObserver(sync).observe(b,{attributes:true});sync();
t.addEventListener('click',()=>{scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});const l=document.querySelector('.logo');if(l)l.focus({preventScroll:true})});
})();


(function(){
if(/(\/|home\.html|work-showcase\.html)$/.test(location.pathname))return;
const head=document.querySelector('header'),logo=head&&head.querySelector('.logo');if(!logo)return;
const a=document.createElement('a');a.className='goBack';a.href=/(about|writing)\.html$/.test(location.pathname)?'home.html':'home.html#work';
a.setAttribute('aria-label','Back');a.innerHTML='<i></i>';head.insertBefore(a,logo);
a.addEventListener('click',e=>{if(document.referrer.indexOf(location.origin+'/')===0&&history.length>1){e.preventDefault();history.back()}});
})();
