
(()=>{
const $=s=>document.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],fa=n=>String(n).replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]);
const shuf=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const K=i=>`var(--s${i+1})`,re=(e,c)=>{e.classList.remove(c);void e.offsetWidth;e.classList.add(c)};
const note=(e,h,k='')=>{e.className='n '+k;e.innerHTML=h;re(e,'pop')};
const calm=document.documentElement.dataset.motion==='off';
$('.mv').textContent=document.documentElement.dataset.motion==='off'?'روشن کردن انیمیشن‌ها':'خاموش کردن انیمیشن‌ها';$('.mv').onclick=()=>{try{localStorage.relMotion=document.documentElement.dataset.motion==='off'?'on':'off'}catch{}location.reload()};

/* paper pieces for a finished exercise */
const boom=e=>{if(calm||!e.animate)return;const r=e.getBoundingClientRect();for(let i=0;i<26;i++){const p=document.createElement('i');p.style.cssText=`position:fixed;z-index:70;pointer-events:none;left:${r.left+r.width/2}px;top:${r.top+Math.min(r.height,300)/3}px;width:${8+i%3*3}px;height:${12+i%4*2}px;border-radius:3px;background:var(--s${1+i%3})`;document.body.append(p);const x=(Math.random()-.5)*Math.min(innerWidth,640),y=-90-Math.random()*170;p.animate([{transform:'none',opacity:1},{transform:`translate(${x*.8}px,${y}px) rotate(${x}deg)`,opacity:1,offset:.4,easing:'cubic-bezier(.4,0,.9,.6)'},{transform:`translate(${x}px,${y+430}px) rotate(${x*3}deg)`,opacity:0}],{duration:1500+Math.random()*700,easing:'cubic-bezier(.1,.8,.4,1)'}).onfinish=()=>p.remove()}};
const dots=(L,i)=>L.map((g,k)=>`<i class="${g===1?'y':g===0?'x':''}${k===i?' n0':''}"></i>`).join('');
const live=new IntersectionObserver(es=>es.forEach(e=>{e.target.classList.toggle('live',e.isIntersecting);const v=e.target.querySelector('svg');e.isIntersecting?v.unpauseAnimations():v.pauseAnimations()}));$$('.scn').forEach(e=>live.observe(e));
if(!calm){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -7% 0px'});$$('.ses .w,#cmp .w,#quiz .w').forEach(e=>{e.classList.add('rv');io.observe(e)});addEventListener('beforeprint',()=>$$('.rv').forEach(e=>e.classList.add('in')))}
addEventListener('scroll',()=>{$('#bar').style.transform=`scaleX(${scrollY/(document.documentElement.scrollHeight-innerHeight)||0})`},{passive:true});

const CK={a:[17,24,18],b:[17,34,34],c:[16.5,45,52],d:[16.5,50,57]};
const hd=(r,o={})=>{const n=x=>+(x*r).toFixed(1),S=o.skin||'#f3c6a0',H=o.hair||'#3a2927',m=o.mood||'happy',f=o.scarf?.88:1;
 return (o.scarf?`<path d="M${n(-1.22)} 0C${n(-1.3)} ${n(-1.75)} ${n(1.3)} ${n(-1.75)} ${n(1.22)} 0C${n(1.3)} ${n(1)} ${n(.95)} ${n(1.5)} 0 ${n(1.55)}C${n(-.95)} ${n(1.5)} ${n(-1.3)} ${n(1)} ${n(-1.22)} 0z" fill="${o.scarf}"/>`:`<circle cx="${n(-.98)}" cy="${n(.12)}" r="${n(.2)}" fill="${S}"/><circle cx="${n(.98)}" cy="${n(.12)}" r="${n(.2)}" fill="${S}"/>`)
 +`<ellipse rx="${n(f)}" ry="${n(f*1.04)}" fill="${S}"/>`
 +(o.scarf?'':`<path d="M${n(-1.06)} ${n(.12)}C${n(-1.28)} ${n(-1.5)} ${n(.2)} ${n(-1.42)} ${n(.34)} ${n(-1.12)}C${n(1.1)} ${n(-1.18)} ${n(1.2)} ${n(-.5)} ${n(1.06)} ${n(.12)}C${n(.92)} ${n(-.3)} ${n(.74)} ${n(-.5)} ${n(.45)} ${n(-.55)}C${n(.05)} ${n(-.32)} ${n(-.5)} ${n(-.4)} ${n(-.72)} ${n(-.5)}C${n(-.92)} ${n(-.3)} ${n(-.98)} ${n(-.1)} ${n(-1.06)} ${n(.12)}z" fill="${H}"/>`)
 +`<g class="ey" fill="#2a2032"><ellipse cx="${n(-.36)}" cy="${n(.1)}" rx="${n(.105)}" ry="${n(m==='wow'?.17:.14)}"/><ellipse cx="${n(.36)}" cy="${n(.1)}" rx="${n(.105)}" ry="${n(m==='wow'?.17:.14)}"/></g>`
 +`<g fill="#ef7f6b" opacity=".38"><circle cx="${n(-.62)}" cy="${n(.4)}" r="${n(.17)}"/><circle cx="${n(.62)}" cy="${n(.4)}" r="${n(.17)}"/></g><g fill="none" stroke="#2a2032" stroke-width="${n(.095)}" stroke-linecap="round">`
 +(m==='happy'?`<path d="M${n(-.27)} ${n(.46)}q${n(.27)} ${n(.32)} ${n(.54)} 0"/>`:m==='sad'?`<path d="M${n(-.24)} ${n(.66)}q${n(.24)} ${n(-.28)} ${n(.48)} 0M${n(-.52)} ${n(-.16)}l${n(.26)} ${n(-.1)}M${n(.52)} ${n(-.16)}l${n(-.26)} ${n(-.1)}"/>`:m==='angry'?`<path d="M${n(-.22)} ${n(.6)}q${n(.22)} ${n(-.18)} ${n(.44)} 0M${n(-.55)} ${n(-.24)}l${n(.32)} ${n(.13)}M${n(.55)} ${n(-.24)}l${n(-.32)} ${n(.13)}"/>`:m==='wow'?`<ellipse cy="${n(.56)}" rx="${n(.11)}" ry="${n(.14)}" fill="#8d3b3b"/><path d="M${n(-.5)} ${n(-.22)}q${n(.14)} ${n(-.1)} ${n(.28)} 0M${n(.5)} ${n(-.22)}q${n(-.14)} ${n(-.1)} ${n(-.28)} 0"/>`:`<path d="M${n(-.2)} ${n(.55)}h${n(.4)}"/>`)
 +(o.glass?`<g stroke="#33415c"><circle cx="${n(-.36)}" cy="${n(.1)}" r="${n(.27)}"/><circle cx="${n(.36)}" cy="${n(.1)}" r="${n(.27)}"/><path d="M${n(-.09)} ${n(.08)}h${n(.18)}"/></g>`:'')+'</g>'};
const ch=(k,o={})=>{const [r,t,l]=CK[k],w=r*(k<'c'?.94:1.14),y=-l-t,T=o.top||'#f08a3c',L=o.leg||'#3a4a7c',S=o.skin||'#f3c6a0',R=v=>+v.toFixed(1),
 arm=(s,up)=>{const x=s*(w-3),X=x+s*(up?15:6),Y=up?y-9:y+t*.8;return`<path d="M${R(x)} ${R(y+9)}Q${R(x+s*(up?17:10))} ${R(up?y+12:y+t*.45)} ${R(X)} ${R(Y)}" fill="none" stroke="${T}" stroke-width="8.500" stroke-linecap="round"/><circle cx="${R(X)}" cy="${R(Y+(up?-4:3))}" r="4.600" fill="${S}"/>`};
 return`<ellipse cy="1" rx="${R(w*1.35)}" ry="4" fill="#1b1430" opacity=".16"/><path d="M-6.500 ${-l-3}V-6M6.500 ${-l-3}V-6" stroke="${L}" stroke-width="${R(r*.62)}" stroke-linecap="round"/><g fill="#2a2032"><path d="M-14-1q0-6 6-6h6v6zM14-1q0-6-6-6H2v6z"/></g>${o.back||''}${arm(-1,o.up===-1||o.up===2)}${arm(1,o.up===1||o.up===2)}<path d="M${R(-w)} ${y+10}q0-10 10-10h${R(2*w-20)}q10 0 10 10l1.500 ${t-6}h${R(-2*w-3)}z" fill="${T}"/><path d="M${R(-w+.5)} ${R(y+t*.52)}h${R(2*w-1)}" stroke="#fff" stroke-width="4" opacity=".42"/><rect x="-4.500" y="${y-6}" width="9" height="10" rx="4" fill="${S}"/><g transform="translate(0 ${R(y-r+2)})"><g class="hh">${hd(r,o)}</g></g>`};
/* ---- opening ---- */
const T=[['پیاژه',[[0,2,'حسی‌حرکتی',0],[2,7,'پیش‌عملیاتی',0],[7,11,'عملیات عینی',1],[11,23,'عملیات صوری',2]]],
['گلدمن',[[0,8,'شهودی (پیش‌دینی)',0],[8,14,'دین عینی (شبه‌دینی)',1],[14,23,'دین حقیقی یا شخصی',2]]],
['هارمز',[[0,3],[3,6,'داستانی یا افسانه‌ای',0],[6,11,'واقع‌گرایانه یا عینی',1],[11,23,'فردی و انتزاعی',2]]],
['الکایند',[[0,3],[3,7,'شهودی-عاطفی',0],[7,11,'افسانه‌ای-عینی',1],[11,18,'انتزاعی-اجتماعی',2],[18,23,'بازتابی',3]]],
['فولر',[[0,3,'اعتماد اولیه',3],[3,7,'شهودی-فرافکنانه',0],[7,12,'اسطوره‌ای-تحت‌اللفظی',1],[12,18,'ترکیبی',2],[18,23,'فردیت‌یافته',3]]]];
$('#tracks').innerHTML=T.map(([n,a])=>`<div class="tr"><b>${n}</b><span></span><div>${a.map(x=>`<i class="${x[2]?'':'z'}" style="flex:${x[1]-x[0]};--k:${K(x[3]||0)}"></i>`).join('')}</div></div>`).join('');
const SAY=[[3,'هنوز باوری در کار نیست','اعتماد به مادر و مراقب، پیش از هر باوری شکل می‌گیرد.',3],[7,'خیال','«خدا بالای ابرهاست، در یک قصر بزرگ. چشم خیلی قوی دارد و همهٔ ما را می‌بیند.»',0],[11,'واقعیت دیدنی','«خدا در آسمان است؛ خیلی بزرگ و خیلی قوی.» حالا هر چیز شکل، مکان و اندازه می‌خواهد.',1],[14,'گذار','«اگر خدا مهربان است، چرا بعضی‌ها فقیرند؟» پرسش‌ها از راه می‌رسند.',2],[18,'معنا','«خدا شبیه انسان نیست و جای مشخصی ندارد. حضوری همیشگی است.»',2],[99,'ایمان شخصی','باور دیگر فقط به ارث نرسیده؛ سنجیده و انتخاب شده است.',3]];
let sk=-1;
const age=()=>{const v=+$('#age').value;$('#ageo').textContent=v>18?'۱۸+':fa(v)+' سال';
 const p=v<6?0:v<8?(v-5)/3:v<11?1:v<14?1+(v-10)/4:2;$$('.sky [data-l]').forEach((g,i)=>g.setAttribute('opacity',i===0?1:Math.max(0,Math.min(1,p-i+1))));
 const kd=v<7?'a':v<12?'b':v<18?'c':'d',kh=v<7?44+v*5:v<12?74+(v-6)*5:v<18?100+(v-11)*5:139,k0={a:74,b:100,c:129,d:139}[kd];$$('#kid [data-k]').forEach(g=>g.style.display=g.dataset.k===kd?'':'none');$('#kid').style.transform=`scale(${kh/k0*1.08})`;
 $$('.tr').forEach((e,i)=>{const k=T[i][1].findIndex(x=>v>=x[0]&&v<x[1]);e.querySelector('span').textContent=T[i][1][k][2]||'پیش از شروع';$$('i',e).forEach((b,j)=>b.classList.toggle('on',j===k))});
 const s=SAY.findIndex(x=>v<x[0]);if(s!==sk){sk=s;const e=$('#say');e.style.setProperty('--k',K(SAY[s][3]));e.innerHTML=`<small>${SAY[s][1]}</small><div class="pop">${SAY[s][2]}</div>`}};
/* play: a whole life in about ten seconds */
let pt=0;const PI=['<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4v16l13-8z"/></svg>پخش','<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>توقف'];
const stop=()=>{clearInterval(pt);pt=0;$('#play').innerHTML=PI[0];$('.sky').classList.remove('walk')};
$('#play').onclick=()=>{if(pt)return stop();const a=$('#age');if(+a.value>=22){a.value=1;age()}$('#play').innerHTML=PI[1];$('.sky').classList.add('walk');pt=setInterval(()=>{a.value=+a.value+1;age();if(+a.value>=22)stop()},+a.value<3?520:480)};
$('#age').oninput=()=>{if(pt)stop();age()};stop();age();

/* ---- one card at a time, choose its group ---- */
function sorter(id,t,lead,cats,items){
 const el=$(id);let q=shuf(items),i=0,ok=0,R=q.map(()=>-1);
 el.innerHTML=`<h3>${t}</h3><p>${lead}</p><div class="big" aria-live="polite"></div><div class="row c"></div><div class="n" hidden aria-live="polite"></div><div class="row"><button type="button" class="b p nx" hidden></button><span class="ds" role="img"></span></div>`;
 const big=el.querySelector('.big'),row=el.querySelector('.c'),n=el.querySelector('.n'),nx=el.querySelector('.nx'),c=el.querySelector('.ds');big.tabIndex=-1;
 const D=()=>{c.innerHTML=dots(R,i);c.setAttribute('aria-label',`${fa(Math.min(i+1,q.length))} از ${fa(q.length)}`)};
 const show=()=>{n.hidden=true;nx.hidden=true;
  if(i===q.length){big.textContent=`${fa(ok)} از ${fa(q.length)} درست.`;re(big,'pop');row.innerHTML='';D();nx.hidden=false;nx.textContent='از اول';if(ok===q.length)boom(el);return}
  big.textContent=q[i][0];re(big,'pop');D();row.innerHTML=cats.map((x,k)=>`<button type="button" class="b" data-k="${k}">${x}</button>`).join('')};
 row.onclick=e=>{const b=e.target.closest('[data-k]');if(!b||!n.hidden)return;const g=+b.dataset.k===q[i][1];ok+=g;R[i]=+g;D();$$('.b',row).forEach((x,k)=>{x.disabled=true;if(k===q[i][1])x.classList.add('ok')});if(!g){b.classList.add('no');re(b,'shk')}
  n.hidden=false;note(n,`<b>${g?'درست است.':'پاسخ: '+cats[q[i][1]]+'.'}</b> ${q[i][2]}`,g?'g':'r');nx.hidden=false;nx.textContent=i<q.length-1?'بعدی':'نتیجه';nx.focus({preventScroll:true})};
 nx.onclick=()=>{if(i===q.length){q=shuf(items);i=ok=0;R=q.map(()=>-1)}else i++;show();big.focus({preventScroll:true})};show();
}
sorter('#w-gold','این فهم مال کدام مرحله است؟','هر جمله را به یکی از سه مرحلهٔ گلدمن بسپارید.',['شهودی','دین عینی','دین شخصی'],[
['«اگر دریا شکافته شد، ماهی‌ها کجا رفتند؟»',1,'دنبال توضیحی عینی و سازگار با قوانین طبیعت است.'],
['خدا را انسانی قدرتمند می‌پندارد و داستان را کاملاً ظاهری می‌فهمد.',0,'تفکر شهودی، غیرمنطقی و خودمحور است.'],
['باورهای خودش و دیگران را نقد و تحلیل می‌کند.',2,'تفکر فرضی و استدلالی این کار را ممکن کرده است.'],
['منطقی فکر می‌کند، ولی فقط دربارهٔ چیزهایی که دیده می‌شوند.',1,'این مرز مرحلهٔ عملیات عینی است.'],
['معنای نمادین دعا و معجزه را درمی‌یابد.',2,'تفکر نمادین و انتزاعی از حدود ۱۳ تا ۱۴ سالگی آغاز می‌شود.'],
['هنوز دینی نپذیرفته و فقط می‌شنود و می‌بیند.',0,'گلدمن این دوره را پیش‌دینی می‌نامد.'],
['اطلاعات روایت‌ها را به هم وصل می‌کند، ولی درکش تحت‌اللفظی است.',1,'به همین دلیل این دوره شبه‌دینی نام دارد.']]);
sorter('#w-view','مفهوم انتزاعی را به کودک بیاموزیم؟','هر صاحب‌نظر در این بحث کجا می‌ایستد؟',['مخالف','تا حدی موافق','موافق'],[
['پیاژه',0,'رشد را مقدمهٔ یادگیری می‌دانست.'],['روسو',1,'در جدول کلاس، موضع میانه دارد.'],['کمنیوس',2,'نخستین کسی که آموزش مفاهیم فلسفی به کودکان را مطرح کرد.'],['برونر',2,'هر مطلبی را در هر سنی می‌توان با زبان کودکانه آموخت: اصل آمادگی.'],['ویگوتسکی',2,'یادگیری را مقدمهٔ رشد می‌دانست.'],['جان دیویی',2,'در جدول کلاس، موافق آموزش این مفاهیم است.'],['لیپمن',2,'فلسفه برای کودکان را با داستان آغاز کرد.']]);

/* ---- two minds ---- */
{const W=['خدا','عدالت','روح','ایمان','بخشش','معجزه','دعا'],Y=[7,10,14,18],
A=['واژه‌ها به‌زور وارد می‌شوند. کودک تکرار می‌کند، نمی‌فهمد.','انباشته‌تر شد. حفظ طوطی‌وار یا بدفهمی.','تفکر انتزاعی رسید و همه‌چیز زیر سؤال رفت.','دلزدگی و گاهی طرد کامل دین.'],
B=['قصه و تجربهٔ ملموس. یک مفهوم کوچک، ولی فهمیده.','دلیل ملموس و داستان. اجازهٔ اشتباه هم دارد.','پرسش می‌کند و پاسخ صادقانه می‌گیرد.','دین شخصی: نظامی منسجم که خودش سنجیده است.'];
let s=0;const P=[[8,72],[46,74],[20,54],[56,55],[6,36],[40,37],[26,18]],R=[[34,42],[12,26],[56,26],[12,58],[56,60],[34,14],[34,72]];
const mk=e=>e.innerHTML=W.map(w=>`<i>${w}</i>`).join('');mk($('#j1'));mk($('#j2'));
const go=()=>{const a=$$('#j1 i'),b=$$('#j2 i'),na=[5,7,7,7][s],nb=[1,3,5,7][s];$('#j1').classList.toggle('fall',s>1);
 a.forEach((x,i)=>{x.style.left=P[i][0]+'%';x.style.top=P[i][1]+'%';x.style.opacity=i<na?(s===3?.12:1):0;x.style.transform=i>=na?'translateY(-160px)':s===2?`translate(${(i%2?1:-1)*(12+i*4)}px,${18+i*5}px) rotate(${(i%2?1:-1)*(18+i*11)}deg)`:s===3?`translateY(70px) rotate(${i*40-90}deg)`:`rotate(${(i%3-1)*5}deg)`});
 b.forEach((x,i)=>{x.style.left=R[i][0]+'%';x.style.top=R[i][1]+'%';x.style.opacity=i<nb?1:0;x.style.transform=`scale(${i<nb?1+.05*s:.2})`;x.style.borderRadius='99px'});
 $('#a1').innerHTML=hd(20,{mood:['flat','wow','angry','sad'][s]});$('#a2').innerHTML=hd(20,{hair:'#7a4a22',mood:['happy','happy','wow','happy'][s]});$('#t1').textContent=A[s];$('#t2').textContent=B[s];$('#yn').textContent=fa(Y[s])+' سالگی';$('#yr').textContent=s<3?`برو به ${fa(Y[s+1])} سالگی`:'از اول'};
$('#yr').onclick=()=>{s=(s+1)%4;go()};go()}

/* ---- drawings ---- */
{const D=[['«خدا بالای ابرها در قصر زندگی می‌کند»','داستانی یا افسانه‌ای','۳ تا ۶ سالگی، هم‌زمان با پیش‌عملیاتی. واقعیت، نماد و خیال هنوز از هم جدا نیستند.','<g fill="none" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" filter="url(#cr)"><path d="M62 92V50h14V38h14v12h20V30h14v20h14v42z" fill="#ffadc6" stroke="#d6336c"/><path d="M40 108q0-22 24-18 14-14 34-2 22-14 40 2 24-2 22 18z" fill="#fff" stroke="#4dabf7"/><circle cx="26" cy="30" r="13" fill="#ffd23f" stroke="#f59f00"/><path d="M8 142q90-14 184 0" stroke="#40c057" stroke-width="11"/><path d="M168 40l4 9 10 1-8 6 3 10-9-6-9 6 3-10-8-6 10-1z" fill="#b197fc" stroke="#7048e8" stroke-width="3"/></g>'],
['«در آسمان است، خیلی بزرگ و خیلی قوی»','واقع‌گرایانه یا عینی','۶ تا ۱۱ سالگی، هم‌زمان با عملیات عینی. خدا مکان، اندازه و قدرتِ مشخص می‌گیرد و نمادها مهم می‌شوند.','<rect x="0" y="0" width="200" height="118" fill="#cbe8f7"/><rect y="118" width="200" height="32" fill="#8fbf8a"/><path d="M20 118l34-46 30 46zM64 118l28-34 26 34z" fill="#7fa3b8"/><g fill="#fff"><rect x="104" y="38" width="76" height="18" rx="9"/><rect x="118" y="26" width="46" height="22" rx="11"/></g><path d="M132 38V18q10-11 20 0v20z" fill="#f1e3c0" stroke="#8f5200" stroke-width="3"/><path d="M134 56l-14 62M152 56l-14 62M131 70h17M128 86h17M124 102h17" stroke="#8f5200" stroke-width="3"/><path d="M190 14v104M185 14h10M185 118h10M187 48h6M187 83h6" stroke="#2b3a55" stroke-width="2"/>'],
['«همیشه هست و می‌شود با او حرف زد»','فردی و انتزاعی','نوجوانی، هم‌زمان با تفکر صوری. خدا دیگر شکل و مکان ندارد و رابطه شخصی می‌شود.','<rect width="200" height="150" fill="#2b2360"/><circle cx="100" cy="92" r="86" fill="url(#gl)"/><g fill="none" stroke="#fff3d0"><circle cx="100" cy="92" r="30"/><circle cx="100" cy="92" r="52" opacity=".6"/><circle cx="100" cy="92" r="76" opacity=".35"/></g><path d="M0 134q100-12 200 0v16H0z" fill="#17123a"/><g fill="#17123a"><circle cx="100" cy="92" r="7"/><path d="M88 134v-20q0-13 12-13t12 13v20z"/></g>']];
$('#draw').innerHTML=D.map((d,i)=>`<button type="button" class="dr" aria-pressed="false" style="--k:${K(i)}"><span><span class="f"><svg viewBox="0 0 200 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${d[3]}</svg><em>${d[0]}</em></span><span class="k"><b>${d[1]}</b>${d[2]}</span></span></button>`).join('');
$('#draw').onclick=e=>{const b=e.target.closest('.dr');if(b)b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true')}}
sorter('#w-harms','این ویژگی از کدام مرحلهٔ هارمز است؟','نام اصطلاح‌ها را هم یاد بگیرید؛ در پاسخ آمده‌اند.',['داستانی','واقع‌گرایانه','فردی'],[
['آسمان را زنده می‌پندارد و به آن اراده نسبت می‌دهد.',0,'جاندارپنداری.'],
['باور دارد نیرویی ماورایی بی‌درنگ جهان را تغییر می‌دهد.',0,'تفکر جادویی.'],
['داستان‌ها را حقیقت تاریخی می‌داند و جهان را به خوب مطلق و بد مطلق تقسیم می‌کند.',1,'ویژگی دورهٔ اسطوره‌ای و اخلاق پاداش و تنبیه.'],
['رابطه با خدا را از روی تجربه‌اش با والدین تفسیر می‌کند.',1,'تفکر دینی از تجربه‌های عینی اثر می‌گیرد.'],
['دیگر هر اتفاق بد را مجازات نمی‌داند.',2,'می‌فهمد زندگی پیچیده‌تر از پاداش و مجازات است.'],
['باورهای کلیشه‌ای را به پرسش می‌گیرد.',2,'این همان تحول دینی است.'],
['مفهوم انتزاعی را به شیء یا فردی ملموس تبدیل می‌کند.',0,'عینیت‌بخشی.']]);
{const G=['<b>گروه اول، دین رسمی.</b> مثل بزرگسالان حرف می‌زنند، ولی اصیل‌تر و احساسی‌تر. نقش بازی نمی‌کنند.','<b>گروه دوم، رسمی و خلاق.</b> همان دین رسمی با الگویی متفاوت بر پایهٔ احساس‌ها و نیازهای خودشان.','<b>گروه سوم، فراتر از والدین.</b> الگوی دینی‌شان از مرز خانواده و محیط می‌گذرد؛ فردگراترین گروه.'],f=()=>{note($('#grpn'),G[+$('#grp').value]);$$('#grs>g').forEach((g,i)=>g.classList.toggle('on',i===+$('#grp').value))};$('#grp').oninput=f;f()}

/* ---- match ---- */
{const M=[['شناخت چیزی که باقی می‌ماند','خدا'],['بازنمایی و نمادپردازی','کتاب‌های آسمانی'],['ارتباط با آنچه بازنمایی شده','دعا و پرستش'],['نظریه دربارهٔ جهان','نظام‌های اعتقادی']];let p=null,d=0;
const mk=()=>{p=null;d=0;$('#mta').hidden=true;$('#mt').innerHTML=[0,1].map(c=>`<div>${shuf(M.map((_,i)=>i)).map(i=>`<button type="button" class="b" data-c="${c}" data-i="${i}">${M[i][c]}</button>`).join('')}</div>`).join('')};mk();$('#mta').onclick=()=>{mk();note($('#mtn'),'از هر ستونی می‌توانید شروع کنید.')};
$('#mt').onclick=e=>{const b=e.target.closest('.b');if(!b||b.disabled)return;
 if(!p||p.dataset.c===b.dataset.c){p&&p.setAttribute('aria-pressed',false);p=p===b?null:b;p&&b.setAttribute('aria-pressed',true);return}
 p.setAttribute('aria-pressed',false);if(p.dataset.i===b.dataset.i){[p,b].forEach(x=>{x.classList.add('ok');x.disabled=true;re(x,'pop')});d++;note($('#mtn'),d===4?'<b>هر چهار جفت کامل شد.</b> بقا، بازنمایی، ارتباط، نظریه.':`<b>درست.</b> ${M[b.dataset.i][0]}: ${M[b.dataset.i][1]}.`,'g');if(d===4){$('#mta').hidden=false;boom($('#mt'))}}else{re(b,'shk');note($('#mtn'),'این دو به هم نمی‌خورند. دوباره امتحان کنید.','r')}p=null}}
sorter('#w-inst','نهادی یا شخصی؟','الکایند دو جنبهٔ دین را جدا می‌کند و بر یکی تمرکز دارد.',['دین نهادی','دین شخصی'],[
['کنش‌هایی که در نهادها تثبیت شده‌اند',0,'تمرکز نظریهٔ الکایند همین‌جاست.'],['احساس من هنگام دعا',1,'فردی است و اندازه‌گیری‌اش دشوار.'],['قابل بحث، بررسی و مطالعه',0,'چون تثبیت شده و بیرونی است.'],['برداشت خصوصی یک نفر از خدا',1,'جزو باورها و افکار فردی است.']]);
/* ---- funnel ---- */
{const O=['جامعهٔ خاص','متغیرها','پژوهش‌های پیشین و خلأ','اهمیت و ضرورت','سؤال پژوهشی'];let k=0;
const init=()=>{k=0;$('#ora').hidden=true;$('#or').innerHTML=shuf(O.map((_,i)=>i)).map(i=>`<button type="button" class="b" data-i="${i}">${O[i]}</button>`).join('')};init();$('#ora').onclick=()=>{init();note($('#orn'),'اول کدام می‌آید؟')};
$('#or').onclick=e=>{const b=e.target.closest('.b');if(!b||b.disabled)return;if(+b.dataset.i===k){b.classList.add('ok');b.disabled=true;b.style.setProperty('--wd',100-k*13+'%');const s=$$('#or .ok').sort((x,y)=>x.dataset.i-y.dataset.i);$('#or').prepend(...s);k++;
 note($('#orn'),k===5?'<b>قیف کامل شد.</b> همهٔ مطالب باید مستند باشند و به سؤال پژوهشی برسند.':'درست. بعدی؟','g');if(k===5){$('#ora').hidden=false;boom($('#or'))}}else{re(b,'shk');note($('#orn'),'هنوز زود است. چیز کلی‌تری مانده.','r')}}}
sorter('#w-meth','داور چه می‌گوید؟','هر موقعیت پایان‌نامه درست است یا ایراد دارد؟',['درست','ایراد دارد'],[
['در پژوهش کیفی نوشته‌ایم: «تأثیر درمان بر رضایت زوجین».',1,'در طرح کیفی از «تجربهٔ زیسته» یا «ادراک» حرف بزنید، نه تأثیر.'],
['نمونه‌گیری کیفی را تا اشباع نظری ادامه داده‌ایم.',0,'معیار پایان نمونه‌گیری کیفی همین است.'],
['دادهٔ کافی داریم و می‌خواهیم رابطه را بیازماییم، پس فرضیه نوشته‌ایم.',0,'سؤال برای وقتی است که اطلاعات نداریم.'],
['۱۴ زوج را ۲۸ فرد مستقل حساب کرده‌ایم.',1,'همخوانی و ناهمخوانی روایت‌های درون‌زوجی از دست می‌رود.'],
['بدون CVR و CVI نوشته‌ایم: «اعتبار محتوایی تأیید شد».',1,'فقط می‌توان گفت نظر خبرگان دریافت شد.'],
['در هر گروه مداخله ۲۰ نفر همتا داریم.',0,'بازهٔ گفته‌شده ۱۵ تا ۲۵ نفر است.']]);

/* ---- stage explorer ---- */
{const S=[['شهودی','۳ تا ۷'],['عینی','۷ تا ۱۱'],['اجتماعی','۱۱ تا ۱۸'],['بازتابی','۱۸ به بالا']],C={'نماز':['بازی‌ای جدی با بزرگ‌ترها','وظیفه‌ای برای گرفتن پاداش','«چرا باید بخوانم؟»','خودِ رابطه با خدا'],'خدا':['پادشاهی مهربان در آسمان','قدرتمند و قضاوت‌گر','موضوع پرسش‌های فلسفی','موجودی متعالی در رابطه‌ای شخصی'],'روش آموزش':['قصه، شعر، نقاشی و تقلید بدون اجبار؛ تأکید بر محبت','دلیل ملموس، داستان اخلاقی، تقویت فوری و مشارکت','پرسش‌گری و پاسخ صادقانه، بدون طرد','گفت‌وگوی آزاد و بدون داوری']};let c='نماز',s=0;
const f=()=>{$('#cpt').innerHTML=Object.keys(C).map(k=>`<button type="button" class="b" aria-pressed="${k===c}">${k}</button>`).join('');$('#sv').innerHTML=S.map((x,i)=>`<button type="button" style="--k:${K(i)}" aria-pressed="${i===s}">${x[0]}<small>${x[1]}</small></button>`).join('');$('#svt').textContent=C[c][s];re($('#svt'),'pop')};f();
$('#cpt').onclick=e=>{const b=e.target.closest('button');if(b){const i=[...b.parentNode.children].indexOf(b);c=b.textContent;f();$('#cpt').children[i].focus()}};$('#sv').onclick=e=>{const b=e.target.closest('button');if(b){s=[...b.parentNode.children].indexOf(b);f();$('#sv').children[s].focus()}}}
/* ---- multiple choice, shared by replies and quiz ---- */
function mcq(el,qs,o={}){let i=0,ok=0,L=o.mix?shuf(qs):qs,W=[];
 const show=()=>{if(i===L.length){o.end?o.end(ok,L,el,W):el.innerHTML=`${o.head||''}<div class="big pop">${fa(ok)} از ${fa(L.length)} درست.</div>`;const b=document.createElement('button');b.type='button';b.className='b p';b.textContent='دوباره';b.style.marginTop='14px';b.onclick=()=>{i=ok=0;W=[];if(o.mix)L=shuf(qs);show()};el.append(b);return}
  const q=L[i],a=shuf(q[1].map((t,k)=>[t,k]));
  el.innerHTML=`${o.head||''}<div class="pg"><i style="width:${i/L.length*100}%"></i></div><div class="ask${o.pic?' on':''}">${o.pic?`<svg class="av" viewBox="-30 -31 60 60" aria-hidden="true">${o.pic(i,'wow')}</svg>`:''}<div class="big pop" tabindex="-1">${q[0]}</div></div><div class="qo">${a.map(x=>`<button type="button" class="b" data-k="${x[1]}">${x[0]}</button>`).join('')}</div><div class="n" hidden aria-live="polite"></div><div class="row"><button type="button" class="b p nx" hidden>${i<L.length-1?'بعدی':'نتیجه'}</button><span class="cnt">${fa(i+1)} از ${fa(L.length)}</span></div>`;
  const n=el.querySelector('.n'),nx=el.querySelector('.nx');nx.onclick=()=>{i++;show();el.querySelector('.big,.sc')?.focus({preventScroll:true})};
  el.querySelector('.qo').onclick=e=>{const b=e.target.closest('.b');if(!b||b.disabled)return;const g=b.dataset.k==='0';ok+=g;$$('.qo .b',el).forEach(x=>{x.disabled=true;if(x.dataset.k==='0')x.classList.add('ok')});if(!g){W.push(q);b.classList.add('no');re(b,'shk')}if(o.pic)el.querySelector('.av').innerHTML=o.pic(i,g?'happy':'sad');n.hidden=false;note(n,`<b>${g?'درست است.':'نه.'}</b> ${q[2]}`,g?'g':'r');nx.hidden=false;nx.focus({preventScroll:true})}};show()}
mcq($('#w-rep'),[
['کودک ۵ ساله می‌پرسد: «خدا منو می‌بینه؟»',['«بله، همیشه مراقبته و دوستت داره.»','«بله، پس اگر کار بد کنی ناراحت می‌شه.»','«خدا موجودی مجرد و نامتناهی است.»'],'در این سن محبت مقدم است، نه ترس. پاسخ انتزاعی هم فهمیده نمی‌شود.'],
['دانش‌آموز ۹ ساله می‌پرسد: «نماز یعنی چی؟»',['«یعنی با خدا حرف می‌زنیم و از او کمک می‌خواهیم.»','«بزرگ شدی می‌فهمی.»','«نمادی از فقر وجودی انسان است.»'],'توضیح ساده با دلیل ملموس، مناسب مرحلهٔ عینی است.'],
['نوجوان ۱۵ ساله می‌پرسد: «چرا خدا اجازه می‌دهد ظلم شود؟»',['«پرسش مهمی است. بیا با هم به آن فکر کنیم.»','«این حرف‌ها را نزن.»','«جوابش همین یک جمله است، حفظش کن.»'],'او را طرد نکنید. پرسش‌گری و پاسخ صادقانه، نه پاسخ قالبی.'],
 ['نوجوان ۱۴ ساله می‌پرسد: «خدا به نماز من نیاز دارد؟»',['«سؤال خوبی است. خودت فکر می‌کنی نماز به چه کسی کمک می‌کند؟»','«شک کردن گناه است.»','«ستارهٔ طلایی می‌گیری اگر بخوانی.»'],'این سن، سن پرسش و شک است. ژتون و ستاره مناسب مرحلهٔ عینی است.'],
 ['کودک ۴ ساله کنار بزرگ‌ترها خم و راست می‌شود و می‌خندد.',['بگذاریم بدون اجبار همراهی کند','از او بخواهیم درست و کامل بخواند','بگوییم نماز جای بازی نیست'],'نماز برای او بازی‌ای جدی با بزرگ‌ترهاست و تقلید راه یادگیری اوست.']],{head:'<h3>چه جوابی بدهیم؟</h3><p style="margin-bottom:12px">پاسخ متناسب با مرحلهٔ رشد را انتخاب کنید.</p>',pic:(i,mood)=>hd([21,20,19,19,21][i],[{},{scarf:'#0b7285'},{hair:'#7a4a22',glass:1},{scarf:'#5b3fc4'},{hair:'#a5642e'}].map(x=>({...x,mood}))[i])});
$('#dos').onclick=e=>{const b=e.target.closest('.b');if(!b)return;$$('#dos .b').forEach(x=>x.setAttribute('aria-pressed',x===b));const[x,y]=b.dataset.d.split(',');$('#d1').style.setProperty('--h',x+'%');$('#d2').style.setProperty('--h',y+'%');note($('#dosn'),x===y?'<b>مساوی، ولی ناعادلانه.</b> یکی بیش از نیاز گرفت و دیگری درمان نشد.':'<b>نامساوی، ولی عادلانه.</b> یک قاشق چای‌خوری برای یکی، یک قاشق غذاخوری برای دیگری. عدالت خدا هم به معنای سهم مساوی نیست.',x===y?'r':'g')};
sorter('#w-res','بنیادی، کاربردی یا تولیدی؟','هیچ‌کدام برتر نیست؛ فقط هدفشان فرق دارد.',['بنیادی','کاربردی','تولیدی'],[
['آزمایش‌های پاولوف با سگ‌ها',0,'برای افزایش دانش آغاز شد و بعدها کاربرد پیدا کرد.'],['مدل‌یابی اضطراب امتحان در دانش‌آموزان',1,'برای حل مسئله‌ای در حوزهٔ سلامت و آموزش است.'],['ساخت نرم‌افزار سنجش شخصیت',2,'برونداد آن خودِ محصول است.'],['پاسخ به پرسشی که فقط کنجکاوی پژوهشگر است',0,'علاقهٔ شخصی پژوهشگر نشانهٔ پژوهش بنیادی است.']]);

/* ---- cube ---- */
{const F=[['دین','0deg,0',0,0],['باور','',90,0],['معنا','',180,0],['رابطه','',270,0],['تعهد','',0,90],['پنداره','',0,-90]],col=['#8f5200','#c2410c','#0b7285','#5b3fc4','#33415c','#9c2f6d'];let ry=-32,rx=-24,seen=new Set();
$('#cb').innerHTML=F.map((f,i)=>`<span style="background:${col[i]};transform:rotateY(${f[2]}deg) rotateX(${f[3]}deg) translateZ(75px)">${f[0]}</span>`).join('');
$('#see').innerHTML=F.map(f=>`<span>${f[0]}</span>`).join('');let last='';
const r=d=>d*Math.PI/180,f=()=>{$('#cb').style.transform=`rotateX(${rx}deg) rotateY(${ry}deg)`;let v=0;
 F.forEach((q,i)=>{const z=q[3]?-Math.sin(r(q[3]))*Math.sin(r(rx)):Math.cos(r(q[2]+ry))*Math.cos(r(rx)),on=z>.2;if(on){seen.add(i);v++}$('#see').children[i].className=on?'v':seen.has(i)?'o':''});
 const m=seen.size<6?`الان ${fa(v)} وجه می‌بینید و ${fa(6-v)} وجه پنهان است.`:'<b>همه را دیدید، ولی هیچ‌وقت با هم.</b> فولر می‌گوید نگاه ما به ایمان هم همین‌طور است: بیشتر راز است تا مسئله.';if(m!==last){last=m;$('#cun').innerHTML=m}};f();
let d=null;const c=$('#cu');c.onpointerdown=e=>{d=[e.clientX,e.clientY,ry,rx];c.setPointerCapture(e.pointerId);c.classList.add('dg')};c.onpointermove=e=>{if(!d)return;ry=d[2]+(e.clientX-d[0])*.6;rx=Math.max(-70,Math.min(70,d[3]-(e.clientY-d[1])*.6));f()};c.onpointerup=c.onpointercancel=()=>{d=null;c.classList.remove('dg')};
$$('[data-r]').forEach(b=>b.onclick=()=>{const[x,y]=b.dataset.r.split(',').map(Number);ry+=x;if(y)rx=rx<0?35:-35;f()})}

/* ---- triangle ---- */
{const C={'خانواده':['احترام به بزرگ‌ترها','تعلق و باورهای نخستین'],'دانشگاه':['درس خواندن و به‌موقع آمدن','دانش، هویت دانشجویی و جایگاه'],'محل کار':['مسئولیت‌پذیری و تعهد','نقش و اعتبار حرفه‌ای'],'دین':['وفاداری و عمل به آموزه‌ها','معنا و دستورالعمل زندگی']};let c='خانواده',e=null,b=false;
const ln=(k,l,x1,y1,x2,y2)=>{const dx=x2-x1,dy=y2-y1,m=Math.hypot(dx,dy),u=-dy/m*9,v=dx/m*9;return`<g class="e" data-e="${k}" tabindex="0" role="button" aria-label="${l}"><path class="hit" d="M${x1} ${y1}L${x2} ${y2}"/><path class="a" d="M${x1+u} ${y1+v}L${x2+u} ${y2+v}"/><path class="z" d="M${x2-u} ${y2-v}L${x1-u} ${y1-v}"/></g>`};
$('#tri').innerHTML=ln(0,'خود و کانون ارزش',260,75,430,305)+ln(1,'خود و دیگران',260,75,90,305)+ln(2,'دیگران و کانون ارزش',90,305,430,305)+`<circle cx="260" cy="66" r="56" fill="${K(2)}"/><text x="260" y="74">خود</text><circle cx="90" cy="308" r="60" fill="${K(0)}"/><text x="90" y="316">دیگران</text><circle cx="430" cy="308" r="60" fill="${K(1)}"/><text x="430" y="316" id="cl"></text>`;
const f=()=>{$('#cen').innerHTML=Object.keys(C).map(k=>`<button type="button" class="b" aria-pressed="${k===c}">${k}</button>`).join('');$('#cl').textContent=c;$$('#tri .e').forEach((g,i)=>g.classList.toggle('on',i===e));$('#tri').classList.toggle('brk',b);$('#brk').setAttribute('aria-pressed',b);
 if(b)return note($('#trn'),'<b>وقتی کسی که به او وفاداریم خطا کند،</b> ممکن است همهٔ باورهایی که در این رابطه ساخته شده زیر سؤال برود.','r');
 if(e===null)return;note($('#trn'),[`<b>خود و ${c}.</b> من می‌دهم: ${C[c][0]}. می‌گیرم: ${C[c][1]}.`,'<b>خود و دیگران.</b> تعهد دوستانم بر تعهد من اثر می‌گذارد و تعهد من بر تعهد آن‌ها.',`<b>دیگران و ${c}.</b> آن‌ها هم با همین کانون در بده‌بستان‌اند و رابطه‌شان بر من اثر دارد.`][e])};f();
$('#cen').onclick=x=>{const q=x.target.closest('button');if(q){const i=[...q.parentNode.children].indexOf(q);c=q.textContent;if(e===null)e=0;b=false;f();$('#cen').children[i].focus()}};
const pick=x=>{const g=x.target.closest('.e');if(g&&(x.type==='click'||x.key==='Enter'||x.key===' ')){x.preventDefault();e=+g.dataset.e;b=false;f()}};$('#tri').onclick=pick;$('#tri').onkeydown=pick;
$('#brk').onclick=()=>{b=!b;if(!b&&e===null)e=0;f()}}

/* ---- internalisation ---- */
{let k=0;const N=['<b>گام اول، شناخت کانون ارزشی.</b> ارزشی را می‌یابید که شایستهٔ معنا دادن به زندگی است؛ مثلاً مسئولیت‌پذیری.','<b>گام دوم، ابراز تعهد و وفاداری.</b> ارزش را در عمل نشان می‌دهید. هنوز تشویق دیگران کمک می‌کند.','<b>گام سوم، جهت‌بخشی به هویت.</b> بدون تماشاگر و تشویق هم انجامش می‌دهید. نامش درونی‌سازی است.'];
const f=()=>{const s=k===0?0:k<6?1:2;$('#m1').style.setProperty('--v',k/6*100+'%');$('#m2').style.setProperty('--v',100-k/6*100+'%');$('#core').style.setProperty('--g',k/6*1.05);$('#core').classList.toggle('full',k>3);$('#rep').textContent=k===0?'متعهد می‌شوم':k<6?'دوباره انجام می‌دهم':'از اول';if(f.s!==s){f.s=s;note($('#inn'),N[s],s===2?'g':'')}};f();$('#rep').onclick=()=>{k=(k+1)%7;f()}}

/* ---- ladder ---- */
{const L=[['اعتماد اولیه','نوزادی. اعتماد در رابطه با مادر و مراقب ساخته می‌شود، پیش از هر باور.',3],['شهودی-فرافکنانه','پیش‌دبستانی. خیال از استدلال جلوتر می‌رود و بزرگسالان نقش پررنگی دارند.',0],['اسطوره‌ای-تحت‌اللفظی','دبستان. داستان‌ها و قاعده‌ها لفظی فهمیده می‌شوند و هر کار خوب باید پاداش داشته باشد.',1],['ترکیبی','نوجوانی. باورها را در گفت‌وگو با دیگران می‌سنجد و چالش درونی آغاز می‌شود.',2],['فردیت‌یافته','پس از نوجوانی. به‌تنهایی باورهای خودش را به چالش می‌کشد.',3],['پیوندی','به یک باور وفادار است و برداشت‌های دیگر را هم می‌پذیرد.',1],['جهان‌شمول','بسیار نادر. عبور از خودمحوری و خدمت به عدالت، محبت و کرامت همهٔ انسان‌ها.',2]],
Q=[['«هر کار خوبی بکنم باید فوراً جایزه بگیرم.»',2],['«در خلوت خودم می‌پرسم: این باور واقعاً درست است؟»',4],['کودک باور می‌کند سلیمان با قالیچه پرواز کرد.',1],['نوزاد آرام می‌شود، چون مراقبش پاسخ می‌دهد.',0],['«باورم را دارم، ولی می‌دانم برداشت‌های دیگری هم هست.»',5],['زندگی‌اش را وقف عدالت برای همه کرده، نه فقط گروه خودش.',6],['«با دوستانم درباره‌اش حرف می‌زنم تا ببینم چه فکر می‌کنم.»',3]],
SX=[[4,2],[52,8],[2,26],[50,32],[5,50],[52,56],[22,78]],P={l:'روی هر پله بزنید تا آن را بشناسید.',q:'جمله را بخوانید و پلهٔ درست را بزنید.',s:'اشترایب می‌گوید این‌ها سبک‌اند، نه پله؛ یک نفر می‌تواند چند سبک داشته باشد.'};
let lock=0,lt=0,m='l',q=0,sel=1,mix=[3,4],qs=shuf(Q);
$('#ld').innerHTML=L.map((x,i)=>`<button type="button" style="--k:${K(x[2])}">${x[0]}</button>`).join('');const B=[...$('#ld').children];
const ask=()=>note($('#ldn'),`<b>${fa(q+1)} از ${fa(qs.length)}:</b> ${qs[q][0]}`);
const f=()=>{$('#ldp').textContent=P[m];$$('#ldm .b').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===m));$('#ld').classList.toggle('sty',m==='s');
 B.forEach((b,i)=>{const l=m!=='s';b.style.setProperty('--x',l?'9%':SX[i][0]+'%');b.style.setProperty('--y',l?(6-i)*66+8+'px':SX[i][1]+'%');b.style.setProperty('--wd',l?'82%':'45%');b.textContent=m==='l'?`${fa(i)}. ${L[i][0]}`:L[i][0];b.classList.toggle('sel',m==='l'?i===sel:m==='s'&&mix.includes(i))})};
const say=()=>m==='l'?note($('#ldn'),`<b>${L[sel][0]}.</b> ${L[sel][1]}`):m==='q'?ask():note($('#ldn'),mix.length>1?`<b>${mix.map(i=>L[i][0]).join(' + ')}.</b> ${mix.length===2&&mix.includes(3)&&mix.includes(4)?'یک نفر در بحث نظری مستقل است و هنگام سوگ به جمع پناه می‌برد.':'یک نفر می‌تواند بسته به مسئله، رابطه و شرایط میان این سبک‌ها جابه‌جا شود.'}`:'چند سبک را با هم انتخاب کنید.');
f();say();
$('#ldm').onclick=e=>{const b=e.target.closest('.b');if(!b)return;clearTimeout(lt);lock=0;m=b.dataset.m;if(m==='q'){q=0;qs=shuf(Q)}f();say()};
$('#ld').onclick=e=>{const i=B.indexOf(e.target.closest('button'));if(i<0||lock)return;
 if(m==='l'){sel=i;f();say()}else if(m==='s'){mix=mix.includes(i)?mix.filter(x=>x!==i):[...mix,i];f();say()}
 else if(i===qs[q][1]){lock=1;clearTimeout(lt);B[i].classList.add('sel');note($('#ldn'),`<b>درست: ${L[i][0]}.</b> ${L[i][1]}`,'g');lt=setTimeout(()=>{lock=0;B[i].classList.remove('sel');if(++q<qs.length)ask();else{note($('#ldn'),'<b>هر هفت پله را شناختید.</b>','g');m='l';sel=6;f();boom($('#ld'))}},2600)}
 else{re(B[i],'shk');note($('#ldn'),`<b>${fa(q+1)} از ${fa(qs.length)}:</b> ${qs[q][0]}<br>این پلهٔ «${L[i][0]}» نیست: ${L[i][1]}`,'r')}}}

/* ---- faith shapes ---- */
{const C=[['خانواده',90,70,0],['دانشگاه',330,70,1],['دوستان',90,240,2],['دین',330,240,3]],X=[['نقش‌بازی','با هر کس به میل همان رفتار می‌کند. رنگ فرد مدام عوض می‌شود.'],['بت‌پرستانه','یک باور برجسته می‌شود و بقیه کنار می‌روند. وضع میانی است.'],['توحیدی','باورها با هم هماهنگ‌اند و به یک کل یکپارچه می‌رسند.']];let s=0,t,n=0;
$('#shp').innerHTML=C.map(c=>`<path d="M210 155L${c[1]} ${c[2]}" stroke-width="5" stroke-linecap="round"/>`).join('')+C.map(c=>`<circle cx="${c[1]}" cy="${c[2]}" r="46" style="fill:${K(c[3])}"/><text x="${c[1]}" y="${c[2]+7}">${c[0]}</text>`).join('')+'<circle id="me" cx="210" cy="155" r="38"/><text x="210" y="162">فرد</text>';
const pa=$$('#shp path'),ci=$$('#shp circle:not(#me)'),me=$('#me');
const col=()=>{C.forEach((c,i)=>{const on=s===0?i===n:s===1?i===1:true,k=s===2?K(2):K(c[3]);ci[i].style.fill=k;ci[i].style.opacity=s===1&&!on?.3:1;pa[i].style.stroke=on?k:'var(--ap-line)';pa[i].style.strokeWidth=on?9:4});me.style.fill=s===0?K(C[n][3]):s===1?K(1):K(2)};
const f=()=>{$('#shb').innerHTML=X.map((x,i)=>`<button type="button" class="b" aria-pressed="${i===s}">${x[0]}</button>`).join('');note($('#shn'),X[s][1]);col();clearInterval(t);if(s===0)t=setInterval(()=>{const b=$('#shp').getBoundingClientRect();if(document.hidden||b.bottom<0||b.top>innerHeight)return;n=(n+1)%4;col()},1100)};f();
$('#shb').onclick=e=>{const b=e.target.closest('.b');if(b){s=[...b.parentNode.children].indexOf(b);f();$('#shb').children[s].focus()}}}

/* ---- flash cards ---- */
{const FC=[['القا','آموزش مفهوم انتزاعی بدون توجه به سطح رشد کودک'],['پیش‌دینی','نام گلدمن برای دوره‌ای که کودک فقط می‌شنود و می‌بیند'],['شبه‌دینی','دورهٔ دین عینی گلدمن؛ منطقی ولی تحت‌اللفظی'],['بدفهمی','جذب صرف: ترجمهٔ مادی و ساده‌لوحانهٔ مفهوم'],['فراشناخت','دانستن اینکه چه می‌دانم، چه نمی‌دانم و چگونه به آن برسم'],['اصل آمادگی برونر','هر مطلبی را در هر سنی می‌توان با زبان کودکانه آموخت'],['نظام معنایی','باورها، ارزش‌ها و هدف‌هایی که مانند نقشهٔ راه زندگی‌اند'],['عاطفهٔ دینی','احساس درونی نسبت به امور دینی؛ پس از شناخت دینی می‌آید'],['تحول انگیزهٔ دینی','تغییر دلیل رفتن به سمت دین در طول رشد'],['جاندارپنداری','نسبت دادن زندگی و اراده به چیزهای بی‌جان'],['دین نهادی','باورها و کنش‌های تثبیت‌شده؛ تمرکز نظریهٔ الکایند'],['چهار نیاز الکایند','بقا، بازنمایی، ارتباط، نظریه دربارهٔ جهان'],['اشباع نظری','نقطهٔ پایان نمونه‌گیری در پژوهش کیفی'],['CVR و CVI','شاخص‌های اعتبار محتوایی'],['کانون‌های ارزش و حجیت','اجتماع‌هایی مثل خانواده، دانشگاه، دین، ملت و قوم'],['درونی‌سازی','ارزش بخشی از شخصیت می‌شود و تشویق بیرونی نمی‌خواهد'],['تعین‌گرایی متقابل','بندورا: فرد، رفتار و محیط بر هم اثر می‌گذارند'],['پنداره','تصویر جامع ذهنی از ادغام تصاویر شناختی، احساسی و خیالی گذشته'],['ایمان پیوندی','وفاداری به یک باور همراه با پذیرش چند برداشت'],['ایمان جهان‌شمول','پلهٔ ششم و نادر؛ عبور از خودمحوری'],['سبک‌های دینی','پیشنهاد اشترایب به‌جای نردبان مرحله‌ها'],['باور توحیدی','هماهنگی و یکپارچگی باورها میان کانون‌های مختلف'],['تلورانس سن‌ها','یکی‌دو سال جابه‌جایی طبیعی؛ سن‌های رشد مرز قطعی نیستند'],['تفکر جادویی','باور به نیرویی که بی‌درنگ بر جهان فیزیکی اثر می‌گذارد'],['عینیت‌بخشی','تبدیل مفهوم انتزاعی به شیء یا فرد ملموس'],['پیش‌سازمان‌دهنده','آزوبل: پلی میان دانستهٔ پیشین و مطلب تازه'],['شمول اشتقاقی','مثالی که عیناً از دل آموخته‌ها بیرون آمده است'],['شمول هم‌بستگی','پیوند مطلب تازه با آموخته‌های مرتبط پیشین'],['سوگیری گزینشی','نمونهٔ نامناسب که به تعمیم نادرست می‌انجامد'],['نقش‌بازی','با هر کس به میل همان رفتار کردن'],['باور بت‌پرستانه','برجسته کردن یک باور و کنار گذاشتن بقیه؛ حالت میانی'],['سه‌ضلعی ایمان','خود، دیگران، کانون‌های ارزش']];let q=shuf(FC),k=0;
const f=()=>{const c=$('#fc');c.setAttribute('aria-pressed',false);c.style.transform='';const e=!q.length;$('.dk').classList.toggle('nil',q.length<2);if(e&&k)boom(c);$('#fno').hidden=e;$('#fok').textContent=e?'از اول':'بلدم';c.innerHTML=e?'<span><span class="f">همهٔ کارت‌ها را بلد بودید</span><span class="k">برای مرور دوباره «از اول» را بزنید.</span></span>':`<span><span class="f">${q[0][0]}</span><span class="k">${q[0][1]}</span></span>`;re(c,'pop');$('#fcn').textContent=`${fa(k)} از ${fa(FC.length)} کارت`};f();
const go=d=>{if(!q.length){q=shuf(FC);k=0;return f()}const done=()=>{if(d<0){q.shift();k++}else q.push(q.shift());f()},c=$('#fc');if(calm||!c.animate||go.b)return go.b||done();go.b=1;c.animate([{transform:c.style.transform||'none',opacity:1},{transform:`translateX(${d*115}%) rotate(${d*14}deg)`,opacity:0}],{duration:260,easing:'ease-in'}).onfinish=()=>{go.b=0;done()}};
let dg=null,mv=0;const fe=$('#fc');fe.onpointerdown=e=>{dg=e.clientX;mv=0};fe.onpointermove=e=>{if(dg===null||!q.length)return;mv=e.clientX-dg;if(Math.abs(mv)>8){if(!fe.hasPointerCapture(e.pointerId))fe.setPointerCapture(e.pointerId);fe.style.transform=`translateX(${mv}px) rotate(${mv/24}deg)`}};
fe.onpointerup=()=>{if(dg===null)return;dg=null;if(Math.abs(mv)>90)go(Math.sign(mv));else fe.style.transform=''};fe.onpointercancel=()=>{dg=null;mv=0;fe.style.transform=''};
$('#fc').onclick=e=>{if(Math.abs(mv)>8){mv=0;return}const c=e.currentTarget;c.setAttribute('aria-pressed',c.getAttribute('aria-pressed')!=='true')};$('#fok').onclick=()=>go(-1);$('#fno').onclick=()=>go(1)}

/* ---- compare two theories ---- */
{const V=[['گلدمن', 'کودک مفهوم دینی را تا کجا می\u200cفهمد؟', 'سه مرحله: شهودی، دین عینی، دین شخصی', 'آمادگی شناختی، القا، شبه\u200cدینی', 'مفهوم انتزاعی را عینی و ملموس بگویید.'], ['هارمز', 'کودک خدا را چگونه تصور و تجربه می\u200cکند؟', 'سه مرحله: داستانی، واقع\u200cگرایانه، فردی', 'نقاشی، جاندارپنداری، عاطفهٔ دینی', 'قصه و نمایش و نقاشی؛ محبت پیش از ترس.'], ['الکایند', 'دین به کدام نیاز شناختی پاسخ می\u200cدهد؟', 'در کلاس چهار مرحله؛ در منابع سه مرحله', 'بقا، بازنمایی، ارتباط، نظریه', 'نه بالاتر از سطح رشد و نه پایین\u200cتر.'], ['فولر', 'آدم\u200cها چگونه به زندگی معنا می\u200cدهند؟', 'هفت پله، از صفر تا شش', 'کانون ارزش، پنداره، ایمان رابطه\u200cای', 'به نوجوان فرصت گفت\u200cوگو بدهید.'], ['اشترایب', 'فرد در هر موقعیت چگونه معنا می\u200cسازد؟', 'سبک به\u200cجای مرحله', 'تجربهٔ زیسته، استدلال، تعلق، نماد', 'به موقعیت نگاه کنید، نه به شمارهٔ پله.']],H=['پرسش اصلی', 'مرحله\u200cها', 'کلیدواژه', 'پیام تربیتی'];const s=[0,3];
const f=()=>{[0,1].forEach(r=>$('#v'+r).innerHTML=V.map((v,i)=>`<button type="button" class="b" aria-pressed="${i===s[r]}"${i===s[1-r]?' disabled style="opacity:.4"':''}>${v[0]}</button>`).join(''));
 $('#vs').innerHTML=s.map((i,r)=>`<div class="pop" style="--k:${K(r+1)}"><h4>${V[i][0]}</h4>${H.map((h,j)=>`<small>${h}</small><p>${V[i][j+1]}</p>`).join('')}</div>`).join('')};f();
[0,1].forEach(r=>$('#v'+r).onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const i=[...b.parentNode.children].indexOf(b);s[r]=i;f();$('#v'+r).children[i].focus()})}

