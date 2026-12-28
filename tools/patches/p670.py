#!/usr/bin/env python3
# Build 670 (29 Dec 2026): run on build 669. See p670a.js.
import sys,os,json
P=sys.argv[1] if len(sys.argv)>1 else 'index-dev.html';H=os.path.dirname(os.path.abspath(__file__))
s=open(P,encoding='utf8').read()
def rep(a,b,n=1):
    global s
    if s.count(a)!=n and n: sys.exit('%d× %s'%(s.count(a),a[:140]))
    if not n and a not in s: sys.exit('0× '+a[:140])
    s=s.replace(a,b)
rep('var APPV=669,','var APPV=670,');rep("var APPRULESV='Build 669 · 28 Dec 2026'","var APPRULESV='Build 670 · 29 Dec 2026'")
rep('/^b66[6789]css$/','/^b6(6[6789]|70)css$/')
rep("if(W.c69)D.head.appendChild(W.c69);","if(W.c69)D.head.appendChild(W.c69);if(W.c70)D.head.appendChild(W.c70);")
# every style: Auto in "Read on my own" stopped at once when the page was not opened from the old Learn tab
rep("if(LP!=='scr'||HT!=='lib'||view!=='home'){scrStop();return}","if(LP!=='scr'||view!=='home'){scrStop();return}")
rep("function scrOnScroll(){if(LP!=='scr'||HT!=='lib')return;","function scrOnScroll(){if(LP!=='scr'||view!=='home')return;")
# Read by myself: one long page, for every stotra
rep("W.go36(k,a[0]==='c'?'chant':'all');break;","W.go36(k,a[0]==='c'?'chant':'all');if(a[0]==='y'&&k!=='vsn'&&W.pg70)W.pg70(k);break;")
# the blue temples below Nitya Sadhana become a border of lotus petals
rep("function sky(){var l=st()===4;return ","function sky(){if(W.pt70)return W.pt70();var l=st()===4;return ")
rep('linear-gradient(#0000,#1a0b22cc 34%,#1a0b22e6)','linear-gradient(#0000,var(--gl1,#1a0b22cc) 34%,var(--gl2,#1a0b22e6))')
# names
rep("T('Without the phone','ఫోన్ లేకుండా','फ़ोन के बिना')","T('Hands-free','ఫోన్ పక్కన పెట్టి','फ़ोन रखकर')",0)
rep("W.b669={track:track,","W.b669={view69:view69,dn:dn,slot:slot,two:two,sp:sp,cf:cf,DF:DF,hf:hf,hfMin:hfMin,vn:vn,word:word,nama:nama,goal:goal,L3:L3,track:track,")
rep("if(Q.sec()==='hf')render();bl()","{var y9=scrollY;render();scrollTo(0,y9)}bl()")
# a new person chooses a plan first; while the app is shown as a new person the owner's own plan is not touched
rep("function sp(){var a=S.sp69||(S.sp69=","function sp(){var a=S.dm67==='n'?S.np70||(S.np70={it:{},own:[],tm:['06:00','19:00']}):S.sp69||(S.sp69=")
rep("return {on:a.on==null?(id==='v'&&Z.me()?1:d[0]):a.on,","return {on:a.on==null?(id==='v'&&Z.me()?1:!Z.me()&&!sp().pl&&id!=='l'&&id!=='s'?0:d[0]):a.on,")
rep("function word(sl){return (sl==='m'?MW:NW)[new Date().getDay()]}","function word(sl,d){return (sl==='m'?MW:NW)[d==null?new Date().getDay():d]}")
# My sadhana
rep(":T('My sadhana today','ఈరోజు నా సాధన','आज की मेरी साधना'))+'</h3><button class=\"ch\" data-m54=\"s:pl\">'",":T('To do today','ఈరోజు చేయాల్సినవి','आज करने हैं'))+'</h3><button class=\"ch\" data-m54=\"s:pl\">'")
rep("+hd\n   +(!A.length?","+(W.st70?W.st70(sp()):'')+hd\n   +(!A.length?")
rep("""'<div class="dn69">'+D1.map(""","""'<div class="dn69"><b>'+T('Done today','ఈరోజు అయినవి','आज हो गए')+'</b>'+D1.map(""")
a=s.index("""'<button class="hf69" data-m54="s:hf">""");b=s.index("+wk+'</section>'}",a);s=s[:a]+"W.hc70()"+s[b:]
css=open(H+'/p670.css',encoding='utf8').read().replace('\n','')
js=''.join(open(H+'/p670'+x+'.js',encoding='utf8').read() for x in 'ab').replace('__CSS__',json.dumps(css,ensure_ascii=False))
k=s.rindex('</script>');s=s[:k]+js+'\n'+s[k:]
open(P,'w',encoding='utf8').write(s)
