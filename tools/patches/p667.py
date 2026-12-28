#!/usr/bin/env python3
# Build 667 (28 Dec 2026): run on build 666. See p667a.js.
import sys,os,json
P=sys.argv[1] if len(sys.argv)>1 else 'index-dev.html';H=os.path.dirname(os.path.abspath(__file__))
s=open(P,encoding='utf8').read()
def rep(a,b,n=1):
    global s
    if s.count(a)!=n: sys.exit('%d× %s'%(s.count(a),a[:140]))
    s=s.replace(a,b)
rep('var APPV=666,','var APPV=667,');rep("var APPRULESV='Build 666 · 28 Dec 2026'","var APPRULESV='Build 667 · 28 Dec 2026'")
# the word is Sankalpam in the four new styles
rep("function t34(e,t,h){return S.lang==='te'&&t?t:S.lang==='hi'&&h?h:e}","function t34(e,t,h){return S.lang==='te'&&t?t:S.lang==='hi'&&h?h:window.tx67?tx67(e):e}")
# colour engine: 667 keeps its own colours and comes last
rep("if(L[i].ownerNode&&L[i].ownerNode.id==='b666css')continue;","if(L[i].ownerNode&&/^b66[67]css$/.test(L[i].ownerNode.id))continue;")
rep("if(c)D.head.appendChild(c);de.style","if(c)D.head.appendChild(c);if(W.c67)D.head.appendChild(W.c67);de.style")
# Home: 667 builds the sheet
rep("+sad(h)+days()+explore()+'</div>'}","+(W.hm67?W.hm67(h,sad,days,explore):sad(h)+days()+explore())+'</div>'}")
rep("if(!sw)L.push(M.shift());return [L,M]}","if(!sw)L.push(M.shift());return W.ap67?W.ap67(L,M):[L,M]}")
rep("+T('Explore','అన్నీ చూడండి','सब देखें')+'</h3><div class=\"vs65\"","+(W.gr67?W.gr67():T('Explore','అన్నీ చూడండి','सब देखें'))+'</h3><div class=\"vs65\"")
# daily chanting: own items, Skip with a way back
rep(" function nm(k){return k==='tpd'?"," W.x62={DQ:DQ,run:function(){run()},card:function(){card()},cardX:function(){cardX()},rdr:function(){rdr()},next:function(){next()},nm:function(k){return nm(k)},pic:function(k){return pic(k)},mn:function(k){return mn(k)},tot:function(){return tot()},cur:function(){return cur()},on:function(){return RUN},off:function(){RUN=0},all:ALLK};\n function nm(k){return W.u67&&W.u67(k)?esc(W.u67(k).n):k==='tpd'?")
rep(" function pic(k){return H.pic(k==='tpd'?'tp':k)}"," function pic(k){return W.u67&&W.u67(k)?W.up67(W.u67(k)):H.pic(k==='tpd'?'tp':k)}")
rep(" function mn(k){return W.pt57[k]?"," function mn(k){return W.u67&&W.u67(k)?+W.u67(k).m||5:W.pt57[k]?")
rep("if(!k)return;RUN=1;sv();cardX();","if(!k)return;RUN=1;sv();cardX();if(W.u67&&W.u67(k)){W.v67(k,1);return}")
rep("s=6,snd=k==='vsn';","s=6,snd=k==='vsn'||!!W.sk67;")
rep('</button><button class="lk56" data-m62="stop">','''</button>'+(W.ce67?W.ce67(q):'')+'<button class="lk56" data-m62="stop">''')
rep("case 'skip':rdr();next();break;","case 'skip':W.sk67=1;q.s=(q.s||[]).concat(cur());rdr();next();W.sk67=0;break;")
rep("if(q.i>=q.l.length){q.f=1;X.day().c=1;RUN=0}","if(q.i>=q.l.length){q.f=1;if((q.s||[]).length<q.l.length)X.day().c=1;RUN=0}")
rep("q.d=tdy();q.i=0;q.f=0}return q}","q.d=tdy();q.i=0;q.f=0;q.s=[]}return q}")
rep("case 'first':q.i=0;q.f=0;run();break;","case 'first':q.i=0;q.f=0;q.s=[];run();break;")
# the full chant: one simple line with the part, back and next
rep("if(!x){x=D.createElement('section');x.id='fc66';","if(W.fc67)h=W.fc67(SQ,k,m,AA);if(!x){x=D.createElement('section');x.id='fc66';")
rep("'<small>'+q.i+' / '+q.l.length+' ✓</small>","'<small>'+(W.sk67?'↷ '+T('Skipped','దాటారు','छोड़ा'):q.i+' / '+q.l.length+' ✓')+'</small>")
rep("u:'docs/pdf/muthyala-harathi-te.pdf'","u:'docs/pdf/muthyala-harathi-te2.pdf'")
rep("b14Pdf('docs/pdf/muthyala-harathi-te.pdf'","b14Pdf('docs/pdf/muthyala-harathi-te2.pdf'")
css=open(H+'/p667.css',encoding='utf8').read().replace('\n','')
js=''.join(open(H+'/p667'+x+'.js',encoding='utf8').read() for x in 'abcde').replace('__CSS__',json.dumps(css,ensure_ascii=False))
k=s.rindex('</script>');s=s[:k]+js+'\n'+s[k:]
open(P,'w',encoding='utf8').write(s)
