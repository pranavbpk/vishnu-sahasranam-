#!/usr/bin/env python3
"""Build 686: python3 tools/patches/p686/build.py  (starts from the saved build 685 in git, so it can be run again)"""
import json,re,subprocess,sys,os
H=os.path.dirname(os.path.abspath(__file__));RT=os.path.abspath(H+'/../../..');sys.path.insert(0,H);from gunas import A,P
BASE=os.environ.get('BASE686','794ebad')
s=subprocess.run(['git','-C',RT,'show',BASE+':index-dev.html'],capture_output=True,check=True).stdout.decode()
def r(a,b,n=1):
    global s;c=s.count(a);assert c==n,(c,a[:90]);s=s.replace(a,b)
r('APPV=685','APPV=686')
# language
r("case 'ln':S.lang=v;S.uiSet=1;sv();","case 'ln':S.lang=v;S.uiSet=1;if(W.ln86)W.ln86();sv();",2)
r("if(a==='lang'){S.lang=v;delete S.ml;sv();render()}","if(a==='lang'){S.lang=v;delete S.ml;if(window.ln86)ln86();sv();render()}")
r("[['sa','संस्कृत'],['te','తెలుగు'],['en','English']])+'<p class=\"nt67\">'","[['sa','संस्कृत'],['te','తెలుగు'],['en','English']])+(W.ra86&&st()?W.ra86():'')+'<p class=\"nt67\">'")
# two helpers wrote this label over each other without end when the app is in Telugu or Hindi: slow phone, lost taps
r("var t='+'+(bs.length-3)+' more';","var t='+'+(bs.length-3)+' '+(S.lang==='te'?'ఇంకా':S.lang==='hi'?'और':'more');")
r("m.className='b86more';","m.className='b86more notr';")
# japam: gap for hands-free, tanpura not twice
r("un=bell?J().pc:Math.max(.8,v.length/sr*(1+J().gap)+.35)","g86=W.gp86!==undefined&&W.gp86!==null?W.gp86:null,un=bell?g86===null?J().pc:Math.max(1.6,(W.nl77?W.nl77().L:1.2)*1.25+.5):Math.max(.8,v.length/sr*(1+(g86===null?J().gap:g86))+.35)")
r("return Promise.resolve(J().dr?buf('audio/bell/tanpura.m4a'):null)","return Promise.resolve(J().dr&&g86===null?buf('audio/bell/tanpura.m4a'):null)")
# japam before the Lord: done
r("""+'</button>')+'</div>';upd()}""","""+'</button>')+'<br><button class="dn86" data-m86="jd">✓ '+T('Done for today','ఈరోజుకు అయింది','आज का हो गया')+'</button></div>';upd()}""")
# hands-free: the queue can be given from outside; a piece without a voice has its own length
r("W.hq74=function(){","W.hfs86=function(){stopJ();var e=AU||(AU=new Audio());e.src='audio/bell/silence.m4a';e.play().catch(nop0);ac()};W.hfr86=function(L,i,t){FQ=L;FT=0;FN=0;hfP(i||0);if(t>0){LC=FQ[FI]&&FQ[FI].k==='j'?Math.floor(t/UN):0;W.sk73(AU,t)}};W.hfq86=function(L){W.kp86=1;FQ=L;if(W.st74)W.st74(FQ,FI);W.kp86=0};W.hfu86=function(u){UN=u};W.hfj86=function(n){LC=n};W.hfx86=function(){FI=-1;RUN='';FQ=[];if(AU)AU.pause()};W.hq74=function(){")
r("var t=e.currentTime;if(t>FN)","var t=e.currentTime;if(q.d&&t>=q.d){var f9=e.onended;e.onended=null;if(f9)f9();return}if(t>FN)")
r("e.onerror=function(){if(FI>=0&&q.u)hfP(FI+1)};e.src=q.u;","e.onerror=function(){if(FI>=0&&q.u)hfP(FI+1)};var sm=q.d&&e.u86===q.u&&!e.paused&&!e.ended&&e.currentTime<e.duration-2;if(sm){try{e.currentTime=0}catch(x){}}else e.src=q.u;e.u86=q.u;")
r("if(W.rt73)e.defaultPlaybackRate=e.playbackRate=W.rt73(q.k);var p=e.play()","if(W.rt73)e.defaultPlaybackRate=e.playbackRate=q.d?1:W.rt73(q.k);var p=e.play()")
r("function est(q){var u;","function est(q){var u;if(q.d)return q.d;")
r("REF=F;G=[];OK={};AT=Date.now();","REF=F;G=[];if(!W.kp86){OK={};AT=Date.now()}")
r("function pic(q){return q.k==='j'?","function pic(q){return /^c_/.test(q.k)?W.x62.pic(/tpu|tpd/.test(q.k)?'tp':q.k.slice(2)):q.k==='j'?")
# Narayana time: own words, own sounds
r("L:wy[3],i:-1}","L:W.tx86?W.tx86(wy[3]):wy[3],i:-1}")
r("/^(veena|flute|dawn)$/.test(n)?'audio/bell/'+n+'-soft.m4a'","/^(veena|flute|dawn)$/.test(n)?'audio/bell/'+n+'-soft.m4a':/^(murali|ksheera)$/.test(n)?'audio/bell/bg/'+n+'-3.m4a'")
r("['veena',['Veena','వీణ','वीणा']],['flute',['Flute','వేణువు','बाँसुरी']],","['murali',['Krishna’s flute','కృష్ణుని మురళి','कृष्ण की मुरली']],['ksheera',['Milk ocean','పాల సముద్రం','क्षीर सागर']],['veena',['Veena','వీణ','वीणा']],['flute',['High flute','పై స్వరం వేణువు','ऊँची बाँसुरी']],")
# Parayanam: a verse is never drawn smaller; first the small extras go, then half a verse at a time
r("parseFloat(getComputedStyle(e).fontSize)<b86T()*.86)","parseFloat(getComputedStyle(e).fontSize)<b86T()*(S.fcfs==-1?.8:.97))")
r("fcFitD=function(){fd();if(S.fclong==='whole')return;var c=$('.fnd-c.big');","fcFitD=function(){var c0=$('.fnd-c.big');if(c0)c0.classList.remove('c86');fd();var c=$('.fnd-c.big');if(c&&S.fcfs!=-1){var e0=c.querySelector('.fc2d:not(.fnd-hide)')||c.querySelector('.fc2t');if(e0&&parseFloat(getComputedStyle(e0).fontSize)<b86T()*.97){c.classList.add('c86');fd()}}if(S.fclong==='whole')return;")
# the Sahasranamam words when another stotra is being learned
r("function trkUse(id){","window.vv86=function(n){var d=TRKD.vsn,L=TRK==='vsn'?V:d&&d.V||[];return L.filter(function(v){return +v.n===+n})[0]||{sa:[''],te:[''],pr:['']}};window.mv86=function(n){return ((TRK==='vsn'?M:(TRKD.vsn||{}).M)||{})[n]};function trkUse(id){")
N={f'{x[0]}.{x[1]}':x for x in json.load(open(H+'/names.json'))}
TE=[('ఆనందమయుడు','ఆనందమయులు'),('శాశ్వతుడు','శాశ్వతులు'),('పవిత్రుడు','పవిత్రులు'),('వైద్యుడు','వైద్యులు'),('మనోహరుడు','మనోహరులు'),('మిత్రుడు','మిత్రులు'),('ఉదారుడు','ఉదారులు'),('శాంతస్వరూపుడు','శాంతస్వరూపులు'),('వాడు','వారు')]
def te(t):
    for a,b in TE:t=t.replace(a,b)
    return t
G=[list(x) for x in A]+[[N[p][2],N[p][4],te(N[p][5]),N[p][6]] for p in P];assert len(G)==108
a=open(H+'/a.js').read();b=open(H+'/b.js').read().replace('/*GUNAS*/[]',json.dumps(G,ensure_ascii=False)).replace('/*GURU*/','img/story/guru-sishya.jpg')
i=s.rindex('</body>');s=s[:i]+'<style id="b686css">\n'+open(H+'/c.css').read()+'</style>\n<script>\n'+a+'\n'+b+'\n</script>\n'+s[i:]
open(RT+'/index-dev.html','w').write(s);print('ok',len(s))
