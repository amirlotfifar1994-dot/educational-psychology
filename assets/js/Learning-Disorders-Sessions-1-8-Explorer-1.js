
const art={"1": "assets/img/db3ef8393da1.webp", "2": "assets/img/cd2e9ff4ea7b.webp", "3": "assets/img/567acc1500f8.webp", "4": "assets/img/9475f482cfbe.webp", "5": "assets/img/eb451d9caa65.webp", "6": "assets/img/2653c6b7065e.webp", "7": "assets/img/463306ed865a.webp", "8": "assets/img/9dffbe0d102a.webp"};
const oldAnchors={};

document.querySelectorAll('img[data-art]').forEach(i=>{if(art[i.dataset.art])i.src=art[i.dataset.art];});
const root=document.documentElement, theme=document.querySelector('#theme'), menu=document.querySelector('#menu'), side=document.querySelector('#sidebar');
const storageKey='disorders-explorer-v1';
const baseState={saved:[],read:[],last:null};
let state={...baseState};
try{state={...baseState,...JSON.parse(localStorage.getItem(storageKey)||'{}')}}catch{}
function persist(){try{localStorage.setItem(storageKey,JSON.stringify(state));}catch{}}
function setTheme(dark){root.dataset.theme=dark?'dark':'light';theme.textContent=dark?'حالت روشن':'حالت تاریک';theme.setAttribute('aria-pressed',dark);}
let preferred;
try{preferred=localStorage.getItem('disorders-theme')}catch{}
setTheme(preferred?preferred==='dark':matchMedia('(prefers-color-scheme: dark)').matches);
theme.addEventListener('click',()=>{const dark=root.dataset.theme!=='dark';setTheme(dark);try{localStorage.setItem('disorders-theme',dark?'dark':'light')}catch{}});
function menuOpen(open){side.classList.toggle('open',open);menu.setAttribute('aria-expanded',open);}
menu.addEventListener('click',()=>menuOpen(!side.classList.contains('open')));
side.addEventListener('click',e=>{if(e.target.closest('a'))menuOpen(false);});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&side.classList.contains('open')){menuOpen(false);menu.focus();}});
const topics=[...document.querySelectorAll('.topic-shell')];
const lessons=[...document.querySelectorAll('.lesson')];
const filters=[...document.querySelectorAll('.filter')];
const q=document.querySelector('#query');
const reporter=document.querySelector('#results');
const empty=document.querySelector('#empty');
const statusText=document.querySelector('#status-text'),progress=document.querySelector('#progress'),resume=document.querySelector('#resume');
const fa=n=>new Intl.NumberFormat('fa-IR').format(n);
const norm=s=>s.toLowerCase().normalize('NFKC').replace(/[يى]/g,'ی').replace(/ك/g,'ک').replace(/[\u064b-\u065f\u0670]/g,'').replace(/[\u200c\s]+/g,'');

