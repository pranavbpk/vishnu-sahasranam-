#!/usr/bin/env python3
# Build 676 (31 Dec 2026): run on build 675. See p676.js
import sys,os,json
P=sys.argv[1] if len(sys.argv)>1 else 'index-dev.html';H=os.path.dirname(os.path.abspath(__file__))
s=open(P,encoding='utf8').read()
def rep(a,b,n=1):
    global s
    if s.count(a)!=n: sys.exit('%d× %s'%(s.count(a),a[:140]))
    s=s.replace(a,b)
rep('var APPV=675,','var APPV=676,');i=s.index("var APPRULESV='");j=s.index("'",i+15);s=s[:i]+"var APPRULESV='Build 676 · 31 Dec 2026"+s[j:]
rep('/^b6(6[6789]|7[01345])css$/','/^b6(6[6789]|7[013456])css$/')
rep("if(W.c75)D.head.appendChild(W.c75);","if(W.c75)D.head.appendChild(W.c75);if(W.c76)D.head.appendChild(W.c76);")
# Japam: the sound engine also wakes after a call or the microphone; a long mantra is one count, not one for each breath
rep("if(AC&&AC.state==='suspended')AC.resume();return AC}\n function buf(","if(AC&&AC.state!=='running')try{var p9=AC.resume();if(p9&&p9.catch)p9.catch(function(){})}catch(e){}return AC}\n function buf(")
rep("if(off>=7){if(on>=4){cnt(1,2)","if(off>=(W.vg76?W.vg76()[0]:7)){if(on>=(W.vg76?W.vg76()[1]:4)){cnt(1,2)")
rep("function ui(){var x=$('#dj69');if(x)dj()}","function ui(){var x=$('#dj69');if(x)dj();if(W.mu76)W.mu76()}")
# the small player
rep("D.body.appendChild(x)}x.innerHTML='<button data-m54=\"s:'+(FI>=0?'hf':'jp')","D.body.appendChild(x)}if(W.mb76){W.mb76(x);return}x.innerHTML='<button data-m54=\"s:'+(FI>=0?'hf':'jp')")
rep("function bar(){var x=$('#mb69'),a=W.hq74();","function bar(){if(W.mb76)return;var x=$('#mb69'),a=W.hq74();")
# Narayana time: more ways, a mode with japam, a choice of sound, clear buttons
rep("var WK=['f','k','c','y'];","var WK=['f','k','c','y'];W.WY74=WY;W.WK74=WK;W.FC74=FC;")
rep("/864e5)%4]}","/864e5)%WK.length]}")
rep("wy=WY[way()],x=D.createElement('div'),s=QS={x:x,m:a.m,","wy=W.jw76||WY[way()],x=D.createElement('div'),s=QS={x:x,m:W.jw76?600:a.m,")
rep("s.dl=Math.max(11,Math.min(40,a.m*60*.62/s.L.length));","s.dl=W.jw76?24:Math.max(11,Math.min(40,a.m*60*.62/s.L.length));")
rep("p.src=P+L[1]+'.jpg'}","p.src=/\\//.test(L[1])?L[1]:P+L[1]+'.jpg'}")
rep("e.textContent=t;e.className='';","e.textContent=t;if(L[2])e.insertAdjacentHTML('afterbegin','<em>'+L3(L[2])+'</em>');e.className='';")
i=s.index("<div class=\"bt\"><button data-m74=\"qv\"");j=s.index("<small class=\"hn\">",i);s=s[:i]+"'+W.bt76(a)+'"+s[j:]
rep("if(a.n)au(TA=TA||new Audio(),'audio/bell/tanpura-soft.m4a',1);\n","W.ta76=function(){var u=W.qs76();if(u)au(TA=TA||new Audio(),u,1);else if(TA)TA.pause()};if(!W.jw76||K9.J().md==='t')W.ta76();\n")
rep("flower(s,e.clientX,e.clientY)});","flower(s,e.clientX,e.clientY);if(W.jw76)W.jt76()});")
rep("function fin(s,done){","function fin(s,done){if(W.jw76)return;")
rep("function endQ(){var s=QS;QS=null;if(!s)return;","function endQ(){var s=QS;QS=null;if(!s)return;if(W.jw76)W.je76();")
# Home
rep("+(d?T('Done','అయింది','हो गया'):s)+'</small></button>'+(d?'<span class=\"ck\"","+(d?W.did76(x.id)||T('Done','అయింది','हो गया'):s)+'</small></button>'+(d?'<span class=\"ck\"")
rep("function tile(x,sl){var d=K9.dn(x,sl),","function tile(x,sl){var d=K9.dn(x,sl),k6=x.own?'o':x.id,")
rep("return '<div class=\"it75'+(d?' d':'')+'\">","return '<div data-k76=\"'+k6+'\" class=\"it75'+(d?' d':'')+'\">")
rep("<p>'+W.why74(x,sl)+'</p><button class=\"go66\" '","<p>'+W.why74(x,sl)+'</p>'+(id==='l'?W.dl76():'')+'<button class=\"go66\" '")
rep("'▶ '+T('Do it again','మళ్ళీ చేయండి','फिर करें')","'▶ '+(id==='l'?W.nx76():T('Do it again','మళ్ళీ చేయండి','फिर करें'))")
rep(" function hd(){return S.hd75||(S.hd75={})}"," W.HP75=HP;W.hs76=function(){hsS()};function hd(){return S.hd75||(S.hd75={})}")
rep("'<button class=\"mr66\" data-m54=\"s:pl\" data-c67=\"1\">'+T('Change what is in my list'","'<button class=\"mr66\" data-m76=\"lb\">'+T('Boxes in Learn','నేర్చుకోండిలో బాక్సులు','सीखें के बॉक्स')+' ›</button><button class=\"mr66\" data-m54=\"s:pl\" data-c67=\"1\">'+T('Change what is in my list'")
# hands-free: everything in one go
rep("var RD={m:[","var RD={a:[{q:1,d:1,v:1,f:1,j:1},['All together','అన్నీ కలిపి','सब एक साथ'],'pad'],m:[")
rep("['p','e','m','w'].filter(","['p','a','e','m','w'].filter(")
# Learn
rep("'</div><button class=\"mr65\" data-m65=\"mr\">'","'</div>'+(W.lb76?W.lb76():'')+'<button class=\"mr65\" data-m65=\"mr\">'")
css=open(H+'/p676.css',encoding='utf8').read().replace('\n','')
js=''.join(open(H+'/'+f,encoding='utf8').read()+'\n' for f in ('p676a.js','p676b.js','p676c.js')).replace('__CSS__',json.dumps(css,ensure_ascii=False))
k=s.rindex('</script>');s=s[:k]+js+s[k:]
open(P,'w',encoding='utf8').write(s)
