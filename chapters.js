
(function(){
  var S=[].slice.call(document.querySelectorAll('main section')).filter(function(s){return s.querySelector('h2')});
  if(S.length<2)return;
  var calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  var nav=document.createElement('nav');nav.className='chap';nav.setAttribute('aria-label','Sections');
  nav.innerHTML='<button type="button" class="peek" aria-expanded="false" aria-label="Sections"><span class="segs2"></span></button><div class="list" hidden><p></p></div>';
  var peek=nav.firstChild,row=peek.firstChild,list=nav.querySelector('.list');
  function open(o){list.hidden=!o;peek.setAttribute('aria-expanded',o);nav.classList.toggle('open',o)}
  peek.onclick=function(){open(list.hidden)};
  addEventListener('pointerdown',function(e){if(!nav.contains(e.target))open(false)});
  addEventListener('keydown',function(e){if(e.key==='Escape'&&!list.hidden){open(false);peek.focus()}});
  var B=S.map(function(s,i){var seg=document.createElement('i');row.appendChild(seg);
    var b=document.createElement('button');b.type='button';b.innerHTML='<span>'+(i+1)+'</span>';
    b.appendChild(document.createTextNode(s.querySelector('h2').textContent));
    b.onclick=function(){open(false);scrollTo({top:s.getBoundingClientRect().top+scrollY-90,behavior:calm?'auto':'smooth'})};
    list.appendChild(b);return {seg:seg,item:b}});
  list.querySelector('p').remove();
  document.body.appendChild(nav);
  var busy=false;
  function paint(){
    busy=false;var line=innerHeight*.4,cur=-1;
    S.forEach(function(s,i){var r=s.getBoundingClientRect(),f=Math.max(0,Math.min(1,(line-r.top)/r.height));
      B[i].seg.style.setProperty('--f',f);if(r.top<line)cur=i});
    var on=cur>=0&&S[S.length-1].getBoundingClientRect().bottom>line*.5;
    nav.classList.toggle('on',on);
    B.forEach(function(x,i){if(i===cur)x.item.setAttribute('aria-current','true');else x.item.removeAttribute('aria-current')});
    if(!on)open(false);
  }
  addEventListener('scroll',function(){if(!busy){busy=true;requestAnimationFrame(paint)}},{passive:true});
  addEventListener('resize',paint);paint();
})();
