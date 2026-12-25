#!/usr/bin/env python3
# Build 649 (25 Dec 2026): run on build 642 (it holds all of 643 to 648). Style 9: Nitya Sadhana, no name plate, no progress bar. Home top design (S.hds) is the top of style 9. Style 9 = one steady picture of the Lord + the options of 8. Style 7 removed (owner did not like it); 8 = now, my sadhana today, doors. See p649.js.
import sys,os,json
P=sys.argv[1] if len(sys.argv)>1 else 'index-dev.html';H=os.path.dirname(os.path.abspath(__file__))
s=open(P,encoding='utf8').read()
def rep(a,b,n=1):
    global s
    if s.count(a)!=n: sys.exit('%d× (wanted %d) %s'%(s.count(a),n,a[:140]))
    s=s.replace(a,b)
rep('var APPV=642,','var APPV=649,');rep("var APPRULESV='Build 642","var APPRULESV='Build 649")
rep("S.nh36==='c'?homeC():''","S.nh36==='c'?homeC():/^d\\d$/.test(S.nh36||'')&&W.hm43?W.hm43(S.nh36):''")
rep("de.toggleAttribute('data-n36h',!!h);","de.toggleAttribute('data-n36h',!!h);if(W.af43)W.af43(!!h&&/^d\\d$/.test(S.nh36||''));")
rep("L=t?[['a','A Lamps'],['','B As now'],['c','C All']]:","L=t?[['','Now'],['d1','1'],['d2','2'],['d3','3'],['d4','4'],['d5','5'],['d6','6'],['d8','8'],['d9','9']]:")
rep("W.sp36=sp;W.go36=go;","W.x36={hd:hd,srow:srow,dayRow:dayRow,sats:sats,plan:plan,sw:sw,done:done,day:day,reflect:reflect,act:act,pt:pt,pg:pg};W.sp36=sp;W.go36=go;")
rep("['home','Home','A lamps, B as now, C every stotra.',['nh36',[['a','A'],['','B'],['c','C']]],'home']","['home','Home, new designs','All on your real progress. 1 One thing today, 2 Darshan, 3 Through the day, 4 Stotra shelf, 5 Path of 108, 6 How much time, 8 My sadhana, 9 One picture. The bar above the tabs switches them too.',['nh36',[['','Now'],['d1','1'],['d2','2'],['d3','3'],['d4','4'],['d5','5'],['d6','6'],['d8','8'],['d9','9']]],'home']")
# sheets drawn inside #app (streak, messages) were hidden with the old page in every new Home
rep("#app>*:not(#h36):not(#l36):not(.htabs):not(.verln){display:none!important}","#app>*:not(#h36):not(#l36):not(.htabs):not(.verln):not(.sdbg):not(.sdrw):not(.dmsh-bg):not(.dmsh):not(.l1sh):not(.rdbg):not(.rdsh){display:none!important}")
r=open(H+'/p649.js',encoding='utf8').read().replace('__FEEL__',open(H+'/p643-feel.json',encoding='utf8').read()).replace('__CSS__',json.dumps(open(H+'/p649.css',encoding='utf8').read().replace('\n','')))
k=s.rindex('</script>');s=s[:k]+'\n'+r+'\n'+s[k:]
open(P,'w',encoding='utf8').write(s)
