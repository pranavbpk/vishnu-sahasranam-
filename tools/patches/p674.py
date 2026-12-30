#!/usr/bin/env python3
# Build 674 (30 Dec 2026): run on build 673. See p674a.js. Pictures: tools/art674.py
import sys,os,json
P=sys.argv[1] if len(sys.argv)>1 else 'index-dev.html';H=os.path.dirname(os.path.abspath(__file__))
s=open(P,encoding='utf8').read()
def rep(a,b,n=1):
    global s
    if s.count(a)!=n: sys.exit('%d× %s'%(s.count(a),a[:140]))
    s=s.replace(a,b)
rep('var APPV=673,','var APPV=674,');i=s.index("var APPRULESV='");j=s.index("'",i+15);s=s[:i]+"var APPRULESV='Build 674 · 30 Dec 2026"+s[j:]
rep('/^b6(6[6789]|7[013])css$/','/^b6(6[6789]|7[0134])css$/')
rep("if(W.c73)D.head.appendChild(W.c73);","if(W.c73)D.head.appendChild(W.c73);if(W.c74)D.head.appendChild(W.c74);")
# the picture of the Lord: the same one as on Home, in the new styles
rep("function appSet(h,top){","function appSet(h,top){if(window.im74)h=im74(h);")
a="x.setAttribute('aria-modal','true');document.body.appendChild(x)}x.innerHTML='<div class=\"p\"><button class=\"x\" data-m56=\"x\""
rep(a,a.replace("document.body.appendChild(x)}x.inner","document.body.appendChild(x)}if(window.im74)h=im74(h);x.inner"))
rep("put('h36',h);put('l36',g);","if(W.im74)h=im74(h);put('h36',h);put('l36',g);")
# The day runs until 3 at night, everywhere: what is done at 00:30 belongs to the day before (it was saved as the evening of the new day)
rep("function tdy(){return dstr(new Date())}","function now3(){return new Date(Date.now()-108e5)}function tdy(){return dstr(now3())}")
rep("function streak(){var n=0,d=new Date();","function streak(){var n=0,d=now3();")
rep("function addDays(n){var d=new Date();","function addDays(n){var d=now3();")
rep("function weekDots(){var d=new Date(),","function weekDots(){var d=now3(),")
rep("function dday(n){var d=new Date();","function dday(n){var d=now3();")
rep("t=dstr(d)===dstr(new Date());h+='<span class=\"'+(on?'d':'')","t=dstr(d)===tdy();h+='<span class=\"'+(on?'d':'')")
# an evening line needs the evening; a morning line may be done late
rep("function dn(x,sl){return x.d(two()&&x.w==='b'?sl:'')}","function dn(x,sl){return W.dn74?W.dn74(x,sl):x.d(two()&&x.w==='b'?sl:'')}")
rep("function slot(){var h=new Date().getHours();return h<3||h>=15?'e':'m'}\n function day0","function slot(){var h=new Date().getHours();return W.slh74&&W.x67.st()&&two()?W.slh74(h):h<3||h>=15?'e':'m'}\n function day0")
rep("return sl?!!x[sl]:!!(x.m||x.e)}","return sl?!!x[sl]:!!(x.m||x.a||x.e)}")
rep("(!sl||c.w===sl||c.w==='b'||!!(W.co73","(!sl||(W.hs74?W.hs74(c.w,sl):c.w===sl||c.w==='b')||!!(W.co73")
rep("function word(sl,d){return (sl==='m'?MW:NW)","function word(sl,d){return (sl!=='e'?MW:NW)")
rep("W.sg73=function(c){if(!st())return;","W.sg73=function(c){if(!st())return;if(W.s874)[c].concat(c==='tp'?['tpd']:[]).forEach(function(k){try{if(OPN>=W.x62.mn(k)*60*.3)W.s874(k)}catch(e){}});")
rep("function next(){var q=DQ();","function next(){var q=DQ();if(W.s874&&q.l[q.i]&&(q.s||[]).indexOf(q.l[q.i])<0)W.s874(q.l[q.i]);")
rep("function pickGo(){","W.pg674=function(A){PK=A.slice();pickGo()};function pickGo(){")
rep("{RP.phase='revdone';if(LST[vi]","{RP.phase='revdone';if(window.AG74&&vi>=LST.length-1){window.AG74=0;if(window.lg69)lg69('l')}if(LST[vi]")
# japam in minutes: morning and evening apart
rep("return g.k==='m'?c>=g.n*108:(d.t||0)>=g.n*60-1}","return g.k==='m'?c>=g.n*108:((sl&&window.x67.st()?d['t'+sl]:d.t)||0)>=g.n*60-1}")
rep("if(n>0){d.t=(d.t||0)+(LT&&t-LT<20000?(t-LT)/1000:Math.min(3,n*3));LT=t}","if(n>0){var a9=LT&&t-LT<20000?(t-LT)/1000:Math.min(3,n*3);d.t=(d.t||0)+a9;d['t'+slot()]=(d['t'+slot()]||0)+a9;LT=t}else if(!jDone(slot())&&W.lg69)W.lg69('j',1);")
rep("if(n>0&&!was&&jDone()){","if(n>0&&(!was||W.x67.st()&&!got('j',slot())&&jDone(slot()))&&jDone()){")
# one stotra is one stotra: it no longer marks the whole daily list
rep("if(z.c.indexOf(tdy())<0)z.c.push(tdy());X.day().c=1;","if(z.c.indexOf(tdy())<0)z.c.push(tdy());if(!W.one74||!W.one74(q,1))X.day().c=1;")
rep("case 'cd':X.day().c=X.day().c?0:1;var q7=","case 'cd':if(W.one74&&W.one74(SK)){re();break}X.day().c=X.day().c?0:1;var q7=")
# when and how each line was marked
rep("else x[slot()]=1;var K=Object.keys(a);","else x[slot()]=1;if(W.wy74)W.wy74(id,slot(),off,'a');var K=Object.keys(a);")
rep("x=d[id]||(d[id]={});if(off)delete x[sl];else x[sl]=1;sv()}","x=d[id]||(d[id]={});if(off)delete x[sl];else x[sl]=1;if(W.wy74)W.wy74(id,sl,off,'h');sv()}")
rep("x=d[id]||(d[id]={});if(off)delete x[sl];else x[sl]=1}","x=d[id]||(d[id]={});if(off)delete x[sl];else x[sl]=1;if(W.wy74)W.wy74(id,sl,off,'h')}")
# Home
rep("case 'tk':mark(a[1],a[2]);R();","case 'tk':if(W.tk74&&W.tk74(a[1],a[2]))break;mark(a[1],a[2]);R();")
rep("function glance(mv){","function glance(mv){if(W.gl74)return W.gl74(mv,gl);")
rep("function today(sid,st9){","function today(sid,st9){if(W.td74)return W.td74(sid,st9,word(),FA[doy()%7],doy()%7);")
# Japam: plain words for the count
rep("return g.k==='m'?Math.floor(c/108)+(c%108?' + '+c%108:'')+' / '+g.n+' '+T(g.n===1?'mala':'malas','మాల','माला'):","return g.k==='m'?(W.ml74?W.ml74(c,g.n):Math.floor(c/108)+' / '+g.n):")
rep("function mal(){","function mal(){if(W.md74)return W.md74(goal(),jp().d[tdy()]||0,jSub());")
# quiet time
rep("case 'qg':qGo();break;case 'qx':qEnd();break;","case 'qg':W.q74();break;case 'qx':qEnd();break;")
rep("['gar','g','data-act=\"recap\"'","['mal','g','data-act=\"recap\"'")
# My shelf: a video counts only while it really plays
rep("if(a?!a.paused:x.k==='yt'||x.k==='txt'){VW.s+=5;","if(a?!a.paused:x.k==='yt'?W.yt74&&W.yt74(o):x.k==='txt'){VW.s+=5;")
# reminders: the afternoon too
rep("['m','e'].forEach(function(sl,k){var hm=tm[k].split(':')","['m','e'].concat(sp().af&&two()?['a']:[]).forEach(function(sl,k){var hm=(tm[k]||'13:00').split(':')")
rep("var w=(sl==='m'?MW:NW)[d.getDay()],s0=","var w=(sl!=='e'?MW:NW)[d.getDay()],s0=")
rep("es((sl==='m'?'🌅 ':'🌙 ')+L3(w[0]))","es((sl==='m'?'🌅 ':sl==='a'?'☀️ ':'🌙 ')+L3(w[0]))")
rep("""id="tm69m" value="'+t[0]+'"></label>""","""id="tm69m" value="'+t[0]+'"></label>'+(sp().af&&two()?'<label>☀️ '+T('Afternoon','మధ్యాహ్నం','दोपहर')+'<input type="time" id="tm69a" value="'+(t[2]||'13:00')+'"></label>':'')+'""")
rep("if((i==='tm69m'||i==='tm69e')&&e.target.value){sp().tm[i==='tm69m'?0:1]=","if((i==='tm69m'||i==='tm69e'||i==='tm69a')&&e.target.value){sp().tm[i==='tm69m'?0:i==='tm69a'?2:1]=")
# hands-free: the player needs to see the list
rep("function hfP(i){if(i>=FQ.length){hfEnd(1);return}FI=i;","W.hq74=function(){return {q:FQ,i:FI,a:AU,t:FT,un:UN,uc:UC,go:hfP,end:hfEnd}};function hfP(i){if(i>=FQ.length){hfEnd(1);return}FI=i;if(W.st74)W.st74(FQ,i);")
rep("if(q.k==='v'&&q.n)(hf().hv=hf().hv||{})[q.n]=1;hfP(FI+1)}","if(q.k==='v'&&q.n)(hf().hv=hf().hv||{})[q.n]=1;if(W.en74)W.en74(q,FI);hfP(FI+1)}")
# Find by section
rep("\"><div id=\"fr67\" aria-live=\"polite\"></div></div>');fr('');","\">'+(W.fh74?W.fh74():'')+'<div id=\"fr67\" aria-live=\"polite\"></div></div>');fr('');")
rep("function fr(q){var A=index(),","W.fr74=function(q){fr(q)};function fr(q){var A=W.ff74?W.ff74(index()):index(),")
rep("R=!z?A.slice(0,6):","R=!z?A.slice(0,W.fc74?14:6):")
rep("if(n&&V[vIdx(n)])R=[{","if(n&&V[vIdx(n)]&&(!W.fc74||W.fc74==='n'))R=[{")
css=open(H+'/p674.css',encoding='utf8').read().replace('\n','')
js=''.join(open(H+'/p674'+x+'.js',encoding='utf8').read() for x in 'abcd').replace('__CSS__',json.dumps(css,ensure_ascii=False))
k=s.rindex('</script>');s=s[:k]+js+'\n'+s[k:]
open(P,'w',encoding='utf8').write(s)
