
(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const fa=n=>String(n).replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]).replace('.','٫');
const sv=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}},gt=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const gById=Object.fromEntries(GROUPS.map(g=>[g.id,g]));
const pBy=Object.fromEntries(PAT.map(p=>[p.n,p]));
/* theme */
const root=document.documentElement,tb=$('#theme');
function setTheme(t){root.dataset.theme=t;tb.textContent=t==='light'?'☀️':'🌙';sv('ceTheme',t)}
setTheme(gt('ceTheme')||'dark');tb.onclick=()=>setTheme(root.dataset.theme==='light'?'dark':'light');
/* scroll */
const bar=$('#bar'),topb=$('#top'),nv=$('#nav');let last=scrollY,tick=false;
addEventListener('scroll',()=>{const h=document.documentElement;bar.style.width=(scrollY/(h.scrollHeight-innerHeight)*100)+'%';topb.classList.toggle('show',scrollY>700);
 if(tick)return;tick=true;requestAnimationFrame(()=>{const y=scrollY,d=y-last;if(y<80)nv.classList.remove('hide');else if(d>6)nv.classList.add('hide');else if(d<-6)nv.classList.remove('hide');if(Math.abs(d)>6)last=y;tick=false})},{passive:true});
topb.onclick=()=>scrollTo({top:0});
const links=$$('nav .n2 a');
const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){links.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id));const a=$('nav a.on');if(a){const c=a.parentElement,r=a.getBoundingClientRect(),cr=c.getBoundingClientRect();c.scrollBy({left:r.left+r.width/2-(cr.left+cr.width/2),behavior:'smooth'})}}}),{rootMargin:'-45% 0px -50% 0px'});
$$('section.sec').forEach(s=>spy.observe(s));
const rv=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');rv.unobserve(e.target)}}),{threshold:.08});
$$('.reveal').forEach(e=>rv.observe(e));
$$('[data-n]').forEach(e=>{const n=+e.dataset.n;let i=0;const t=setInterval(()=>{i++;e.textContent=fa(i);if(i>=n)clearInterval(t)},60)});
/* hero net */
(()=>{const cv=$('#net'),cx=cv.getContext('2d');let W,H,Pt=[],m={x:-999,y:-999},on=true;const d=devicePixelRatio||1;
const rs=()=>{W=cv.width=cv.offsetWidth*d;H=cv.height=cv.offsetHeight*d;Pt=Array.from({length:Math.min(80,Math.floor(W/d/14))},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.5*d,vy:(Math.random()-.5)*.5*d}))};rs();addEventListener('resize',rs);
cv.parentElement.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();m.x=(e.clientX-r.left)*d;m.y=(e.clientY-r.top)*d});
new IntersectionObserver(x=>on=x[0].isIntersecting).observe(cv);
(function f(){if(!on){requestAnimationFrame(f);return}cx.clearRect(0,0,W,H);const D=150*d;
Pt.forEach(p=>{p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;const dx=p.x-m.x,dy=p.y-m.y,q=Math.hypot(dx,dy);if(q<140*d){p.x+=dx/q*1.6;p.y+=dy/q*1.6}});
for(let i=0;i<Pt.length;i++){for(let j=i+1;j<Pt.length;j++){const q=Math.hypot(Pt[i].x-Pt[j].x,Pt[i].y-Pt[j].y);if(q<D){cx.strokeStyle=`rgba(124,92,255,${(1-q/D)*.5})`;cx.lineWidth=d;cx.beginPath();cx.moveTo(Pt[i].x,Pt[i].y);cx.lineTo(Pt[j].x,Pt[j].y);cx.stroke()}}
cx.fillStyle=i%3?'#22d3ee':'#ff6bb5';cx.beginPath();cx.arc(Pt[i].x,Pt[i].y,2*d,0,7);cx.fill()}requestAnimationFrame(f)})()})();

/* seen / progress */
let seen=new Set();try{seen=new Set(JSON.parse(gt('ceSeen')||'[]'))}catch(e){}
function markSeen(n){if(seen.has(n))return;seen.add(n);sv('ceSeen',JSON.stringify([...seen]));prog();const c=$(`.pc[data-n="${n}"]`);if(c)c.classList.add('seen')}
function prog(){$('#prog').textContent=fa(seen.size)+' از '+fa(PAT.length)+' دیده‌شده'}prog();

