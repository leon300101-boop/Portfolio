
(function(){
  var DEST='main .logo-game, main .lockup img, main img.lg';
  var SRC=['img.moons','img.ic','img.logo-t','img.app','img.pig','img.logo','.slot img'];
  function pick(a){for(var i=0;i<SRC.length;i++){var x=a.querySelector(SRC[i]);if(x)return x}return null}
  function data(){try{return JSON.parse(sessionStorage.vt||'{}')}catch(e){return{}}}
  function name(el){if(el)el.style.viewTransitionName='mark';return el}
  function home(url){return /(\/|home\.html)([?#]|$)/.test(url)}
  addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href^="project.html"]');if(!a)return;
    document.querySelectorAll('[style*="view-transition-name"]').forEach(function(x){x.style.viewTransitionName=''});
    name(pick(a));
    var x=e.clientX,y=e.clientY;
    if(!e.detail){var r=a.getBoundingClientRect();x=r.left+r.width/2;y=r.top+r.height/2}
    try{sessionStorage.vt=JSON.stringify({p:new URL(a.href).searchParams.get('p'),x:x,y:y})}catch(err){}
  },true);
  addEventListener('pageswap',function(e){
    var to=e.activation&&e.activation.entry&&e.activation.entry.url;
    if(e.viewTransition&&!home(location.href)&&to&&home(to))name(document.querySelector(DEST));
  });
  addEventListener('pagereveal',function(e){
    var v=e.viewTransition;if(!v)return;
    var d=data(),root=document.documentElement,el=null,x=d.x,y=d.y;
    root.classList.remove('vt-back');
    if(home(location.href)){
      var a=document.querySelector('a.card[href*="p='+d.p+'"]');
      var r=a&&a.getBoundingClientRect(),seen=r&&r.bottom>0&&r.top<innerHeight;
      root.classList.add('vt-back');x=seen?r.left+r.width/2:innerWidth/2;y=seen?r.top+r.height/2:innerHeight/2;if(seen)el=name(pick(a));
    }else el=name(document.querySelector(DEST));
    if(x!=null){root.style.setProperty('--cx',x+'px');root.style.setProperty('--cy',y+'px')}
    v.finished.then(function(){if(el)el.style.viewTransitionName='';root.classList.remove('vt-back')});
  });
})();
