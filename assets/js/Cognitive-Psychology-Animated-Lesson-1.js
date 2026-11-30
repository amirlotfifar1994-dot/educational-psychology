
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
function setTheme(t){root.dataset.theme=t;tb.textContent=t==='light'?'☀️':'🌙';sv('cogTheme',t)}
setTheme(gt('cogTheme')||'dark');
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

/* ===== S1: bell ===== */
(()=>{const s=$('#bell'),W=800,H=300,x0=40,x1=160,pdf=(x,m=100,sd=15)=>Math.exp(-.5*((x-m)/sd)**2)/(sd*2.5066),mx=pdf(100),sx=x=>(x-x0)/(x1-x0)*W,sy=p=>H-30-(p/mx)*(H-70);
const bands=[[40,70,'#ff6b8b','زیر ۷۰','۲٫۵٪ از افراد — اختلال/نیاز ویژهٔ آموزشی'],[70,85,'#ffc861','۷۰ تا ۸۵','۱۳٫۵٪ — پایین‌تر از میانگین'],[85,115,'#5eead4','۸۵ تا ۱۱۵','۶۸٪ — محدودهٔ میانگین (±۱ انحراف استاندارد)'],[115,130,'#ffc861','۱۱۵ تا ۱۳۰','۱۳٫۵٪ — بالاتر از میانگین'],[130,160,'#ff6b8b','بالای ۱۳۰','۲٫۵٪ — تیزهوش']];
const info=$('#bellInfo');
bands.forEach(([a,b,c,l,t],i)=>{let d=`M${sx(a)} ${H-30}`;for(let x=a;x<=b;x+=1)d+=`L${sx(x)} ${sy(pdf(x))}`;d+=`L${sx(b)} ${H-30}Z`;
const p=el('path',{d,fill:c,stroke:'none',style:'cursor:pointer;transition:.3s;fill-opacity:.28'},s);
const on=()=>{bands.forEach((_,k)=>{});p.style.fillOpacity=.7;info.innerHTML=`<b>IQ ${fa(l)}</b> · ${t}`};const off=()=>p.style.fillOpacity=.28;
p.onpointerenter=on;p.onpointerleave=off;p.onclick=on;
const tx=el('text',{x:sx((a+b)/2),y:H-8,'text-anchor':'middle',fill:'var(--muted)','font-size':14},s);tx.textContent=l.startsWith('زیر')||l.startsWith('بالا')?l:l.replace(/\d+/g,fa)});
let d='M';for(let x=x0;x<=x1;x+=1)d+=(x==x0?'':'L')+sx(x)+' '+sy(pdf(x));
const c=el('path',{d,fill:'none',stroke:'var(--a2)','stroke-width':4,pathLength:1,'stroke-dasharray':1,'stroke-dashoffset':1,'stroke-linecap':'round',style:'filter:drop-shadow(0 0 8px #22d3ee)'},s);
el('line',{x1:sx(100),x2:sx(100),y1:sy(mx),y2:H-30,stroke:'var(--muted)','stroke-dasharray':'4 5'},s);
const m=el('text',{x:sx(100),y:sy(mx)-10,'text-anchor':'middle',fill:'var(--ink)','font-weight':800},s);m.textContent='میانگین = ۱۰۰';
const o=new IntersectionObserver(e=>{if(e[0].isIntersecting){c.style.transition='stroke-dashoffset 2.4s ease';c.setAttribute('stroke-dashoffset',0);o.disconnect()}});o.observe(s)})();

/* achievement curve */
(()=>{const s=$('#ach'),sl=$('#comp'),W=500,H=220;const erf=x=>{const t=1/(1+.3275911*Math.abs(x)),y=1-(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-.284496736)*t+.254829592)*t*Math.exp(-x*x);return x>=0?y:-y};
const Phi=z=>.5*(1+erf(z/Math.SQRT2));
const f=(x,t)=>{const xi=45+42*t,om=14+12*t,al=-6*t,z=(x-xi)/om;return Math.exp(-z*z/2)*Phi(al*z)};
const path=el('path',{fill:'url(#gr)',stroke:'var(--a3)','stroke-width':3},s),defs=el('defs',{},s);const g=el('linearGradient',{id:'gr',x1:0,x2:0,y1:0,y2:1},defs);el('stop',{offset:0,'stop-color':'#ff6bb5','stop-opacity':.6},g);el('stop',{offset:1,'stop-color':'#7c5cff','stop-opacity':.05},g);
el('line',{x1:20,x2:480,y1:190,y2:190,stroke:'var(--muted)'},s);const t1=el('text',{x:250,y:213,'text-anchor':'middle',fill:'var(--muted)','font-size':13},s);t1.textContent='پیشرفت تحصیلی ← بیشتر';
function draw(){const t=sl.value/100;let mxv=0;for(let x=0;x<=100;x++)mxv=Math.max(mxv,f(x,t));let d=`M20 190`;for(let x=0;x<=100;x+=1)d+=`L${20+x*4.6} ${190-f(x,t)/mxv*155}`;d+=`L480 190Z`;path.setAttribute('d',d);
$('#compR').textContent='r = '+fa((.9*(1-t)).toFixed(2));$('#compLbl').textContent=t<.05?'آموزش یکسان برای همه (منحنی نرمال)':t>.95?'جبرانی کامل: چولگی منفی':'آموزش جبرانی در حال افزایش…'}
sl.oninput=draw;draw()})();

/* synapse age chart */
(()=>{const s=$('#syn'),sl=$('#age');const fn=a=>a<=3?500+500*Math.pow(a/3,.75):1000-560*Math.pow((a-3)/12,.85);const X=a=>30+a/15*440,Y=v=>180-(v-300)/800*150;
let d='';for(let a=0;a<=15;a+=.25)d+=(a?'L':'M')+X(a)+' '+Y(fn(a));
el('path',{d:d+`L${X(15)} 185L${X(0)} 185Z`,fill:'#22d3ee22'},s);
const p=el('path',{d,fill:'none',stroke:'var(--a2)','stroke-width':4,pathLength:1,'stroke-dasharray':1,'stroke-dashoffset':1,'stroke-linecap':'round'},s);
[[0,'تولد'],[3,'۳ سالگی'],[15,'۱۵ سالگی']].forEach(([a,l])=>{const t=el('text',{x:X(a),y:198,'text-anchor':'middle','font-size':12,fill:'var(--muted)'},s);t.textContent=l});
const dot=el('circle',{r:9,fill:'var(--a3)',stroke:'#fff','stroke-width':3,style:'filter:drop-shadow(0 0 8px #ff6bb5)'},s);
function up(){const a=+sl.value,v=fn(a);dot.setAttribute('cx',X(a));dot.setAttribute('cy',Y(v));$('#ageV').textContent=fa(a);$('#synV').textContent=fa(Math.round(v/10)*10)+' تریلیون'}
sl.oninput=up;up();const o=new IntersectionObserver(e=>{if(e[0].isIntersecting){p.style.transition='stroke-dashoffset 2.4s';p.setAttribute('stroke-dashoffset',0);o.disconnect()}});o.observe(s)})();

/* pruning network */
(()=>{const s=$('#net2');let nodes,links;
function seed(){s.innerHTML='';nodes=Array.from({length:18},(_,i)=>({x:40+(i%6)*88+(Math.random()*30-15),y:35+Math.floor(i/6)*90+(Math.random()*30-15)}));links=[];
nodes.forEach((a,i)=>nodes.forEach((b,j)=>{if(j>i&&Math.hypot(a.x-b.x,a.y-b.y)<125&&Math.random()<.75)links.push({a,b,st:0,alive:true,e:el('line',{x1:a.x,y1:a.y,x2:b.x,y2:b.y,stroke:'var(--muted)','stroke-width':1.2,'stroke-opacity':.5,style:'transition:.8s'},s)})}));
nodes.forEach(n=>{n.e=el('circle',{cx:n.x,cy:n.y,r:6,fill:'var(--a1)'},s)});cnt()}
const cnt=()=>$('#linkC').textContent='اتصال‌ها: '+fa(links.filter(l=>l.alive).length);
$('#enrich').onclick=()=>{links.filter(l=>l.alive&&!l.st).forEach(l=>{if(Math.random()<.35){l.st=1;css(l.e,{stroke:'#5eead4',strokeWidth:3.5,strokeOpacity:1,filter:'drop-shadow(0 0 5px #5eead4)'})}})};
$('#prune').onclick=()=>{links.forEach(l=>{if(l.alive&&!l.st){l.alive=false;css(l.e,{strokeOpacity:0,strokeWidth:0})}});cnt()};
$('#resetN').onclick=seed;seed()})();

/* ===== S2: simulation ===== */
(()=>{const s=$('#sim'),inf=$('#simInfo');const T={out:'<b>برآیندی:</b> فقط نتیجهٔ نهایی را تصور می‌کنی (مثلاً ایستادن روی سکوی قهرمانی).',proc:'<b>فرایندی:</b> گام‌های رسیدن به هدف را تصور می‌کنی؛ از برآیندی <b>مؤثرتر</b> است.',both:'<b>ترکیبی:</b> هم مسیر و هم نتیجه؛ در پژوهش‌ها بیشترین اثر را داشته است.'};
let tk=0;
async function run(m){const my=++tk;s.innerHTML='';inf.innerHTML=T[m];
const pts=[80,230,380,530];el('rect',{x:0,y:0,width:760,height:170,fill:'none'},s);
const goal=el('text',{x:690,y:105,'font-size':60,'text-anchor':'middle',style:'transition:.8s;filter:drop-shadow(0 0 12px gold)'},s);goal.textContent='🏆';
if(m!=='out'){el('line',{x1:60,x2:650,y1:100,y2:100,stroke:'var(--line)','stroke-width':4,'stroke-dasharray':'8 8'},s);pts.forEach((x,i)=>{const c=el('circle',{cx:x,cy:100,r:15,fill:'var(--card-s)',stroke:'var(--a1)','stroke-width':3},s);const t=el('text',{x,y:105,'text-anchor':'middle','font-size':14,'font-weight':800,fill:'var(--ink)'},s);t.textContent=fa(i+1);const l=el('text',{x,y:148,'text-anchor':'middle','font-size':13,fill:'var(--muted)'},s);l.textContent=['برنامه','تمرین','اجرا','بازبینی'][i]})}
const me=el('text',{x:0,y:112,'font-size':38,'text-anchor':'middle',style:`transition:transform 1s ease-in-out;transform:translateX(${m==='out'?690:40}px)`},s);me.textContent='🏃';
if(m==='out'){goal.setAttribute('font-size',90);let g=0;const iv=setInterval(()=>{if(my!==tk){clearInterval(iv);return}g++;goal.setAttribute('opacity',g%2?1:.55)},500);return}
reflow(me);await wait(500);for(const x of pts){if(my!==tk)return;me.style.transform=`translateX(${x}px)`;await wait(1100)}
if(my!==tk)return;me.style.transform='translateX(650px)';await wait(1000);if(my!==tk)return;goal.setAttribute('font-size',m==='both'?100:80);if(m==='both'){goal.textContent='🏆✨'}}
$$('[data-sim]').forEach(b=>b.onclick=()=>{$$('[data-sim]').forEach(x=>x.classList.toggle('on',x===b));run(b.dataset.sim)});
const o=new IntersectionObserver(e=>{if(e[0].isIntersecting){run('out');o.disconnect()}});o.observe(s)})();

/* domains orbit */
(()=>{const s=$('#dom');const D4=['ادراک','توجه','حافظه','زبان'],D6=[...D4,'تصمیم‌گیری','فرایندهای مغزی'];let n=4,t0=0,items=[];
const cols=['#7c5cff','#22d3ee','#ff6bb5','#5eead4','#ffc861','#ff8a5c'];
el('circle',{cx:300,cy:170,r:120,fill:'none',stroke:'var(--line)','stroke-dasharray':'4 6'},s);
const core=el('circle',{cx:300,cy:170,r:50,fill:'url(#cg)',style:'filter:drop-shadow(0 0 20px #7c5cff)'},s);const df=el('defs',{},s),lg=el('radialGradient',{id:'cg'},df);el('stop',{offset:0,'stop-color':'#22d3ee'},lg);el('stop',{offset:1,'stop-color':'#7c5cff'},lg);
const ct=el('text',{x:300,y:176,'text-anchor':'middle',fill:'#fff','font-weight':900,'font-size':17},s);ct.textContent='شناخت';
D6.forEach((l,i)=>{const g=el('g',{style:'transition:opacity .8s'},s);el('circle',{r:35,fill:cols[i],'fill-opacity':.25,stroke:cols[i],'stroke-width':2.5},g);const t=el('text',{'text-anchor':'middle',y:5,fill:'var(--ink)','font-weight':700,'font-size':l.length>9?11:13},g);t.textContent=l;items.push(g)});
const V=watch(s);function frame(t){if(!V.on){requestAnimationFrame(frame);return}const a0=t/6000;items.forEach((g,i)=>{const on=i<n,ang=a0+(i/n)*Math.PI*2;const x=300+Math.cos(ang)*120,y=170+Math.sin(ang)*120*.9;g.setAttribute('transform',`translate(${x} ${y}) scale(${on?1:.2})`);g.style.opacity=on?1:0});if(!RM)requestAnimationFrame(frame)}requestAnimationFrame(frame);
$$('[data-dom]').forEach(b=>b.onclick=()=>{n=+b.dataset.dom;$$('[data-dom]').forEach(x=>x.classList.toggle('on',x===b))})})();

/* ===== S3: hub ===== */
(()=>{const s=$('#hub'),info=$('#hubInfo');const L=[['روان‌شناسی شناختی','مطالعهٔ فرایندهای ذهنی: ادراک، توجه، حافظه، زبان، تصمیم‌گیری…'],['علوم اعصاب','ساختار و کارکرد مغز و نورون‌ها'],['روان‌شناسی زبان','فهم و تولید زبان'],['هوش مصنوعی','شبیه‌سازی فرایندهای شناختی در ماشین'],['فلسفهٔ ذهن','ماهیت ذهن، آگاهی و ارادهٔ آزاد']];
const cols=['#7c5cff','#22d3ee','#ff6bb5','#5eead4','#ffc861'];const gs=[];
const core=el('circle',{cx:200,cy:170,r:52,fill:'#7c5cff55',stroke:'var(--a1)','stroke-width':3},s);const t=el('text',{x:200,y:166,'text-anchor':'middle',fill:'var(--ink)','font-weight':900,'font-size':14},s);t.textContent='علوم';const t2=el('text',{x:200,y:186,'text-anchor':'middle',fill:'var(--ink)','font-weight':900,'font-size':14},s);t2.textContent='شناختی';
L.forEach((l,i)=>{const ln=el('line',{x1:200,y1:170,stroke:cols[i],'stroke-opacity':.5,'stroke-width':2},s);const g=el('g',{style:'cursor:pointer'},s);el('circle',{r:38,fill:cols[i],'fill-opacity':.25,stroke:cols[i],'stroke-width':2.5},g);const w=l[0].split(' ');w.forEach((x,k)=>{const tt=el('text',{y:(w.length>1?-2+k*14:4),'text-anchor':'middle',fill:'var(--ink)','font-size':11.5,'font-weight':700},g);tt.textContent=x});g.onclick=()=>{info.innerHTML=`<b>${l[0]}</b> — ${l[1]}`;gs.forEach(o=>o.g.firstChild.setAttribute('stroke-width',2.5));g.firstChild.setAttribute('stroke-width',6)};gs.push({g,ln})});
const V=watch(s);(function f(t){if(!V.on){requestAnimationFrame(f);return}gs.forEach((o,i)=>{const a=t/9000+i/5*Math.PI*2,x=200+Math.cos(a)*130,y=170+Math.sin(a)*115;o.g.setAttribute('transform',`translate(${x} ${y})`);o.ln.setAttribute('x2',x);o.ln.setAttribute('y2',y)});if(!RM)requestAnimationFrame(f)})(0)})();

