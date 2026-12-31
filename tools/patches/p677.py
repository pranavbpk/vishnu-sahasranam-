#!/usr/bin/env python3
# Build 677 (31 Dec 2026): run on build 676. See p677a.js
import sys,os,json,re
P=sys.argv[1] if len(sys.argv)>1 else 'index-dev.html';H=os.path.dirname(os.path.abspath(__file__))
s=open(P,encoding='utf8').read()
def rep(a,b,n=1):
    global s
    if s.count(a)!=n: sys.exit('%d× %s'%(s.count(a),a[:140]))
    s=s.replace(a,b)
rep('var APPV=676,','var APPV=677,');i=s.index("var APPRULESV='");j=s.index("'",i+15);s=s[:i]+"var APPRULESV='Build 677 · 31 Dec 2026"+s[j:]
rep('/^b6(6[6789]|7[013456])css$/','/^b6(6[6789]|7[0134567])css$/')
rep("if(W.c76)D.head.appendChild(W.c76);","if(W.c76)D.head.appendChild(W.c76);if(W.c77)D.head.appendChild(W.c77);")
# the sky: one blessing now and then, not a constant fall
rep("function petal(){var h=","function petal(){if(W.fl77){var o7=$('#h36 .fs76:not(.fs77)');if(o7)o7.remove();W.fl77();return}var h=")
# show or hide: owner's choice for each part, look on top
rep("function isH(k){return k==='line'?S.gl73===0:!!hd()[k]}","function isH(k){return (k==='line'?S.gl73===0:!!hd()[k])||!!(W.b677a&&!W.b676.may('h_'+k))}")
rep("function off(k){return !!(S.hd75||{})[k]}","function off(k){return !!(S.hd75||{})[k]||!!(W.b677a&&!W.b676.may('h_'+k))}")
rep("Object.keys(hd()).join(' ')","(W.hk77?W.hk77():Object.keys(hd())).join(' ')")
rep("g[2].filter(function(x){return x[0]!=='disc'||Z.me()}).map(function(x){var o=!isH(x[0]);","g[2].filter(function(x){return (x[0]!=='disc'||Z.me())&&(!W.b677a||W.b676.may('h_'+x[0]))}).map(function(x){var o=!isH(x[0]);")
rep("'</button></div><h3>'+T('Picture on top',","'</button></div>'+(W.hx77?W.hx77():'')+'<h3>'+T('Picture on top',")
rep("+'<button class=\"mr66\" data-m76=\"lb\">'+T('Boxes in Learn'","+(W.ow77?W.ow77():'')+'<button class=\"mr66\" data-m76=\"lb\">'+T('Boxes in Learn'")
rep("+'<button class=\"mr66\" data-m76=\"lc\">","+(W.ho77?W.ho77():'')+'<button class=\"mr66\" data-m76=\"lc\">")
rep("b[k]=lv(k)});b='Learn boxes, who sees them: '","b[k]=lv(k)});if(W.HP75)W.HP75.forEach(function(G){G[2].forEach(function(x){var k='h_'+x[0];if(lv(k)!=='all')b[k]=lv(k)})});b='Boxes, who sees them: '")
rep("W.b676={lv:lv,may:may};","W.b676={lv:lv,may:may};W.b677a=1;")
rep("T('Some help pages are still only in English.'","T('This changes the whole app. Some help pages are still only in English.'")
rep("'కొన్ని సహాయ పేజీలు ఇంకా ఇంగ్లీషులోనే ఉన్నాయి.','कुछ सहायता पृष्ठ अभी केवल अंग्रेज़ी में हैं।')+'</p></div>')}","'ఇది యాప్ అంతటా మారుతుంది. కొన్ని సహాయ పేజీలు ఇంకా ఇంగ్లీషులోనే ఉన్నాయి.','यह पूरे ऐप में बदलता है। कुछ सहायता पृष्ठ अभी केवल अंग्रेज़ी में हैं।')+'</p></div>')}")
# Japam: a mala, not the tulasi plant
rep("jp:'tul'","jp:'jmal'")
for a in ("'tul',T('Japam'","'tul',['Japam'"): s=s.replace(a,a.replace('tul','jmal'))
s=s.replace("['tul','p','data-m54=\"s:jp\"'","['jmal','p','data-m54=\"s:jp\"'")
rep('data-m76="jw"><img src="art/sty/sym/tul.webp"','data-m76="jw"><img src="art/sty/sym/jmal.webp"')
rep("f:'sha',j:'tul'}","f:'sha',j:'jmal'}")
rep("case 'jn':namS();break;","case 'jn':namS();if(W.jn77)W.jn77();break;")
# It hears me: its own sound engine for each start, voice made louder by the phone, a threshold that follows the voice, and a name known by its length
i=s.index("RUN='w';re();\n  navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:true");j=s.index("\n function re(){if(Q.sec()==='jp'",i)
s=s[:i]+"""RUN='w';re();
  navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:true}}).then(function(s){if(RUN!=='w'){s.getTracks().forEach(function(t){t.stop()});return}RUN='v';wake(1);var K=W.AudioContext||W.webkitAudioContext,A=new Float32Array(2048),an=null,try_=0,mx=0,t0=Date.now(),l0=Date.now(),me=VC={s:s},l7=W.nl77(),h7={L:l7.L,k:l7.k};
   function open(){try_++;mx=0;t0=Date.now();try{if(me.c&&me.c!==AC)me.c.close();var c=me.c=try_===2?ac():new K();if(c.state!=='running'){var p=c.resume();if(p&&p.catch)p.catch(function(){})}me.a=c.createMediaStreamSource(s);an=c.createAnalyser();an.fftSize=2048;me.a.connect(an)}catch(e){an=null}}
   open();me.t=setInterval(function(){var e=0,m=0,i,n=Date.now(),dt=Math.min(.3,(n-l0)/1000);l0=n;if(an){an.getFloatTimeDomainData(A);for(i=0;i<2048;i++)m+=A[i];m/=2048;for(i=0;i<2048;i++)e+=(A[i]-m)*(A[i]-m);e=Math.sqrt(e/2048)}mx=Math.max(mx,e);if(mx<1e-6&&n-t0>1500&&try_<3){open();return}
    var k=W.hr77(h7,e,dt,J().sen==='h');W.vu77(h7,e,mx<1e-6&&n-t0>1500);while(k-->0&&RUN==='v'){cnt(1,2);if(jDone()&&(jp().d[tdy()]%108===0||goal().k==='t')){endS();stopJ()}}},40);re()}).catch(function(){stopJ();H.say(T('Please allow the microphone for this page.','ఈ పేజీకి మైక్ అనుమతించండి.','इस पृष्ठ को माइक की अनुमति दें।'))})}"""+s[j:]
