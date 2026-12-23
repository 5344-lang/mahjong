import re
import sys;sys.path.insert(0,'/home/claude/quiz')
from footer import footer,FOOT
# 나니키루를 5344-lang/mahjong 저장소의 nanikiru/ 용으로 바꿔 넣는다
import os,shutil
N='/home/claude/nanikiru';O='/home/claude/mahjong/nanikiru';os.makedirs(O,exist_ok=True)
s=open(N+'/dist/index.html').read()
D='14장 중에 버릴 패를 고르면 몇 등인지, 혼천부터 노텐까지 등급과 이유를 알려줘요. 매일 한 문제씩 나와요.'
U='https://5344-lang.github.io/mahjong/nanikiru/'
m=f'''<link rel="canonical" href="{U}">
<meta property="og:type" content="website">
<meta property="og:locale" content="ko_KR">
<meta property="og:title" content="뭘 버려야 할지 모름">
<meta property="og:description" content="{D}">
<meta property="og:url" content="{U}">
<meta property="og:image" content="{U}og.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon"'''
assert s.count('<link rel="icon"')==1
s=s.replace('<link rel="icon"',m)
i=s.index('<meta name="claude:search"');s=s[:i]+s[s.index('\n',i)+1:]
f='</main>\n<script>';assert s.count(f)==1
s=s.replace(f,footer()+'\n'+f).replace('</style>',FOOT+'</style>',1)
s=s.replace('<small>🀄 김마작x아보카도 🥑</small>','<small><a href="/mahjong/">🀄 김마작x아보카도 🥑</a></small>')
s=s.replace('</style>','.site{display:flex;justify-content:center;gap:14px;margin:-8px 0 18px}.site a{color:#fff;text-decoration:none;font-size:13.5px;font-weight:500;padding:8px 0;white-space:nowrap;opacity:.8}.site a[aria-current]{opacity:1;font-weight:700;box-shadow:0 2px 0 #fff}.site a:focus-visible{outline:3px solid #ffd23f;outline-offset:3px}\n'+'</style>',1).replace('<main>\n<header>','<main>\n'+'<div class="site"><a href="/mahjong/">홈</a><a href="/mahjong/score/">몇 판 몇 부</a><a href="/mahjong/nanikiru/" aria-current=page>나니키루</a></div>'+'\n<header>',1)
assert s.count('class="site"')==1
s,n=re.subn(r'<main>\n(<div class="site">.*?</div>)\n<header><small>(.*?)</small>',lambda m:'<main>\n<div class="bar"><div class="sign">'+m[2].replace('🀄 ','').replace(' 🥑','')+'</div>\n'+m[1]+'</div>\n<header>',s,count=1,flags=re.S);assert n==1
s=s.replace('.sign{color:#fff','.sign{color:#fff').replace('header small{display:block;margin-bottom:4px;','.sign{font-size:clamp(18px,5.4vw,21px)!important}.bar{display:flex;align-items:center;justify-content:space-between;margin:-10px 2px 14px}.sign a{color:#fff!important;text-decoration:none;display:block;padding:10px 0}.sign{color:#fff;white-space:nowrap;').replace('margin:-8px 0 18px}.site a','margin:0}.site a')
open(O+'/index.html','w').write(s)
S=O+'/source';shutil.rmtree(S,ignore_errors=True);shutil.copytree(N+'/src',S+'/src',ignore=shutil.ignore_patterns('worker.txt'));os.makedirs(S+'/gen')
for x in ('ev.cpp','live.cpp','live.wasm','fit.js','bank.js'):shutil.copy(N+'/gen/'+x,S+'/gen/')
for x in ('build.js','deploy.py'):shutil.copy(N+'/'+x,S)