/* brain map (interactive explorer) */
(()=>{
const s=$('#brain'),info=$('#bmInfo'),list=$('#bmList'),tip=$('#bmTip'),stage=$('.bm-stage'),qin=$('#bmQ');
const O='M95 255C88 195 138 122 228 92C318 62 432 52 522 68C612 84 692 142 713 226C723 272 707 318 668 336C640 349 600 346 572 340C535 360 470 380 410 376C350 373 300 372 262 358C236 348 226 330 200 326C150 322 100 300 95 255Z';
const LAY=[['lobes','لوب‌ها'],['areas','نواحی کارکردی'],['deep','زیرقشری و ساقه']];
const LN={lobes:'لوب',areas:'ناحیهٔ کارکردی',deep:'ساختار زیرقشری'};
const T_ATLAS='تقسیم‌بندی‌های مغز',T_HIST='تاریخچه و علوم اعصاب شناختی',T_SENSE='محل پردازش اطلاعات حواس در مغز';
const E=(a,b,rx,ry,r)=>['ellipse',{cx:a,cy:b,rx,ry,transform:r?`rotate(${r} ${a} ${b})`:''}];
const P=(d,w)=>['path',{d,fill:'none','stroke-width':w,'stroke-linecap':'round','data-band':1}];
const R=[
/* lobes */
{id:'frontal',n:'لوب پیشانی',l:'Frontal lobe',L:'lobes',e:'مغز پیشین · قشر',col:'#7c5cff',clip:1,sh:[['polygon',{points:'0,0 405,0 378,120 345,238 290,268 226,306 0,340'}]],c:[185,200],
 fn:'برنامه‌ریزی، تصمیم‌گیری، کنترل اجرایی، حرکت و تولید گفتار؛ بسیاری از فعالیت‌های اصلی، آگاهانه و سطح بالای ما.',
 clin:'فینیاس گیج (۱۸۴۸): آسیب لوب پیشانی ← تغییر شخصیت، اختلال در تنظیم هیجان و تصمیم‌گیری. به همین دلیل بیشتر مداخله‌های TMS روی نواحی پیشانی انجام می‌شود.',
 jump:T_HIST,conn:['broca','motor','pfc'],q:'کدام لوب مسئول برنامه‌ریزی، تصمیم‌گیری و کنترل اجرایی است؟'},
{id:'parietal',n:'لوب آهیانه',l:'Parietal lobe',L:'lobes',e:'مغز پیشین · قشر',col:'#22d3ee',clip:1,sh:[['polygon',{points:'405,0 615,0 588,140 560,222 450,244 345,238 378,120'}]],c:[495,135],
 fn:'پردازش حسی (لامسه)، توجه فضایی، مسیریابی (Navigation) و یکپارچه‌سازی اطلاعات حسی رسیده.',
 jump:T_ATLAS,conn:['sensory','ppc'],q:'کدام لوب توجه فضایی و مسیریابی را بر عهده دارد؟'},
{id:'temporal',n:'لوب گیجگاهی',l:'Temporal lobe',L:'lobes',e:'مغز پیشین · قشر',col:'#5eead4',clip:1,sh:[['polygon',{points:'226,306 290,268 345,238 450,244 560,222 610,420 226,420'}]],c:[330,335],
 fn:'شنوایی، حافظه (هیپوکامپ در این ناحیه است)، پردازش زبان (ناحیهٔ ورنیکه) و تشخیص اشیا.',
 clin:'آسیب قشر گیجگاهی زیرین ← ادراک‌پریشی اشیا؛ آسیب ناحیهٔ ورنیکه ← اختلال درک زبان؛ آسیب هیپوکامپ ← ناتوانی در ساختن خاطرات جدید.',
 jump:T_ATLAS,conn:['wernicke','auditory','itc','hippo'],q:'کدام لوب شنوایی را پردازش می‌کند و هیپوکامپ در آن قرار دارد؟'},
{id:'occipital',n:'لوب پس‌سری',l:'Occipital lobe',L:'lobes',e:'مغز پیشین · قشر',col:'#ff6bb5',clip:1,sh:[['polygon',{points:'615,0 800,0 800,420 610,420 560,222 588,140'}]],c:[665,175],
 fn:'پردازش اطلاعات بینایی.',jump:T_SENSE,conn:['visual'],q:'کدام لوب پردازش بینایی را انجام می‌دهد؟'},
{id:'cerebellum',n:'مخچه',l:'Cerebellum',L:'lobes',e:'مغز پسین',col:'#ffc861',sh:[E(588,396,96,50,-12)],c:[588,396],
 fn:'هماهنگی حرکت، تعادل و مشارکت در برخی عملکردهای شناختی.',jump:T_ATLAS,conn:['motor','brainstem'],q:'کدام ساختار هماهنگی حرکت و تعادل را بر عهده دارد؟'},
/* functional areas */
{id:'pfc',n:'قشر پیش‌پیشانی',l:'Prefrontal cortex',L:'areas',e:'لوب پیشانی',col:'#9d8bff',clip:1,sh:[E(150,190,80,98)],c:[150,190],
 fn:'برنامه‌ریزی، تصمیم‌گیری و کنترل اجرایی؛ بخش بزرگی از «خودِ آگاه» ما اینجاست.',
 clin:'فینیاس گیج: میلهٔ آهنی از این ناحیه گذشت؛ او زنده ماند اما شخصیت و تنظیم هیجان و تصمیم‌گیری‌اش تغییر کرد. هدف رایج TMS: چپ برای افسردگی (تحریک)، راست برای اضطراب (مهار).',
 jump:T_HIST,conn:['amygdala','thalamus','hippo'],q:'آسیب کدام ناحیه فینیاس گیج را دچار تغییر شخصیت کرد؟'},
{id:'motor',n:'قشر حرکتی',l:'Primary motor cortex',L:'areas',e:'لوب پیشانی · شیار پیش‌مرکزی',col:'#7c5cff',clip:1,sh:[P('M372 52C360 120 342 182 310 240',34)],c:[345,140],
 fn:'آغاز حرکت ارادی (توضیح تکمیلی؛ جزوه «حرکت» را کارکرد لوب پیشانی می‌داند).',jump:T_ATLAS,conn:['broca','bg','cerebellum','sensory'],q:'کدام ناحیهٔ نوار جلوی شیار مرکزی حرکت ارادی را آغاز می‌کند؟'},
{id:'sensory',n:'قشر حسی-پیکری',l:'Somatosensory cortex',L:'areas',e:'لوب آهیانه · شیار پس‌مرکزی',col:'#22d3ee',clip:1,sh:[P('M416 52C404 120 386 182 354 238',34)],c:[385,140],
 fn:'دریافت و پردازش لامسه و حس‌های بدنی در لوب آهیانه.',jump:T_SENSE,conn:['thalamus','motor'],q:'کدام ناحیه لامسه و حس‌های بدنی را دریافت می‌کند؟'},
{id:'ppc',n:'آهیانهٔ خلفی',l:'Posterior parietal cortex',L:'areas',e:'لوب آهیانه',col:'#67e8f9',clip:1,sh:[E(510,140,72,55)],c:[510,140],
 fn:'توجه فضایی، مسیریابی و یکپارچه‌سازی اطلاعات حسی.',jump:T_ATLAS,conn:['visual','sensory'],q:'کدام ناحیه توجه فضایی و مسیریابی را یکپارچه می‌کند؟'},
{id:'broca',n:'ناحیهٔ بروکا',l:'Broca\'s area',L:'areas',e:'لوب پیشانی چپ',col:'#ff9ad5',clip:1,sh:[E(254,262,31,23)],c:[254,262],
 fn:'تولید گفتار.',clin:'بیمار «تن»: آسیب لوب پیشانی چپ ← اختلال در تولید گفتار (زبان‌پریشی بروکا).',jump:T_HIST,conn:['wernicke','motor'],q:'آسیب کدام ناحیه (بیمار «تن») تولید گفتار را مختل می‌کند؟'},
{id:'wernicke',n:'ناحیهٔ ورنیکه',l:'Wernicke\'s area',L:'areas',e:'لوب گیجگاهی چپ',col:'#ffb86b',clip:1,sh:[E(490,263,36,21)],c:[490,263],
 fn:'درک زبان.',clin:'آسیب لوب گیجگاهی چپ ← اختلال در درک زبان (زبان‌پریشی ورنیکه).',jump:T_HIST,conn:['broca','auditory'],q:'آسیب کدام ناحیه درک زبان را مختل می‌کند؟'},
{id:'auditory',n:'قشر شنوایی',l:'Auditory cortex',L:'areas',e:'لوب گیجگاهی',col:'#5eead4',clip:1,sh:[E(402,271,38,16)],c:[402,271],
 fn:'پردازش شنوایی در لوب گیجگاهی.',jump:T_SENSE,conn:['thalamus','wernicke'],q:'کدام ناحیه اطلاعات شنوایی را در لوب گیجگاهی پردازش می‌کند؟'},
{id:'visual',n:'قشر بینایی اولیه',l:'Primary visual cortex (V1)',L:'areas',e:'لوب پس‌سری',col:'#ff6bb5',clip:1,sh:[E(690,247,32,64)],c:[690,247],
 fn:'پردازش اطلاعات بینایی در لوب پس‌سری.',clin:'رابطهٔ اندازهٔ قشر بینایی اولیه با خطای پونزو (شوارتسکوف و سانگ) بررسی شد؛ یافته‌ها متناقض‌اند.',jump:T_SENSE,conn:['itc','ppc','thalamus'],q:'کدام ناحیه قشر بینایی اولیه است؟'},
{id:'itc',n:'قشر گیجگاهی زیرین',l:'Inferior temporal cortex',L:'areas',e:'لوب گیجگاهی',col:'#34d399',clip:1,sh:[E(402,347,92,22)],c:[402,347],
 fn:'تشخیص دیداری اشیا.',clin:'ادراک‌پریشی اشیا (اولیور ساکس): ناتوانی در تشخیص دیداری اشیا با سالم بودن لامسه.',jump:T_HIST,conn:['visual'],q:'آسیب کدام ناحیه به ادراک‌پریشی اشیا می‌انجامد؟'},
/* deep structures */
{id:'thalamus',n:'تالاموس',l:'Thalamus',L:'deep',e:'مغز پیشین',col:'#ffb86b',sh:[E(412,222,40,26,-8)],c:[412,222],
 fn:'انتقال و تنظیم بسیاری از اطلاعات حسی.',jump:T_ATLAS,conn:['sensory','auditory','visual','pfc'],q:'کدام ساختار پیام‌های حسی را منتقل و تنظیم می‌کند؟'},
{id:'hypothalamus',n:'هیپوتالاموس',l:'Hypothalamus',L:'deep',e:'مغز پیشین',col:'#ff8a5c',sh:[E(385,264,19,12)],c:[385,264],
 fn:'تنظیم هوموستاز، گرسنگی، تشنگی و عملکردهای هورمونی.',jump:T_ATLAS,conn:['thalamus','amygdala'],q:'کدام ساختار گرسنگی، تشنگی و عملکردهای هورمونی را تنظیم می‌کند؟'},
{id:'bg',n:'عقده‌های قاعده‌ای',l:'Basal ganglia',L:'deep',e:'مغز پیشین',col:'#c084fc',sh:[E(345,205,36,40,10)],c:[345,205],
 fn:'انتخاب و کنترل حرکت و یادگیری عادتی.',jump:T_ATLAS,conn:['motor','thalamus'],q:'کدام ساختار انتخاب و کنترل حرکت و یادگیری عادتی را برعهده دارد؟'},
{id:'cc',n:'جسم پینه‌ای',l:'Corpus callosum',L:'deep',e:'مغز پیشین',col:'#94a3ff',sh:[P('M250 192C300 128 480 118 562 198',15)],c:[405,148],
 fn:'ارتباط میان دو نیمکرهٔ مغز.',jump:T_ATLAS,conn:['frontal','occipital'],q:'کدام ساختار دو نیمکرهٔ مغز را به هم وصل می‌کند؟'},
{id:'hippo',n:'هیپوکامپ',l:'Hippocampus',L:'deep',e:'مغز پیشین · لوب گیجگاهی',col:'#4ade80',sh:[P('M476 306C444 280 384 284 348 308C330 320 334 338 352 338',17)],c:[410,294],
 fn:'شکل‌گیری و تثبیت حافظهٔ رویدادی.',clin:'آسیب هیپوکامپ ← ناتوانی در ساختن خاطرات جدید؛ کسانی که مشکل حافظه دارند احتمالاً در هیپوکامپ مشکل دارند.',jump:T_ATLAS,conn:['amygdala','pfc'],q:'کدام ساختار خاطرات رویدادی را شکل می‌دهد و تثبیت می‌کند؟'},
{id:'amygdala',n:'آمیگدال',l:'Amygdala',L:'deep',e:'مغز پیشین',col:'#ff6b8b',sh:[['circle',{cx:333,cy:325,r:18}]],c:[333,325],
 fn:'پردازش اهمیت هیجانی و تهدید.',clin:'افراد بسیار مضطرب، با PTSD یا اختلال اضطراب فراگیر (GAD) که اضطرابشان را نمی‌توانند کنترل کنند و تحریک‌پذیرند، احتمالاً در آمیگدال مشکل دارند.',jump:T_ATLAS,conn:['hippo','pfc','hypothalamus'],q:'کدام ساختار اهمیت هیجانی و تهدید را پردازش می‌کند (اضطراب، PTSD)؟'},
{id:'insula',n:'قشر جزیره‌ای',l:'Insular cortex',L:'deep',e:'مغز پیشین · عمق شیار سیلویوس',col:'#f0abfc',sh:[E(298,252,28,20,-20)],c:[298,252],
 fn:'پردازش چشایی (جزوه: چشایی در قشر جزیره‌ای).',jump:T_SENSE,conn:['amygdala'],q:'کدام ناحیه چشایی را پردازش می‌کند؟'},
{id:'olfactory',n:'پیاز بویایی',l:'Olfactory bulb',L:'deep',e:'زیر لوب پیشانی',col:'#86efac',sh:[E(205,334,16,10)],c:[205,334],
 fn:'پردازش بویایی (جزوه: بویایی در پیاز بویایی).',jump:T_SENSE,conn:['amygdala'],q:'کدام ساختار بویایی را پردازش می‌کند؟'},
{id:'brainstem',n:'ساقهٔ مغز',l:'Brainstem',L:'deep',e:'مغز میانی و مغز پسین',col:'#cbd5e1',sh:[['path',{d:'M424 372L474 372C486 424 488 472 474 508L440 508C438 462 432 420 424 372Z'}]],c:[455,445],
 fn:'مغز میانی (تکتوم، تگمنتوم) و مغز پسین (پل مغزی و بصل‌النخاع).',jump:T_ATLAS,conn:['cerebellum','thalamus'],q:'کدام ساختار شامل مغز میانی و پسین (پل و بصل‌النخاع) است؟'}
];
const by=Object.fromEntries(R.map(r=>[r.id,r]));
R.forEach(r=>(r.conn||[]).forEach(t=>{const o=by[t];if(o){o.conn=o.conn||[];if(!o.conn.includes(r.id))o.conn.push(r.id)}}));
/* svg scaffolding */
const mk=(t,a,p)=>{const e=el(t,a,p);return e};
const defs=mk('defs',{},s);
defs.innerHTML=`<clipPath id="bmcc"><path d="${O}"/></clipPath><filter id="bmglow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter><radialGradient id="bmcx" cx="45%" cy="38%" r="70%"><stop offset="0" stop-color="#3a3f9a"/><stop offset="1" stop-color="#1a1d55"/></radialGradient><linearGradient id="bmcb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6b5a2e"/><stop offset="1" stop-color="#3a2f18"/></linearGradient>`;
const gD=mk('g',{class:'decor'},s);
mk('path',{d:'M424 372L474 372C486 424 488 472 474 508L440 508C438 462 432 420 424 372Z',fill:'#4a4f7a','fill-opacity':.55},gD);
const cb=mk('ellipse',{cx:588,cy:396,rx:96,ry:50,transform:'rotate(-12 588 396)',fill:'url(#bmcb)','fill-opacity':.7,stroke:'#ffc86166','stroke-width':2},gD);
for(let i=0;i<7;i++)mk('path',{d:`M${505+i*3} ${378+i*8}Q${588} ${370+i*10} ${672-i*2} ${366+i*6}`,fill:'none',stroke:'#ffc86144','stroke-width':1.5,transform:'rotate(-12 588 396)'},gD);
const gC=mk('g',{id:'bmCortex',style:'transition:opacity .4s'},s);
mk('path',{d:O,fill:'url(#bmcx)',stroke:'#8b93ff',['stroke-width']:3,'stroke-opacity':.8},gC);
const gS=mk('g',{'clip-path':'url(#bmcc)',class:'decor'},gC);
for(let i=0;i<16;i++){const x=130+(i%8)*72,y=95+Math.floor(i/8)*150+(i%3)*14;mk('path',{d:`M${x} ${y}q${26+(i%4)*7} ${-26+(i%5)*8} ${50} ${(i%3)*14-8}t${30} ${26}`,fill:'none',stroke:'#fff','stroke-opacity':.11,'stroke-width':2},gS)}
[['M402 56C388 120 368 185 335 240'],['M226 306C290 270 380 250 565 218'],['M612 84C600 130 575 180 562 220']].forEach(([d])=>mk('path',{d,fill:'none',stroke:'#fff','stroke-opacity':.3,'stroke-width':2.5,'stroke-dasharray':'2 6','stroke-linecap':'round'},gS));
const gL=mk('g',{'clip-path':'url(#bmcc)',style:'transition:opacity .4s'},s);
const gA=mk('g',{'clip-path':'url(#bmcc)'},s);
const gX=mk('g',{},s);const gK=mk('g',{},s);const gR=mk('g',{},s);const gT=mk('g',{},s);
R.forEach(r=>{
 const par=r.L==='lobes'&&r.clip?gL:r.clip?gA:gX;
 const g=mk('g',{class:'rg',tabindex:0,role:'button','aria-label':r.n,'data-id':r.id},par);r.g=g;
 r.sh.forEach(([t,a])=>{const at={...a};if(!at.transform)delete at.transform;const band=at.fill==='none';
  const e=mk(t,at,g);if(band){e.setAttribute('stroke',r.col);e.setAttribute('stroke-opacity',.55)}else{e.setAttribute('fill',r.col);e.setAttribute('fill-opacity',.42);e.setAttribute('stroke',r.col);e.setAttribute('stroke-opacity',.9);e.setAttribute('stroke-width',2)}});
 const tx=mk('text',{x:r.c[0],y:r.c[1]+5,class:'lbl'},gT);tx.textContent=r.n;r.t=tx;
 g.addEventListener('click',()=>pick(r.id));
 g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(r.id)}});
 g.addEventListener('pointerenter',e=>showTip(r,e));g.addEventListener('pointermove',e=>showTip(r,e));g.addEventListener('pointerleave',()=>tip.hidden=true);
});
/* legend + layer buttons */
$('#bmLegend').innerHTML='<span><i style="background:#7c5cff"></i>پیشانی</span><span><i style="background:#22d3ee"></i>آهیانه</span><span><i style="background:#5eead4"></i>گیجگاهی</span><span><i style="background:#ff6bb5"></i>پس‌سری</span>';
let layer='lobes',sel=null,quiz=null,q='';
const lb=$('#bmLayers');LAY.forEach(([k,n])=>{const b=document.createElement('button');b.className='btn';b.dataset.l=k;b.textContent=n;b.onclick=()=>{if(quiz)endQuiz();setLayer(k)};lb.appendChild(b)});
function showTip(r,e){if(quiz)return;const b=stage.getBoundingClientRect();tip.textContent=r.n;tip.hidden=false;tip.style.left=(e.clientX-b.left)+'px';tip.style.top=(e.clientY-b.top)+'px'}
function setLayer(k){layer=k;sel=null;$$('.btn',lb).forEach(b=>b.classList.toggle('on',b.dataset.l===k));
 R.forEach(r=>{const on=r.L===k,ctx=k==='areas'&&r.L==='lobes'&&r.clip;r.g.style.display=(on||ctx)?'':'none';r.g.style.pointerEvents=on?'':'none';r.t.style.display=on?'':'none';r.t.classList.remove('sel');r.g.classList.remove('sel','dim')});
 gL.style.opacity=k==='lobes'?1:k==='areas'?.2:0;gC.style.opacity=k==='deep'?.35:1;
 gK.innerHTML='';gR.innerHTML='';tip.hidden=true;qin.value='';q='';renderList();overview()}
