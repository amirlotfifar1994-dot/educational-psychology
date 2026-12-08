
﻿/* modern layer: theme picker, scroll reveal, back-to-top */
(()=>{
const root=document.documentElement,KEY='learning-theme2';
const T=[['light','روشن','#f2f6f4','#09645e'],['sepia','کاغذی','#f3ead6','#8a4b12'],['ocean','اقیانوس','#edf4fb','#0b5cad'],['violet','بنفش','#f4f1fb','#5b34c4'],['rose','رز','#fbf0f3','#b3204f'],['dark','تاریک','#101b1b','#8cddcc'],['midnight','نیمه‌شب','#000000','#7dd3fc']];
const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}},put=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const old=document.getElementById('theme');if(!old)return;
const btn=document.createElement('button');btn.id='theme';btn.type='button';btn.setAttribute('aria-haspopup','true');btn.setAttribute('aria-expanded','false');old.replaceWith(btn);
const pop=document.createElement('div');pop.className='theme-pop';pop.hidden=true;pop.setAttribute('role','dialog');pop.setAttribute('aria-label','انتخاب تم');
pop.innerHTML='<h4>🎨 تم نمایش</h4><div class="theme-grid">'+T.map(t=>`<button type="button" class="theme-opt" data-t="${t[0]}" aria-pressed="false"><i style="background:linear-gradient(135deg,${t[2]} 50%,${t[3]} 50%)"></i>${t[1]}</button>`).join('')+'</div><p>انتخاب تو ذخیره می‌شود. کلید <b>T</b> تم‌ها را یکی‌یکی عوض می‌کند.</p>';
const bar=document.querySelector('.top')||document.body;bar.appendChild(pop);
const meta=document.querySelector('meta[name=theme-color]')||Object.assign(document.head.appendChild(document.createElement('meta')),{name:'theme-color'});
function apply(n,save){const t=T.find(x=>x[0]===n)||T[0];root.dataset.theme=t[0];btn.innerHTML='<span aria-hidden="true">🎨</span> '+t[1];meta.content=t[2];
 pop.querySelectorAll('.theme-opt').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===t[0]));if(save)put(KEY,t[0])}
let init=get(KEY);if(!init){const o=get('learning-theme');init=o||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')}
apply(init,false);
const close=()=>{pop.hidden=true;btn.setAttribute('aria-expanded','false')};
function place(){const r=btn.getBoundingClientRect(),b=bar.getBoundingClientRect(),w=Math.min(330,innerWidth-24);let x=r.left+r.width/2-w/2-b.left;x=Math.max(12-b.left,Math.min(innerWidth-w-12-b.left,x));pop.style.insetInlineEnd='auto';pop.style.left=x+'px';pop.style.right='auto';pop.style.top=(r.bottom-b.top+8)+'px'}
btn.onclick=e=>{e.stopPropagation();pop.hidden=!pop.hidden;btn.setAttribute('aria-expanded',String(!pop.hidden));if(!pop.hidden)place()};
addEventListener('resize',()=>{if(!pop.hidden)place()});
pop.addEventListener('click',e=>{const b=e.target.closest('.theme-opt');if(b)apply(b.dataset.t,true)});
document.addEventListener('click',e=>{if(!pop.hidden&&!pop.contains(e.target))close()});
addEventListener('keydown',e=>{if(e.key==='Escape')close();if((e.key==='t'||e.key==='T'||e.key==='ه')&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!/INPUT|TEXTAREA|SELECT/.test((e.target.tagName||''))&&!e.target.isContentEditable){const i=T.findIndex(x=>x[0]===root.dataset.theme);apply(T[(i+1)%T.length][0],true)}});
/* scroll reveal */
root.classList.add('js-modern');
const els=[...document.querySelectorAll('.lesson-deck li,.path,.visual-card,.chapter>header,.topic-shell,.study-status,.paths')];
els.forEach(e=>e.classList.add('m-rev'));
if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('m-in');io.unobserve(x.target)}}),{rootMargin:'0px 0px -6% 0px',threshold:.05});els.forEach(e=>io.observe(e))}else els.forEach(e=>e.classList.add('m-in'));
/* back to top */
if(!document.querySelector('#totop,#top,.to-top,.back-top')){const up=document.createElement('button');up.id='mdTop';up.type='button';up.setAttribute('aria-label','بازگشت به بالا');up.textContent='↑';document.body.appendChild(up);
up.onclick=()=>scrollTo({top:0,behavior:'smooth'});
addEventListener('scroll',()=>up.classList.toggle('show',scrollY>800),{passive:true})}
})();

