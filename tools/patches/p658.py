#!/usr/bin/env python3
# Build 658 (26 Dec 2026, night): run on build 657. See p658.js.
import sys,os,json
P=sys.argv[1] if len(sys.argv)>1 else 'index-dev.html';H=os.path.dirname(os.path.abspath(__file__))
s=open(P,encoding='utf8').read()
def rep(a,b,n=1):
    global s
    if s.count(a)!=n: sys.exit('%d× (wanted %d) %s'%(s.count(a),n,a[:140]))
    s=s.replace(a,b)
rep('var APPV=657,','var APPV=658,');rep("var APPRULESV='Build 657 · 26 Dec 2026'","var APPRULESV='Build 658 · 26 Dec 2026'")
js=open(H+'/p658.js',encoding='utf8').read().replace('__CSS__',json.dumps(open(H+'/p658.css',encoding='utf8').read().replace('\n',''),ensure_ascii=False))
k=s.rindex('</script>');s=s[:k]+js+'\n'+s[k:]
open(P,'w',encoding='utf8').write(s)