function renderList(){list.innerHTML='';if(quiz)return;R.filter(r=>r.L===layer&&(!q||(r.n+r.l).toLowerCase().includes(q))).forEach(r=>{const b=document.createElement('button');b.innerHTML=`<i style="background:${r.col}"></i>${r.n}`;b.classList.toggle('on',sel===r.id);b.onclick=()=>pick(r.id);list.appendChild(b)})}
function overview(){if(quiz)return;const t={lobes:'چهار لوب قشر مغز و مخچه را ببین؛ روی هر کدام بزن.',areas:'ناحیه‌های کارکردی: گفتار، حرکت، حس، بینایی و شنوایی. روی هر کدام بزن تا پروندهٔ بالینی و ارتباط‌هایش را ببینی.',deep:'برش داخلی: ساختارهای زیرقشری و ساقه. جزوه می‌گوید دانشجویان علوم تربیتی باید همین‌ها را بشناسند، چون در کار با اضطراب و افسردگی شدید و اثر داروها به کار می‌آید.'}[layer];
 info.innerHTML=`<div class="tag"><span>${LN[layer]}</span></div><h4>یک ناحیه را انتخاب کن</h4><p>${t}</p><div class="note ok">نگاه امروز به مغز <b>کل‌نگر و شبکه‌ای</b> است (نوروپلاستیسیته)؛ خطوط چشمک‌زن همین ارتباط‌ها را نشان می‌دهند.</div>`}
function ripple(r){gR.innerHTML='';[0,.55].forEach(d=>{const c=mk('circle',{cx:r.c[0],cy:r.c[1],r:30,class:'rip',style:`animation-delay:${d}s;stroke:${r.col}`},gR)})}
function links(r){gK.innerHTML='';(r.conn||[]).map(id=>by[id]).filter(o=>o&&o.L===layer).forEach(o=>{const [x1,y1]=r.c,[x2,y2]=o.c,mx=(x1+x2)/2,my=(y1+y2)/2-Math.hypot(x2-x1,y2-y1)*.22;mk('path',{d:`M${x1} ${y1}Q${mx} ${my} ${x2} ${y2}`,class:'cn',style:`stroke:${o.col}`},gK)})}
function pick(id){const r=by[id];if(quiz){answer(id);return}
 sel=id;R.forEach(o=>{o.g.classList.toggle('sel',o.id===id);o.t.classList.toggle('sel',o.id===id)});ripple(r);links(r);renderList();tip.hidden=true;
 const rel=(r.conn||[]).map(x=>by[x]).filter(Boolean);
 info.innerHTML=`<div class="tag"><span>${LN[r.L]}</span><span>${r.e}</span></div><h4>${r.n}<small>${r.l}</small></h4><p>${r.fn}</p>${r.clin?`<div class="clin">🩺 ${r.clin}</div>`:''}${rel.length?`<div class="rel">ارتباط با:${rel.map(o=>`<button data-go="${o.id}">${o.n}</button>`).join('')}</div>`:''}<button class="btn jmp" data-j="${r.jump}">📖 بخش مرتبط در جزوه</button>`;
 $$('[data-go]',info).forEach(b=>b.onclick=()=>{const o=by[b.dataset.go];if(o.L!==layer)setLayer(o.L);pick(o.id)});
 $('.jmp',info).onclick=e=>jumpTo(e.target.dataset.j)}
function jumpTo(t){const d=$$('details.nt').find(x=>x.querySelector('summary').textContent.includes(t));if(!d)return;d.hidden=false;d.open=true;d.scrollIntoView({behavior:'smooth',block:'start'})}
qin.oninput=()=>{if(quiz)return;q=qin.value.trim().toLowerCase();R.forEach(r=>{const m=!q||(r.n+r.l).toLowerCase().includes(q);r.g.classList.toggle('dim',!m)});renderList()};
qin.addEventListener('keydown',e=>{if(e.key==='Enter'&&q){const m=R.find(r=>r.L===layer&&(r.n+r.l).toLowerCase().includes(q));if(m)pick(m.id)}});
/* quiz */
function startQuiz(){const pool=R.filter(r=>r.L===layer).sort(()=>Math.random()-.5).slice(0,8);quiz={pool,i:0,score:0,tries:0};s.classList.add('quiz');gK.innerHTML='';gR.innerHTML='';R.forEach(r=>r.g.classList.remove('sel','dim'));$('#bmQuiz').textContent='✕ خروج از آزمون';ask()}
function endQuiz(){quiz=null;s.classList.remove('quiz');$('#bmQuiz').textContent='🎯 حالت آزمون';R.forEach(r=>r.g.classList.remove('hit','miss'));renderList();overview()}
function ask(){const Q=quiz;if(Q.i>=Q.pool.length){const f=Q.score,n=Q.pool.length;info.innerHTML=`<div style="text-align:center"><div style="font-size:54px">${f>=n-1?'🏆':f>=n/2?'🎉':'💪'}</div><div class="ro">${fa(f)} / ${fa(n)}</div><p>${f>=n-1?'عالی! نقشهٔ مغز را خوب بلدی.':'یک بار دیگر لایه را مرور کن و دوباره امتحان کن.'}</p><button class="btn p" id="bmAgain">↺ دوباره</button></div>`;if(f>=n-1)confetti();$('#bmAgain').onclick=()=>{const l=layer;endQuiz();startQuiz()};return}
 Q.tries=0;const r=Q.pool[Q.i];info.innerHTML=`<div class="tag"><span>پرسش ${fa(Q.i+1)} از ${fa(Q.pool.length)}</span><span>امتیاز ${fa(Q.score)}</span></div><div class="bm-prog"><i style="width:${Q.i/Q.pool.length*100}%"></i></div><div class="bm-q">${r.q}</div><p style="color:var(--muted);font-size:13px">روی ناحیهٔ درست در نقشه بزن.</p>`}
function answer(id){const Q=quiz;if(!Q||Q.busy||Q.i>=Q.pool.length)return;const r=Q.pool[Q.i],g=by[id].g;
 if(id===r.id){if(Q.tries===0)Q.score++;g.classList.add('hit');Q.busy=1;setTimeout(()=>{g.classList.remove('hit');Q.i++;Q.busy=0;ask()},900)}
 else{Q.tries++;g.classList.remove('miss');void g.getBoundingClientRect();g.classList.add('miss');
  if(Q.tries>=2){Q.busy=1;r.g.classList.add('sel');ripple(r);info.insertAdjacentHTML('beforeend',`<div class="note warn">پاسخ درست: <b>${r.n}</b></div>`);setTimeout(()=>{r.g.classList.remove('sel');gR.innerHTML='';Q.i++;Q.busy=0;ask()},1800)}
  else info.insertAdjacentHTML('beforeend','<div class="note warn" id="bmw">نه، یک بار دیگر امتحان کن.</div>')}}
$('#bmQuiz').onclick=()=>{quiz?endQuiz():startQuiz()};
setLayer('lobes');
})();

/* stress events */
(()=>{const E=[['مرگ همسر',100],['طلاق',73],['جدایی از همسر (بدون طلاق رسمی)',65],['زندانی شدن',63],['مرگ یکی از اعضای نزدیک خانواده',63],['آسیب یا بیماری شخصی',53],['ازدواج',50],['اخراج از کار',47],['آشتی با همسر',45],['بازنشستگی',45],['تغییر در سلامت یکی از اعضای خانواده',44],['بارداری',40],['مشکلات جنسی',39],['اضافه شدن عضو جدید به خانواده',39],['تغییرات عمده در کسب‌وکار',39],['تغییر در وضعیت مالی',38],['مرگ یک دوست نزدیک',37],['تغییر رشتهٔ شغلی',36],['تغییر در میزان مشاجره با همسر',35],['گرفتن وام یا رهن بزرگ',31],['توقیف ملک یا وام',30],['تغییر در مسئولیت‌های شغلی',29],['ترک خانه توسط فرزند',29],['مشکل با خانوادهٔ همسر',29],['موفقیت فردی برجسته',28],['شروع یا توقف کار همسر',26],['شروع یا پایان تحصیل (قبولی در دانشگاه)',26],['تغییر در شرایط زندگی',25],['تغییر در عادت‌های شخصی',24],['مشکل با رئیس',23],['تغییر در ساعات یا شرایط کار',20],['تغییر محل سکونت',20],['تغییر مدرسه',20],['تغییر در تفریحات',19],['تغییر در فعالیت‌های مذهبی',19],['تغییر در فعالیت‌های اجتماعی',18],['گرفتن وام یا رهن کوچک',17],['تغییر در عادت‌های خواب',16],['تغییر در دفعات دورهمی‌های خانوادگی',15],['تغییر در عادت‌های غذایی',15],['تعطیلات',13],['کریسمس (تعطیلات سال نو)',12],['تخلفات جزئی از قانون',11]];
const box=$('#events');let sum=0;
E.forEach(([n,v])=>{const d=document.createElement('div');d.className='ev c4';d.innerHTML=`<span>${n}</span><em>${fa(v)}</em>`;d.onclick=()=>{d.classList.toggle('on');sum+=d.classList.contains('on')?v:-v;up()};box.appendChild(d)});
function up(){const p=Math.min(100,sum/300*100);$('#gaugeI').style.width=p+'%';$('#gaugeI').style.backgroundSize=$('#gaugeI').parentElement.offsetWidth+'px 100%';$('#gaugeN').textContent=fa(sum);const t=$('#gaugeT');t.textContent=sum===0?'هنوز رویدادی انتخاب نشده':sum<150?'خطر بیماری در آینده: کم (حدود ۳۰٪)':sum<300?'خطر بیماری در آینده: متوسط (حدود ۵۰٪)':'⚠️ ۳۰۰ یا بیشتر؛ خطر بالا (حدود ۸۰٪)';$('#gaugeI').parentElement.style.boxShadow=sum>=300?'0 0 22px var(--bad)':'none'}up()})();

