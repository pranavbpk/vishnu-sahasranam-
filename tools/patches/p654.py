#!/usr/bin/env python3
# Build 654 (26 Dec 2026): run on build 653. Homes 23 to 26: big boxes, section pages (list or tiles), the Today screen as Practice. See p654.js.
import sys,os,json
P=sys.argv[1] if len(sys.argv)>1 else 'index-dev.html';H=os.path.dirname(os.path.abspath(__file__))
s=open(P,encoding='utf8').read()
def rep(a,b,n=1):
    global s
    if s.count(a)!=n: sys.exit('%d× (wanted %d) %s'%(s.count(a),n,a[:140]))
    s=s.replace(a,b)
rep('var APPV=653,','var APPV=654,');rep("var APPRULESV='Build 653","var APPRULESV='Build 654")
rep("s51=/^d(1\\d|2[0-2])$/.test(m)?m:''","s51=/^d(1\\d|2[0-6])$/.test(m)?m:''")
rep("!/^d(1[2-9]|2[0-2])$/.test(s51)","!/^d(1[2-9]|2[0-6])$/.test(s51)")
rep("&&!/^d(9|10|11)$/.test(m)){m=S.nh36='d9'}","&&!/^d(9|10|11|2[3-6])$/.test(m)){m=S.nh36='d9'}")
rep("function mine(){return /^d(1[4-9]|2[0-2])$/.test(S.nh36||'')}","function mine(){return /^d(1[4-9]|2[0-6])$/.test(S.nh36||'')}")
rep("q=on&&mine()&&(!S.wy52||ASK)","q=on&&mine()&&!/^d2[3-6]$/.test(S.nh36)&&(!S.wy52||ASK)")
rep("if(mine()&&!open53()&&S.wy52","if(mine()&&!open53()&&!/^d2[3-6]$/.test(S.nh36)&&S.wy52")
rep("['d22','22'],['d1','1']","['d22','22'],['d23','23'],['d24','24'],['d25','25'],['d26','26'],['d1','1']",2)
rep("21 Full lotus, 22 Picture wall.","21 Full lotus, 22 Picture wall. 23 to 26 are big boxes that open each section, with no practice card: 23 Ivory, 24 Paintings, 25 Jewel colours, 26 Gold circles.")
r=open(H+'/p654.js',encoding='utf8').read().replace('__CSS__',json.dumps(open(H+'/p654.css',encoding='utf8').read().replace('\n',''),ensure_ascii=False))
k=s.rindex('</script>');s=s[:k]+'\n'+r+'\n'+s[k:]
open(P,'w',encoding='utf8').write(s)
