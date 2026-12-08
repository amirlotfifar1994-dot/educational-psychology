
const index=[...document.querySelectorAll(".text-page")].map(el=>el.querySelector(".text-content").textContent);
const root=document.documentElement, sidebar=document.querySelector('#sidebar'), menu=document.querySelector('#menu'), theme=document.querySelector('#theme'), nav=document.querySelector('#nav'), query=document.querySelector('#query'), matches=document.querySelector('#matches'), results=document.querySelector('#results'), count=document.querySelector('#count');
const fa=n=>n.toLocaleString('fa-IR');
function setTheme(dark){root.dataset.theme=dark?'dark':'light';theme.textContent=dark?'حالت روشن':'حالت تاریک';theme.setAttribute('aria-pressed',dark);}
let saved;try{saved=localStorage.getItem('learning-theme')}catch{}
setTheme(saved?saved==='dark':matchMedia('(prefers-color-scheme: dark)').matches);
theme.addEventListener('click',()=>{const dark=root.dataset.theme!=='dark';setTheme(dark);try{localStorage.setItem('learning-theme',dark?'dark':'light')}catch{}});
function openMenu(open){sidebar.classList.toggle('open',open);menu.setAttribute('aria-expanded',open);}
menu.addEventListener('click',()=>openMenu(!sidebar.classList.contains('open')));
sidebar.addEventListener('click',e=>{if(e.target.closest('a'))openMenu(false);});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&sidebar.classList.contains('open')){openMenu(false);menu.focus();}});
document.querySelector('#jump').addEventListener('submit',e=>{e.preventDefault();location.hash='p'+document.querySelector('#page-number').valueAsNumber;});
function syncPage(){const hit=location.hash.match(/^#p(\d+)(?:-t\d+)?$/);if(!hit)return;document.querySelector('#page-number').value=hit[1];nav.querySelectorAll('.active').forEach(a=>a.classList.remove('active'));nav.querySelectorAll('a[href="#p'+hit[1]+'"]').forEach(a=>a.classList.add('active'));}
addEventListener('hashchange',syncPage);syncPage();
document.querySelectorAll('.embedded-figure img').forEach(img=>{img.classList.add('zoom');img.parentElement.addEventListener('click',()=>img.classList.toggle('zoomed'));});
const norm=s=>s.toLowerCase().normalize('NFKC').replace(/[يى]/g,'ی').replace(/ك/g,'ک').replace(/[\u064b-\u065f\u0670]/g,'').replace(/[\u200c\u200d]/g,'').replace(/[۰-۹٠-٩]/g,c=>String(c.charCodeAt(0)%16)).replace(/\s+/g,' ').trim();
const searchable=index.map(t=>norm(t).replace(/\s/g,""));
const titles=[...sidebar.querySelectorAll('nav details a'),...document.querySelectorAll('.keys a')].map(a=>[a.hash,a.querySelector('span,mark').textContent]);
query.addEventListener('input',()=>{const value=norm(query.value);matches.hidden=!value;nav.hidden=!!value;results.replaceChildren();if(!value)return;const terms=value.split(' ');const hits=titles.filter(([,t])=>terms.every(w=>norm(t).includes(w)));const pageHits=searchable.flatMap((text,i)=>text.includes(value.replace(/\s/g,"")) || terms.every(w=>text.includes(w))?[i+1]:[]);function add(hash,label){const a=document.createElement('a');a.href=hash;a.textContent=label;a.className='result';results.append(a);}hits.forEach(([hash,title])=>add(hash,title+' · ص '+fa(Number(hash.slice(2).split("-")[0]))));pageHits.forEach(p=>add('#p'+p,'صفحهٔ '+fa(p)));count.textContent=hits.length||pageHits.length?fa(hits.length)+' عنوان، '+fa(pageHits.length)+' صفحه':'نتیجه‌ای یافت نشد';});
const bar=document.querySelector('.progress');let queued=false;function progress(){const h=document.documentElement.scrollHeight-innerHeight;bar.style.width=(h>0?scrollY/h*100:0)+'%';queued=false;}addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(progress);}},{passive:true});addEventListener('resize',progress);progress();

const dlg=document.querySelector('#study-dialog'), dlgBody=document.querySelector('#dialog-content'), dlgTitle=document.querySelector('#dialog-title'), dlgPage=document.querySelector('#dialog-page'), prevStudy=document.querySelector('#prev-study'), nextStudy=document.querySelector('#next-study');
let currentCard=null, currentBody=null, restoreFocus=null;
function restoreBody(){
 if(currentCard&&currentBody)currentCard.append(currentBody);
 currentCard=null;currentBody=null;
}
function showStudy(){
 const match=location.hash.match(/^#p([1-9]\d*)(?:-t\d+)?$/);
 if(!match){if(dlg.open)dlg.close();return;}
 const number=Number(match[1]);const card=document.getElementById('p'+number);if(!card)return;
 const newDialog=!dlg.open;
 if(newDialog)restoreFocus=document.activeElement;
 if(currentCard!==card){
  restoreBody();currentCard=card;currentBody=card.querySelector('.text-content');
  dlgBody.append(currentBody);
 }
 dlgTitle.textContent=card.querySelector('.card-face h3').textContent;
 dlgPage.textContent='صفحهٔ '+fa(number)+' از '+fa(126);
 prevStudy.hidden=number===1;nextStudy.hidden=number===126;
 prevStudy.href='#p'+(number-1);nextStudy.href='#p'+(number+1);
 if(newDialog)dlg.showModal();
 dlgBody.scrollTop=0;
 const anchor=document.getElementById(location.hash.slice(1));
 if(anchor&&dlgBody.contains(anchor))anchor.scrollIntoView({block:'start'});
}
function leaveStudy(){
 const openCard=currentCard;
 if(location.hash.match(/^#p\d+(?:-t\d+)?$/)){
  const section=openCard?.closest('.chapter')?.id??'source-title';
  __hs('replaceState',history.state,'','#'+section);
 }
 restoreBody();
 const focus=restoreFocus?.closest('.read-card, #jump button, #sidebar a, [data-example-link]')?restoreFocus:openCard?.querySelector('.read-card');
 restoreFocus=null;
 focus?.focus({preventScroll:true});
}
document.querySelector('#close-study').addEventListener('click',()=>dlg.close());
dlg.addEventListener('close',leaveStudy);
dlg.addEventListener('click',e=>{if(e.target===dlg){const r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close();}});
addEventListener('hashchange',showStudy);
showStudy();

const visuals={"79": "assets/img/0d30f2ea133c.webp", "83": "assets/img/53d84b52291a.webp", "92": "assets/img/afc55c5625e1.webp", "100": "assets/img/9bb2219257e8.webp", "14": "assets/img/5d467c8249a3.webp", "27": "assets/img/49d07c3157bc.webp", "54": "assets/img/f843f9045b3f.webp", "71": "assets/img/fcb0c3a5e554.webp"};
function useArt(){
 document.querySelectorAll('img[data-art]').forEach(image=>{
  const source=visuals[image.dataset.art];
  if(source&&!image.getAttribute('src'))image.src=source;
 });
}
useArt();
document.querySelectorAll('[data-example-link]').forEach(link=>{
 link.addEventListener('click',event=>{
  if(event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
  event.preventDefault();
  if(location.hash!==link.hash)__hs('pushState',history.state,'',link.hash);
  syncPage();showStudy();
  const target=document.getElementById('ex-'+link.dataset.exampleLink);
  if(target&&dlgBody.contains(target)){
   dlgTitle.textContent=target.textContent;
   target.closest('figure').scrollIntoView({block:'start'});
  }
 });
});