/* intro widget */
(()=>{const box=$('#ow');let score=0,done=0;OBS.forEach(([s,isObs,why],i)=>{const d=document.createElement('div');d.className='it';d.innerHTML=`<span>«${s}»</span><span class="btns" style="margin:0"><button class="btn" data-a="1">مشاهده</button><button class="btn" data-a="0">تفسیر</button></span><span class="fb"></span>`;
$$('button',d).forEach(b=>b.onclick=()=>{if(d.dataset.done)return;d.dataset.done=1;const ok=+b.dataset.a===isObs;d.classList.add(ok?'ok':'no');$('.fb',d).textContent=(ok?'✔ ':'✖ ')+why;if(ok)score++;done++;$$('button',d).forEach(x=>x.disabled=true);if(done===OBS.length){const s=$('#owS');s.style.display='';s.textContent=`نتیجه: ${fa(score)} از ${fa(OBS.length)}. هر وقت مشاهده را از تفسیر جدا کنی، مرحلهٔ اول بازبینی انجام شده است.`}});box.appendChild(d)})})();

/* filters + cards */
const F={fam:0,g:0,q:'',st:'all'};
const norm=s=>s.toLowerCase().replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/[‌]/g,' ');
function renderFilters(){const fb=$('#fams');fb.innerHTML='';[[0,'همه'],[1,FAMS[1]],[2,FAMS[2]]].forEach(([k,n])=>{const b=document.createElement('button');b.className='btn'+(F.fam===k?' on':'');b.textContent=n;b.onclick=()=>{F.fam=k;F.g=0;renderFilters();renderCards()};fb.appendChild(b)});
 const sb=$('#sts');sb.innerHTML='';[['all','همه'],['todo','ندیده'],['done','دیده‌شده']].forEach(([k,n])=>{const b=document.createElement('button');b.className='btn'+(F.st===k?' on':'');b.textContent=n;b.onclick=()=>{F.st=k;renderFilters();renderCards()};sb.appendChild(b)});
 const gc=$('#grp');gc.innerHTML='';GROUPS.filter(g=>!F.fam||g.fam===F.fam).forEach(g=>{const c=document.createElement('button');c.className='chip'+(F.g===g.id?' on':'');c.innerHTML=`<i style="background:${g.col}"></i>${g.n}`;c.onclick=()=>{F.g=F.g===g.id?0:g.id;renderFilters();renderCards()};gc.appendChild(c)})}
function renderCards(){const box=$('#cards');box.innerHTML='';const q=norm(F.q);
 const list=PAT.filter(p=>{const g=gById[p.g];return(!F.fam||g.fam===F.fam)&&(!F.g||p.g===F.g)&&(F.st==='all'||(F.st==='done')===seen.has(p.n))&&(!q||norm(p.fa+' '+p.en+' '+p.d).includes(q))});
 if(!list.length){box.innerHTML='<div class="empty">موردی پیدا نشد.</div>';return}
 list.forEach((p,i)=>{const g=gById[p.g];const c=document.createElement('button');c.className='pc'+(seen.has(p.n)?' seen':'');c.dataset.n=p.n;c.style.setProperty('--gc',g.col);c.style.animationDelay=Math.min(i*30,500)+'ms';
 c.innerHTML=`<span class="no">${fa(p.n)}</span><span class="ic" style="animation-delay:${(i%6)*-.5}s">${p.ic}</span><h3>${p.fa}</h3><small>${p.en}</small><p>${p.d.slice(0,92)}…</p><span class="gtag">${g.n}</span><span class="done">✓</span>`;
 c.onclick=()=>openPat(p.n);c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)/r.width*100+'%');c.style.setProperty('--my',(e.clientY-r.top)/r.height*100+'%')});box.appendChild(c)})}
$('#q').oninput=e=>{F.q=e.target.value.trim();renderCards()};
renderFilters();renderCards();