/* drag-to-scroll for chip sliders (desktop) */
(()=>{document.querySelectorAll('.filters,.subtopics').forEach(el=>{let down=false,sx=0,sl=0,moved=false;
 el.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button!==0)return;down=true;moved=false;sx=e.clientX;sl=el.scrollLeft});
 addEventListener('pointermove',e=>{if(!down)return;const dx=e.clientX-sx;if(Math.abs(dx)>4){moved=true;el.classList.add('drag')}if(moved)el.scrollLeft=sl-dx});
 addEventListener('pointerup',()=>{down=false;setTimeout(()=>el.classList.remove('drag'),0)});
 el.addEventListener('click',e=>{if(moved){e.preventDefault();e.stopPropagation();moved=false}},true);
 el.addEventListener('wheel',e=>{if(el.scrollWidth>el.clientWidth&&Math.abs(e.deltaY)>Math.abs(e.deltaX)&&e.shiftKey){el.scrollLeft+=e.deltaY;e.preventDefault()}},{passive:false})})})();

﻿/* illustrated extras: dashboard, filters, dialog tools, keyboard navigation */
(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const fa=n=>Number(n).toLocaleString('fa-IR');const KEY='learning-illustrated-v1',TOTAL=126;
const S=[[4,21,'مبانی و تعریف یادگیری'],[22,41,'پیاژه، نظریه و پژوهش'],[42,58,'تاریخچه و انتقال یادگیری'],[59,72,'مکاتب اولیه و ثورندایک'],[73,89,'از ثورندایک تا اسکینر'],[90,105,'شرطی‌سازی کنشگر'],[106,116,'برنامه‌های تقویت اسکینر'],[117,126,'تولمن و رفتارگرایی هدفمند']];
const st=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){return {}}};
const norm=t=>String(t).replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/[‌ً-ْ]/g,' ').replace(/\s+/g,' ').toLowerCase().trim();
const cards=$('nav.cards');if(!cards)return;
/* ---- dashboard + filters ---- */
const dash=document.createElement('section');dash.className='md-dash';dash.id='mdDash';
dash.innerHTML=`<div class="md-top"><div class="md-ring"><svg viewBox="0 0 36 36" aria-hidden="true"><circle class="bg" cx="18" cy="18" r="15.9155"/><circle class="fg" cx="18" cy="18" r="15.9155" stroke-dasharray="0 100"/></svg><b>۰٪</b></div>
<div class="md-sum"><h2>پیشرفت مطالعهٔ شما</h2><p id="mdSum"></p><div class="md-act"><a class="md-btn p" id="mdCont" href="#p4">ادامهٔ مطالعه</a><button type="button" class="md-btn" id="mdRand">🎲 یک صفحهٔ تصادفی از نخوانده‌ها</button></div></div></div>
<details class="md-more"><summary>پیشرفت هر جلسه</summary><div class="md-bars" id="mdBars"></div></details>
<div class="md-filter"><div class="md-chips" role="group" aria-label="فیلتر صفحه‌ها"><button type="button" class="on" data-m="all">همه</button><button type="button" data-m="unread">نخوانده</button><button type="button" data-m="read">خوانده‌شده</button><button type="button" data-m="mark">★ نشان‌دار</button><button type="button" data-m="rev">🔁 در مرور</button></div><input type="search" id="mdQ" placeholder="فیلتر عنوان صفحه‌ها…" aria-label="فیلتر عنوان صفحه‌ها"><output id="mdOut" aria-live="polite"></output></div>`;
cards.after(dash);
const ring=$('.fg',dash),pct=$('.md-ring b',dash);
let mode='all';
function paint(){const s=st(),read=new Set((s.read||[]).map(Number)),n=read.size,p=Math.round(n/TOTAL*100);
 ring.setAttribute('stroke-dasharray',`${p} ${100-p}`);pct.textContent=fa(p)+'٪';
 $('#mdSum').textContent=`${fa(n)} از ${fa(TOTAL)} صفحه خوانده شده · ${fa((s.mark||[]).length)} نشان‌دار · ${fa(Object.keys(s.rev||{}).length)} در مرور فعال`;
 $('#mdBars').innerHTML=S.map(([a,b,t],i)=>{let k=0;for(let x=a;x<=b;x++)if(read.has(x))k++;const tot=b-a+1,q=Math.round(k/tot*100);return `<a class="md-bar" href="#s${i+1}"><span>جلسه ${fa(i+1)} · ${t}</span><div><i style="width:${q}%"></i></div><b>${fa(k)}/${fa(tot)}</b></a>`}).join('');
 const c=$('#mdCont');if(s.last){c.href='#p'+s.last;c.textContent='ادامه از صفحهٔ '+fa(s.last)}
 applyFilter()}