/* ===== S4: neuron ===== */
(()=>{const s=$('#neuron'),inf=$('#neuInfo');let nt='exc',busy=false;
el('defs',{},s).innerHTML='<radialGradient id="ng"><stop offset="0" stop-color="#ffc861"/><stop offset="1" stop-color="#ff6bb5"/></radialGradient>';
for(let i=0;i<5;i++){el('path',{d:`M110 125Q70 ${40+i*40} 20 ${30+i*45}`,fill:'none',stroke:'var(--a2)','stroke-width':4,'stroke-linecap':'round'},s)}
el('line',{x1:160,y1:125,x2:430,y2:125,stroke:'var(--a2)','stroke-width':8,'stroke-linecap':'round'},s);
for(let x=200;x<420;x+=48)el('rect',{x,y:116,width:30,height:18,rx:9,fill:'#7c5cff'},s);
const soma=el('circle',{cx:135,cy:125,r:34,fill:'#22d3ee44',stroke:'var(--a2)','stroke-width':4},s);
el('ellipse',{cx:458,cy:125,rx:28,ry:24,fill:'var(--a2)'},s);
el('path',{d:'M570 40Q540 125 570 210',fill:'none',stroke:'var(--a3)','stroke-width':8,'stroke-linecap':'round'},s);
const soma2=el('circle',{cx:650,cy:125,r:46,fill:'#ff6bb544',stroke:'var(--a3)','stroke-width':4,style:'transition:.5s'},s);
const lb=(x,y,t)=>{const e=el('text',{x,y,'text-anchor':'middle','font-size':13,fill:'var(--muted)'},s);e.textContent=t};
lb(135,185,'جسم سلولی');lb(70,20,'دندریت‌ها');lb(320,90,'آکسون (میلین‌دار)');lb(515,215,'شکاف سیناپسی');lb(650,200,'نورون دوم');
const bolt=el('circle',{r:12,fill:'#ffc861',cx:-50,cy:125,style:'filter:drop-shadow(0 0 10px gold)'},s);
const vs=Array.from({length:10},()=>el('circle',{r:5,cx:-50,cy:125,style:'cx:-50px;cy:125px'},s));
$$('[data-nt]').forEach(b=>b.onclick=()=>{nt=b.dataset.nt;$$('[data-nt]').forEach(x=>x.classList.toggle('on',x===b))});
$('#fire').onclick=async()=>{if(busy)return;busy=true;css(soma2,{fill:'#ff6bb544',filter:'none'});
inf.textContent='⚡ پتانسیل عمل در حال حرکت روی آکسون…';css(soma,{fill:'#ffc861'});
for(let x=140;x<=440;x+=10){bolt.setAttribute('cx',x);await wait(RM?0:14)}
bolt.setAttribute('cx',-50);css(soma,{fill:'#22d3ee44'});inf.textContent=`وزیکول‌ها ${nt==='exc'?'گلوتامات':'گابا'} را در شکاف رها می‌کنند…`;
const col=nt==='exc'?'#4ade80':'#ff6b8b';
vs.forEach((v,i)=>{css(v,{transition:'none',opacity:1,fill:col,cx:'470px',cy:(110+Math.random()*30)+'px'})});reflow(s);
vs.forEach((v,i)=>{css(v,{transition:'cx 1.2s ease-in,cy 1.2s ease-in',cx:'575px',cy:(60+i*14)+'px'})});
await wait(RM?0:1300);vs.forEach(v=>css(v,{transition:'opacity .6s',opacity:0}));await wait(700);vs.forEach(v=>css(v,{transition:'none',cx:'-50px'}));
if(nt==='exc'){css(soma2,{fill:'#4ade80',filter:'drop-shadow(0 0 22px #4ade80)'});inf.innerHTML='✅ <b>تحریکی:</b> نورون دوم شلیک می‌کند و پیام ادامه می‌یابد.'}
else{css(soma2,{fill:'#ff6b8b66'});inf.innerHTML='⛔ <b>مهاری:</b> نورون دوم مهار می‌شود (اثر گابا؛ همین مسیر را بنزودیازپین‌ها تقویت می‌کنند).'}
busy=false}})();

/* waves */
(()=>{const cv=$('#wave'),cx=cv.getContext('2d'),B=[['دلتا',.5,4,2,'#7c5cff','خواب عمیق (بیشترین فعالیت در خواب عمیق)'],['تتا',4,8,6,'#22d3ee','خواب‌آلودگی، حافظه و کنترل شناختی'],['آلفا',8,13,10,'#5eead4','استراحت و پردازش حسی؛ استراحت شناختی (مثلاً مدیتیشن با چشمان بسته و آرامش)'],['بتا',13,30,20,'#ffc861','فعالیت شناختی و حرکتی؛ هنگام تمرکز («های‌بتا» حدود ۲۰ تا ۳۰ هرتز)'],['گاما','۳۰+','',40,'#ff6bb5','پردازش شناختی و یکپارچه‌سازی اطلاعات؛ پردازش‌های شناختی سطح بالا']];
let cur=2,mix=false;const bx=$('#waveBtns');
function mk(){bx.innerHTML='';B.forEach((b,i)=>{const e=document.createElement('button');e.className='btn'+(i===cur&&!mix?' on':'');e.textContent=b[0];e.onclick=()=>{cur=i;mix=false;mk();inf()};bx.appendChild(e)});const e=document.createElement('button');e.className='btn'+(mix?' on':'');e.textContent='ترکیب همه';e.onclick=()=>{mix=true;mk();inf()};bx.appendChild(e)}
function inf(){const b=B[cur];$('#waveInfo').innerHTML=mix?'EEG واقعی ترکیبی از همهٔ باندهاست.':`<b>${b[0]}</b> · ${b[2]===''?'بیش از ۳۰ هرتز':(typeof b[1]==='number'?fa(b[1])+' تا '+fa(b[2]):'')} هرتز — ${b[5]}`}
mk();inf();
const V=watch(cv);(function f(t){if(!V.on){requestAnimationFrame(f);return}const W=cv.width,H=cv.height;cx.clearRect(0,0,W,H);cx.strokeStyle='#8a8fc033';for(let y=0;y<H;y+=46){cx.beginPath();cx.moveTo(0,y);cx.lineTo(W,y);cx.stroke()}
const draw=(fr,c,A,off)=>{cx.beginPath();cx.strokeStyle=c;cx.lineWidth=3;cx.shadowColor=c;cx.shadowBlur=12;for(let x=0;x<=W;x+=3){const u=x/W,y=H/2+Math.sin((u*fr-t/1000*(fr/6))*Math.PI*2)*A+(off?Math.sin(u*70+t/400)*off:0);x?cx.lineTo(x,y):cx.moveTo(x,y)}cx.stroke();cx.shadowBlur=0};
if(mix)B.forEach((b,i)=>draw(b[3],b[4]+'bb',24,0));else draw(B[cur][3],B[cur][4],B[cur][3]>20?40:70,B[cur][3]>20?4:0);
if(!RM)requestAnimationFrame(f)})(0)})();

/* libet */
(()=>{const tl=$('#tl'),ln=$('i',tl),M=[[8,'T1','فعالیت مغز (≈ −۵۵۰ms)'],[58,'T2','تصمیم آگاهانه'],[88,'T3','حرکت']];const mk=M.map(([p,l,t])=>{const d=document.createElement('div');d.className='mk';d.style.right=p+'%';d.innerHTML=l+`<span>${t}</span>`;tl.appendChild(d);return d});
let busy=false;$('#libet').onclick=async()=>{if(busy)return;busy=true;mk.forEach(m=>m.classList.remove('lit'));ln.style.transition='none';ln.style.width='0';await wait(60);ln.style.transition='width 5s linear';ln.style.width='100%';
for(let i=0;i<3;i++){await wait(i===0?M[0][0]*50:(M[i][0]-M[i-1][0])*50);mk[i].classList.add('lit')}await wait(800);busy=false}})();

/* ===== S5: methods ===== */
(()=>{const D={'ساختاری':[['MRI','تصویر ساختار مغز؛ بدون تزریق'],['CT','تصویر ساختاری با پرتو ایکس']],'عملکردی':[['fMRI','فعالیت مغز از جریان خون'],['PET','نیاز به مادهٔ تزریقی'],['fNIRS','نزدیک فروسرخ؛ قابل حمل']],'ثبت فعالیت':[['EEG / QEEG','فعالیت الکتریکی با الکترود سطحی'],['MEG','میدان مغناطیسی ناشی از نورون‌ها'],['ERP','پتانسیل وابسته به رویداد؛ مناسب سنجش کودکان']],'تعدیل':[['rTMS','تحریک با کویل مغناطیسی'],['tDCS','تحریک با جریان مستقیم ضعیف']]};
const bx=$('#mBtns'),gr=$('#mGrid');function show(k){$$('.btn',bx).forEach(b=>b.classList.toggle('on',b.textContent===k));gr.innerHTML='';D[k].forEach(([a,b],i)=>{const d=document.createElement('div');d.className='card c4';d.style.cssText='animation:in .5s both;animation-delay:'+i*.1+'s';d.innerHTML=`<h3 style="color:var(--a2)">${a}</h3><p class="lead" style="margin:0">${b}</p>`;gr.appendChild(d)})}
Object.keys(D).forEach(k=>{const b=document.createElement('button');b.className='btn';b.textContent=k;b.onclick=()=>show(k);bx.appendChild(b)});show('ساختاری')})();

/* tms */
(()=>{const s=$('#tms'),T={dep:['<b>افسردگی:</b> تحریک پیشانی <b>چپ</b>. تأیید FDA: افسردگی، میگرن، اعتیاد.',130,'#4ade80'],anx:['<b>اضطراب:</b> مهار پیشانی <b>راست</b>.',290,'#ff6b8b']};
el('ellipse',{cx:210,cy:120,rx:150,ry:70,fill:'#7c5cff33',stroke:'var(--a1)','stroke-width':3},s);
const coil=el('g',{style:'transition:transform .8s'},s);el('circle',{r:26,fill:'none',stroke:'var(--a5)','stroke-width':6},coil);el('circle',{r:12,fill:'none',stroke:'var(--a5)','stroke-width':4},coil);
const rings=[0,1,2].map(()=>el('circle',{r:10,fill:'none','stroke-width':3,opacity:0},s));
let cur='dep',t0=0;const V=watch(s);function pos(k){coil.style.transform=`translate(${T[k][1]}px,36px)`;$('#tmsInfo').innerHTML=T[k][0]}
$$('[data-tm]').forEach(b=>b.onclick=()=>{cur=b.dataset.tm;$$('[data-tm]').forEach(x=>x.classList.toggle('on',x===b));pos(cur)});pos('dep');
(function f(t){if(!V.on){requestAnimationFrame(f);return}rings.forEach((r,i)=>{const p=((t/1200)+i/3)%1;r.setAttribute('cx',T[cur][1]);r.setAttribute('cy',66+p*40);r.setAttribute('r',10+p*34);r.setAttribute('stroke',T[cur][2]);r.setAttribute('opacity',1-p)});if(!RM)requestAnimationFrame(f)})(0)})();

/* opto */
(()=>{const s=$('#opto');const n=el('circle',{cx:380,cy:70,r:36,fill:'#ffffff22',stroke:'var(--muted)','stroke-width':4,style:'transition:.4s'},s);
const beam=el('polygon',{points:'120,70 330,45 330,95',fill:'#22d3ee',opacity:0,style:'transition:.4s'},s);const lamp=el('text',{x:90,y:85,'font-size':54,'text-anchor':'middle'},s);lamp.textContent='💡';
const st=el('text',{x:380,y:76,'text-anchor':'middle','font-size':14,'font-weight':800,fill:'var(--ink)'},s);st.textContent='خاموش';let on=false;
$('#optoB').onclick=()=>{on=!on;css(beam,{opacity:on?.7:0});css(n,{fill:on?'#ffc861':'#ffffff22',stroke:on?'#ffc861':'var(--muted)',filter:on?'drop-shadow(0 0 22px #ffc861)':'none'});st.textContent=on?'شلیک!':'خاموش';st.style.fill=on?'#3a2600':'var(--ink)'}})();

/* ===== S6: perception chain ===== */
(()=>{const S={'👂 شنوایی':['زنگ ساعت','ارتعاش هوا','الگوی فعالیت در گوش داخلی','«صدای زنگ»'],'👁️ بینایی':['یک درخت','نور بازتابیده','تصویر روی شبکیه','«درخت سبز»'],'✋ لامسه':['فنجان داغ','تماس/گرما','فعالیت گیرنده‌های پوست','«داغ بودن»']};
const L=['شیء خارجی (محرک دور)','رسانهٔ اطلاعاتی','محرک مجاور','شیء ادراکی'];const bx=$('#senseBtns'),ch=$('#chain');let tk=0;
async function show(k){const my=++tk;$$('.btn',bx).forEach(b=>b.classList.toggle('on',b.textContent===k));ch.innerHTML='';const ns=[];S[k].forEach((v,i)=>{const n=document.createElement('div');n.className='node';n.innerHTML=`<small>${L[i]}</small><b>${v}</b>`;ch.appendChild(n);ns.push(n);if(i<3){const a=document.createElement('div');a.className='arr';a.textContent='◀';ch.appendChild(a)}});
for(const n of ns){if(my!==tk)return;await wait(RM?0:550);n.classList.add('lit')}}
Object.keys(S).forEach(k=>{const b=document.createElement('button');b.className='btn';b.textContent=k;b.onclick=()=>show(k);bx.appendChild(b)});
const o=new IntersectionObserver(e=>{if(e[0].isIntersecting){show('👂 شنوایی');o.disconnect()}});o.observe(ch)})();

/* race */
(()=>{const s=$('#race');el('line',{x1:40,x2:400,y1:50,y2:50,stroke:'var(--line)','stroke-width':3,'stroke-dasharray':'6 6'},s);el('line',{x1:40,x2:400,y1:110,y2:110,stroke:'var(--line)','stroke-width':3,'stroke-dasharray':'6 6'},s);
[['⚡ نور',45],['🔊 صدا',105]].forEach(([t,y])=>{const e=el('text',{x:220,y:y-14,'text-anchor':'middle','font-size':13,fill:'var(--muted)'},s);e.textContent=t});
el('text',{x:410,y:60,'font-size':32},s).textContent='👂';el('text',{x:410,y:120,'font-size':32},s).textContent='👂';
const a=el('circle',{cx:40,cy:50,r:9,fill:'#ffc861',style:'filter:drop-shadow(0 0 8px gold)'},s),b=el('circle',{cx:40,cy:110,r:9,fill:'#22d3ee',style:'filter:drop-shadow(0 0 8px #22d3ee)'},s);let busy=false;
$('#raceB').onclick=()=>{if(busy)return;busy=true;css(a,{transition:'none',cx:'40px'});css(b,{transition:'none',cx:'40px'});reflow(s);css(a,{transition:'cx .15s linear',cx:'390px'});css(b,{transition:'cx 4s linear',cx:'390px'});setTimeout(()=>busy=false,4200)}})();

/* scramble */
(()=>{const t=$('#scr');let s=0;const A='I cdnuolt blveiee taht I cluod aulaclty uesdnatnrd waht I was rdanieg',B='I could not believe that I could actually understand what I was reading';$('#scrB').onclick=function(){s=!s;t.style.opacity=0;setTimeout(()=>{t.textContent=s?B:A;t.style.opacity=1;this.textContent=s?'نمایش متن به‌هم‌ریخته':'نمایش متن اصلی'},300)}})();

