#!/usr/bin/env python3
# Build 653 (25 Dec 2026): run on build 652. Homes 18 to 22: every section always on screen, practice is one slim line. See p653.js.
import sys,os,json
P=sys.argv[1] if len(sys.argv)>1 else 'index-dev.html';H=os.path.dirname(os.path.abspath(__file__))
s=open(P,encoding='utf8').read()
def rep(a,b,n=1):
    global s
    if s.count(a)!=n: sys.exit('%d× (wanted %d) %s'%(s.count(a),n,a[:140]))
    s=s.replace(a,b)
rep('var APPV=652,','var APPV=653,');rep("var APPRULESV='Build 652","var APPRULESV='Build 653")
rep("s51=/^d1\\d$/.test(m)?m:''","s51=/^d(1\\d|2[0-2])$/.test(m)?m:''")
rep("!/^d1[2-7]$/.test(s51)","!/^d(1[2-9]|2[0-2])$/.test(s51)")
rep("['d17','17'],['d1','1']","['d17','17'],['d18','18'],['d19','19'],['d20','20'],['d21','21'],['d22','22'],['d1','1']",2)
rep("16 One at a time, 17 Lotus.","16 One at a time, 17 Lotus. 18 to 22 show every section all the time and practice is one slim line: 18 Boxes, 19 Temple doors, 20 Big list, 21 Full lotus, 22 Picture wall.")
rep("function mine(){return /^d1[4-7]$/.test(S.nh36||'')}","function mine(){return /^d(1[4-9]|2[0-2])$/.test(S.nh36||'')}function open53(){return /^d(1[89]|2[0-2])$/.test(S.nh36||'')}")
rep("else if(a[0]==='skip'){S.wy52=['l'];","else if(a[0]==='skip'){S.wy52=[open53()?'n':'l'];")
rep("if(mine()&&S.wy52&&chosen()","if(mine()&&!open53()&&S.wy52&&chosen()")
q="T('Not sure? Begin with a verse','తెలియదా? ఒక శ్లోకంతో మొదలుపెట్టండి','पता नहीं? एक श्लोक से शुरू करें')"
rep(q,"(open53()?T('Skip, show me everything','వదిలేయండి, అన్నీ చూపించండి','छोड़ें, सब कुछ दिखाएँ'):"+q+")")
rep(" HM.d14=wrap("," W.x52={IT:IT,chosen:chosen,next:next,ic:ic,top:top,foot:foot,wrap:wrap};HM.d14=wrap(")
r=open(H+'/p653.js',encoding='utf8').read().replace('__CSS__',json.dumps(open(H+'/p653.css',encoding='utf8').read().replace('\n',''),ensure_ascii=False))
k=s.rindex('</script>');s=s[:k]+'\n'+r+'\n'+s[k:]
open(P,'w',encoding='utf8').write(s)
