
(function(){
  var W='images/work/';

  var M=[[0,0,44,0,26,30],[44,0,80,0,58,26],[44,0,58,26,26,30],[0,0,26,30,0,46],[80,0,80,40,58,26],[26,30,58,26,42,54],[0,46,26,30,20,62],[26,30,42,54,20,62],[58,26,80,40,62,58],[58,26,62,58,42,54],[0,46,20,62,0,80],[80,40,80,80,62,58],[20,62,42,54,40,80],[0,80,20,62,40,80],[42,54,62,58,40,80],[62,58,80,80,40,80]];
  var L=[34,30,27,26,23,22,21,19,20,18,16,14,15,12,13,10];
  var plate=function(h,s){return '<svg viewBox="0 0 80 80" preserveAspectRatio="none" aria-hidden="true">'+M.map(function(t,i){var c='hsl('+h+' '+s+'% '+L[i]+'%)';return '<path d="M'+t[0]+' '+t[1]+'L'+t[2]+' '+t[3]+'L'+t[4]+' '+t[5]+'Z" fill="'+c+'" stroke="'+c+'" stroke-width=".6"/>'}).join('')+'</svg>'};

  var cut=function(){return '<svg viewBox="0 0 80 80" preserveAspectRatio="none" aria-hidden="true">'+M.map(function(t,i){var a=[.26,.18,.13,.08,.04,0,.03,.07,.05,.09,.14,.2,.17,.24,.21,.3][i];return '<path d="M'+t[0]+' '+t[1]+'L'+t[2]+' '+t[3]+'L'+t[4]+' '+t[5]+'Z" fill="'+(i<6?'#fff':'#000')+'" fill-opacity="'+a+'"/>'}).join('')+'</svg>'};
  var pic=function(src,css){return '<img src="'+src+'" alt="" style="'+(css||'inset:1%;width:98%;height:98%')+'">'};
  var full=function(f){return pic(W+f,'inset:0;width:100%;height:100%')};
  var draw=function(b){return '<svg class="em" viewBox="0 0 80 80" aria-hidden="true">'+b+'</svg>'};

  var P=[
   ['wildland-adventure','Wildland Adventure','Moon Active · Product Level Designer','#233524',plate(125,30)+pic(W+'wildland-logo.webp','left:2%;top:2%;width:96%;height:96%'),1],
   ['magicaland-adventure','Magicaland Adventure','Moon Active · Product Level Designer','#1f3440',plate(200,32)+pic(W+'magicaland-logo.webp','left:2%;top:2%;width:96%;height:96%'),1],
   ['towns','Towns','BRAVONDER · Product & design','#2e2440',plate(268,28)+pic(W+'towns-fox-head.webp','left:8%;bottom:0;width:84%;height:96%;object-fit:cover;object-position:50% 0'),1],
   ['nimnum','NimNum','Product Manager, UX/UI','#0d2f49',full('nimnum-store-icon.webp')+cut(),1],
   ['jerusalem-compass','Jerusalem Compass','Product Manager, UX/UI','#06495f',pic(W+'shelf-compass.webp','inset:0;width:100%;height:100%;filter:none')+cut(),1],
   ['push-or-collect','Push or Collect','Solo · Game, end to end','#3b2a1c',plate(32,30)+draw('<path d="M29 14h22l15 15v22L51 66H29L14 51V29z" fill="#d9a441"/><path d="M29 14h22L40 40 14 51V29z" fill="#f2c566"/><path d="M66 51L51 66H29l11-26z" fill="#b07f27"/><path d="M44 19L27 45h11l-4 17 19-28H41z" fill="#fff6dc"/>'),0],
   ['lab-notes','Lab Notes','Solo · App, live in pilot','#23343a',plate(190,16)+draw('<path d="M32 16h16v4h-3v14l16 24-5 7H24l-5-7 16-24V20h-3z" fill="#dfe8e8"/><path d="M29 46h22l8 12-4 4H25l-4-4z" fill="#3fa796"/><path d="M29 46h11L32 62h-7l-4-4z" fill="#57c2ae"/><path d="M35 20h5v14L24 58l11-24z" fill="#fff"/>'),0],
   ['jenny-maimon','Jenny Maimon','Client website · Solo, end to end','#1f3830',plate(160,22)+draw('<path d="M31 16h18l13 13v18L49 60H31L18 47V29z" fill="#e9efe8"/><path d="M31 16h18L34 38 18 47V29z" fill="#fff"/><path d="M28 35q12 14 24 0M31 40l-4 5M40 43v7M49 40l4 5" fill="none" stroke="#2b6657" stroke-width="3.6" stroke-linecap="round"/>'),0]
  ];
  var layers='';for(var z=11;z>0;z--)layers+='<i style="transform:translateZ(-'+z*1.4+'px)'+(z>8?';filter:brightness(.7)':'')+'"></i>';
  var foot=document.querySelector('footer#contact');
  var el=document.createElement('section');el.className='shelf wait';el.setAttribute('aria-label','Projects');
  el.innerHTML='<ul>'+P.map(function(p,i){return '<li style="--i:'+i+';--side:'+p[3]+'"'+(p[5]?'':' class="off"')+'><button type="button" aria-pressed="false" aria-label="'+p[1]+'"><span class="floor"></span><span class="mark"></span><span class="lift"><span class="stage"><span class="slab">'+layers+'<span class="face">'+p[4]+'</span></span></span></span></button></li>'}).join('')+'</ul><div class="plate" aria-live="polite"><div><b></b><span></span></div><a href="#" hidden aria-label="Open the project"><i aria-hidden="true"></i></a></div>';
  foot.before(el);
  var seen={};try{seen=JSON.parse(localStorage.shelfSeen||'{}')}catch(e){}
  function marks(){[].forEach.call(el.querySelectorAll('li'),function(li,i){li.classList.toggle('seen',!!seen[P[i][0]])})}
  marks();
  addEventListener('pageshow',function(){try{seen=JSON.parse(localStorage.shelfSeen||'{}')}catch(e){}marks()});
  function visit(href){var m=/[?&]p=([\w-]+)/.exec(href||a.href);if(!m)return;seen[m[1]]=1;try{localStorage.shelfSeen=JSON.stringify(seen)}catch(e){}marks()}
  addEventListener('click',function(e){var l=e.target.closest&&e.target.closest('a[href*="project.html?p="]');if(l)visit(l.href)},true);
  var b=el.querySelector('.plate b'),t=el.querySelector('.plate div span'),a=el.querySelector('.plate a');
  [].forEach.call(el.querySelectorAll('button'),function(btn,i){
    btn.addEventListener('click',function(){
      var p=P[i];

      if(p[5]&&btn.getAttribute('aria-pressed')==='true'){visit();location.href=a.href;return}
      el.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===btn)});
      b.textContent=p[1];t.textContent=p[2];
      a.hidden=!p[5];if(p[5])a.href='project.html?p='+p[0];
    });
  });
  new IntersectionObserver(function(es,o){if(es[0].isIntersecting){el.classList.remove('wait');o.disconnect()}},{threshold:.35}).observe(el);
})();