/* ponzo */
(()=>{const s=$('#ponzo');
const bg=el('rect',{x:0,y:0,width:600,height:300,fill:'#ffffff08',rx:14},s);
[[100,280,300,20],[500,280,300,20]].forEach(([a,b,c,d])=>el('line',{x1:a,y1:b,x2:c,y2:d,stroke:'var(--muted)','stroke-width':5,'stroke-linecap':'round'},s));
for(let y=70;y<=270;y+=40){const t=(280-y)/260,l=100+200*t,r=500-200*t;el('line',{x1:l,x2:r,y1:y,y2:y,stroke:'var(--line)','stroke-width':3},s)}
const top=el('rect',{x:255,y:92,width:90,height:16,rx:8,fill:'var(--a3)'},s),bot=el('rect',{x:255,y:222,width:90,height:16,rx:8,fill:'var(--a2)'},s);
const g=el('g',{style:'transition:.6s;opacity:0'},s);[255,345].forEach(x=>el('line',{x1:x,x2:x,y1:60,y2:262,stroke:'#fff','stroke-width':2,'stroke-dasharray':'5 4'},g));const lbl=el('text',{x:300,y:290,'text-anchor':'middle',fill:'var(--ink)','font-weight':800,'font-size':15},g);lbl.textContent='هر دو دقیقاً ۹۰ واحد!';
let on=false;$('#ponzoB').onclick=()=>{on=!on;g.style.opacity=on?1:0;$('#ponzoInfo').innerHTML=on?'✅ هم‌اندازه‌اند! ادراک ما تحت تأثیر <b>نشانه‌های عمق</b> و دانش بالا‌به‌پایین تغییر می‌کند. (یافته‌ها دربارهٔ رابطهٔ اندازهٔ قشر بینایی اولیه و این خطا متناقض است.)':'مغز خطوط همگرا را «عمق» تفسیر می‌کند؛ میلهٔ «دورتر» باید بزرگ‌تر باشد!';$('#ponzoB').textContent=on?'🙈 پنهان کردن':'📏 اندازه بگیر'}})();

/* kanizsa */
(()=>{const s=$('#kan');const V=[[200,50],[110,206],[290,206]],cxm=200,cym=154,R=40;
V.forEach(([x,y])=>{const a=Math.atan2(cym-y,cxm-x),p=(k)=>[x+R*Math.cos(a+k),y+R*Math.sin(a+k)],A=p(Math.PI/6),B=p(-Math.PI/6);
el('path',{d:`M${x} ${y}L${A[0]} ${A[1]}A${R} ${R} 0 1 1 ${B[0]} ${B[1]}Z`,fill:'#5b4bd8'},s)});
const edge=el('polygon',{points:V.map(v=>v.join(',')).join(' '),fill:'#ffffff14',stroke:'var(--a4)','stroke-width':3,'stroke-dasharray':'8 6',style:'transition:.6s;opacity:0'},s);
let on=false;$('#kanB').onclick=()=>{on=!on;edge.style.opacity=on?1:0;$('#kanB').textContent=on?'پنهان کردن':'نمایش مرز خیالی'}})();

/* asch */
(()=>{const lines=$('#aLines'),pp=$('#people'),ab=$('#aBtns'),inf=$('#aInfo');const R=['A','B','C'];let tr=0,conf=0,bus=false;
const TR=[{ref:60,opts:[40,60,80],c:1},{ref:70,opts:[70,100,50],c:0},{ref:55,opts:[85,45,55],c:2}];
function peopleInit(){pp.innerHTML='';['👤 نفر ۱','👤 نفر ۲','👤 نفر ۳','👤 نفر ۴'].forEach(n=>{const d=document.createElement('div');d.className='person';d.innerHTML=`<div class="av">${n.slice(0,2)}</div>${n.slice(3)}<div class="say"></div>`;pp.appendChild(d)});const m=document.createElement('div');m.className='person me';m.innerHTML='<div class="av">🙋</div>تو<div class="say" style="color:var(--a2)"></div>';pp.appendChild(m)}
async function round(){bus=true;const T=TR[tr];const wd=v=>`width:calc((100% - 70px)*${v/105})`;lines.innerHTML=`<div class="r"><span>مرجع</span><i style="${wd(T.ref)}"></i></div>`+T.opts.map((w,i)=>`<div><span>${R[i]}</span><i style="${wd(w)}"></i></div>`).join('');peopleInit();ab.innerHTML='';
const wrong=tr===0?T.c:(T.c+1)%3;inf.textContent=tr===0?'دور ۱ (کنترل): گروه درست جواب می‌دهد…':`دور ${fa(tr+1)}: گروه یک‌صدا جواب می‌دهد…`;
const says=$$('.say',pp);for(let i=0;i<4;i++){await wait(RM?0:800);says[i].textContent=R[wrong];says[i].classList.add('s')}
await wait(RM?0:500);inf.textContent='نوبت توست! کدام خط با مرجع هم‌اندازه است؟';R.forEach((r,i)=>{const b=document.createElement('button');b.className='btn p';b.textContent=r;b.onclick=()=>pick(i,wrong);ab.appendChild(b)});bus=false}
function pick(i,wrong){if(bus)return;const T=TR[tr];const s=$$('.say',pp)[4];s.textContent=R[i];s.classList.add('s');ab.innerHTML='';
const followed=tr>0&&i===wrong&&i!==T.c;if(followed)conf++;inf.innerHTML=i===T.c?'✅ پاسخ درست!':(followed?'⚠️ هم‌رنگی کردی!':'❌ پاسخ نادرست');tr++;
setTimeout(()=>{if(tr<3)round();else{inf.innerHTML=`پایان! در ${fa(2)} دور تحت فشار، <b>${fa(conf)}</b> بار هم‌رنگی کردی. در آزمایش اَش تا ۷۵٪ افراد دست‌کم یک بار هم‌رنگی کردند. <button class="btn p" id="aStart2">دوباره</button>`;$('#aStart2').onclick=start}},1400)}
function start(){tr=0;conf=0;round()}
$('#aStart').onclick=start;peopleInit()})();

