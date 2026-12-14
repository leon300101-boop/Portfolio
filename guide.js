
(function(){
  var calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  function figure(cls,poses,label,tag){
    var el=document.createElement(tag||'button');if(el.tagName==='BUTTON')el.type='button';
    el.className='gd '+cls;if(label)el.setAttribute('aria-label',label);else el.setAttribute('aria-hidden','true');
    el.innerHTML='<span class="body">'+poses.map(function(p){return '<img loading="lazy" decoding="async" src="images/avatar/coral-'+p+'.webp" alt="">'}).join('')+'</span>';
    var img=el.querySelectorAll('img'),body=el.firstChild,back=0;
    el.show=function(p,hop,ms){
      var n=poses.indexOf(p);img.forEach(function(x,i){x.classList.toggle('on',i===n)});el.pose=p;
      if(hop&&!calm&&body.animate)body.animate([{transform:'scale(1.02,.965)'},{transform:'scale(.99,1.012)',offset:.6},{transform:'none'}],{duration:300,easing:'cubic-bezier(.23,1,.32,1)'});
      clearTimeout(back);if(ms)back=setTimeout(function(){el.show(poses[0],true)},ms);
    };
    el.show(poses[0]);return el;
  }
  function onSee(el,fn){new IntersectionObserver(function(es,o){if(es[0].isIntersecting){o.disconnect();setTimeout(fn,350)}},{threshold:.6}).observe(el)}
  var reel=document.querySelector('.reelbox');
  if(reel){
    var w=figure('gd-work',['idle','point','arms'],'Figure of Leon, pointing at the one-minute tour');
    reel.appendChild(w);onSee(w,function(){w.show('point',true)});
    w.onclick=function(){w.show(w.pose==='arms'?'point':'arms',true,w.pose==='arms'?0:1800)};
    var foot=document.getElementById('contact'),c=figure('gd-contact',['idle','wave','thumbs','phone'],'Figure of Leon, waving');
    foot.insertBefore(c,foot.firstChild);onSee(c,function(){c.show('wave',true,2200)});
    c.onclick=function(){c.show(c.pose==='wave'?'phone':'wave',true,2200)};
    addEventListener('click',function(e){if(e.target.closest('[data-contact="email"]'))c.show('thumbs',true,3200)});
  }

  var hero=document.querySelector('main .hero'),focus=document.querySelector('.focus');
  if(hero&&focus){
    var P=['r0','r1','r2','r3','r4','r5','r6','r7'],t=figure('gd-turn',P,'Figure of Leon. Drag or use the arrow keys to turn it','div'),at=0,x0=null,a0=0,timer=0,touched=false;
    t.tabIndex=0;t.setAttribute('role','slider');t.setAttribute('aria-valuemin','0');t.setAttribute('aria-valuemax','315');
    function turn(n){at=((n%8)+8)%8;t.show(P[at]);t.setAttribute('aria-valuenow',at*45)}
    turn(0);
    var box=document.createElement('section');box.className='b gd-box';var hint=document.createElement('p');hint.className='turnhint';hint.textContent='Drag to turn';
    box.appendChild(t);box.appendChild(hint);hero.after(box);
    function stop(){touched=true;clearInterval(timer)}
    t.addEventListener('pointerdown',function(e){stop();x0=e.clientX;a0=at;t.setPointerCapture(e.pointerId)});
    t.addEventListener('pointermove',function(e){if(x0!==null)turn(a0+Math.round((e.clientX-x0)/36))});
    ['pointerup','pointercancel'].forEach(function(n){t.addEventListener(n,function(){x0=null})});
    t.addEventListener('keydown',function(e){var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d){e.preventDefault();stop();turn(at+d)}});
    onSee(t,function(){if(calm||touched)return;var i=0;timer=setInterval(function(){turn(++i);if(i===8)clearInterval(timer)},130)});
    var tags=document.querySelector('.tags');
    if(tags){var s=figure('gd-sit',['sit'],'', 'div');var wrap=document.createElement('div');tags.before(wrap);wrap.append(s,tags)}
  }
})();