const searchResults=document.querySelector('#topic-search-results'), matchesList=document.querySelector('#topic-matches'), clearSearch=document.querySelector('#clear-search'), moreResults=document.querySelector('#more-results');
let resultLimit=8, currentMatches=[];
const index=new Map(topics.map(t=>{
 const title=t.querySelector('h3').textContent;
 const lines=[...t.querySelectorAll('.text-content p,.text-content h4,.text-content figcaption,.text-content td,.text-content th')].map(e=>e.textContent.trim()).filter(Boolean);
 return [t.id,{title,lines,normalized:norm(title+' '+t.querySelector('.text-content').textContent)}];
}));
const lessonLabels=new Map(lessons.map(l=>[l.dataset.lesson,l.querySelector('.lesson-label').textContent]));
function appendMarked(parent,string,terms){
 const positions=[],letters=[];
 for(let i=0;i<string.length;i++){
  for(const c of norm(string[i])){letters.push(c);positions.push(i);}
 }
 const flattened=letters.join(''),ranges=[];
 for(const term of terms){
  let next=0,index;
  while((index=flattened.indexOf(term,next))>=0){ranges.push([positions[index],positions[index+term.length-1]+1]);next=index+term.length;}
 }
 ranges.sort((a,b)=>a[0]-b[0]);
 let pos=0,end=0;
 for(let i=0;i<ranges.length;){
  let start=ranges[i][0];end=ranges[i++][1];
  while(i<ranges.length&&ranges[i][0]<=end){end=Math.max(end,ranges[i++][1]);}
  parent.append(document.createTextNode(string.slice(pos,start)));
  const mark=document.createElement('mark');mark.textContent=string.slice(start,end);parent.append(mark);
  pos=end;
 }
 parent.append(document.createTextNode(string.slice(pos)));
}
function showSearchResults(){
 const terms=q.value.trim().split(/\s+/).map(norm).filter(Boolean);
 clearSearch.hidden=!q.value;
 searchResults.hidden=!terms.length||!currentMatches.length;
 if(searchResults.hidden){matchesList.replaceChildren();return;}
 const score=v=>terms.reduce((n,term)=>n+Number(v.includes(term)),0);
 const items=currentMatches.slice().sort((a,b)=>score(norm(index.get(b.id).title))-score(norm(index.get(a.id).title)));
 matchesList.replaceChildren();
 for(const t of items.slice(0,resultLimit)){
  const data=index.get(t.id);
  let best='',points=0;
  for(const line of data.lines){
   const hit=score(norm(line));
   if(hit>points){best=line;points=hit;}
   if(points===terms.length)break;
  }
  if(best.length>220){
   const words=best.split(/\s+/),first=words.findIndex(w=>terms.some(term=>norm(w).includes(term)));
   const start=Math.max(0,first-6),clip=words.slice(start,start+27);
   best=(start?'… ':'')+clip.join(' ')+(start+27<words.length?' …':'');
  }
  const li=document.createElement('li'),link=document.createElement('a'),title=document.createElement('strong'),cue=document.createElement('small');
  link.href='#'+t.id;cue.textContent=lessonLabels.get(t.dataset.session);appendMarked(title,data.title,terms);link.append(cue,title);
  if(best){const preview=document.createElement('p');appendMarked(preview,best,terms);link.append(preview);}
  li.append(link);matchesList.append(li);
 }
 moreResults.hidden=items.length<=resultLimit;
}
moreResults.addEventListener('click',()=>{resultLimit+=8;showSearchResults();});
clearSearch.addEventListener('click',()=>{q.value='';resultLimit=8;updateFilter();q.focus();});