/* ===== highlighter: select text in the notes to mark it; review everything in the side panel ===== */
(()=>{
const KEY='cogHL',COL=['#ffd95e','#4ade80','#ff6bb5','#22d3ee'],CN=['زرد','سبز','صورتی','آبی'];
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
const api={apply(nb,id){H.filter(h=>h.t===id).forEach(h=>wrap(nb,h))}};window.cogHL=api;(window.__pend||[]).forEach(([n,i])=>api.apply(n,i));window.__pend=[];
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
(()=>{let read={};try{read=JSON.parse(gt('cogRead')||'{}')}catch(e){}
/* notes are stored in <template>s and only built into the DOM when a topic is opened (keeps the page light) */
function mount(d){if($('.nb',d))return;const t=$('template.nbt',d);if(!t)return;const w=document.createElement('div');w.className='nb';w.appendChild(t.content.cloneNode(true));d.insertBefore(w,$('.nt-done',d));if(window.cogHL)cogHL.apply(w,d.id);else(window.__pend=window.__pend||[]).push([w,d.id])}
function txt(d){if(d.__t==null){const t=$('template.nbt',d),b=$('.nb',d);d.__t=norm($('summary',d).textContent+' '+(b?b.textContent:t?t.content.textContent:''))}return d.__t}
const norm=t=>t.replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/[‌ً-ْ]/g,' ').replace(/\s+/g,' ').toLowerCase();
$$('.nbook').forEach(bk=>{const nts=$$('details.nt',bk),cnt=$('.nb-cnt',bk),inp=$('input',bk);
const upd=()=>{cnt.textContent='مطالعه‌شده: '+fa(nts.filter(d=>d.classList.contains('read')).length)+' از '+fa(nts.length)};
nts.forEach(d=>{const id=d.id;if(read[id])d.classList.add('read');const b=$('.nt-done',d);b.textContent=d.classList.contains('read')?'✓ مطالعه شد':'علامت‌گذاری به‌عنوان مطالعه‌شده';
b.onclick=()=>{d.classList.toggle('read');read[id]=d.classList.contains('read')?1:0;sv('cogRead',JSON.stringify(read));b.textContent=d.classList.contains('read')?'✓ مطالعه شد':'علامت‌گذاری به‌عنوان مطالعه‌شده';upd()};
d.addEventListener('toggle',()=>{if(d.open)mount(d)})});upd();
$$('[data-ex]',bk).forEach(b=>b.onclick=()=>nts.forEach(d=>{if(!d.hidden)d.open=b.dataset.ex==='1'}));
inp.oninput=()=>{const q=norm(inp.value.trim());let n=0;nts.forEach(d=>{const m=!q||txt(d).includes(q);d.hidden=!m;if(m)n++;if(q.length>1&&m)d.open=true});
let e=$('.nb-empty',bk);if(!n){if(!e){e=document.createElement('div');e.className='nb-empty';e.textContent='نتیجه‌ای پیدا نشد.';bk.appendChild(e)}}else if(e)e.remove()}})
/* open topic when arriving via hash */
const go=()=>{const id=decodeURIComponent(location.hash.slice(1));if(!id)return;let t=document.getElementById(id);if(t&&t.matches('details.nt')){t.open=true;mount(t);setTimeout(()=>t.scrollIntoView({block:'start'}),50)}};go();addEventListener('hashchange',go)})();

﻿/* ===== S7: session 7 widgets ===== */
(()=>{
const mk=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.innerHTML=x;return e};
const btnRow=(box,items,cb)=>{box.innerHTML='';items.forEach((t,i)=>{const b=mk('button','btn',t);b.onclick=()=>{$$('.btn',box).forEach(x=>x.classList.toggle('on',x===b));cb(i)};box.appendChild(b)});const f=$('.btn',box);if(f)f.click()};
const gcol=()=>getComputedStyle(document.documentElement);

/* --- Gestalt --- */
(()=>{const s=$('#gzSvg'),bt=$('#gzBtns'),tx=$('#gzTxt'),tg=$('#gzTog');let k=0,on=true;
const A='#22d3ee',B='#ffc861',C='#ff6bb5';
const G=[
 {n:'مجاورت',t:'عناصری که به هم نزدیک‌اند، یک گروه ادراک می‌شوند: نقطه‌های دو دسته ← دو گروه.',d:o=>{for(let c=0;c<8;c++){const x=o?(c<4?70+c*24:230+(c-4)*24):60+c*40;for(let r=0;r<5;r++)el('circle',{cx:x,cy:40+r*36,r:9,fill:A},s)}}},
 {n:'شباهت',t:'عناصر هم‌شکل یا هم‌رنگ با هم گروه‌بندی می‌شوند: ردیف‌های دایره و مربع، ردیف‌های جدا دیده می‌شوند.',d:o=>{for(let r=0;r<5;r++)for(let c=0;c<8;c++){const sq=o?(r%2===1):((r*3+c*5)%7<3);const x=60+c*40,y=36+r*38;if(sq)el('rect',{x:x-9,y:y-9,width:18,height:18,fill:B},s);else el('circle',{cx:x,cy:y,r:10,fill:A},s)}}},
 {n:'ادامهٔ خوب',t:'خطوط و الگوها در امتداد طبیعی‌شان دیده می‌شوند: دو منحنی که هم را قطع می‌کنند، دو خط پیوسته‌اند نه چهار تکه.',d:o=>{const f=x=>110+60*Math.sin((x-60)/280*Math.PI*1.0)*0+ (x-60)*0;
  const p1=(x)=>190-110*Math.sin(((x-60)/280)*Math.PI)*0;void p1;
  const cv=(a,b,col)=>{let d='';for(let x=60;x<=340;x+=4){const t=(x-60)/280,y=a+(b-a)*(3*t*t-2*t*t*t);d+=(d?'L':'M')+x+' '+y}return d};
  const dd1=cv(40,180),dd2=cv(180,40);if(o){el('path',{d:dd1,fill:'none',stroke:A,'stroke-width':6,'stroke-linecap':'round'},s);el('path',{d:dd2,fill:'none',stroke:B,'stroke-width':6,'stroke-linecap':'round'},s)}
  else{const seg=(x1,x2,aa,bb,col)=>{let d='';for(let x=x1;x<=x2;x+=4){const t=(x-60)/280,y=aa+(bb-aa)*(3*t*t-2*t*t*t);d+=(d?'L':'M')+x+' '+y}el('path',{d,fill:'none',stroke:col,'stroke-width':6,'stroke-linecap':'round'},s)};
   seg(60,190,40,180,A);seg(206,340,40,180,C);seg(60,190,180,40,B);seg(206,340,180,40,'#5eead4')}}},
 {n:'بستن',t:'ذهن شکل‌های ناقص را کامل می‌کند: دایرهٔ بریده یا مثلث کانیژا، کامل دیده می‌شود.',d:o=>{
  el('path',{d:'M109.5 55.8 A55 55 0 1 1 90.5 55.8',fill:'none',stroke:'#cfd4ff','stroke-width':7,'stroke-linecap':'round'},s);
  if(o)el('circle',{cx:100,cy:110,r:55,fill:'#ffffff10',stroke:A,'stroke-width':2,'stroke-dasharray':'6 6'},s);
  [[270,50,230,150],[230,150,320,150],[320,150,270,50]].forEach(([a,b,c,d])=>{const L=Math.hypot(c-a,d-b),ux=(c-a)/L,uy=(d-b)/L;el('line',{x1:a+ux*18,y1:b+uy*18,x2:c-ux*18,y2:d-uy*18,stroke:'#cfd4ff','stroke-width':7,'stroke-linecap':'round'},s)});
  if(o)el('polygon',{points:'270,50 230,150 320,150',fill:'#ffffff10',stroke:A,'stroke-width':2,'stroke-dasharray':'6 6'},s)}}
];
function draw(){s.innerHTML='';G[k].d(on);tx.innerHTML='<b>'+G[k].n+':</b> '+G[k].t;tg.textContent=on?'✨ اصل را خاموش کن':'✨ اصل را روشن کن'}
btnRow(bt,G.map(x=>x.n),i=>{k=i;on=true;draw()});
tg.onclick=()=>{on=!on;draw()};
})();

/* --- Perception & action --- */
(()=>{const bx=$('#paBtns'),ch=$('#paChain'),er=$('#paErr'),nt=$('#paNote');let k=0,bad=false,tk=0;
const SC=[
 {n:'🪵 پریدن از جوب',s:['«عرض جوب چقدر است؟»','«می‌توانم بپرم»','پرش','فرود سالم ✅'],e:'اگر برآورد غلط باشد ← پا می‌شکند ❌'},
 {n:'🚗 سبقت در جاده',s:['سرعت جلویی + سرعت من + زمان رسیدن ماشین روبه‌رو','«سبقت می‌گیرم»','خروج از لاین','سبقت امن ✅'],e:'کوچک‌ترین خطای حدس ← برخورد با ماشین روبه‌رو ❌'},
 {n:'⚽ دریبل فوتبالیست',s:['حرکت حریف را پیش‌بینی می‌کند','تصمیم در لحظه','دریبل','حریف رد شد ✅'],e:'اگر غلط استنباط کند ← برخورد و آسیب ❌'}
];
const L=['ادراک','تصمیم','عمل','پیامد'];
async function show(){const my=++tk;ch.innerHTML='';const ns=[];SC[k].s.forEach((v,i)=>{const n=mk('div','node','<small>'+L[i]+'</small><b>'+(i===3&&bad?SC[k].e:v)+'</b>');if(i===3&&bad)n.style.borderColor='var(--bad)';ch.appendChild(n);ns.push(n);if(i<3)ch.appendChild(mk('div','arr','◀'))});
 for(const n of ns){if(my!==tk)return;await wait(500);n.classList.add('lit')}}
btnRow(bx,SC.map(x=>x.n),i=>{k=i;bad=false;er.textContent='⚠️ اگر ادراک خطا کند…';show()});
er.onclick=()=>{bad=!bad;er.textContent=bad?'↩︎ حالت درست':'⚠️ اگر ادراک خطا کند…';nt.textContent=bad?'خطای ادراک، سازگاری و حتی بقای ما را به هم می‌ریزد.':'ادراک در خدمت عمل است.';show()};
})();

/* --- Gibson vs Helmholtz --- */
(()=>{const bt=$('#gbBtns'),box=$('#gbBox');
const D=[['استنباط ناخودآگاه (هلمهولتز)',[['نوع پردازش','بالا به پایین'],['نقش مغز','دائم دربارهٔ محرک استنباط و قضاوت می‌کند'],['پرسش اصلی','محتمل‌ترین تفسیر این محرک چیست؟'],['پیوند با عمل','کمتر مورد توجه است'],['مثال','گربه‌ای که فقط سرش پیداست، کامل ادراک می‌شود']]],
['دیدگاه بوم‌شناختی (گیبسون)',[['نوع پردازش','تأکید بر اطلاعات مستقیم محیط'],['نقش مغز','نیازی به استنباط مداوم ندارد؛ اطلاعات محیط کافی است'],['پرسش اصلی','با این محیط چه کاری می‌توانم بکنم؟'],['پیوند با عمل','ادراک در خدمت عمل و رفتار هدف‌محور است'],['مثال','تصمیم برای پریدن از روی جوب یا سبقت گرفتن']]]];
btnRow(bt,D.map(x=>x[0]),i=>{box.innerHTML=D[i][1].map(([a,b])=>'<div class="pill" style="display:flex;gap:10px;justify-content:space-between"><b>'+a+'</b><span>'+b+'</span></div>').join('')});
const AF=[['🪑','صندلی','امکان نشستن را عرضه می‌کند'],['🪜','پله','امکان بالا رفتن را عرضه می‌کند'],['🪵','جوب','بسته به عرضش، امکان پریدن یا نپریدن را عرضه می‌کند']];
const af=$('#gbAff'),ms=$('#gbMsg');AF.forEach(([e,n,t])=>{const b=mk('button','btn',e+' '+n);b.onclick=()=>{ms.innerHTML='<b>'+n+'</b> '+t+' (Affordance؛ گیبسون ۱۹۷۹)'};af.appendChild(b)});
const rg=$('#gbRange'),w=$('#gbW'),j=$('#gbJump');rg.oninput=()=>{const v=+rg.value;w.textContent=fa(v);const ok=v<=80;j.className='note '+(ok?'ok':'warn');j.textContent=ok?'می‌توانم بپرم ✔':'نمی‌توانم بپرم ✖ (ادراکِ امکان، رفتار را هدایت می‌کند)'};
})();

/* --- cognitive error game --- */
(()=>{const st=$('#ceStmt'),op=$('#ceOpts'),inf=$('#ceInfo');
const ER=['تفکر همه یا هیچ','تعمیم افراطی','ذهن‌خوانی','پیشگویی منفی','فیلتر ذهنی','استدلال هیجانی','کلیشه','فاجعه‌سازی'];
const Qs=[['«هیچ شرکتی ما را استخدام نکرد.»',1,'از چند نمونهٔ محدود، قاعدهٔ کلی ساخته شده. راه حل: محدود کردن دامنهٔ ادعا.'],
['«فلانی حتماً دربارهٔ من بد فکر می‌کند.»',2,'گمان می‌کنیم افکار دیگران را می‌دانیم، شاید اصلاً چنین نباشد.'],
['«در مصاحبه رد می‌شوم؛ پس تمرین نمی‌کنم.»',3,'پیش‌بینی منفی بدون شواهد؛ کنار گذاشتن تمرین خودش شانس را کم می‌کند.'],
['«نقره گرفتم؟ هیچ نشدم، شکست خوردم!»',0,'نگاه صفر و صدی؛ کمال‌گرایی (نقره‌ای‌ها با «طلا» مقایسه می‌کنند).'],
['«خاله کتابم را بی‌اجازه برداشت؛ همه‌چیز خراب شد!»',7,'رویداد کوچک، فاجعه شده؛ در حالی که چند راه ساده دارد (خرید دوباره، تذکر).'],
['«مردم آن شهر همه متعصب‌اند.»',6,'نسبت دادن یک ویژگی به همهٔ اعضای یک گروه.'],
['«فقط همان یک ایراد را می‌بینم و بقیهٔ کارم دیده نمی‌شود.»',4,'تمرکز بر جزئی محدود و نادیده گرفتن بقیه.'],
['«قلبم تند می‌زند؛ پس حتماً اتفاق بدی می‌افتد.»',5,'احساس خود را دلیل درستی یک باور می‌دانیم.']];
let i=0,sc=0,order=[];
function next(){if(!order.length)order=Qs.map((_,k)=>k).sort(()=>Math.random()-.5);if(i>=Qs.length){st.textContent='نتیجه: '+fa(sc)+' از '+fa(Qs.length);op.innerHTML='';const b=mk('button','btn p','↺ دوباره');b.onclick=()=>{i=0;sc=0;order=[];next()};op.appendChild(b);inf.textContent=sc>=6?'عالی! خطاها را خوب تشخیص می‌دهی.':'یک دور دیگر بازی کن؛ تعریف‌ها را از جزوه مرور کن.';return}
 const q=Qs[order[i]];st.textContent=q[0];inf.textContent='پرسش '+fa(i+1)+' از '+fa(Qs.length);const ch=[q[1]];while(ch.length<4){const r=Math.floor(Math.random()*ER.length);if(!ch.includes(r))ch.push(r)}ch.sort(()=>Math.random()-.5);
 op.innerHTML='';ch.forEach(c=>{const b=mk('button','btn',ER[c]);b.onclick=()=>{$$('.btn',op).forEach(x=>x.disabled=true);const ok=c===q[1];if(ok)sc++;b.classList.add(ok?'p':'');b.style.borderColor=ok?'var(--good)':'var(--bad)';inf.innerHTML=(ok?'✅ درست! ':'❌ پاسخ درست: <b>'+ER[q[1]]+'</b>. ')+q[2];const nb=mk('button','btn p','بعدی ◀');nb.onclick=()=>{i++;next()};op.appendChild(nb)};op.appendChild(b)})}
next();})();

/* --- Illusion lab --- */
(()=>{const s=$('#ilSvg'),tb=$('#ilTabs'),cap=$('#ilCap'),rv=$('#ilRev'),pk=$('#ilPick');let k=0,shown=false;
const INK='#cfd4ff',AC='#22d3ee',GD='#ffc861';
const C=(a,t={})=>el(...a,s);void C;
const I=[
 {n:'ابینگهاوس',q:'کدام دایرهٔ مرکزی بزرگ‌تر است؟',t:'دایرهٔ مرکزی میان دایره‌های کوچک بزرگ‌تر دیده می‌شود.',r:'اندازهٔ دو دایرهٔ مرکزی یکی است.',d:()=>{const cs=[120,290];[[120,6,28,68,'#6d4df7'],[290,8,10,44,'#ff6bb5']].forEach(([cx,n,r,dist,col])=>{for(let a=0;a<n;a++){const t=a/n*Math.PI*2;el('circle',{cx:cx+dist*Math.cos(t),cy:120+dist*Math.sin(t),r,fill:col,opacity:.75},s)}});cs.forEach(cx=>el('circle',{cx,cy:120,r:26,fill:GD},s))},rev:()=>{[120,290].forEach(cx=>el('circle',{cx,cy:120,r:26,fill:'none',stroke:'#fff','stroke-width':2.5,'stroke-dasharray':'4 4'},s));const t=el('text',{x:200,y:228,'text-anchor':'middle','font-size':15,fill:'#fff'},s);t.textContent='هر دو دایره: قطر یکسان'}},
 {n:'عمودی–افقی',q:'کدام خط بلندتر است؟',t:'خط عمودی بلندتر از خط افقی دیده می‌شود.',r:'هر دو خط هم‌اندازه‌اند.',d:()=>{el('line',{x1:200,y1:30,x2:200,y2:190,stroke:INK,'stroke-width':8,'stroke-linecap':'round'},s);el('line',{x1:120,y1:190,x2:280,y2:190,stroke:INK,'stroke-width':8,'stroke-linecap':'round'},s)},rev:()=>{el('line',{x1:310,y1:30,x2:310,y2:190,stroke:AC,'stroke-width':4,'stroke-dasharray':'6 6'},s);el('line',{x1:60,y1:215,x2:220,y2:215,stroke:AC,'stroke-width':4,'stroke-dasharray':'6 6'},s);const t=el('text',{x:340,y:112,'font-size':14,fill:'#fff'},s);t.textContent='۱۶۰'}},
 {n:'پوگندورف',q:'کدام نقطه، ادامهٔ خط سمت چپ است؟',t:'پارهٔ اشتباه، ادامهٔ خط به نظر می‌رسد.',r:'ادامهٔ واقعی خط، پارهٔ دیگر است.',pick:['الف','ب','ج'],ans:1,d:()=>{el('rect',{x:170,y:30,width:60,height:180,fill:'#5b7fd6',opacity:.55},s);el('line',{x1:50,y1:190,x2:170,y2:125,stroke:INK,'stroke-width':5},s);el('line',{x1:230,y1:92.5,x2:350,y2:27.5,stroke:INK,'stroke-width':5},s);[['الف',70],['ب',92.5],['ج',115]].forEach(([l,y])=>{el('circle',{cx:238,cy:y,r:4,fill:GD},s);const t=el('text',{x:292,y:y+5,'font-size':13,fill:GD},s);t.textContent=l})},rev:()=>{el('line',{x1:170,y1:125,x2:230,y2:92.5,stroke:AC,'stroke-width':3,'stroke-dasharray':'6 5'},s)}},
 {n:'زولنر',q:'آیا چهار خط بلند موازی‌اند؟',t:'چهار خط بلند موازی‌اند، اما کج دیده می‌شوند.',r:'خط‌های بلند کاملاً موازی‌اند؛ خط‌های کوتاه توهم ایجاد می‌کنند.',d:()=>{[100,160,220,280].forEach((x,i)=>{el('line',{x1:x,y1:30,x2:x,y2:210,stroke:INK,'stroke-width':4},s);for(let y=40;y<=200;y+=20){const d=i%2?-1:1;el('line',{x1:x-14,y1:y-8*d,x2:x+14,y2:y+8*d,stroke:GD,'stroke-width':2.4,class:'zh'},s)}})},rev:()=>{$$('.zh',s).forEach(l=>{l.style.transition='opacity .6s';l.style.opacity='.08'});[100,160,220,280].forEach(x=>el('line',{x1:x,y1:30,x2:x,y2:210,stroke:AC,'stroke-width':2,'stroke-dasharray':'4 4'},s))}},
 {n:'دیوار کافه',q:'آیا خطوط افقی موازی‌اند؟',t:'خطوط افقی صاف‌اند، اما شیب‌دار به نظر می‌رسند.',r:'خطوط افقی کاملاً موازی‌اند.',d:()=>{const off=[0,20,40,20,0,20];for(let r=0;r<6;r++){const y=20+r*34;for(let c=-1;c<10;c++){if(c%2===0)el('rect',{x:40+c*40+off[r],y:y,width:40,height:32,fill:'#111'},s);else el('rect',{x:40+c*40+off[r],y:y,width:40,height:32,fill:'#eef0ff'},s)}el('line',{x1:20,y1:y+33,x2:380,y2:y+33,stroke:'#999','stroke-width':2},s)}},rev:()=>{for(let r=0;r<6;r++){const y=20+r*34+33;el('line',{x1:20,y1:y,x2:380,y2:y,stroke:AC,'stroke-width':1.6,'stroke-dasharray':'5 4'},s)}}},
 {n:'روبین',q:'چه می‌بینی: گلدان یا دو چهره؟',t:'برخی ابتدا دو چهره و برخی جام می‌بینند؛ شکل و زمینه جابه‌جا می‌شوند.',r:'محرک یکی است؛ تفسیر ذهن عوض می‌شود.',mode:true,d:(m)=>{el('rect',{x:70,y:15,width:260,height:210,fill:m?'#1a2146':'#6d4df7',rx:12},s);const L=[],R=[];for(let y=25;y<=215;y+=5){const w=((yy)=>{const v=22+42*Math.pow(Math.sin(Math.PI*(yy-25)/190),1.1);const g=(c,amp,sd)=>amp*Math.exp(-((yy-c)*(yy-c))/(2*sd*sd));return Math.max(14,v-g(90,13,5)-g(122,8,4)-g(135,7,4)-g(160,11,7)+g(106,5,4))})(y);L.push([200-w,y]);R.push([200+w,y])}const vase=L.concat(R.reverse()).map(p=>p.join(',')).join(' ');el('polygon',{points:vase,fill:m?GD:'#1a2146'},s)},rev:()=>{}},
 /* --- extra illusions --- */
 {n:'یاسترو',q:'کدام نوار بزرگ‌تر است؟',t:'نوار پایینی بزرگ‌تر دیده می‌شود.',r:'دو نوار کاملاً هم‌اندازه‌اند.',d:()=>{const sec=(cx,cy,r1,r2,a1,a2,fill,extra={})=>{const P=(r,a)=>[cx+r*Math.cos(a),cy+r*Math.sin(a)];const A=P(r2,a1),B=P(r2,a2),C=P(r1,a2),D=P(r1,a1);el('path',Object.assign({d:'M'+A.join(' ')+'A'+r2+' '+r2+' 0 0 1 '+B.join(' ')+'L'+C.join(' ')+'A'+r1+' '+r1+' 0 0 0 '+D.join(' ')+'Z',fill},extra),s)};const a1=-2.2,a2=-0.94;sec(200,330,170,225,a1,a2,'#ffc861');sec(200,395,170,225,a1,a2,'#6d9bff')},rev:()=>{const P=(r,a,cx,cy)=>[cx+r*Math.cos(a),cy+r*Math.sin(a)];const a1=-2.2,a2=-0.94;const A=P(225,a1,200,395),B=P(225,a2,200,395),C=P(170,a2,200,395),D=P(170,a1,200,395);const d='M'+A.join(' ')+'A225 225 0 0 1 '+B.join(' ')+'L'+C.join(' ')+'A170 170 0 0 0 '+D.join(' ')+'Z';const p=el('path',{d,fill:'none',stroke:'#fff','stroke-width':2.5,'stroke-dasharray':'5 4',style:'transition:transform 1.2s'},s);p.style.transform='translateY(0)';requestAnimationFrame(()=>requestAnimationFrame(()=>{p.style.transform='translateY(-65px)'}))}},
 {n:'شبکهٔ هرمان',q:'در تقاطع‌ها چه می‌بینی؟',t:'در تقاطع‌ها لکه‌های خاکستری دیده می‌شود.',r:'چنین لکه‌ای وجود ندارد؛ تقاطع‌ها سفیدند.',d:()=>{for(let r=0;r<4;r++)for(let c=0;c<5;c++)el('rect',{x:40+c*66,y:20+r*54,width:52,height:42,rx:4,fill:'#111'},s)},rev:()=>{for(let r=0;r<3;r++)for(let c=0;c<4;c++)el('circle',{cx:40+c*66+59,cy:20+r*54+48,r:7,fill:'none',stroke:AC,'stroke-width':2},s);const t=el('text',{x:200,y:236,'text-anchor':'middle','font-size':14,fill:'#fff'},s);t.textContent='تقاطع‌ها سفیدند'}},
 {n:'نوارهای ماخ',q:'کنار مرز نوارها چه می‌بینی؟',t:'کنار هر مرز، یک نوار روشن‌تر و تیره‌تر دیده می‌شود.',r:'هر نوار یکنواخت است؛ مغز مرزها را «تیزتر» می‌کند (بازداری جانبی).',d:()=>{const g=['#2b2b2b','#4a4a4a','#6a6a6a','#8a8a8a','#aaaaaa','#cacaca'];g.forEach((c,i)=>el('rect',{x:30+i*57,y:40,width:57,height:140,fill:c},s))},rev:()=>{let a='',b='';for(let i=0;i<6;i++){const y=215-i*24,x1=30+i*57,x2=x1+57;a+=(a?'L':'M')+x1+' '+y+'L'+x2+' '+y}el('path',{d:a,fill:'none',stroke:'#fff','stroke-width':2.5},s);for(let i=0;i<6;i++){const y=215-i*24,x1=30+i*57,x2=x1+57;const up=i>0?-7:0,dn=i<5?7:0;b+=(b?'L':'M')+x1+' '+(y+(i>0?up:0))+'Q'+(x1+28)+' '+y+' '+x2+' '+(y+(i<5?-dn:0))}el('path',{d:b,fill:'none',stroke:GD,'stroke-width':2.5,'stroke-dasharray':'5 4'},s);const t=el('text',{x:200,y:20,'text-anchor':'middle','font-size':13,fill:'#fff'},s);t.textContent='سفید = واقعی · زرد = دیده‌شده'}},
 {n:'مارپیچ فریزر',q:'آیا این یک مارپیچ است؟',t:'دایره‌ها مارپیچ دیده می‌شوند.',r:'دایره‌های هم‌مرکزند، نه مارپیچ.',d:()=>{[28,52,76,100].forEach(r=>{const n=Math.round(r/2.2);for(let i=0;i<n;i++){const a=i/n*Math.PI*2,x=200+r*Math.cos(a),y=120+r*Math.sin(a);el('rect',{x:x-9,y:y-3,width:18,height:6,rx:3,fill:i%2?'#cfd4ff':'#6d4df7',transform:'rotate('+((a*180/Math.PI)+90+38)+' '+x+' '+y+')'},s)}})},rev:()=>{[28,52,76,100].forEach(r=>el('circle',{cx:200,cy:120,r,fill:'none',stroke:AC,'stroke-width':2,'stroke-dasharray':'4 4'},s))}},
 {n:'خطای ماه',q:'کدام ماه بزرگ‌تر است؟',t:'ماهی که نزدیک افق است بزرگ‌تر دیده می‌شود.',r:'اندازهٔ ماه تغییری نکرده است؛ ذهن آن را هم‌سطح زمین می‌گذارد.',d:()=>{el('rect',{x:0,y:0,width:400,height:240,fill:'#0c1030'},s);[[110,150],[290,56]].forEach(([x,y])=>el('circle',{cx:x,cy:y,r:22,fill:'#ffe9a8'},s));el('path',{d:'M0 240V200l30-14 24 10 30-24 26 18 28-10 30 12 26-20 34 22 30-10 26 8 36-16 26 12 54-4V240Z',fill:'#05060f'},s)},rev:()=>{[[110,150],[290,56]].forEach(([x,y])=>el('circle',{cx:x,cy:y,r:22,fill:'none',stroke:'#fff','stroke-width':2,'stroke-dasharray':'4 3'},s));const t=el('text',{x:200,y:120,'text-anchor':'middle','font-size':14,fill:'#fff'},s);t.textContent='هر دو: قطر یکسان'}},
 {n:'تضاد روشنایی',q:'کدام مربع روشن‌تر است؟',t:'مربع روی زمینهٔ تیره روشن‌تر دیده می‌شود.',r:'رنگ و روشنایی هر دو مربع یکسان است.',d:()=>{el('rect',{x:20,y:30,width:170,height:180,fill:'#14161f'},s);el('rect',{x:210,y:30,width:170,height:180,fill:'#dfe3f5'},s);el('rect',{x:70,y:85,width:70,height:70,fill:'#8a8f9c'},s);el('rect',{x:260,y:85,width:70,height:70,fill:'#8a8f9c'},s)},rev:()=>{el('rect',{x:140,y:112,width:120,height:16,fill:'#8a8f9c'},s);const t=el('text',{x:200,y:232,'text-anchor':'middle','font-size':14,fill:'#fff'},s);t.textContent='همان رنگ، دو زمینه'}},
 {n:'مکعب نکر',q:'کدام وجه جلوی مکعب است؟',t:'دست‌کم دو تفسیر پایدار دارد و وجه جلویی جابه‌جا می‌شود.',r:'محرک یکی است؛ تغییر از ذهن می‌آید.',mode:true,d:(m)=>{const F=[120,80],B=[170,40],S=100;const sq=(o,fill,op)=>el('rect',{x:o[0],y:o[1]+40,width:S,height:S,fill,opacity:op,stroke:INK,'stroke-width':3},s);sq(m?F:B,'#6d4df7',.35);sq(m?B:F,'#ffc861',.3);[[0,0],[S,0],[0,S],[S,S]].forEach(([dx,dy])=>el('line',{x1:F[0]+dx,y1:F[1]+40+dy,x2:B[0]+dx,y2:B[1]+40+dy,stroke:INK,'stroke-width':3},s));[F,B].forEach(o=>el('rect',{x:o[0],y:o[1]+40,width:S,height:S,fill:'none',stroke:INK,'stroke-width':3},s))},rev:()=>{}}
];
let vmode=false;
function draw(){s.innerHTML='';shown=false;const it=I[k];it.d(vmode);cap.innerHTML='<b>'+it.q+'</b><br>'+it.t;pk.innerHTML='';
 if(it.pick){it.pick.forEach((p,i)=>{const b=mk('button','btn','نقطهٔ '+p);b.onclick=()=>{cap.innerHTML=(i===it.ans?'✅ درست حدس زدی! ':'❌ ')+'پاسخ درست: <b>ب</b>. '+it.t;it.rev();shown=true};pk.appendChild(b)})}
 rv.textContent=it.mode?'🔁 جابه‌جا کردن شکل و زمینه':'📏 حقیقت را نشان بده'}
rv.onclick=()=>{const it=I[k];if(it.mode){vmode=!vmode;draw();return}if(shown)return;shown=true;it.rev();cap.innerHTML='<b>حقیقت:</b> '+it.r}
btnRow(tb,I.map(x=>x.n),i=>{k=i;vmode=false;draw()});
})();

/* --- aggression approaches --- */
(()=>{const bt=$('#apBtns'),bx=$('#apBox');
const D=[['رفتاری','الگوهای نامناسبی که از پدر و مادر دیده و آموخته است.','تغییر الگوهای رفتاری آموخته‌شده'],['شناختی','موضوع را بد برداشت و پردازش کرده است.','اصلاح برداشت و آموزش راهبردهای تصمیم‌گیری'],['انسان‌گرا','موانعی سد راه پیشرفت او شده‌اند؛ مثلاً ترافیک و جامعهٔ پراسترس.','برداشتن موانع'],['زیستی (عصب‌شناختی)','بخشی از مغز درست کار نمی‌کند.','روش‌هایی مانند TMS و tDCS و نوروفیدبک؛ در گذشته دارو یا شوک'],['روان‌کاوی','علت در رویدادهای گذشته است.','هشیار کردن فرد نسبت به آن عامل']];
btnRow(bt,D.map(x=>x[0]),i=>{bx.innerHTML='<b>تبیین:</b> '+D[i][1]+'<br><b>راه درمان:</b> '+D[i][2]});})();

/* --- play: 70% --- */
(()=>{const kb=$('#plKids'),rg=$('#plRange'),inf=$('#plInfo');for(let i=0;i<20;i++){kb.appendChild(mk('span','kid','🧒'))}
const ks=$$('.kid',kb);function up(){const n=Math.round(+rg.value/100*14);ks.forEach((e,i)=>{e.style.opacity=i<n?'.12':'1';e.style.filter=i<n?'grayscale(1)':'none'});inf.innerHTML=n===0?'همهٔ کودکان بازی می‌کنند.':n<14?'بازی‌ها قاعده‌دار می‌شوند؛ '+fa(Math.round(n/20*100))+'٪ کنار کشیده‌اند…':'<b>حدود ۷۰٪</b> کودکان با ورود به نوجوانی (از کلاس چهارم و پنجم) از بازی کنار می‌کشند؛ این افت در همهٔ دنیا دیده می‌شود.'}
rg.oninput=up;up()})();

/* --- social trajectory --- */
(()=>{const bt=$('#soBtns'),sc=$('#soScene'),inf=$('#soInfo');
const D=[['انفرادی',()=>'<div class="kc"><span>🧒</span><span>🧸</span></div>','هر کودک به‌تنهایی بازی می‌کند.'],
['موازی',()=>'<div class="kc"><span>🧒</span><span>🧸</span><em class="bub">عروسکم داره شیر می‌خوره!</em></div><div class="kc"><span>🧒</span><span>🎨</span><em class="bub">نقاشی من قشنگه!</em></div>','کودکان کنار هم‌اند، اما هر کس بازی خودش را می‌کند؛ گفتارشان هم «خودمحورانه» است: هر کس دربارهٔ چیز خودش حرف می‌زند.'],
['گروهی',()=>'<div class="kc"><span>🧒</span><span>⚽</span><span>🧒</span><span>🧒</span></div><div class="kc"><em class="bub">پاس بده!</em><em class="bub">من دفاع می‌کنم!</em></div>','همکاری، تعامل، تأثیرگذاری و تأثیرپذیری.']];
btnRow(bt,D.map(x=>x[0]),i=>{sc.innerHTML=D[i][1]();inf.textContent=D[i][2]});})();

/* --- classic theories flip --- */
(()=>{const g=$('#thGrid');const T=[['اسپنسر','انرژی اضافی','پس از کار روزانه مقداری انرژی می‌ماند؛ آن را در بازی و ورزش مصرف می‌کنیم.'],['استنلی هال','تکرار تاریخ (بازپیمایی)','بازی می‌کنیم تا با زندگی گذشتگان آشنا شویم؛ مثلاً بازسازی تیر و کمان.'],['کارل گروس','پیش‌تمرین','بازی تمرین نقش‌های آینده است: عروسک، پلیس، معلم، بقال، نجار… اگر کودکی دائم یک بازی کند، شاید آن شغل مناسبش باشد.'],['ژان پیاژه','غلبهٔ درون‌سازی','درون‌سازی غالب = بازی؛ برون‌سازی غالب = تقلید؛ تعادل = رشد شناختی.'],['موریتس لازاروس','استراحت و رفع خستگی','بازی انرژی ازدست‌رفتهٔ روز را بازمی‌گرداند؛ برخلاف اسپنسر.']];
T.forEach(([a,b,c])=>{const d=mk('div','flip');d.style.height='210px';d.tabIndex=0;d.innerHTML='<div class="fi"><div class="f"><b>'+a+'</b><span>'+b+'</span></div><div class="b">'+c+'</div></div>';d.onclick=()=>d.classList.toggle('fl');d.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();d.classList.toggle('fl')}};g.appendChild(d)});
$$('.flip[tabindex]',$('#s7')).forEach(d=>{if(d.__b)return;d.__b=1;d.onclick=()=>d.classList.toggle('fl');d.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();d.classList.toggle('fl')}}})})();

