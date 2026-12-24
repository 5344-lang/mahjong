// 만들어둔 문제에 번호를 붙인다. 새 문제는 맨 뒤에만 더한다 (순서를 바꾸면 번호가 달라짐)
// B0001(2026-12-24)은 첫날 이미 나간 문제라 그대로 둔다
const fs=require('fs'),pass=require('../src/filter');
if(fs.existsSync(__dirname+'/../LOCKED'))throw Error('번호가 이미 공개됐어요');
const first='345m3488p12479s11z|4p|123|bl.2e.17_7b.1i.17_er.2e.1j_db.2u.16_bs.2q.12_jo.4h.13_rs.4z.1d_nr.4m.1a_nl.51.15_m6.4a.1a_p2.4i.1d_mj.4a.1b';
const key=r=>r.split('|').slice(0,2).join('|'),seen=new Set([key(first)]),out=[];
for(const f of ['p1.txt','p2.txt','h1.txt','h2.txt'])for(const l of fs.readFileSync(__dirname+'/'+f,'utf8').split('\n')){if(!l.endsWith(']}'))continue;const r=pass(JSON.parse(l));if(!r||seen.has(key(r)))continue;seen.add(key(r));out.push(r)}
let x=20261224;const R=n=>{x=(x*1103515245+12345)%2147483648;return Math.floor(x/2147483648*n)};
for(let i=out.length-1;i>0;i--){const j=R(i+1);[out[i],out[j]]=[out[j],out[i]]}
out.unshift(first);fs.writeFileSync(__dirname+'/../src/bank.txt',out.join('\n'));console.log(out.length,(out.join('\n').length/1024|0)+'KB');
