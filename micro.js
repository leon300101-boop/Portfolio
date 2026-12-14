
(function(){
  var S='.btn,.cta a,header .logo,.bb,nav.top a,.chips button,.card,.connect a,.map a,.totop,.reelstop',el=null;
  function up(){if(el){var e=el;el=null;setTimeout(function(){e.classList.remove('press')},90)}}
  addEventListener('pointerdown',function(e){el=e.target.closest(S);if(el)el.classList.add('press')});
  ['pointerup','pointercancel','dragstart'].forEach(function(n){addEventListener(n,up)});
  addEventListener('click',function(e){
    var a=e.target.closest('a[href^="mailto:"]');if(!a||!navigator.clipboard)return;
    var m=a.getAttribute('href').slice(7);
    navigator.clipboard.writeText(m).then(function(){window.lmToast&&window.lmToast('Email copied',m)},function(){});
  });
})();
