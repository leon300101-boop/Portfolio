
(function(){
  var a=document.querySelector('.reel');if(!a)return;
  var W='images/work/',P=[
    ['Wildland Adventure','wild-splash.webp'],
    ['Magicaland Adventure','magic-splash-dim.webp','magic-piggy-hf.webp','pig'],
    ['Towns','towns-night.webp','towns-cast.webp','cast'],
    ['NimNum',{c:'nim',mark:'nim-app-icon.webp',one:['nim-hero-v2-poster.webp','#102951','#eef2f5'],two:['nim-diary-v2.webp','#102951','#eef2f5']}],
    ['Jerusalem Compass',{c:'comp',mark:'comp-app-icon.webp',one:['comp-turn-v2-poster.webp','#111a33','#111a33'],two:['comp-scr-times-v2.webp','#1b2650','#d3d6de']}]];
  var IC='<em><svg viewBox="0 0 16 12"><path d="M8 11.5 0 3.2a11.6 11.6 0 0 1 16 0z"/></svg><svg viewBox="0 0 12 12"><path d="M12 0v12H0z"/></svg><b></b></em>';
  function phone(k,d){return '<span class="ph droid '+k+'"><span class="body"><span class="scr"><span class="bar" style="background:'+d[1]+'">9:41'+IC+'<i class="cam"></i></span><img src="'+W+d[0]+'" alt=""><span class="nav" style="background:'+d[2]+'"><i></i></span></span></span></span>'}
  function slide(p){var d=p[1];
    if(typeof d==='object')return '<span class="sl '+d.c+'"><img class="mark" src="'+W+d.mark+'" alt="">'+phone('two',d.two)+phone('one',d.one)+'<span class="nm">'+p[0]+'</span></span>';
    return '<span class="sl"><img class="bg" src="'+W+d+'" alt="">'+(p[2]?'<img class="fg '+p[3]+'" src="'+W+p[2]+'" alt="">':'')+'<span class="nm">'+p[0]+'</span></span>'}
  a.querySelector('.win').innerHTML=P.map(slide).join('')+'<span class="segs">'+P.map(function(){return '<u></u>'}).join('')+'</span>';

  var sl=[].slice.call(a.querySelectorAll('.sl')),sg=[].slice.call(a.querySelectorAll('.segs u')),win=a.querySelector('.win'),cur=0,timer=0;
  var calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  function show(n,first){
    var prev=sl[cur];cur=n;
    sl.forEach(function(s){s.classList.remove('on','was')});
    if(!first&&prev!==sl[n])prev.classList.add('was');
    sl[n].classList.add('on');
    sg.forEach(function(u,i){u.className=i<n?'done':'';});void sg[n].offsetWidth;sg[n].className=calm?'done':'run';
    if(!first&&!calm&&sl[n].animate){
      var w=win.clientWidth,h=win.clientHeight,x=w*(n+.5)/5,y=12;
      sl[n].animate([{clipPath:'circle(0px at '+x+'px '+y+'px)'},{clipPath:'circle('+Math.hypot(w,h)+'px at '+x+'px '+y+'px)'}],{duration:700,easing:'cubic-bezier(.77,0,.175,1)'});
    }
  }
  show(0,true);
  if(calm)return;
  var seen=false,stopped=false,btn=document.createElement('button');
  btn.type='button';btn.className='reelstop';
  function run(){
    clearInterval(timer);
    a.classList.toggle('paused',stopped||!seen);
    btn.setAttribute('aria-pressed',stopped);
    btn.setAttribute('aria-label',stopped?'Play preview':'Pause preview');
    if(seen&&!stopped){show(cur,true);timer=setInterval(function(){show((cur+1)%5)},2600)}
  }
  btn.onclick=function(){stopped=!stopped;run()};
  a.parentNode.appendChild(btn);
  run();
  new IntersectionObserver(function(es){seen=es[0].isIntersecting;run()},{threshold:.5}).observe(a);
})();
