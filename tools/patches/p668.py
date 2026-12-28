#!/usr/bin/env python3
# Build 668 (28 Dec 2026): run on build 667. See p668a.js.
import sys,os,json
P=sys.argv[1] if len(sys.argv)>1 else 'index-dev.html';H=os.path.dirname(os.path.abspath(__file__))
s=open(P,encoding='utf8').read()
def rep(a,b,n=1):
    global s
    if s.count(a)!=n: sys.exit('%d× %s'%(s.count(a),a[:140]))
    s=s.replace(a,b)
rep('var APPV=667,','var APPV=668,');rep("var APPRULESV='Build 667 · 28 Dec 2026'","var APPRULESV='Build 668 · 28 Dec 2026'")
rep('/^b66[67]css$/','/^b66[678]css$/')
rep("if(W.c67)D.head.appendChild(W.c67);","if(W.c67)D.head.appendChild(W.c67);if(W.c68)D.head.appendChild(W.c68);")
rep("W.x54={SX:SX,PG:PG,","W.x54={set:function(k){SEC=k;PRC=false},SX:SX,PG:PG,")
# where was I: this listener must be the very first one
k=s.index('<script>')+8
s=s[:k]+"window.addEventListener('click',function(e){if(window.navA68)navA68(e)},true);"+s[k:]
# Home: beautiful tabs, favourites only behind the heart, title design; You and Practice are drawn by 668
rep("'<div class=\"tb67\" role=\"tablist\">'+[['me',","(W.tb68?W.tb68(TB):'<div class=\"tb67\" role=\"tablist\">'+[['me',")
rep("""}).join('')+'</div><div class="tp67 '+TB""","""}).join('')+'</div>')+'<div class="tp67 '+TB""")
rep("+days()+favH()+ex();","+days()+ex();")
rep("(TB==='me'?sad67(h)+favH():","(TB==='me'?sad67(h):")
rep("function you67(s){return ","function you67(s){if(s&&W.yo68)return W.yo68();return ")
rep("function prac67(){","function prac67(){if(W.pr68)return W.pr68();")
rep("'Your first four also show on Home.','మొదటి నాలుగు హోమ్‌లో కూడా కనిపిస్తాయి.','पहले चार होम पर भी दिखते हैं।'","'The heart on Home opens this page.','హోమ్‌లోని ♡ ఈ పేజీని తెరుస్తుంది.','होम का ♡ यह पृष्ठ खोलता है।'")
# things 668 needs from 667
rep("c=W.c67=D.createElement('style');","W.x67={pg:pg,NP:NP,IN:IN,IC:IC,I:I,L3:L3,li:li,st:st,s6:s6,tile:tile,dt:dt,dday:dday,put:put,how:how,me:me,plan:plan67,satCard:satCard,petals:petals,card:card,vs:vs,VG:VG,seg:seg,get HO(){return HO}};c=W.c67=D.createElement('style');")
rep("toast(T('🙏 Noted. We will remind you the day before and 1 hour before.'","toast(window.x67&&x67.st()?t34('🙏 Noted. Next: set a reminder.','🙏 నమోదైంది. తర్వాత: రిమైండర్ పెట్టండి.','🙏 नोट हो गया। अब रिमाइंडर लगाएँ।'):T('🙏 Noted. We will remind you the day before and 1 hour before.'")
rep("if(Q.sec()==='sa')[].forEach","if(/^s[ao]$/.test(Q.sec()))[].forEach")
css=open(H+'/p668.css',encoding='utf8').read().replace('\n','')
js=''.join(open(H+'/p668'+x+'.js',encoding='utf8').read() for x in 'abc').replace('__CSS__',json.dumps(css,ensure_ascii=False))
k=s.rindex('</script>');s=s[:k]+js+'\n'+s[k:]
open(P,'w',encoding='utf8').write(s)
