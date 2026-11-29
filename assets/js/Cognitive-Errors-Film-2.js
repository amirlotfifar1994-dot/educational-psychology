
﻿(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const fa=n=>String(n).replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]).replace('.','٫');
const sv=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}},gt=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
const gBy=Object.fromEntries(GROUPS.map(g=>[g.id,g]));
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const RENDER=/[?&]render=1/.test(location.search);
if(RENDER){document.body.classList.add('rl');AUD.silent=true;AUD.log=[]}
const root=document.documentElement,tb=$('#theme');
function setTheme(t){root.dataset.theme=t;tb.textContent=t==='light'?'☀️':'🌙';sv('cfTheme',t)}
setTheme(gt('cfTheme')||'dark');tb.onclick=()=>setTheme(root.dataset.theme==='light'?'dark':'light');
const nReal=PAT.filter(p=>CASES[p.n].k==='real').length;$('#nr').textContent=fa(nReal);$('#ns').textContent=fa(PAT.length-nReal);

/* ---------- vector avatars ---------- */
const SK=['#f2cba5','#e4b48c','#c68e66','#8d5a3a'];
const AV={'🧑‍💼':{sh:'#4f6bff',hr:'#2b2118',sk:0,tie:1},'🧑‍💻':{sh:'#7c5cff',hr:'#3a2a1a',sk:1,hood:1},'🧑‍🎓':{sh:'#22b8d6',hr:'#1a1a1a',sk:2,cap:1},'👩‍🏫':{sh:'#ff6bb5',hr:'#4a2316',sk:0,long:1,gl:1},'🙋':{sh:'#ffc861',hr:'#222',sk:1,up:1},'🙍':{sh:'#a78bfa',hr:'#2a2220',sk:0,mood:'sad'},'🧑':{sh:'#3fd0b0',hr:'#2a2220',sk:3},'🤓':{sh:'#7c5cff',hr:'#3a2a1a',sk:1,gl:1}};
const MOUTH={neutral:'<path d="M43 64 L57 64" stroke="#7a3b2e" stroke-width="2.6" stroke-linecap="round" fill="none"/>',smile:'<path d="M41 61 Q50 70 59 61" stroke="#7a3b2e" stroke-width="2.6" stroke-linecap="round" fill="none"/>',sad:'<path d="M43 67 Q50 60 57 67" stroke="#7a3b2e" stroke-width="2.6" stroke-linecap="round" fill="none"/>',worry:'<path d="M43 66 Q50 62 57 66" stroke="#7a3b2e" stroke-width="2.6" stroke-linecap="round" fill="none"/>',shock:'<ellipse cx="50" cy="65" rx="4.5" ry="5.5" fill="#7a3b2e"/>'};
function avatar(a,mood){const sk=SK[a.sk||0];mood=mood||a.mood||'neutral';
 let s='<svg viewBox="0 0 100 120" xmlns="http://www.w3.org/2000/svg">';
 if(a.long)s+=`<path d="M22 50 C20 20 80 20 78 50 L80 92 Q50 100 20 92 Z" fill="${a.hr}"/>`;
 s+=`<path d="M10 120 C10 88 30 78 50 78 C70 78 90 88 90 120Z" fill="${a.sh}"/>`;
 if(a.hood)s+=`<path d="M30 80 Q50 96 70 80" fill="none" stroke="#fff6" stroke-width="3"/><path d="M44 90 L44 104 M56 90 L56 104" stroke="#fff8" stroke-width="2.4" stroke-linecap="round"/>`;
 if(a.tie)s+=`<path d="M50 80 L45 92 L50 112 L55 92Z" fill="#ff6b8b"/><path d="M38 79 L50 90 L62 79 L56 78 L50 84 L44 78Z" fill="#fff"/>`;
 s+=`<rect x="43" y="68" width="14" height="14" rx="5" fill="${sk}"/>`;
 if(a.up)s+=`<path d="M82 92 C92 70 92 52 86 34" fill="none" stroke="${sk}" stroke-width="9" stroke-linecap="round"/><circle cx="86" cy="32" r="6" fill="${sk}"/>`;
 s+=`<circle cx="50" cy="48" r="26" fill="${sk}"/>`;
 if(!a.long)s+=`<path d="M23 46 C22 20 78 20 77 46 C71 35 60 31 50 31 C40 31 29 35 23 46Z" fill="${a.hr}"/>`;else s+=`<path d="M24 46 C22 22 78 22 76 46 C68 34 58 31 50 31 C42 31 32 34 24 46Z" fill="${a.hr}"/>`;
 if(a.cap)s+=`<path d="M18 28 L50 14 L82 28 L50 40Z" fill="#1d1d3a"/><path d="M80 29 L80 44" stroke="#ffc861" stroke-width="2.4"/><circle cx="80" cy="46" r="3" fill="#ffc861"/>`;
 s+=`<circle class="eye" cx="41" cy="50" r="2.9" fill="#2a2230"/><circle class="eye" cx="59" cy="50" r="2.9" fill="#2a2230"/>`;
 if(mood==='worry'||mood==='sad')s+=`<path d="M36 43 L45 41 M64 43 L55 41" stroke="#2a2230" stroke-width="2" stroke-linecap="round"/>`;
 if(a.gl)s+=`<circle cx="41" cy="50" r="7.5" fill="none" stroke="#223" stroke-width="2"/><circle cx="59" cy="50" r="7.5" fill="none" stroke="#223" stroke-width="2"/><path d="M48.5 50 L51.5 50" stroke="#223" stroke-width="2"/>`;
 s+=(MOUTH[mood]||MOUTH.neutral)+'</svg>';return s}

/* ---------- DSL stage engine ---------- */
if(typeof MUSIC!=='undefined'){AUD.setTracks(MUSIC);AUD.ensureTracks()}
const cam=$('#cam'),stg=$('#stg');
const GSEL=+(new URLSearchParams(location.search).get('g'))||0;
const IDX=GSEL?PAT.map((p,i)=>i).filter(i=>PAT[i].g===GSEL):PAT.map((p,i)=>i);let els={},lastPop=0;
function draw(e,init){const p=e.__p,s=e.style,k=p.k;
 if(p.fs!==undefined)s.fontSize=p.fs+'cqw';
 if(k==='t'||k==='b'){if(e.__av){if(p.mood!==e.__mood){e.__mood=p.mood;e.__in.innerHTML=avatar(e.__av,p.mood)}s.width=p.fs*1.05+'cqw';s.height=p.fs*1.26+'cqw'}else if(p.txt!==undefined&&e.__in.textContent!==p.txt)e.__in.textContent=p.txt}
 s.left=p.x+'%';s.top=p.y+'%';
 if(p.col)s.color=p.col;
 if(k==='b'){if(p.w)s.width=p.w+'cqw';if(p.h)s.height=p.h+'cqw';if(p.bd)s.setProperty('--bdc',p.bd);s.borderRadius=p.rad?'50%':''}
 if(k==='r'){s.width=p.w+'cqw';s.height=p.h+'cqw';s.setProperty('--rc',p.bg)}
 const sc=(p.s??1)*(init?.55:1),tr=k==='r'?'translate(0,-50%)':'translate(-50%,-50%)';
 s.transform=`${tr} scale(${sc}) rotate(${p.rot||0}deg)`;s.opacity=init?0:(p.o??1)}
