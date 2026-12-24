/* Shared app layer: progress store, dock, session sheet. Loaded by every page after courses.js. */
(function(){
const C=window.COURSES||[],root=document.documentElement;
const fa=n=>String(n).replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]);
const J=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};
const W=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const P={brain:'M12 5a3 3 0 0 0-5.6-1.4A3.2 3.2 0 0 0 4 8a3.6 3.6 0 0 0-.6 6A3.5 3.5 0 0 0 7 19a2.8 2.8 0 0 0 5 .4zM12 5a3 3 0 0 1 5.6-1.4A3.2 3.2 0 0 1 20 8a3.6 3.6 0 0 1 .6 6A3.5 3.5 0 0 1 17 19a2.8 2.8 0 0 1-5 .4zM12 5v14.4M8 9.5c1 0 1.8.6 2 1.500M16 13c-1 0-1.800.6-2 1.500',bulb:'M9 18h6M10 21h4M12 3a6.500 6.500 0 0 0-4 11.600c.7.600 1 1.200 1 2V17h6v-.400c0-.800.300-1.400 1-2A6.500 6.500 0 0 0 12 3z',puzzle:'M10 4.500a2 2 0 1 1 4 0V6h4v4h1.500a2 2 0 1 1 0 4H18v5h-5v-1.500a2 2 0 1 0-4 0V19H5v-5h1.500a2 2 0 1 0 0-4H5V6h5z',home:'M4 11l8-7 8 7v8.500a.5.5 0 0 1-.5.500H15v-6H9v6H4.500a.5.5 0 0 1-.5-.5z',book:'M12 6.500C10 5 7 4.500 3.500 5v13.500c3.500-.5 6.500 0 8.500 1.500 2-1.500 5-2 8.500-1.500V5C17 4.500 14 5 12 6.500zM12 6.500V20',play:'M7 4.500v15l12-7.500z',quiz:'M9 11.500l2.500 2.500L20 5.500M20 12v6.500a1.500 1.500 0 0 1-1.500 1.500h-13A1.500 1.500 0 0 1 4 18.500v-13A1.500 1.500 0 0 1 5.500 4H15',list:'M9 6h11M9 12h11M9 18h11M4.500 6h.01M4.500 12h.01M4.500 18h.01',x:'M6 6l12 12M18 6L6 18',ok:'M5 12.500l4.500 4.500L19 7',moon:'M20 14.500A8.500 8.500 0 0 1 9.500 4 8.500 8.500 0 1 0 20 14.500z',sun:'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M5.300 18.700l1.400-1.400M17.300 6.700l1.400-1.400',deck:'M8 4.500h9A1.500 1.500 0 0 1 18.500 6v11.500M5 8h9.500A1.500 1.500 0 0 1 16 9.500v9A1.500 1.500 0 0 1 14.500 20H5a1.500 1.500 0 0 1-1.500-1.500v-9A1.500 1.500 0 0 1 5 8z',find:'M11 4.500a6.500 6.500 0 1 0 0 13 6.500 6.500 0 0 0 0-13zM16 16l4.500 4.500'};
const ic=n=>`<svg class="app-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[n]}"/></svg>`;

