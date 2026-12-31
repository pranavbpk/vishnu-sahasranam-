# build 678 on 677. Run once in the repo folder: python3 tools/patches/p678.py   (pictures: see r-*.webp in HANDOFF)
import json
p='index-dev.html';s=open(p,encoding='utf8').read()
def r(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a);s=s.replace(a,b)
r('var APPV=677,','var APPV=678,')
r("var APPRULESV='Build 677","var APPRULESV='Build 678")
for a,b in (('varaha-s.jpg','varaha'),('narasimha-s.jpg','narasimha'),('vamana-s.jpg','vamana'),('parashurama-s.jpg','parashurama'),('@img/hc/c27.webp','rama'),('govinda-s.jpg','krishna'),('ramanuja-s.jpg','ramanuja')):
    r("[['%s',["%a if s.count("[['%s',["%a)==1 else "['%s',["%a,("[['r-%s.webp',[" if s.count("[['%s',["%a)==1 else "['r-%s.webp',[")%b)
r("7[0134567])css$/","7[01345678])css$/")
r("if(W.c77)D.head.appendChild(W.c77);","if(W.c77)D.head.appendChild(W.c77);if(W.c78)D.head.appendChild(W.c78);")
css=''.join(l.strip() for l in open('tools/patches/p678.css',encoding='utf8'))
js=open('tools/patches/p678.js',encoding='utf8').read().replace('__CSS__',json.dumps(css,ensure_ascii=False))
i=s.rindex('</body>');s=s[:i]+js.lstrip('\n')+s[i:]
open(p,'w',encoding='utf8').write(s)