/* --- Piaget --- */
(()=>{const bt=$('#pgBtns'),bx=$('#pgBox'),rg=$('#pgRange'),inf=$('#pgInfo');
const D=[['🍼 تمرینی (حسی‌حرکتی)','تولد تا حدود ۲ سالگی: مکیدن انگشت، حرکت دادن اشیا، تشخیص هدف و وسیله.'],['🐴 رمزی / تخیلی (نمادین)','از حدود ۲٫۵ تا ۳ سالگی: چوب به جای اسب، بشقاب به جای فرمان؛ ساعت‌ها گفت‌وگو با تصاویر ذهنی (پدیده‌ای عادی).'],['📏 قاعده‌دار','از ورود به مدرسه (حدود ۷ سالگی): لی‌لی، وسطی، گرگم به هوا.']];
btnRow(bt,D.map(x=>x[0]),i=>{bx.innerHTML='<b>'+D[i][0]+'</b><br>'+D[i][1]});
function up(){const v=+rg.value;inf.innerHTML=v>25?'<b>درون‌سازی غالب ← بازی</b> (ملاک پیاژه برای بازی)':v<-25?'<b>برون‌سازی غالب ← تقلید</b>':'<b>تعادل ← رشد شناختی</b>'}rg.oninput=up;up()})();

/* --- virtual vs real --- */
(()=>{const bt=$('#vrBtns'),bx=$('#vrBox'),rd=$('#vrRide'),ms=$('#vrMsg');
const D=[['🧪 آزمایشگاه شیمی','در آزمایشگاه مجازی کاری با ماده‌ها نداری؛ در دنیای واقعی دو ماده را مخلوط می‌کنی و واکنش رخ می‌دهد.'],['⚠️ بازی رایانه‌ای','تحرک ندارد، به انگشتان و چشم آسیب می‌زند و اعتیاد ایجاد می‌کند؛ بستری حدود ۲۰ روز و هزینهٔ ۱۴ تا ۳۰ هزار دلار در برخی مراکز.'],['🧠 ادعای نرم‌افزارها','ادعای افزایش دقت و تمرکز با بازی رایانه‌ای، با کارکرد بازی در دنیای واقعی قابل مقایسه نیست.']];
btnRow(bt,D.map(x=>x[0]),i=>{bx.innerHTML='<b>'+D[i][0]+':</b> '+D[i][1]});
rd.onclick=()=>{ms.innerHTML='🚗 «با من می‌آیی؟» — هیچ‌کس به خاطر نمرهٔ صفر شما در شبیه‌ساز حاضر نیست با شما رانندگی یا پرواز کند. ابزارها اثرگذارند (تا ۹۰٪ کاهش خطا)، اما عوارض جانبی‌شان را هم باید دید.'}})();

/* --- afterimage --- */
(()=>{const sq=$('#aiSq'),b=$('#aiGo'),inf=$('#aiInfo');let run=false;
function reset(){sq.style.background='#ff3b6b';sq.classList.remove('gone');sq.innerHTML='<i></i>';inf.textContent='به نقطهٔ سفید وسط مربع خیره شو و سرت را حرکت نده.'}
reset();
b.onclick=async()=>{if(run)return;run=true;reset();b.disabled=true;for(let t=20;t>0;t--){inf.innerHTML='خیره بمان… <b>'+fa(t)+'</b> ثانیه';await wait(1000)}
 sq.style.background='#e9ecff';inf.innerHTML='حالا به همین صفحهٔ روشن نگاه کن و پلک بزن: <b>تصویر مربعی پس‌ظاهری</b> می‌بینی؛ محرک ثابت است، تصویر از سیستم بینایی توست.';b.disabled=false;b.textContent='↺ دوباره';run=false}})();

