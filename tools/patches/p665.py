#!/usr/bin/env python3
# Build 665 (28 Dec 2026): run on build 664. See p665.js.
import sys,os,json
P=sys.argv[1] if len(sys.argv)>1 else 'index-dev.html';H=os.path.dirname(os.path.abspath(__file__))
s=open(P,encoding='utf8').read()
def rep(a,b,n=1):
    global s
    if s.count(a)!=n: sys.exit('%d× %s'%(s.count(a),a[:140]))
    s=s.replace(a,b)
rep('var APPV=664,','var APPV=665,');rep("var APPRULESV='Build 664 · 27 Dec 2026'","var APPRULESV='Build 665 · 28 Dec 2026'")
# picture height: only what is left after the verse
rep("if(!p.classList.contains('ws52')){var ph=parseFloat(p.style.getPropertyValue('--ph'))||0,want=r>=1.42?full:Math.min(full,Math.max(270,innerHeight*.43));if(ph<want){p.style.setProperty('--ph',Math.floor(want)+'px');ph=want}\n   p.classList.remove('nl59');p.classList.toggle('sm38',ph<205);p.classList.toggle('xs38',ph<150)}","if(W.f65)W.f65(O);")
# the bar on top of the full screen moves the page down: fit again
rep("x.id='fx62';x.className='notr';D.body.appendChild(x)}","x.id='fx62';x.className='notr';D.body.appendChild(x);if(O.querySelector('.f35')&&!O.classList.contains('all'))W.fit38(O,+S.rdfs||0)}")
# each group of Homes keeps its own look: 0 = the others, 1 = Simple, 2 = the four new ones
rep("function swap(){var d=me()?1:0;if((S.l62||0)===d)return;var a=S.ly55||(S.ly55={}),t=a.home;a.home=a.home62||(d?{c8:'chandan',r:'one',p:'card',h:['se']}:{});a.home62=t;S.l62=d;sv()}",
"function swap(){var d=me()?(S.hs65?2:1):0,p=S.l62||0;if(p===d)return;var a=S.ly55||(S.ly55={}),h=a.hs65||(a.hs65={});if(a.home62){h[p?0:1]=a.home62;delete a.home62}h[p]=a.home;a.home=h[d]||(d===2?{c8:'night',r:'one',p:'card',h:['se']}:d?{c8:'chandan',r:'one',p:'card',h:['se']}:{});delete h[d];S.l62=d;sv()}")
rep(" W.end62=function(c,n)"," W.nm62=nm;W.tot62=tot;W.dq62=DQ;\n W.end62=function(c,n)")
rep("W.b26Days=days;","W.D65=D26;W.b26Days=days;")
rep("b.innerHTML='<b>'+(t?'Home':'Learn')+'</b>'+L.map(function(x){return '<button data-h36=\"'+(t?'h':'n')+':'+x[0]+'\" aria-pressed=\"'+(c===x[0])+'\">'","b.innerHTML='<b>'+(t?'Home':'Learn')+'</b>'+(t&&window.bar65?bar65():'')+L.map(function(x){return '<button data-h36=\"'+(t?'h':'n')+':'+x[0]+'\" aria-pressed=\"'+(c===x[0]&&!(t&&c==='d30'&&S.hs65))+'\">'")
rep("d:'497 pages · Telugu · 10.8 MB'}]","d:'497 pages · Telugu · 10.8 MB'},{t:'Muthyala Harathi',te:'ముత్యాల హారతి',u:'docs/pdf/muthyala-harathi-te.pdf',d:'5 pages · Telugu · 0.2 MB'}]")
css=open(H+'/p665.css',encoding='utf8').read().replace('\n','')
js=open(H+'/p665.js',encoding='utf8').read().replace('__CSS__',json.dumps(css,ensure_ascii=False))
k=s.rindex('</script>');s=s[:k]+js+'\n'+s[k:]
open(P,'w',encoding='utf8').write(s)