function put(id,p,anim){if(p===null)return;let e=els[id];
 if(!e){if(!p.k)return;e=document.createElement('div');e.className='el k-'+p.k;e.__p={...p};e.innerHTML='<span class="in"></span>';e.__in=e.firstChild;
  if(p.k==='t'&&AV[p.txt]){e.__av=AV[p.txt];e.classList.add('av');e.__mood=undefined;e.__p.mood=e.__p.mood||e.__av.mood||'neutral'}
  else if(p.k==='t'&&p.fs>=6&&/[\u{1F300}-\u{1FAFF}☀-➿]/u.test(p.txt||''))e.classList.add('em');
  e.style.setProperty('--d',(-Math.random()*4).toFixed(2)+'s');cam.appendChild(e);els[id]=e;
  if(anim){draw(e,true);e.getBoundingClientRect();const n=performance.now();if(n-lastPop>140&&p.o!==0){lastPop=n;AUD.play(Math.random()<.5?'pop':'pop2',.6)}}draw(e,false)}
 else{Object.assign(e.__p,p);draw(e,false)}}
const clearCam=()=>{cam.innerHTML='';els={}};
function rebuild(sc,j,anim){cam.classList.add('inst');clearCam();for(let k=0;k<j;k++)for(const [id,p] of Object.entries(sc[k][1]))put(id,p,false);cam.getBoundingClientRect();cam.classList.remove('inst');for(const [id,p] of Object.entries(sc[j][1]))put(id,p,anim)}
function stepPhase(sc,j){for(const [id,p] of Object.entries(sc[j][1]))put(id,p,true)}

/* ---------- speech ---------- */
const TTS={on:false,ok:!RENDER&&'speechSynthesis' in window,speak(t,rate,done){if(!this.on||!this.ok){done&&done();return false}try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t),v=speechSynthesis.getVoices().find(v=>/^fa/i.test(v.lang));if(v){u.voice=v;u.lang=v.lang}else u.lang='fa-IR';u.rate=rate;u.onend=u.onerror=()=>done&&done();speechSynthesis.speak(u);return true}catch(e){done&&done();return false}},stop(){if(this.ok)try{speechSynthesis.cancel()}catch(e){}}};

/* ---------- sound cues per scene (mechanism beats) ---------- */
const SFXM={1:['pop','whoosh','buzz','chime'],2:['pop','whoosh','gavel','chime'],3:['pop','think','murmur','chime'],4:['think','gavel','pop','buzz','chime'],5:['pop','ping','buzz','chime'],6:['pop','glass','rumble','chime'],7:['pop','alarm','rumble','chime'],8:['pop','whoosh','think','chime'],9:['heart','pop','think','chime'],10:['pop','buzz','think','chime'],11:['pop','stamp','buzz','chime'],12:['pop','whoosh','think','chime'],13:['paper','alarm','pop','chime'],14:['pop','think','buzz','chime'],15:['click','pop','ping','chime'],16:['pop','think','pop','chime'],17:['pop','murmur','buzz','chime'],18:['pop','whoosh','buzz','chime'],19:['pop','buzz','tick','chime'],20:['pop','pop2','stamp','chime'],21:['ping','ping','whoosh','chime'],22:['paper','pop','pop2','chime'],23:['coin','pop','think','chime'],24:['pop','stamp','pop2','chime'],25:['cash','gavel','pop','chime'],26:['tick','tock','buzz','chime'],27:['tick','boom','buzz','chime'],28:['pop','dice','gavel','chime'],29:['pop','glass','sparkle','chime'],30:['pop','think','pop2','chime'],31:['pop','murmur','buzz','chime'],32:['pop','pop2','buzz','chime'],33:['shutter','pop','sparkle','chime'],34:['paper','static','pop','chime'],35:['pop','pop2','pop','chime'],36:['pop','pop2','think','chime']};

