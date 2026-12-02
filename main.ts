import{mkdirSync as M,readdirSync as D,readFileSync as R,writeFileSync as W}from'fs';
const[IN,OUT]=['INPUT','OUTPUT'].map(k=>process.env[`MAKEFUN_${k}_DIR`]??'/'+k.toLowerCase()),{min,max,floor:fl,trunc:tr,sign:sg}=Math;
const[ED,EV,ER,EN,EA,EU,EC]='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(e=>({e}));
const NS=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/,RF=/^\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?(?![\w.(])/;
const no=(b,e)=>{if(b)throw e},ie=v=>!!v?.e,O=v=>(no(ie(v),v),v),fn=n=>(no(!isFinite(n),EU),n);
const K=v=>v===null?3:ie(v)?4:{n:0,s:1,b:2}[(typeof v)[0]],xy=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const N=v=>{const k=K(O(v));if(!k)return v;if(k>1)return k>2?0:+v;const m=NS.exec(v);return no(!m,EV),m[2]?+m[1]/100:+m[1]};
const T=v=>{const k=K(O(v));return k===1?v:k===3?'':k===2?v?'TRUE':'FALSE':v?''+ +v.toPrecision(15):'0'};
const B=v=>{const k=K(O(v));if(k>1)return k===3?!1:v;if(!k)return!!v;const u=v.toUpperCase();return no(u!=='TRUE'&&u!=='FALSE',EV),u==='TRUE'};
const C=(a,b)=>{if(a===b)return 0;const z=w=>!K(w)?0:K(w)<2?'':!1;let x=a===null?z(b):a,y=b===null?z(a):b,p=K(x),q=K(y);return p!==q?p-q:p===1?(x=x.toLowerCase(),y=y.toLowerCase(),x<y?-1:x>y?1:0):x<y?-1:x>y?1:0};
const LEX=[[0,/^\d+(?:\.\d+)?/,v=>+v],[1,/^"(?:[^"]|"")*"/,v=>v.slice(1,-1).replaceAll('""','"')],[2,RF,v=>v],[3,/^[A-Za-z_][\w.]*/,v=>v.toUpperCase()],[4,/^(?:<>|<=|>=|[-+*/^&=<>%(),])/,v=>v]];
function lx(s){
const t=[];
for(let p=0,m,z;p<s.length;){if(s[p]<=' '){p++;continue}z=s.slice(p);const h=LEX.find(([,r])=>m=r.exec(z));if(!h)return;t.push([h[0],h[2](m[0])]);p+=m[0].length}
return t;
}
function cp(s){
const t=lx(s);if(!t)return[0,EV];let i=0;const op=v=>t[i]?.[0]===4&&t[i][1]===v;
const pr=()=>{
const k=t[i++];no(!k,EV);const[tp,vl]=k;
if(tp<2)return[0,vl];
if(tp===2){const[p,q]=vl.replaceAll('$','').split(':'),[a,b]=xy(p),[c,d]=q?xy(q):[a,b];return[q?2:1,min(a,c),min(b,d),max(a,c),max(b,d)]}
if(tp===3){if(!op('('))return[0,vl==='TRUE'?!0:vl==='FALSE'?!1:EN];i++;const ag=[];if(!op(')'))for(;;){ag.push(cm_());if(!op(','))break;i++}return no(!op(')'),EV),i++,[3,vl,ag]}
const w=(no(vl!=='(',EV),cm_());return no(!op(')'),EV),i++,w;
};
const un=()=>op('+')||op('-')?[4,t[i++][1],un()]:pr(),pc=()=>{let n=un();for(;op('%');i++)n=[5,0,n];return n};
const bn=(nx,ops)=>()=>{let a=nx();for(;t[i]?.[0]===4&&ops.includes(t[i][1]);)a=[6,t[i++][1],a,nx()];return a};
const cm_=bn(bn(bn(bn(bn(pc,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
try{const tr=cm_();return i===t.length?tr:[0,EV]}catch(e){return[0,ie(e)?e:EV]}
}
function rb(text){
const g=new Map(),fs=[];
for(const ln of text.split(/\r?\n/))if(ln){
const tb=ln.indexOf('\t'),rf=ln.slice(0,tb),bd=ln.slice(tb+1),[c,r]=xy(rf),ky=r*64+c;
if(bd[0]==='='){const it={rf,c,r,f:1,ast:cp(bd.slice(1)),dp:new Set(),cy:0};g.set(ky,it);fs.push(it)}
else g.set(ky,{v:bd[0]==="'"?bd.slice(1):bd==='TRUE'?!0:bd==='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(bd)?+bd||0:bd});
}
const ad=(n,s,k=n[0])=>{if(k===1||k===2)for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++){const t=g.get(r*64+c);t?.f&&s.add(t)}else if(k>2)(k===3?n[2]:n.slice(2)).map(x=>ad(x,s))};
for(const x of fs)ad(x.ast,x.dp);
for(const x of fs){const s=new Set(x.dp),q=[...s];for(const u of q){if(u===x){x.cy=1;break}for(const v of u.dp)s.has(v)||(s.add(v),q.push(v))}}
const G=(c,r)=>{const x=g.get(r*64+c);if(!x)return null;if(!x.f)return x.v;if(x.cy)return EC;if(!('v'in x))try{x.v=E(x.ast)??0}catch(e){x.v=ie(e)?e:EV}return x.v};
const rc=n=>n[0]===1||n[0]===2?n.slice(1):0,Q=n=>{const q=rc(n);return no(!q,EV),q};
const S=(q,c1)=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=(c1?q[0]:q[2]);c++)o.push(G(c,r));return o};
const Z=ag=>{const o=[];for(const a of ag){const q=rc(a);if(q){for(const v of S(q))!K(O(v))&&o.push(v)}else o.push(N(E(a)))}return o};
const I=n=>tr(N(E(n))),A=(a,l,h=l)=>no(a.length<l||a.length>h,EV);
const L=(v,ls,m)=>{let h=-1,k=K(v);for(let i=0;i<ls.length;i++){const u=ls[i];if(K(u)!==k)continue;const o=C(u,v);if(!m){if(!o)return i}else if(m>0?o<=0:o>=0)h=i;else break}return h};
const ex=(a,g)=>{const x=Z(a);return x.length?x.reduce(g):0},sm=x=>x.reduce((s,y)=>s+y,0),V=(a,f)=>{const k=E(a[0]);return no(k===null,EA),f(k,Q(a[1]))};
const sd=(a,l)=>{A(a,1,2);const s=T(E(a[0])),n=a[1]?I(a[1]):1;return no(n<0,EV),l?s.slice(0,n):n?s.slice(-n):''};
const dp=(a,k)=>{A(a,1);const s=fl(N(E(a[0])));no(s<61||s>2958465,EU);const d=new Date((s-25569)*864e5);return!k?d.getUTCFullYear():k<2?d.getUTCMonth()+1:d.getUTCDate()};
const F={
SUM:a=>fn(sm(Z(a))),AVERAGE:a=>{const x=Z(a);return no(!x.length,ED),fn(sm(x)/x.length)},
MIN:a=>ex(a,(m,y)=>y<m?y:m),MAX:a=>ex(a,(m,y)=>y>m?y:m),
COUNT:a=>a.reduce((n,x)=>{const q=rc(x);if(q)return n+S(q).filter(v=>!K(v)).length;try{const v=E(x);if(v!==null)N(v),n++}catch{}return n},0),
IF:a=>(A(a,2,3),B(E(a[0]))?E(a[1]):a[2]?E(a[2]):!1),
VLOOKUP:a=>(A(a,3,4),V(a,(k,q)=>{const c=I(a[2]),p=a[3]?B(E(a[3])):!0,i=(no(c<1,EV),no(c>q[2]-q[0]+1,ER),L(k,S(q,1),p?1:0));return no(i<0,EA),O(G(q[0]+c-1,q[1]+i))})),
INDEX:a=>{A(a,2,3);const q=Q(a[0]);let r=I(a[1]),c=a[2]?I(a[2]):1;if(!a[2]&&q[1]===q[3]&&q[2]>q[0])c=r,r=1;return no(r<1||c<1,EV),no(r>q[3]-q[1]+1||c>q[2]-q[0]+1,ER),O(G(q[0]+c-1,q[1]+r-1))},
MATCH:a=>(A(a,2,3),V(a,(k,q)=>{const i=(no(q[1]!==q[3]&&q[0]!==q[2],EA),L(k,S(q),a[2]?sg(I(a[2])):1));return no(i<0,EA),i+1})),
CONCAT:a=>{let o='';for(const x of a){const q=rc(x);for(const v of q?S(q):[E(x)])o+=T(v)}return o},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),LEN:a=>(A(a,1),T(E(a[0])).length),
DATE:a=>{A(a,3);const[y,m,d]=a.map(I),s=Date.UTC(y,m-1,d)/864e5+25569;return no(y<1900||y>9999||!isFinite(s)||s<61||s>2958465,EU),s},
YEAR:a=>dp(a,0),MONTH:a=>dp(a,1),DAY:a=>dp(a,2)};
function E(nd){
const[k,o,l,r]=nd;
if(!k)return O(o);if(k===1)return O(G(o,l));no(k===2,EV);
if(k===3)return no(!Object.hasOwn(F,o),EN),F[o](l);
if(k>3&&k<6){const v=E(l);return o==='+'?v:o?(!N(v)?0:-N(v)):N(v)/100}
if(o==='&')return T(E(l))+T(E(r));
if(o[0]>='<'&&o[0]<='>'){const c=C(O(E(l)),O(E(r)));return o==='='?!c:o==='<>'?!!c:o==='<'?c<0:o==='>'?c>0:o==='<='?c<=0:c>=0}
const x=N(E(l)),y=N(E(r));
return fn(o==='+'?x+y:o==='-'?x-y:o==='*'?x*y:o==='/'?(no(!y,ED),x/y):(no(!x&&!y,EU),no(!x&&y<0,ED),x**y));
}
return fs.map(x=>{const v=G(x.c,x.r),r=K(v);return`${x.rf}\t${r===4?v.e:r===2?v?'TRUE':'FALSE':r===1?JSON.stringify(v):r===3?'0':''+(v||0)}\n`}).join('');
}
for(const id of D(IN).sort())M(`${OUT}/${id}`,{recursive:!0}),W(`${OUT}/${id}/values.txt`,rb(R(`${IN}/${id}/workbook.txt`,'utf8')));
