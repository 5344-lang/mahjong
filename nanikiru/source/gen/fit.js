const fs=require('fs'),E=require('../src/engine');
const P=['p1.txt','p2.txt'].flatMap(f=>fs.readFileSync(__dirname+'/'+f,'utf8').split('\n').filter(l=>l.endsWith(']}')).map(l=>JSON.parse(l)));
console.log('pool',P.length);
let bad=0;const t0=Date.now();for(const p of P){const a=E.analyze(p);const m=Object.fromEntries(p.d.map(x=>[x[0],x]));const b=Math.max(...p.d.map(x=>x[1]));const os=a.opts.filter(o=>!o.back&&m[o.t]);
 for(const o of a.opts)if(!m[o.t]||m[o.t][2]!==o.n&&!o.back||(m[o.t][3]>0)!==o.back){p.bad=1;}
 if(p.bad){bad++;if(bad<4)console.log('mismatch',p.h.join(' '),p.ind);continue}
 const mx=Math.max(1,...os.map(o=>o.n));const X=os.map(o=>E.FEATS(o,a,mx)),Y=os.map(o=>m[o.t][1]/b);p.X=X;p.Y=Y;p.os=os;
}
console.log('mismatch',bad,'ms/문제',(Date.now()-t0)/P.length);const Pg=P.filter(p=>!p.bad);const n=Pg[0].X[0].length,tr=Pg.filter((_,i)=>i%5),te=Pg.filter((_,i)=>i%5===0);
let w=Array(n).fill(0);w[0]=2;
// 1등을 고르는 확률을 높이도록 조금씩 맞춘다
for(let ep=0;ep<60;ep++){const lr=.08/(1+ep/15);for(const p of tr){const z=p.X.map(x=>x.reduce((a,v,k)=>a+v*w[k],0)),M=Math.max(...z),e=z.map(v=>Math.exp((v-M)*4)),S=e.reduce((a,b)=>a+b);const g=p.Y.map(y=>Math.exp((y-1)*30)),G=g.reduce((a,b)=>a+b);
 for(let k=0;k<n;k++){let d=0;for(let j=0;j<z.length;j++)d+=(g[j]/G-e[j]/S)*p.X[j][k];w[k]+=lr*.25*d-1e-6*w[k]}}}
const acc=S=>S.filter(p=>{const z=p.X.map(x=>x.reduce((a,v,k)=>a+v*w[k],0));return p.Y[z.indexOf(Math.max(...z))]>=.985}).length/S.length;
const mu=S=>S.filter(p=>{const z=p.X.map(x=>x[0]);return p.Y[z.indexOf(Math.max(...z))]>=.985}).length/S.length;
console.log('train',acc(tr),'test',acc(te),'장수만',mu(te));console.log(w.map(x=>+x.toFixed(2)).join(' '));
fs.writeFileSync(__dirname+'/../src/weights.json',JSON.stringify(w.map(x=>+x.toFixed(3))));
