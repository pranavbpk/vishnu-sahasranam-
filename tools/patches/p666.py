#!/usr/bin/env python3
# Build 666 (28 Dec 2026): run on build 665. See p666.js.
import sys,os,json
P=sys.argv[1] if len(sys.argv)>1 else 'index-dev.html';H=os.path.dirname(os.path.abspath(__file__))
s=open(P,encoding='utf8').read()
def rep(a,b,n=1):
    global s
    if s.count(a)!=n: sys.exit('%d× %s'%(s.count(a),a[:140]))
    s=s.replace(a,b)
rep('var APPV=665,','var APPV=666,');rep("var APPRULESV='Build 665 · 28 Dec 2026'","var APPRULESV='Build 666 · 28 Dec 2026'")
rep("tl=st()===2||st()===4;","tl=S.ms65?S.ms65==='c':(st()===2||st()===4);")
rep("+'<button class=\"go65\" '+z[0]","+(W.san66?W.san66():'')+'<button class=\"go65\" '+z[0]")
css=open(H+'/p666.css',encoding='utf8').read().replace('\n','')
js=open(H+'/p666.js',encoding='utf8').read().replace('__CSS__',json.dumps(css,ensure_ascii=False))
k=s.rindex('</script>');s=s[:k]+js+'\n'+s[k:]
open(P,'w',encoding='utf8').write(s)
