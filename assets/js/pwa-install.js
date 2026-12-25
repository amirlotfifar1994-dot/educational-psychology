/* install popup + service worker registration */
(function(){
 if(window.__pwaI)return;window.__pwaI=1;
 if('serviceWorker' in navigator&&location.protocol.indexOf('http')===0){addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){})})}
 document.querySelectorAll('link[rel~="icon"],link[rel="apple-touch-icon"]').forEach(function(l){l.remove()});
 ['icon','apple-touch-icon'].forEach(function(r){var l=document.createElement('link');l.rel=r;l.href='assets/icons/icon-192.png';document.head.appendChild(l)});
 if((window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone)return;
 var dp=null,btn=null,pop=null,timer=0,ua=navigator.userAgent,ios=/iphone|ipad|ipod/i.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1),android=/android/i.test(ua);
 /* apps such as Telegram and Bale show pages in their own browser, which can not install anything */
 var inapp=!!(window.TelegramWebview||window.TelegramWebviewProxy)||/; wv\)|Telegram|Instagram|FBA[NV]/i.test(ua)||(ios&&!/Safari\//.test(ua)),want=/[?&]install=1/.test(location.search),PAGE=location.origin+location.pathname+'?install=1';
 var IC='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7.500 11l4.500 4.500 4.500-4.500M5 20h14"/></svg>';
 var CSS='#pwa-h{all:unset;box-sizing:border-box;margin-inline:auto 0;display:flex;align-items:center;gap:7px;height:46px;padding:0 14px 0 17px;border-radius:99px;background:var(--ap-c,#4b3fc4);color:var(--ap-on,#fff);font:700 14px/1 Vazirmatn,system-ui,sans-serif;cursor:pointer;-webkit-tap-highlight-color:transparent}'
 +'#pwa-h svg{width:20px;height:20px;flex:none;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}'
 +'#pwa-p{position:fixed;inset:auto 0 calc(76px + 12px + env(safe-area-inset-bottom)) 0;margin:0 auto;z-index:85;box-sizing:border-box;width:min(400px,calc(100vw - 24px));max-height:calc(100vh - 110px);max-height:calc(100dvh - 110px);overflow:auto;border:0;padding:18px;border-radius:24px;background:var(--ap-card,#fff);color:var(--ap-ink,#1a1c3b);box-shadow:0 0 0 1px var(--ap-line,#d3d9ea),0 24px 60px -18px #0b0d2a99;direction:rtl;text-align:right;font:14px/1.8 Vazirmatn,system-ui,sans-serif}'
 +'#pwa-p[open]{animation:pwaIn .35s cubic-bezier(.2,.8,.3,1)}#pwa-p::backdrop{background:#0b0d2a80}'
 +'#pwa-p .pt>div{flex:1;min-width:0}#pwa-p .pt{display:flex;align-items:center;gap:14px}#pwa-p img{width:60px;height:60px;border-radius:15px;flex:none;display:block}#pwa-p h2{all:unset;display:block;font-size:17px;font-weight:700;line-height:1.6}#pwa-p p{margin:0;color:var(--ap-mute,#5b6080)}'
 +'#pwa-p ol{list-style:none;counter-reset:a;margin:16px 0 0;padding:0;display:grid;gap:10px}#pwa-p li{counter-increment:a;display:flex;gap:10px;margin:0}#pwa-p li::before{content:counter(a,persian);flex:none;width:26px;height:26px;border-radius:50%;background:var(--ap-soft,#f1f4fb);color:var(--ap-c,#4b3fc4);font-weight:700;display:grid;place-items:center;line-height:1}'
 +'#pwa-p .pb{display:flex;gap:10px;margin-top:18px}#pwa-p button{all:unset;box-sizing:border-box;flex:1;height:48px;border-radius:14px;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:15px;cursor:pointer;background:var(--ap-soft,#f1f4fb);color:var(--ap-ink,#1a1c3b)}#pwa-p button.px{flex:none;width:40px;height:40px;margin:-6px auto auto -6px;font-size:14px;background:none;color:var(--ap-mute,#5b6080)}#pwa-p button.ok{flex:2;background:var(--ap-c,#4b3fc4);color:var(--ap-on,#fff)}'
 +':is(#pwa-h,#pwa-p button):focus-visible{outline:3px solid var(--ap-c,#4b3fc4);outline-offset:3px}:is(#pwa-h,#pwa-p button):active{transform:scale(.97)}'
 +'@media(min-width:900px){#pwa-p{inset:auto auto 104px 24px;margin:0}#pwa-p:modal{inset:0;margin:auto;height:fit-content}}'
 +'@keyframes pwaIn{from{transform:translateY(28px);opacity:0}to{transform:none;opacity:1}}@media(prefers-reduced-motion:reduce){#pwa-p[open]{animation:none}}@media print{#pwa-h,#pwa-p{display:none!important}}';
 function steps(){
  if(ios)return (inapp?['دکمهٔ «کپی لینک» را بزنید و لینک را در Safari باز کنید.']:[]).concat(['در Safari، دکمهٔ اشتراک‌گذاری (مربع با فلش رو به بالا) را بزنید.','«Add to Home Screen» و بعد «Add» را بزنید.']);
  if(android)return toChrome()?['دکمهٔ «باز کردن در Chrome» را بزنید.','آنجا «نصب» را بزنید. اگر Chrome باز نشد، لینک را کپی کنید و خودتان در آن باز کنید.']:['منوی سه‌نقطهٔ بالای صفحه را بزنید.','«نصب برنامه» یا «افزودن به صفحهٔ اصلی» را انتخاب کنید.'];
  return ['صفحه را در Chrome یا Edge باز کنید.','آیکون نصب را در انتهای نوار آدرس بزنید، یا گزینهٔ نصب را از منوی مرورگر پیدا کنید.','«Install» یا «نصب» را بزنید.']}
 function toChrome(){return android&&(inapp||!want)}
 function chrome(){location.href='intent://'+PAGE.replace(/^https?:\/\//,'')+'#Intent;scheme='+location.protocol.slice(0,-1)+';action=android.intent.action.VIEW;package=com.android.chrome;end'}
 function copy(b){
  function ok(){b.textContent='کپی شد'}
  function old(){var i=document.createElement('textarea');i.value=PAGE;i.style.cssText='position:fixed;opacity:0';b.parentNode.appendChild(i);i.select();var y=false;try{y=document.execCommand('copy')}catch(e){}i.remove();if(y)ok();else b.textContent='کپی نشد'}
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(PAGE).then(ok,old);else old()}
 function ask(){var p=dp;dp=null;p.prompt();p.userChoice.then(function(r){if(r&&r.outcome==='accepted')gone();else snooze()})}
 function snooze(){try{localStorage.pwaDismiss=Date.now()+14*864e5}catch(e){}}
 function snoozed(){try{return +localStorage.pwaDismiss>Date.now()}catch(e){return false}}
 /* the reader asked: modal. it came up by itself: a card that does not block the page */
 function open(asked){
  clearTimeout(timer);if(pop)pop.remove();
  var can=!!dp,d=pop=document.createElement('dialog');d.id='pwa-p';d.setAttribute('aria-labelledby','pwa-t');
  d.innerHTML='<div class="pt"><img src="assets/icons/icon-192.png" alt="" width="60" height="60"><div><h2 id="pwa-t">نصب ذهن‌نگار</h2><p>'+(can?'درس‌ها با یک لمس باز می‌شوند، تمام‌صفحه و حتی بدون اینترنت.':inapp?'این مرورگر داخلی اجازهٔ نصب ندارد. یک قدم بیشتر لازم است:':'با این چند قدم، به صفحهٔ اصلی دستگاه اضافه می‌شود.')+'</p></div><button type="button" class="no px" aria-label="بستن">✕</button></div>'
   +(can?'':'<ol>'+steps().map(function(s){return '<li><span>'+s+'</span></li>'}).join('')+'</ol>')
   +'<div class="pb">'+(can?'<button type="button" class="ok">نصب</button><button type="button" class="no">بعداً</button>':toChrome()?'<button type="button" class="ok go">باز کردن در Chrome</button><button type="button" class="cp">کپی لینک</button>':ios&&inapp?'<button type="button" class="ok cp">کپی لینک</button><button type="button" class="no">بعداً</button>':'<button type="button" class="no ok">فهمیدم</button>')+'</div>';
  d.addEventListener('close',function(){d.remove();if(pop===d)pop=null});
  d.addEventListener('cancel',snooze);
  d.onclick=function(e){
   if(e.target===d){var r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();return}
   var b=e.target.closest('button');if(!b)return;
   if(b.classList.contains('no')){snooze();d.close();return}
   if(b.classList.contains('go')){chrome();return}
   if(b.classList.contains('cp')){copy(b);return}
   d.close();if(dp)ask()};
  document.body.appendChild(d);if(asked)d.showModal();else{var f=document.activeElement;d.show();if(f&&f!==document.body)f.focus({preventScroll:true});else if(document.activeElement)document.activeElement.blur()}}
 function gone(){if(pop)pop.close();if(btn){btn.remove();btn=null}}
 /* only the home page offers installing; lesson pages stay free of popups */
 function home(){var tm=document.querySelector('.bar>#tm');if(!tm||btn)return;
  var s=document.createElement('style');s.textContent=CSS;document.head.appendChild(s);
  btn=document.createElement('button');btn.type='button';btn.id='pwa-h';btn.setAttribute('aria-label','نصب برنامه');btn.innerHTML=IC+'<span>نصب</span>';btn.onclick=function(){if(dp)ask();else open(true)};tm.before(btn)}
 function auto(){if(!btn||(pop&&pop.open&&!want)||(snoozed()&&!want))return;clearTimeout(timer);timer=setTimeout(function(){if(btn&&(want||(!(pop&&pop.open)&&!snoozed())))open(want)},want?(dp?0:4000):2500)}
 function ready(f){if(document.readyState!=='loading')f();else addEventListener('DOMContentLoaded',f)}
 ready(function(){home();if(ios||inapp||want)auto()});
 addEventListener('beforeinstallprompt',function(e){e.preventDefault();dp=e;ready(function(){home();auto()})});
 addEventListener('appinstalled',gone);
})();
