# build 682 on 681. Run once in the repo folder.
import json
p='index-dev.html';s=open(p,encoding='utf8').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a);s=s.replace(a,b)
r('var APPV=681,','var APPV=682,');r("var APPRULESV='Build 681","var APPRULESV='Build 682")
r("7[013456789]|80)css$/","7[013456789]|8[02])css$/")
r("if(W.c80)D.head.appendChild(W.c80);","if(W.c80)D.head.appendChild(W.c80);if(W.c82)D.head.appendChild(W.c82);")
r("T('Do this, then tap the lotus','ఇది చేసి, కమలం నొక్కండి','यह करके कमल दबाएँ')","T('Today’s small act · do it, tap the lotus','ఈరోజు చిన్న పని · చేసి, కమలం నొక్కండి','आज का छोटा काम · करके कमल दबाएँ')")
css=''.join(l.strip() for l in open('tools/patches/p682.css',encoding='utf8'))
i=s.rindex('</body>');s=s[:i]+open('tools/patches/p682.js',encoding='utf8').read().replace('__CSS__',json.dumps(css,ensure_ascii=False)).lstrip('\n')+s[i:]
open(p,'w',encoding='utf8').write(s)
