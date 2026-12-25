/* install button + service worker registration */
(function(){
 if(window.__pwaI)return;window.__pwaI=1;
 if('serviceWorker' in navigator&&location.protocol.indexOf('http')===0){addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){})})}
 document.querySelectorAll('link[rel~="icon"],link[rel="apple-touch-icon"]').forEach(function(l){l.remove()});
 ['icon','apple-touch-icon'].forEach(function(r){var l=document.createElement('link');l.rel=r;l.href='assets/icons/icon-192.png';document.head.appendChild(l)});
 var standalone=(window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone;
 if(standalone)return;
 var dp=null,home=null,ua=navigator.userAgent,ios=/iphone|ipad|ipod/i.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1),android=/android/i.test(ua);
 var IC='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7.500 11l4.500 4.500 4.500-4.500M5 20h14"/></svg>';
 function css(){if(document.getElementById('pwa-c'))return;var s=document.createElement('style');s.id='pwa-c';s.textContent='.bar>#pwa-h{margin-inline:auto 0}#pwa-h svg{width:22px;height:22px;flex:none}#pwa-s{border:0;padding:20px 22px calc(24px + env(safe-area-inset-bottom));margin:auto auto 0;width:100%;max-width:440px;box-sizing:border-box;border-radius:20px 20px 0 0;background:var(--ap-card,#fff);color:var(--ap-ink,#1b1840);direction:rtl;font:15px/1.9 Vazirmatn,system-ui,sans-serif}#pwa-s::backdrop{background:#0008}#pwa-s h2{all:unset;display:block;font-size:18px;font-weight:700}#pwa-s ol{margin:8px 0;padding-inline-start:22px}#pwa-s p{margin:8px 0}#pwa-s button{all:unset;box-sizing:border-box;margin-top:8px;min-height:44px;padding:8px 24px;border-radius:99px;background:#4b3fc4;color:#fff;font-weight:600;cursor:pointer}#pwa-s button:focus-visible{outline:3px solid currentColor;outline-offset:2px}@media print{#pwa-h{display:none!important}}';document.head.appendChild(s)}
 function help(){
  var li=ios?['در Safari دکمهٔ «اشتراک‌گذاری» (مربع با فلش رو به بالا) را بزنید.','«Add to Home Screen» (افزودن به صفحهٔ اصلی) را انتخاب کنید.','«Add» را بزنید.']
   :android?['صفحه را در Chrome باز کنید؛ مرورگر داخل تلگرام یا اینستاگرام نصب ندارد.','منوی سه‌نقطهٔ بالای صفحه را بزنید.','«نصب برنامه» یا «افزودن به صفحهٔ اصلی» را انتخاب کنید.']
   :['صفحه را در Chrome یا Edge باز کنید.','آیکون نصب را در انتهای نوار آدرس بزنید. اگر نبود، از منوی مرورگر گزینهٔ نصب را پیدا کنید.','«نصب» یا «Install» را بزنید.'];
  css();var d=document.createElement('dialog');d.id='pwa-s';d.setAttribute('aria-labelledby','pwa-t');
  d.innerHTML='<h2 id="pwa-t">نصب ذهن‌نگار</h2><ol><li>'+li.join('</li><li>')+'</li></ol><p>اگر قبلاً نصب کرده‌اید، از آیکون ذهن‌نگار در صفحهٔ اصلی دستگاه بازش کنید.</p><button type="button">فهمیدم</button>';
  d.onclick=function(e){if(e.target===d||e.target.tagName==='BUTTON')d.close()};d.addEventListener('close',function(){d.remove()});
  document.body.appendChild(d);d.showModal()}
 function go(){if(dp){var p=dp;dp=null;p.prompt();p.userChoice.then(function(r){if(r&&r.outcome==='accepted')gone()})}else help()}
 function gone(){if(home){home.remove();home=null}}
 /* home page: one icon in the header; other pages stay free of floating buttons */
 function header(){var tm=document.querySelector('.bar>#tm');if(!tm||home)return;css();home=document.createElement('button');home.type='button';home.id='pwa-h';home.className='rb';home.title='نصب برنامه';home.setAttribute('aria-label','نصب برنامه');home.innerHTML=IC;home.onclick=go;tm.before(home)}
 function ready(f){if(document.readyState!=='loading')f();else addEventListener('DOMContentLoaded',f)}
 ready(header);
 addEventListener('beforeinstallprompt',function(e){e.preventDefault();dp=e;ready(header)});
 addEventListener('appinstalled',gone);
})();