let filter='all';
function renderStatus(){
 const count=topics.filter(t=>state.read.includes(t.id)).length;
 statusText.textContent=fa(count)+' از '+fa(topics.length)+' مبحث مطالعه‌شده';
 progress.max=topics.length;progress.value=count;
 for(const lesson of lessons){
  const id=lesson.dataset.lesson;
  const section=topics.filter(t=>t.dataset.session===id);
  const done=section.filter(t=>state.read.includes(t.id)).length;
  const bar=document.getElementById('session-progress-'+id);
  bar.max=section.length;bar.value=done;
  document.getElementById('session-status-'+id).textContent=fa(done)+' از '+fa(section.length)+' مبحث';
 }
 resume.hidden=!state.last||!document.getElementById(state.last);
 if(!resume.hidden)resume.href='#'+state.last;
 for(const t of topics){
  const save=t.querySelector('[data-save]'),read=t.querySelector('[data-read]');
  const saved=state.saved.includes(t.id),done=state.read.includes(t.id);
  save.textContent=saved?'ذخیره شد':'ذخیرهٔ مبحث';save.setAttribute('aria-pressed',saved);
  read.textContent=done?'مطالعه شد':'علامت مطالعه‌شده';read.setAttribute('aria-pressed',done);
 }
}
function updateFilter(){
 filters.forEach(b=>b.setAttribute('aria-pressed',b.dataset.filter===filter));
 const terms=q.value.trim().split(/\s+/).map(norm).filter(Boolean);
 let n=0;
 for(const t of topics){
  const inCategory=filter==='all'||filter===t.dataset.session||(filter==='saved'&&state.saved.includes(t.id));
  t.hidden=!(inCategory&&terms.every(term=>index.get(t.id).normalized.includes(term)));
  if(!t.hidden)n++;
 }
 for(const l of lessons)l.hidden=![...l.querySelectorAll('.topic-shell')].some(t=>!t.hidden);
 currentMatches=topics.filter(t=>!t.hidden);
 reporter.textContent=fa(n)+' مبحث';
 showSearchResults();
 empty.hidden=n!==0;
 empty.textContent=filter==='saved'&&!terms.length?'هنوز مبحثی ذخیره نشده است.':'مبحثی با این جست‌وجو پیدا نشد.';
}
filters.forEach(b=>b.addEventListener('click',()=>{filter=b.dataset.filter;updateFilter();}));
q.addEventListener('input',()=>{resultLimit=8;updateFilter();});
document.querySelector('#expand').addEventListener('click',()=>topics.forEach(t=>{if(!t.hidden)t.firstElementChild.open=true;}));
document.querySelector('#collapse').addEventListener('click',()=>topics.forEach(t=>t.firstElementChild.open=false));
document.addEventListener('click',e=>{
 const b=e.target.closest('button[data-save],button[data-read]');
 if(!b)return;
 const key=b.dataset.save?'saved':'read',id=b.dataset.save||b.dataset.read;
 const adding=!state[key].includes(id);
 state[key]=adding?[...state[key],id]:state[key].filter(v=>v!==id);
 persist();renderStatus();if(key==='saved'&&filter==='saved')updateFilter();
});
for(const t of topics){
 const details=t.firstElementChild;
 details.querySelector('summary').addEventListener('click',()=>{
  if(!details.open){state.last=t.id;persist();renderStatus();}
 });
}
let currentTarget=null;
function reveal(hash,scroll=true){
 if(currentTarget)currentTarget.classList.remove('is-target');
 let id=hash.replace(/^#/,'');
 if(!id)return;
 if(oldAnchors[id])id=oldAnchors[id];
 const el=document.getElementById(id);
 if(!el)return;
 currentTarget=el;el.classList.add('is-target');
 const topic=el.closest('.topic-shell');
 const lesson=el.closest('.lesson');
 if((topic&&topic.hidden)||(lesson&&lesson.hidden)){
  filter='all';q.value='';updateFilter();
 }
 if(topic){
  topic.firstElementChild.open=true;
  state.last=topic.id;persist();renderStatus();
 }
 if(el.closest('.original-doc'))el.closest('.original-doc').open=true;
 if(scroll)requestAnimationFrame(()=>(el.closest('.worked-example')||el).scrollIntoView({block:'start'}));
}
document.addEventListener('click',e=>{
 const link=e.target.closest('a[href^="#"]');
 if(!link||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
 const hash=link.getAttribute('href');
 if(!document.getElementById(hash.slice(1)))return;
 e.preventDefault();
 if(location.hash!==hash)__hs('pushState',null,'',hash);
 reveal(hash);
});
addEventListener('hashchange',()=>reveal(location.hash));
addEventListener('popstate',()=>reveal(location.hash));
renderStatus();updateFilter();reveal(location.hash);
let printState=null;
addEventListener('beforeprint',()=>{
 if(printState)return;
 printState=topics.map(topic=>topic.firstElementChild.open);
 for(const topic of topics){topic.hidden=false;topic.firstElementChild.open=true;}
 for(const lesson of lessons)lesson.hidden=false;
});
addEventListener('afterprint',()=>{
 if(!printState)return;
 topics.forEach((topic,index)=>topic.firstElementChild.open=printState[index]);
 printState=null;
 updateFilter();
});

const memoryStart=document.querySelector('#memory-start'), memoryPattern=document.querySelector('#memory-pattern'), memoryControls=document.querySelector('#memory-controls'), memoryResult=document.querySelector('#memory-result');
const choices=[...memoryControls.querySelectorAll('button')];
const sequence=['circle','square','diamond'];
let answers=[];
memoryStart.addEventListener('click',()=>{
 const start=!memoryPattern.hidden;
 memoryPattern.hidden=start;memoryControls.hidden=!start;
 memoryStart.textContent=start?'الگو را دوباره ببین':'الگو را بپوشان';
 answers=[];memoryResult.textContent='';
 choices.forEach(button=>button.disabled=false);
});
choices.forEach(button=>button.addEventListener('click',()=>{
 answers.push([button.dataset.shape,button.textContent]);
 memoryResult.textContent=answers.map(item=>item[1]).join('، ');
 if(answers.length!==sequence.length)return;
 const correct=answers.every(([shape],i)=>shape===sequence[i]);
 memoryResult.textContent += correct?' · ترتیب درست است.':' · ترتیب الگو دایره، مربع، لوزی بود.';
 choices.forEach(btn=>btn.disabled=true);
}));

const readingKey='disorders-reading-size-v1';
const readerOptions=document.querySelector('#reader-options');
const sizes=[...readerOptions.querySelectorAll('[data-size]')];
function setReadingSize(value){
 const valid=sizes.some(b=>b.dataset.size===value)?value:'normal';
 root.dataset.readingSize=valid;
 sizes.forEach(b=>b.setAttribute('aria-pressed',b.dataset.size===valid));
}
try{setReadingSize(localStorage.getItem(readingKey));}catch{setReadingSize('normal');}
sizes.forEach(b=>b.addEventListener('click',()=>{
 setReadingSize(b.dataset.size);
 try{localStorage.setItem(readingKey,b.dataset.size);}catch{}
 readerOptions.open=false;
 readerOptions.querySelector('summary').focus();
}));
document.addEventListener('pointerdown',event=>{if(readerOptions.open&&!readerOptions.contains(event.target))readerOptions.open=false;});
readerOptions.addEventListener('keydown',event=>{if(event.key==='Escape'){readerOptions.open=false;readerOptions.querySelector('summary').focus();}});
const tableRegions=[...document.querySelectorAll('.table-wrap')];
const checkOverflow=region=>{
 const hint=region.previousElementSibling;
 if(hint?.classList.contains('table-hint'))hint.hidden=region.clientWidth===0||region.scrollWidth<=region.clientWidth+2;
};
if('ResizeObserver' in window){
 const tableObserver=new ResizeObserver(entries=>entries.forEach(entry=>checkOverflow(entry.target)));
 tableRegions.forEach(region=>{checkOverflow(region);tableObserver.observe(region);});
}else{
 const checkTables=()=>tableRegions.forEach(checkOverflow);
 addEventListener('resize',checkTables);
 document.addEventListener('toggle',checkTables,true);
 checkTables();
}
const imageDialog=document.querySelector('#image-dialog'), enlarged=document.querySelector('#enlarged-image'), imageTitle=document.querySelector('#image-dialog-title');
let zoomOrigin=null;
for(const media of document.querySelectorAll('.embedded-figure,.embedded-cover,.worked-media')){
 const img=media.querySelector('img');
 if(!img)continue;
 const button=document.createElement('button');
 button.type='button';button.className='zoom-trigger';button.textContent='بزرگ‌نمایی';
 if(img.alt)button.setAttribute('aria-label','بزرگ‌نمایی: '+img.alt);
 button.addEventListener('click',()=>{
  zoomOrigin=button;
  enlarged.alt=img.alt;
  enlarged.src=img.currentSrc||img.src;
  const caption=media.querySelector('figcaption')?.textContent.trim()||img.alt;
  imageTitle.textContent=caption||'نمای بزرگ تصویر';
  imageDialog.showModal();
 });
 media.append(button);
}
document.querySelector('#close-image').addEventListener('click',()=>imageDialog.close());
imageDialog.addEventListener('close',()=>{
 enlarged.removeAttribute('src');
 zoomOrigin?.focus({preventScroll:true});
 zoomOrigin=null;
});
imageDialog.addEventListener('click',event=>{
 if(event.target!==imageDialog)return;
 const box=imageDialog.getBoundingClientRect();
 if(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom)imageDialog.close();
});

const reviewKey='disorders-active-review-v1';
const reviewDialog=document.querySelector('#review-dialog');
const reviewStatus=document.querySelector('#review-status');
const dueList=document.querySelector('#review-due'),upcomingList=document.querySelector('#review-upcoming'),laterBox=document.querySelector('#review-later');
const startReview=document.querySelector('#start-review');
const editPanel=document.querySelector('#review-edit'),runPanel=document.querySelector('#review-run');
const questionField=document.querySelector('#review-question'),noteField=document.querySelector('#review-note');
const editStatus=document.querySelector('#review-edit-status'),scheduleButton=document.querySelector('#review-add'),reviewNow=document.querySelector('#review-now');
const answerBox=document.querySelector('#review-answer'),revealAnswer=document.querySelector('#review-reveal'),sourceLink=document.querySelector('#review-source');
const reviewTopics=new Map(topics.map(t=>[t.id,t.querySelector('summary h3').textContent.trim()]));
const day=24*60*60*1000;
let reviewData={},activeReview=null,reviewOrigin=null,readyIds=[];
try{
 const stored=JSON.parse(localStorage.getItem(reviewKey)||'{}');
 for(const [id,item] of Object.entries(stored)){
  if(reviewTopics.has(id)&&item&&typeof item==='object'){
   reviewData[id]={question:String(item.question||''),note:String(item.note||''),due:Number.isFinite(item.due)?item.due:null};
  }
 }
}catch{}
function record(id){
 return reviewData[id]??={question:'',note:'',due:null};
}
function saveReview(){
 try{localStorage.setItem(reviewKey,JSON.stringify(reviewData));return true;}catch{return false;}
}
function drawReview(){
 const now=Date.now();
 const scheduled=Object.entries(reviewData).filter(([,item])=>Number.isFinite(item.due)).sort((a,b)=>a[1].due-b[1].due);
 const ready=scheduled.filter(([,item])=>item.due<=now);
 const pending=scheduled.filter(([,item])=>item.due>now);
 readyIds=ready.map(([id])=>id);
 startReview.hidden=!ready.length;
 reviewStatus.textContent=ready.length?fa(ready.length)+' مبحث آمادهٔ مرور است.':pending.length?'مرورهای بعدی زمان‌بندی شده‌اند.':'برای شروع، از داخل یک مبحث آن را به صف مرور اضافه کنید.';
 laterBox.hidden=!pending.length;
 document.querySelector('#review-later-count').textContent=fa(pending.length);
 dueList.replaceChildren();upcomingList.replaceChildren();
 function add(list,id,due){
  const li=document.createElement('li'),button=document.createElement('button'),label=document.createElement('span');
  button.type='button';label.textContent=reviewTopics.get(id);button.append(label);
  if(due>now){const when=document.createElement('small');when.textContent=fa(Math.ceil((due-now)/day))+' روز دیگر';button.append(when);}
  button.addEventListener('click',()=>openReview(id,'run',button));
  li.append(button);list.append(li);
 }
 ready.forEach(([id,item])=>add(dueList,id,item.due));
 pending.forEach(([id,item])=>add(upcomingList,id,item.due));
}
function showReviewMode(mode){
 const item=record(activeReview),edit=mode==='edit';
 editPanel.hidden=!edit;runPanel.hidden=edit;
 if(edit){
  questionField.value=item.question;noteField.value=item.note;
  scheduleButton.textContent=item.due===null?'افزودن به صف مرور':'مرور را از صف بردار';
  reviewNow.hidden=item.due===null;
  editStatus.textContent=item.due===null?'':'مبحث در برنامهٔ مرور است.';
 }else{
  document.querySelector('#review-prompt').textContent=item.question.trim()||'مفهوم اصلی «'+reviewTopics.get(activeReview)+'» را از حافظه توضیح بده.';
  document.querySelector('#review-answer-text').textContent=item.note.trim()||'برای این مبحث هنوز یادداشتی ننوشته‌ای.';
  sourceLink.href='#'+activeReview;
  answerBox.hidden=true;revealAnswer.hidden=false;
 }
}
function openReview(id,mode,origin){
 activeReview=id;reviewOrigin=origin;
 document.querySelector('#review-dialog-title').textContent=reviewTopics.get(id);
 showReviewMode(mode);
 reviewDialog.showModal();
}
document.querySelectorAll('[data-topic-review]').forEach(button=>{
 button.addEventListener('click',()=>openReview(button.closest('.topic-shell').id,'edit',button));
});
startReview.addEventListener('click',()=>{if(readyIds.length)openReview(readyIds[0],'run',startReview);});
for(const input of [questionField,noteField])input.addEventListener('input',()=>{
 const item=record(activeReview);
 item.question=questionField.value;item.note=noteField.value;
 editStatus.textContent=saveReview()?'یادداشت ذخیره شد.':'ذخیرهٔ محلی در این مرورگر ممکن نیست.';
});
scheduleButton.addEventListener('click',()=>{
 const item=record(activeReview);
 const adding=item.due===null;
 item.due=adding?Date.now():null;
 const saved=saveReview();drawReview();showReviewMode('edit');
 editStatus.textContent=saved?(adding?'به صف مرور اضافه شد.':'از صف مرور برداشته شد.'):'ذخیرهٔ محلی در این مرورگر ممکن نیست.';
});
reviewNow.addEventListener('click',()=>showReviewMode('run'));
document.querySelector('#review-edit-mode').addEventListener('click',()=>showReviewMode('edit'));
revealAnswer.addEventListener('click',()=>{answerBox.hidden=false;revealAnswer.hidden=true;sourceLink.focus();});
document.querySelectorAll('[data-review-days]').forEach(button=>button.addEventListener('click',()=>{
 record(activeReview).due=Date.now()+Number(button.dataset.reviewDays)*day;
 saveReview();drawReview();reviewDialog.close();
}));
sourceLink.addEventListener('click',()=>reviewDialog.close());
document.querySelector('#close-review').addEventListener('click',()=>reviewDialog.close());
reviewDialog.addEventListener('close',()=>{
 if(reviewOrigin&&document.contains(reviewOrigin)&&!reviewOrigin.hidden)reviewOrigin.focus({preventScroll:true});
 else document.querySelector('#review-heading').scrollIntoView({block:'nearest'});
 activeReview=null;reviewOrigin=null;
});
addEventListener('focus',drawReview);
drawReview();

(()=>{
 const key='disorders-personal-highlights-v1';
 const panel=document.querySelector('#my-highlights'), list=document.querySelector('#highlight-list');
 const status=document.querySelector('#highlight-status'), tool=document.querySelector('#make-highlight');
 const byTopic=new Map(topics.map(t=>[t.id,t.querySelector('.text-content')]));
 const usableCSS=typeof Highlight==='function'&&Boolean(window.CSS?.highlights);
 let stored=[],candidate=null,active=null;
 try{
  const saved=JSON.parse(localStorage.getItem(key)||'[]');
  if(Array.isArray(saved))stored=saved.filter(h=>h&&typeof h.id==='string'&&byTopic.has(h.topic)&&typeof h.quote==='string'&&Number.isInteger(h.start)&&Number.isInteger(h.end)&&h.start>=0&&h.end>h.start);
 }catch{}
 function write(){
  try{localStorage.setItem(key,JSON.stringify(stored));return true;}catch{return false;}
 }
 function pieces(content){
  const walker=document.createTreeWalker(content,NodeFilter.SHOW_TEXT,{acceptNode(n){
   return n.parentElement.closest('button,.table-hint,.memory-demo,.ponzo')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT;
  }});
  const result=[];let node,offset=0;
  while((node=walker.nextNode())){
   if(!node.length)continue;
   result.push({node,offset,end:offset+node.length});offset+=node.length;
  }
  return result;
 }
 /* متن جزوه ویرایش می‌شود؛ جای هر هایلایت با جملهٔ ذخیره‌شده‌اش تطبیق داده می‌شود. */
 const plain=t=>t.replace(/[^\p{L}\p{N}]/gu,'');
 const flatCache=new Map();
 function flat(topic){
  if(!flatCache.has(topic)){
   const raw=pieces(byTopic.get(topic)).map(p=>p.node.data).join(''),map=[];let text='';
   for(let i=0;i<raw.length;i++)if(plain(raw[i])){text+=raw[i];map.push(i);}
   flatCache.set(topic,{raw,text,map});
  }
  return flatCache.get(topic);
 }
 for(const item of stored){
  const want=plain(item.quote);if(!want)continue;
  const {raw,text,map}=flat(item.topic);
  if(plain(raw.slice(item.start,item.end))===want)continue;
  let best=-1;
  for(let at=text.indexOf(want);at>=0;at=text.indexOf(want,at+1))
   if(best<0||Math.abs(map[at]-item.start)<Math.abs(map[best]-item.start))best=at;
  if(best>=0){item.start=map[best];item.end=map[best+want.length-1]+1;}
 }
 function rangeFor(item, nodes){
  const first=nodes.find(n=>item.start<n.end),last=nodes.find(n=>item.end<=n.end);
  if(!first||!last||item.start<first.offset||item.end<=last.offset)return null;
  const r=document.createRange();
  r.setStart(first.node,item.start-first.offset);r.setEnd(last.node,item.end-last.offset);
  return r;
 }
 function paint(){
  if(usableCSS){
   const marked=[],selected=[];
   const cache=new Map();
   for(const item of stored){
    if(!cache.has(item.topic))cache.set(item.topic,pieces(byTopic.get(item.topic)));
    const r=rangeFor(item,cache.get(item.topic));
    if(r)(item.id===active?selected:marked).push(r);
   }
   CSS.highlights.set('personal-study',new Highlight(...marked));
   const activeHighlight=new Highlight(...selected);activeHighlight.priority=1;
   CSS.highlights.set('personal-active',activeHighlight);
   return;
  }
  document.querySelectorAll('mark.local-study-mark').forEach(m=>{const parent=m.parentNode;m.replaceWith(...m.childNodes);parent.normalize();});
  for(const [id,content] of byTopic){
   const marks=stored.filter(h=>h.topic===id);if(!marks.length)continue;
   for(const part of pieces(content)){
    const spans=marks.filter(h=>h.start<part.end&&h.end>part.offset).map(h=>[Math.max(0,h.start-part.offset),Math.min(part.node.length,h.end-part.offset),h.id===active]);
    if(!spans.length)continue;
    const endpoints=[0,part.node.length,...spans.flatMap(([start,end])=>[start,end])].sort((a,b)=>a-b);
    const replacement=document.createDocumentFragment();
    for(let i=1;i<endpoints.length;i++){
     const start=endpoints[i-1],end=endpoints[i];if(start===end)continue;
     const overlapping=spans.filter(span=>span[0]<=start&&span[1]>=end);
     const str=part.node.data.slice(start,end);
     if(!overlapping.length)replacement.append(document.createTextNode(str));
     else{
      const m=document.createElement('mark');
      m.className='local-study-mark'+(overlapping.some(span=>span[2])?' active':'');
      m.textContent=str;replacement.append(m);
     }
    }
    part.node.replaceWith(replacement);
   }
  }
 }
 function draw(message){
  list.replaceChildren();
  status.textContent=message||(stored.length?fa(stored.length)+' هایلایت ذخیره شده است.':'بخشی از متن یک مبحث را انتخاب کن و «هایلایت» را بزن.');
  for(const item of stored){
   const li=document.createElement('li'),jump=document.createElement('a'),title=document.createElement('small'),quote=document.createElement('strong'),remove=document.createElement('button');
   jump.href='#'+item.topic;title.textContent=byTopic.get(item.topic).closest('article').querySelector('h3').textContent;
   quote.textContent=item.quote.length>220?item.quote.slice(0,219)+'…':item.quote;
   jump.append(title,quote);
   jump.addEventListener('click',e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0)return;
    e.preventDefault();e.stopPropagation();
    if(location.hash!==jump.hash)__hs('pushState',null,'',jump.hash);
    active=item.id;paint();reveal(jump.hash,false);
    requestAnimationFrame(()=>{
     const r=rangeFor(item,pieces(byTopic.get(item.topic))),rect=r?.getClientRects()[0];
     if(rect)window.scrollBy(0,rect.top-115);
     else byTopic.get(item.topic).scrollIntoView({block:'start'});
    });
   });
   remove.type='button';remove.textContent='حذف';remove.setAttribute('aria-label','حذف هایلایت: '+quote.textContent);
   remove.addEventListener('click',()=>{
    stored=stored.filter(h=>h.id!==item.id);
    if(active===item.id)active=null;
    const ok=write();paint();draw(ok?'هایلایت حذف شد.':'مرورگر این تغییر را برای باز شدن بعدی ذخیره نکرد.');
    (list.querySelector('a')||panel.querySelector('h2')).focus({preventScroll:true});
   });
   li.append(jump,remove);list.append(li);
  }
 }
 panel.querySelector('h2').tabIndex=-1;
 function updateSelection(){
  const selection=getSelection();
  if(!selection||selection.isCollapsed||!selection.rangeCount){candidate=null;tool.hidden=true;return;}
  const r=selection.getRangeAt(0);
  const element=r.startContainer.nodeType===Node.ELEMENT_NODE?r.startContainer:r.startContainer.parentElement;
  const content=element?.closest('.topic .text-content');
  if(!content||!content.contains(r.endContainer)){candidate=null;tool.hidden=true;return;}
  const selected=[];
  for(const part of pieces(content)){
   const n=part.node;
   if(!r.intersectsNode(n))continue;
   const begin=n===r.startContainer?r.startOffset:0;
   const finish=n===r.endContainer?r.endOffset:n.length;
   if(finish>begin)selected.push([part.offset+begin,part.offset+finish,n.data.slice(begin,finish)]);
  }
  const quote=selected.map(part=>part[2]).join('').trim();
  if(!quote){candidate=null;tool.hidden=true;return;}
  candidate={topic:content.closest('article').id,start:selected[0][0],end:selected[selected.length-1][1],quote};
  const rect=r.getBoundingClientRect();
  if(!rect.width||!rect.height||rect.bottom<65||rect.top>innerHeight){tool.hidden=true;return;}
  tool.hidden=false;
  tool.style.left=Math.max(8,Math.min(innerWidth-tool.offsetWidth-8,rect.left+(rect.width-tool.offsetWidth)/2))+'px';
  tool.style.top=Math.max(64,Math.min(innerHeight-tool.offsetHeight-8,rect.top>115?rect.top-tool.offsetHeight-8:rect.bottom+8))+'px';
 }
 function saveSelection(){
  if(!candidate)return;
  const {topic,start,end,quote}=candidate;
  if(stored.some(h=>h.topic===topic&&h.start===start&&h.end===end)){getSelection()?.removeAllRanges();candidate=null;tool.hidden=true;return;}
  const id=Date.now().toString(36)+Math.random().toString(36).slice(2);
  stored.unshift({id,topic,start,end,quote});active=null;
  const ok=write();getSelection()?.removeAllRanges();candidate=null;tool.hidden=true;paint();
  draw(ok?'هایلایت ذخیره شد.':'مرورگر این هایلایت را برای باز شدن بعدی ذخیره نکرد.');
 }
 tool.addEventListener('pointerdown',e=>e.preventDefault());
 tool.addEventListener('click',saveSelection);
 document.addEventListener('selectionchange',updateSelection);
 addEventListener('scroll',()=>{if(candidate)updateSelection();},{passive:true});
 addEventListener('resize',()=>{if(candidate)updateSelection();});
 paint();draw();
})();

(()=>{
 function openMap(){
  const m=location.hash.match(/^#s(\d+)$/);
  if(m){const map=document.getElementById('session-map-'+m[1]);if(map)map.open=true;}
 }
 document.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="#s"]');
  if(a&&/^#s\d+$/.test(a.hash)&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey)requestAnimationFrame(openMap);
 });
 addEventListener('hashchange',openMap);addEventListener('popstate',openMap);openMap();
 const mirrors=new Map([...document.querySelectorAll('.map-branch')].map(x=>[x.dataset.mapTopic,x]));
 for(const [id,branch] of mirrors){
  const button=document.getElementById(id)?.querySelector('[data-read]');
  if(!button)continue;
  const sync=()=>branch.dataset.studied=button.getAttribute('aria-pressed')==='true';
  sync();new MutationObserver(sync).observe(button,{attributes:true,attributeFilter:['aria-pressed']});
 }
})();
