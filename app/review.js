/* Spaced review shared by the home page and Daily-Review.html.
   Each answered item is kept as {b: box, d: due day number}; a right answer moves it one box up, a wrong one back to the start. */
(function(){
const {J,W}=App,STEPS=[1,3,7,16,35],KEY='app:srs',NEW=10,MAX=20;
const today=()=>{const d=new Date();return Math.floor((d-d.getTimezoneOffset()*6e4)/864e5)};
let all;
const load=()=>all||(all=fetch('app/cards.json').then(r=>{if(!r.ok)throw r.status;return r.json()}).catch(e=>{all=null;throw e}));
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
/* new items already met today count against the daily allowance */
const fresh=()=>{const x=J('app:new',{});return x.d===today()?x.n:0};
const plan=(cards,course)=>{
 const s=J(KEY,{}),t=today(),mine=cards.filter(c=>!course||c.c===course);
 const due=mine.filter(c=>s[c.id]&&s[c.id].d<=t).sort((a,b)=>s[a.id].d-s[b.id].d);
 const by={};shuffle(mine.filter(c=>!s[c.id])).forEach(c=>(by[c.c]=by[c.c]||[]).push(c));
 /* take new items from each course in turn */
 const lists=Object.values(by),nw=[];for(let i=0;lists.some(l=>l[i]);i++)lists.forEach(l=>l[i]&&nw.push(l[i]));
 const room=Math.max(0,Math.min(NEW-fresh(),MAX-due.length));
 return{due:due.length,left:due.length+Math.min(nw.length,Math.max(0,NEW-fresh())),items:shuffle([...due.slice(0,MAX),...nw.slice(0,room)]),known:mine.filter(c=>s[c.id]&&s[c.id].b>=3).length,total:mine.length};
};
const answer=(c,ok)=>{
 const s=J(KEY,{}),o=s[c.id],t=today();
 if(!o)W('app:new',{d:t,n:fresh()+1});
 const b=ok?Math.min((o?o.b:0)+1,STEPS.length):0;
 s[c.id]={b,d:t+(ok?STEPS[b-1]:1)};W(KEY,s);
};
/* extra practice when nothing is due: does not touch the schedule */
const extra=(cards,course)=>shuffle(cards.filter(c=>!course||c.c===course)).slice(0,10);
window.Review={load,plan,answer,extra,shuffle};
})();
