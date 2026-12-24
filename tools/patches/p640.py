#!/usr/bin/env python3
# Build 640 (24 Dec 2026, late): see p640.js. Usage: python3 tools/patches/p640.py index-dev.html
import sys,os
P=sys.argv[1] if len(sys.argv)>1 else 'index-dev.html'
s=open(P,encoding='utf8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a)
    if c!=n: sys.exit('%d× (wanted %d): %s'%(c,n,a[:160]))
    s=s.replace(a,b)
rep('var APPV=639,','var APPV=640,')
rep("var APPRULESV='Build 639 · 24 Dec 2026';","var APPRULESV='Build 640 · 24 Dec 2026';")
# hooks in b636 (Home A/C, Learn, one stotra page)
rep('AL.map(','(W.al40?W.al40(AL):AL).map(',s.count('AL.map('))
rep("function b20row(v){return ['hc','tp','lk','nk'].map(","function b20row(v){return (W.al40?W.al40(['hc','tp','lk','nk']).filter(function(k){return k!=='vsn'}):['hc','tp','lk','nk']).map(")
rep("nx=L.filter(function(x){return !x[2]})[0],em=","nx=W.nx40?W.nx40(L):L.filter(function(x){return !x[2]})[0],em=")
rep("else if(nx[0]==='c')say=T(","else if(nx[0]==='c'&&!done())say=T('Now chant what you know, aloud.','ఇప్పుడు వచ్చినది పైకి పఠించండి.','अब जो आता है उसे बोलकर पढ़ें।');else if(nx[0]==='c')say=T(")
rep("L=lamps(),nx=","L=W.lm40?W.lm40(lamps()):lamps(),nx=")
rep("""+o.big+')"></div><div class="say36">'""","""+o.big+')"></div>'+(W.tm40?W.tm40():'')+'<div class="say36">'""")
rep(".join('')+'</div>'+btn\n","+'</div>'+btn+(W.sw40?W.sw40():'')\n".replace("+'</div>'",".join('')+'</div>'",1))
rep("return srow(k,1)}).join('')+dayRow()+sats()+'<button class=\"ln36\" data-my34","return srow(k,1)}).join('')+(W.wr40?W.wr40():'')+dayRow()+sats()+'<button class=\"ln36\" data-my34")
rep("return srow(k,1)}).join('')+dayRow()+sats()+(sw()?","return srow(k,1)}).join('')+(W.fs40?W.fs40()+W.wr40():'')+dayRow()+sats()+(sw()?")
rep("if(k==='l')return h+(W.al40?W.al40(AL)","if(k==='l')return h+(W.sw40?W.sw40():'')+(W.al40?W.al40(AL,1)")
rep("'स्तोत्र चुनें')+'</div>'+(W.al40?W.al40(AL)","'स्तोत्र चुनें')+'</div>'+(W.sw40?W.sw40():'')+(W.al40?W.al40(AL,1)")
rep("+my34Btn()+cp('.lsoon')","+(W.fs40?W.fs40():'')+my34Btn()+cp('.lsoon')")
rep("एक पृष्ठ पर सब, PDF'),'',null,1)+'</div></div>'","एक पृष्ठ पर सब, PDF'),'',null,1)+(W.st40?W.st40(id,p,o.c):'')+'</div></div>'")
rep(" function shut(){var x=document.getElementById('sp36');if(x)x.remove()}"," function shut(){var x=document.getElementById('sp36');if(x)x.remove()}\n W.sp36=sp;W.go36=go;W.row36=row;W.O136=O1;")
js=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'p640.js'),encoding='utf8').read()
k=s.rindex('</script>');s=s[:k]+'\n'+js+'\n'+s[k:]
open(P,'w',encoding='utf8').write(s)
