
/* merged explorer features: progress, bookmarks, highlighter, active review */
(()=>{
const KEY='learning-illustrated-v1',TOTAL=126,DAY=864e5,STEPS=[1,3,7,14,30];
const COL={y:'#ffd54a',g:'#4ade80',p:'#ff6bb5',b:'#38bdf8'};
let st={read:[],mark:[],hl:[],rev:{},last:0};
try{st={...st,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{}
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const fa=n=>Number(n).toLocaleString('fa-IR');
const esc=s=>s.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const dlg=$('#study-dialog'),dbody=$('#dialog-content');
const card=n=>document.getElementById('p'+n);
const title=n=>{const c=card(n);const h=c&&c.querySelector('.card-face h3');return h?h.textContent:'صفحهٔ '+n};
const cur=()=>{const m=location.hash.match(/^#p(\d+)/);return m?+m[1]:0};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch{}ui()};
const num=h=>+String(h.c).slice(1);
const due=()=>Object.entries(st.rev).filter(([,v])=>v.due<=Date.now()).map(([k])=>+k);

/* ---- header + dialog controls ---- */
$('#theme').insertAdjacentHTML('beforebegin','<span id="rp" class="rp"></span><button type="button" id="mine">🖍️ پنل من<b id="mb" hidden></b></button>');
$('#close-study').insertAdjacentHTML('beforebegin','<span class="dact"><button type="button" id="bm" title="نشان‌دار کردن">☆ نشان</button><button type="button" id="rv" title="افزودن به مرور فعال">🔁 مرور</button></span>');
const hero=$('.hero-actions');

/* ---- highlight containers ---- */
$$('.study-card').forEach(c=>{const t=c.querySelector('.text-content');if(t)t.dataset.hid=c.id});
const cont=id=>$(`.text-content[data-hid="${id}"]`);
const texts=c=>{const w=document.createTreeWalker(c,NodeFilter.SHOW_TEXT),a=[];let n;while(n=w.nextNode())a.push(n);return a};
function wrap(h){const c=cont(h.c);if(!c)return;let pos=0;for(const n of texts(c)){const len=n.nodeValue.length,s=Math.max(h.s,pos),e=Math.min(h.e,pos+len);if(s<e){const r=document.createRange();r.setStart(n,s-pos);r.setEnd(n,e-pos);const m=document.createElement('mark');m.className='hl';m.dataset.id=h.id;m.style.setProperty('--hc',COL[h.k]);r.surroundContents(m)}pos+=len}}
function unwrap(id){$$(`mark.hl[data-id="${id}"]`).forEach(m=>{const p=m.parentNode;while(m.firstChild)p.insertBefore(m.firstChild,m);p.removeChild(m);p.normalize()})}
st.hl.forEach(wrap);

/* ---- toolbar (inside dialog so it stays above the modal layer) ---- */
const tb=document.createElement('div');tb.id='hltb';tb.hidden=true;
tb.innerHTML=Object.keys(COL).map(k=>`<button type="button" data-k="${k}" style="background:${COL[k]}" aria-label="هایلایت"></button>`).join('')+'<button type="button" data-x="1" aria-label="حذف">🗑️</button>';
dlg.appendChild(tb);tb.onmousedown=e=>e.preventDefault();
let sel=null;
const cl=(e,s)=>e.target&&e.target.closest&&e.target.closest(s);
function place(r){tb.hidden=false;const w=tb.offsetWidth;const top=r.top<70?r.bottom+8:r.top-46;tb.style.top=top+'px';tb.style.left=Math.max(8,Math.min(innerWidth-w-8,r.left+r.width/2-w/2))+'px';$('[data-x]',tb).style.display=sel.t==='old'?'':'none'}
function onSel(){setTimeout(()=>{if(!dlg.open)return;const s=getSelection();if(!s||s.isCollapsed||!s.rangeCount)return;const r=s.getRangeAt(0),n=r.commonAncestorContainer,c=(n.nodeType===1?n:n.parentNode).closest('.text-content[data-hid]');if(!c)return;
 const p=document.createRange();p.selectNodeContents(c);p.setEnd(r.startContainer,r.startOffset);const a=p.toString().length,txt=r.toString();if(txt.trim().length<2)return;
 sel={t:'new',c:c.dataset.hid,s:a,e:a+txt.length,txt:txt.trim().slice(0,220)};place(r.getBoundingClientRect())},12)}
dlg.addEventListener('mouseup',e=>{if(!cl(e,'#hltb'))onSel()});dlg.addEventListener('touchend',e=>{if(!cl(e,'#hltb'))onSel()});
dlg.addEventListener('mousedown',e=>{if(!cl(e,'#hltb'))tb.hidden=true});
dlg.addEventListener('click',e=>{const m=cl(e,'mark.hl');if(m&&getSelection().isCollapsed){sel={t:'old',id:m.dataset.id};place(m.getBoundingClientRect())}});
dlg.addEventListener('close',()=>{tb.hidden=true});
dbody.addEventListener('scroll',()=>{tb.hidden=true},{passive:true});
tb.onclick=e=>{const b=e.target.closest('button');if(!b||!sel)return;
 if(b.dataset.x){unwrap(sel.id);st.hl=st.hl.filter(h=>h.id!==sel.id);save();tb.hidden=true;return}
 const k=b.dataset.k;
 if(sel.t==='new'){const h={id:Date.now().toString(36)+Math.random().toString(36).slice(2,5),c:sel.c,s:sel.s,e:sel.e,k,txt:sel.txt};st.hl.push(h);wrap(h);getSelection().removeAllRanges()}
 else{const h=st.hl.find(x=>x.id===sel.id);if(h){h.k=k;$$(`mark.hl[data-id="${h.id}"]`).forEach(m=>m.style.setProperty('--hc',COL[k]))}}
 save();tb.hidden=true};

/* ---- bookmark + review ---- */
$('#bm').onclick=()=>{const n=cur();if(!n)return;const i=st.mark.indexOf(n);i<0?st.mark.push(n):st.mark.splice(i,1);save()};
$('#rv').onclick=()=>{const n=cur();if(!n)return;if(st.rev[n])delete st.rev[n];else st.rev[n]={box:0,due:Date.now()+DAY};save()};

/* ---- reading progress ---- */
let last=0,ticks=0;
setInterval(()=>{if(!dlg.open)return;const c=cur();if(!c)return;if(c!==last){last=c;ticks=0;st.last=c;save();return}ticks++;if(ticks===5&&!st.read.includes(c)){st.read.push(c);save()}},1000);

/* ---- panel ---- */
const pn=document.createElement('div');pn.id='mypanel';pn.hidden=true;document.body.appendChild(pn);
let tab='hl';
const rel=d=>{const x=Math.ceil((d-Date.now())/DAY);return x<=0?'<span class="due">موعد مرور رسیده</span>':'تا '+fa(x)+' روز دیگر'};
function render(){
 const H=st.hl,M=st.mark.slice().sort((a,b)=>a-b),R=Object.keys(st.rev).map(Number).sort((a,b)=>st.rev[a].due-st.rev[b].due),D=due();
 let body='';
 if(tab==='hl'){body=H.length?[...new Set(H.map(num))].sort((a,b)=>a-b).map(n=>`<h5>صفحهٔ ${fa(n)} · ${esc(title(n))}</h5>`+H.filter(h=>num(h)===n).map(h=>`<div class="mi" data-h="${h.id}" data-p="${n}"><i style="background:${COL[h.k]}"></i><span>${esc(h.txt)}</span><button type="button" data-dh="${h.id}" aria-label="حذف">🗑️</button></div>`).join('')).join('')+'<div class="acts"><button type="button" id="hcp">📋 کپی همه</button><button type="button" id="hcl">پاک کردن همه</button></div>':'<p class="empty">در باز کردن هر صفحه، متنی را با ماوس یا انگشت انتخاب کنید تا نوار رنگی ظاهر شود.</p>'}
 if(tab==='mk')body=M.length?M.map(n=>`<div class="mi" data-p="${n}"><span>★ صفحهٔ ${fa(n)} · ${esc(title(n))}</span><button type="button" data-dm="${n}" aria-label="حذف">🗑️</button></div>`).join(''):'<p class="empty">در بالای هر صفحه دکمهٔ «☆ نشان» را بزنید.</p>';
 if(tab==='rv')body=(R.length?`<p class="empty" style="padding-top:0">${D.length?`${fa(D.length)} صفحه برای مرور امروز آماده است.`:'فعلاً چیزی برای مرور نیست.'} فاصله‌ها: ۱، ۳، ۷، ۱۴ و ۳۰ روز.</p>`+R.map(n=>`<div class="mi" data-p="${n}"><span>🔁 صفحهٔ ${fa(n)} · ${esc(title(n))}<br><small>${rel(st.rev[n].due)}</small></span>${st.rev[n].due<=Date.now()?`<button type="button" class="rb" data-ok="${n}">✓ بلدم</button><button type="button" class="rb" data-no="${n}">↺ دوباره</button>`:''}<button type="button" data-dr="${n}" aria-label="حذف">🗑️</button></div>`).join(''):'<p class="empty">در بالای هر صفحه دکمهٔ «🔁 مرور» را بزنید تا به برنامهٔ مرور فاصله‌دار اضافه شود.</p>');
 pn.innerHTML=`<div class="mh"><b>🖍️ پنل من</b><button type="button" id="mx" class="rb">✕</button></div><div class="mt"><button type="button" data-t="hl" class="${tab==='hl'?'on':''}">هایلایت‌ها (${fa(H.length)})</button><button type="button" data-t="mk" class="${tab==='mk'?'on':''}">نشان‌ها (${fa(M.length)})</button><button type="button" data-t="rv" class="${tab==='rv'?'on':''}">مرور فعال (${fa(R.length)})</button></div>${body}`}
$('#mine').onclick=e=>{e.stopPropagation();pn.hidden=!pn.hidden;if(!pn.hidden){if(due().length&&tab==='hl'&&!st.hl.length)tab='rv';render()}};
document.addEventListener('click',e=>{if(!pn.hidden&&!cl(e,'#mypanel,#mine'))pn.hidden=true});
function go(n,hid){pn.hidden=true;location.hash='#p'+n;if(hid)setTimeout(()=>{const m=$(`#dialog-content mark.hl[data-id="${hid}"]`);if(m){m.scrollIntoView({block:'center'});m.style.outline='2px solid #e6a700';setTimeout(()=>m.style.outline='',2200)}},300)}
pn.onclick=e=>{const t=e.target;
 const tb_=t.closest('[data-t]');if(tb_){tab=tb_.dataset.t;render();return}
 if(t.closest('#mx')){pn.hidden=true;return}
 let b;
 if(b=t.closest('[data-dh]')){const id=b.dataset.dh;unwrap(id);st.hl=st.hl.filter(h=>h.id!==id);save();return}
 if(b=t.closest('[data-dm]')){st.mark=st.mark.filter(x=>x!==+b.dataset.dm);save();return}
 if(b=t.closest('[data-dr]')){delete st.rev[b.dataset.dr];save();return}
 if(b=t.closest('[data-ok]')){const r=st.rev[b.dataset.ok];r.box=Math.min(r.box+1,STEPS.length-1);r.due=Date.now()+STEPS[r.box]*DAY;save();return}
 if(b=t.closest('[data-no]')){const r=st.rev[b.dataset.no];r.box=0;r.due=Date.now()+DAY;save();return}
 if(t.closest('#hcl')){if(confirm('همهٔ هایلایت‌ها پاک شوند؟')){st.hl.forEach(h=>unwrap(h.id));st.hl=[];save()}return}
 if(t.closest('#hcp')){const tx=[...new Set(st.hl.map(num))].sort((a,b)=>a-b).map(n=>`صفحهٔ ${n} · ${title(n)}\n`+st.hl.filter(h=>num(h)===n).map(h=>'• '+h.txt).join('\n')).join('\n\n');try{navigator.clipboard.writeText(tx);t.closest('#hcp').textContent='✓ کپی شد'}catch{}return}
 const it=t.closest('.mi');if(it)go(+it.dataset.p,it.dataset.h)};

/* ---- ui refresh ---- */
function ui(){
 $('#rp').textContent=`مطالعه: ${fa(st.read.length)} از ${fa(TOTAL)} صفحه`;
 const d=due().length,mb=$('#mb');mb.hidden=!d;mb.textContent=fa(d);
 $$('.study-card').forEach(c=>{const n=+c.id.slice(1);c.classList.toggle('is-read',st.read.includes(n));c.classList.toggle('is-mark',st.mark.includes(n));c.classList.toggle('is-rev',!!st.rev[n])});
 const n=cur();if(n){$('#bm').classList.toggle('on',st.mark.includes(n));$('#bm').textContent=st.mark.includes(n)?'★ نشان‌دار':'☆ نشان';$('#rv').classList.toggle('on',!!st.rev[n]);$('#rv').textContent=st.rev[n]?'🔁 در مرور':'🔁 مرور'}
 const rs=$('#resume');if(st.last&&hero){if(!rs)hero.insertAdjacentHTML('afterbegin',`<a href="#p${st.last}" id="resume" class="resume">ادامه از صفحهٔ ${fa(st.last)}</a>`);else{rs.href='#p'+st.last;rs.textContent='ادامه از صفحهٔ '+fa(st.last)}}
 if(!pn.hidden)render()}
new MutationObserver(ui).observe($('#dialog-title'),{childList:true,characterData:true,subtree:true});
addEventListener('hashchange',ui);
ui();
})();
