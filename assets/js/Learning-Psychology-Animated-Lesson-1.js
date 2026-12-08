
(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const fa=n=>String(n).replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]).replace('.','٫');
const NS='http://www.w3.org/2000/svg';
const el=(t,a={},p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e};
const RM=false; /* demos always animate; see CSS note about reduced-motion */
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const sv=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}},gt=k=>{try{return localStorage.getItem(k)}catch(e){return null}};

/* theme */
const root=document.documentElement,tb=$('#theme');
function setTheme(t){root.dataset.theme=t;tb.textContent=t==='light'?'☀️':'🌙';sv('lrnTheme',t)}
setTheme(gt('lrnTheme')||'dark');
tb.onclick=()=>setTheme(root.dataset.theme==='light'?'dark':'light');

/* scroll progress, spy, reveal, glow, counters */
const bar=$('#bar'),topb=$('#top');
addEventListener('scroll',()=>{const h=document.documentElement;bar.style.width=(scrollY/(h.scrollHeight-innerHeight)*100)+'%';topb.classList.toggle('show',scrollY>700)},{passive:true});
topb.onclick=()=>scrollTo({top:0});
/* header hides when scrolling down, returns when scrolling up */
(()=>{const nv=$('#nav');let last=scrollY,tick=false;addEventListener('scroll',()=>{if(tick)return;tick=true;requestAnimationFrame(()=>{const y=scrollY,d=y-last;if(y<80)nv.classList.remove('hide');else if(d>6)nv.classList.add('hide');else if(d<-6)nv.classList.remove('hide');if(Math.abs(d)>6)last=y;tick=false})},{passive:true})})();
const links=$$('nav a');
const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){links.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id));const a=$('nav a.on');if(a){const c=a.parentElement,r=a.getBoundingClientRect(),cr=c.getBoundingClientRect();c.scrollBy({left:r.left+r.width/2-(cr.left+cr.width/2),behavior:'smooth'})}}}),{rootMargin:'-45% 0px -50% 0px'});
$$('section.ses').forEach(s=>spy.observe(s));
const rv=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');rv.unobserve(e.target);setTimeout(()=>e.target.classList.add('done'),1300)}}),{threshold:.08});
/* only animate loops while visible */
const watch=e=>{const v={on:true};new IntersectionObserver(x=>v.on=x[0].isIntersecting).observe(e);return v};
/* reliable SVG style helper (attribute changes never trigger CSS transitions) */
const css=(e,o)=>{for(const k in o)e.style[k]=o[k]};
const reflow=e=>e.getBoundingClientRect();
$$('.reveal').forEach(e=>rv.observe(e));
addEventListener('pointermove',e=>{const g=$('#glow');g.style.left=e.clientX+'px';g.style.top=e.clientY+'px'},{passive:true});
$$('[data-n]').forEach(e=>{const n=+e.dataset.n;let i=0;const t=setInterval(()=>{i++;e.textContent=fa(i);if(i>=n)clearInterval(t)},RM?1:90)});
/* card tilt */
$$('.card').forEach(c=>{c.addEventListener('pointermove',e=>{if(RM||e.pointerType!=='mouse')return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(1200px) rotateX(${-y*2.2}deg) rotateY(${x*2.2}deg)`});c.addEventListener('pointerleave',()=>c.style.transform='')});

/* hero neural network */
(()=>{const cv=$('#net'),cx=cv.getContext('2d');let W,H,P=[],m={x:-999,y:-999};
const rs=()=>{W=cv.width=cv.offsetWidth*devicePixelRatio;H=cv.height=cv.offsetHeight*devicePixelRatio;const n=Math.min(90,Math.floor(W/devicePixelRatio/12));P=Array.from({length:n},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.5*devicePixelRatio,vy:(Math.random()-.5)*.5*devicePixelRatio}))};
rs();addEventListener('resize',rs);
cv.parentElement.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();m.x=(e.clientX-r.left)*devicePixelRatio;m.y=(e.clientY-r.top)*devicePixelRatio});
let pulse=0;
const hv={on:true};new IntersectionObserver(x=>hv.on=x[0].isIntersecting).observe(cv);
(function f(){if(!hv.on){requestAnimationFrame(f);return}cx.clearRect(0,0,W,H);pulse+=.02;const D=150*devicePixelRatio;
P.forEach(p=>{p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;const dx=p.x-m.x,dy=p.y-m.y,d=Math.hypot(dx,dy);if(d<140*devicePixelRatio){p.x+=dx/d*1.6;p.y+=dy/d*1.6}});
for(let i=0;i<P.length;i++){for(let j=i+1;j<P.length;j++){const d=Math.hypot(P[i].x-P[j].x,P[i].y-P[j].y);if(d<D){cx.strokeStyle=`rgba(124,92,255,${(1-d/D)*.55})`;cx.lineWidth=devicePixelRatio;cx.beginPath();cx.moveTo(P[i].x,P[i].y);cx.lineTo(P[j].x,P[j].y);cx.stroke()}}
const r=(2+Math.sin(pulse+i)*1.2)*devicePixelRatio;cx.fillStyle=i%3?'#22d3ee':'#ff6bb5';cx.beginPath();cx.arc(P[i].x,P[i].y,r,0,7);cx.fill()}
if(!RM)requestAnimationFrame(f)})()})();

const ART={"79": "assets/img/0d30f2ea133c.webp", "83": "assets/img/53d84b52291a.webp", "92": "assets/img/afc55c5625e1.webp", "100": "assets/img/9bb2219257e8.webp", "14": "assets/img/5d467c8249a3.webp", "27": "assets/img/49d07c3157bc.webp", "54": "assets/img/f843f9045b3f.webp", "71": "assets/img/fcb0c3a5e554.webp"};
﻿/* ================= generic multiple-choice trainer ================= */
function mcq(root,items,labels,doneMsg){
  let i=0,sc=0;
  const render=()=>{
    if(i>=items.length){
      root.innerHTML=`<div style="text-align:center;padding:8px"><div style="font-size:46px">${sc===items.length?'🏆':sc>=items.length*.7?'🎉':'💪'}</div><div class="ro">${fa(sc)} / ${fa(items.length)}</div><p style="color:var(--muted);margin:6px 0 12px">${doneMsg||'یک دور دیگر هم امتحان کن.'}</p><button class="btn p" data-r>↺ دوباره</button></div>`;
      $('[data-r]',root).onclick=()=>{i=0;sc=0;render()};if(sc===items.length)confetti();return}
    const [q,a,why]=items[i];
    root.innerHTML=`<small style="color:var(--a2)">${fa(i+1)} از ${fa(items.length)}</small><p style="margin:8px 0 12px;font-weight:700">${q}</p><div class="btns">${labels.map((l,k)=>`<button class="btn" data-k="${k}">${l}</button>`).join('')}</div><div class="note" hidden></div><div class="btns"><button class="btn p" data-n hidden>بعدی ←</button></div>`;
    const bs=$$('[data-k]',root),nt=$('.note',root),nx=$('[data-n]',root);
    bs.forEach(b=>b.onclick=()=>{const k=+b.dataset.k;bs.forEach(x=>x.disabled=true);bs[a].classList.add('ok');if(k===a)sc++;else b.classList.add('no');
      nt.hidden=false;nt.className='note '+(k===a?'ok':'warn');nt.innerHTML=(k===a?'✅ درست! ':'❌ نه. ')+why;nx.hidden=false;nx.textContent=i===items.length-1?'نتیجه ←':'بعدی ←'});
    nx.onclick=()=>{i++;render()}};
  render()}

/* ===== S1: Kimble classifier ===== */
mcq($('#kq'),[
 ['کودکی حدود ۱۲ ماهگی خودبه‌خود راه رفتن را شروع می‌کند.',1,'این <b>رسش</b> است: تغییر قطعی رشد که تابع یادگیری نیست.'],
 ['دانشجویی با مرور مکرر یک فرمول را یاد می‌گیرد و هفته‌ها بعد هم درست به کار می‌برد.',0,'تجربه/تمرین + تغییر نسبتاً پایدار در توان رفتاری: یادگیری است.'],
 ['پس از نوشیدن قهوه، تمرکز فرد موقتاً بالا می‌رود.',1,'<b>تغییر گذرا</b> است؛ نسبتاً پایدار نیست، پس یادگیری نیست.'],
 ['موش‌های گروه دوم تولمن در ۱۰ روز بدون غذا مسیر ماز را آموختند، اما نشان ندادند.',0,'توان رفتاری (رفتار بالقوه) تغییر کرده است؛ یادگیری رخ داده حتی بدون عملکرد.'],
 ['پرش پا هنگام ضربهٔ پزشک به زانو.',1,'<b>بازتاب</b> پاسخ غیرشرطی است و تابع یادگیری نیست.'],
 ['گربه‌ای با شنیدن «پیش‌پیش» برای گرفتن غذا می‌آید.',0,'شرطی‌سازی: تغییری پایدار در رفتار در اثر تجربه است.']
],['بله، یادگیری است','نه، یادگیری نیست'],'تعریف کیمبل را روی هر موقعیتی می‌توانی پیاده کنی.');

/* ===== S1: Tolman latent learning ===== */
(()=>{const s=$('#tol'),sl=$('#tolDay'),inf=$('#tolInfo'),ex=$('#tolExp'),pl=$('#tolPlay'),dv=$('#tolDayV');
const W=500,H=230,L=38,R=14,T=14,Bt=34,N=17;
const A=[9,8,7.1,6.3,5.6,4.9,4.3,3.8,3.3,3,2.7,2.5,2.3,2.2,2.1,2,1.9];
const Bv=[9,8.9,8.9,8.8,8.8,8.7,8.7,8.6,8.6,8.5,2.7,2.5,2.3,2.2,2.1,2,1.9];
const Ex=Bv.map((v,i)=>i<10?v:1.9+(8.5-1.9)*Math.pow(.78,i-9));
const x=d=>L+(d-1)/(N-1)*(W-L-R),y=v=>T+(1-v/10)*(H-T-Bt);
for(let v=0;v<=10;v+=2){el('line',{x1:L,x2:W-R,y1:y(v),y2:y(v),stroke:'var(--line)'},s);const t=el('text',{x:L-8,y:y(v)+4,'text-anchor':'end',fill:'var(--muted)','font-size':12},s);t.textContent=fa(v)}
for(let d=1;d<=N;d+=2){const t=el('text',{x:x(d),y:H-14,'text-anchor':'middle',fill:'var(--muted)','font-size':12},s);t.textContent=fa(d)}
const tt=el('text',{x:W/2,y:H-1,'text-anchor':'middle',fill:'var(--muted)','font-size':12},s);tt.textContent='روز';
const ty=el('text',{x:10,y:T+8,fill:'var(--muted)','font-size':12},s);ty.textContent='خطا';
el('line',{x1:x(10.5),x2:x(10.5),y1:T,y2:H-Bt,stroke:'var(--a5)','stroke-dasharray':'5 5'},s);
const fl=el('text',{x:x(10.5)+6,y:T+12,fill:'var(--a5)','font-size':13,'text-anchor':'end'},s);fl.textContent='شروع غذا برای گروه ب';
const pE=el('path',{fill:'none',stroke:'var(--a5)','stroke-width':3,'stroke-dasharray':'6 6',opacity:0},s);
const pA=el('path',{fill:'none',stroke:'var(--a4)','stroke-width':4,'stroke-linecap':'round','stroke-linejoin':'round'},s);
const pB=el('path',{fill:'none',stroke:'var(--a3)','stroke-width':4,'stroke-linecap':'round','stroke-linejoin':'round'},s);
const dA=el('circle',{r:6,fill:'var(--a4)'},s),dB=el('circle',{r:6,fill:'var(--a3)'},s);
const lg=(c,tx,yy)=>{el('rect',{x:W-R-170,y:yy-9,width:12,height:12,rx:3,fill:c},s);const t=el('text',{x:W-R-152,y:yy+2,fill:'var(--ink)','font-size':12},s);t.textContent=tx};

const path=(arr,d)=>{let p='';for(let i=0;i<d;i++)p+=(i?'L':'M')+x(i+1)+' '+y(arr[i]);return p};
function upd(){const d=+sl.value;pA.setAttribute('d',path(A,d));pB.setAttribute('d',path(Bv,d));dA.setAttribute('cx',x(d));dA.setAttribute('cy',y(A[d-1]));dB.setAttribute('cx',x(d));dB.setAttribute('cy',y(Bv[d-1]));
 const showE=ex.classList.contains('on')&&d>10;pE.setAttribute('opacity',showE?1:0);if(showE){let p='';for(let i=9;i<d;i++)p+=(i>9?'L':'M')+x(i+1)+' '+y(Ex[i]);pE.setAttribute('d',p)}
 dv.textContent='روز '+fa(d);
 inf.className='note'+(d>10?' ok':'');
 inf.innerHTML=d<=10?`روز ${fa(d)}: گروه الف (غذا می‌گیرد) خطا ≈ <b>${fa(A[d-1])}</b>؛ گروه ب (بدون غذا) ≈ <b>${fa(Bv[d-1])}</b>. گروه ب ظاهراً چیزی یاد نمی‌گیرد…`:
 `روز ${fa(d)}: غذا برای گروه ب شروع شد و خطایش <b>ناگهان</b> به سطح گروه الف رسید (${fa(Bv[d-1])}). او در ۱۰ روز قبل مسیر را <b>آموخته بود</b> (یادگیری پنهان) و فقط دلیلی برای نشان دادنش نداشت.${showE?' خطِ زردِ خط‌چین یعنی اگر تقویت علت یادگیری بود، باید ملایم و چندروزه پایین می‌آمد.':''}`}
sl.oninput=upd;ex.onclick=()=>{ex.classList.toggle('on');upd()};
let tm=null;pl.onclick=()=>{if(tm){clearInterval(tm);tm=null;pl.textContent='▶ پخش';return}if(+sl.value>=N)sl.value=1;pl.textContent='⏸ توقف';tm=setInterval(()=>{if(+sl.value>=N){clearInterval(tm);tm=null;pl.textContent='▶ پخش';return}sl.value=+sl.value+1;upd()},420)};
upd()})();

/* ===== S2: Piaget schema ===== */
(()=>{const AN={cat:{e:'🐱',n:'گربه',f:['چهارپا','پشم','کوچک','دم','سبیل']},dog:{e:'🐶',n:'سگ',f:['چهارپا','پشم','کوچک','دم','پارس']},cow:{e:'🐮',n:'گاو',f:['چهارپا','بزرگ','شاخ','دم']},horse:{e:'🐴',n:'اسب',f:['چهارپا','بزرگ','یال','دم']},rabbit:{e:'🐰',n:'خرگوش',f:['چهارپا','پشم','کوچک','گوش دراز']}};
const sim=(a,b)=>{const A=new Set(AN[a].f),B=AN[b].f;const i=B.filter(x=>A.has(x)).length;return i/(A.size+B.length-i)};
let sch,ca,cc,last,tmo;
const bt=$('#piaA'),say=$('#piaSay'),seen=$('#piaSeen'),inf=$('#piaInfo'),fix=$('#piaFix'),ps=$('#piaS'),g=$('#piaG'),eq=$('#piaEq');
const eqSet=(t,v,c)=>{eq.textContent=t;g.style.width=v+'%';g.style.background=c};
function draw(){ps.innerHTML=sch.map(k=>`<span class="pill">${AN[k].e} ${AN[k].n}</span>`).join('');$('#piaCA').textContent=fa(ca);$('#piaCC').textContent=fa(cc)}
function reset(){sch=['cat'];ca=0;cc=0;last=null;clearTimeout(tmo);say.textContent='یک حیوان انتخاب کن 👆';seen.textContent='❔';fix.hidden=true;inf.textContent='جذب: اطلاعات قبلی کافی است (درست یا غلط). انطباق: کافی نیست و طرحوارهٔ تازه ساخته می‌شود.';eqSet('تعادل',100,'var(--good)');draw()}
function accommodate(k,why){sch.push(k);cc++;eqSet('عدم تعادل',30,'var(--bad)');say.textContent='این چیست؟! اطلاعاتم کافی نیست…';inf.innerHTML=why;fix.hidden=true;draw();
 tmo=setTimeout(()=>{say.textContent=`آها! «${AN[k].n}»`;eqSet('تعادل',100,'var(--good)')},1300)}
function show(k){clearTimeout(tmo);last=k;seen.textContent=AN[k].e;fix.hidden=true;
 if(sch.includes(k)){ca++;say.textContent=`«${AN[k].n}!»`;inf.innerHTML='<b>جذب (درست):</b> اطلاعات قبلی کافی است؛ نیازی به یادگیری جدید نیست.';eqSet('تعادل',100,'var(--good)');draw();return}
 let best=null,bs=0;sch.forEach(s=>{const v=sim(k,s);if(v>bs){bs=v;best=s}});
 if(bs>=.5){ca++;say.textContent=`«${AN[best].n}!»`;inf.innerHTML=`<b>جذب (نادرست):</b> شباهت ≈ ${fa(Math.round(bs*100))}٪ است؛ کودک بدون پرسیدن آن را «${AN[best].n}» می‌نامد. درست یا نادرست بودن مهم نیست، مهم این است که با ساخت قبلی پاسخ داده.`;eqSet('تعادل',100,'var(--good)');fix.hidden=false;draw()}
 else accommodate(k,`<b>انطباق:</b> شباهت به طرحواره‌های موجود فقط ≈ ${fa(Math.round(bs*100))}٪ است؛ اطلاعات قبلی کافی نیست، پس طرحوارهٔ جدید «${AN[k].n}» ساخته می‌شود.`)}
Object.keys(AN).forEach(k=>{const b=document.createElement('button');b.className='btn';b.textContent=AN[k].e+' '+AN[k].n;b.onclick=()=>show(k);bt.appendChild(b)});
fix.onclick=()=>{if(last&&!sch.includes(last))accommodate(last,`<b>انطباق پس از اصلاح:</b> مادر می‌گوید «این ${AN[last].n} است» ← تعارض ← عدم تعادل ← ساخت طرحوارهٔ جدید.`)};
$('#piaReset').onclick=reset;reset()})();

/* ===== S2: longitudinal vs cross-sectional ===== */
(()=>{const box=$('#lcBox'),nt=$('#lcNote'),bs=$$('[data-m]',$('#lcBox').parentElement);let mode='L',tm;
function draw(){clearInterval(tm);
 if(mode==='L'){box.innerHTML=`<div class="lcrow"><span>یک گروه</span>${Array.from({length:8},(_,i)=>`<i class="lcc" data-i="${i}">${fa(i+1)}</i>`).join('')}</div><div class="lcT">⏱ زمان: <b>۸ ترم (۴ سال)</b> — هزینه: زیاد</div>`;
  nt.innerHTML='<b>مزیت:</b> همان افراد در طول زمان دنبال می‌شوند. <b>عیب:</b> بسیار طولانی و پرهزینه؛ در عمل تقریباً انجام نمی‌شود.';
  const cs=$$('.lcc',box);let i=0;tm=setInterval(()=>{cs.forEach((c,k)=>c.classList.toggle('lit',k<=i));i=(i+1)%(cs.length+2)},520)}
 else{box.innerHTML=[1,2,3,4].map(n=>`<div class="lcrow"><span>گروه ترم ${fa(n)}</span>${Array.from({length:8},(_,i)=>`<i class="lcc ${i===n-1?'lit':'dim'}">${i===n-1?'✔':''}</i>`).join('')}</div>`).join('')+'<div class="lcT">⏱ زمان: <b>یک نوبت (همین حالا)</b> — هزینه: کم</div>';
  nt.innerHTML='<b>مزیت:</b> سریع و ارزان. <b>عیب:</b> این افراد همان دانشجویان ترم اول نیستند؛ ده‌ها ویژگی‌شان متفاوت است.'}}
bs.forEach(b=>b.onclick=()=>{mode=b.dataset.m;bs.forEach(x=>x.classList.toggle('on',x===b));draw()});draw()})();

/* ===== S2: knowledge obsolescence ===== */
(()=>{const r=$('#obR'),g=$('#obG'),y=$('#obY'),v=$('#obRv');g.innerHTML=Array.from({length:20},(_,i)=>`<i title="سال ${fa(i+1)}"></i>`).join('');const cs=$$('i',g);
function upd(){const k=+r.value,yrs=100/k;v.textContent=fa(k)+'٪';y.textContent='≈ '+fa(Math.round(yrs*10)/10)+' سال';y.style.color=yrs<5?'var(--bad)':yrs<10?'var(--a5)':'var(--a4)';
 cs.forEach((c,i)=>{const done=(i+1)*k;c.style.background=done<100?'linear-gradient(135deg,var(--a2),var(--a1))':(done-k<100?'var(--bad)':'var(--line)');c.style.opacity=done-k<100?1:.45})}
r.oninput=upd;upd()})();

/* ===== S3: who said it ===== */
mcq($('#who'),[
 ['«دانش به شکل ارثی و ژنتیکی به ما می‌رسد و با درون‌نگری کشف می‌شود.»',0,'افلاطون: خرد ارثی است و با اندیشیدن روی ذهن کشف می‌شود (تبیین نادرست از منشأ خرد).'],
 ['«هیچ چیز در ذهن نیست مگر اینکه از راه حواس دریافت شده باشد.»',1,'ارسطو: دانش نتیجهٔ تجربهٔ حسی است؛ چیزی که امروز به آن باور داریم.'],
 ['«ذهن کودک هنگام تولد مانند یک لوح سفید است.»',2,'جان لاک و مفهوم لوح سفید (Tabula Rasa)؛ طرفدار ارسطو.'],
 ['«اگر اندیشه‌ها فطری بودند، همهٔ مردم باید مثل هم فکر می‌کردند.»',2,'استدلال لاک در رد اندیشه‌های فطری.'],
 ['«قوای ذهنی در جای خاصی از مغز قرار دارند و در افراد متفاوت‌اند.»',3,'فرانتس ژوزف گال، بنیان‌گذار روان‌شناسی قوای ذهنی؛ پیامد مثبت: شناخت مغز.']
],['افلاطون','ارسطو','لاک','گال'],'نزاع افلاطون و ارسطو هنوز در بحث وراثت و محیط زنده است.');

/* ===== S3: forgetting curve ===== */
(()=>{const s=$('#fg'),W=500,H=240,L=40,R=14,T=14,Bt=40,D=20;let type='n',rev=new Set();
const x=t=>L+t/D*(W-L-R),y=v=>T+(1-v/100)*(H-T-Bt);
for(let v=0;v<=100;v+=25){el('line',{x1:L,x2:W-R,y1:y(v),y2:y(v),stroke:'var(--line)'},s);const t=el('text',{x:L-6,y:y(v)+4,'text-anchor':'end',fill:'var(--muted)','font-size':12},s);t.textContent=fa(v)+'٪'}
[0,1,3,7,14,20].forEach(d=>{const t=el('text',{x:x(d),y:H-22,'text-anchor':'middle',fill:'var(--muted)','font-size':12},s);t.textContent=fa(d)});
const tx=el('text',{x:W/2,y:H-6,'text-anchor':'middle',fill:'var(--muted)','font-size':12},s);tx.textContent='روز پس از یادگیری';
el('rect',{x:x(0),y:T,width:x(1)-x(0),height:H-T-Bt,fill:'var(--bad)',opacity:.12},s);
const lb=el('text',{x:x(1)+4,y:T+16,fill:'var(--bad)','font-size':13,'text-anchor':'end'},s);lb.textContent='۲۴ ساعت اول: بیشترین افت';
const rg=el('g',{},s),area=el('path',{fill:'var(--a1)',opacity:.18},s),ln=el('path',{fill:'none',stroke:'var(--a2)','stroke-width':4,'stroke-linecap':'round','stroke-linejoin':'round'},s);
const H_=$('#fgH'),Hv=$('#fgHv'),rv=$('#fgRv');
[1,3,7].forEach(d=>{const b=document.createElement('button');b.className='btn';b.textContent='مرور در روز '+fa(d);b.onclick=()=>{rev.has(d)?rev.delete(d):rev.add(d);b.classList.toggle('on',rev.has(d));upd()};rv.appendChild(b)});
function ret(t){const h=+H_.value,S0=type==='n'?.6:7,fl=Math.min(92,(type==='n'?18:52)+3*h);const rs=[...rev].sort((a,b)=>a-b);let last=0,k=0;rs.forEach(r=>{if(r<=t){last=r;k++}});const S=S0*(1+.4*h)*Math.pow(2.2,k);return fl+(100-fl)*Math.exp(-(t-last)/S)}
function upd(){Hv.textContent=fa(H_.value);let p='M'+x(0)+' '+y(100);let started=false;
 const pts=[];for(let t=0;t<=D+1e-9;t+=.1)pts.push([+t.toFixed(2),ret(t)]);
 let d='';pts.forEach(([t,v],i)=>{d+=(i?'L':'M')+x(t)+' '+y(v)});ln.setAttribute('d',d);
 area.setAttribute('d',d+'L'+x(D)+' '+y(0)+'L'+x(0)+' '+y(0)+'Z');
 rg.innerHTML='';[...rev].forEach(r=>{el('line',{x1:x(r),x2:x(r),y1:T,y2:H-Bt,stroke:'var(--a5)','stroke-dasharray':'4 4'},rg)});
 $('#fgD1').textContent=fa(Math.round(ret(1)))+'٪';$('#fgD7').textContent=fa(Math.round(ret(7)))+'٪'}
$$('[data-t]',s.parentElement).forEach(b=>b.onclick=()=>{type=b.dataset.t;$$('[data-t]',s.parentElement).forEach(x=>x.classList.toggle('on',x===b));upd()});
H_.oninput=upd;upd()})();

/* ===== S3: nonsense syllables game ===== */
(()=>{const root=$('#syl'),NS=['ZOF','KEB','MIJ','TAV','LUP','GEH','WOS','DUK'],MW=['SUN','TREE','BOOK','MILK','LAMP','DOOR','FISH','BIRD'];let res={};
function intro(){root.innerHTML=`<div class="btns"><button class="btn p" data-g="n">▶ دور ۱: هجاهای بی‌معنا</button><button class="btn p" data-g="m">▶ دور ۲: کلمات معنادار</button></div><div class="note">${res.n!=null||res.m!=null?`نتیجه‌ها — بی‌معنا: <b>${res.n!=null?fa(res.n)+' از ۸':'—'}</b> · معنادار: <b>${res.m!=null?fa(res.m)+' از ۸':'—'}</b>${res.n!=null&&res.m!=null?(res.m>res.n?' ← مطلب معنادار راحت‌تر یاد گرفته شد.':res.m===res.n?' ← این بار برابر شد؛ اما معمولاً مطلب معنادار سریع‌تر یاد گرفته می‌شود.':' ← جالب! معمولاً مطلب معنادار سریع‌تر یاد گرفته می‌شود.'):''}`:'ابینگهاوس برای حذف تجربهٔ قبلی، هجاهای سه‌حرفی بی‌معنا ساخت؛ یادگیری آن‌ها زمان زیادی می‌برد، چون چیزی در ذهن نیست که با آن «قالب» شوند.'}</div>`;$$('[data-g]',root).forEach(b=>b.onclick=()=>play(b.dataset.g))}
function play(k){const L=k==='n'?NS:MW;let t=8;root.innerHTML=`<div class="sylg">${L.map(w=>`<span>${w}</span>`).join('')}</div><div class="qbar"><i id="sylB" style="width:100%;transition:width 8s linear"></i></div><div style="text-align:center;color:var(--muted)">حفظ کن… <b id="sylT">۸</b></div>`;
 requestAnimationFrame(()=>{const b=$('#sylB');if(b)b.style.width='0'});
 const iv=setInterval(()=>{t--;const e=$('#sylT');if(e)e.textContent=fa(t);if(t<=0){clearInterval(iv);ask(k,L)}},1000)}
function ask(k,L){root.innerHTML=`<p style="margin-bottom:8px">هرچه یادت مانده بنویس (با فاصله یا خط جدا کن):</p><textarea id="sylA" rows="3" dir="ltr" style="width:100%;padding:10px;border-radius:12px;border:1px solid var(--line);background:var(--card-s);color:var(--ink);font:inherit"></textarea><div class="btns"><button class="btn p" id="sylOk">ثبت</button></div>`;$('#sylOk').onclick=()=>{const got=$('#sylA').value.toUpperCase().split(/[\s,،;]+/).filter(Boolean);const n=L.filter(w=>got.includes(w)).length;res[k]=n;
 root.innerHTML=`<div style="text-align:center"><div class="ro">${fa(n)} از ۸</div><div class="sylg" style="margin-top:10px">${L.map(w=>`<span class="${got.includes(w)?'ok':'no'}">${w}</span>`).join('')}</div></div><div class="btns"><button class="btn p" id="sylBk">ادامه</button></div>`;$('#sylBk').onclick=intro}}
intro()})();

/* ===== S3: PQ4R ===== */
(()=>{const ST=[['پ','پیش‌خوانی','Preview','کوتاه (حدود ۵ دقیقه)',5,'نگاه اجمالی به سرفصل‌ها؛ ساختن چارچوب ذهنی پیش از خواندن.'],['س','سؤال کردن','Question','کوتاه (حدود ۵ دقیقه)',5,'برای هر بخش از خودت سؤال بساز.'],['خ','خواندن','Read','طولانی',28,'خواندن دقیق و فعال برای پاسخ‌دادن به سؤال‌ها.'],['ت','تفکر / تأمل','Reflect','کوتاه (زیر ۵ دقیقه)',4,'در حین خواندن دربارهٔ معنا و ارتباط با دانسته‌ها فکر کن.'],['ا','از حفظ گفتن','Recite','طولانی‌ترین و باارزش‌ترین',40,'بدون نگاه به متن، مطلب را بیان کن؛ مؤثرترین گام.'],['م','مرور','Review','—',10,'مرور کلی و سنجیدن آنچه یاد گرفته‌ای.']];
const c=$('#pqC'),n=$('#pqN');c.innerHTML=ST.map((x,i)=>`<button class="pqs" data-i="${i}"><b>${x[0]}</b><span>${x[1]}</span><div class="pqb"><i style="--w:${x[4]*2}%"></i></div><small>${x[3]}</small></button>`).join('');
const bs=$$('.pqs',c);function sel(i,upto){bs.forEach((b,k)=>b.classList.toggle('lit',upto?k<=i:k===i));const x=ST[i];n.innerHTML=`<b>${x[0]} — ${x[1]} (${x[2]})</b>: ${x[5]} <span style="color:var(--muted)">· زمان: ${x[3]}</span>`}
let tm;bs.forEach((b,i)=>b.onclick=()=>{clearInterval(tm);sel(i,false)});
$('#pqPlay').onclick=()=>{clearInterval(tm);let i=0;sel(0,true);tm=setInterval(()=>{i++;if(i>=ST.length){clearInterval(tm);return}sel(i,true)},1500)}})();

/* ===== S4: schools ===== */
(()=>{const S=[['وونت','اراده‌گرایی','Voluntarism · لایپزیک ۱۸۷۹','نخستین مکتب روان‌شناسی (آلمان)؛ موضوع: <b>هوشیاری</b>. روش: اندریافت — بازبینی و ترکیب خلاق عناصر فکر، پس روشی <b>فعال</b> است.'],['تیچنر','ساخت‌گرایی','Structuralism · دانشگاه کرنل','موضوع باز هم هوشیاری، اما روش <b>منفعل</b> (درون‌نگری): تجزیهٔ فکر به اجزای سازنده‌اش؛ مثلاً ابعاد، رنگ و کاربرد یک کیف.'],['جیمز · انجل · دیویی','کارکردگرایی','Functionalism · تأثیر داروین','پرسش: «کارکرد هوشیاری چیست؟» هوشیاری چگونه به سازگاری ارگانیسم با محیط کمک می‌کند.'],['واتسون','رفتارگرایی','Behaviorism · آلبرت کوچک','هوشیاری علمی‌مطالعه‌پذیر نیست (درون‌نگری لازم دارد)؛ موضوع باید <b>رفتار مشاهده‌پذیر</b> باشد.']];
const b=$('#schB'),i=$('#schI');S.forEach((x,k)=>{const e=document.createElement('button');e.className='btn';e.innerHTML=`${fa(k+1)} · ${x[0]}`;e.onclick=()=>{$$('.btn',b).forEach(z=>z.classList.toggle('on',z===e));i.innerHTML=`<b style="font-size:18px">${x[1]}</b> <span class="chip">${x[2]}</span><br>${x[3]}`};b.appendChild(e)});
b.firstChild.click()})();

/* ===== S4: puzzle box ===== */
(()=>{const BH=['چنگ زدن به دیوارهٔ جعبه','گاز گرفتن میله‌ها','تلاش برای رد شدن از میله‌ها','میو کردن و دور خود چرخیدن','لیسیدن بدن','فشار دادن به کف جعبه','کشیدن حلقه ✔'],TG=6;let w,lat;
const sb=$('#pbS'),sc=$('#pbC'),lg=$('#pbLog');
function drawBox(){sb.innerHTML='';el('rect',{x:40,y:40,width:220,height:130,rx:10,fill:'var(--card-s)',stroke:'var(--a1)','stroke-width':3},sb);for(let i=0;i<9;i++)el('line',{x1:60+i*22,x2:60+i*22,y1:40,y2:170,stroke:'var(--muted)','stroke-width':2,opacity:.6},sb);
 el('circle',{cx:230,cy:60,r:11,fill:'none',stroke:'var(--a5)','stroke-width':4},sb);const t=el('text',{x:150,y:110,'text-anchor':'middle','font-size':54},sb);t.textContent='🐱';const f=el('text',{x:285,y:150,'font-size':30},sb);f.textContent='🐟';const l=el('text',{x:150,y:28,'text-anchor':'middle',fill:'var(--muted)','font-size':13},sb);l.textContent='حلقه ⭕ را بکش تا در باز شود'}
function drawChart(){sc.innerHTML='';const M=Math.max(8,...lat),n=Math.max(30,lat.length),bw=(270)/n;el('line',{x1:20,x2:290,y1:160,y2:160,stroke:'var(--muted)'},sc);
 lat.forEach((v,i)=>{el('rect',{x:20+i*bw+1,y:160-v/M*140,width:Math.max(2,bw-2),height:v/M*140,rx:2,fill:v<=2?'var(--a4)':v<=4?'var(--a2)':'var(--a1)'},sc)});
 const m=el('text',{x:24,y:16,fill:'var(--muted)','font-size':12},sc);m.textContent='حداکثر: '+fa(M);const k=el('text',{x:290,y:176,'text-anchor':'end',fill:'var(--muted)','font-size':12},sc);k.textContent='شمارهٔ کوشش ←'}
function trial(){let tot=w.reduce((a,b)=>a+b,0),n=0,log=[];while(n<80){n++;let r=Math.random()*tot,k=0;while(k<w.length-1&&r>w[k]){r-=w[k];k++}log.push(k);if(k===TG)break}
 lat.push(n);w[TG]+=.55;return log}
function run(c){let log;for(let i=0;i<c;i++)log=trial();drawChart();const n=lat.length,last=lat[n-1];lg.innerHTML=`کوشش <b>${fa(n)}</b>: ${last===1?'گربه همان اول حلقه را کشید!':`پس از <b>${fa(last)}</b> تلاش`} خارج شد.<br><span style="color:var(--muted);font-size:13px">رفتارهای این کوشش: ${log.slice(0,6).map(k=>BH[k]).join(' ← ')}${log.length>6?' ← …':''}</span>`}
function reset(){w=BH.map(()=>1);lat=[];drawBox();drawChart();lg.textContent='یک کوشش اجرا کن…'}
$('#pb1').onclick=()=>run(1);$('#pb10').onclick=()=>run(10);$('#pbR').onclick=reset;reset()})();

/* ===== S5: respondent vs operant ===== */
mcq($('#rs'),[
 ['ترشح بزاق هنگام دیدن غذا.',0,'پاسخ‌گر: محرک مشخصِ پیشایند پاسخ را ایجاد می‌کند.'],
 ['نوشتن در کلاس.',1,'کنشگر: به محرک مشخصی نیاز ندارد؛ پیامد آن را کنترل می‌کند (برخی می‌نویسند، برخی نه).'],
 ['تنگ شدن مردمک چشم هنگام نور زیاد.',0,'پاسخ‌گر: همهٔ افراد یکسان و غیرارادی پاسخ می‌دهند.'],
 ['موشی که اهرم را فشار می‌دهد تا غذا بگیرد.',1,'کنشگر: رفتار از خود ارگانیسم صادر می‌شود و با پیامدش کنترل می‌شود.'],
 ['عطسه هنگام تحریک مخاط بینی.',0,'پاسخ‌گر: بازتابی غیرارادی با محرک مشخص.'],
 ['رانندگی کردن.',1,'کنشگر: ارادی و آگاهانه؛ افراد بر اساس پیامدها متفاوت رفتار می‌کنند.'],
 ['پرش زانو هنگام ضربهٔ پزشک.',0,'پاسخ‌گر (بازتاب)؛ بازتاب‌ها اصلاً تابع یادگیری نیستند.'],
 ['حرف زدن با دوستان.',1,'کنشگر: رفتار ارادی که پیامدهایش آن را کنترل می‌کند.']
],['پاسخ‌گر (نوع S)','کنشگر (نوع R)'],'قاعده: محرک پیشایند ← پاسخ‌گر؛ پیامد ← کنشگر.');

/* ===== S5: revised effect/exercise ===== */
(()=>{const box=$('#efB'),nt=$('#efN');const D={0:[['تشویق (۱ واحد)',50],['تنبیه (۱ واحد)',-50],['تمرین و تکرار طوطی‌وار',40]],1:[['تشویق (۱ واحد)',50],['تنبیه (۱ واحد)',-10],['تمرین و تکرار طوطی‌وار',3]]};
const N={0:'پیش از ۱۹۳۰: اثر تشویق و تنبیه را متقارن می‌دانست و تمرین به‌تنهایی پیوند را نیرومند می‌کرد (قانون استفاده).',1:'پس از ۱۹۳۰: تشویق رفتار را بسیار تغییر می‌دهد ولی تنبیه در کاهش رفتار چندان مؤثر نیست؛ تکرار طوطی‌وار هم پیوند را نیرومند نمی‌کند (۲۰ بار نوشتن، یادگیری نیست). اگر قرار است تنبیه شود، باید با حداکثر شدت باشد، نه خفیف و تدریجی.'};
box.innerHTML=D[1].map(()=>`<div class="efr"><span></span><div class="eft"><u></u><i></i></div><b></b></div>`).join('');
const rows=$$('.efr',box);let first=true;
function set(p){const d=D[p];rows.forEach((r,i)=>{$('span',r).textContent=d[i][0];const v=d[i][1],f=$('i',r);f.className=v>=0?'pos':'neg';f.style.width=Math.abs(v)/2+'%';$('b',r).textContent=(v>0?'+':'')+fa(v)});nt.textContent=N[p]}
$$('[data-p]',box.parentElement).forEach(b=>b.onclick=()=>{$$('[data-p]',box.parentElement).forEach(x=>x.classList.toggle('on',x===b));set(+b.dataset.p)});
set(1)})();

/* ===== S5: food value across a meal ===== */
(()=>{const s=$('#mlS'),r=$('#mlR'),W=500,H=200,L=14,R=14,T=16,Bt=34;const x=v=>L+v/100*(W-L-R),f=v=>Math.cos(Math.PI*v/100),y=u=>T+(1-(u+1)/2)*(H-T-Bt);
el('rect',{x:x(0),y:T,width:x(35)-x(0),height:H-T-Bt,fill:'var(--good)',opacity:.12},s);el('rect',{x:x(35),y:T,width:x(65)-x(35),height:H-T-Bt,fill:'var(--a5)',opacity:.12},s);el('rect',{x:x(65),y:T,width:x(100)-x(65),height:H-T-Bt,fill:'var(--bad)',opacity:.12},s);
[['تقویت‌کننده',17,'var(--good)'],['خنثی',50,'var(--a5)'],['تنبیه‌کننده',82,'var(--bad)']].forEach(([t,p,c])=>{const e=el('text',{x:x(p),y:H-12,'text-anchor':'middle',fill:c,'font-size':13,'font-weight':700},s);e.textContent=t});
el('line',{x1:L,x2:W-R,y1:y(0),y2:y(0),stroke:'var(--muted)','stroke-dasharray':'4 5'},s);
let d='';for(let v=0;v<=100;v+=2)d+=(v?'L':'M')+x(v)+' '+y(f(v));el('path',{d,fill:'none',stroke:'var(--a2)','stroke-width':4,'stroke-linecap':'round'},s);
const dot=el('circle',{r:9,fill:'var(--a3)',stroke:'#fff','stroke-width':2},s);
function upd(){const v=+r.value,u=f(v);dot.setAttribute('cx',x(v));dot.setAttribute('cy',y(u));$('#mlV').textContent=fa(v)+'٪';const t=v<35?'🍲 تقویت‌کننده':v<65?'😐 خنثی':'🤢 تنبیه‌کننده';$('#mlT').textContent=t}
r.oninput=upd;upd()})();

/* ===== S6: Skinner box shaping ===== */
(()=>{const s=$('#sbS'),W=500,H=220;let x,pref,stage,hits,total,dep,press,done,tm,pressT=0;
const ST=[{t:'حرکت به سمت اهرم',ok:()=>x>=250,pos:300},{t:'نزدیک شدن به اهرم',ok:()=>x>=350,pos:380},{t:'لمس اهرم',ok:()=>x>=415,pos:430},{t:'فشار دادن اهرم',ok:()=>press,pos:440}];
el('rect',{x:10,y:20,width:480,height:170,rx:14,fill:'var(--card-s)',stroke:'var(--a1)','stroke-width':3},s);
for(let i=0;i<24;i++)el('line',{x1:20+i*19.5,x2:20+i*19.5,y1:176,y2:190,stroke:'var(--muted)',opacity:.55},s);
const lamp=el('text',{x:250,y:48,'text-anchor':'middle','font-size':28},s);lamp.textContent='💡';
const dish=el('text',{x:50,y:172,'font-size':30},s);dish.textContent='🥣';
const lev=el('g',{},s);el('rect',{x:458,y:84,width:12,height:70,rx:5,fill:'var(--a5)'},lev);const lt=el('text',{x:448,y:84,'font-size':20},lev);lt.textContent='▾';
const lbl=el('text',{x:464,y:76,'text-anchor':'middle',fill:'var(--muted)','font-size':12},s);lbl.textContent='اهرم';
const rat=el('text',{y:172,'font-size':40,'text-anchor':'middle'},s);rat.textContent='🐭';
const pel=el('text',{x:60,y:60,'font-size':20,opacity:0},s);pel.textContent='🍬';
const bh=$('#sbB'),tg=$('#sbT'),nn=$('#sbN'),msg=$('#sbM'),dbtn=$('#sbD'),rbtn=$('#sbR');
const where=()=>x<140?'کنار ظرف غذا':x<250?'وسط جعبه':x<350?'حرکت به سمت اهرم':x<415?'نزدیک اهرم':press?'در حال فشار دادن اهرم':'لمس اهرم';
function reset(){x=120;pref=140;stage=0;hits=0;total=0;dep=dep!==false;press=false;done=false;pressT=0;nn.textContent=fa(0);msg.textContent='رفتار حیوان را ببین و در لحظهٔ مناسب تقویت کن.';tg.textContent=ST[0].t;dbtn.textContent=dep?'محرومیت: فعال':'محرومیت: غیرفعال (سیر)';dbtn.classList.toggle('on',dep);draw()}
rat.setAttribute('x',0);rat.style.transition='transform .28s linear';
function draw(){rat.style.transform=`translateX(${x}px)`;lt.setAttribute('transform',press?'translate(0,16)':'');bh.textContent=where()}
function dropPellet(){pel.setAttribute('opacity',1);pel.setAttribute('x',60);pel.setAttribute('y',60);let y=60;const iv=setInterval(()=>{y+=10;pel.setAttribute('y',y);if(y>=150){clearInterval(iv);setTimeout(()=>pel.setAttribute('opacity',0),500)}},40)}
function tick(){if(done){ // behaviour already shaped: lever pressing now produces food by itself
   if(Math.random()<.5){press=!press;if(press){x=438+(Math.random()-.5)*12;dropPellet();total++;nn.textContent=fa(total)}else x=430}draw();return}
  const noise=(Math.random()-.5)*(dep?46:30);x+=(pref-x)*.12+noise;x=Math.max(30,Math.min(440,x));
  press=stage===3&&x>=415&&Math.random()<.35;draw()}
rbtn.onclick=()=>{if(done)return;if(!dep){msg.className='note warn';msg.textContent='حیوان سیر است؛ بدون محرومیت، غذا برایش تقویت‌کننده نیست و رفتار تغییر نمی‌کند.';return}
  const S=ST[stage];if(S.ok()){hits++;total++;nn.textContent=fa(total);pref=S.pos;dropPellet();
   if(hits>=2){hits=0;stage++;if(stage>=ST.length){done=true;tg.textContent='رفتار شکل گرفت 🎉';msg.className='note ok';msg.innerHTML='<b>رفتار شکل گرفت!</b> رفتار فشار دادن اهرم با تقریب‌های متوالی ساخته شد؛ اکنون هر فشار خودش غذا می‌آورد.';confetti();return}
    tg.textContent=ST[stage].t;msg.className='note ok';msg.innerHTML=`✅ تقریب موفق! هدف جدید: <b>${ST[stage].t}</b>`}
   else{msg.className='note ok';msg.innerHTML='✅ تقویت شد؛ حیوان به این رفتار تمایل بیشتری پیدا می‌کند. یک بار دیگر.'}}
  else{msg.className='note warn';msg.innerHTML=`این رفتار هنوز به هدف (<b>${S.t}</b>) نرسیده؛ تقویت بی‌موقع رفتار دیگری را تقویت می‌کند. صبر کن.`}};
dbtn.onclick=()=>{dep=!dep;reset()};$('#sbX').onclick=()=>{dep=true;reset()};
const v=watch(s);tm=setInterval(()=>{if(v.on)tick()},300);dep=true;reset()})();

/* ===== S6: extinction + spontaneous recovery ===== */
(()=>{const s=$('#exS'),W=500,H=220,L=36,R=12,T=14,Bt=26;let th='P',pts,peak;const fl=()=>th==='P'?0:22;
const bs=$$('[data-th]',s.parentElement),nt=$('#exN');
const X=i=>L+i/Math.max(44,pts.length)*(W-L-R),Y=v=>T+(1-v/100)*(H-T-Bt);
function reset(){pts=[{v:fl(),k:'s'}];peak=fl();draw();nt.textContent='با «شرطی‌سازی» شروع کن.'}
function draw(){s.innerHTML='';for(let v=0;v<=100;v+=25){el('line',{x1:L,x2:W-R,y1:Y(v),y2:Y(v),stroke:'var(--line)'},s)}
 const fy=Y(fl());el('line',{x1:L,x2:W-R,y1:fy,y2:fy,stroke:'var(--a5)','stroke-dasharray':'5 5','stroke-width':2},s);const ft=el('text',{x:W-R-4,y:fy-6,'text-anchor':'end',fill:'var(--a5)','font-size':12},s);ft.textContent=th==='P'?'صفر مطلق':'خط پایه (Baseline)';
 const yl=el('text',{x:8,y:T+10,fill:'var(--muted)','font-size':12},s);yl.textContent='پاسخ';const xl=el('text',{x:W/2,y:H-6,'text-anchor':'middle',fill:'var(--muted)','font-size':12},s);xl.textContent='کوشش‌ها / زمان';
 const COL={a:'var(--a4)',e:'var(--bad)',r:'var(--a5)',g:'var(--muted)'};
 for(let i=1;i<pts.length;i++){const p=pts[i],q=pts[i-1];el('line',{x1:X(i-1),y1:Y(q.v),x2:X(i),y2:Y(p.v),stroke:COL[p.k]||'var(--a2)','stroke-width':p.k==='g'?2:4,'stroke-linecap':'round','stroke-dasharray':p.k==='g'?'3 6':''},s)}
 pts.forEach((p,i)=>{if(p.k!=='r')return;const gx=X(i);const hg=el('text',{x:X(i-1),y:T+14,'text-anchor':'middle','font-size':15},s);hg.textContent='⏳';
  el('circle',{cx:gx,cy:Y(p.v),r:8,fill:'var(--a5)',stroke:'#fff','stroke-width':2},s);const t2=el('text',{x:Math.min(gx+12,W-110),y:Y(p.v)-12,fill:'var(--a5)','font-size':12,'font-weight':700},s);t2.textContent='بازگشت خودبه‌خودی'})}
const add=(k,n,fn)=>{const last=pts[pts.length-1].v;for(let i=1;i<=n;i++)pts.push({v:fn(last,i),k})};
$('#exA').onclick=()=>{add('a',10,(c,i)=>c+(100-c)*(1-Math.exp(-i/3)));peak=Math.max(peak,pts[pts.length-1].v);draw();nt.innerHTML='<b>شرطی‌سازی:</b> پاسخ با تقویت افزایش می‌یابد. حالا «خاموشی» را اجرا کن (تقویت را قطع کن).'};
$('#exE').onclick=()=>{add('e',10,(c,i)=>fl()+(c-fl())*Math.exp(-i/3));draw();nt.innerHTML=th==='P'?'<b>خاموشی (پاولف):</b> هرچه محرک بدون غذا بیاید پاسخ به <b>صفر مطلق</b> می‌رسد. حالا استراحت بده.':'<b>خاموشی (اسکینر):</b> پاسخ به صفر نمی‌رسد؛ به <b>خط پایه</b> برمی‌گردد، چون رفتار کنشگر از اول صفر نبوده است.'};
$('#exRest').onclick=()=>{const l=pts[pts.length-1].v,v=fl()+(Math.max(peak,l)-fl())*.5;pts.push({v:l,k:'g'},{v:l,k:'g'},{v,k:'r'});peak=fl()+(peak-fl())*.55;draw();nt.innerHTML='<b>بازگشت خودبه‌خودی:</b> پس از استراحت و بدون هیچ تقویتی، پاسخ خاموش‌شده برمی‌گردد؛ پس خاموشی یادگیری را <b>پاک نکرده</b> است. دوباره «خاموشی» را بزن تا فروکش کند؛ هر بار بازگشت ضعیف‌تر می‌شود.'};
$('#exX').onclick=reset;bs.forEach(b=>b.onclick=()=>{th=b.dataset.th;bs.forEach(x=>x.classList.toggle('on',x===b));reset()});reset()})();

/* ===== S6: discriminative stimulus ===== */
(()=>{let on=.3,off=.3,n=0,busy=false;const f1=$('#sdF1'),f2=$('#sdF2'),v1=$('#sdV1'),v2=$('#sdV2'),sd=$('#sdS'),N=[$('#sdN1'),$('#sdN2'),$('#sdN3')];
const show=()=>{f1.style.setProperty('--h',Math.round(on*100)+'%');f2.style.setProperty('--h',Math.round(off*100)+'%');v1.textContent=fa(Math.round(on*100))+'٪';v2.textContent=fa(Math.round(off*100))+'٪';sd.textContent='جلسه: '+fa(n)};
$('#sdGo').onclick=async()=>{if(busy)return;busy=true;for(let i=0;i<3;i++){N[0].classList.add('lit');await wait(350);N[1].classList.add('lit');await wait(350);N[2].classList.add('lit');await wait(450);N.forEach(x=>x.classList.remove('lit'));await wait(250)}
 n++;on=on+(.95-on)*.38;off=off*.55;show();busy=false};
$('#sdX').onclick=()=>{on=.3;off=.3;n=0;show()};show()})();

/* ===== S6: reinforcer types ===== */
mcq($('#rt'),[
 ['یک لیوان آب برای فرد تشنه.',0,'<b>اولیه</b>: به بقا مربوط است و بدون یادگیری ارزش تقویتی دارد.'],
 ['لامپ جعبهٔ اسکینر که وقوع غذا را خبر می‌دهد.',1,'<b>ثانویه</b>: محرک خنثایی که با یک تقویت‌کنندهٔ اولیه (غذا) همراه شده است.'],
 ['پول، که با خرید غذا، لباس، سفر و … همراه شده است.',2,'<b>تعمیم‌یافته</b>: همراهی با <b>بیش از یک</b> تقویت‌کنندهٔ اولیه (نه «تعمیم» به معنای شباهت محرک‌ها).'],
 ['غذا برای موش گرسنه.',0,'<b>اولیه</b>: مانند آب، با بقای ارگانیسم سروکار دارد.'],
 ['محرک خنثایی که فقط با یک تقویت‌کنندهٔ اولیه (آب) جفت شده است.',1,'<b>ثانویه</b>؛ تفاوتش با تعمیم‌یافته فقط در «بیش از یک» بودن است.']
],['اولیه','ثانویه','تعمیم‌یافته'],'ملاک تعمیم‌یافته: همراهی با بیش از یک تقویت‌کنندهٔ اولیه.');

/* ===== S6: reinforcement scenarios ===== */
mcq($('#rn'),[
 ['موش اهرم را فشار می‌دهد و یک حبه غذا در ظرف می‌افتد؛ فشار دادن اهرم بیشتر می‌شود.',0,'<b>تقویت مثبت:</b> به‌دست‌آوردن چیز مطلوب با رفتار کنشگر؛ احتمال پاسخ افزایش می‌یابد.'],
 ['جریان برق کف جعبه با فشار دادن اهرم قطع می‌شود و حیوان بیشتر اهرم را فشار می‌دهد.',1,'<b>تقویت منفی:</b> حذف محرک آزارنده با رفتار کنشگر؛ باز هم رفتار افزایش می‌یابد.'],
 ['دانشجو پس از پاسخ درست، بازخورد کلامی مثبت می‌گیرد و بیشتر مشارکت می‌کند.',0,'<b>تقویت مثبت:</b> گاهی یک بازخورد کلامی کافی است.'],
 ['راننده کمربند را می‌بندد تا صدای آزارندهٔ هشدار قطع شود و دفعهٔ بعد زودتر می‌بندد.',1,'<b>تقویت منفی:</b> رفتار «بستن کمربند» محرک آزارنده را حذف کرده و تکرار شده است.'],
 ['برای رفتار نامناسب، چیزی که کودک می‌خواهد از او گرفته می‌شود و رفتار کم می‌شود.',2,'<b>تنبیه:</b> آنچه رفتار را <b>کاهش</b> می‌دهد؛ تقویت‌کننده هیچ‌وقت رفتار را کم نمی‌کند.'],
 ['غذا دیگر پس از فشار اهرم نمی‌آید و فشار اهرم کم‌کم به سطح اولیه برمی‌گردد.',3,'<b>خاموشی:</b> قطع تقویت؛ در نظریهٔ اسکینر بازگشت رفتار به خط پایه.']
],['تقویت مثبت','تقویت منفی','تنبیه','خاموشی'],'کلید: تقویت مثبت و منفی هر دو رفتار را افزایش می‌دهند.');


﻿
/* ================= SESSION 7: reinforcement schedules ================= */
const SCH={CR:['پیوسته','هر پاسخ تقویت می‌شود (۱۰۰٪)'],FI:['فاصله‌ای ثابت (FI)','پس از ۸ ثانیهٔ ثابت'],FR:['نسبتی ثابت (FR)','هر ۵ پاسخ'],VI:['فاصله‌ای متغیر (VI)','زمان نامعلوم (میانگین ≈ ۸ ثانیه)'],VR:['نسبتی متغیر (VR)','تعداد نامعلوم (میانگین ≈ ۵ پاسخ)']};
function mkSched(type,o){o=Object.assign({fr:5,vrMin:2,vrMax:9,fi:8,viMin:3,viMax:13},o||{});const S={type,n:0,t0:0,int:o.fi,req:5};const rnd=(a,b)=>a+Math.random()*(b-a);
 const nr=()=>type==='FR'?o.fr:o.vrMin+Math.floor(Math.random()*(o.vrMax-o.vrMin+1));
 S.req=nr();if(type==='VI')S.int=rnd(o.viMin,o.viMax);
 S.press=t=>{if(type==='CR')return true;
  if(type==='FR'||type==='VR'){S.n++;if(S.n>=S.req){S.n=0;S.req=nr();return true}return false}
  if(t-S.t0>=S.int){S.t0=t;if(type==='VI')S.int=rnd(o.viMin,o.viMax);return true}return false};
 return S}
/* cumulative-record drawing helper */
function drawRec(svg,pts,ticks,o={}){const W=o.W||500,H=o.H||190,L=o.L||34,B=o.B||24,T=o.T||12,R=o.R||10;svg.innerHTML='';
 const tx=Math.max(o.tMin||30,...pts.map(p=>p[0])),ty=Math.max(o.yMin||10,...pts.map(p=>p[1]));
 const X=t=>L+t/tx*(W-L-R),Y=n=>H-B-n/ty*(H-B-T);
 el('line',{x1:L,x2:L,y1:T,y2:H-B,stroke:'var(--muted)'},svg);el('line',{x1:L,x2:W-R,y1:H-B,y2:H-B,stroke:'var(--muted)'},svg);
 if(!o.noLabels){const a=el('text',{x:W-R,y:H-6,'text-anchor':'end',fill:'var(--muted)','font-size':12},svg);a.textContent='زمان ←';const b=el('text',{x:L+4,y:T+10,fill:'var(--muted)','font-size':12,'text-anchor':'end'},svg);b.textContent='پاسخ‌های تجمعی ↑'}
 if(pts.length>1)el('path',{d:pts.map((p,i)=>(i?'L':'M')+X(p[0]).toFixed(1)+' '+Y(p[1]).toFixed(1)).join(''),fill:'none',stroke:o.color||'var(--a2)','stroke-width':o.sw||3,'stroke-linejoin':'round','stroke-linecap':'round'},svg);
 ticks.forEach(([t,n])=>{el('line',{x1:X(t),y1:Y(n),x2:X(t)+5,y2:Y(n)-7,stroke:'var(--bad)','stroke-width':2},svg)})}

/* ---- play with the lever ---- */
(()=>{const chips=$('#scC'),lev=$('#scLev'),food=$('#scFood'),rule=$('#scRule'),g=$('#scG'),gi=$('#scGi'),rec=$('#scRec');let type='FR',S,t0,pts,ticks,np,nr;
 const now=()=>(performance.now()-t0)/1000;
 function reset(){S=mkSched(type);t0=performance.now();pts=[[0,0]];ticks=[];np=0;nr=0;$('#scP').textContent=fa(0);$('#scR').textContent=fa(0);$('#scLast').textContent='—';rule.textContent=SCH[type][0]+' — '+SCH[type][1];g.hidden=type!=='FI';gi.style.width='0';drawRec(rec,pts,ticks)}
 Object.keys(SCH).forEach(k=>{const b=document.createElement('button');b.className='btn'+(k===type?' on':'');b.textContent=SCH[k][0];b.onclick=()=>{type=k;$$('.btn',chips).forEach(x=>x.classList.toggle('on',x===b));reset()};chips.appendChild(b)});
 lev.onclick=()=>{const t=now();np++;const ok=S.press(t);pts.push([t,np]);if(ok){nr++;ticks.push([t,np]);food.classList.remove('drop');void food.offsetWidth;food.classList.add('drop');$('#scLast').textContent='🍬 تقویت!'}else $('#scLast').textContent='بدون تقویت';
  $('#scP').textContent=fa(np);$('#scR').textContent=fa(nr);drawRec(rec,pts,ticks);lev.classList.add('hit');setTimeout(()=>lev.classList.remove('hit'),120)};
 const v=watch(rec);setInterval(()=>{if(!v.on)return;if(type==='FI'){const p=Math.min(1,(now()-S.t0)/S.int);gi.style.width=p*100+'%'}if(np>0)drawRec(rec,pts.concat([[now(),np]]),ticks)},400);
 $('#scX').onclick=reset;reset()})();

/* ---- simulated organisms: four partial schedules ---- */
function simulate(type,T,dt){const S=mkSched(type,{fr:15,vrMin:5,vrMax:25,fi:15,viMin:7,viMax:23});let t=0,lastR=0,n=0;const pts=[[0,0]],ticks=[];
 const rate=ts=>type==='FR'?(ts<6?0.03:3.2):type==='VR'?3.4:type==='FI'?0.05+3.0*Math.pow(Math.min(1,ts/15),3):type==='VI'?1.5:1.2;
 for(t=dt;t<=T+1e-9;t+=dt){const r=rate(t-lastR);if(Math.random()<1-Math.exp(-r*dt)){n++;pts.push([t,n]);if(S.press(t)){lastR=t;ticks.push([t,n])}}}
 pts.push([T,n]);return{pts,ticks,n}}
(()=>{const box=$('#rcG'),N=$('#rcN');const L=[['VR','نسبتی متغیر (VR)'],['FR','نسبتی ثابت (FR)'],['VI','فاصله‌ای متغیر (VI)'],['FI','فاصله‌ای ثابت (FI)']];
 box.innerHTML=L.map(([k,t])=>`<figure class="rc-fig"><figcaption>${t}</figcaption><svg viewBox="0 0 250 150" id="rc_${k}"></svg></figure>`).join('');
 function run(){const R=L.map(([k])=>simulate(k,100,.1));const ymax=Math.max(...R.map(r=>r.n));
  L.forEach(([k],i)=>drawRec($('#rc_'+k),R[i].pts,R[i].ticks,{W:250,H:150,L:10,B:14,T:8,R:8,tMin:100,yMin:ymax,noLabels:true,sw:2.5,color:['var(--a3)','var(--a2)','var(--a5)','var(--a4)'][i]}));
  N.innerHTML=`پاسخ‌های کل: VR <b>${fa(R[0].n)}</b> · FR <b>${fa(R[1].n)}</b> · VI <b>${fa(R[2].n)}</b> · FI <b>${fa(R[3].n)}</b>. در <b>FI</b> منحنی «صدفی» است (افزایش کار نزدیک زمان تقویت)، در <b>FR</b> پله‌ای (مکث پس از تقویت)، در <b>VI</b> یکنواخت و در <b>VR</b> تندترین و بدون مکث.`}
 $('#rcGo').onclick=run;run()})();

/* ---- resistance to extinction ---- */
(()=>{const bx=$('#exB'),N=$('#exrN');const D=[['VR','نسبتی متغیر',3.4,70],['FR','نسبتی ثابت',3.2,35],['VI','فاصله‌ای متغیر',1.5,30],['FI','فاصله‌ای ثابت',2.0,14],['CR','پیوسته',1.2,8]];
 const tot=D.map(d=>d[2]*d[3]*(1-Math.exp(-60/d[3])));const mx=Math.max(...tot);
 bx.innerHTML=D.map((d,i)=>`<div class="bar"><div class="fill" style="--h:0%"><b></b></div>${d[1]}</div>`).join('');
 const fills=$$('.fill',bx);let busy=false;
 function reset(){fills.forEach(f=>{f.style.setProperty('--h','0%');$('b',f).textContent=''})}
 $('#exrGo').onclick=async()=>{if(busy)return;busy=true;reset();await wait(80);
  for(let s=1;s<=20;s++){fills.forEach((f,i)=>{const t=s*3,v=D[i][2]*D[i][3]*(1-Math.exp(-t/D[i][3]));f.style.setProperty('--h',(v/mx*95)+'%');$('b',f).textContent=fa(Math.round(v))});await wait(110)}
  N.innerHTML='پس از ۶۰ ثانیه خاموشی: <b>VR</b> بیشترین پاسخ را حفظ کرده و <b>پیوسته</b> سریع‌تر از همه خاموش شده است؛ برنامه‌های نسبتی از فاصله‌ای و متغیر از ثابت مقاوم‌ترند.';busy=false};
 $('#exrX').onclick=()=>{reset();N.textContent='ترتیب اثربخشی: نسبتی متغیر ← نسبتی ثابت ← فاصله‌ای متغیر ← فاصله‌ای ثابت ← پیوسته.'};reset()})();

/* ---- matching law ---- */
(()=>{const r=$('#mtR'),v=$('#mtV'),rt=$('#mtRt'),gt=$('#mtGt'),seq=$('#mtS'),nt=$('#mtN');
 function upd(){const p=+r.value;v.textContent=fa(p)+'٪ (سبز: '+fa(100-p)+'٪)';rt.textContent=fa(p)+'٪';gt.textContent=fa(100-p)+'٪';seq.innerHTML='';nt.innerHTML=`طبق <b>قانون تطابق</b> (هرنستاین): نسبت پاسخ‌ها به هر گزینه = نسبت تقویتی که از آن گرفته شده؛ پس از ۱۰ نوک انتظار می‌رود <b>${fa(Math.round(p/10))}</b> بار قرمز و <b>${fa(10-Math.round(p/10))}</b> بار سبز باشد.`}
 r.oninput=upd;
 $('#mtGo').onclick=async()=>{const p=+r.value/100;seq.innerHTML='';let a=0;for(let i=0;i<10;i++){const red=Math.random()<p;if(red)a++;const s=document.createElement('span');s.textContent=red?'🔴':'🟢';seq.appendChild(s);await wait(160)}
  nt.innerHTML=`نتیجه: <b>${fa(a)}</b> نوک به قرمز و <b>${fa(10-a)}</b> نوک به سبز؛ نزدیک به انتظار قانون تطابق (${fa(Math.round(p*10))} از ۱۰). در تکرارها کمی نوسان طبیعی است.`};
 upd()})();

/* ---- self-control (concurrent-chain) ---- */
(()=>{const d=$('#slD'),sb=$('#slS'),bb=$('#slB'),nt=$('#slN'),ch=$('#slC');const A=10,B=30,k=.05;
 const P=[['شیرینی بعد از چند دقیقه',1],['امتحان فردا یا مهمانی امروز',30],['سلامت ریه‌ها یا سیگار',70],['لامبورگینی در پیری',95]];
 P.forEach(([t,x])=>{const b=document.createElement('button');b.className='btn';b.textContent=t;b.onclick=()=>{d.value=x;upd()};ch.appendChild(b)});
 function upd(){const D=+d.value,V=B/(1+k*D);sb.style.width=A/B*100+'%';bb.style.width=Math.min(100,V/B*100)+'%';
  const small=V<A;nt.className='note '+(small?'warn':'ok');
  nt.innerHTML=small?`ارزش فعلی تقویت‌کنندهٔ بزرگ (≈ ${fa(Math.round(V))}) از کوچک فوری (${fa(A)}) کمتر شد ← <b>انتخاب: تقویت‌کنندهٔ کوچک فوری</b> (مثلاً کشیدن سیگار). «سیلی نقد به از حلوای نسیه»؛ تقویت‌کننده‌ها با گذشت زمان اثر تقویت‌کنندگی خود را از دست می‌دهند.`:`ارزش فعلی تقویت‌کنندهٔ بزرگ (≈ ${fa(Math.round(V))}) هنوز بیشتر است ← <b>انتخاب: صبر کردن و تقویت‌کنندهٔ بزرگ</b> (خودکنترلی؛ مانند کودکانی که مارشمالو را نمی‌خوردند). با زیاد کردن تأخیر، ترجیح جابه‌جا می‌شود.`}
 d.oninput=upd;upd()})();

/* ---- progressive ratio ---- */
(()=>{const L=$('#prL'),N=$('#prN'),h=$('#prH'),hv=$('#prHv'),ch=$('#prT');const ST=Array.from({length:12},(_,i)=>2**i);let kind='p';
 [['p','آب و غذا (تقویت‌کنندهٔ اولیه، بقا)'],['l','برند لوکس (تقویت‌کنندهٔ ثانویه)']].forEach(([k,t])=>{const b=document.createElement('button');b.className='btn'+(k===kind?' on':'');b.textContent=t;b.onclick=()=>{kind=k;$$('.btn',ch).forEach(x=>x.classList.toggle('on',x===b));upd()};ch.appendChild(b)});
 L.innerHTML=ST.map((s,i)=>`<div class="pr-s"><i style="--h:${(i+1)/12*100}%"></i><b>${fa(s)}</b></div>`).join('');const cols=$$('.pr-s',L);
 function upd(){const H=+h.value;hv.textContent=fa(H)+' از ۱۰';const bp=kind==='p'?Math.min(12,2+Math.round(H*1.0)):Math.max(1,Math.round(H/3));
  cols.forEach((c,i)=>{c.classList.toggle('on',i<bp);c.classList.toggle('brk',i===bp-1)});
  N.innerHTML=`نقطهٔ شکست ≈ <b>${fa(ST[bp-1])}</b> پاسخ برای یک واحد تقویت. `+(kind==='p'?'تقویت‌کنندهٔ اولیه (وابسته به بقا): حیوان گرسنه «یا پاسخ می‌دهد یا می‌میرد»؛ این در انسان نیز صادق است (گم شدن در بیابان).':'تقویت‌کنندهٔ لوکس: برای عوض کردن برند لباس یا ساعت هرگز این‌گونه کار نمی‌کنیم؛ تقویت‌کننده‌های وابسته به بقا همیشه اولیه‌اند.')}
 h.oninput=upd;upd()})();

/* ---- which schedule? ---- */
mcq($('#sq'),[
 ['معلم هر هفته شنبه‌ها تکالیف را بررسی می‌کند.',1,'<b>فاصله‌ای ثابت (FI):</b> زمان ثابت؛ دانش‌آموز فقط برای شنبه کار می‌کند و توزیع کار نامتوازن می‌شود.'],
 ['به دانش‌آموز گفته می‌شود «هر ۲۰ که بگیری یک ستاره می‌گیری».',2,'<b>نسبتی ثابت (FR):</b> تعداد ثابت پاسخ؛ زمان مهم نیست.'],
 ['شرکت راه‌سازی ناگهان سه ماه حقوق نمی‌دهد و بعد همه را یک‌جا می‌پردازد.',3,'<b>فاصله‌ای متغیر (VI):</b> زمان تقویت نامعلوم است.'],
 ['ماشین قمار که گاهی پس از ۵، گاهی ۶ و گاهی ۱۵ بار پول می‌دهد.',4,'<b>نسبتی متغیر (VR):</b> بیشترین نرخ پاسخ و بیشترین مقاومت در برابر خاموشی.'],
 ['به ازای هر رفتار مطلوب، بلافاصله تقویت‌کننده می‌دهیم (برای شروع یادگیری).',0,'<b>پیوسته:</b> صددرصد پاسخ‌ها تقویت می‌شوند؛ مناسب شروع تغییر رفتار.'],
 ['کبوتر میان کلید قرمز (۹۰٪ تقویت) و کلید سبز (۱۰٪) انتخاب می‌کند.',5,'<b>هم‌زمان:</b> دو برنامه هم‌زمان در دسترس‌اند؛ پاسخ‌ها با نسبت تقویت‌ها تطابق دارند.'],
 ['کودک میان یک مارشمالوی فوری و دو یا سه مارشمالوی دیرآیند انتخاب می‌کند.',6,'<b>هم‌زمان زنجیره‌ای:</b> انتخاب میان تقویت‌کنندهٔ کوچک فوری و بزرگ دیرآیند (خودکنترلی).'],
 ['پاسخ لازم برای یک غذا ۱، ۲، ۴، ۸، … می‌شود تا حیوان دیگر پاسخ ندهد.',7,'<b>نسبتی پیشرونده (اقتصاد رفتاری):</b> تقویت ثابت، پاسخ لازم تصاعدی؛ پایان کار «نقطهٔ شکست» است.'],
 ['پرداخت حقوق کارکنان دولت در آخر ماه.',1,'<b>فاصله‌ای ثابت (FI):</b> با نزدیک شدن به زمان تقویت، بیشترین کارایی پدید می‌آید.']
],['پیوسته','فاصله‌ای ثابت (FI)','نسبتی ثابت (FR)','فاصله‌ای متغیر (VI)','نسبتی متغیر (VR)','هم‌زمان','هم‌زمان زنجیره‌ای','نسبتی پیشرونده'],'ترتیب اثربخشی: VR ← FR ← VI ← FI ← پیوسته.');

﻿
/* ================= practice (cloze) mode for the full notes ================= */
(()=>{$$('.nbook').forEach(bk=>{const btn=$('[data-cz]',bk);if(!btn)return;let on=false;
 const esc=t=>t.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
 /* plain definitions (sessions 1-6 have no bold terms): keep the term, hide the definition after the first colon */
 const defs=root=>$$('.callout.definition p',root).forEach(p=>{if(p.dataset.cz||p.children.length)return;p.dataset.cz='1';const t=p.textContent,i=t.search(/[:：]/);if(i<2||i>90||t.length-i<25)return;p.innerHTML=esc(t.slice(0,i+1))+' <b class="cz">'+esc(t.slice(i+1).trim())+'</b>'});
 const mark=root=>{defs(root);$$('.nb b',root).forEach(b=>{if(b.closest('h4,h5,summary,.table-hint'))return;if(!b.classList.contains('cz')){b.classList.add('cz');b.tabIndex=0;b.setAttribute('role','button');b.setAttribute('aria-label','کلمهٔ پنهان؛ برای نمایش بزنید')}})};
 const upd=()=>{const hid=$$('.nb b.cz:not(.show)',bk).length;btn.textContent=on?`🧠 حالت تمرین روشن — ${fa(hid)} مورد پنهان`:'🧠 حالت تمرین';btn.classList.toggle('on',on)};
 btn.onclick=()=>{on=!on;bk.classList.toggle('cz-on',on);if(on){$$('.nb',bk).forEach(mark)}else $$('.nb b.cz.show',bk).forEach(b=>b.classList.remove('show'));upd()};
 const rv=b=>{if(!on||!b.classList.contains('cz'))return;b.classList.toggle('show');upd()};
 bk.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('b.cz');if(b){e.preventDefault();rv(b)}});
 bk.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches&&e.target.matches('b.cz')){e.preventDefault();rv(e.target)}});
 new MutationObserver(ms=>{if(!on)return;let any=false;ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType===1&&n.classList.contains('nb')){mark(n);any=true}}));if(any)upd()}).observe(bk,{childList:true,subtree:true})})})();

/* ================= session 7: which schedule would you choose? ================= */
mcq($('#sg'),[
 ['می‌خواهید رفتار تازه‌ای (مثلاً مشارکت در کلاس) را برای اولین بار در دانش‌آموزی شروع کنید. کدام برنامه؟',0,'<b>پیوسته:</b> برای شروع یادگیری به ازای هر رفتار مطلوب تقویت‌کننده بدهید؛ بعداً برای ماندگاری به برنامه‌های سهمی بروید.'],
 ['می‌خواهید دانشجویان در طول ترم یکنواخت درس بخوانند، نه فقط شب امتحان. کدام برنامه (امتحان‌های کوتاه و نامنتظره)؟',3,'<b>فاصله‌ای متغیر (VI):</b> چون کسی نمی‌داند کی تقویت (یا بررسی) می‌شود، نرخ پاسخ یکنواخت می‌شود؛ در FI (مثل شب امتحان) کار نزدیک زمان تقویت متمرکز می‌شود.'],
 ['کارفرمایی برای هر واگن زغالِ استخراج‌شده مزد می‌دهد. این چه برنامه‌ای است؟',2,'<b>نسبتی ثابت (FR)</b> است. نرخ کار را بالا می‌برد، اما در کار سخت و خطرناک از نظر اخلاقی پذیرفته نیست: کارگر را بیش از توان می‌کشاند و سلامت و عمرش را به خطر می‌اندازد.'],
 ['مرکز قمار می‌خواهد بازیکن‌ها را تا آخر شب پای دستگاه نگه دارد. کدام برنامه را به کار می‌برد؟',4,'<b>نسبتی متغیر (VR):</b> بیشترین نرخ پاسخ و بیشترین مقاومت در برابر خاموشی؛ طراحان این سیستم‌ها دقیقاً از آن استفاده می‌کنند.'],
 ['حقوق کارکنان یک سازمان دولتی هر آخر ماه پرداخت می‌شود. چه الگویی انتظار دارید؟',1,'<b>فاصله‌ای ثابت (FI):</b> بیشترین کارایی با نزدیک شدن به زمان تقویت؛ گزارش‌ها در سه چهار روز آخر نوشته می‌شود و ۱۰ تا ۱۵ روز اول ماه کار چندانی نمی‌شود.']
],['پیوسته','فاصله‌ای ثابت (FI)','نسبتی ثابت (FR)','فاصله‌ای متغیر (VI)','نسبتی متغیر (VR)'],'برنامهٔ مناسب به هدف بستگی دارد: شروع با پیوسته، ماندگاری با سهمی، توزیع یکنواخت با متغیر.');


﻿/* ===== S1: digit span / chunking ===== */
(()=>{const r=$('#ds'),cb=$('#dsC'),bb=$('#dsB');let L=4,best=0,chunk=false,tm;
const fmt=d=>chunk?d.replace(/(\d{3})(?=\d)/g,'$1 '):d;
cb.onclick=()=>{chunk=!chunk;cb.textContent='تقطیع: '+(chunk?'روشن':'خاموش');cb.classList.toggle('on',chunk);L=4;intro()};
function intro(){clearTimeout(tm);r.innerHTML=`<div class="btns"><button class="btn p" id="dsGo">▶ شروع (${fa(L)} رقم)</button></div>`;$('#dsGo').onclick=show}
function show(){const d=Array.from({length:L},()=>Math.floor(Math.random()*10)).join('');const sec=1.2+L*.4;
 r.innerHTML=`<div class="dsn">${fmt(d)}</div><div class="qbar"><i id="dsBar" style="width:100%;transition:width ${sec}s linear"></i></div>`;
 requestAnimationFrame(()=>{const b=$('#dsBar');if(b)b.style.width='0'});tm=setTimeout(()=>ask(d),sec*1000)}
function ask(d){r.innerHTML=`<p style="margin-bottom:8px">رقم‌ها را بنویس:</p><input id="dsI" inputmode="numeric" dir="ltr" autocomplete="off" style="width:100%;padding:10px;border-radius:12px;border:1px solid var(--line);background:var(--card-s);color:var(--ink);font:inherit;font-size:20px;letter-spacing:.12em"><div class="btns"><button class="btn p" id="dsOk">ثبت</button></div>`;
 const i=$('#dsI');i.focus&&i.focus();const go=()=>{const ok=i.value.replace(/\D/g,'')===d;
  if(ok){best=Math.max(best,L);bb.textContent='بهترین: '+fa(best)+' رقم';L++;r.innerHTML=`<div class="note ok">✅ درست! ${fa(L-1)} رقم. مرحلهٔ بعد: ${fa(L)} رقم…</div>`;tm=setTimeout(show,900)}
  else{r.innerHTML=`<div class="note warn">❌ درست: <b dir="ltr">${fmt(d)}</b><br>ظرفیت این دور: <b>${fa(L-1)}</b> رقم ${chunk?'(با تقطیع)':'(بدون تقطیع)'}.</div><div class="btns"><button class="btn p" id="dsAg">↺ دوباره</button></div>`;L=4;$('#dsAg').onclick=intro}};
 $('#dsOk').onclick=go;i.onkeydown=e=>{if(e.key==='Enter')go()}}
intro()})();

/* ===== S3: transfer theories ===== */
mcq($('#tr'),[
 ['برای آماده‌سازی افراد، باید ذهنشان را با حفظ کردن همه‌چیز «ورزش» داد.',0,'<b>انضباط صوری (ورزش روانی)</b> — برخاسته از روان‌شناسی قوای ذهنی (گال).'],
 ['انتقال یادگیری وقتی رخ می‌دهد که موقعیت جدید و قدیم عناصر مشترک داشته باشند.',1,'<b>عناصر همانند</b> — نظریهٔ ثورندایک.'],
 ['کسی که یاد گرفته «چگونه یاد بگیرد» در همهٔ درس‌ها نمرهٔ بالا می‌گیرد، بی‌آنکه عنصر مشترکی در کار باشد.',2,'<b>نظریه‌های فراشناختی</b> — یادگیری دربارهٔ یادگیری؛ قدرت تبیینی بالاتر.'],
 ['تقویت «قوای ذهنی» مثل ماهیچه با تمرین سخت؛ نقدش: آموزش را سخت و ناکارآمد می‌کند.',0,'<b>انضباط صوری</b> — نخستین نظریه در انتقال یادگیری.']
],['انضباط صوری','عناصر همانند','فراشناختی'],'ترتیب تاریخی: انضباط صوری ← عناصر همانند ← فراشناختی.');

/* ===== S4: maturation / growth / development ===== */
mcq($('#mg'),[
 ['کودکی را قنداق می‌کنند و می‌کوشند راه رفتن یادش بدهند؛ در ۶ ماهگی راه نمی‌رود.',0,'<b>رسش:</b> تغییر قطعی و حتمی که تابع یادگیری نیست (راه رفتن، کنترل توالت، حرف زدن).'],
 ['ثبت سن دندان درآوردن، قد و وزن کودک در مرکز بهداشت.',1,'<b>رشد (Growth):</b> فقط تغییرات بدنی و کمّی.'],
 ['نوجوانی که مدام جلوی آینه صفات ثانویهٔ جنسی‌اش را با یک آرمان مقایسه می‌کند.',2,'<b>تحول (Development):</b> تغییر بدنی همراه با واکنش روان‌شناختی.'],
 ['کنترل ادرار و مدفوع و آغاز گفتار در کودک.',0,'<b>رسش:</b> انتظار نداشته باش پیش از رسش اتفاق بیفتد؛ این یعنی تمرین بی‌اثر نیست، بلکه زودهنگام است.']
],['رسش','رشد (Growth)','تحول (Development)'],'رسش، رشد و تحول سه واژهٔ مرتبط با قانون آمادگی‌اند.');

/* ===== S4: Little Albert ===== */
(()=>{let f=0,n=0,fl=null;const B=$('#alB'),O=$('#alO'),say=$('#alSay'),g=$('#alG'),v=$('#alV'),nt=$('#alN'),gen=$('#alGen');
const OBJ=[['🐀','موش سفید (محرک شرطی)',1],['🐰','خرگوش',.8],['🐶','سگ',.6],['🧥','پالتوی پشمی',.5],['🎅','ماسک بابانوئل',.45],['🧱','بلوک چوبی (نامشابه)',.05]];
gen.innerHTML=OBJ.map(o=>`<div class="efr"><span>${o[0]} ${o[1]}</span><div class="eft"><i class="pos" style="left:0;width:0"></i></div><b>۰٪</b></div>`).join('');
const rows=$$('.efr',gen);
function upd(){const p=Math.round(f*100);g.style.width=p+'%';g.style.background=f>.6?'var(--bad)':f>.25?'var(--a5)':'var(--good)';v.textContent=fa(p)+'٪';
 rows.forEach((r,i)=>{const x=Math.round(f*OBJ[i][2]*100);$('i',r).style.width=x+'%';$('b',r).textContent=fa(x)+'٪'});
 B.textContent=f>.5?'😭':f>.2?'😟':'👶';say.textContent=f>.5?'گریه می‌کند و از موش دور می‌شود!':f>.2?'کمی مضطرب است…':'با موش سفید بازی می‌کند 🙂'}
$('#alP').onclick=()=>{n++;f+=(1-f)*.32;O.textContent='🐀';say.textContent='🔊 صدای بلند و ناگهانی پشت سر!';B.textContent='😱';nt.innerHTML=`<b>جفت‌سازی ${fa(n)}:</b> موش (CS) همراه با صدا (UCS)؛ پس از چند بار، موش به‌تنهایی ترس برمی‌انگیزد.`;setTimeout(upd,700)};
$('#alT').onclick=()=>{nt.innerHTML=f>.25?'<b>پاسخ شرطی:</b> موش به‌تنهایی ترس را فرا می‌خواند؛ ترس به اشیای پشمالوی مشابه هم <b>تعمیم</b> یافته است.':'هنوز جفت‌سازی کافی نبوده؛ موش خنثی است.';upd()};
$('#alE').onclick=()=>{f*=.65;nt.innerHTML='<b>خاموشی:</b> موش بدون صدا ارائه می‌شود و ترس کم‌کم فروکش می‌کند.';upd()};
$('#alR').onclick=()=>{f=0;n=0;nt.innerHTML='<b>محرک غیرشرطی:</b> صدای بلند ← <b>پاسخ غیرشرطی:</b> ترس. <b>محرک شرطی:</b> موش سفید (پیش‌تر خنثی).';upd()};
upd()})();

/* ===== S6: deprivation ===== */
(()=>{const h=$('#dpHr'),w=$('#dpWr');function upd(){const a=+h.value,b=+w.value;$('#dpH').textContent=fa(a)+' ساعت';$('#dpW').textContent=fa(b)+'٪';
 const gh=$('#dpGH'),gw=$('#dpGW');gh.style.width=Math.min(100,a/23*100)+'%';gw.style.width=Math.min(100,b/20*100)+'%';
 const rh=a>=23,rw=b>=20;$('#dpN').className='note '+(rh||rw?'ok':'warn');
 $('#dpN').innerHTML=(rh?'✅ تعریف زمانی: ۲۳ تا ۲۴ ساعت رسید. ':'⏱ تعریف زمانی: هنوز ۲۳ تا ۲۴ ساعت نشده. ')+'<br>'+(rw?'✅ تعریف وزنی: وزن به ۸۰٪ وزن اولیه رسید (۲۰٪ کاهش).':'⚖️ تعریف وزنی: کاهش وزن ۲۰٪ لازم است.')}
h.oninput=w.oninput=upd;upd()})();

/* ===== progress tracking + dashboard ===== */
(()=>{let done={};try{done=JSON.parse(gt('lrnAct')||'{}')}catch(e){}
const ses=$$('section.ses').filter(s=>/^s\d$/.test(s.id)),NT=ses.map(s=>$('.ses-head h2',s).textContent);
const cards=ses.map(s=>$$('.grid > .card',s).filter(c=>!c.querySelector('ul.keys')));
function upd(){let tot=0,dn=0;
 ses.forEach((s,i)=>{const c=cards[i],k=c.filter(x=>x.dataset.pid&&done[x.dataset.pid]).length;tot+=c.length;dn+=k;const p=$('.sprog',s);if(p){$('i',p).style.width=(c.length?k/c.length*100:0)+'%';$('span',p).textContent=`تعامل‌ها: ${fa(k)} از ${fa(c.length)}`+(k===c.length?' ✓':'')}});
 const T=$('#dashT');if(T){T.textContent=fa(Math.round(dn/tot*100))+'٪';$('#dashB').innerHTML=ses.map((s,i)=>{const c=cards[i],k=c.filter(x=>done[x.dataset.pid]).length,p=Math.round(k/c.length*100);return `<div class="efr wide"><span style="font-size:13px">جلسه ${fa(i+1)} · ${NT[i]}</span><div class="eft" style="background:var(--line)"><i class="pos" style="left:0;width:${p}%"></i></div><b>${fa(k)}/${fa(c.length)}</b></div>`}).join('');
 const bs=+(gt('lrnBest')||0);$('#dashQ').textContent='بهترین نتیجهٔ آزمون: '+(bs?fa(bs)+'٪':'—')}}
const Q_N=20;
cards.forEach((c,i)=>c.forEach((x,j)=>{x.dataset.pid='s'+(i+1)+'-'+j;if(done[x.dataset.pid])x.classList.add('eng');
 const mark=()=>{if(x.classList.contains('eng'))return;x.classList.add('eng');done[x.dataset.pid]=1;sv('lrnAct',JSON.stringify(done));upd()};x.addEventListener('click',mark);x.addEventListener('input',mark)}));
const R=$('#dashR');if(R)R.onclick=()=>{if(confirm('پیشرفت تعامل‌ها پاک شود؟')){done={};sv('lrnAct','{}');$$('.card.eng').forEach(x=>x.classList.remove('eng'));upd()}};
const rv=$('#rev');if(rv)rv.addEventListener('click',()=>setTimeout(upd,1300));
upd()})();

/* ===== glossary drawer ===== */
(()=>{const G=[['کیمبل — یادگیری','تغییر نسبتاً پایدار در توان رفتاری در اثر تجربه یا تمرین تقویت‌شده'],['توان رفتاری','رفتار بالقوه؛ ممکن است هنوز در عمل نشان داده نشده باشد'],['رسش','تغییر قطعی رشد که تابع یادگیری نیست'],['رشد (Growth)','تغییرات بدنی و کمّی'],['تحول (Development)','تغییر بدنی همراه با تغییر روان‌شناختی'],['یادگیری پنهان','یادگیری بدون تقویت که بعداً با ورود انگیزه آشکار می‌شود (تولمن)'],['طرحواره','طرح مقدماتی اشیا در ذهن کودک (پیاژه)'],['جذب','پاسخ به موقعیت تازه با ساخت شناختی قبلی'],['انطباق','تغییر یا ساخت طرحوارهٔ جدید'],['پژوهش طولی','پیگیری یک گروه ثابت در طول زمان'],['پژوهش عرضی','مقایسهٔ گروه‌های مختلف در یک مقطع'],['لوح سفید','ذهن کودک هنگام تولد (لاک)'],['روان‌شناسی قوای ذهنی','قوای ذهنی در جاهای خاصی از مغز (گال)'],['انتقال یادگیری','به‌کار بردن آموخته‌ها در موقعیتی غیر از موقعیت یادگیری'],['انضباط صوری','ورزش روانی؛ نخستین نظریهٔ انتقال'],['منحنی یادداری','منحنی فراموشی؛ افت ابتدا تند و بعد کند (ابینگهاوس)'],['پرآموزی','مطالعه بیش از مقدار لازم برای تسلط'],['هجای بی‌معنا','واحد سه‌حرفی بی‌معنا برای مطالعهٔ حافظه'],['PQ4R','پیش‌خوانی، سؤال، خواندن، تفکر، از حفظ گفتن، مرور'],['تقطیع','گروه‌بندی اطلاعات در واحدهای معنادار برای افزایش ظرفیت حافظه'],['وونت','اراده‌گرایی؛ آزمایشگاه لایپزیک ۱۸۷۹'],['واتسون','رفتارگرایی؛ موضوع روان‌شناسی = رفتار'],['پیوندگرایی','یادگیری = پیوند محرک–پاسخ (ثورندایک)'],['قانون آمادگی','آموزش باید با آمادگی و توان یادگیرنده متناسب باشد'],['قانون تمرین','استفاده پیوند را قوی و عدم استفاده آن را ضعیف می‌کند'],['قانون اثر','پیامد خوشنودکننده پیوند را قوی و آزارنده آن را ضعیف می‌کند'],['پاسخ‌های چندگانه','امتحان کردن پاسخ‌های متوالی تا رسیدن به نتیجه'],['آمایه','آمادگی‌هایی که یادگیرنده با خود به موقعیت می‌آورد'],['برتری عناصر','فقط عناصر برجستهٔ محیط بر رفتار اثر می‌گذارند'],['انتقال تداعی','پاسخ به یک محرک به محرک همراه آن منتقل می‌شود'],['تعلق‌پذیری','عناصر تداعی باید به هم «تعلق» داشته باشند، نه فقط مجاور باشند'],['رفتار پاسخ‌گر','رفتار ایجادشده با محرک مشخص پیشایند'],['رفتار کنشگر','رفتار صادرشده از ارگانیسم، کنترل‌شده با پیامد'],['شکل‌دهی','تقویت تقریب‌های متوالی به رفتار هدف'],['خاموشی','قطع تقویت؛ در اسکینر بازگشت به خط پایه'],['بازگشت خودبه‌خودی','بازگشت پاسخ خاموش‌شده پس از استراحت'],['محرک تمیزی (S^D)','محرکی که وقوع تقویت را خبر می‌دهد'],['تقویت‌کنندهٔ اولیه','مرتبط با بقا؛ بدون یادگیری ارزش دارد (آب، غذا)'],['تقویت‌کنندهٔ ثانویه','محرک خنثای جفت‌شده با یک تقویت‌کنندهٔ اولیه'],['تقویت‌کنندهٔ تعمیم‌یافته','محرک جفت‌شده با بیش از یک تقویت‌کنندهٔ اولیه (مثل پول)'],['تقویت مثبت','افزودن محرک مطلوب؛ رفتار را افزایش می‌دهد'],['تقویت منفی','حذف محرک آزارنده با رفتار؛ رفتار را افزایش می‌دهد'],['تنبیه','آنچه رفتار را کاهش می‌دهد'],['برنامهٔ تقویت','قاعده‌ای که مشخص می‌کند کدام پاسخ‌ها و در چه زمانی تقویت شوند'],['تقویت پیوسته','تقویت هر پاسخ مطلوب؛ مناسب شروع یادگیری'],['فاصله‌ای ثابت (FI)','تقویت پس از فاصلهٔ زمانی ثابت؛ افزایش کار نزدیک زمان تقویت'],['نسبتی ثابت (FR)','تقویت پس از تعداد ثابت پاسخ؛ مکث پس از تقویت'],['فاصله‌ای متغیر (VI)','تقویت پس از زمان‌های متغیر و نامعلوم؛ نرخ پاسخ یکنواخت'],['نسبتی متغیر (VR)','تقویت پس از تعداد متغیر پاسخ؛ بیشترین نرخ و مقاومت در برابر خاموشی'],['برنامهٔ هم‌زمان','دو برنامهٔ تقویتی هم‌زمان در دسترس؛ قانون تطابق هرنستاین'],['هم‌زمان زنجیره‌ای','انتخاب میان تقویت‌کنندهٔ کوچک فوری و بزرگ دیرآیند؛ خودکنترلی'],['نسبتی پیشرونده','پاسخ لازم تصاعدی تا نقطهٔ شکست؛ اقتصاد رفتاری'],['نقطهٔ شکست','نقطه‌ای که ارگانیسم دیگر برای تقویت پاسخ نمی‌دهد (Breakpoint)']];
const btn=document.createElement('button');btn.id='glbtn';btn.className='navbtn';btn.innerHTML='<i>📚</i><span>واژه‌نامه</span>';const n1=$('nav .n1');if(n1)n1.insertBefore(btn,$('#theme'));else document.body.appendChild(btn);
const pan=document.createElement('aside');pan.id='glpanel';pan.innerHTML='<header><div class="top"><h3>📚 واژه‌نامهٔ یادگیری</h3><button class="x" aria-label="بستن">✕</button></div><input type="search" placeholder="جست‌وجوی اصطلاح…"></header><div class="list"></div>';document.body.appendChild(pan);
const L=$('.list',pan),I=$('input',pan);const norm=t=>t.replace(/ي/g,'ی').replace(/ك/g,'ک').toLowerCase();
const draw=()=>{const q=norm(I.value.trim());const it=G.filter(g=>!q||norm(g[0]+' '+g[1]).includes(q));L.innerHTML=it.length?it.map(g=>`<div class="it"><b>${g[0]}</b><p>${g[1]}</p></div>`).join(''):'<div class="empty">اصطلاحی پیدا نشد.</div>'};
btn.onclick=()=>{pan.classList.toggle('open');draw()};$('.x',pan).onclick=()=>pan.classList.remove('open');I.oninput=draw;addEventListener('keydown',e=>{if(e.key==='Escape')pan.classList.remove('open')})})();



/* ===== per-visitor persistence: welcome back + progress code ===== */
(()=>{const KEYS=['lrnAct','lrnRead','lrnHL','lrnBest','lrnTheme','lrnLast'];
const dash=$('#dash');
if(dash){const box=document.createElement('div');box.className='md-code';
 box.innerHTML='<div class="btns"><button class="btn" id="pcGet">📤 دریافت کد پیشرفت</button><button class="btn" id="pcSet">📥 بازیابی از کد</button></div><textarea id="pcTxt" rows="3" dir="ltr" placeholder="کد پیشرفت را اینجا بچسبانید…" hidden></textarea><div class="note" id="pcN" hidden></div><p class="md-priv">🔒 پیشرفت شما فقط در همین مرورگر ذخیره می‌شود و به هیچ سرویسی ارسال نمی‌شود. برای انتقال به دستگاه دیگر از «کد پیشرفت» استفاده کنید.</p>';
 dash.appendChild(box);const tx=$('#pcTxt',box),nt=$('#pcN',box);
 const say=(t,c)=>{nt.hidden=false;nt.className='note '+(c||'');nt.textContent=t};
 $('#pcGet',box).onclick=()=>{const o={};KEYS.forEach(k=>{const v=gt(k);if(v!=null)o[k]=v});const code=btoa(unescape(encodeURIComponent(JSON.stringify(o))));tx.hidden=false;tx.value=code;tx.focus();tx.select();
  let ok=false;try{navigator.clipboard.writeText(code).then(()=>say('✅ کد کپی شد. آن را در دستگاه دیگر با «بازیابی از کد» وارد کنید.','ok'),()=>say('کد را دستی کپی کنید و در دستگاه دیگر وارد کنید.'))}catch(e){say('کد را دستی کپی کنید و در دستگاه دیگر وارد کنید.')}};
 $('#pcSet',box).onclick=()=>{if(tx.hidden||!tx.value.trim()){tx.hidden=false;tx.value='';tx.focus();say('کد پیشرفت را بچسبانید و دوباره «بازیابی از کد» را بزنید.');return}
  try{const o=JSON.parse(decodeURIComponent(escape(atob(tx.value.trim()))));let n=0;KEYS.forEach(k=>{if(typeof o[k]==='string'){sv(k,o[k]);n++}});if(!n)throw 0;say('✅ بازیابی شد؛ صفحه دوباره بارگذاری می‌شود…','ok');setTimeout(()=>location.reload(),900)}catch(e){say('کد نامعتبر است.','warn')}}}
/* remember last section the visitor was reading */
const ses=$$('section.ses').filter(s=>/^s\d$/.test(s.id));
const lio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)sv('lrnLast',e.target.id)}),{rootMargin:'-40% 0px -50% 0px'});ses.forEach(s=>lio.observe(s));
/* welcome-back toast */
const last=gt('lrnLast');let any=false;try{any=Object.keys(JSON.parse(gt('lrnAct')||'{}')).length>0}catch(e){}
if(last&&/^s\d$/.test(last)&&(any||last!=='s1')&&!location.hash){const n=+last.slice(1);
 const t=document.createElement('div');t.className='md-toast';t.setAttribute('role','status');
 t.innerHTML=`<span>👋 خوش آمدید! آخرین بخشی که می‌خواندید: <b>جلسهٔ ${fa(n)}</b></span><a class="btn p" href="#${last}">ادامه از همان‌جا</a><button type="button" aria-label="بستن">✕</button>`;
 document.body.appendChild(t);$('button',t).onclick=()=>t.remove();$('a',t).onclick=()=>t.remove();setTimeout(()=>t.classList.add('out'),14000);setTimeout(()=>t.remove(),15000)}
})();

/* ===== gap fill: practice patterns (S1), philosophers (S3), entry behavior (S5) ===== */
(function(){
function addCard(ses,icon,title,lead,id){
 const g=document.querySelector('#'+ses+' .grid');if(!g)return null;
 const d=document.createElement('div');d.className='card c reveal in done';
 d.innerHTML='<h3><i>'+icon+'</i>'+title+'</h3><p class="lead">'+lead+'</p><div id="'+id+'"></div>';
 g.appendChild(d);return document.getElementById(id)}
let r=addCard('s1','⏱️','متراکم یا توزیع‌شده؟','هر موقعیت را به نوع تمرین نسبت بده.','gpP');
if(r)mcq(r,[
 ['۴ ساعت پیوسته، از ۸ تا ۱۲، درس خواندن.',0,'<b>تمرین متراکم:</b> فشرده و پیوسته در یک نوبت؛ طبق نظر هال کارایی کمتری دارد.'],
 ['یک ساعت صبح، یک ساعت بعدازظهر و یک ساعت شب مطالعه.',1,'<b>تمرین توزیع‌شده:</b> چند نوبت جداگانه با فاصله؛ اثر یادگیری بیشتر است.'],
 ['زنگ تفریح میان ساعت‌های آموزشی مدارس.',1,'این افزودن زنگ تفریح بر همان اصل <b>تمرین توزیع‌شده</b> استوار است.']
],['متراکم','توزیع‌شده'],'یادگیری با فاصله از یادگیری فشرده اثر بیشتری دارد. کلارک هال را با استنلی هال اشتباه نگیرید.');
r=addCard('s3','🏛️','این جمله از کدام فیلسوف است؟','دکارت، هابز، کانت یا میل؛ هر کدام را در جای خودش بشناس.','gpF');
if(r)mcq(r,[
 ['مقایسهٔ انسان با ماشین و با حیوان؛ غدهٔ صنوبری محل تلاقی ذهن و جسم.',0,'<b>دکارت:</b> بنیان‌گذار روان‌شناسی تطبیقی؛ چون فیزیولوژی انسان و حیوان یکسان است، می‌توان روی حیوان آزمایش کرد.'],
 ['رفتار انسان با میل‌ها و بیزاری‌ها شکل می‌گیرد.',1,'<b>هابز:</b> پایهٔ همان تشویق و تنبیه؛ این اندیشه پیش از فروید و بنتام وجود داشت.'],
 ['قوای ذهنی ما تجربهٔ حسی را سازمان می‌دهند؛ هر کس از یک کلاس برداشت متفاوتی دارد.',2,'<b>کانت:</b> میان تجربه‌گرایی و خردگرایی تعادل ایجاد کرد.'],
 ['از ترکیب اندیشه‌های ساده، اندیشه‌ای نو پدید می‌آید؛ مثل آب از هیدروژن و اکسیژن.',3,'<b>جان استوارت میل:</b> «شیمی ذهنی»؛ زمینه‌ساز گشتالت («کل بیش از مجموع اجزاست»).']
],['دکارت','هابز','کانت','میل'],'چهار چهره، چهار ایده: مقایسهٔ تطبیقی، میل و بیزاری، قوای ذهنی، شیمی ذهنی.');
r=addCard('s5','📋','ارزشیابی تشخیصی یا پیش‌آزمون؟','هر توصیف مربوط به کدام آزمونِ جلسهٔ اول است؟','gpE');
if(r)mcq(r,[
 ['معلم ریاضی پیش از آموزش ضرب اعشاری، از ضرب و تقسیم معمولی سال قبل امتحان می‌گیرد.',0,'<b>ارزشیابی تشخیصی:</b> آزمون پیش‌نیازهای درس جدید؛ در صورت نیاز جلسه‌ای به جبران اختصاص می‌یابد.'],
 ['آزمونی معادل امتحان پایان ترم که در جلسهٔ اول گرفته می‌شود.',1,'<b>پیش‌آزمون:</b> معلوم می‌کند یادگیرنده از محتوای درس جدید چه می‌داند.'],
 ['نمرهٔ ایده‌آل ۲۰ است.',0,'در <b>ارزشیابی تشخیصی</b> ایده‌آل آن است که همه پیش‌نیازها را بدانند.'],
 ['نمرهٔ ایده‌آل صفر است و ممکن است بخش‌های تکراری حذف یا کوتاه شود.',1,'در <b>پیش‌آزمون</b> بهتر است یادگیرنده از درس جدید چیزی نداند.']
],['ارزشیابی تشخیصی','پیش‌آزمون'],'هر دو آزمون، رفتار ورودی یادگیرنده را می‌سنجند.');
})();

/* ===== a11y: names for charts and sliders ===== */
(function(){
const LBL={tol:'نمودار تحمل و رفتار',fg:'نمودار منحنی فراموشی',pbS:'نمودار تمرین',pbC:'نمودار تمرین',mlS:'نمودار یادگیری',sbS:'نمودار شکل‌دهی',exS:'نمودار خاموشی',scRec:'ثبت تجمعی پاسخ‌ها',rc_VR:'ثبت تجمعی، جدول نسبت متغیر',rc_FR:'ثبت تجمعی، جدول نسبت ثابت',rc_VI:'ثبت تجمعی، جدول فاصله متغیر',rc_FI:'ثبت تجمعی، جدول فاصله ثابت'};
const RL={tolDay:'روز',obR:'مقدار',fgH:'ساعت‌های گذشته',mlR:'مقدار',dpHr:'ساعت',dpWr:'هفته',mtR:'مقدار',slD:'مقدار',prH:'ساعت‌های تمرین'};
function run(){
 document.querySelectorAll('svg').forEach(s=>{if(s.closest('template')||s.getAttribute('aria-label')||s.getAttribute('aria-hidden'))return;
  const w=s.getBoundingClientRect().width;const l=LBL[s.id];
  if(l){s.setAttribute('role','img');s.setAttribute('aria-label',l)}else if(w>120&&!s.getAttribute('role')){s.setAttribute('role','img');const c=s.closest('.card,figure,.fx');const t=c&&c.querySelector('h3,figcaption');s.setAttribute('aria-label',t?t.textContent.trim().slice(0,60):'تصویر آموزشی')}});
 document.querySelectorAll('input[type=range]').forEach(i=>{if(i.getAttribute('aria-label')||i.labels&&i.labels.length)return;
  const c=i.closest('.card');const t=c&&c.querySelector('h3');i.setAttribute('aria-label',(RL[i.id]||'مقدار')+(t?' — '+t.textContent.trim().slice(0,40):''))});
}
run();setTimeout(run,800);setTimeout(run,3000);
new MutationObserver(m=>{if(m.some(x=>[...x.addedNodes].some(n=>n.nodeType===1&&(n.matches('svg,input')||n.querySelector('svg,input')))))run()}).observe(document.body,{childList:true,subtree:true});
})();

/* ===== highlighter: select text in the notes to mark it; review everything in the side panel ===== */
(()=>{
const KEY='lrnHL',COL=['#ffd95e','#4ade80','#ff6bb5','#22d3ee'],CN=['زرد','سبز','صورتی','آبی'];
let H=[];try{H=JSON.parse(gt(KEY)||'[]')}catch(e){}
const bar=document.createElement('div');bar.id='hlbar';bar.hidden=true;
bar.innerHTML=`<div class="row">${COL.map((c,i)=>`<button class="dot" data-c="${i}" style="background:${c}" title="${CN[i]}" aria-label="${CN[i]}"></button>`).join('')}<button class="ic" data-a="note" title="یادداشت">📝</button><button class="ic" data-a="del" title="حذف" hidden>🗑</button></div><div class="nrow" hidden><input placeholder="یادداشت شخصی…" maxlength="300"><button class="btn p" data-a="ok">✓</button></div>`;
document.body.appendChild(bar);
const btn=document.createElement('button');btn.id='hlbtn';btn.setAttribute('aria-label','هایلایت‌های من');btn.innerHTML='<i>🖍️</i><span>هایلایت‌ها</span><em>۰</em>';$('nav .n1').insertBefore(btn,$('#theme'));
const pan=document.createElement('aside');pan.id='hlpanel';pan.setAttribute('aria-label','هایلایت‌های من');
pan.innerHTML=`<header><div class="top"><h3>🖍️ هایلایت‌های من</h3><button class="x" aria-label="بستن">✕</button></div><div class="chips"></div><input type="search" placeholder="جست‌وجو در هایلایت‌ها و یادداشت‌ها…"></header><div class="list"></div><footer><button class="btn" data-a="copy">📋 کپی</button><button class="btn" data-a="dl">⬇ دانلود متن</button><button class="btn" data-a="clr">🗑 حذف همه</button></footer>`;
document.body.appendChild(pan);
const cnt=()=>{const b=$('em',btn);b.textContent=fa(H.length);b.hidden=!H.length};
const save=()=>{sv(KEY,JSON.stringify(H));cnt();if(pan.classList.contains('open'))render()};
const tns=r=>{const w=document.createTreeWalker(r,NodeFilter.SHOW_TEXT),a=[];let n;while(n=w.nextNode())a.push(n);return a};
function wrap(root,h){let pos=0;const segs=[];for(const n of tns(root)){const L=n.nodeValue.length,a=pos;pos+=L;if(pos<=h.s||a>=h.e)continue;segs.push([n,Math.max(h.s,a)-a,Math.min(h.e,pos)-a])}
segs.forEach(([n,f,t])=>{if(!n.nodeValue.slice(f,t).trim())return;let mid=n;if(t<n.nodeValue.length)n.splitText(t);if(f>0)mid=n.splitText(f);const m=document.createElement('mark');m.className='hlt c'+h.c+(h.n?' hn':'');m.dataset.hid=h.id;if(h.n)m.title=h.n;mid.parentNode.insertBefore(m,mid);m.appendChild(mid)})}
function unwrap(id){$$('mark[data-hid="'+id+'"]').forEach(m=>{const p=m.parentNode;while(m.firstChild)p.insertBefore(m.firstChild,m);m.remove();p.normalize()})}
const api={apply(nb,id){H.filter(h=>h.t===id).forEach(h=>wrap(nb,h))}};window.lrnHL=api;(window.__pend||[]).forEach(([n,i])=>api.apply(n,i));window.__pend=[];
$$('.nb').forEach(nb=>api.apply(nb,nb.closest('details.nt').id));
$$('.nbook').forEach(b=>{const p=document.createElement('p');p.className='nb-hint';p.textContent='✨ هر متنی را انتخاب کن تا هایلایت یا یادداشت‌گذاری شود؛ همه را از دکمهٔ 🖍️ پایین صفحه می‌بینی.';const d=$('.nb-date',b);d.after(p)});
/* selection -> highlight */
let cur=null,tm;
function fromSel(){const s=getSelection();if(!s||!s.rangeCount||s.isCollapsed)return null;const r=s.getRangeAt(0);let n=r.commonAncestorContainer;n=n.nodeType===1?n:n.parentElement;const nb=n&&n.closest('.nb');if(!nb)return null;
const pre=document.createRange();pre.selectNodeContents(nb);pre.setEnd(r.startContainer,r.startOffset);let a=pre.toString().length;pre.setEnd(r.endContainer,r.endOffset);let b=pre.toString().length;
const raw=nb.textContent.slice(a,b),lead=raw.length-raw.trimStart().length,tr=raw.trim();if(!tr)return null;a+=lead;b=a+tr.length;
return{t:nb.closest('details.nt').id,s:a,e:b,x:tr,rect:r.getBoundingClientRect()}}
function place(rect){bar.hidden=false;const bw=bar.offsetWidth,bh=bar.offsetHeight;let x=rect.left+rect.width/2-bw/2,y=rect.top-bh-10;if(y<8)y=rect.bottom+10;x=Math.max(8,Math.min(innerWidth-bw-8,x));y=Math.max(8,Math.min(innerHeight-bh-8,y));bar.style.left=x+'px';bar.style.top=y+'px'}
const nrow=$('.nrow',bar),ninp=$('input',bar),delb=$('[data-a=del]',bar);
function show(mode,data,rect){cur={mode,...data};nrow.hidden=true;ninp.value=mode==='edit'?(data.n||''):'';delb.hidden=mode!=='edit';$$('.dot',bar).forEach((d,i)=>d.classList.toggle('cur',mode==='edit'&&i===data.c));place(rect)}
const hide=()=>{bar.hidden=true;cur=null};
document.addEventListener('selectionchange',()=>{clearTimeout(tm);tm=setTimeout(()=>{if(bar.contains(document.activeElement))return;const s=fromSel();if(s)show('new',s,s.rect);else if(cur&&cur.mode==='new')hide()},180)});
bar.addEventListener('mousedown',e=>{if(e.target.tagName!=='INPUT')e.preventDefault()});
function add(c){const s=cur;const h={id:'h'+Date.now()+Math.random().toString(36).slice(2,6),t:s.t,s:s.s,e:s.e,c,x:s.x,n:ninp.value.trim(),ts:Date.now()};H.push(h);const nb=document.getElementById(s.t).querySelector('.nb');wrap(nb,h);getSelection().removeAllRanges();hide();save()}
bar.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!cur)return;
if(b.dataset.c!==undefined){const c=+b.dataset.c;if(cur.mode==='new')add(c);else{const h=H.find(x=>x.id===cur.id);h.c=c;$$('mark[data-hid="'+h.id+'"]').forEach(m=>{m.className='hlt c'+c+(h.n?' hn':'')});save();hide()}}
else if(b.dataset.a==='note'){nrow.hidden=!nrow.hidden;if(!nrow.hidden)ninp.focus()}
else if(b.dataset.a==='ok'){if(cur.mode==='new')add(0);else{const h=H.find(x=>x.id===cur.id);h.n=ninp.value.trim();$$('mark[data-hid="'+h.id+'"]').forEach(m=>{m.classList.toggle('hn',!!h.n);h.n?m.title=h.n:m.removeAttribute('title')});save();hide()}}
else if(b.dataset.a==='del'){const id=cur.id;H=H.filter(x=>x.id!==id);unwrap(id);save();hide()}});
ninp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();$('[data-a=ok]',bar).click()}if(e.key==='Escape')hide()});
document.addEventListener('click',e=>{const m=e.target.closest&&e.target.closest('mark.hlt');if(m&&!getSelection().toString()){const h=H.find(x=>x.id===m.dataset.hid);if(h)show('edit',{id:h.id,c:h.c,n:h.n},m.getBoundingClientRect());return}
if(!bar.hidden&&!bar.contains(e.target)&&!getSelection().toString())hide()});
addEventListener('keydown',e=>{if(e.key==='Escape'){hide();pan.classList.remove('open')}});
addEventListener('scroll',()=>{if(cur&&cur.mode==='edit')hide()},{passive:true});
/* panel */
let filt=-1,q='';const chips=$('.chips',pan),list=$('.list',pan);
const norm=t=>t.replace(/ي/g,'ی').replace(/ك/g,'ک').toLowerCase();
const ttl=id=>{const d=document.getElementById(id);return d?d.querySelector('summary>span:not(.nt-no)').textContent:id};
function render(){chips.innerHTML='';[['همه',-1],...CN.map((n,i)=>[n,i])].forEach(([n,i])=>{const b=document.createElement('button');b.className=i===filt?'on':'';b.innerHTML=(i>=0?`<i style="background:${COL[i]}"></i>`:'')+n+(i>=0?' '+fa(H.filter(h=>h.c===i).length):'');b.onclick=()=>{filt=i;render()};chips.appendChild(b)});
const order=[...document.querySelectorAll('details.nt')].map(d=>d.id);
const items=H.filter(h=>(filt<0||h.c===filt)&&(!q||norm(h.x+' '+h.n).includes(q))).sort((a,b)=>order.indexOf(a.t)-order.indexOf(b.t)||a.s-b.s);
list.innerHTML='';if(!items.length){list.innerHTML=`<div class="empty">${H.length?'موردی پیدا نشد.':'هنوز هایلایتی نداری.<br>در بخش «جزوهٔ کامل» هر متنی را انتخاب کن.'}</div>`;return}
let last='';items.forEach(h=>{if(h.t!==last){last=h.t;const g=document.createElement('div');g.className='grp';g.textContent='جلسهٔ '+fa(h.t.split('-')[1])+' · '+ttl(h.t);list.appendChild(g)}
const it=document.createElement('div');it.className='it';it.innerHTML=`<span class="cb" style="background:${COL[h.c]}"></span><div><p></p>${h.n?'<small></small>':''}</div><div class="acts"><button title="رفتن به متن">↗</button><button title="حذف">🗑</button></div>`;
$('p',it).textContent=h.x.length>260?h.x.slice(0,260)+'…':h.x;if(h.n)$('small',it).textContent='📝 '+h.n;
const go=()=>goto(h);$('p',it).onclick=go;$$('.acts button',it)[0].onclick=go;$$('.acts button',it)[1].onclick=()=>{H=H.filter(x=>x.id!==h.id);unwrap(h.id);save()};list.appendChild(it)})}
function goto(h){const d=document.getElementById(h.t);if(!d)return;d.hidden=false;d.open=true;pan.classList.remove('open');let n=0;(function f(){const m=document.querySelector('mark[data-hid="'+h.id+'"]');if(m){m.scrollIntoView({block:'center',behavior:'smooth'});m.classList.remove('flash');void m.offsetWidth;$$('mark[data-hid="'+h.id+'"]').forEach(x=>x.classList.add('flash'));return}if(n++<90)requestAnimationFrame(f)})()}
btn.onclick=()=>{btn.classList.toggle('on',pan.classList.toggle('open'));render()};$('.x',pan).onclick=()=>pan.classList.remove('open');
$('input',pan).oninput=e=>{q=norm(e.target.value.trim());render()};
const exp=()=>{const order=[...document.querySelectorAll('details.nt')].map(d=>d.id);return[...H].sort((a,b)=>order.indexOf(a.t)-order.indexOf(b.t)||a.s-b.s).map(h=>`[${CN[h.c]}] جلسهٔ ${fa(h.t.split('-')[1])} · ${ttl(h.t)}\n${h.x}${h.n?'\nیادداشت: '+h.n:''}`).join('\n\n— — —\n\n')};
pan.addEventListener('click',e=>{const a=e.target.dataset&&e.target.dataset.a;if(a==='copy'){const b=e.target,ok=()=>{b.textContent='✓ کپی شد';setTimeout(()=>b.textContent='📋 کپی',1500)},fb=()=>{const t=document.createElement('textarea');t.value=exp();t.style.cssText='position:fixed;opacity:0';document.body.appendChild(t);t.select();try{document.execCommand('copy')&&ok()}catch(_){b.textContent='کپی نشد؛ دانلود را بزن'}t.remove()};
(navigator.clipboard?navigator.clipboard.writeText(exp()).then(ok):Promise.reject()).catch(fb)}
else if(a==='dl'){const b=new Blob(['﻿'+exp()],{type:'text/plain;charset=utf-8'}),u=URL.createObjectURL(b),l=document.createElement('a');l.href=u;l.download='my-highlights.txt';l.click();setTimeout(()=>URL.revokeObjectURL(u),2000)}
else if(a==='clr'){if(H.length&&confirm('همهٔ هایلایت‌ها و یادداشت‌ها حذف شوند؟')){H.forEach(h=>unwrap(h.id));H=[];save()}}});
cnt();
})();
/* keyboard access for flip cards */
$$('.flip').forEach(f=>{f.tabIndex=0;f.setAttribute('role','button');f.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();f.classList.toggle('fl')}}});
/* ===== full notes behaviour ===== */
(()=>{let read={};try{read=JSON.parse(gt('lrnRead')||'{}')}catch(e){}
/* notes are stored in <template>s and only built into the DOM when a topic is opened (keeps the page light) */
function mount(d){if($('.nb',d))return;const t=$('template.nbt',d);if(!t)return;const w=document.createElement('div');w.className='nb';w.appendChild(t.content.cloneNode(true));$$('img[data-art]',w).forEach(i=>{if(ART[i.dataset.art])i.src=ART[i.dataset.art]});d.insertBefore(w,$('.nt-done',d));if(window.lrnHL)lrnHL.apply(w,d.id);else(window.__pend=window.__pend||[]).push([w,d.id])}
function txt(d){if(d.__t==null){const t=$('template.nbt',d),b=$('.nb',d);d.__t=norm($('summary',d).textContent+' '+(b?b.textContent:t?t.content.textContent:''))}return d.__t}
const norm=t=>t.replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/[‌ً-ْ]/g,' ').replace(/\s+/g,' ').toLowerCase();
$$('.nbook').forEach(bk=>{const nts=$$('details.nt',bk),cnt=$('.nb-cnt',bk),inp=$('input',bk);
const upd=()=>{cnt.textContent='مطالعه‌شده: '+fa(nts.filter(d=>d.classList.contains('read')).length)+' از '+fa(nts.length)};
nts.forEach(d=>{const id=d.id;if(read[id])d.classList.add('read');const b=$('.nt-done',d);b.textContent=d.classList.contains('read')?'✓ مطالعه شد':'علامت‌گذاری به‌عنوان مطالعه‌شده';
b.onclick=()=>{d.classList.toggle('read');read[id]=d.classList.contains('read')?1:0;sv('lrnRead',JSON.stringify(read));b.textContent=d.classList.contains('read')?'✓ مطالعه شد':'علامت‌گذاری به‌عنوان مطالعه‌شده';upd()};
d.addEventListener('toggle',()=>{if(d.open)mount(d)})});upd();
$$('[data-ex]',bk).forEach(b=>b.onclick=()=>nts.forEach(d=>{if(!d.hidden)d.open=b.dataset.ex==='1'}));
inp.oninput=()=>{const q=norm(inp.value.trim());let n=0;nts.forEach(d=>{const m=!q||txt(d).includes(q);d.hidden=!m;if(m)n++;if(q.length>1&&m)d.open=true});
let e=$('.nb-empty',bk);if(!n){if(!e){e=document.createElement('div');e.className='nb-empty';e.textContent='نتیجه‌ای پیدا نشد.';bk.appendChild(e)}}else if(e)e.remove()}})
/* open topic when arriving via hash */
const go=()=>{const id=decodeURIComponent(location.hash.slice(1));if(!id)return;let t=document.getElementById(id);if(t&&t.matches('details.nt')){t.open=true;mount(t);setTimeout(()=>t.scrollIntoView({block:'start'}),50)}};go();addEventListener('hashchange',go)})();

﻿/* ===== Review: cards ===== */
const CARDS=[["تعریف کیمبل","تغییر نسبتاً پایدار در توان رفتاری (رفتار بالقوه) در اثر تجربه یا تمرین تقویت‌شده"],["یادگیری پنهان (تولمن)","یادگیری بدون تقویت؛ تقویت بر عملکرد اثر دارد نه خودِ یادگیری"],["جذب / انطباق","جذب: پاسخ با ساخت قبلی؛ انطباق: تغییر یا ساخت طرحوارهٔ جدید (پیاژه)"],["پژوهش طولی / عرضی","طولی: پیگیری یک گروه در زمان؛ عرضی: مقایسهٔ گروه‌های سنی در یک مقطع"],["افلاطون / ارسطو","خرد ارثی و درون‌نگری / دانش از تجربهٔ حسی"],["لوح سفید (لاک)","ذهن کودک هنگام تولد لوحی سفید است؛ لاک پیرو ارسطو"],["منحنی یادداری","فراموشی ابتدا تند و بعد کند؛ بیشترین افت در ۲۴ ساعت اول (ابینگهاوس)"],["پرآموزی","صرف زمان یادگیری بیش از مقدار لازم؛ شیب فراموشی را کند می‌کند"],["PQ4R (پس‌ختام)","پیش‌خوانی، سؤال، خواندن، تفکر، از حفظ گفتن، مرور"],["رفتارگرایی (واتسون)","موضوع روان‌شناسی: رفتار مشاهده‌پذیر، نه هوشیاری؛ آلبرت کوچک"],["پیوندگرایی ثورندایک","یادگیری = پیوند محرک–پاسخ؛ افزایشی، بدون واسطهٔ اندیشه"],["سه قانون ثورندایک","آمادگی، تمرین، اثر (+ پنج مفهوم ثانویه)"],["پاسخ‌گر / کنشگر","کنترل با محرک پیشایند / کنترل با پیامد (نوع S در برابر نوع R)"],["خاموشی و بازگشت خودبه‌خودی","اسکینر: بازگشت به خط پایه؛ پس از استراحت پاسخ دوباره برمی‌گردد"],["محرک تمیزی (S^D)","نشانه‌ای که وقوع تقویت را خبر می‌دهد؛ تقویت‌کنندهٔ ثانویه است"],["تقویت مثبت / منفی","هر دو رفتار را افزایش می‌دهند؛ مثبت با افزودن مطلوب، منفی با حذف آزارنده"],["برنامهٔ تقویت","قاعده‌ای که مشخص می‌کند کدام پاسخ‌ها و در چه زمانی تقویت شوند"],["FI / FR","فاصله‌ای ثابت: زمان ثابت؛ نسبتی ثابت: تعداد ثابت پاسخ"],["VI / VR","متغیر و نامعلوم؛ VR بیشترین نرخ پاسخ و مقاومت در برابر خاموشی"],["قانون تطابق","نسبت پاسخ‌ها به هر گزینه = نسبت تقویت دریافتی از آن (هرنستاین)"],["خودکنترلی","هم‌زمان زنجیره‌ای: ترجیح فوری کوچک بر دیرآیند بزرگ"],["نسبتی پیشرونده","پاسخ لازم تصاعدی تا نقطهٔ شکست؛ اقتصاد رفتاری"]];
const dk=$('#deck');CARDS.forEach(([a,b],i)=>{const d=document.createElement('div');d.className='flip';d.style.height='150px';d.tabIndex=0;d.innerHTML=`<div class="fi"><div class="f"><b>${a}</b><span>بچرخان ↻</span></div><div class="b">${b}</div></div>`;d.onclick=()=>d.classList.toggle('fl');d.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();d.classList.toggle('fl')}};dk.appendChild(d)});

﻿
/* ===== adaptive quiz: bank with explanations, per-session modes, wrong-answer review ===== */
const QB=[[1,"در تعریف کیمبل، یادگیری تغییر در چه چیزی است؟",["عملکرد قابل مشاهده","توان رفتاری (رفتار بالقوه)","فقط حافظهٔ کوتاه‌مدت","رسش بدنی"],1,"توان رفتاری ممکن است هنوز در عمل نشان داده نشده باشد؛ برای همین یادگیری با عملکرد یکی نیست."],[1,"آزمایش تولمن (گروه دوم) نشان داد…",["تقویت برای هر یادگیری لازم است","یادگیری بدون تقویت هم رخ می‌دهد","موش‌ها چیزی یاد نگرفتند","یادگیری ناگهانی ممکن نیست"],1,"گروه دوم تا روز دهم غذا نگرفت، اما با شروع غذا ناگهان به سطح گروه اول رسید؛ یعنی مسیر را بدون تقویت آموخته بود (یادگیری پنهان)."],[1,"کدام مورد «یادگیری» حساب نمی‌شود؟",["تمرین مکرر فرمول و ماندگاری آن","خستگی گذرا پس از بی‌خوابی","ترس شرطی‌شده به یک محرک","آموختن مسیر ماز"],1,"تغییر گذرا «نسبتاً پایدار» نیست؛ رسش و بازتاب هم یادگیری به‌شمار نمی‌آیند."],[1,"بازیکنی با پای شکسته تاکتیک را آموخته اما نمی‌تواند در زمین اجرا کند. این مثال چه تمایزی را نشان می‌دهد؟",["رشد و تحول","یادگیری و عملکرد","حافظهٔ کاری و بلندمدت","رسش و تجربه"],1,"یادگیری رخ داده (توان رفتاری)، اما عملکرد به‌خاطر مانع بیرونی دیده نمی‌شود."],[2,"جذب در نظریهٔ پیاژه یعنی:",["ساخت طرحوارهٔ جدید","پاسخ با اطلاعات قبلی (درست یا نادرست)","فراموش کردن طرحواره","تقلید از بزرگسال"],1,"کودکی که سگ را «گربه» می‌نامد، با ساخت شناختی قبلی پاسخ داده است؛ درست یا نادرست بودنش مهم نیست."],[2,"عیب اصلی پژوهش عرضی کدام است؟",["خیلی طولانی است","افراد گروه‌ها همان افراد نیستند و ویژگی‌هایشان متفاوت است","فقط روی حیوان انجام می‌شود","آزمودنی ندارد"],1,"دانشجوی ترم اول همان دانشجوی ترم چهارم نیست؛ ده‌ها ویژگی‌شان فرق دارد."],[2,"کودکی که پس از دیدن گاو دیگر نمی‌تواند آن را «سگ» یا «گربه» بنامد و طرحوارهٔ تازه می‌سازد، کدام فرایند را نشان می‌دهد؟",["جذب","انطباق","خاموشی","تعمیم"],1,"وقتی اطلاعات قبلی کافی نیست، ساختار شناختی تغییر می‌کند یا طرحوارهٔ جدید ساخته می‌شود: انطباق."],[2,"پیگیری یک گروه ثابت در طول ۱۰ سال چه نام دارد و عیب اصلی‌اش چیست؟",["عرضی؛ افراد متفاوت‌اند","طولی؛ زمان‌بر و پرهزینه","موردی؛ تعمیم‌ناپذیر","آزمایشی؛ غیراخلاقی"],1,"پژوهش طولی ایده‌آل است، اما ۱۰ تا ۱۲ سال طول می‌کشد و در عمل تقریباً انجام نمی‌شود."],[3,"کدام اندیشمند دانش را نتیجهٔ تجربهٔ حسی می‌دانست؟",["افلاطون","ارسطو","گال","وونت"],1,"ارسطو: هیچ چیز در ذهن نیست مگر اینکه از راه حواس دریافت شده باشد؛ افلاطون خرد را ارثی می‌دانست."],[3,"بیشترین فراموشی طبق منحنی ابینگهاوس کجاست؟",["پس از یک ماه","در ۲۴ ساعت اول","پس از یک سال","فراموشی یکنواخت است"],1,"شیب فراموشی ابتدا بسیار شدید است و به‌تدریج کند می‌شود."],[3,"پرآموزی یعنی:",["حفظ کردن بدون فهم","مطالعه بیش از مقدار لازم برای تسلط","نخواندن مطلب","مرور فقط پیش از امتحان"],1,"اگر ۱۰ ساعت برای تسلط کافی است و ۱۲ ساعت می‌خوانید، ۲ ساعت اضافه شیب فراموشی را کند می‌کند."],[3,"طولانی‌ترین و باارزش‌ترین مرحلهٔ PQ4R کدام است؟",["پیش‌خوانی","سؤال کردن","از حفظ گفتن","تفکر"],2,"«از حفظ گفتن» (Recite) طولانی‌ترین و ارزشمندترین گام است."],[3,"جان لاک ذهن کودک را هنگام تولد به چه تشبیه کرد؟",["لوح سفید","آینه","دریا","چراغ"],0,"لوح سفید (Tabula Rasa)؛ او پیرو ارسطو بود و اندیشه‌های فطری را رد کرد."],[3,"کسی که یاد گرفته «چگونه یاد بگیرد» و در همهٔ درس‌ها نمرهٔ بالا می‌گیرد، با کدام نظریهٔ انتقال تبیین می‌شود؟",["انضباط صوری","عناصر همانند","فراشناختی","هیچ‌کدام"],2,"عنصر مشترکی میان فیزیک و ادبیات نیست؛ یادگیری دربارهٔ یادگیری (فراشناخت) انتقال را توضیح می‌دهد."],[4,"واتسون موضوع روان‌شناسی را از هوشیاری به چه چیزی تغییر داد؟",["ناهوشیار","رفتار","شخصیت","حافظه"],1,"هوشیاری را نمی‌توان علمی مطالعه کرد (درون‌نگری لازم دارد)؛ رفتار مشاهده‌پذیر است."],[4,"منحنی یادگیری در جعبهٔ معمای ثورندایک چه شکلی است؟",["ناگهانی و بینشی","افزایشی و تدریجی","ثابت","نزولی بدون پیشرفت"],1,"یادگیری افزایشی است نه بینشی: رفتارهای بی‌نتیجه کم‌کم کنار می‌روند."],[4,"کدام قانون ثورندایک می‌گوید پیامد خوشنودکننده پیوند را قوی می‌کند؟",["آمادگی","تمرین","اثر","تعلق‌پذیری"],2,"قانون اثر: پیامد خوشنودکننده پیوند را تقویت و پیامد آزارنده آن را تضعیف می‌کند."],[4,"ثبت سن دندان درآوردن، قد و وزن کودک در مرکز بهداشت به کدام اصطلاح مربوط است؟",["رسش","رشد (Growth)","تحول (Development)","تعمیم"],1,"Growth فقط تغییرات بدنی و کمّی است؛ تحول با واکنش روان‌شناختی همراه است."],[5,"ثورندایک پس از ۱۹۳۰ دربارهٔ تنبیه چه نتیجه‌ای گرفت؟",["اثرش دقیقاً برابر تشویق است","در کاهش رفتار چندان مؤثر نیست","فقط برای کودکان مفید است","جایگزین قانون آمادگی است"],1,"اثر یک واحد تشویق بسیار بیشتر از یک واحد تنبیه است؛ تقارن اولیه رد شد."],[5,"رفتار کنشگر را چه چیزی کنترل می‌کند؟",["محرک پیشایند","پیامد رفتار","بازتاب غیرشرطی","رسش"],1,"رفتار پاسخ‌گر را محرک پیشایند و رفتار کنشگر را پیامدش کنترل می‌کند."],[5,"تکرار طوطی‌وار (مثلاً ۲۰ بار نوشتن) از دید ثورندایک پس از ۱۹۳۰ چه اثری دارد؟",["پیوند را نیرومند می‌کند","تغییر چندانی در کاربرد ایجاد نمی‌کند","همیشه بهترین روش است","جایگزین قانون اثر است"],1,"تکرار به‌تنهایی پیوند را قوی نمی‌کند؛ مثال دانش‌آموزی که بعد از ۲۰ بار نوشتن باز همان شکل غلط را به کار برد."],[5,"اصل دوم اسکینر دربارهٔ تقویت‌کننده چه می‌گوید؟",["هر چیزی که رفتار را افزایش دهد تقویت‌کننده است","فقط غذا و آب تقویت‌کننده‌اند","هر پاداش مادی تقویت‌کننده است","تقویت‌کننده رفتار را کم می‌کند"],0,"ارزش یک محرک ثابت نیست (غذا برای فرد سیر حتی آزارنده است). انتقاد: تعریف دوری است و از پیش نمی‌گوید چه چیزی تقویت‌کننده است."],[6,"خاموشی در نظریهٔ اسکینر یعنی:",["صفر مطلق پاسخ","بازگشت رفتار به خط پایه","تقویت دائمی","تنبیه شدید"],1,"رفتار کنشگر از اول صفر نبوده؛ پس بدون تقویت به سطح طبیعی (خط پایه) برمی‌گردد. در نظریهٔ پاولف خاموشی صفر مطلق است."],[6,"محرک تمیزی (S^D) چه کاری می‌کند؟",["رفتار را کاهش می‌دهد","وقوع تقویت را خبر می‌دهد","پاسخ را خاموش می‌کند","محرومیت ایجاد می‌کند"],1,"لامپ جعبهٔ اسکینر خبر می‌دهد که اهرم الان غذا می‌آورد؛ همهٔ محرک‌های تمیزی تقویت‌کنندهٔ ثانویه‌اند."],[6,"تقویت منفی چه اثری بر رفتار دارد؟",["آن را کاهش می‌دهد","آن را افزایش می‌دهد","اثری ندارد","فقط خاموش می‌کند"],1,"تقویت‌کننده (مثبت یا منفی) هیچ‌وقت رفتار را کم نمی‌کند؛ تقویت منفی با حذف محرک آزارنده رفتار را افزایش می‌دهد."],[6,"تقویت‌کنندهٔ تعمیم‌یافته چه ویژگی‌ای دارد؟",["با بیش از یک تقویت‌کنندهٔ اولیه همراه شده است","ذاتاً برای بقا لازم است","هرگز یاد گرفته نمی‌شود","فقط در حیوانات دیده می‌شود"],0,"ملاک تعمیم‌یافته بودن، همراهی با بیش از یک تقویت‌کنندهٔ اولیه است (مثل پول)؛ ربطی به «تعمیم» محرک‌ها ندارد."],[6,"شکل‌دهی (Shaping) یعنی چه؟",["تقویت تقریب‌های متوالی به رفتار هدف","تنبیه رفتار نامطلوب","قطع تقویت","تقویت هم‌زمان دو رفتار"],0,"رفتارهای نزدیک به هدف نهایی را می‌پذیریم و تقویت می‌کنیم تا ارگانیسم به‌تدریج به رفتار هدف برسد."],[6,"بازگشت خودبه‌خودی چه چیزی را نشان می‌دهد؟",["یادگیری پس از خاموشی پاک نشده است","خاموشی همیشه دائمی است","تقویت لازم نیست","محرومیت کافی نیست"],0,"پس از استراحت و بدون تقویت، پاسخ خاموش‌شده برمی‌گردد؛ پس باید فرد را تا پایان «دورهٔ خطر بازگشت» پیگیری کرد."],[7,"در برنامهٔ نسبتی ثابت (FR) چه چیزی ملاک تقویت است؟",["گذشت زمان","تعداد ثابت پاسخ","تعداد نامعلوم پاسخ","فقط پاسخ اول"],1,"در FR زمان اصلاً اهمیت ندارد؛ تعداد پاسخ مهم است (مثلاً هر ۵ بار فشار اهرم)."],[7,"کدام برنامه بیشترین مقاومت در برابر خاموشی را ایجاد می‌کند؟",["فاصله‌ای ثابت","نسبتی ثابت","نسبتی متغیر","پیوسته"],2,"نسبتی متغیر (مثل ماشین قمار) بیشترین نرخ پاسخ و بیشترین مقاومت در برابر خاموشی را دارد."],[7,"طبق قانون تطابق هرنستاین، پاسخ‌ها به هر گزینه…",["برابر پخش می‌شوند","با نسبت تقویت دریافتی از آن گزینه هماهنگ‌اند","فقط به گزینهٔ اول می‌روند","تصادفی‌اند"],1,"با تقویت ۹۰٪ و ۱۰٪ روی دو کلید، در خاموشی هم از ۱۰ نوک حدود ۹ نوک به کلید قرمز می‌رود."],[7,"در برنامهٔ نسبتی پیشرونده، حیوان تا چه نقطه‌ای کار می‌کند؟",["تا نقطهٔ شکست","تا ۱۰ پاسخ","تا پایان روز","هرگز متوقف نمی‌شود"],0,"پاسخ لازم برای همان یک غذا تصاعدی می‌شود (۱، ۲، ۴، ۸ …) تا ارگانیسم دیگر پاسخ ندهد: نقطهٔ شکست."],[7,"برای شروع یادگیری و تغییر رفتار کدام برنامه مناسب‌تر است؟",["پیوسته","فاصله‌ای ثابت","نسبتی متغیر","نسبتی پیشرونده"],0,"در شروع، به ازای هر رفتار مطلوب تقویت‌کننده می‌دهیم (پیوسته)؛ بعداً برای ماندگاری به برنامه‌های سهمی می‌رویم."],[7,"چرا انسان و حیوان معمولاً تقویت‌کنندهٔ کوچک فوری را به بزرگ دیرآیند ترجیح می‌دهند؟",["تقویت‌کننده‌ها با گذشت زمان اثر تقویت‌کنندگی خود را از دست می‌دهند","تقویت بزرگ همیشه ارزش کمتری دارد","چون هنوز یاد نگرفته‌اند","کاملاً تصادفی است"],0,"«سیلی نقد به از حلوای نسیه»؛ آنچه دیر می‌رسد (مثل لامبورگینی در پیری) دیگر آن‌قدر تقویت‌کننده نیست."],[7,"استفادهٔ کارفرما از برنامهٔ نسبتی ثابت در کارهای سخت و خطرناک چرا مسئله‌ساز است؟",["کارگر را بیش از توان می‌کشاند و سلامتش را به خطر می‌اندازد","چون پاداش بیش از حد کم است","چون زمان مهم است","چون برنامه متغیر است"],0,"برنامه‌های ثابت همیشه به نفع کارفرماست؛ مثال معادن زغال‌سنگ که کارگران ۱۰ تا ۱۲ ساعت کار می‌کنند و عمرشان کوتاه می‌شود."],[8,"نوآوری اصلی آزمایش ماز تولمن چه بود؟",["گروه تقویت مداوم","گروهی که از بار یازدهم تقویت گرفت","استفاده از کبوتر","حذف بن‌بست‌ها"],1,"گروه تقویت تأخیری نشان داد یادگیری پیش از دریافت تقویت رخ داده بود."],[8,"عملکرد گروه تقویت تأخیری پس از آغاز تقویت چگونه تغییر کرد؟",["بسیار آهسته","بدتر شد","یک‌باره بهتر شد","تغییری نکرد"],2,"جهش ناگهانی یعنی مسیر را از قبل یاد گرفته بودند."],[8,"«یادگیری نهفته» یعنی…",["یادگیری در خواب","یادگیری‌ای که تا وقتی انگیزه‌ای برای نشان دادنش نباشد دیده نمی‌شود","فراموشی تدریجی","یادگیری فقط با تنبیه"],1,"یادگیری و عملکرد لزوماً یکی نیستند."],[8,"نقشهٔ شناختی چیست؟",["تصویر لحظه‌ای یک شیء","بازنمایی ذهنی سازمان‌یافته از محیط","همان هوش فضایی","نقشهٔ کاغذی ماز"],1,"گسترده‌تر از تصویر ذهنی است و با هوش فضایی یکی نیست."],[8,"از نگاه تولمن، تقویت بیشتر برای چه چیزی مهم است؟",["یادگیری","بروز رفتار (عملکرد)","رسش","حافظهٔ حسی"],1,"تقویت برای بروز مهم است، نه برای یادگیری."],[8,"تولمن را معمولاً در کدام دسته جای می‌دهند؟",["صرفاً شناختی","شناختی-رفتاری","انسان‌گرا","روان‌کاوی"],1,"نظریهٔ او «رفتارگرایی هدفمند» است."],[8,"نقد چامسکی به اسکینر بیشتر دربارهٔ چه بود؟",["ماز","یادگیری زبان","برنامهٔ نسبتی","خاموشی"],1,"کودکان جمله‌هایی می‌سازند که هرگز نشنیده‌اند."],[8,"در برنامهٔ نسبتی پیشرونده…",["فاصلهٔ زمانی ثابت است","تعداد پاسخ لازم پیاپی بالا می‌رود","هر پاسخ تقویت می‌شود","ژتون مبادله می‌شود"],1,"برای سنجش نقطهٔ توقف ارگانیسم به‌کار می‌رود و با اقتصاد ژتونی یکی نیست."]];
(()=>{const box=$('#quiz'),qb=$('#qb');if(!box)return;const SN=['','جلسهٔ ۱','جلسهٔ ۲','جلسهٔ ۳','جلسهٔ ۴','جلسهٔ ۵','جلسهٔ ۶','جلسهٔ ۷','جلسهٔ ۸'];
 let st={};try{st=JSON.parse(gt('lrnQz')||'{}')}catch(e){}const save=()=>sv('lrnQz',JSON.stringify(st));
 const shuffle=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
 const ids=()=>QB.map((_,k)=>k),wrong=()=>ids().filter(k=>st[k]&&st[k].l===0);
 let mode='all',list=[],i=0,sc=0,ans=[];
 function menu(){qb.style.width='0';const tot=Object.keys(st).length,ok=Object.values(st).filter(v=>v.l===1).length,w=wrong().length;
  const cnt=s=>QB.filter(x=>x[0]===s).length;
  box.innerHTML=`<p style="color:var(--muted);margin:0 0 10px">بانک ${fa(QB.length)} سؤالی با توضیح پاسخ؛ نتیجهٔ هر سؤال ذخیره می‌شود تا «مرور اشتباه‌ها» همیشه به‌روز باشد.</p>
  <div class="btns" id="qm"><button class="btn p" data-m="all">🎯 آزمون ترکیبی (${fa(Math.min(15,QB.length))} سؤال)</button>${[1,2,3,4,5,6,7,8].map(s=>`<button class="btn" data-m="s${s}">${SN[s]} (${fa(cnt(s))})</button>`).join('')}<button class="btn" data-m="wrong" ${w?'':'disabled'}>🔁 مرور اشتباه‌ها (${fa(w)})</button></div>
  <div class="pills"><span class="pill">پاسخ‌داده‌شده: ${fa(tot)} از ${fa(QB.length)}</span><span class="pill">درست در آخرین بار: ${fa(ok)}</span><span class="pill">برای مرور: ${fa(w)}</span><span class="pill">بهترین آزمون: ${gt('lrnBest')?fa(gt('lrnBest'))+'٪':'—'}</span></div>`;
  $$('#qm .btn',box).forEach(b=>b.onclick=()=>start(b.dataset.m))}
 function start(m){mode=m;const all=ids();list=m==='all'?shuffle(all).slice(0,15):m==='wrong'?shuffle(wrong()):shuffle(all.filter(k=>QB[k][0]===+m.slice(1)));if(!list.length){menu();return}i=0;sc=0;ans=[];render()}
 function render(){if(i>=list.length){end();return}qb.style.width=(i/list.length*100)+'%';
  const id=list[i],[s,q,o0,a0,why]=QB[id],ord=shuffle(o0.map((_,k)=>k)),o=ord.map(k=>o0[k]),a=ord.indexOf(a0);
  box.innerHTML=`<div class="q on"><small style="color:var(--a2)">پرسش ${fa(i+1)} از ${fa(list.length)} — ${SN[s]}</small><h3 style="margin:6px 0 10px">${q}</h3>${o.map((t,k)=>`<button class="opt" data-k="${k}">${t}</button>`).join('')}<div class="note" hidden></div><div class="btns"><button class="btn p" data-n hidden>${i===list.length-1?'نتیجه ←':'بعدی ←'}</button></div></div>`;
  const bs=$$('.opt',box),nt=$('.note',box),nx=$('[data-n]',box);
  bs.forEach(b=>b.onclick=()=>{const k=+b.dataset.k,okk=k===a;bs.forEach(x=>x.disabled=true);bs[a].classList.add('ok');if(!okk)b.classList.add('no');if(okk)sc++;
   const p=st[id]||{r:0,w:0};okk?p.r++:p.w++;p.l=okk?1:0;st[id]=p;save();ans.push([s,okk]);
   nt.hidden=false;nt.className='note '+(okk?'ok':'warn');nt.innerHTML=(okk?'✅ درست! ':'❌ نه. ')+why;nx.hidden=false});
  nx.onclick=()=>{i++;render()}}
 function end(){qb.style.width='100%';const pct=Math.round(sc/list.length*100),best=Math.max(+(gt('lrnBest')||0),mode==='all'?pct:0);if(mode==='all')sv('lrnBest',best);
  const by={};ans.forEach(([s,o])=>{(by[s]=by[s]||[0,0])[1]++;if(o)by[s][0]++});
  const rows=Object.keys(by).map(s=>{const [r,t]=by[s],p=Math.round(r/t*100);return `<div class="efr wide"><span style="font-size:13px">${SN[s]}</span><div class="eft"><i class="pos" style="left:0;width:${p}%;${p<60?'background:linear-gradient(90deg,var(--bad),var(--a3))':''}"></i></div><b>${fa(r)}/${fa(t)}</b></div>`}).join('');
  const weak=Object.keys(by).filter(s=>by[s][0]/by[s][1]<.7);
  box.innerHTML=`<div style="text-align:center;padding:10px 0"><div style="font-size:64px">${pct>=85?'🏆':pct>=60?'🎉':'💪'}</div><div class="ro" style="font-size:44px">${fa(sc)} / ${fa(list.length)} (${fa(pct)}٪)</div><p style="color:var(--muted)">${pct>=85?'عالی! مسلط هستید.':pct>=60?'خوب است؛ بخش‌های ضعیف را مرور کنید.':'مرور جزوه و دوبارهٔ آزمون را پیشنهاد می‌کنم.'}</p></div>${rows}
  ${weak.length?`<div class="note warn">نقاط ضعف: ${weak.map(s=>`<a class="btn" href="#s${s}">مرور ${SN[s]}</a>`).join(' ')}</div>`:''}
  <div class="btns" style="justify-content:center"><button class="btn p" id="qa">↺ دوباره (${mode==='all'?'ترکیبی':mode==='wrong'?'اشتباه‌ها':SN[+mode.slice(1)]})</button><button class="btn" id="qmn">منو</button>${wrong().length?'<button class="btn" id="qw">🔁 مرور اشتباه‌ها</button>':''}</div>`;
  $('#qa').onclick=()=>start(mode);$('#qmn').onclick=menu;const w=$('#qw');if(w)w.onclick=()=>start('wrong');if(pct>=85)confetti()}
 menu()})();



function confetti(){const cv=$('#conf'),c=cv.getContext('2d');cv.width=innerWidth;cv.height=innerHeight;const P=Array.from({length:160},()=>({x:innerWidth/2,y:innerHeight*.6,vx:(Math.random()-.5)*16,vy:-Math.random()*17-4,c:['#7c5cff','#22d3ee','#ff6bb5','#5eead4','#ffc861'][Math.random()*5|0],r:Math.random()*6+3,a:1}));
(function f(){c.clearRect(0,0,cv.width,cv.height);let alive=false;P.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.35;p.a-=.008;if(p.a>0){alive=true;c.globalAlpha=p.a;c.fillStyle=p.c;c.fillRect(p.x,p.y,p.r,p.r*1.6)}});if(alive)requestAnimationFrame(f);else c.clearRect(0,0,cv.width,cv.height)})()}
})();
