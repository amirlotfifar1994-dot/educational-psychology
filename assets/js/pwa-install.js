/* install prompt + service worker registration */
(function(){
 if(window.__pwaI)return;window.__pwaI=1;
 if('serviceWorker' in navigator&&location.protocol.indexOf('http')===0){addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){})})}
 var standalone=(window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone;
 if(standalone)return;
 try{if(+localStorage.pwaDismiss>Date.now())return}catch(e){}
 var dp=null,ios=/iphone|ipad|ipod/i.test(navigator.userAgent),box=null;
 function css(){var s=document.createElement('style');s.textContent='#pwa-i{position:fixed;left:14px;bottom:14px;z-index:95;display:flex;align-items:center;gap:4px;background:#1d1a3f;color:#fff;border-radius:99px;box-shadow:0 10px 28px -10px #000a;font:600 13px/1 Vazirmatn,system-ui,sans-serif;direction:rtl;animation:pwaIn .5s both}#pwa-i button{font:inherit;color:inherit;background:none;border:0;cursor:pointer;padding:11px 14px}#pwa-i .x{padding:11px 11px 11px 4px;opacity:.6}#pwa-s{position:fixed;inset:0;z-index:99;background:#0008;display:grid;place-items:end center;direction:rtl}#pwa-s div{background:#fff;color:#1b1840;max-width:420px;width:100%;margin:0 auto;border-radius:20px 20px 0 0;padding:20px 22px 26px;font:15px/1.9 Vazirmatn,system-ui,sans-serif}#pwa-s b{font-size:17px}#pwa-s button{margin-top:10px;font:inherit;background:#5f3dc4;color:#fff;border:0;border-radius:99px;padding:8px 22px;cursor:pointer}@keyframes pwaIn{from{transform:translateY(30px);opacity:0}to{transform:none;opacity:1}}@media(prefers-reduced-motion:reduce){#pwa-i{animation:none}}';document.head.appendChild(s)}
 function show(){if(box||!document.body)return;css();box=document.createElement('div');box.id='pwa-i';box.innerHTML='<button type="button" class="go">📲 نصب برنامه</button><button type="button" class="x" aria-label="بستن">✕</button>';document.body.appendChild(box);
  box.querySelector('.x').onclick=function(){try{localStorage.pwaDismiss=Date.now()+7*864e5}catch(e){}hide()};
  box.querySelector('.go').onclick=function(){
   if(dp){dp.prompt();dp.userChoice.then(function(){dp=null;hide()})}
   else if(ios){var s=document.createElement('div');s.id='pwa-s';s.innerHTML='<div><b>نصب روی آیفون / آیپد</b><br>۱) در Safari دکمهٔ «اشتراک‌گذاری» (مربع با فلش رو به بالا) را بزنید.<br>۲) «Add to Home Screen» (افزودن به صفحهٔ اصلی) را انتخاب کنید.<br>۳) «Add» را بزنید؛ برنامه بدون مرورگر و آفلاین باز می‌شود.<br><button type="button">فهمیدم</button></div>';s.onclick=function(e){if(e.target===s||e.target.tagName==='BUTTON')s.remove()};document.body.appendChild(s)}}}
 function hide(){if(box){box.remove();box=null}}
 addEventListener('beforeinstallprompt',function(e){e.preventDefault();dp=e;if(document.readyState!=='loading')show();else addEventListener('DOMContentLoaded',show)});
 addEventListener('appinstalled',hide);
 if(ios)setTimeout(show,3500);
})();