function applyFilter(){const q=norm($('#mdQ').value);let n=0;
 $$('.study-card').forEach(c=>{const t=norm(($('h3',c)||{}).textContent||'');let ok=true;
  if(mode==='unread')ok=!c.classList.contains('is-read');else if(mode==='read')ok=c.classList.contains('is-read');else if(mode==='mark')ok=c.classList.contains('is-mark');else if(mode==='rev')ok=c.classList.contains('is-rev');
  const show=ok&&(!q||t.includes(q));c.hidden=!show;if(show)n++});
 $('#mdOut').textContent=(mode!=='all'||q)?`${fa(n)} صفحه`:''}
$$('.md-chips button',dash).forEach(b=>b.onclick=()=>{mode=b.dataset.m;$$('.md-chips button',dash).forEach(x=>x.classList.toggle('on',x===b));applyFilter()});
$('#mdQ').oninput=applyFilter;
$('#mdRand').onclick=()=>{const read=new Set((st().read||[]).map(Number));const pool=$$('.study-card').map(c=>+c.id.slice(1)).filter(n=>n>=4&&!read.has(n));if(!pool.length){$('#mdSum').textContent+=' — همهٔ صفحه‌ها خوانده شده! 🎉';return}location.hash='#p'+pool[Math.random()*pool.length|0]};
const rp=$('#rp');if(rp)new MutationObserver(()=>setTimeout(paint,50)).observe(rp,{childList:true,characterData:true,subtree:true});
addEventListener('storage',paint);paint();
/* ---- dialog tools ---- */
const dlg=$('#study-dialog'),bar=$('.dialog-bar'),cl=$('#close-study'),dc=$('#dialog-content');
if(dlg&&bar&&cl){
 const tools=document.createElement('span');tools.className='md-dtools';tools.innerHTML='<button type="button" id="mdA-" title="کوچک‌تر کردن متن" aria-label="کوچک‌تر کردن متن">A−</button><button type="button" id="mdA+" title="بزرگ‌تر کردن متن" aria-label="بزرگ‌تر کردن متن">A+</button><button type="button" id="mdCp" title="کپی متن صفحه" aria-label="کپی متن صفحه">📋</button><button type="button" id="mdRt" title="حالت راحتی چشم" aria-label="حالت راحتی چشم">📖</button>';
 cl.before(tools);const prog=document.createElement('i');prog.id='mdDp';bar.appendChild(prog);
 let fs=1;try{fs=+localStorage.getItem('learning-ill-fs')||1}catch(e){}
 const setFs=v=>{fs=Math.max(.85,Math.min(1.6,v));dc.style.fontSize=fs+'rem';try{localStorage.setItem('learning-ill-fs',fs)}catch(e){}};setFs(fs);
 $('#mdA-').onclick=()=>setFs(fs-.1);$('#mdA\\+').onclick=()=>setFs(fs+.1);
 $('#mdCp').onclick=async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText($('#dialog-title').textContent+'\n\n'+dc.innerText);b.textContent='✓'}catch(x){b.textContent='✗'}setTimeout(()=>b.textContent='📋',1400)};
 $('#mdRt').onclick=e=>{dlg.classList.toggle('md-cozy');e.currentTarget.classList.toggle('on',dlg.classList.contains('md-cozy'))};
 dc.addEventListener('scroll',()=>{const m=dc.scrollHeight-dc.clientHeight;prog.style.width=(m>0?dc.scrollTop/m*100:0)+'%'},{passive:true});
 new MutationObserver(()=>{prog.style.width='0'}).observe($('#dialog-title'),{childList:true,characterData:true,subtree:true});
 addEventListener('keydown',e=>{if(!dlg.open||e.ctrlKey||e.metaKey||e.altKey||/INPUT|TEXTAREA/.test(e.target.tagName))return;
  if(e.key==='ArrowRight'){const a=$('#prev-study');if(a&&!a.hidden)a.click()}
  else if(e.key==='ArrowLeft'){const a=$('#next-study');if(a&&!a.hidden)a.click()}
  else if(e.key==='b'||e.key==='B'){const a=$('#bm');a&&a.click()}
  else if(e.key==='+'||e.key==='='){setFs(fs+.1)}else if(e.key==='-'){setFs(fs-.1)}});
 const dh=document.createElement('p');dh.className='md-keys';dh.textContent='میان‌بر: ← → صفحهٔ بعد/قبل · B نشان‌دار · + / − اندازهٔ متن';$('.dialog-nav',dlg)&&$('.dialog-nav',dlg).before(dh)}