/* --- local games --- */
(()=>{const bt=$('#lgBtns'),bx=$('#lgBox');
const D=[['یه قل دو قل / اشیش','در برخی مناطق «اشیش» نامیده می‌شود: پنج سنگ را از زمین جمع می‌کنند.'],['وسطی','از بازی‌های قاعده‌دار (از ورود به مدرسه، حدود ۷ سالگی).'],['گرگم به هوا','در یک روایت، توپی را بالا می‌انداختند، همه فرار می‌کردند و گرگ با زدن توپ به هر کس، او را گرگ بعدی می‌کرد؛ بازی قاعده‌دار.'],['لی‌لی و کلاغ‌پر','با چهارخانه‌ها و سنگ؛ لی‌لی از بازی‌های قاعده‌دار است.'],['خروس‌جنگی','بازیکن روی یک پا می‌ایستد و با دست‌های بسته باید حریف را بزند. به گفتهٔ استاد، غیرمستقیم آمادگی دفاع در شرایطی را ایجاد می‌کرد که فرد دفاع کاملی ندارد (در گذشته حملهٔ دزدان و راهزنان رایج بود؛ امروز مثلاً با هک کردن به ما زور می‌گویند).']];
btnRow(bt,D.map(x=>x[0]),i=>{bx.innerHTML='<b>'+D[i][0]+':</b> '+D[i][1]})})();

/* --- gender & culture --- */
(()=>{const bt=$('#gcBtns'),bx=$('#gcBox');
const D=[['👧 جنسیت: دخترها','معمولاً تا ۸ تا ۱۰ سالگی با عروسک بازی می‌کنند: شیر دادن، نوازش، خواباندن و بیدار کردن؛ این بازی‌ها نقشی را برایشان تعریف می‌کند.'],['👦 جنسیت: پسرها','بیشتر فعالیت‌های ورزشی و نیازمند عضلانی قوی: توپ‌بازی، دویدن و کشتی گرفتن.'],['🎌 فرهنگ: ژاپن','کودکان ژاپنی فعالیت‌های غیررسمی گروهی را ترجیح می‌دهند.'],['🗽 فرهنگ: آمریکا','کودکان آمریکایی بیشتر برای بازی‌های تیمی، رقابتی و مهیج آماده می‌شوند.'],['🇮🇷 فرهنگ: ایران','هر منطقه ممکن است بازی محلی خودش را داشته باشد؛ همان بازی ده‌ها هدف دارد.']];
btnRow(bt,D.map(x=>x[0]),i=>{bx.innerHTML=D[i][1]+(i<2?'<br><small style="color:var(--muted)">این اثر تا حدی فرهنگی و قابل تغییر است؛ نقش‌ها بسیار تغییر کرده و تفاوت رکوردهای ورزشی زنان و مردان هم کمتر می‌شود.</small>':'')})})();

/* --- Dr. Ganji --- */
(()=>{const box=$('#gjBox'),go=$('#gjGo');
const S=[['🎓 دیپلم','با معدلی بسیار پایین و با دشواری'],['📚 کارشناسی ادبیات فرانسه','معدل ۱۳٫۸۰؛ برای کارشناسی ارشد ۱۴ لازم بود'],['🔁 بارها شکست و مردودی','اما رها نکرد'],['🏛️ استاد و رئیس دانشکده','سال‌ها ریاست یک دانشکدهٔ روان‌شناسی']];
async function run(){go.disabled=true;box.innerHTML='';const ns=S.map(([t,d])=>{const n=mk('div','node','<small>'+t+'</small><b>'+d+'</b>');n.style.minWidth='170px';box.appendChild(n);return n});for(const n of ns){await wait(650);n.classList.add('lit')}go.disabled=false}
box.style.display='flex';box.style.flexWrap='wrap';box.style.gap='10px';go.onclick=run;
const o=new IntersectionObserver(e=>{if(e[0].isIntersecting){run();o.disconnect()}});o.observe(box)})();

/* --- overgeneralization --- */
(()=>{const rg=$('#ogRange'),n=$('#ogN'),msg=$('#ogMsg'),b=$('#ogHit');let hit=false;
function up(){n.textContent=fa(rg.value);if(hit){msg.className='note ok';msg.innerHTML='✅ یک شرکت استخدام کرد؛ «هیچ شرکتی» دیگر درست نیست. <b>تعمیم افراطی شکست.</b>'}else{msg.className='note warn';msg.innerHTML='«هیچ شرکتی ما را استخدام نکرد.» — تو فقط برای <b>'+fa(rg.value)+'</b> شرکت درخواست فرستاده‌ای. راه جلوگیری: <b>دامنهٔ ادعا را محدود کن</b> («آن '+fa(rg.value)+' شرکت…»).'}}
rg.oninput=up;b.onclick=()=>{hit=!hit;b.textContent=hit?'↩︎ برگرد':'🏢 یک شرکت استخدامم کرد!';up()};up()})();

/* --- catastrophizing --- */
(()=>{const m=$('#ctMeter'),sol=$('#ctSol'),b=$('#ctGo'),inf=$('#ctInfo');let shown=false;
function up(){m.style.width=shown?'18%':'100%';m.style.background=shown?'var(--good)':'var(--bad)';sol.style.display=shown?'flex':'none';inf.textContent=shown?'راه‌حل‌های ساده را دیدیم: ذهن فاجعه‌ساز فقط آن‌ها را نمی‌دید.':'«خاله کتاب زبانم را بی‌اجازه برداشت؛ همه‌چیز تمام شد!»';b.textContent=shown?'↩︎ برگرد':'💡 راه‌حل‌های ساده را نشان بده'}
b.onclick=()=>{shown=!shown;up()};up()})();
})();



/* ===== Review: cards ===== */
const CARDS=[['پنج علم برتر','نانو، بیو، کامپیوتر، فضایی، علوم شناختی'],['دوران طلایی','هزار روز نخست: بارداری تا پایان ۲ سالگی'],['هرس سیناپسی','حذف انتخابی اتصال‌های بی‌استفاده تا حدود ۱۵ سالگی'],['شبیه‌سازی فرایندی','تصور مراحل رسیدن به هدف؛ مؤثرتر از برآیندی'],['تعریف نیسر','پردازش درون‌داد حسی؛ ۴ حوزه: ادراک، توجه، حافظه، زبان'],['بروکا / ورنیکه','تولید گفتار (پیشانی چپ) / درک زبان (گیجگاهی چپ)'],['آستانهٔ استرس','حدود ۳۰۰ واحد در سال؛ رویدادهای مثبت هم فشارزا هستند'],['باندهای مغزی','دلتا ۰٫۵–۴ · تتا ۴–۸ · آلفا ۸–۱۳ · بتا ۱۳–۳۰ · گاما +۳۰ هرتز'],['QEEG','EEG کمّی‌شده؛ کمک تشخیصی؛ FDA فقط برای ADHD'],['محرک مجاور','بازنمایی شیء خارجی در نظام حسی؛ مغز همین را پردازش می‌کند'],['بالا‌به‌پایین','ادراک با دانش و انتظار؛ منشأ بیشتر خطاهای ادراکی'],['شریف و اَش','تأثیر گروه بر داوری ادراکی؛ تا ۷۵٪ دست‌کم یک‌بار هم‌رنگی'],['اصول گشتالت','مجاورت، شباهت، ادامهٔ خوب، بستن (+ شکل و زمینه)'],['ادراک و عمل','ادراک در خدمت عمل؛ خطا هنگام پریدن، سبقت یا دریبل = خطر'],['گیبسون','اطلاعات محیط کافی است؛ Affordance = امکان عمل'],['شناختی یا ادراکی؟','خطای شناختی با آموزش قابل تغییر؛ خطای حسی بیشتر وابسته به مغز'],['تعمیم افراطی','«همیشه / هیچ‌وقت / همه» از یک یا چند نمونه؛ راه‌حل: محدود کردن دامنه'],['تعریف بازی','فعالیت اختیاری، بدون اجبار و بدون هدف خاص؛ ابراز وجود بدون ترس'],['افت بازی','حدود ۷۰٪ کودکان با ورود به نوجوانی؛ بازی قاعده‌دار و برد و باخت'],['پنج نظریهٔ بازی','اسپنسر · هال · گروس · پیاژه · لازاروس'],['طبقه‌بندی پیاژه','تمرینی (تا ۲ سال) · رمزی (۲٫۵–۳) · قاعده‌دار (حدود ۷)'],['سیر اجتماعی بازی','انفرادی ← موازی (گفتار خودمحورانه) ← گروهی']];
const dk=$('#deck');CARDS.forEach(([a,b],i)=>{const d=document.createElement('div');d.className='flip';d.style.height='150px';d.tabIndex=0;d.innerHTML=`<div class="fi"><div class="f"><b>${a}</b><span>بچرخان ↻</span></div><div class="b">${b}</div></div>`;d.onclick=()=>d.classList.toggle('fl');d.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();d.classList.toggle('fl')}};dk.appendChild(d)});

/* quiz */
const Q=[['IQ حدود ۹۵٪ دانش‌آموزان یک کلاس عادی در چه دامنه‌ای است؟',['۸۵ تا ۱۱۵','۷۰ تا ۱۳۰','۵۵ تا ۱۴۵','۹۰ تا ۱۱۰'],1],
['در دیدگاه بلوم، آموزش یکسان برای همه چه نتیجه‌ای می‌دهد؟',['منحنی پیشرفت نرمال و همبستگی ≈ ۰٫۹۰','چولگی منفی','همبستگی صفر','پیشرفت برابر برای همه'],0],
['آموزش جبرانی چه می‌کند؟',['منحنی نرمال را تثبیت می‌کند','چولگی منفی و همبستگی نزدیک به صفر','هوش را بالا می‌برد','تفاوت‌ها را بیشتر می‌کند'],1],
['یادگیری «در انتظار تجربه» یعنی:',['وابسته به تجربهٔ فردی','آمادگی زیستی برای تجربه‌های همگانی گونه','یادگیری فقط در بزرگسالی','حفظ طوطی‌وار'],1],
['کدام شبیه‌سازی ذهنی مؤثرتر است؟',['برآیندی','فرایندی (و ترکیب هر دو بیشترین اثر)','هیچ‌کدام','فقط دیداری'],1],
['نیسر کدام چهار حوزه را نام می‌برد؟',['ادراک، توجه، حافظه، زبان','حافظه، زبان، تصمیم‌گیری، مغز','ادراک، یادگیری، انگیزه، هیجان','توجه، حافظه، هوش، شخصیت'],0],
['آسیب به ناحیهٔ بروکا چه مشکلی ایجاد می‌کند؟',['اختلال درک زبان','اختلال تولید گفتار','فراموشی کامل','نابینایی'],1],
['آستانهٔ خطر در مقیاس رویدادهای فشارزا حدوداً چقدر است؟',['۱۰۰ واحد','۳۰۰ واحد در سال','۱۰۰۰ واحد','۵۰ واحد'],1],
['موج آلفا چه بسامدی دارد و مربوط به چیست؟',['۰٫۵–۴ هرتز؛ خواب عمیق','۸–۱۳ هرتز؛ آرامش با چشم بسته','۱۳–۳۰ هرتز؛ تفکر فعال','بیش از ۳۰ هرتز'],1],
['QEEG برای کدام اختلال تأیید FDA دارد؟',['افسردگی','ADHD','اضطراب','اوتیسم'],1],
['مغز کدام را پردازش می‌کند؟',['شیء خارجی (محرک دور)','محرک مجاور','فقط رسانهٔ اطلاعاتی','هیچ‌کدام'],1],
['منشأ بیشتر خطاهای ادراکی کدام پردازش است؟',['پایین به بالا','بالا به پایین','هیچ‌کدام','فقط حسی'],1],["رویکرد گشتالت در پردازش اطلاعات چه نوعی است؟",["پایین به بالا","بالا به پایین (مفهوم‌محور)","فقط حسی","هیچ‌کدام"],1],["رویکرد ادراک و عمل بر چه چیزی تأکید دارد؟",["ادراک برای چیست و چگونه به عمل پیوند می‌خورد","فقط شیوهٔ نورپردازی","حافظهٔ بلندمدت","هوش هیجانی"],0],["دیدگاه گیبسون دربارهٔ نقش مغز در ادراک چیست؟",["مغز دائم استنباط می‌کند","اطلاعات محیط کافی است و نیازی به استنباط دائم نیست","مغز فقط حافظه است","ادراک ربطی به عمل ندارد"],1],["«هیچ شرکتی ما را استخدام نکرد» نمونهٔ کدام خطاست؟",["تعمیم افراطی","ذهن‌خوانی","فاجعه‌سازی","کلیشه"],0],["به گفتهٔ استاد، حدود چند درصد کودکان با ورود به نوجوانی از بازی کنار می‌کشند؟",["۲۰٪","۵۰٪","۷۰٪","۹۰٪"],2],["ملاک پیاژه برای «بازی» کدام است؟",["غلبهٔ برون‌سازی","غلبهٔ درون‌سازی","تعادل کامل","نبود قاعده"],1]];
(()=>{const box=$('#quiz'),qb=$('#qb');let i=0,sc=0;
function render(){if(i>=Q.length){end();return}qb.style.width=i/Q.length*100+'%';const[q,o0,a0]=Q[i];const ord=o0.map((_,k)=>k).sort(()=>Math.random()-.5),o=ord.map(k=>o0[k]),a=ord.indexOf(a0);box.innerHTML=`<div class="q on"><small style="color:var(--a2)">پرسش ${fa(i+1)} از ${fa(Q.length)}</small><h3 style="margin:6px 0 10px">${q}</h3>${o.map((t,k)=>`<button class="opt" data-k="${k}">${t}</button>`).join('')}</div>`;$$('.opt',box).forEach(b=>b.onclick=()=>{const k=+b.dataset.k;$$('.opt',box).forEach(x=>x.disabled=true);$$('.opt',box)[a].classList.add('ok');if(k===a)sc++;else b.classList.add('no');setTimeout(()=>{i++;render()},1100)})}
function end(){qb.style.width='100%';const best=Math.max(+(gt('cogBest')||0),sc);sv('cogBest',best);box.innerHTML=`<div style="text-align:center;padding:20px"><div style="font-size:70px">${sc>=10?'🏆':sc>=7?'🎉':'💪'}</div><div class="ro" style="font-size:48px">${fa(sc)} / ${fa(Q.length)}</div><p style="color:var(--muted)">${sc>=10?'عالی! مسلط هستی.':sc>=7?'خیلی خوب! کمی مرور دیگر.':'یک دور دیگر کارت‌ها را مرور کن.'}<br>بهترین نتیجه: ${fa(best)}</p><button class="btn p" id="again">↺ دوباره</button></div>`;$('#again').onclick=()=>{i=0;sc=0;render()};if(sc>=7)confetti()}
render()})();

function confetti(){const cv=$('#conf'),c=cv.getContext('2d');cv.width=innerWidth;cv.height=innerHeight;const P=Array.from({length:160},()=>({x:innerWidth/2,y:innerHeight*.6,vx:(Math.random()-.5)*16,vy:-Math.random()*17-4,c:['#7c5cff','#22d3ee','#ff6bb5','#5eead4','#ffc861'][Math.random()*5|0],r:Math.random()*6+3,a:1}));
(function f(){c.clearRect(0,0,cv.width,cv.height);let alive=false;P.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.35;p.a-=.008;if(p.a>0){alive=true;c.globalAlpha=p.a;c.fillStyle=p.c;c.fillRect(p.x,p.y,p.r,p.r*1.6)}});if(alive)requestAnimationFrame(f);else c.clearRect(0,0,cv.width,cv.height)})()}
})();
