#!/usr/bin/env python3
# Build 663 (27 Dec 2026): run on build 662. See p663.js.
import sys,os,json
P=sys.argv[1] if len(sys.argv)>1 else 'index-dev.html';H=os.path.dirname(os.path.abspath(__file__))
s=open(P,encoding='utf8').read()
def rep(a,b):
    global s
    if s.count(a)!=1: sys.exit('%d× %s'%(s.count(a),a[:140]))
    s=s.replace(a,b)
rep('var APPV=662,','var APPV=663,');rep("var APPRULESV='Build 662 · 27 Dec 2026'","var APPRULESV='Build 663 · 27 Dec 2026'")
css=open(H+'/p663.css',encoding='utf8').read().replace('\n','')
js=open(H+'/p663.js',encoding='utf8').read().replace('__CSS__',json.dumps(css,ensure_ascii=False))
k=s.rindex('</script>');s=s[:k]+js+'\n'+s[k:]
open(P,'w',encoding='utf8').write(s)