/* ---- quiz: the first option is the right one, order is shuffled on screen ---- */
const QB=[
['ایدهٔ اصلی نظریهٔ گلدمن چیست؟',['فهم دینی به سطح رشد شناختی وابسته است','فهم دینی فقط به میزان آموزش وابسته است','دین غریزی است و رشد نمی‌خواهد','رشد اخلاقی مقدمهٔ رشد شناختی است'],0,'آمادگی شناختی شرط لازم فهم دین است.',1],
['گلدمن دورهٔ دین عینی را چه می‌نامد؟',['شبه‌دینی','پیش‌دینی','پسادینی','دین نهادی'],0,'پیش‌دینی نام دورهٔ پیش از آن است.',1],
['«خدا پیرمردی در آسمان است» نمونهٔ چیست؟',['بدفهمی بر اثر جذب صرف','حفظ طوطی‌وار','تفکر صوری','درونی‌سازی'],0,'کودک مفهوم را به شکلی مادی به طرح‌وارهٔ خود جذب می‌کند.',1],
['پیامد احتمالی القا در نوجوانی چیست؟',['دلزدگی و طرد دین','رشد سریع‌تر تفکر انتزاعی','ایمان جهان‌شمول','تقویت دین شخصی'],0,'با رسیدن تفکر انتزاعی، نوجوان ممکن است در برابر دین موضع بگیرد.',1],
['چه کسی یادگیری را مقدمهٔ رشد می‌دانست؟',['ویگوتسکی','پیاژه','گلدمن','هارمز'],0,'پیاژه برعکس، رشد را مقدمهٔ یادگیری می‌دانست.',1],
['رابطهٔ رشد شناختی و رشد اخلاقی چگونه است؟',['رشد شناختی لازم است ولی کافی نیست','هرکدام دیگری را تضمین می‌کند','هیچ ربطی ندارند','رشد اخلاقی شرط رشد شناختی است'],0,'رابطه یک‌طرفه است.',1],
['روش هارمز برای مطالعهٔ تصور کودکان چه بود؟',['نقاشی همراه با توضیح','پرسش‌نامهٔ چندگزینه‌ای','مشاهدهٔ پنهان','اسکن مغزی'],0,'زبان کودک را ابزار کافی نمی‌دانست.',2],
['در نظریهٔ هارمز کدام زودتر شکل می‌گیرد؟',['شناخت دینی','عاطفهٔ دینی','دین فردی','وحدت با خدا'],0,'عاطفهٔ دینی پس از شناخت دینی می‌آید.',2],
['«آسمان زنده است و ما را نگاه می‌کند» چه نام دارد؟',['جاندارپنداری','تفکر جادویی','نمادگرایی','همانندسازی'],0,'نسبت دادن زندگی به چیز بی‌جان.',2],
['مرحلهٔ فردی هارمز با کدام مرحلهٔ پیاژه متناظر است؟',['عملیات صوری','عملیات عینی','پیش‌عملیاتی','حسی‌حرکتی'],0,'امکان تصور انتزاعی و شخصی از خدا در این دوره است.',2],
['الکایند بر کدام جنبهٔ دین تمرکز دارد؟',['دین نهادی','دین شخصی','عرفان فردی','ناهوشیار جمعی'],0,'چون تثبیت‌شده و قابل مطالعه است.',3],
['از نگاه الکایند، دعا پاسخ به کدام نیاز است؟',['ارتباط','بقا','بازنمایی','نظریه دربارهٔ جهان'],0,'خدا به بقا و کتاب آسمانی به بازنمایی پاسخ می‌دهد.',3],
['چه زمانی به‌جای سؤال، فرضیه می‌نویسیم؟',['وقتی اطلاعات داریم و می‌خواهیم بیازماییم','وقتی هیچ اطلاعاتی نداریم','همیشه در پژوهش کیفی','وقتی نمونه کوچک است'],0,'سؤال برای زمانی است که دانش کافی موجود نیست.',3],
['در پژوهش کیفی کدام عبارت مناسب‌تر است؟',['تجربهٔ زیستهٔ زوجین از…','تأثیر … بر رضایت زوجین','اثربخشی … بر زوجین','پیش‌بینی رضایت از روی…'],0,'ادعای تأثیر با طرح کیفی و غیرآزمایشی نمی‌خواند.',3],
['نماز برای کودک در مرحلهٔ افسانه‌ای-عینی چیست؟',['وظیفه‌ای برای پاداش','بازی با بزرگ‌ترها','رابطهٔ شخصی با خدا','پرسشی فلسفی'],0,'بازی مربوط به مرحلهٔ شهودی-عاطفی است.',4],
['تقویت‌کننده چه زمانی مؤثرتر است؟',['بلافاصله پس از رفتار','یک هفته پس از رفتار','پیش از رفتار','فقط در پایان سال'],0,'هرچه فاصله بیشتر شود اثر کمتر می‌شود.',4],
['پژوهش پاولوف دربارهٔ سگ‌ها از چه نوعی بود؟',['بنیادی','کاربردی','تولیدی','ارزشیابی'],0,'برای افزایش دانش بود و بعدها کاربرد یافت.',4],
['فولر ایمان را به چه چیزی تشبیه می‌کند؟',['مکعب','دایره','آینه','پل'],0,'پشت و مرکز مکعب را هم‌زمان نمی‌بینیم.',5],
['سه ضلع رابطهٔ ایمان کدام‌اند؟',['خود، دیگران، کانون‌های ارزش','فرد، رفتار، محیط','دین، باور، عمل','شناخت، عاطفه، اراده'],0,'«فرد، رفتار، محیط» به بندورا مربوط است.',5],
['گام دوم کسب ایمان کدام است؟',['ابراز تعهد و وفاداری','شناخت کانون ارزشی','جهت‌بخشی به هویت','اعتماد اولیه'],0,'ترتیب: شناخت، تعهد، هویت.',5],
['نقد رایج به جبر متقابل بندورا چیست؟',['علت نهایی رفتار روشن نمی‌شود','محیط را نادیده می‌گیرد','فقط به غریزه می‌پردازد','شناخت را انکار می‌کند'],0,'چون هر سه عامل بر هم اثر دارند.',5],
['«به باورم وفادارم و برداشت‌های دیگر را هم می‌پذیرم» کدام ایمان است؟',['پیوندی','ترکیبی','اسطوره‌ای','اعتماد اولیه'],0,'پلهٔ پنجم نردبان فولر.',6],
['اشترایب چه چیزی را به‌جای «مرحله» پیشنهاد کرد؟',['سبک','سطح','نیاز','نقش'],0,'یک نفر می‌تواند چند سبک داشته باشد.',6],
['پنداره از ادغام کدام تصاویر گذشته ساخته می‌شود؟',['شناختی، احساسی و خیالی','فقط شناختی','فقط دیداری','رؤیاهای شبانه'],0,'و مستقل از فرایندهای هوشیار شکل می‌گیرد.',6],
['بالاتر رفتن از نردبان فولر به معنای چیست؟',['لزوماً انسان بهتر بودن نیست','برتری اخلاقی قطعی','هوش بیشتر','پایبندی بیشتر به یک دین خاص'],0,'پیوند با رفتار اخلاقی شواهد مستقل می‌خواهد.',6],
['نیم\u200cدورهٔ انتقالی در نظریهٔ گلدمن کجاست؟', ['میان هر دو دورهٔ اصلی', 'فقط پیش از تولد', 'پس از دین شخصی', 'میان دین و اخلاق'], 0, 'یکی از شهودی به عینی و یکی از عینی به انتزاعی.', 1],
['لیپمن چرا از کودکی شروع کرد؟', ['چون دانشگاه را برای آموختن درست\u200cاندیشیدن دیر می\u200cدانست', 'چون کودکان دین را زودتر می\u200cپذیرند', 'چون بزرگسالان فلسفه نمی\u200cخوانند', 'چون حافظهٔ کودک قوی\u200cتر است'], 0, 'دید حتی دانشجویان دکتری فلسفه در عمل درست استدلال نمی\u200cکنند.', 1],
['«پیش\u200cسازمان\u200cدهنده» به کدام نظریه\u200cپرداز مربوط است؟', ['آزوبل', 'برونر', 'هارمز', 'بندورا'], 0, 'پلی میان دانستهٔ پیشین و مطلب تازه است.', 1],
['در مرحلهٔ داستانی هارمز، تأکید آموزش بر چیست؟', ['محبت و مراقبت خدا', 'عذاب و مجازات', 'استدلال فلسفی', 'حفظ متن\u200cها'], 0, 'مفاهیم ترسناک باید تعدیل شوند.', 2],
['کدام گروه نوجوانان در نظریهٔ هارمز فردگراترند؟', ['گروه سوم', 'گروه اول', 'گروه دوم', 'هر سه به یک اندازه'], 0, 'الگویشان از مرز والدین و محیط فراتر می\u200cرود.', 2],
['در نظریهٔ الکایند، کتاب آسمانی پاسخ به کدام نیاز است؟', ['بازنمایی', 'بقا', 'ارتباط', 'نظریه دربارهٔ جهان'], 0, 'دعا و پرستش به نیاز ارتباط پاسخ می\u200cدهد.', 3],
['چند نفر برای هر گروه پژوهش مداخله\u200cای گفته شد؟', ['۱۵ تا ۲۵ نفر', '۳ تا ۵ نفر', '۱۰۰ تا ۲۰۰ نفر', 'تا اشباع نظری'], 0, 'اشباع نظری معیار پژوهش کیفی است.', 3],
['کدام جمله با نوجوان مناسب\u200cتر است؟', ['«بیا با هم به آن فکر کنیم.»', '«این حرف\u200cها را نزن.»', '«بزرگ شدی می\u200cفهمی.»', '«حفظش کن.»'], 0, 'نوجوان را نباید طرد کرد یا پاسخ قالبی داد.', 4],
['در فلسفه برای کودکان، مربی چه می\u200cکند؟', ['نظر نمی\u200cدهد و سؤال می\u200cسازد', 'پاسخ درست را دیکته می\u200cکند', 'فقط داستان می\u200cخواند', 'به پاسخ\u200cها نمره می\u200cدهد'], 0, 'هدف، شیوهٔ درست اندیشیدن است نه انتقال نظر.', 4],
['اگر فرد معتمد در یک کانون ارزش خطا کند، چه پیش می\u200cآید؟', ['ممکن است همهٔ باورها زیر سؤال بروند', 'ایمان خودبه\u200cخود قوی\u200cتر می\u200cشود', 'هیچ اثری ندارد', 'فقط رفتار عوض می\u200cشود، نه باور'], 0, 'ایمان در رابطه ساخته می\u200cشود، پس شکست اعتماد هم بر آن اثر دارد.', 5],
['فولر از کدام سه نظریه تأثیر گرفت؟', ['پیاژه، اریکسون، کولبرگ', 'فروید، یونگ، آدلر', 'اسکینر، پاولوف، بندورا', 'برونر، آزوبل، لیپمن'], 0, 'به\u200cترتیب برای شناخت، اعتماد و اخلاق.', 6]
];
const SN=(window.COURSES||[]).find(c=>c.id==='rel')?.sessions||[];
mcq($('#qz'),QB.map(([q,o,,e,s])=>[q,o,e,s]),{mix:true,end(ok,L,el,W){const n=L.length;let b=0;if(ok/n>.85)boom(el);try{b=Math.max(ok,+localStorage.relBest||0);localStorage.relBest=b}catch{}el.innerHTML=`<div class="sc pop" tabindex="-1" style="outline:0">${fa(ok)} از ${fa(n)}</div><p>${ok/n>.85?'بر درس مسلطید.':ok/n>.6?'خوب است. جلسه‌های قرمز را دوباره بخوانید.':'یک بار جزوه را بخوانید و دوباره امتحان کنید.'} بهترین نتیجه: ${fa(b||ok)}.</p><div class="rs">${[1,2,3,4,5,6].map(s=>{const a=L.filter(q=>q[3]===s).length,g=a-W.filter(q=>q[3]===s).length;return`<a href="Religious-Development-Notes.html#s${s}">${fa(s)}. ${SN[s-1]||'جلسهٔ '+fa(s)}<span>${fa(g)} از ${fa(a)}</span><div class="pg ${g/a<.7?'lo':''}"><i style="width:${g/a*100}%"></i></div></a>`}).join('')}</div>${W.length?`<details><summary>سؤال‌هایی که اشتباه زدید (${fa(W.length)})</summary>${W.map(q=>`<p><b>${q[0]}</b><br>${q[1][0]}. ${q[2]}</p>`).join('')}</details>`:''}`}});
})();