/* ===== clip engine ===== */
function Clip(host,sc,onEnd){
 const stage=host;let els={},i=-1,timer=null,playing=false,speed=1,narr=false,segs=[],capEl=null,ppBtn=null;
 const style=(e,init)=>{const p=e.__p,k=p.k,s=e.style;
  if(k!=='r'&&p.txt!==undefined&&e.textContent!==p.txt)e.textContent=p.txt;
  s.left=p.x+'%';s.top=p.y+'%';
  if(p.fs!==undefined)s.fontSize=p.fs+'cqw';
  if(p.col)s.color=p.col;
  if(k==='b'){if(p.w)s.width=p.w+'cqw';if(p.h)s.height=p.h+'cqw';if(p.bg)s.background=p.bg;if(p.bd)s.borderColor=p.bd;s.borderRadius=p.rad?'50%':''}
  if(k==='r'){s.width=p.w+'cqw';s.height=p.h+'cqw';s.background=p.bg}
  const sc2=(p.s??1)*(init?.6:1),tr=k==='r'?'translate(0,-50%)':'translate(-50%,-50%)';
  s.transform=`${tr} scale(${sc2}) rotate(${p.rot||0}deg)`;
  s.opacity=init?0:(p.o??1)};
 const put=(id,p,anim)=>{if(p===null)return;let e=els[id];const nw=!e;
  if(nw){if(!p.k)return;e=document.createElement('div');e.className='el k-'+p.k;e.__p={};stage.appendChild(e);els[id]=e;e.__p=Object.assign({},p);if(anim){style(e,true);e.getBoundingClientRect()}style(e,false)}
  else{Object.assign(e.__p,p);style(e,false)}};
 const clear=()=>{$$('.el',stage).forEach(e=>e.remove());els={}};
 const phase=(j,anim)=>{for(const [id,p] of Object.entries(sc[j][1]))put(id,p,anim)};
 const caption=()=>{if(capEl)capEl.innerHTML=`<span>${sc[i][0]}</span>`;segs.forEach((s,j)=>s.classList.toggle('done',j<=i))};
 const speak=()=>{if(!narr||!window.speechSynthesis)return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(sc[i][0]);const v=speechSynthesis.getVoices().find(v=>/^fa/i.test(v.lang));if(v){u.voice=v;u.lang=v.lang}else u.lang='fa-IR';u.rate=speed;speechSynthesis.speak(u)}catch(e){}};
 const go=(j,instant)=>{j=Math.max(0,Math.min(sc.length-1,j));if(j===i+1&&!instant){i=j;phase(j,true)}else{stage.classList.add('inst');clear();for(let k=0;k<j;k++)phase(k,false);stage.getBoundingClientRect();stage.classList.remove('inst');i=j;phase(j,true)}caption();speak()};
 const dur=()=>(3600+sc[i][0].length*38)/speed;
 const sched=()=>{clearTimeout(timer);if(!playing)return;timer=setTimeout(()=>{if(i<sc.length-1){go(i+1);sched()}else{playing=false;upd();onEnd&&onEnd()}},dur())};
 const upd=()=>{if(ppBtn)ppBtn.textContent=playing?'⏸':(i>=sc.length-1?'↺':'▶')};
 const api={
  mount(ui){capEl=ui.cap;ppBtn=ui.pp;segs=ui.segs;ui.segs.forEach((s,j)=>s.onclick=()=>{api.pause();go(j,true)});
   ui.pp.onclick=()=>{if(playing)api.pause();else api.play()};ui.prev.onclick=()=>{api.pause();go(i-1,true)};ui.next.onclick=()=>{api.pause();go(i+1)};ui.rs.onclick=()=>{api.pause();go(0,true);api.play()};
   if(ui.sp)ui.sp.onchange=()=>{speed=+ui.sp.value;if(playing)sched()};
   if(ui.nar)ui.nar.onclick=()=>{narr=!narr;ui.nar.style.background=narr?'var(--a1)':'';ui.nar.style.color=narr?'#fff':'';if(!narr&&window.speechSynthesis)speechSynthesis.cancel();else speak()}},
  start(){go(0,true);api.play()},
  play(){if(i>=sc.length-1)go(0,true);playing=true;upd();sched()},
  pause(){playing=false;clearTimeout(timer);if(window.speechSynthesis)try{speechSynthesis.cancel()}catch(e){}upd()},
  destroy(){playing=false;clearTimeout(timer);if(window.speechSynthesis)try{speechSynthesis.cancel()}catch(e){}},
  goto:go,get i(){return i},get len(){return sc.length}};
 return api}
window.__Clip=Clip;