/* ---- store ---- */
const day=(o=0)=>{const d=new Date();d.setDate(d.getDate()+o);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
/* the Learning Disorders lesson already keeps its own list (0-based): share it instead of keeping two */
const done=id=>id==='ld'?J('ldRead',[]).map(n=>n+1):(J('app:done',{})[id]||[]);
const setDone=(id,n,on)=>{
 const own=id==='ld'&&document.querySelector(`[data-read="${n-1}"]`);
 if(own){if(done(id).includes(n)!==on)own.click()}
 else{const s=new Set(done(id));on?s.add(n):s.delete(n);if(id==='ld')W('ldRead',[...s].map(x=>x-1));else{const a=J('app:done',{});a[id]=[...s];W('app:done',a)}}
 document.dispatchEvent(new CustomEvent('app:done'));
};
const setTheme=t=>{
 window.AppTheme&&AppTheme.put(t);
 if(AppTheme.kind(root.dataset.theme)!==t){
  const b=document.querySelector(`.theme-opt[data-t="${t}"]`)||document.querySelector('#theme,#th');
  if(b)b.click();
  if(!root.dataset.theme||AppTheme.kind(root.dataset.theme)!==t)root.dataset.theme=t;
 }
 root.dataset.app=t;
};
window.App={C,fa,ic,J,W,day,done,setDone,setTheme};
root.dataset.app=window.AppTheme?AppTheme.get():'light';
/* a page's own theme button moves the shared choice too */
new MutationObserver(()=>{const t=AppTheme.kind(root.dataset.theme);if(t!==root.dataset.app){AppTheme.put(t);root.dataset.app=t}}).observe(root,{attributes:true,attributeFilter:['data-theme']});

/* ---- which page is this ---- */
const file=decodeURIComponent(location.pathname.split('/').pop()||'index.html');
const base=u=>u.split('#')[0];
const c=C.find(c=>c.read&&[c.read,c.learn,...c.more.map(m=>m[1])].some(u=>base(u)===file));
if(!c)return; /* home builds its own screen */
if(file==='Cognitive-Errors-Film.html')root.classList.add('app-film');
const secs=[...Array(c.sessions.length)].map((_,i)=>document.getElementById('s'+(i+1)));
const isRead=file===c.read,isLearn=file===c.learn,inPage=(isRead||isLearn)&&secs.some(Boolean);
/* page section number <-> course session number */
const map=n=>isLearn&&c.learnMap&&+Object.keys(c.learnMap).find(k=>c.learnMap[k]===n)||n;
const lh=(c,n)=>'#s'+(c.learnMap&&c.learnMap[n]||n);

/* ---- study minutes: only while the page is visible and in use ---- */
let act=Date.now();['pointerdown','keydown','scroll'].forEach(e=>addEventListener(e,()=>act=Date.now(),{passive:true}));
setInterval(()=>{if(document.hidden||Date.now()-act>120000)return;const d=J('app:days',{});d[day()]=(d[day()]||0)+20;const k=Object.keys(d).sort();while(k.length>60)delete d[k.shift()];W('app:days',d)},20000);

/* ---- remember where the reader is ---- */
let cur=0;
const remember=n=>{const a=J('app:last',{});a[c.id]={u:file,n:n||0,at:Date.now()};W('app:last',a)};
if(inPage){
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){cur=map(+e.target.id.slice(1));remember(cur)}}),{rootMargin:'-35% 0px -55% 0px'});
 secs.forEach(s=>s&&io.observe(s));
}

/* ---- end of session ---- */
const paint=()=>document.querySelectorAll('.app-end button').forEach(b=>{const on=done(c.id).includes(+b.dataset.n);b.setAttribute('aria-pressed',on);b.textContent=on?'✓ این جلسه را خوانده‌اید':'این جلسه را خواندم'});
if(inPage&&!(c.id==='ld'&&isLearn)){
 secs.forEach((s,i)=>{if(!s)return;const n=map(i+1),e=document.createElement('div');e.className='app-end app-'+c.id;
  e.innerHTML=`<button type="button" data-n="${n}"></button>${secs[i+1]?`<a href="#s${i+2}">برو به جلسهٔ ${fa(i+2)}</a>`:`<a href="${c.quiz}">برو به آزمون</a>`}`;
  e.firstChild.onclick=()=>setDone(c.id,n,!done(c.id).includes(n));s.appendChild(e)});
 paint();
}