/* ---- breadcrumb: "where am I" in the top bar ---- */
(()=>{const top=$('.top'),strong=top&&$('strong',top);if(!strong)return;
 const crumb=document.createElement('span');crumb.className='md-crumb';crumb.setAttribute('aria-live','off');strong.after(crumb);
 const chs=$$('section.chapter'),cs=$$('.study-card');let tick=false,last='';
 function upd(){tick=false;let ch=null,c=null;for(const x of chs){if(x.getBoundingClientRect().top<=140)ch=x;else break}
  if(ch){for(const x of cs){const r=x.getBoundingClientRect();if(r.top<=240&&r.bottom>140&&ch.contains(x))c=x}}
  const a=ch?(($('header h2',ch)||$('h2',ch)||{}).textContent||''):'',b=c?(($('h3',c)||{}).textContent||''):'';
  const t=a?(b?a+' › '+b:a):'';if(t!==last){last=t;crumb.textContent=t;crumb.title=t;crumb.hidden=!t}}
 addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(upd)}},{passive:true});upd()})();
/* ---- per-visitor persistence: progress code + welcome back ---- */
(()=>{const KEYS=['learning-illustrated-v1','learning-theme2','learning-ill-fs'];
 const box=document.createElement('div');box.className='md-code';
 box.innerHTML='<div class="md-act"><button type="button" class="md-btn" id="pcGet">📤 دریافت کد پیشرفت</button><button type="button" class="md-btn" id="pcSet">📥 بازیابی از کد</button></div><textarea id="pcTxt" rows="3" dir="ltr" placeholder="کد پیشرفت را اینجا بچسبانید…" hidden></textarea><p class="md-note" id="pcN" hidden></p><p class="md-priv">🔒 پیشرفت و هایلایت‌های شما فقط در همین مرورگر ذخیره می‌شود و به هیچ سرویسی ارسال نمی‌شود. برای انتقال به دستگاه دیگر از «کد پیشرفت» استفاده کنید.</p>';
 dash.appendChild(box);const tx=$('#pcTxt',box),nt=$('#pcN',box);
 const say=(t,c)=>{nt.hidden=false;nt.className='md-note '+(c||'');nt.textContent=t};
 const lg=k=>{try{return localStorage.getItem(k)}catch(e){return null}},ls=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
 $('#pcGet',box).onclick=()=>{const o={};KEYS.forEach(k=>{const v=lg(k);if(v!=null)o[k]=v});const code=btoa(unescape(encodeURIComponent(JSON.stringify(o))));tx.hidden=false;tx.value=code;tx.focus();tx.select();
  try{navigator.clipboard.writeText(code).then(()=>say('✅ کد کپی شد. آن را در دستگاه دیگر با «بازیابی از کد» وارد کنید.','ok'),()=>say('کد را دستی کپی کنید و در دستگاه دیگر وارد کنید.'))}catch(e){say('کد را دستی کپی کنید و در دستگاه دیگر وارد کنید.')}};
 $('#pcSet',box).onclick=()=>{if(tx.hidden||!tx.value.trim()){tx.hidden=false;tx.value='';tx.focus();say('کد پیشرفت را بچسبانید و دوباره «بازیابی از کد» را بزنید.');return}
  try{const o=JSON.parse(decodeURIComponent(escape(atob(tx.value.trim()))));let n=0;KEYS.forEach(k=>{if(typeof o[k]==='string'){ls(k,o[k]);n++}});if(!n)throw 0;say('✅ بازیابی شد؛ صفحه دوباره بارگذاری می‌شود…','ok');setTimeout(()=>location.reload(),900)}catch(e){say('کد نامعتبر است.','warn')}};
 const s=st();if(s.last&&!location.hash){const t=document.createElement('div');t.className='md-toast';t.setAttribute('role','status');
  t.innerHTML=`<span>👋 خوش آمدید! آخرین صفحه‌ای که می‌خواندید: <b>صفحهٔ ${fa(s.last)}</b></span><a class="md-btn p" href="#p${s.last}">ادامه از همان‌جا</a><button type="button" aria-label="بستن">✕</button>`;
  document.body.appendChild(t);$('button',t).onclick=()=>t.remove();$('a',t).onclick=()=>t.remove();setTimeout(()=>t.classList.add('out'),14000);setTimeout(()=>t.remove(),15000)}})();
/* ---- reveal cards ---- */
const els=$$('.study-card,.visual-card,.md-dash,.cards .card');els.forEach(e=>e.classList.add('m-rev'));
if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('m-in');io.unobserve(x.target)}}),{rootMargin:'0px 0px -4% 0px',threshold:.03});els.forEach(e=>io.observe(e))}else els.forEach(e=>e.classList.add('m-in'));
})();