/* ===== pattern modal ===== */
const pm=$('#pm');let curClip=null,curN=0;
function openPat(n,noHash){const p=pBy[n];if(!p)return;curN=n;const g=gById[p.g];
 if(curClip)curClip.destroy();
 const segs=p.sc.map(()=>'<i><b></b></i>').join('');
 const srcs=g.src.map(s=>`<span title="${REFS[s-1]}">[${s}] ${REFS[s-1].split('.')[0].split(',')[0]}</span>`).join('');
 pm.style.setProperty('--gc',g.col);
 pm.innerHTML=`<div class="sheet" style="--gc:${g.col}"><header><span class="ic">${p.ic}</span><div><span class="gt">${fa(p.n)} · ${FAMS[g.fam]} · ${g.n}</span><h2>${p.fa}</h2><small>${p.en}</small></div><button class="x" aria-label="بستن">✕</button></header>
 <div class="sbody">
  <div class="clip"><div class="stage" id="stg"><span class="wm">${p.ic} ${p.fa}</span></div><div class="cap" id="cp"></div>
   <div class="ctl"><button class="pp" id="pp" aria-label="پخش">▶</button><button id="pv" aria-label="قبلی">⏮</button><button id="nx" aria-label="بعدی">⏭</button><button id="rs" aria-label="از اول">↺</button><div class="seg" id="sg">${segs}</div><select id="sp" aria-label="سرعت"><option value="0.7">۰٫۷×</option><option value="1" selected>۱×</option><option value="1.5">۱٫۵×</option></select><button id="nr" aria-label="روایت صوتی" title="روایت صوتی (اگر مرورگر صدای فارسی داشته باشد)">🔊</button></div></div>
  <div class="blk"><h4>تعریف</h4><p>${p.d}</p></div>
  <div class="blk ex"><h4>مثال</h4><p>${p.x}</p></div>
  <div class="blk rv"><h4>بازبینی</h4><p>${p.r}</p></div>
  ${p.play?`<div class="blk"><h4>🎮 امتحان کن</h4><div class="play" id="pl"></div></div>`:''}
  <div><div style="font-size:13px;color:var(--muted);margin-bottom:6px">منابع این گروه (شمارهٔ فهرست منابع):</div><div class="srcs">${srcs}</div></div>
  <div class="pnav"><button class="btn" id="pr">→ ${n>1?pBy[n-1].fa:'—'}</button><button class="btn on" id="sn">${seen.has(n)?'✓ دیده‌شده':'علامت‌گذاری به‌عنوان دیده‌شده'}</button><button class="btn" id="ne">${n<PAT.length?pBy[n+1].fa:'—'} ←</button></div>
 </div></div>`;
 pm.classList.add('open');document.body.style.overflow='hidden';pm.scrollTop=0;
 $('.x',pm).onclick=closePat;pm.onclick=e=>{if(e.target===pm)closePat()};
 const clip=Clip($('#stg'),p.sc,()=>markSeen(n));curClip=clip;
 clip.mount({cap:$('#cp'),pp:$('#pp'),prev:$('#pv'),next:$('#nx'),rs:$('#rs'),segs:$$('#sg i'),sp:$('#sp'),nar:window.speechSynthesis?$('#nr'):null});
 if(!window.speechSynthesis)$('#nr').remove();
 clip.start();
 $('#pr').onclick=()=>n>1&&openPat(n-1);$('#ne').onclick=()=>n<PAT.length&&openPat(n+1);
 $('#sn').onclick=e=>{markSeen(n);e.target.textContent='✓ دیده‌شده'};
 if(p.play&&PLAY[p.play])PLAY[p.play]($('#pl'));
 if(!noHash)history.replaceState(null,'','#e-'+n);}