/* ---------- film ---------- */
const cards=$('#cards');
let hostEl=null;function hostShow(t){if(!hostEl){hostEl=document.createElement('div');hostEl.id='host';hostEl.innerHTML='<div class="hb">'+avatar(AV['👩‍🏫'])+'</div>';stg.appendChild(hostEl)}hostEl.classList.toggle('on',false)}
function pulse(ch){stg.style.setProperty('--bt',(60/AUD.bpm(ch)).toFixed(3)+'s');stg.classList.remove('pulse');void stg.offsetWidth;stg.classList.add('pulse')}
function music(ch){if(ch==null){AUD.music(null);stg.classList.remove('pulse');return}if(AUD.wantCh!==ch){AUD.music(ch);pulse(ch)}else AUD.music(ch)}
const S={i:0,b:0,playing:false,speed:1,cc:true,beats:[],tm:null,t0:0,dur:0,started:false,prevType:'',spDone:true,tmDone:true,busy:false,typeTm:null,wTms:[]};
const rngS=n=>{let s=n*2654435761>>>0||1;return()=>{s^=s<<13;s>>>=0;s^=s>>>17;s^=s<<5;s>>>=0;return s/4294967296}};
function chkOpts(p){const r=rngS(p.n),same=PAT.filter(x=>x.g===p.g&&x.n!==p.n),oth=PAT.filter(x=>x.g!==p.g);const d=[];while(d.length<2){const pool=same.length>d.length?same:oth;const c=pool[Math.floor(r()*pool.length)];if(!d.includes(c))d.push(c)}
 const a=[p,...d];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const beatsOf=(i,intro)=>{const p=PAT[i],c=CASES[p.n],g=gBy[p.g],a=[];
 if(intro)a.push({t:'opening',cap:'روان‌شناسی شناختی پیشرفته؛ استاد درس: دکتر فریبرز درتاج',d:11000},{t:'intro',cap:'فیلم خطاهای شناختی',d:7200});
 if(!GSEL&&(i===0||PAT[i-1].g!==p.g))a.push({t:'chapter',cap:`فصل ${fa(g.id)}: ${g.n}`,d:5200});
 a.push({t:'title',cap:`خطای شناختی شمارهٔ ${fa(p.n)}: ${p.fa}`,d:4400},{t:'def',cap:p.d},{t:'case',cap:c.narr},{t:'tie',cap:c.tie});
 p.sc.forEach((s,j)=>a.push({t:'m',j,cap:s[0]}));
 a.push({t:'chk',cap:'پرسش سریع: این مثال کدام الگوست؟',d:12500},{t:'review',cap:'بازبینی: '+p.r});
 return a};
const durOf=b=>b.d||Math.max(3800,Math.min(17000,2800+b.cap.length*62));
function clearType(){if(S.typeStop){S.typeStop();S.typeStop=null}S.wTms.forEach(clearTimeout);S.wTms=[]}
function kin(el,text,dur,base,snd){const w=text.split(/\s+/),step=Math.min(240,dur*.6/w.length);if(base){const k=text.length>170?Math.max(.62,Math.pow(170/text.length,.6)):1;el.style.fontSize=(base*k).toFixed(2)+'cqw'}
 el.className=(el.className||'')+' kw';el.innerHTML=w.map((x,i)=>`<span style="animation-delay:${Math.round(i*step)}ms">${esc(x)}</span>`).join('');
 if(snd)w.forEach((x,i)=>S.wTms.push(setTimeout(()=>AUD.play('click',.45),Math.round(i*step))))}
function typeIn(el,text,dur,base,done,vel=1){if(base){const k=text.length>170?Math.max(.62,Math.pow(170/text.length,.6)):1;el.style.fontSize=(base*k).toFixed(2)+'cqw'}
 const n=text.length,total=dur*.6;el.textContent='';el.classList.add('typing');
 const w=[];let sum=0;for(let i=0;i<n;i++){const ch=text[i];let x=.75+Math.random()*.6;if(ch===' ')x*=1.2;if('.؟!'.includes(ch))x+=5;else if('،؛,:'.includes(ch))x+=2.6;w.push(x);sum+=x}
 const T=[];let acc=0;for(let i=0;i<n;i++){T.push(acc/sum*total);acc+=w[i]}
 const t0=performance.now();let k=0,sc=0,stop=false;
 const tick=()=>{if(stop)return;const now=performance.now()-t0;
  while(k<n&&T[k]<=now)k++;el.textContent=text.slice(0,k);
  while(sc<n&&T[sc]<now+420){const ch=text[sc],sp=ch===' ';AUD.playAt(sp?'space':'key',Math.max(0,T[sc]-now),(sp?.55:.6+Math.random()*.4)*vel);sc++}
  if(k>=n){el.classList.remove('typing');done&&done();return}
  S.typeRaf=requestAnimationFrame(tick)};
 S.typeStop=()=>{stop=true;cancelAnimationFrame(S.typeRaf)};tick()}
function showCard(html,after){[...cards.children].forEach(c=>{c.classList.remove('in');c.classList.add('out');setTimeout(()=>c.remove(),650)});if(!html)return null;const d=document.createElement('div');d.className='cd';d.innerHTML=html;cards.appendChild(d);d.getBoundingClientRect();d.classList.add('in');after&&after(d);return d}
const headCard=(ic,t)=>`<div class="hd"><i>${ic}</i>${t}</div>`;
const later=(ms,f)=>S.wTms.push(setTimeout(f,ms/S.speed));
const AMB={1:[['applause',6500,.5]],2:[['murmur',4200,.4],['tick',1400,.5]],3:[['applause',7000,.35],['murmur',4500,.3]],4:[['applause',5500,.5],['murmur',3500,.35]],5:[['ping',3800,.35]],6:[['murmur',4200,.4],['glass',6500,.3]],7:[['tick',1000,.45],['boom',8000,.25]],8:[['murmur',4500,.35]],9:[['ecg',900,.55]],10:[['tick',1200,.45]],11:[['ecg',1100,.4],['drip',3200,.5]],12:[['murmur',4200,.35],['static',5200,.25]],13:[['traffic',3000,.6]],14:[['paper',5200,.4],['wind',6000,.25]],15:[['ecg',1000,.45]],16:[['cash',5200,.35],['tick',1600,.3]],17:[['click',1700,.5],['murmur',6000,.2]],18:[['engine',2600,.6]],19:[['drip',3400,.5],['wind',6000,.2]],20:[['static',5000,.25],['pop2',6800,.25]],21:[['ping',1800,.45],['coin',3300,.45]],22:[['ecg',1000,.4],['drip',3900,.4]],23:[['tick',1300,.4]],24:[['ecg',950,.55],['drip',5200,.3]],25:[['engine',2500,.6],['wind',5000,.25]],26:[['waves',3300,.55],['wind',6000,.2]],27:[['murmur',3800,.4],['paper',6500,.3]],28:[['ecg',950,.55],['stamp',9000,.15]],29:[['murmur',4200,.35],['click',3200,.3]],30:[['static',3900,.35],['siren',9000,.3]],31:[['murmur',3600,.45],['tick',1700,.3]],32:[['waves',3000,.6],['wind',5500,.3]],33:[['traffic',3000,.5],['siren',7500,.35]],34:[['ping',2800,.4],['pop',4500,.3]],35:[['applause',5200,.55],['murmur',3000,.3]],36:[['tick',1500,.4],['wind',6500,.2]]};
function ambStart(n,t,dur){if(!/^(def|case|tie|m)$/.test(t))return;(AMB[n]||[]).forEach(([nm,ev,v],ix)=>{const loop=(at)=>{if(at>=dur)return;later(at,()=>AUD.play(nm,v*.62*(.85+Math.random()*.3)));loop(at+ev*(.8+Math.random()*.4))};loop(250+ix*600)})}
function render(b,p,c,g,dur){
 setPhoto(b.t==='opening'||b.t==='intro'?'open':(b.t==='chapter'?0:p.n));
 cam.style.opacity=b.t==='m'?'':(b.t==='review'?'.2':'');hostShow(b.t);stg.classList.toggle('dim',/^(chk|review)$/.test(b.t));igShow(p.n,b.t,dur);stg.classList.toggle('openm',b.t==='opening'||b.t==='intro');ambStart(p.n,b.t,dur*S.speed);
 {const vb=document.querySelector('#vbg');vb.classList.remove('clear');cards.classList.remove('ghost');if(/^(def|case|tie)$/.test(b.t)&&vb.classList.contains('on')){S.wTms.push(setTimeout(()=>{vb.classList.add('clear');cards.classList.add('ghost')},dur*.66))}}
 if(b.t==='opening'){cam.classList.add('off');music(GSEL||1);AUD.play('swell');later(1900,()=>AUD.play('boom'));later(3300,()=>AUD.play('sparkle',.6));
  showCard(`<div class="c-open"><div class="ghost">🧠</div><small>درس</small><h2>روان‌شناسی شناختی پیشرفته</h2><i class="ln"></i><div class="prof"><span>استاد درس</span><b id="pn"></b></div><div class="crew"><span>توسعه‌دهنده: لطفی‌فر</span></div></div>`,d=>later(2800,()=>typeIn($('#pn',d),'دکتر فریبرز درتاج',4200,3.6)))}
 else if(b.t==='intro'){cam.classList.add('off');music(GSEL||1);AUD.play('swell');later(2300,()=>AUD.play('boom'));later(3000,()=>AUD.play('sparkle',.7));
  showCard(GSEL?`<div class="c-title"><i class="ring"></i><i class="ring"></i><div class="ico">🎬</div><small>خطاهای شناختی · فصل ${fa(g.id)} از ${fa(9)}</small><h2>${g.n}</h2><h3>Cognitive Errors</h3></div>`:`<div class="c-title"><i class="ring"></i><i class="ring"></i><div class="ico">🎬</div><small>${FAMS[1]} · ${FAMS[2]}</small><h2>خطاهای شناختی</h2><h3>Cognitive Errors</h3><span class="gchip">با نمونه‌های واقعی از رسانه و زندگی</span></div>`)}
 else if(b.t==='chapter'){cam.classList.add('off');music(g.id);AUD.play('whoosh',.8);later(500,()=>AUD.play('boom',.8));
  const dots=GROUPS.map(x=>`<i style="background:${x.id<=g.id?x.col:'#ffffff30'}"></i>`).join('');const cnt=PAT.filter(x=>x.g===g.id).length;
  showCard(`<div class="c-chap"><div class="ghost">${fa(g.id)}</div><small>${FAMS[g.fam]}</small><h2>فصل ${fa(g.id)}</h2><h3>${g.n}</h3><div class="dots">${dots}</div><span class="gchip">${fa(cnt)} خطا در این فصل</span></div>`)}
 else if(b.t==='title'){cam.classList.add('off');AUD.play('whoosh',.5);later(900,()=>AUD.play('pop',.8));
  showCard(`<div class="c-title"><i class="ring"></i><i class="ring"></i><div class="ico">${p.ic}</div><small>${FAMS[g.fam]}</small><h2>${p.fa}</h2><h3>${p.en}</h3><span class="gchip">${g.n}</span></div>`)}
 else if(b.t==='def'){cam.classList.add('off');music(g.id+100);showCard(`<div class="c-card">${headCard('📘','تعریف')}<p id="kt"></p></div>`,d=>typeIn($('#kt',d),p.d,dur,3.1))}
 else if(b.t==='case'){cam.classList.add('off');const real=c.k==='real';AUD.play('paper');later(950,()=>AUD.play(real?'stamp':'pop2'));
  const ph=(typeof PHOTOS!=='undefined')&&PHOTOS[p.n];const phHtml=ph?`<div class="ph"><img src="${ph.src}" alt=""></div><div class="phc">${esc(ph.cap)} — عکس: ${esc(ph.artist)} · ${esc(ph.license)}</div>`:'';
  const left=real?`<div class="paper${ph?' hasph':''}"><div class="stamp">پروندهٔ واقعی</div><div class="mast">ARCHIVE · ${c.yr}</div>${phHtml}<h4>${esc(c.head)}</h4><div class="rule"></div><div class="src">منبع: ${esc(c.src)}</div></div>`:`<div class="feed"><div class="stamp" style="left:2cqw;top:-2cqw">روایت نمادین</div><div class="who"><i></i><span>پست نمونه · ساختگی برای آموزش</span></div><h4>${esc(c.head)}</h4><div class="src">${esc(c.src)}</div></div>`;
  showCard(`<div class="c-case ${real?'':'sym'}">${left}<div class="side"><div class="badges"><span>${c.yr}</span><span class="${real?'r':'s'}">${real?'مستند':'نمادین'}</span></div><p id="kt"></p></div></div>`,d=>typeIn($('#kt',d),c.narr,dur,2.65))}
 else if(b.t==='tie'){cam.classList.add('off');AUD.play('ping',.7);showCard(`<div class="c-card">${headCard('🔗','پیوند با الگو')}<p id="kt"></p><span class="pat">${p.ic} ${p.fa}</span></div>`,d=>typeIn($('#kt',d),c.tie,dur,3.1))}
 else if(b.t==='chk'){cam.classList.add('off');const o=chkOpts(p);AUD.play('swell',.5);
  showCard(`<div class="c-card chk">${headCard('🤔','پرسش سریع: این مثال کدام الگوست؟')}<p class="ex" id="kt"></p><div class="opts">${o.map((x,i)=>`<div class="op" data-ok="${x.n===p.n?1:0}"><b>${'ابج'[i]}</b>${x.fa}</div>`).join('')}</div><div class="cnt"><i></i><i></i><i></i></div></div>`,d=>{typeIn($('#kt',d),p.x,dur*.42,2);const ops=$$('.op',d),cn=$$('.cnt i',d);ops.forEach((e,i)=>later(2600+i*450,()=>{e.classList.add('show');AUD.play('pop',.7)}));
   cn.forEach((e,i)=>later(6200+i*900,()=>{e.classList.add('on');AUD.play('tick',.8)}));
   later(9300,()=>{ops.forEach(e=>e.classList.add(e.dataset.ok==='1'?'ok':'dim'));AUD.play('chime')})})}
 else if(b.t==='review'){cam.classList.remove('off');cam.style.opacity='.2';
  showCard(`<div class="c-card rev">${headCard('✅','بازبینی')}<p id="kt"></p></div>`,d=>typeIn($('#kt',d),p.r,dur,3.1,()=>AUD.play('chime',.8)))}
 else{cam.classList.remove('off');showCard(null);
  if(S.prevType==='m')stepPhase(p.sc,b.j);else rebuild(p.sc,b.j,true);
  const f=(SFXM[p.n]||[])[b.j];if(f)later(80,()=>AUD.play(f,.9))}}
function camMove(dur){const sc=1.025+Math.random()*.06,x=(Math.random()-.5)*4,y=(Math.random()-.5)*2.4;cam.style.transition='none';cam.style.transform='scale(1.07)';cam.getBoundingClientRect();cam.style.transition='transform '+dur+'ms cubic-bezier(.2,.7,.2,1),opacity .6s ease';cam.style.transform='scale('+sc+') translate('+x+'%,'+y+'%)'}
function setCap(b){const cp=$('#cp');cp.innerHTML='';const span=document.createElement('span');cp.appendChild(span);
 if(!S.cc){span.textContent='';return}
 if(b.t==='m'||b.t==='title'||b.t==='chapter'||b.t==='intro'){const w=b.cap.split(/\s+/);span.className='kw';span.innerHTML=w.map((x,i)=>`<span style="animation-delay:${Math.min(i*70,1600)}ms">${esc(x)}</span>`).join('')}
 else span.textContent={def:'تعریف',case:'پروندهٔ مستند / روایت',tie:'پیوند با الگو',chk:'پرسش سریع',review:'بازبینی'}[b.t]||''}
function hud(){const p=PAT[S.i],g=gBy[p.g];stg.style.setProperty('--gc',g.col);$('#hudL').textContent=`صحنهٔ ${fa(p.n)} از ${fa(PAT.length)}`;$('#hudR').textContent=g.n;
 $('#info').textContent=`صحنه ${fa(p.n)} · بخش ${fa(S.b+1)} از ${fa(S.beats.length)}`;
 $$('#strip i').forEach((x,k)=>{x.classList.toggle('cur',k===S.i);x.classList.toggle('done',k<S.i)});
 $$('.sc').forEach((x,k)=>x.classList.toggle('cur',k===S.i));
 const c=CASES[p.n];$('#now').innerHTML=`<h3><span class="b ${c.k==='real'?'r':'s'}">${c.k==='real'?'پروندهٔ واقعی':'روایت نمادین'}</span>${p.ic} ${fa(p.n)}. ${p.fa} <small dir="ltr">${p.en}</small></h3><div><b>«${esc(c.head)}»</b> <small>(${c.yr})</small></div><small>منبع: ${esc(c.src)}</small><div>${esc(c.narr)}</div><div><a href="Cognitive-Errors-Animated-Lesson.html#e-${p.n}">باز کردن این الگو در جزوهٔ تعاملی (با بخش «امتحان کن») ↗</a></div>`}
function clearTimers(){clearTimeout(S.tm);S.tm=null;clearType()}
function runBeat(){const b=S.beats[S.b],p=PAT[S.i],c=CASES[p.n],g=gBy[p.g];if(!b)return;const dur=durOf(b)/S.speed;S.dur=dur;S.t0=performance.now();
 clearTimers();render(b,p,c,g,dur);S.prevType=b.t==='m'?'m':b.t;setCap(b);hud();camMove(dur);
 const pb=$('#pb');pb.style.transition='none';pb.style.transform=`scaleX(${(S.b)/S.beats.length})`;pb.getBoundingClientRect();pb.style.transition=`transform ${dur}ms linear`;pb.style.transform=`scaleX(${(S.b+1)/S.beats.length})`;
 S.tmDone=false;S.spDone=true;
 const adv=()=>{if(S.tmDone&&S.spDone&&S.playing)next()};
 S.tm=setTimeout(()=>{S.tmDone=true;adv()},dur);
 if(TTS.on&&S.playing){S.spDone=false;TTS.speak(b.cap,S.speed,()=>{S.spDone=true;adv()})}}
function next(){if(S.busy)return;if(S.b<S.beats.length-1){S.b++;runBeat()}else{const k=IDX.indexOf(S.i);if(k<IDX.length-1)gotoScene(IDX[k+1],true);else end()}}
function recap(){if(GSEL){const g=gBy[GSEL];return `<div class="c-end"><h2>پایان فصل ${fa(GSEL)}</h2><p>${g.n}</p><small>درس روان‌شناسی شناختی پیشرفته · استاد: دکتر فریبرز درتاج · توسعه‌دهنده: لطفی‌فر</small></div>`}return `<div class="c-end"><h2>پایان 🎬</h2><p>۳۶ خطای شناختی را دیدی. مشاهده را از تفسیر جدا کن و برگهٔ بازبینی را برای یک موقعیت واقعی پر کن.</p><div class="rc">${PAT.map((p,i)=>`<span style="--c:${gBy[p.g].col};animation-delay:${i*60}ms" title="${p.fa}">${p.ic}</span>`).join('')}</div><small>درس روان‌شناسی شناختی پیشرفته · استاد: دکتر فریبرز درتاج · توسعه‌دهنده: لطفی‌فر</small><small style="display:block;margin-top:.6cqw">عکس‌ها: ویکی‌مدیا کامنز؛ نام عکاس‌ها و مجوزها در صفحهٔ فیلم و زیر هر عکس آمده است.</small></div>`}
function end(){S.playing=false;clearTimers();TTS.stop();upd();cam.classList.add('off');showCard(recap());AUD.play('chime');AUD.play('swell',.6);setTimeout(()=>AUD.play('sparkle'),1800);setTimeout(()=>AUD.play('sparkle',.7),2800);music(null);$('#cp').textContent='پایان فیلم';window.__renderDone=true}
function gotoScene(i,wipe,intro){if(S.busy)return;i=Math.max(0,Math.min(PAT.length-1,i));
 const go=()=>{S.i=i;S.b=0;S.beats=beatsOf(i,intro);S.prevType='';cam.style.transition='none';cam.style.transform='';cam.classList.remove('off');cam.style.opacity='';clearCam();cam.getBoundingClientRect();music(PAT[i].g);runBeat()};
 clearTimers();TTS.stop();S.b=0;
 if(wipe&&S.started){const WP=[['circle(0% at 50% 50%)','circle(150% at 50% 50%)','circle(0% at 50% 50%)'],['inset(0 0 0 100%)','inset(0)','inset(0 100% 0 0)'],['inset(100% 0 0 0)','inset(0)','inset(0 0 100% 0)'],['polygon(0 0,0 0,0 100%,0 100%)','polygon(0 0,100% 0,100% 100%,0 100%)','polygon(100% 0,100% 0,100% 100%,100% 100%)']],SH=WP[(i+PAT[i].g)%WP.length];const w=$('#wipe');stg.style.setProperty('--gc',gBy[PAT[i].g].col);AUD.play('whoosh',.8);S.busy=true;try{w.animate([{clipPath:SH[0]},{clipPath:SH[1]}],{duration:520,easing:'ease-in',fill:'forwards'})}catch(e){}
  setTimeout(()=>{go();try{w.animate([{clipPath:SH[1]},{clipPath:SH[2]}],{duration:560,easing:'ease-out',fill:'forwards'})}catch(e){}},540);setTimeout(()=>{S.busy=false},1150)}
 else go()}
let pbgTimer=null,pbgFlip=0;
function themeSvg(n){const t={10:'ruler',29:'halo'}[n]||'net';const S='<svg viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">';
 if(t==='ruler'){let s=S;for(let i=0;i<9;i++)s+='<rect x="'+(10+i*16)+'" y="20" width="1.2" height="'+(i%2?30:46)+'" fill="#fff" opacity=".5"/>';return s+'<rect x="8" y="48" width="144" height="5" rx="2.5" fill="#fff" opacity=".35"/><rect x="8" y="48" width="144" height="5" rx="2.5" fill="none" stroke="#ffc861" stroke-width=".8"><animate attributeName="stroke-opacity" values=".2;1;.2" dur="3s" repeatCount="indefinite"/></rect></svg>'}
 if(t==='halo'){let s=S+'<defs><radialGradient id="hg"><stop offset="0" stop-color="#fff7d0"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><circle cx="80" cy="45" r="36" fill="url(#hg)" opacity=".85"><animate attributeName="r" values="30;42;30" dur="4s" repeatCount="indefinite"/></circle>';for(let i=0;i<14;i++){const a=i*Math.PI/7,r1=14,r2=40+(i%3)*8;s+='<line x1="'+(80+Math.cos(a)*r1)+'" y1="'+(45+Math.sin(a)*r1)+'" x2="'+(80+Math.cos(a)*r2)+'" y2="'+(45+Math.sin(a)*r2)+'" stroke="#fff" opacity=".35" stroke-width=".6"/>'}return s+'</svg>'}
 let s=S;const pts=Array.from({length:22},(_,i)=>[(i*37+11)%150+5,(i*53+7)%80+5]);pts.forEach((p,i)=>{pts.forEach((q,k)=>{if(k>i&&Math.hypot(p[0]-q[0],p[1]-q[1])<34)s+='<line x1="'+p[0]+'" y1="'+p[1]+'" x2="'+q[0]+'" y2="'+q[1]+'" stroke="#fff" opacity=".18" stroke-width=".4"/>'});s+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="1.4" fill="#fff" opacity=".6"/>'});return s+'</svg>'}

const igEl=$('#ig');
function igHTML(n){const d=INFO[n];if(!d)return '';const note=d.n?'<div class="note">'+esc(d.n)+'</div>':'';const h='<h5>'+esc(d.h)+'</h5>';let b='';
 if(d.k==='bars'){const mx=d.max||Math.max(...d.items.map(x=>x.v))*1.05;b=d.items.map((x,i)=>'<div class="bar" style="--c:'+(i?'#ffc861':'var(--gc)')+'"><span class="l">'+esc(x.l)+'</span><span class="t"><i data-w="'+(x.v/mx*100).toFixed(1)+'"></i></span><span class="v">'+esc(x.t)+'</span></div>').join('')}
 else if(d.k==='stat')b='<div class="stat"><b data-n="'+d.num+'" data-pre="'+esc(d.pre||'')+'" data-suf="'+esc(d.suf||'')+'">۰</b><span>'+esc(d.sub)+'</span></div>';
 else if(d.k==='timeline')b='<div class="tl">'+d.st.map((s,i)=>'<div class="tn" style="--i:'+i+'"><i></i><b>'+esc(s[0])+'</b><span>'+esc(s[1])+'</span></div>').join('')+'</div>';
 else if(d.k==='flow')b='<div class="fl">'+d.st.map((s,i)=>'<div class="fs" style="--i:'+i+'">'+esc(s)+'</div>'+(i<d.st.length-1?'<em style="--i:'+i+'">◀</em>':'')).join('')+'</div>';
 else if(d.k==='versus'){const f=x=>'<div class="vs"><div class="e">'+x.e+'</div><b>'+esc(x.t)+'</b><span>'+esc(x.s)+'</span><div class="m">'+x.m+'</div></div>';b='<div class="vv">'+f(d.a)+'<em>⇄</em>'+f(d.b)+'</div>'}
 else if(d.k==='icons'){let s='';for(let i=0;i<d.tot;i++)s+='<span style="--i:'+i+'" class="'+(i<d.hi?'hi':'')+'">'+(i<d.hi?d.e1:d.e2)+'</span>';b='<div class="ic" style="--cols:'+(d.tot>10?10:d.tot)+'">'+s+'</div><div class="leg"><span>'+d.e1+' '+esc(d.l1)+'</span><span>'+d.e2+' '+esc(d.l2)+'</span></div>'}
 else if(d.k==='donut'){const R=15.9;let off=0;const segs=d.parts.map(p=>{const s='<circle r="'+R+'" cx="21" cy="21" fill="none" stroke="'+p.c+'" stroke-width="6" stroke-dasharray="0 100" data-d="'+p.p+' '+(100-p.p)+'" stroke-dashoffset="'+(-off)+'" transform="rotate(-90 21 21)"/>';off+=p.p;return s}).join('');b='<div class="dn"><svg viewBox="0 0 42 42">'+segs+'</svg><div class="lg">'+d.parts.map(p=>'<div><i style="background:'+p.c+'"></i><b data-n="'+p.p+'" data-suf="٪">۰</b> '+esc(p.l)+'</div>').join('')+'</div></div>'}
 else if(d.k==='venn')b='<svg class="vn" viewBox="0 0 200 110"><ellipse cx="100" cy="55" rx="92" ry="48" class="oa"/><ellipse cx="124" cy="58" rx="52" ry="28" class="ob"/><text x="100" y="22" class="ta" text-anchor="middle">'+esc(d.a)+'</text><text x="124" y="61" class="tb" text-anchor="middle">'+esc(d.b)+'</text></svg>';
 else if(d.k==='scale')b='<div class="sc"><div class="beam"><span>'+esc(d.l)+'<br>😣</span><span>'+esc(d.r)+'<br>😊</span></div><div class="rt">'+esc(d.ratio)+'</div></div>';
 else if(d.k==='plane')b='<svg class="pl" viewBox="0 0 200 110"><path d="M10 55 L70 50 L85 15 L105 15 L98 50 L170 46 L190 38 L192 70 L170 62 L98 62 L105 98 L85 98 L70 62 L10 58 Z" class="body"/>'+[[60,52],[78,40],[96,56],[120,48],[150,52],[88,70],[130,58],[70,55]].map((p,i)=>'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="2.6" class="dot" style="--i:'+i+'"/>').join('')+'<g class="vital"><circle cx="40" cy="54" r="6"/><circle cx="104" cy="22" r="6"/><circle cx="104" cy="90" r="6"/></g></svg><div class="leg"><span>🔴 سوراخ گلوله در بازگشتی‌ها</span><span>⭕ بی‌سوراخ = احتمالاً حیاتی</span></div>';
 return h+b+note+(d.c?'<div class="cflag">نمایش مفهومی</div>':'')}
function igShow(n,t,dur){if(t==='tie'&&igEl.classList.contains('on'))return;igEl.classList.remove('on');if(t!=='case'||!INFO[n])return;igEl.innerHTML=igHTML(n);
 later(900,()=>{igEl.classList.add('on');$$('.bar i',igEl).forEach(e=>{e.style.width=e.dataset.w+'%'});$$('[data-n]',igEl).forEach(e=>{const to=+e.dataset.n,pre=e.dataset.pre||'',suf=e.dataset.suf||'';let k=0;const iv=setInterval(()=>{k++;e.textContent=pre+Math.round(to*Math.min(1,k/40)).toLocaleString('fa')+suf;if(k>=40)clearInterval(iv)},35)});$$('circle[data-d]',igEl).forEach(c=>c.setAttribute('stroke-dasharray',c.dataset.d))})}
let vidTimer=null,vcur=0;
function setVid(n){if(n&&S.vn===String(n))return !!S.vhas;S.vn=n?String(n):'';clearInterval(vidTimer);const vs=[$('#vbg'),$('#vbg2')];const V=typeof VIDEOS!=='undefined'?VIDEOS:{};const base=(n==='open'&&GSEL)?'o'+GSEL:String(n);const ks=n?['','b','c','d','e','f','g','h'].map(s=>base+s).filter(k=>V[k]):[];stg.classList.toggle('hasvid',ks.length>0&&n!=='open');S.vhas=ks.length>0;
 if(!ks.length){vs.forEach(v=>{v.classList.remove('on');try{v.pause()}catch(e){}});return false}
 let ix=0;const go=()=>{const m=V[ks[ix%ks.length]];ix++;const nx=vs[vcur^1],ov=vs[vcur];nx.onerror=()=>{if(ks.length>1)go()};nx.onloadeddata=()=>{nx.onloadeddata=null;nx.play().catch(()=>{});nx.classList.add('on');ov.classList.remove('on');setTimeout(()=>{if(!ov.classList.contains('on'))try{ov.pause()}catch(e){}},1500);vcur^=1};nx.src=m.src;nx.load()};
 go();if(ks.length>1)vidTimer=setInterval(go,11000);return true}
function setPhoto(n){clearInterval(pbgTimer);const hv=n?setVid(n):setVid(0);const A=$('#pbg'),B=$('#pbg2'),C=$('#pbg3');const dp=src=>{if(src){C.style.backgroundImage='url('+src+')';C.classList.add('on')}else C.classList.remove('on')};const P=typeof PHOTOS!=='undefined'?PHOTOS:{};
 if(!n){A.classList.remove('on');B.classList.remove('on');dp(null);return}
 const kb=()=>{A.style.setProperty('--kbn','kb'+(1+Math.floor(Math.random()*4)));B.style.setProperty('--kbn','kb'+(1+Math.floor(Math.random()*4)))};kb();
 const ph=P[n],ph2=P[n+'b'];if(hv){A.classList.remove('on');B.classList.remove('on');C.classList.remove('on');return}
 if(ph){A.classList.remove('vec');A.innerHTML='';A.style.backgroundImage='url('+ph.src+')';A.classList.add('on');dp(ph.src);
  if(ph2){B.innerHTML='';B.style.backgroundImage='url('+ph2.src+')';B.classList.remove('on','vec');pbgFlip=0;pbgTimer=setInterval(()=>{pbgFlip^=1;dp((pbgFlip?ph2:ph).src);A.classList.toggle('on',!pbgFlip);B.classList.toggle('on',!!pbgFlip);kb()},6500)}else B.classList.remove('on')}
 else{dp(null);B.classList.remove('on');A.style.backgroundImage='none';A.innerHTML=themeSvg(n);A.classList.add('on','vec')}}
function upd(){$('#pp').textContent=S.playing?'⏸':'▶'}
function begin(){AUD.unlock();AUD.musicOn=gt('cfMusic')!=='0';AUD.sfxOn=gt('cfSfx')!=='0';syncAudUI();S.started=true;$('#big').classList.add('gone');if(GSEL)S.i=IDX[0];gotoScene(S.i,false,GSEL?true:S.i===0)}
function play(){if(!S.started){begin();S.playing=true;upd();return}S.playing=true;upd();AUD.unlock();
 if(S.tmDone&&S.spDone){next();return}
 const left=Math.max(900,S.dur-(performance.now()-S.t0));clearTimers();S.tm=setTimeout(()=>{S.tmDone=true;if(S.playing)next()},left)}
function pause(){S.playing=false;clearTimers();TTS.stop();AUD.setMusicOn(false);upd()}
function resumeAud(){AUD.setMusicOn(gt('cfMusic')!=='0')}
$('#big').onclick=()=>{S.playing=true;begin();upd()};
$('#pp').onclick=()=>{if(!S.started){S.playing=true;begin();upd()}else if(S.playing)pause();else{resumeAud();S.playing=true;upd();const left=Math.max(900,S.dur-(performance.now()-S.t0));clearTimers();S.tm=setTimeout(()=>{S.tmDone=true;next()},left)}};
const jump=(f,wipe)=>{if(S.busy)return;if(!S.started){S.playing=false;begin();}const was=S.playing;f();if(!was)setTimeout(pause,700)};
$('#ps').onclick=()=>jump(()=>gotoScene(S.i-1,true));
$('#ns2').onclick=()=>jump(()=>gotoScene(S.i+1,true));
$('#nb').onclick=()=>{if(S.busy)return;if(!S.started){S.playing=true;begin();upd();return}const was=S.playing;if(S.b<S.beats.length-1){S.b++;runBeat()}else next();if(!was)pause()};
$('#pb2').onclick=()=>{if(!S.started||S.busy)return;const was=S.playing;if(S.b>0){S.b--;S.prevType='';runBeat()}else if(S.i>0)gotoScene(S.i-1,true);if(!was)setTimeout(pause,50)};
$('#spd').onchange=e=>{S.speed=+e.target.value};
$('#cc').onclick=e=>{S.cc=!S.cc;e.target.classList.toggle('on',S.cc);if(S.started)setCap(S.beats[S.b])};
$('#nar').onclick=e=>{if(!TTS.ok){alert('این مرورگر روایت صوتی ندارد.');return}TTS.on=!TTS.on;e.target.classList.toggle('on',TTS.on);if(!TTS.on)TTS.stop()};
function syncAudUI(){$('#mus').classList.toggle('on',AUD.musicOn);$('#sfx').classList.toggle('on',AUD.sfxOn)}
$('#mus').onclick=()=>{AUD.unlock();AUD.setMusicOn(!AUD.musicOn);sv('cfMusic',AUD.musicOn?'1':'0');syncAudUI()};
$('#sfx').onclick=()=>{AUD.sfxOn=!AUD.sfxOn;sv('cfSfx',AUD.sfxOn?'1':'0');syncAudUI()};
$('#vol').oninput=e=>{AUD.setVol(+e.target.value);sv('cfVol',e.target.value)};
const sv0=gt('cfVol');if(sv0){$('#vol').value=sv0;AUD.vol=+sv0}
$('#fs').onclick=()=>{const pl=$('#player');if(document.fullscreenElement)document.exitFullscreen();else if(pl.requestFullscreen)pl.requestFullscreen()};
if(!RENDER)document.addEventListener('visibilitychange',()=>{if(document.hidden&&S.playing)pause()});
addEventListener('keydown',e=>{if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;if(e.key===' '&&S.started){e.preventDefault();$('#pp').click()}else if(e.key==='ArrowLeft')$('#ns2').click();else if(e.key==='ArrowRight')$('#ps').click();else if(e.key==='f'||e.key==='F')$('#fs').click()});

/* strip, grid, scenario */
const startAt=k=>{$('#film').scrollIntoView();S.i=k;S.playing=true;if(!S.started){begin()}else gotoScene(k,true);upd()};
const strip=$('#strip');PAT.forEach((p,k)=>{const i=document.createElement('i');i.style.setProperty('--sc',gBy[p.g].col);i.title=`${fa(p.n)}. ${p.fa}`;i.onclick=()=>startAt(k);strip.appendChild(i)});
const gridc=$('#gridc');PAT.forEach((p,k)=>{const g=gBy[p.g],c=CASES[p.n];const b=document.createElement('button');b.className='sc';b.style.setProperty('--gc',g.col);b.innerHTML=`<span class="n">${fa(p.n)}</span><span class="i">${p.ic}</span><b>${p.fa}</b><em>${c.k==='real'?'🟢 پروندهٔ واقعی':'🟡 روایت نمادین'}</em>`;b.onclick=()=>startAt(k);gridc.appendChild(b)});
function mdScenario(){let o='# سناریوی فیلم خطاهای شناختی\n\n';GROUPS.forEach(g=>{o+=`\n## فصل ${g.id}: ${g.n}\n`;PAT.filter(p=>p.g===g.id).forEach(p=>{const c=CASES[p.n];o+=`\n### صحنهٔ ${p.n}: ${p.fa} (${p.en})\n- نوع پرونده: ${c.k==='real'?'پروندهٔ واقعی':'روایت نمادین (ساختگی برای آموزش)'}\n- تیتر: ${c.head} (${c.yr})\n- منبع: ${c.src}\n- روایت: ${c.narr}\n- پیوند با الگو: ${c.tie}\n- تعریف: ${p.d}\n- مثال و پرسش سریع: ${p.x}\n`;p.sc.forEach((s,j)=>{o+=`- انیمیشن ${j+1}: ${s[0]}\n`});o+=`- بازبینی: ${p.r}\n`})});return o}
const scn=$('#scn');GROUPS.forEach(g=>{const h=document.createElement('div');h.className='tg';h.style.cssText='margin:12px 0 2px;font-size:14px';h.textContent=`فصل ${fa(g.id)}: ${g.n}`;scn.appendChild(h);PAT.filter(p=>p.g===g.id).forEach(p=>{const c=CASES[p.n],d=document.createElement('details');
 d.innerHTML=`<summary><span class="no">${fa(p.n)}</span>${p.ic} ${p.fa} <small style="color:var(--muted);font-weight:400;direction:ltr">${p.en}</small></summary><div class="bd"><div class="case ${c.k==='real'?'':'s'}"><div class="tg">${c.k==='real'?'پروندهٔ واقعی':'روایت نمادین'} · ${c.yr}</div><b>«${esc(c.head)}»</b><div>${esc(c.narr)}</div><small>منبع: ${esc(c.src)}</small><div><b>پیوند:</b> ${esc(c.tie)}</div></div><div class="tg">ترتیب بخش‌های صحنه</div><ol><li>عنوان</li><li><b>تعریف:</b> ${esc(p.d)}</li><li>پروندهٔ مستند / روایت و پیوند با الگو</li>${p.sc.map(s=>`<li><b>انیمیشن:</b> ${esc(s[0])}</li>`).join('')}<li><b>پرسش سریع:</b> ${esc(p.x)}</li><li><b>بازبینی:</b> ${esc(p.r)}</li></ol></div>`;scn.appendChild(d)})});
$('#scCopy').onclick=e=>{const t=mdScenario(),ok=()=>{e.target.textContent='✓ کپی شد';setTimeout(()=>e.target.textContent='📋 کپی سناریو',1500)};(navigator.clipboard?navigator.clipboard.writeText(t).then(ok):Promise.reject()).catch(()=>{const x=document.createElement('textarea');x.value=t;x.style.cssText='position:fixed;opacity:0';document.body.appendChild(x);x.select();try{document.execCommand('copy')&&ok()}catch(_){}x.remove()})};
$('#scDl').onclick=()=>{const b=new Blob(['﻿'+mdScenario()],{type:'text/markdown;charset=utf-8'}),u=URL.createObjectURL(b),l=document.createElement('a');l.href=u;l.download='cognitive-errors-film-scenario.md';l.click();setTimeout(()=>URL.revokeObjectURL(u),2000)};
if(!TTS.ok)$('#nar')&&$('#nar').remove();
/* poster */
S.beats=beatsOf(0,true);hud();(function poster(){cam.classList.add('off');showCard(`<div class="c-open"><div class="ghost">🧠</div><small>درس</small><h2>روان‌شناسی شناختی پیشرفته</h2><i class="ln"></i><div class="prof"><span>استاد درس</span><b>دکتر فریبرز درتاج</b></div><div class="crew"><span>فیلم خطاهای شناختی · ۳۶ صحنه</span></div></div>`)})();
if(typeof MUSIC_CRED!=='undefined'&&MUSIC_CRED.length){const cr=$('#cred');const x=document.createElement('div');x.innerHTML='<b>موسیقی</b>'+MUSIC_CRED.map(esc).join(' · ')+'<br>Music by Kevin MacLeod (incompetech.com) — Licensed under Creative Commons: By Attribution (CC BY)';cr.appendChild(x)}
 if(typeof VIDEOS!=='undefined'){const cr=$('#cred');Object.entries(VIDEOS).forEach(([n,p])=>{const x=document.createElement('div');x.innerHTML=`<b>صحنهٔ ${fa(parseInt(n))}: فیلم آرشیوی «${esc(p.title)}» (تصویر تزئینی)</b>${esc(p.license)}<br><a href="${p.page}" target="_blank" rel="noopener">منبع</a>`;cr.appendChild(x)})}
 if(typeof PHOTOS!=='undefined'){const cr=$('#cred');Object.entries(PHOTOS).forEach(([n,p])=>{const x=document.createElement('div');x.innerHTML=`<b>صحنهٔ ${fa(parseInt(n))}${/b$/.test(n)?' (عکس دوم)':''}: ${esc(p.cap)}</b>${esc(p.artist)} · ${esc(p.license)}<br><a href="${p.page}" target="_blank" rel="noopener">ویکی‌مدیا کامنز ↗</a>`;cr.appendChild(x)})}
syncAudUI();
window.__film={S,gotoScene,runBeat,beatsOf,render,PATs:PAT};
window.__render={start(){AUD.t0=performance.now();AUD.log.length=0;S.speed=1;S.playing=true;begin();upd();return performance.timeOrigin+AUD.t0},get log(){return AUD.log},get done(){return !!window.__renderDone}};
const dh=location.hash.match(/^#s-(\d+)$/);if(dh){const k=+dh[1]-1;if(PAT[k]){S.i=k;S.beats=beatsOf(k,k===0);hud()}}
})();

setInterval(()=>{const v=document.querySelector('#vbg');if(v&&v.classList.contains('on')&&(v.ended)){v.currentTime=0;v.play().catch(()=>{})}},500);