rep("VC.s.getTracks().forEach(function(t){t.stop()})}catch(e){}VC=null}","VC.s.getTracks().forEach(function(t){t.stop()});if(VC.c&&VC.c!==AC)VC.c.close()}catch(e){}VC=null}")
# done is never a green box: cream and gold in the new styles' own CSS
k=s.index('b665css')
h,t=s[:k],s[k:]
for a,b in (('background:#d9f3df','background:#fdf3da'),('background:#e2f5e7','background:#fdf3da'),('background:#e4f3e8','background:#fdf3da'),('linear-gradient(120deg,#d9f3df,#b9e6c6)','linear-gradient(120deg,#fff6e0,#fbe3ae)'),('linear-gradient(120deg,#dcf5e2,#f3fbf4)','linear-gradient(120deg,#fff6e0,#fffdf8)')): t=t.replace(a,b)
t=t.replace('#app .cd66.d{background:#2e8b57;color:#fff!important}','#app .cd66.d{border-color:#dcb968;background:#fdf3da;color:#23834f!important}')
s=h+t
css=open(H+'/p677.css',encoding='utf8').read().replace('\n','')
js=''.join(open(H+'/'+f,encoding='utf8').read()+'\n' for f in ('p677a.js','p677b.js')).replace('__CSS__',json.dumps(css,ensure_ascii=False))
k=s.rindex('</script>');s=s[:k]+js+s[k:]
open(P,'w',encoding='utf8').write(s)