/* ---- sheet ---- */
const sh=document.createElement('dialog');sh.className='app-sheet app-'+c.id;sh.setAttribute('aria-label','فهرست درس');
const draw=()=>{
 const d=done(c.id),st=sh.querySelector('.app-scroll')?.scrollTop||0;
 const list=c.sessions.map((t,i)=>{const n=i+1,link=inPage&&isRead?'#s'+n:(inPage?'':c.learn)+lh(c,n);
  return `<li><a href="${link}" class="${n===cur?'app-here':''}"><b>${fa(n)}</b><span>${t}</span></a><button type="button" class="app-ck" data-n="${n}" aria-pressed="${d.includes(n)}" aria-label="جلسهٔ ${fa(n)} را خواندم"><i>${ic('ok')}</i></button></li>`}).join('');
 sh.innerHTML=`<header><div><h2>${c.t}</h2><p>${fa(d.length)} جلسه از ${fa(c.sessions.length)} را خوانده‌اید</p></div><button type="button" class="app-tm" aria-label="${root.dataset.app==='dark'?'تم روشن':'تم تاریک'}">${ic(root.dataset.app==='dark'?'sun':'moon')}</button><button type="button" class="app-x" aria-label="بستن">${ic('x')}</button></header>
 <div class="app-scroll"><div class="app-tools"><a href="Daily-Review.html#${c.id}">مرور کارت‌ها</a>${c.more.map(m=>`<a href="${m[1]}" ${m[1]===file?'aria-current="page"':''}>${m[0]}</a>`).join('')}</div>
 <h3>جلسه‌ها</h3><ul class="app-ses">${list}</ul>
 <h3>درس‌های دیگر</h3><div class="app-tools">${C.filter(x=>x!==c&&x.read).map(x=>`<a href="${x.learn}">${x.t}</a>`).join('')}</div></div>`;
 sh.querySelector('.app-scroll').scrollTop=st;
};
sh.addEventListener('click',e=>{
 if(e.target===sh||e.target.closest('.app-x'))return sh.close();
 if(e.target.closest('.app-tm')){setTheme(root.dataset.app==='dark'?'light':'dark');return draw()}
 const k=e.target.closest('.app-ck');if(k){const n=+k.dataset.n;setDone(c.id,n,!done(c.id).includes(n));draw();return sh.querySelector(`.app-ck[data-n="${n}"]`).focus()}
 if(e.target.closest('a'))sh.close();
});
document.body.appendChild(sh);
const open=()=>{draw();sh.showModal();sh.querySelector('.app-here')?.scrollIntoView({block:'center'})};
document.addEventListener('app:done',paint);

/* ---- dock ---- */
if(document.querySelector('#hero .spk')||file==='Skinner-Critique-Tribunal.html'||/Book-Summary/.test(file))return; /* these pages have their own bottom bar and home button */
if(file==='Learning-Theories-World.html'||file==='Skinner-Critique-Course.html'){ /* same, but without a way home */
 const add=(box,cls,before)=>{if(!box)return;const h=document.createElement('a');h.className=cls;h.href='index.html';h.setAttribute('aria-label','خانه');h.innerHTML=ic('home').replace('<svg','<svg width="20" height="20"');h.style.cssText='display:grid;place-items:center;color:inherit';box.insertBefore(h,before||null)};
 add(document.querySelector('.tb .in')||document.querySelector('.bar .in'),'ib');const g=document.querySelector('.gtop');add(g,'gico',g&&g.lastElementChild);return;
}
/* a div: several pages style the bare nav element */
const dk=document.createElement('div');dk.className='app-dock app-'+c.id;dk.setAttribute('role','navigation');dk.setAttribute('aria-label','بخش‌های برنامه');
const quizOn=()=>isLearn&&location.hash==='#quiz';
const tabs=()=>{const t=[['index.html','home','خانه',0],[c.read,'book','جزوه',isRead],[c.learn,'play','درس متحرک',isLearn&&!quizOn()],[c.quiz,'quiz','آزمون',quizOn()]];
 dk.innerHTML=t.map(([u,i,l,on])=>`<a href="${u}" class="${on?'app-on':''}" ${on?'aria-current="page"':''}>${ic(i)}<span>${l}</span></a>`).join('')+`<button type="button" class="${isRead||isLearn?'':'app-on'}" aria-haspopup="dialog">${ic('list')}<span>جلسه‌ها</span></button>`};
tabs();addEventListener('hashchange',tabs);
dk.addEventListener('click',e=>{
 if(e.target.closest('button'))return open();
 const a=e.target.closest('a');if(!a)return;const u=a.getAttribute('href');
 if(u===file){e.preventDefault();history.replaceState(null,'',file);scrollTo({top:0,behavior:'smooth'});return tabs()}
 /* same session when switching between notes and lesson */
 if((u===c.read||u===c.learn)&&cur)a.href=u+(u===c.learn?lh(c,cur):'#s'+cur)
});
document.body.appendChild(dk);document.body.classList.add('app-has-dock');
let y=scrollY;addEventListener('scroll',()=>{const n=scrollY,d=n-y;if(Math.abs(d)<12)return;dk.classList.toggle('app-off',d>0&&n>160&&n+innerHeight<root.scrollHeight-120);y=n},{passive:true});
})();
