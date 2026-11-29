
/* RES-LAYER: mind maps + image flashcards + downloads (data from the course folder) */
const ICARDS=[["a001",[1],"ارزیابی"],["a002",[1],"ارزیابی"],["a003",[1],"ارزیابی"],["a004",[1],"ارزیابی"],["a005",[1],"ارزیابی"],["a006",[1],"ارزیابی"],["a007",[1],"ارزیابی"],["a008",[2],"اسپسیفایر SID"],["a009",[2],"اسپسیفایر SID"],["a010",[2],"اسپسیفایر SID"],["a011",[2],"اسپسیفایر SID"],["a012",[2],"اسپسیفایر SID"],["a013",[2],"اسپسیفایر SID"],["a014",[2],"اسپسیفایر SID"],["a015",[2],"اسپسیفایر SID"],["a016",[2],"اسپسیفایر SID"],["a017",[2],"اسپسیفایر SID"],["a018",[3],"مداخله‌گر حرکت"],["a019",[3],"مداخله‌گر حرکت"],["a020",[3],"مداخله‌گر حرکت"],["a021",[3],"مداخله‌گر حرکت"],["a022",[3],"مداخله‌گر حرکت"],["a023",[3],"مداخله‌گر حرکت"],["a024",[3],"مداخله‌گر حرکت"],["a025",[3],"مداخله‌گر حرکت"],["a026",[4],"شناختی بالینی"],["a027",[4],"شناختی بالینی"],["a028",[4],"شناختی بالینی"],["a029",[4],"شناختی بالینی"],["a030",[4],"شناختی بالینی"],["a031",[5],"حسی DSM"],["a032",[5],"حسی DSM"],["a033",[5],"حسی DSM"],["a034",[5],"حسی DSM"],["a035",[5],"حسی DSM"],["a036",[5],"حسی DSM"],["a037",[6],"اکتسابی وکسلر"],["a038",[6],"اکتسابی وکسلر"],["a039",[6],"اکتسابی وکسلر"],["a040",[6],"اکتسابی وکسلر"],["a041",[6],"اکتسابی وکسلر"],["a042",[6],"اکتسابی وکسلر"],["a043",[6],"اکتسابی وکسلر"],["a044",[7],"پرورش شناختی"],["a045",[7],"پرورش شناختی"],["a046",[7],"پرورش شناختی"],["a047",[7],"پرورش شناختی"],["a048",[7],"پرورش شناختی"],["a049",[7],"پرورش شناختی"],["a050",[7],"پرورش شناختی"],["a051",[7],"پرورش شناختی"],["b001",[9],"پرسش پاسخ"],["b002",[9],"پرسش پاسخ"],["b003",[9],"پرسش پاسخ"],["b004",[9],"زیر۳سال"],["b005",[9],"زیر۳سال"],["b006",[9],"زیر۳سال"],["b007",[9],"زیر۳سال"],["b008",[9],"زیر۳سال"],["b009",[9],"زیر۳سال"],["b010",[9],"زیر۳سال"],["b011",[9],"زیر۳سال"],["b012",[9],"زیر۳سال"],["b013",[9],"زیر۳سال"],["b014",[9],"۳تا۶سال"],["b015",[9],"۳تا۶سال"],["b016",[9],"۳تا۶سال"],["b017",[9],"۳تا۶سال"],["b018",[9],"۳تا۶سال"],["b019",[9],"۳تا۶سال"],["b020",[8,9],"پرونده دنیا"],["b021",[8,9],"پرونده دنیا"],["b022",[8,9],"پرونده دنیا"],["b023",[8,9],"پرونده دنیا"],["b024",[8,9],"پرونده دنیا"],["b025",[8,9],"پرونده دنیا"],["b026",[8,9],"پرونده دنیا"]];
function lightbox(src){let o=document.getElementById('lbx');if(!o){o=document.createElement('div');o.id='lbx';o.innerHTML='<img alt="">';o.onclick=()=>{o.hidden=true};document.body.appendChild(o);document.addEventListener('keydown',e=>{if(e.key==='Escape')o.hidden=true})}o.querySelector('img').src=src;o.hidden=false}
function cardGallery(box,flt){
 let known=[];try{known=JSON.parse(localStorage.getItem('ldIK')||'[]')}catch{}
 let only=false;const items=ICARDS.filter(flt);
 box.innerHTML='<div class="row"><span class="pill" data-n></span><label class="chip" style="cursor:pointer"><input type="checkbox" data-only> فقط بلد نبودن‌ها</label></div><div class="ic-grid"></div>';
 const g=$('.ic-grid',box);
 const draw=()=>{const L=items.filter(c=>!only||!known.includes(c[0]));
  g.innerHTML=L.map(c=>`<div class="ic${known.includes(c[0])?' got':''}" data-id="${c[0]}"><div><img src="ld-cards/${c[0]}-f.webp" loading="lazy" alt="روی کارت"><img class="bk" src="ld-cards/${c[0]}-b.webp" loading="lazy" alt="پشت کارت"></div><span class="tg">${c[2]}</span><button class="kb" type="button" title="بلدم" aria-label="بلدم">✓</button><button class="zb" type="button" title="بزرگ‌نمایی" aria-label="بزرگ‌نمایی">🔍</button></div>`).join('');
  $('[data-n]',box).textContent=`${fa(L.length)} از ${fa(items.length)} کارت · بلدم: ${fa(items.filter(c=>known.includes(c[0])).length)}`};
 g.onclick=e=>{const el=e.target.closest('.ic');if(!el)return;const id=el.dataset.id;
  if(e.target.closest('.kb')){const i=known.indexOf(id);i<0?known.push(id):known.splice(i,1);try{localStorage.setItem('ldIK',JSON.stringify(known))}catch{}draw();return}
  if(e.target.closest('.zb')){lightbox(`ld-cards/${id}-${el.classList.contains('flip')?'b':'f'}.webp`);return}
  el.classList.toggle('flip')};
 $('[data-only]',box).onchange=e=>{only=e.target.checked;draw()};draw()}
