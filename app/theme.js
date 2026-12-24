/* One light/dark choice shared by every page. Must run in <head>, before the page's own scripts. */
(function(){
 var L;try{L=localStorage;L.getItem('x')}catch(e){return}
 var KEYS=['ldTheme','cogTheme','lrnTheme','ceTheme','cfTheme','tw-t','sk-t','disorders-theme','cognitive-theme','learning-theme'];
 var DARK={dark:1,midnight:1};
 var kind=function(t){return DARK[t]?'dark':'light'};
 var put=function(t){
  L.setItem('app:theme',t);
  KEYS.forEach(function(k){L.setItem(k,t)});
  var n=L.getItem('learning-theme2'); /* the readers also offer named palettes: keep one that already matches */
  if(!n||kind(n)!==t)L.setItem('learning-theme2',t);
 };
 var t=L.getItem('app:theme')||L.getItem('ldTheme')||L.getItem('cogTheme')||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');
 try{put(kind(t))}catch(e){}
 window.AppTheme={kind:kind,put:put,get:function(){return L.getItem('app:theme')||'light'}};
})();
