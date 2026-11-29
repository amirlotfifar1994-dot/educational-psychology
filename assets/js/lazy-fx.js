(function(){
 var de=document.documentElement;de.classList.add('lz-on');
 function ok(i){i.classList.add('lz-in')}
 function fx(i){
  if(i.dataset.lz)return;i.dataset.lz='1';
  if(i.complete&&i.naturalWidth){ok(i);return}
  i.addEventListener('load',function(){ok(i)},{once:true});
  i.addEventListener('error',function(){ok(i)},{once:true});
 }
 [].forEach.call(document.images,fx);
 try{new MutationObserver(function(ms){ms.forEach(function(m){m.addedNodes.forEach(function(n){
  if(n.nodeType!==1)return;if(n.tagName==='IMG')fx(n);else if(n.querySelectorAll)n.querySelectorAll('img').forEach(fx)})})}).observe(de,{childList:true,subtree:true})}catch(e){}
 /* safety: never leave an image invisible */
 setTimeout(function(){[].forEach.call(document.images,function(i){if(i.complete)ok(i)})},4000);
 /* offline cache (service worker) */
 if('serviceWorker' in navigator&&location.protocol.indexOf('http')===0){addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){})})}
})();
