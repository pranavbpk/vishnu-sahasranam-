#!/usr/bin/env python3
# Build 638 (24 Dec 2026, night): see p638.js. Usage: python3 tools/patches/p638.py index-dev.html
import sys,os
P=sys.argv[1] if len(sys.argv)>1 else 'index-dev.html'
s=open(P,encoding='utf8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a)
    if c!=n: sys.exit('%d× (wanted %d): %s'%(c,n,a[:160]))
    s=s.replace(a,b)
rep('var APPV=637,','var APPV=638,')
rep("var APPRULESV='Build 636 · 24 Dec 2026';","var APPRULESV='Build 638 · 24 Dec 2026';")
# no band on the picture: its label shows when the picture is opened (data-cap)
rep("""return '<div class="f35'+(sq?' sq':'')+'" style=""","""return '<div class="f35'+(sq?' sq':'')+'" data-cap="'+(f.length?'':esc(lb35(n)))+'" style=""")
rep(""":f.length?'':lb35(n)?'<div class="f35-c">'+esc(lb35(n))+'</div>':'')+'</div>'}""",""":'')+'</div>'}""")
rep("cap:(q('.f35-c')||{}).textContent||","cap:(q('.f35')||{getAttribute:function(){}}).getAttribute('data-cap')||")
rep("if(W.zv35)zv35(1);o.querySelector('.zv-x')","if(W.cap38)cap38(o);if(W.zv35)zv35(1);o.querySelector('.zv-x')")
# Chant along: same order as Read (picture, name, one line, verse)
rep("return '<div class=\"c33h'+(nw?' nw33':'')+'\"><b>'+nm(n)+who33(n)+'</b><i class=\"c33n\">'+cnt33(L.length)+'</i></div><div class=\"c33p\">'+pic(n)+'</div>'+gist()","return '<div class=\"c33p\">'+pic(n)+'</div><div class=\"c33h'+(nw?' nw33':'')+'\"><b>'+nm(n)+who33(n)+'</b><i class=\"c33n\">'+cnt33(L.length)+'</i></div>'+gist()")
rep("l=s33(l);if(!nk())return in33(tl1(n,k,l),z);","l=s33(l);if(!nk()&&!lk()&&!(C==='tp'&&!n&&k<4))return in33(tl1(n,k,l),z);")
i=s.index("function fit33(){");j=s.index("function draw(top){",i)
s=s[:i]+"function fit33(){if(W.fit38)fit38(O,+S.rdfs||0)}\n"+s[j:]
rep("try{if(W.fit28)fit28(O,st)}catch(e){}if(st.v==='chant')","try{if(W.fit28)fit28(O,st)}catch(e){}if(st.v==='read')fit33();if(st.v==='chant')")
js=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'p638.js'),encoding='utf8').read()
k=s.rindex('</script>');s=s[:k]+'\n'+js+'\n'+s[k:]
open(P,'w',encoding='utf8').write(s)
