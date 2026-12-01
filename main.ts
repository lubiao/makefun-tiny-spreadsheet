import{mkdirSync as D,readdirSync as R,readFileSync as S,writeFileSync as W}from'node:fs';import{join as J}from'node:path';
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output',M=Math,E=c=>({e:c}),iE=v=>v!=null&&typeof v=='object'&&v.e!=null,iN=v=>typeof v=='number',iS=v=>typeof v=='string',iB=v=>typeof v=='boolean',[eD,eV,eR,eN,eA,eU,eC]='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(E),fin=x=>isFinite(x)?x:eU,wh=v=>iE(v)?v:M.trunc(v),ac=(g,a,b)=>g.length>=a&&g.length<=b,
dn=(y,m,d)=>{y-=m<=2?1:0;let e=M.floor(y/400),a=y-e*400;return e*146097+a*365+M.floor(a/4)-M.floor(a/100)+M.floor((153*(m+(m>2?-3:9))+2)/5)+d-1-719468},
ym=z=>{z+=719468;let e=M.floor(z/146097),a=z-e*146097,b=M.floor((a-M.floor(a/1460)+M.floor(a/36524)-M.floor(a/146096))/365),c=a-365*b-M.floor(b/4)+M.floor(b/100),p=M.floor((5*c+2)/153),d=c-M.floor((153*p+2)/5)+1,m=p+(p<10?3:-9);return[b+e*400+(m<=2?1:0),m,d]},
EP=dn(1899,12,30),TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y,
lx=s=>{let o=[],a=0;while(a<s.length){if(/^\s*$/.test(s.slice(a)))break;TR.lastIndex=a;let m=TR.exec(s);a=TR.lastIndex;o.push(m[1]!=null?['n',+m[1]]:m[2]!=null?['s',m[2].slice(1,-1).replaceAll('""','"')]:m[3]!=null?['r',m[3].replaceAll('$','')]:m[4]!=null?['w',m[4].toUpperCase()]:['o',m[5]])}return o},
ps=s=>{let t=lx(s),i=0;const o=v=>t[i]&&t[i][0]=='o'&&t[i][1]==v,b=(n,q)=>()=>{let a=n();while(t[i]&&t[i][0]=='o'&&q.includes(t[i][1]))a=[6,t[i++][1],a,n()];return a},
pr=()=>{let x=t[i++];if(x[0]=='n'||x[0]=='s')return[0,x[1]];if(x[0]=='r'){let p=x[1].split(':'),A=[p[0].charCodeAt(0)-64,+p[0].slice(1)];if(!p[1])return[1,...A];let B=[p[1].charCodeAt(0)-64,+p[1].slice(1)];return[2,M.min(A[0],B[0]),M.min(A[1],B[1]),M.max(A[0],B[0]),M.max(A[1],B[1])]}if(x[0]=='w'){if(o('(')){i++;let g=[];if(!o(')')){g.push(cp());while(o(',')){i++;g.push(cp())}}i++;return[7,x[1],g]}return x[1]=='TRUE'||x[1]=='FALSE'?[0,x[1]=='TRUE']:[3]}let e=cp();i++;return e},
un=()=>o('-')||o('+')?[4,t[i++][1],un()]:pr(),
pc=()=>{let a=un();while(o('%')){i++;a=[5,a]}return a},
pw=b(pc,['^']),pd=b(pw,['*','/']),sm=b(pd,['+','-']),ct=b(sm,['&']),cp=b(ct,['=','<>','<','>','<=','>=']);return cp()},
rf=(n,s,q)=>{let k=n[0];if(k==1)s.push(n);else if(k==2)q.push(n);else if(k==6){rf(n[2],s,q);rf(n[3],s,q)}else if(k==4)rf(n[2],s,q);else if(k==5)rf(n[1],s,q);else if(k==7)for(let a of n[2])rf(a,s,q)},
NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/,
tn=v=>{if(iN(v))return v;if(v==null)return 0;if(iE(v))return v;if(iB(v))return v?1:0;let m=NR.exec(v);return m?m[2]=='%'?m[1]/100:+m[1]:eV},
tt=v=>iS(v)?v:v==null?'':iE(v)?v:iB(v)?v?'TRUE':'FALSE':v==0?'0':''+Number(v.toPrecision(15)),
tb=v=>{if(iB(v))return v;if(iE(v))return v;if(v==null)return false;if(iN(v))return v!=0;let u=v.toUpperCase();return u=='TRUE'?true:u=='FALSE'?false:eV},
rk=v=>iN(v)?0:iS(v)?1:2,st=(a,b)=>a!=null&&b!=null&&!iE(a)&&!iE(b)&&rk(a)==rk(b),
od=(a,b)=>{if(a==null||b==null){if(a==null&&b==null)return 0;if(a==null)a=iN(b)?0:iS(b)?'':false;else b=iN(a)?0:iS(a)?'':false}let x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x==1){let u=a.toLowerCase(),w=b.toLowerCase();return u<w?-1:u>w?1:0}return a<b?-1:a>b?1:0},
ks=s=>s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s,
fm=v=>iE(v)?v.e:iB(v)?v?'TRUE':'FALSE':iS(v)?JSON.stringify(v):''+(v||0),
sh=cs=>{let at=new Map(),K=(c,r)=>r*32+c;
for(let x of cs){let f=x.t[0]=='=',k=K(x.c,x.r);at.set(k,{c:x.c,r:x.r,k,f,a:f?ps(x.t.slice(1)):0,v:f?null:ks(x.t)})}
let fl=[...at.values()].filter(x=>x.f),dp=new Map();
for(let f of fl){let s=[],q=[],o=new Set();rf(f.a,s,q);for(let t of s){let g=at.get(K(t[1],t[2]));if(g&&g.f)o.add(g.k)}for(let t of q)for(let g of fl)if(g.c>=t[1]&&g.c<=t[3]&&g.r>=t[2]&&g.r<=t[4])o.add(g.k);dp.set(f.k,[...o])}
let cc=new Set();
for(let f of fl){let sn=new Set(),sk=[...dp.get(f.k)];while(sk.length){let k=sk.pop();if(k==f.k){cc.add(k);break}if(sn.has(k))continue;sn.add(k);sk.push(...dp.get(k))}}
const cv=(c,r)=>{let k=K(c,r),x=at.get(k);if(!x)return null;if(!x.f)return x.v;if(cc.has(k))return eC;if(x.v==null)x.v=ev(x.a)??0;return x.v},
rc=n=>n[0]==2?n:n[0]==1?[2,n[1],n[2],n[1],n[2]]:0,
co=q=>{let o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(cv(c,r));return o},
ns=g=>{let o=[];for(let a of g){let q=rc(a);if(q){for(let v of co(q)){if(iE(v))return v;if(iN(v))o.push(v)}}else{let v=tn(ev(a));if(iE(v))return v;o.push(v)}}return o},
lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){let x=l[k];if(!st(x,v))continue;let o=od(x,v);if(t==0){if(!o)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f},
sd=(g,L)=>{if(!ac(g,1,2))return eV;let t=tt(ev(g[0]));if(iE(t))return t;let n=g.length>1?wh(tn(ev(g[1]))):1;if(iE(n))return n;return n<0?eV:L?t.slice(0,n):n?t.slice(-n):''},
pt=(g,k)=>{if(!ac(g,1,1))return eV;let n=tn(ev(g[0]));if(iE(n))return n;n=M.floor(n);return n<61||n>2958465?eU:ym(n+EP)[k]},
ag=(g,k)=>{let x=ns(g);if(iE(x))return x;if(k<2){let s=0;for(let v of x)s+=v;return k?x.length?fin(s/x.length):eD:fin(s)}let m=x.length?x[0]:0;for(let v of x)if(k==2?v<m:v>m)m=v;return m},
vq=(g,a,b)=>{if(!ac(g,a,b))return eV;let v=ev(g[0]);if(iE(v))return v;if(v==null)return eA;let q=rc(g[1]);return q?[v,q]:eV},
F={SUM:g=>ag(g,0),AVERAGE:g=>ag(g,1),MIN:g=>ag(g,2),MAX:g=>ag(g,3),
COUNT:g=>{let n=0;for(let a of g){let q=rc(a);if(q){for(let v of co(q))if(iN(v))n++}else{let v=ev(a);if(iN(v)||iB(v)||iS(v)&&!iE(tn(v)))n++}}return n},
IF:g=>{if(!ac(g,2,3))return eV;let c=tb(ev(g[0]));return iE(c)?c:c?ev(g[1]):g.length>2?ev(g[2]):false},
VLOOKUP:g=>{let z=vq(g,3,4);if(iE(z))return z;let[v,q]=z,c=wh(tn(ev(g[2])));if(iE(c))return c;let a=g.length>3?tb(ev(g[3])):true;if(iE(a))return a;if(c<1)return eV;if(c>q[3]-q[1]+1)return eR;let k=lk(v,co([2,q[1],q[2],q[1],q[4]]),a?1:0);return k<0?eA:cv(q[1]+c-1,q[2]+k)},
INDEX:g=>{if(!ac(g,2,3))return eV;let q=rc(g[0]);if(!q)return eV;let r=wh(tn(ev(g[1])));if(iE(r))return r;let c=1;if(g.length>2){c=wh(tn(ev(g[2])));if(iE(c))return c}else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}return r<1||c<1?eV:r>q[4]-q[2]+1||c>q[3]-q[1]+1?eR:cv(q[1]+c-1,q[2]+r-1)},
MATCH:g=>{let z=vq(g,2,3);if(iE(z))return z;let[v,q]=z,t=1;if(g.length>2){t=wh(tn(ev(g[2])));if(iE(t))return t;t=M.sign(t)}if(q[2]!=q[4]&&q[1]!=q[3])return eA;let k=lk(v,co(q),t);return k<0?eA:k+1},
CONCAT:g=>{let s='';for(let a of g){let q=rc(a);for(let v of q?co(q):[ev(a)]){let t=tt(v);if(iE(t))return t;s+=t}}return s},
LEFT:g=>sd(g,1),RIGHT:g=>sd(g,0),
LEN:g=>{if(!ac(g,1,1))return eV;let t=tt(ev(g[0]));return iE(t)?t:t.length},
DATE:g=>{if(!ac(g,3,3))return eV;let p=g.map(a=>wh(tn(ev(a)))),e=p.find(iE);if(e)return e;let[y,m,d]=p;if(y<1900||y>9999)return eU;let o=y*12+m-1,u=M.floor(o/12),s=dn(u,o-u*12+1,1)+d-1-EP;return s<61||s>2958465?eU:s},
YEAR:g=>pt(g,0),MONTH:g=>pt(g,1),DAY:g=>pt(g,2)},
bo=(p,a,b)=>{if(p=='&'){let s=tt(a);if(iE(s))return s;let t=tt(b);return iE(t)?t:s+t}if('=<>'.includes(p[0])){if(iE(a))return a;if(iE(b))return b;let o=od(a,b);return p=='='?!o:p=='<>'?!!o:p=='<'?o<0:p=='>'?o>0:p=='<='?o<=0:o>=0}let x=tn(a);if(iE(x))return x;let y=tn(b);if(iE(y))return y;if(p=='+')return fin(x+y);if(p=='-')return fin(x-y);if(p=='*')return fin(x*y);if(p=='/')return y?fin(x/y):eD;if(!x&&!y)return eU;if(!x&&y<0)return eD;let z=M.pow(x,y);return z!=z?eU:fin(z)},
ev=n=>{let k=n[0];if(k<2)return k?cv(n[1],n[2]):n[1];if(k==2)return eV;if(k==3)return eN;if(k==4){let v=ev(n[2]);if(n[1]=='+')return v;let x=tn(v);return iE(x)?x:x?-x:0}if(k==5){let x=tn(ev(n[1]));return iE(x)?x:x/100}if(k==7)return F[n[1]]?F[n[1]](n[2]):eN;return bo(n[1],ev(n[2]),ev(n[3]))};
return{c:cv}};
for(let id of R(I)){let cs=[];for(let l of S(J(I,id,'workbook.txt'),'utf8').split('\n')){if(!l)continue;let t=l.indexOf('\t'),q=l.slice(0,t);cs.push({q,c:q.charCodeAt(0)-64,r:+q.slice(1),t:l.slice(t+1)})}let s=sh(cs),o='';for(let x of cs)if(x.t[0]=='=')o+=x.q+'\t'+fm(s.c(x.c,x.r))+'\n';D(J(O,id),{recursive:true});W(J(O,id,'values.txt'),o)}
