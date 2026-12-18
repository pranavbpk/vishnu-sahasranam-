#!/usr/bin/env python3
# Build 614 (18 Dec 2026). See the list at the top of p614.js.
import sys
P = sys.argv[1] if len(sys.argv) > 1 else 'index-dev.html'
s = open(P, encoding='utf8').read()
if "var APPV=613," not in s: sys.exit('APPV 613 not found')
def rep(a, b, n=1):
    global s
    c = s.count(a)
    if c != n: sys.exit('%d× (wanted %d): %s' % (c, n, a[:90]))
    s = s.replace(a, b)
rep("var APPV=613,", "var APPV=614,")
# J and K are now drawn by b614 (like D); M N O are new
rep("/^gx[D-L]$/", "/^gx[D-O]$/")
rep("if(SCN[v]){scene(v,P);return}", "if(SCN[v]&&v!=='J'&&v!=='K'){scene(v,P);return}")
import re
rep('I:[824,800,110,48,715,272,.855],J:[824,800,100,40,725,272,.855],K:[824,800,100,22,725,272,.855],L:', 'I:[824,800,110,48,715,272,.855],L:', 2)
rep("J:[824,800,291,.855],K:[824,800,290,.855],", "")
# sound after each verse
rep("FCA.gd=FCA.k;FCA.gw=1;fcEl.pause();", "FCA.gd=FCA.k;FCA.gw=1;fcEl.pause();try{b14Ring()}catch(e){}")
rep("""+'<div class="fnd-l">Repeated verses</div>'""", """+(window.b14VbSheet?b14VbSheet():'')+'<div class="fnd-l">Repeated verses</div>'""")
# stotras: one card per verse
rep("""(window.b12Pic?b12Pic(d.id,id,i):'')+'<div class="b10-tx">'""", """(window.b12Pic?b12Pic(d.id,id,i):'')+(window.b14Tx&&b14Tx(d,p,i,scr)||'<div class="b10-tx">'""")
rep("""esc(scr(l)))+'</div>'}).join('')+'</div></section>'});""", """esc(scr(l)))+'</div>'}).join('')+'</div>')+'</section>'});""")
# books open in the app
rep("if(bk)window.open(bk.u,'_blank');return}", "if(bk)b14Pdf(bk.u,S.lang==='te'?bk.te:bk.t);return}")
rep("T('opens the PDF','PDF తెరుచుకుంటుంది','PDF खुलेगी')", "T('opens here','ఇక్కడే తెరుచుకుంటుంది','यहीं खुलेगी')")
rep("try{w=window.open(FTURL,'_blank')}catch(e){}", "try{b14Pdf(FTURL,'Vishnu Sahasranamam');w=1}catch(e){}")
rep("try{w=window.open(u,'_blank')}catch(e){}if(!w)DOCMSG", "try{b14Pdf(u,'PDF');w=1}catch(e){}if(!w)DOCMSG")
e = s.rindex('</script>\n</body>')
s = s[:e] + "/* ===== b614 ===== */\n" + open('tools/patches/p614.js', encoding='utf8').read() + "\n" + s[e:]
open(P, 'w', encoding='utf8').write(s); print('ok')
