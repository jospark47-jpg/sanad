(function(){
var html=document.documentElement;if(/static/.test(location.search))html.classList.add('static');
function lang(){return html.getAttribute('lang')||'ar'}
function setLang(l){
  html.setAttribute('lang',l);html.setAttribute('dir',l==='ar'?'rtl':'ltr');
  try{localStorage.setItem('sanad_lang3',l)}catch(e){}
  document.title=(document.querySelector('meta[name="t-'+l+'"]')||{}).content||document.title;
  var b=document.getElementById('langbtn');if(b)b.textContent=l==='ar'?'English':'العربية';
  document.querySelectorAll('video[data-base]').forEach(function(v){var b=v.dataset.base,u='video/'+b+'-'+l+'.mp4';if(v.getAttribute('data-cur')!==u){v.setAttribute('data-cur',u);v.poster='video/'+b+'-'+l+'.jpg';v.src=u;v.load()}});
  if(window.__demoReset)window.__demoReset(true);
}
var saved=null;try{saved=localStorage.getItem('sanad_lang3')}catch(e){}
var q=new URLSearchParams(location.search).get('lang');
setLang(q||saved||'en');
document.getElementById('langbtn').addEventListener('click',function(){setLang(lang()==='ar'?'en':'ar')});
var bg=document.getElementById('burger');
if(bg)bg.addEventListener('click',function(){document.getElementById('nav').classList.toggle('open')});
// reveal
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
document.querySelectorAll('.rv').forEach(function(n){if(/static/.test(location.search))n.classList.add('in');else io.observe(n)});
// counters
var co=new IntersectionObserver(function(es){es.forEach(function(e){
  if(!e.isIntersecting)return;co.unobserve(e.target);
  var el=e.target,end=parseFloat(el.dataset.n),dec=(el.dataset.n.split('.')[1]||'').length,t0=null;
  function f(t){if(!t0)t0=t;var p=Math.min((t-t0)/1400,1),v=end*(1-Math.pow(1-p,3));
    el.textContent=v.toLocaleString('en-US',{minimumFractionDigits:dec,maximumFractionDigits:dec})+(el.dataset.s||'');
    if(p<1)requestAnimationFrame(f)}
  requestAnimationFrame(f);
})},{threshold:.5});
document.querySelectorAll('[data-n]').forEach(function(n){if(!/static/.test(location.search)){n.textContent='0'+(n.dataset.s||'');co.observe(n)}});
// lightbox
var lb=document.getElementById('lb');
if(lb){
  document.addEventListener('click',function(e){
    var f=e.target.closest('figure[data-zoom]');
    if(f){var im=f.querySelector('img');lb.querySelector('img').src=im.src;
      var c=f.querySelector('figcaption');lb.querySelector('p').innerHTML=c?c.innerHTML:'';lb.classList.add('open')}
    else if(e.target===lb||e.target.closest('#lbx')){lb.classList.remove('open')}
  });
  document.addEventListener('keydown',function(e){if(e.key==='Escape')lb.classList.remove('open')});
}
// gallery filters
document.querySelectorAll('.filters button').forEach(function(b){b.addEventListener('click',function(){
  document.querySelectorAll('.filters button').forEach(function(x){x.classList.remove('on')});b.classList.add('on');
  var c=b.dataset.f;document.querySelectorAll('.gal figure').forEach(function(f){f.style.display=(c==='all'||f.dataset.c===c)?'':'none'});
})});
// scratch + phone demo
var cv=document.getElementById('scr');
if(cv){
  var ctx=cv.getContext('2d'),state='fresh',scratched=false,dragging=false;
  function paint(){
    var w=cv.clientWidth,h=cv.clientHeight,r=window.devicePixelRatio||1;cv.width=w*r;cv.height=h*r;ctx.scale(r,r);
    var g=ctx.createLinearGradient(0,0,w,h);g.addColorStop(0,'#c9cfd2');g.addColorStop(.5,'#eef1f2');g.addColorStop(1,'#aeb6ba');
    ctx.globalCompositeOperation='source-over';ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
    ctx.fillStyle='rgba(60,70,75,.55)';ctx.font='700 15px sans-serif';ctx.textAlign='center';
    ctx.fillText(lang()==='ar'?'اخدش هنا':'Scratch here',w/2,h/2+5);scratched=false;
  }
  function pos(e){var r=cv.getBoundingClientRect(),t=e.touches?e.touches[0]:e;return{x:t.clientX-r.left,y:t.clientY-r.top}}
  function sc(e){if(!dragging)return;e.preventDefault();var p=pos(e);ctx.globalCompositeOperation='destination-out';ctx.beginPath();ctx.arc(p.x,p.y,15,0,7);ctx.fill();scratched=true;document.getElementById('hint').style.opacity=0}
  cv.addEventListener('mousedown',function(e){dragging=true;sc(e)});
  window.addEventListener('mouseup',function(){dragging=false});
  cv.addEventListener('mousemove',sc);
  cv.addEventListener('touchstart',function(e){dragging=true;sc(e)},{passive:false});
  cv.addEventListener('touchmove',sc,{passive:false});
  cv.addEventListener('touchend',function(){dragging=false});
  var box=document.getElementById('msgs');
  var uses=0;
  function add(cls,html){var d=document.createElement('div');d.className='m '+cls;d.innerHTML=html;box.appendChild(d);box.scrollTop=box.scrollHeight}
  var L=function(a,e){return lang()==='ar'?a:e};
  window.__demoReset=function(keep){
    if(!keep){state='fresh';uses=0}
    box.innerHTML='';paint();state='fresh';uses=0;
    add('sys',L('جرّب بنفسك: اخدش الكود، وبعدين دوس "ابعت الكود". ده مثال توضيحي، مش نظام حقيقي.','Try it: scratch the code, then press "Send code". This is an illustrative demo, not a live system.'));
    document.getElementById('hint').style.opacity=1;
  };
  window.__demoReset();
  document.getElementById('b-send').addEventListener('click',function(){
    if(state==='locked'){add('me','SND-7K2P-48Q9');add('sys bad','<b>'+L('الكود ده اتقفل بعد إرجاع العبوة.','This code was locked after the container was returned.')+'</b><br>'+L('مشكوك فيه. متستخدمش المنتج، وفريق القرية هيتابع.','Suspicious. Do not use the product; the village team will follow up.'));return}
    if(!scratched){add('sys',L('اخدش الملصق الأول عشان تشوف الكود.','Scratch the sticker first to see the code.'));return}
    add('me','SND-7K2P-48Q9');uses++;
    if(uses===1){add('sys ok','<b>'+L('✔ أصلي','✔ Genuine')+'</b><br>'+L('الكود اتفحص لأول مرة.','Code checked for the first time.'));state='checked'}
    else{add('sys bad','<b>'+L('⚠ مشكوك فيه','⚠ Suspicious')+'</b><br>'+L('الكود ده اتبعت قبل كده. الأفضل ما تستخدمش المنتج، ويتبلّغ فريق القرية.','This code was already sent. Better not use the product; the village team gets alerted.'))}
  });
  document.getElementById('b-ret').addEventListener('click',function(){
    if(state!=='checked'){add('sys',L('اتأكد الأول إن المنتج أصلي بإرسال الكود.','First send the code to check the product.'));return}
    add('sys',L('المحل: العبوة مغسولة ومخرومة، تمام.','Shop: container is rinsed and punctured, OK.'));
    add('sys ok','<b>'+L('<img class="emo" src="emoji/1f512.svg" alt=""> الكود اتقفل','<img class="emo" src="emoji/1f512.svg" alt=""> Code locked')+'</b><br>'+L('العبوة اتسجلت كمرجّعة. خصمك اتسجل.','Container recorded as returned. Your discount is recorded.'));state='locked';
  });
  document.getElementById('b-rst').addEventListener('click',function(){window.__demoReset()});
}
})();
