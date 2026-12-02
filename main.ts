import{mkdirSync as M,readdirSync as D,readFileSync as R,writeFileSync as W}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',{min,max,floor:fl,trunc:tr,sign:sg}=Math;
const[ED,EV,ER,EN,EA,EU,EC]='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(e=>({e})),E=v=>!!v?.e,U=v=>{if(E(v))throw v;return v},rc=s=>[s.charCodeAt(0)-64,+s.slice(1)],asts=new Map(),fin=x=>{if(!isFinite(x))throw EU;return x};
const TOK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const NUM=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const T=v=>v===null?3:E(v)?4:{n:0,s:1,b:2}[(typeof v)[0]];
const N=v=>{const t=T(U(v));if(!t)return v;if(t>1)return t>2?0:+v;const m=NUM.exec(v);if(!m)throw EV;return m[2]?+m[1]/100:+m[1]};
const S=v=>{const t=T(U(v));return t===1?v:t===3?'':t===2?v?'TRUE':'FALSE':v?''+ +v.toPrecision(15):'0'};
const B=v=>{const t=T(U(v));if(t>1)return t===3?!1:v;if(!t)return!!v;const u=v.toUpperCase();if(u==='TRUE')return!0;if(u==='FALSE')return!1;throw EV};
const cmpV=(a,b)=>{
if(a===b)return 0;const z=v=>!T(v)?0:T(v)<2?'':!1;
if(a===null)a=z(b);else if(b===null)b=z(a);
const ra=T(a),rb=T(b);if(ra!==rb)return ra-rb;
if(ra===1)a=a.toLowerCase(),b=b.toLowerCase();
return a<b?-1:a>b?1:0;
};
function parse(src){
const ts=[];for(let k=0,m;src.slice(k).trim();k=TOK.lastIndex){TOK.lastIndex=k;if(!(m=TOK.exec(src)))return[0,EV];ts.push(m)}
let i=0,cmp;const op=v=>ts[i]?.[5]===v;
const prim=()=>{
const t=ts[i++];if(!t)return[0,EV];
if(t[1])return[0,+t[1]];if(t[2])return[0,t[2].slice(1,-1).replaceAll('""','"')];
if(t[3]){const[p,q]=t[3].replaceAll('$','').split(':'),[a,b]=rc(p),[c,d]=q?rc(q):[a,b];return[q?2:1,min(a,c),min(b,d),max(a,c),max(b,d)]}
if(t[4]){const w=t[4].toUpperCase();if(!op('('))return[0,w==='TRUE'?!0:w==='FALSE'?!1:EN];const a=[];for(i++;!op(')')&&i<ts.length;op(',')&&i++)a.push(cmp());return op(')')&&i++,[3,w,a]}
const e=t[5]==='('?cmp():[0,EV];return t[5]==='('&&op(')')&&i++,e};
const un=()=>op('-')||op('+')?[4,ts[i++][5],un()]:prim(),pct=()=>{let a=un();for(;op('%');i++)a=[4,'%',a];return a};
cmp=[['^'],['*','/'],['+','-'],['&'],['=','<>','<','>','<=','>=']].reduce((nx,ops)=>()=>{let a=nx();for(;ts[i]&&ops.includes(ts[i][5]);)a=[5,ts[i++][5],a,nx()];return a},pct);
const r=cmp();return i<ts.length?[0,EV]:r;
}
function runSheet(text){
const at=new Map(),fm=[];
for(const l of text.split(/\r?\n/))if(l){
const t=l.indexOf('\t'),ref=l.slice(0,t),s=l.slice(t+1),[c,r]=rc(ref);
if(s[0]==='='){const z=s.slice(1),x={ref,c,r,f:1,ast:asts.get(z)??(asts.set(z,parse(z)),asts.get(z))};at.set(r*32+c,x);fm.push(x)}
else at.set(r*32+c,{v:s[0]==="'"?s.slice(1):s==='TRUE'?!0:s==='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(s)?+s:s});
}
for(const f of fm){const o=new Set(),w=n=>{const k=n[0];if(k===1||k===2)for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++){const g=at.get(r*32+c);g?.f&&o.add(g)}else if(k>2)(k===3?n[2]:n.slice(2)).map(w)};w(f.ast);f.d=o}
for(const f of fm){const s=new Set(f.d),q=[...s];for(const x of q){if(x===f){f.ci=1;break}for(const y of x.d)s.has(y)||(s.add(y),q.push(y))}}
const get=(c,r)=>{const x=at.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(x.ci)return EC;if(!('v'in x))try{x.v=ev(x.ast)??0}catch(e){x.v=E(e)?e:EV}return x.v};
const rect=n=>n[0]&&n[0]<3?n.slice(1):0,rq=n=>{const q=rect(n);if(!q)throw EV;return q},cells=(q,c1)=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=(c1?q[0]:q[2]);c++)o.push(get(c,r));return o};
const nums=a=>{const o=[];for(const x of a){const q=rect(x);if(q)for(const v of cells(q))!T(U(v))&&o.push(v);else o.push(N(ev(x)))}return o};
const lk=(v,ls,t)=>{let f=-1;for(let k=0;k<ls.length;k++){const x=ls[k];if(x===null||E(x)||T(x)!==T(v))continue;const o=cmpV(x,v);if(!t){if(!o)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f};
const wi=n=>tr(N(ev(n))),bad=(a,l,h=l)=>{if(a.length<l||a.length>h)throw EV},sm=x=>x.reduce((s,y)=>s+y,0),mm=(a,g)=>{const x=nums(a);return x.length?x.reduce(g):0};
const lv=a=>{const v=ev(a[0]);if(v===null)throw EA;return[v,rq(a[1])]};
const sd=(a,L)=>{bad(a,1,2);const t=S(ev(a[0])),n=a[1]?wi(a[1]):1;if(n<0)throw EV;return L?t.slice(0,n):n?t.slice(-n):''};
const pt=(a,k)=>{bad(a,1);const n=fl(N(ev(a[0])));if(n<61||n>2958465)throw EU;const d=new Date((n-25569)*864e5);return!k?d.getUTCFullYear():k<2?d.getUTCMonth()+1:d.getUTCDate()};
const F={
SUM:a=>fin(sm(nums(a))),AVERAGE:a=>{const x=nums(a);if(!x.length)throw ED;return fin(sm(x)/x.length)},
MIN:a=>mm(a,(m,y)=>y<m?y:m),MAX:a=>mm(a,(m,y)=>y>m?y:m),
COUNT:a=>a.reduce((n,x)=>{const q=rect(x);if(q)return n+cells(q).filter(v=>!T(v)).length;try{const v=ev(x);if(v!==null)N(v),n++}catch{}return n},0),
IF:a=>(bad(a,2,3),B(ev(a[0]))?ev(a[1]):a[2]?ev(a[2]):!1),
VLOOKUP:a=>{bad(a,3,4);const[v,q]=lv(a),c=wi(a[2]),ap=a[3]?B(ev(a[3])):!0;if(c<1)throw EV;if(c>q[2]-q[0]+1)throw ER;const k=lk(v,cells(q,1),ap?1:0);if(k<0)throw EA;return U(get(q[0]+c-1,q[1]+k))},
INDEX:a=>{bad(a,2,3);const q=rq(a[0]);let r=wi(a[1]),c=a[2]?wi(a[2]):1;if(!a[2]&&q[1]===q[3]&&q[2]>q[0])c=r,r=1;if(r<1||c<1)throw EV;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)throw ER;return U(get(q[0]+c-1,q[1]+r-1))},
MATCH:a=>{bad(a,2,3);const[v,q]=lv(a),t=a[2]?sg(wi(a[2])):1;if(q[1]!==q[3]&&q[0]!==q[2])throw EA;const k=lk(v,cells(q),t);if(k<0)throw EA;return k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rect(x);for(const v of q?cells(q):[ev(x)])s+=S(v)}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),LEN:a=>(bad(a,1),S(ev(a[0])).length),
DATE:a=>{bad(a,3);const[y,m,d]=a.map(wi),s=Date.UTC(y,m-1,d)/864e5+25569;if(y<1900||y>9999||s<61||s>2958465||!isFinite(s))throw EU;return s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function ev(n){
const[k,op,p,q]=n;
if(!k)return U(op);if(k===1)return U(get(op,p));if(k===2)throw EV;
if(k===3){if(!Object.hasOwn(F,op))throw EN;return F[op](p)}
if(k===4){const v=ev(p);return op==='+'?v:op==='%'?N(v)/100:-N(v)||0}
if(op==='&')return S(ev(p))+S(ev(q));
if('=<><=>='.includes(op)){const o=cmpV(ev(p),ev(q));return op==='='?!o:op==='<>'?!!o:op==='<'?o<0:op==='>'?o>0:op==='<='?o<=0:o>=0}
const x=N(ev(p)),y=N(ev(q));
if(op==='/'&&!y||op==='^'&&!x&&y<0)throw ED;if(op==='^'&&!x&&!y)throw EU;
return fin(op==='+'?x+y:op==='-'?x-y:op==='*'?x*y:op==='/'?x/y:x**y);
}
return fm.map(f=>{const v=get(f.c,f.r),t=T(v);return`${f.ref}\t${t===4?v.e:t===2?v?'TRUE':'FALSE':t===1?JSON.stringify(v):t===3?'0':''+(v||0)}\n`}).join('');
}
for(const id of D(I).sort())M(`${O}/${id}`,{recursive:!0}),W(`${O}/${id}/values.txt`,runSheet(R(`${I}/${id}/workbook.txt`,'utf8')));
