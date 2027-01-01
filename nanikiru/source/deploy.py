import re
import sys;sys.path.insert(0,'/home/claude/quiz')
from footer import footer,FOOT
# 나니키루를 5344-lang/mahjong 저장소의 nanikiru/ 용으로 바꿔 넣는다
import os,shutil
N='/home/claude/nanikiru';O='/home/claude/mahjong/nanikiru';os.makedirs(O,exist_ok=True)
s=open(N+'/dist/index.html').read()
D='리치마작 나니키루(何切る) 연습. 14장 중에 버릴 패를 고르면 몇 등인지, 혼천부터 노텐까지 등급과 이유를 알려줘요. 매일 한 문제씩 나와요.'
U='https://kimmajak.web.app/nanikiru/'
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
s=s.replace('<small>🀄 김마작x아보카도 🥑</small>','<small><a href="/">🀄 김마작x아보카도 🥑</a></small>')
s=s.replace('</style>','.site{display:flex;justify-content:center;gap:14px;margin:-8px 0 18px}.site a{color:#fff;text-decoration:none;font-size:13.5px;font-weight:500;padding:8px 0;white-space:nowrap;opacity:.8}.site a[aria-current]{opacity:1;font-weight:700;box-shadow:0 2px 0 #fff}.site a small{display:block;margin-top:1px;font-size:10.5px;font-weight:500;line-height:1.25;letter-spacing:0;color:inherit;opacity:.9;text-align:center}.site a{line-height:1.3;text-align:center}.site a:focus-visible{outline:3px solid #ffd23f;outline-offset:3px}\n/* 메뉴 네 개 */.site{align-items:flex-start}@media(max-width:374px){.site{gap:11px!important}.site a{font-size:13px!important}}\n'+'</style>',1).replace('<main>\n<header>','<main>\n'+'<div class="site"><a href="/score/">몇판몇부<small lang="ja">(何翻何符)</small></a><a href="/nanikiru/" aria-current=page>나니키루<small lang="ja">(何切る)</small></a><a href="/score/#calc">계산기</a><a href="/guide/">안내</a></div>'+'\n<header>',1)
assert s.count('class="site"')==1
s,n=re.subn(r'<main>\n(<div class="site">.*?</div>)\n<header><small>(.*?)</small>',lambda m:'<main>\n<div class="bar"><div class="sign">'+m[2].replace('🀄 ','').replace(' 🥑','')+'</div>\n'+m[1]+'</div>\n<header>',s,count=1,flags=re.S);assert n==1
s=s.replace('.sign{color:#fff','.sign{color:#fff').replace('header small{display:block;margin-bottom:4px;','.sign{font-size:clamp(18px,5.4vw,21px)!important}.bar{display:flex;align-items:center;justify-content:space-between;margin:-10px 2px 14px}.sign a{color:#fff!important;text-decoration:none;display:block;padding:10px 0}.sign{color:#fff;white-space:nowrap;').replace('margin:-8px 0 18px}.site a','margin:0}.site a')
# 검색용 제목과 설명
s=re.sub(r'<title>[^<]*</title>','<title>뭘 버려야 할지 모름 | 리치마작 나니키루(何切る) 연습</title>',s,count=1)
s=re.sub(r'(<meta name="description" content=")[^"]*',r'\g<1>리치마작 나니키루(何切る) 연습. 14장 중에 버릴 패를 고르면 몇 등인지, 혼천부터 노텐까지 등급과 이유를 알려줘요. 매일 한 문제씩 나와요.',s,count=1)
open(O+'/index.html','w').write(s)
S=O+'/source';shutil.rmtree(S,ignore_errors=True);shutil.copytree(N+'/src',S+'/src',ignore=shutil.ignore_patterns('worker.txt'));os.makedirs(S+'/gen')
for x in ('ev.cpp','live.cpp','live.wasm','fit.js','bank.js'):shutil.copy(N+'/gen/'+x,S+'/gen/')
for x in ('build.js','deploy.py'):shutil.copy(N+'/'+x,S)