function closePat(){pm.classList.remove('open');document.body.style.overflow='';if(curClip){curClip.destroy();curClip=null}history.replaceState(null,'',location.pathname+location.search)}
addEventListener('keydown',e=>{if(!pm.classList.contains('open'))return;if(e.key==='Escape')closePat();else if(e.key==='ArrowLeft'&&curN<PAT.length)openPat(curN+1);else if(e.key==='ArrowRight'&&curN>1)openPat(curN-1)});
const hashOpen=()=>{const m=location.hash.match(/^#e-(\d+)$/);if(m&&pBy[+m[1]])openPat(+m[1],true)};hashOpen();addEventListener('hashchange',hashOpen);

/* ===== playgrounds ===== */
const PLAY={
base(box){box.innerHTML=`<label>فراوانی واقعی معیوب‌ها در جمعیت <b id="v1"></b></label><input type="range" id="r1" min="0.1" max="30" step="0.1" value="1">
<label>حسگر چند درصد معیوب‌ها را علامت می‌زند؟ <b id="v2"></b></label><input type="range" id="r2" min="50" max="100" step="1" value="100">
<label>به چند درصد سالم‌ها هشدار کاذب می‌دهد؟ <b id="v3"></b></label><input type="range" id="r3" min="0" max="30" step="0.5" value="10">
<canvas id="cv" width="600" height="220"></canvas><div class="ro" id="out"></div><div class="note" id="exp"></div>`;
 const cv=$('#cv',box),cx=cv.getContext('2d');
 const draw=()=>{const pr=+$('#r1',box).value,se=+$('#r2',box).value,fp=+$('#r3',box).value;$('#v1',box).textContent=fa(pr)+'٪';$('#v2',box).textContent=fa(se)+'٪';$('#v3',box).textContent=fa(fp)+'٪';
  const N=1000,def=Math.round(N*pr/100),tp=Math.round(def*se/100),fn=def-tp,fpn=Math.round((N-def)*fp/100),tn=N-def-fpn;
  cx.clearRect(0,0,600,220);let k=0;const dot=(c,hollow)=>{const x=10+(k%50)*11.6,y=10+Math.floor(k/50)*10.2;cx.beginPath();cx.arc(x,y,3.6,0,7);if(hollow){cx.strokeStyle=c;cx.lineWidth=1.5;cx.stroke()}else{cx.fillStyle=c;cx.fill()}k++};
  for(let i=0;i<tp;i++)dot('#ff6b8b');for(let i=0;i<fn;i++)dot('#ff6b8b',1);for(let i=0;i<fpn;i++)dot('#ffc861');for(let i=0;i<tn;i++)dot('#5a628f');
  const fl=tp+fpn,ppv=fl?tp/fl*100:0;$('#out',box).textContent=`از ${fa(fl)} هشدار، ${fa(tp)} مورد واقعاً معیوب است: ${fa(ppv.toFixed(1))}٪`;
  $('#exp',box).innerHTML=`● معیوب و علامت‌خورده: ${fa(tp)} (قرمز پر) · معیوب و جاافتاده: ${fa(fn)} (قرمز توخالی) · هشدار کاذب: ${fa(fpn)} (زرد) · سالم و بی‌هشدار: ${fa(tn)}<br>هرچه معیوب‌ها نادرتر باشند، هشدارهای کاذب سهم بزرگ‌تری از هشدارها می‌گیرند؛ حتی با حسگر عالی.`};
 $$('input',box).forEach(i=>i.oninput=draw);draw()},
conj(box){box.innerHTML=`<p>فردی علاقه‌مند به محیط زیست است. کدام محتمل‌تر است؟</p><div class="btns"><button class="btn" data-v="a">الف) مدرس است</button><button class="btn" data-v="b">ب) مدرس است و در انجمن محیط‌زیستی فعالیت می‌کند</button></div><div id="rs2"></div>`;
 $$('[data-v]',box).forEach(b=>b.onclick=()=>{const ok=b.dataset.v==='a';$('#rs2',box).innerHTML=`<div class="note ${ok?'ok':'bad'}">${ok?'درست! «الف» همهٔ مدرسان را شامل می‌شود.':'بسیاری از مردم «ب» را انتخاب می‌کنند. اما «ب» زیرمجموعهٔ «الف» است و نمی‌تواند محتمل‌تر باشد.'}</div>
 <label style="margin-top:10px">از هر ۱۰۰ مدرس، چند نفر هم‌زمان عضو انجمن‌اند؟ <b id="cn"></b></label><input type="range" id="cr" min="0" max="100" value="12" style="width:100%;accent-color:var(--a1)">
 <div>مدرس (الف): ۱۰۰ نفر</div><div class="bar2"><i style="width:100%;background:var(--a2)"></i></div><div>مدرس و عضو انجمن (ب): <b id="cn2"></b> نفر</div><div class="bar2"><i id="cb" style="width:12%;background:var(--a5)"></i></div><div class="note">هر مقداری که انتخاب کنی، «ب» از «الف» بزرگ‌تر نمی‌شود.</div>`;
 const u=()=>{const v=+$('#cr',box).value;$('#cn',box).textContent=fa(v);$('#cn2',box).textContent=fa(v);$('#cb',box).style.width=v+'%'};$('#cr',box).oninput=u;u()})},
wason(box){box.innerHTML=`<p>یک قاعده برای سه‌تایی‌های عددی وجود دارد. «۲، ۴، ۶» با قاعده سازگار است. سه‌تایی‌های دلخواهت را آزمون کن و بعد حدس بزن قاعده چیست.</p>
<div class="row"><input type="number" id="a1" value="2"><input type="number" id="a2" value="4"><input type="number" id="a3" value="6"><button class="btn p" id="go">آزمون کن</button></div><div class="hist" id="hs"></div><div class="note" id="tip">راهنما: فقط سه‌تایی‌هایی را امتحان نکن که فکر می‌کنی درست‌اند؛ سعی کن فرضیه‌ات را بشکنی.</div>
<div class="btns" id="gs" style="display:none"><button class="btn" data-g="1">هر سه عدد به‌ترتیب صعودی باشند</button><button class="btn" data-g="2">هر عدد دو واحد از قبلی بیشتر باشد</button><button class="btn" data-g="3">همه زوج باشند</button></div><div id="gr"></div>`;
 let n=0;const hs=$('#hs',box);const add=(a,b,c)=>{const ok=a<b&&b<c;n++;const s=document.createElement('span');s.className=ok?'y':'n';s.textContent=`${a}, ${b}, ${c} ${ok?'✔':'✖'}`;hs.prepend(s);if(n>=3)$('#gs',box).style.display=''};
 add(2,4,6);
 $('#go',box).onclick=()=>{add(+$('#a1',box).value,+$('#a2',box).value,+$('#a3',box).value)};
 $$('[data-g]',box).forEach(b=>b.onclick=()=>{const ok=b.dataset.g==='1';$('#gr',box).innerHTML=`<div class="note ${ok?'ok':'bad'}">${ok?'درست! قاعده فقط «صعودی بودن» است.':'نه؛ قاعدهٔ واقعی ساده‌تر است: هر سه عدد به‌ترتیب صعودی باشند.'} تو ${fa(n)} سه‌تایی آزمون کردی. اگر فقط نمونه‌هایی را امتحان کرده‌ای که فرضیه‌ات را تأیید می‌کنند، سوگیری تأییدی در کار بوده است؛ راه بهتر آزمودن سه‌تایی‌های ناسازگار است، مثل ۹، ۵، ۱.</div>`})},
anchor(box){const an=Math.random()<.5?20:8;box.innerHTML=`<p>فروشنده می‌گوید قیمت این کالا <b>${fa(an)} میلیون</b> است. به نظرت قیمت منصفانه چقدر است؟ (قیمت چند کالای کاملاً مشابه حدود ۱۴ میلیون است.)</p><label>برآورد تو <b id="av"></b></label><input type="range" id="ar" min="3" max="30" step="0.5" value="15"><button class="btn p" id="ag">ثبت برآورد</button><div id="ao"></div>`;
 const u=()=>$('#av',box).textContent=fa($('#ar',box).value)+' میلیون';$('#ar',box).oninput=u;u();
 $('#ag',box).onclick=()=>{const v=+$('#ar',box).value,toA=Math.abs(v-an),toT=Math.abs(v-14);$('#ao',box).innerHTML=`<div class="note ${toA<toT?'warn':'ok'}">برآورد تو ${fa(v)} است؛ ${fa(toA.toFixed(1))} واحد با لنگر (${fa(an)}) و ${fa(toT.toFixed(1))} واحد با قیمت کالاهای مشابه (۱۴) فاصله دارد.${toA<toT?' برآوردت به لنگر نزدیک‌تر است؛ ممکن است عدد اولیه اثر گذاشته باشد.':' برآوردت به قیمت‌های مشابه نزدیک‌تر است.'} این فقط یک نمونه است و نمی‌توان از یک پاسخ نتیجهٔ قطعی گرفت. برای بازبینی، دامنه‌ای مستقل بساز.</div>`}},
loss(box){box.innerHTML=`<p>با شانس برابر (سکه): اگر ببازی <b>۱۰۰ واحد</b> از دست می‌دهی. حداقل چقدر سود لازم است تا این شرط را بپذیری؟</p><label>حداقل سود <b id="lv"></b></label><input type="range" id="lr" min="50" max="300" step="5" value="120"><div class="ro" id="lo"></div><div class="note" id="ln"></div>`;
 const u=()=>{const v=+$('#lr',box).value;$('#lv',box).textContent=fa(v)+' واحد';$('#lo',box).textContent='نسبت سود به زیان: '+fa((v/100).toFixed(2));$('#ln',box).innerHTML=v>100?'برای پذیرش، سود بزرگ‌تر از زیان می‌خواهی. این می‌تواند با زیان‌گریزی سازگار باشد؛ اما ریسک‌گریزی و ظرفیت واقعی تحمل زیان هم می‌توانند دخیل باشند و اندازهٔ این اثر به موقعیت بستگی دارد.':v===100?'برابر بودن سود و زیان: در این نمونه نشانهٔ حساسیت اضافه به زیان دیده نمی‌شود.':'برای سود کمتر از زیان هم می‌پذیری؛ این الگو با زیان‌گریزی همخوان نیست.'};$('#lr',box).oninput=u;u()},
sunk(box){box.innerHTML=`<p>برای یک دوره قبلاً پول پرداخت شده و پس‌گرفتنی نیست. حالا تصمیم امروز را بگیر.</p>
<label>هزینهٔ پرداخت‌شده (غیرقابل‌برگشت) <b id="s1"></b></label><input type="range" id="sr1" min="0" max="100" value="30">
<label>هزینهٔ تازهٔ ادامه (از امروز) <b id="s2"></b></label><input type="range" id="sr2" min="0" max="50" value="12">
<label>فایدهٔ قابل‌انتظار ادامه <b id="s3"></b></label><input type="range" id="sr3" min="0" max="50" value="5">
<div class="ro" id="so"></div><div class="note" id="sn2"></div>`;
 const u=()=>{const a=+$('#sr1',box).value,c=+$('#sr2',box).value,f=+$('#sr3',box).value;$('#s1',box).textContent=fa(a)+' میلیون';$('#s2',box).textContent=fa(c)+' میلیون';$('#s3',box).textContent=fa(f)+' میلیون';const net=f-c;$('#so',box).textContent='خالص آینده: '+(net>=0?'+':'−')+fa(Math.abs(net))+' میلیون';$('#sn2',box).innerHTML=`${net>=0?'ادامه از امروز به بعد سود دارد.':'ادامه از امروز به بعد زیان دارد.'} نکته: هزینهٔ پرداخت‌شده (${fa(a)}) را جابه‌جا کن؛ در هر دو گزینه یکسان است و در مقایسهٔ آینده اثری ندارد. اگر ارزش فروش یا تعهدی بعداً روشن شود، باید به مقایسهٔ آینده اضافه شود.`};$$('input',box).forEach(i=>i.oninput=u);u()}
};

/* exercises */
(()=>{const box=$('#exl');EXS.forEach((e,i)=>{const d=document.createElement('div');d.className='card ex1 reveal';d.innerHTML=`<div class="q"><b class="no">${fa(i+1)}</b><div><h3>${e.t}</h3><p>${e.q}</p><button class="btn p" style="margin-top:10px">نمایش پاسخ تشریحی</button></div></div><div class="ans"><div class="note ok">${e.a}</div><div class="pchips">${e.pat.map(n=>`<button data-n="${n}">${pBy[n].ic} ${pBy[n].fa}</button>`).join('')}</div></div>`;
 $('.btn',d).onclick=()=>{d.classList.toggle('open');$('.btn',d).textContent=d.classList.contains('open')?'پنهان کردن پاسخ':'نمایش پاسخ تشریحی'};$$('.pchips button',d).forEach(b=>b.onclick=()=>openPat(+b.dataset.n));box.appendChild(d);rv.observe(d)})})();

/* review sheet */
(()=>{const box=$('#sf');let st={};try{st=JSON.parse(gt('ceSheet')||'{}')}catch(e){}
SHEET.forEach(([h,s],i)=>{const l=document.createElement('label');l.innerHTML=`${h}<small>${s}</small>`;const ta=document.createElement('textarea');ta.value=st[i]||'';ta.oninput=()=>{st[i]=ta.value;sv('ceSheet',JSON.stringify(st))};l.appendChild(ta);box.appendChild(l)});
const row=document.createElement('div');row.className='btns';row.style.marginTop='16px';row.innerHTML='<button class="btn" data-a="copy">📋 کپی</button><button class="btn" data-a="dl">⬇ دانلود متن</button><button class="btn" data-a="print">🖨 چاپ</button><button class="btn" data-a="clr">🗑 پاک کردن</button>';box.appendChild(row);
const txt=()=>SHEET.map(([h],i)=>h+'\n'+(st[i]||'—')).join('\n\n');
row.onclick=e=>{const a=e.target.dataset.a;if(a==='copy'){const ok=()=>{e.target.textContent='✓ کپی شد';setTimeout(()=>e.target.textContent='📋 کپی',1500)};(navigator.clipboard?navigator.clipboard.writeText(txt()).then(ok):Promise.reject()).catch(()=>{const t=document.createElement('textarea');t.value=txt();t.style.cssText='position:fixed;opacity:0';document.body.appendChild(t);t.select();try{document.execCommand('copy')&&ok()}catch(_){}t.remove()})}
 else if(a==='dl'){const b=new Blob(['﻿'+txt()],{type:'text/plain;charset=utf-8'}),u=URL.createObjectURL(b),l=document.createElement('a');l.href=u;l.download='review-sheet.txt';l.click();setTimeout(()=>URL.revokeObjectURL(u),2000)}
 else if(a==='print')print();
 else if(a==='clr'&&confirm('همهٔ نوشته‌های برگه پاک شود؟')){st={};sv('ceSheet','{}');$$('textarea',box).forEach(t=>t.value='')}}})();

/* quiz */
(()=>{const box=$('#qz'),qb=$('#qb');let i=0,sc=0,Q=[];
const shuf=a=>[...a].sort(()=>Math.random()-.5);
function newRound(){Q=shuf(PAT).slice(0,10);i=0;sc=0;render()}
function render(){if(i>=Q.length){end();return}qb.style.width=i/Q.length*100+'%';const p=Q[i];
 const others=shuf(PAT.filter(x=>x.n!==p.n)).slice(0,3),opts=shuf([p,...others]);
 box.innerHTML=`<small style="color:var(--a2)">پرسش ${fa(i+1)} از ${fa(Q.length)}</small><div class="note warn" style="margin:8px 0 12px;font-size:16px">${p.x}</div><div>${opts.map(o=>`<button class="opt" data-n="${o.n}">${o.fa}<small style="color:var(--muted);direction:ltr;display:inline-block;margin-inline-start:8px">${o.en}</small></button>`).join('')}</div><div id="fb"></div>`;
 $$('.opt',box).forEach(b=>b.onclick=()=>{const n=+b.dataset.n;$$('.opt',box).forEach(x=>x.disabled=true);$$('.opt',box).find(x=>+x.dataset.n===p.n).classList.add('ok');if(n===p.n)sc++;else b.classList.add('no');
  $('#fb',box).innerHTML=`<div class="note ${n===p.n?'ok':'bad'}"><b>${p.fa}:</b> ${p.r}</div><div class="btns"><button class="btn" id="op">📖 باز کردن صفحهٔ الگو</button><button class="btn p" id="nx2">${i<Q.length-1?'پرسش بعد ←':'نتیجه'}</button></div>`;$('#op',box).onclick=()=>openPat(p.n);$('#nx2',box).onclick=()=>{i++;render()}})}
function end(){qb.style.width='100%';const best=Math.max(+(gt('ceBest')||0),sc);sv('ceBest',best);box.innerHTML=`<div style="text-align:center;padding:16px"><div style="font-size:64px">${sc>=9?'🏆':sc>=6?'🎉':'💪'}</div><div class="ro" style="font-size:44px">${fa(sc)} / ${fa(Q.length)}</div><p style="color:var(--muted)">بهترین نتیجه: ${fa(best)}</p><button class="btn p" id="ag2">↺ دور تازه</button></div>`;$('#ag2',box).onclick=newRound}
newRound()})();

/* refs */
$('#rl').innerHTML=REFS.map((r,i)=>`<li><b>${i+1}</b><span>${r}</span></li>`).join('');
})();
