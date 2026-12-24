/* Moves reading progress between devices as a text code. Merging never lowers progress on this device. */
(function(){
const OK=/^(app:(done|last|days|srs|new)|ldmm:|ld(Read|Best|Last|Known|Wrong|HL|IK)$|cog(Read|Best|HL|Prac)$|lrn(Read|Best|Last|Act|Qz|HL)$|ce(Seen|Best)$|(disorders|cognitive)-(explorer|review|highlights?)|learning-illustrated-v1$|sk-v3$|skc2$|tw1$)/;
const obj=x=>x&&typeof x==='object'&&!Array.isArray(x);
const merge=(a,b)=>{
 if(a===undefined||a===null)return b;if(b===undefined||b===null)return a;
 if(Array.isArray(a)&&Array.isArray(b)){const s=new Set(a.map(x=>JSON.stringify(x)));return[...a,...b.filter(x=>!s.has(JSON.stringify(x)))]}
 if(obj(a)&&obj(b)){
  if(a.at&&b.at)return b.at>a.at?b:a;                       /* where the reader stopped */
  if('b'in a&&'d'in a&&'b'in b&&'d'in b)return b.d>a.d?b:a; /* review schedule: the later answer */
  if('d'in a&&'n'in a&&'d'in b&&'n'in b)return a.d===b.d?{d:a.d,n:Math.max(a.n,b.n)}:a.d>b.d?a:b;
  const o={...a};for(const k of Object.keys(b))if(k!=='__proto__')o[k]=merge(a[k],b[k]);return o}
 if(typeof a==='number'&&typeof b==='number')return Math.max(a,b);
 if(typeof a==='boolean'&&typeof b==='boolean')return a||b;
 return a;
};
const parse=s=>{try{return JSON.parse(s)}catch{return undefined}};
const pipe=async(u8,S)=>new Uint8Array(await new Response(new Blob([u8]).stream().pipeThrough(S)).arrayBuffer());
const b64=u=>{let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode(...u.subarray(i,i+8192));return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
const un64=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
async function code(){
 const d={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(OK.test(k))d[k]=localStorage.getItem(k)}
 return'ZN1.'+b64(await pipe(new TextEncoder().encode(JSON.stringify(d)),new CompressionStream('gzip')));
}
/* returns how many records were read; throws if the text is not a code */
async function apply(text){
 const m=text.replace(/\s+/g,'').match(/ZN1\.([\w-]+)/);if(!m)throw Error('format');
 const d=JSON.parse(new TextDecoder().decode(await pipe(un64(m[1]),new DecompressionStream('gzip'))));
 if(!obj(d))throw Error('format');
 let n=0;for(const k of Object.keys(d)){if(!OK.test(k)||typeof d[k]!=='string')continue;
  const cur=localStorage.getItem(k),a=cur===null?undefined:parse(cur),b=parse(d[k]);
  if(cur===null)localStorage.setItem(k,d[k]);
  else if(a!==undefined&&b!==undefined)localStorage.setItem(k,JSON.stringify(merge(a,b)));
  n++}
 return n;
}
window.Transfer={code,apply,merge};
})();
