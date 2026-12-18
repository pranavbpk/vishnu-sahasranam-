#!/usr/bin/env python3
# Build 618 (18 Dec 2026, evening): verses played from the Revise section use the same verse box as practice. See p618.js.
import sys
P = sys.argv[1] if len(sys.argv) > 1 else 'index-dev.html'
s = open(P, encoding='utf8').read()
if "var APPV=617," not in s: sys.exit('APPV 617 not found')
def rep(a, b, n=1):
    global s
    c = s.count(a)
    if c != n: sys.exit('%d× (wanted %d): %s' % (c, n, a[:90]))
    s = s.replace(a, b)
rep("var APPV=617,", "var APPV=618,")
# player: the same two rows per line as practice
rep("""(P1?'<div class="ln l1">'+ndn(v[mn][0])+'</div><div class="ln l2">'+ndn(v[mn][1])+'</div>':ndn(v[mn][0])+'<br>'+ndn(v[mn][1]))+'</div>',b=""",
    """'<div class="ln l1"><span class="pd sl">'+(mn==='en'?ndn(v[mn][0]):scrW(v[mn][0],mn,v.n,0))+'</span></div><div class="ln l2"><span class="pd sl">'+(mn==='en'?ndn(v[mn][1]):scrW(v[mn][1],mn,v.n,1))+'</span></div></div>',b=""")
rep("""'+lendW(wordsHTML(dP(v)[0],0,1),'|')+'</div><div class="ln l2">'+lendW(wordsHTML(dP(v)[1],1,1),'||')+'</div></div>';var sh=S.prshow;return""",
    """'+pdD(lendW(wordsHTML(dP(v)[0],0,1),'|'),n,0)+'</div><div class="ln l2">'+pdD(lendW(wordsHTML(dP(v)[1],1,1),'||'),n,1)+'</div></div>';var sh=S.prshow;return""")
rep("var key=[(RP&&RP.n)||vi,S.main,S.rd,S.rde,S.prshow,S.gsty,S.enst,S.vsz,innerWidth,innerHeight,Math.round(H),Math.round(W),pOn,sOn,", "var key=[(RP&&RP.n)||vi,(sc||pb).textContent.slice(0,24),S.main,S.rd,S.rde,S.prshow,S.gsty,S.enst,S.vsz,innerWidth,innerHeight,Math.round(H),Math.round(W),pOn,sOn,")
rep('font-weight:700">Picture designs</div>', 'font-weight:700">⭐ Standard styles</div>')
e = s.rindex('</script>\n</body>')
s = s[:e] + "/* ===== b618 ===== */\n" + open('tools/patches/p618.js', encoding='utf8').read() + "\n" + s[e:]
open(P, 'w', encoding='utf8').write(s); print('ok')
