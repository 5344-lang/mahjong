// 만들어둔 문제에 번호를 붙인다. 한 번 공개한 뒤에는 순서를 바꾸면 안 된다(번호가 달라짐). 새 문제는 맨 뒤에만 더한다
const fs=require('fs'),pass=require('../src/filter');
const seen=new Set(),out=[];
for(const f of ['p1.txt','p2.txt'])for(const l of fs.readFileSync(__dirname+'/'+f,'utf8').split('\n')){if(!l.endsWith(']}'))continue;const r=pass(JSON.parse(l));if(!r)continue;const k=r.split('|').slice(0,2).join('|');if(seen.has(k))continue;seen.add(k);out.push(r)}
let x=20261224;const R=n=>{x=(x*1103515245+12345)%2147483648;return Math.floor(x/2147483648*n)};
for(let i=out.length-1;i>0;i--){const j=R(i+1);[out[i],out[j]]=[out[j],out[i]]}
if(fs.existsSync(__dirname+'/../LOCKED'))throw Error('번호가 이미 공개됐어요');
fs.writeFileSync(__dirname+'/../src/bank.txt',out.join('\n'));console.log(out.length,(out.join('\n').length/1024|0)+'KB');
