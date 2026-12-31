# build 683 on 682. Run once in the repo folder.
import json
p='index-dev.html';s=open(p,encoding='utf8').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a);s=s.replace(a,b)
r('var APPV=682,','var APPV=683,');r("var APPRULESV='Build 682","var APPRULESV='Build 683")
r("8[02])css$/","8[023])css$/")
r("if(W.c82)D.head.appendChild(W.c82);","if(W.c82)D.head.appendChild(W.c82);if(W.c83)D.head.appendChild(W.c83);")
r("sb=SB[f[2]]||DF[1]","sb=SB[f[2]]||W.sb83&&W.sb83(f[2])||DF[1]")
r("var q=SB[z[2]];return '<button class=\"r79\"","var q=SB[z[2]]||W.sb83&&W.sb83(z[2]);return '<button class=\"r79\"")
css=''.join(l.strip() for l in open('tools/patches/p683.css',encoding='utf8'))
i=s.rindex('</body>');s=s[:i]+open('tools/patches/p683.js',encoding='utf8').read().replace('__CSS__',json.dumps(css,ensure_ascii=False)).lstrip('\n')+s[i:]
open(p,'w',encoding='utf8').write(s)
