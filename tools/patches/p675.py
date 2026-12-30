#!/usr/bin/env python3
# Build 675 (30 Dec 2026): run on build 674. See p675.js
import sys,os,json
P=sys.argv[1] if len(sys.argv)>1 else 'index-dev.html';H=os.path.dirname(os.path.abspath(__file__))
s=open(P,encoding='utf8').read()
def rep(a,b,n=1):
    global s
    if s.count(a)!=n: sys.exit('%d× %s'%(s.count(a),a[:140]))
    s=s.replace(a,b)
rep('var APPV=674,','var APPV=675,');i=s.index("var APPRULESV='");j=s.index("'",i+15);s=s[:i]+"var APPRULESV='Build 675 · 30 Dec 2026"+s[j:]
rep('/^b6(6[6789]|7[0134])css$/','/^b6(6[6789]|7[01345])css$/')
rep("if(W.c74)D.head.appendChild(W.c74);","if(W.c74)D.head.appendChild(W.c74);if(W.c75)D.head.appendChild(W.c75);")
rep(" function why(x,sl){"," W.why74=function(x,sl){return why(x,sl)};W.undo74=function(id){undo(id)};function why(x,sl){")
rep("shw=MO?U:U.slice(0,4)","shw=MO||W.x67.st()?U:U.slice(0,4)")
# You: one group open at a time
rep("case 'fd':i=S.fd68||(S.fd68={});","case 'fd':if(W.fd75&&W.fd75(v))break;i=S.fd68||(S.fd68={});")
# hands-free: quiet time as a part of its own
rep("function hfMin(k){return k==='d'?3:","function hfMin(k){return k==='q'?(S.q73||{}).m||5:k==='d'?3:")
rep("if(!A.length&&!a.j&&!a.d&&!W.hn71(a))return;","if(!A.length&&!a.j&&!a.d&&!(a.q&&window.x67.st())&&!W.hn71(a))return;")
rep("A=['d','v','f','j'].concat((S.sh67||[])","A=['q','d','v','f','j'].concat((S.sh67||[])")
rep("W.or73=function(A){if(hf().d)","W.or73=function(A){if(hf().q&&st()){var q5=(S.q73||{}).m||5,n5=Math.max(1,Math.round(q5*60/96)),L5=[{k:'q',t:T('Nārāyaṇa time','నారాయణ సమయం','नारायण समय'),u:'audio/bell/temple.m4a'}];while(n5--)L5.push({k:'q',t:L5[0].t,u:'audio/bell/tanpura-soft.m4a'});L5.push({k:'q',t:L5[0].t,u:'audio/bell/temple.m4a'});A=L5.concat(A)}if(hf().d)")
rep("W.hx73=function(L){if(!st())return;","W.hx73=function(L){if(!st())return;L.push(['q','pad',T('Nārāyaṇa time','నారాయణ సమయం','नारायण समय'),T('A bell, soft tanpura, a bell','గంట, మెల్లని తంబూరా, గంట','घंटी, धीमा तानपूरा, घंटी')]);")
rep("(g.n>1?(q.k==='d'?","(g.n>1?(q.k==='q'?T('Close your eyes. Stay with Him.','కళ్ళు మూసుకోండి. ఆయనతో ఉండండి.','आँखें बंद करें। उनके साथ रहें।'):q.k==='d'?")
rep("if(q.k==='f')return 1980;","if(q.k==='f')return 1980;if(q.k==='q')return /tanpura/.test(q.u)?96:8;")
css=open(H+'/p675.css',encoding='utf8').read().replace('\n','')
js=open(H+'/p675.js',encoding='utf8').read().replace('__CSS__',json.dumps(css,ensure_ascii=False))
k=s.rindex('</script>');s=s[:k]+js+'\n'+s[k:]
open(P,'w',encoding='utf8').write(s)
