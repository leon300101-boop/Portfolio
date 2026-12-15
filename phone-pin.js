
(function(){
  const journey=document.querySelector('.journey');
  if(!journey)return;
  const picks=['Niche before breadth','The smallest loop that works','The specialist’s side'];
  const secs=picks.map(t=>[...journey.querySelectorAll('.ch')].find(s=>s.querySelector('h2').textContent===t));
  if(secs.some(s=>!s))return;

  const css=document.createElement('style');
  css.textContent=`
  .pin{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,340px);column-gap:clamp(32px,5vw,80px);margin-bottom:192px}
  .pin>.ch{grid-column:1;grid-template-columns:minmax(0,1fr);margin:0;min-height:78vh;align-content:center}
  .pin>.ch .media{display:none}
  .pin .duo{margin-top:40px}
  .stick{grid-column:2;grid-row:1/span 3;align-self:start;position:sticky;top:110px;display:grid;justify-items:center}
  .stick .droid{grid-area:1/1;position:relative;--w:min(300px,100%);margin:0;opacity:0;transform:translateY(14px);transition:opacity .35s cubic-bezier(.23,1,.32,1),transform .35s cubic-bezier(.23,1,.32,1)}
  .stick .droid.on{opacity:1;transform:none}
  @media(max-width:900px){
    .pin{display:block;margin-bottom:112px}
    .pin>.ch{min-height:46svh;align-content:start;padding-top:24px}
    .stick{position:sticky;top:76px;z-index:3;background:var(--ground);padding:8px 0 12px;box-shadow:0 14px 18px -8px var(--ground)}
    .stick .droid{--w:calc(44svh * .47)}
  }
  @media(prefers-reduced-motion:reduce){.stick .droid{transform:none;transition:opacity .2s}}`;
  document.head.appendChild(css);

  const pin=document.createElement('div');pin.className='pin';
  const stick=document.createElement('div');stick.className='stick';
  secs[0].before(pin);pin.append(stick,...secs);
  const phones=secs.map(s=>{const d=s.querySelector('.droid');stick.append(d);return d});

  let cur=-1;
  const pick=()=>{
    let n=0;secs.forEach((s,i)=>{if(s.getBoundingClientRect().top<innerHeight*.72)n=i});
    if(n===cur)return;cur=n;
    phones.forEach((p,i)=>{p.classList.toggle('on',i===n);p.setAttribute('aria-hidden',i!==n)});
  };
  addEventListener('scroll',pick,{passive:true});addEventListener('resize',pick);pick();
})();