function openMap(n){
 let o=document.getElementById('mmx');
 if(!o){o=document.createElement('div');o.id='mmx';o.setAttribute('role','dialog');o.setAttribute('aria-label','نقشهٔ ذهنی');
  o.innerHTML='<header><b id="mmt"></b><a class="btn" id="mml" target="_blank" rel="noopener">تب جدید ↗</a><button class="btn p" id="mmc" type="button">✕ بستن</button></header><iframe title="نقشهٔ ذهنی"></iframe>';
  document.body.appendChild(o);
  const close=()=>{o.hidden=true;o.querySelector('iframe').src='about:blank';document.body.style.overflow=''};
  o.querySelector('#mmc').onclick=close;o._close=close;
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!o.hidden)close()})}
 o.querySelector('#mmt').textContent='🗺️ نقشهٔ ذهنی جلسهٔ '+fa(n);
 o.querySelector('#mml').href='Learning-Disorders-MindMaps.html#s'+n;
 o.querySelector('iframe').src='Learning-Disorders-MindMaps.html#s'+n;
 o.hidden=false;document.body.style.overflow='hidden'}
window.fillMap=function(sec,i){const p=$('[data-p="3"]',sec);if(p.dataset.done)return;p.dataset.done='1';
 p.innerHTML=`<div class="lab"><h3>نقشهٔ ذهنی تعاملی جلسهٔ ${fa(i+1)}</h3><p class="d">نقشه بزرگ است؛ برای خواندن راحت آن را در نمای تمام‌صفحه باز کنید (روی گوشی، گوشی را افقی بگیرید). منبع: نقشه‌های ذهنی دکتر آقایی.</p><div class="mmprev" role="button" tabindex="0"><span class="mmi">🗺️</span><b>باز کردن نقشهٔ ذهنی جلسهٔ ${fa(i+1)}</b><small>نمای تمام‌صفحه · بزرگ‌نمایی و جابه‌جایی</small></div><div class="row"><a class="btn" target="_blank" rel="noopener" href="Learning-Disorders-MindMaps.html#s${i+1}">باز کردن در تب جدید ↗</a><a class="btn" target="_blank" rel="noopener" href="ld-resources/mindmaps-s1-9.pdf">PDF نقشه‌ها ↗</a></div></div><div class="lab"><h3>فلش‌کارت‌های تصویری این جلسه</h3><p class="d">کارت را بزنید تا برگردد؛ ✓ برای «بلدم» و 🔍 برای بزرگ‌نمایی. روی گوشی با کشیدن افقی بین کارت‌ها بروید.</p><div class="icg"></div></div>`;
 const pv=$('.mmprev',p);pv.onclick=()=>openMap(i+1);pv.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openMap(i+1)}};
 cardGallery($('.icg',p),c=>c[1].includes(i+1))};
(()=>{
 /* global gallery section */
 const fc=$('#fcs');
 fc.insertAdjacentHTML('beforebegin',`<section class="finale" id="icards"><h2>🖼️ فلش‌کارت‌های تصویری</h2><p class="lead">۷۷ کارت روی/پشت از جزوهٔ دکتر آقایی؛ با فیلتر جلسه.</p><div class="row" id="icf"></div><div id="icb"></div></section>`);
 const f=$('#icf'),b=$('#icb');
 f.innerHTML=`<button class="chip on" data-s="0">همهٔ جلسه‌ها</button>`+Array.from({length:9},(_,k)=>`<button class="chip" data-s="${k+1}">جلسهٔ ${fa(k+1)}</button>`).join('');
 const go=s=>{$$('[data-s]',f).forEach(x=>x.classList.toggle('on',+x.dataset.s===s));cardGallery(b,s?(c=>c[1].includes(s)):(()=>true))};
 f.onclick=e=>{const x=e.target.closest('[data-s]');if(x)go(+x.dataset.s)};go(0);
 const t=$('#toc a[href="#fcs"]');if(t)t.insertAdjacentHTML('beforebegin','<a href="#icards"><i>🖼️</i><span>فلش‌کارت‌های تصویری</span></a>');
 /* downloads bar in hero */
 const cr=$('.hero .credits');
 if(cr)cr.insertAdjacentHTML('afterend','<div class="res"><a href="Learning-Disorders-MindMaps.html">🗺️ نقشهٔ ذهنی تعاملی ۱–۹</a><a href="#icards">🖼️ فلش‌کارت‌های تصویری</a><a href="ld-resources/illustrated-notes-s1-7.pdf" target="_blank" rel="noopener">📄 جزوهٔ تصویری ۱–۷</a><a href="ld-resources/illustrated-notes-s8-9.pdf" target="_blank" rel="noopener">📄 جزوهٔ تصویری ۸–۹</a><a href="ld-resources/mindmaps-s1-9.pdf" target="_blank" rel="noopener">📄 نقشه‌های ذهنی (PDF)</a></div>');
})();
