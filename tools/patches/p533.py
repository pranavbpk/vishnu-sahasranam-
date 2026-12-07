"""Build 533 (Guru Dev): bigger Parayanam text when verse + read aloud are both on (owner: go ahead).
Steady size cap max(17, width/16.5) -> max(18, width/15) (~10% bigger); script on styled screens 0.8x -> 0.82x
of read aloud. The fitter still shrinks long verses to fit the card.
Usage: python3 tools/patches/p533.py index-dev.html"""
import sys
f = sys.argv[1]; s = open(f, encoding='utf-8').read()
def rep(a, b, n=1):
    global s
    c = s.count(a)
    if c != n: raise SystemExit('expected %d of %r, found %d' % (n, a[:90], c))
    s = s.replace(a, b)
rep("var CAP=Math.max(17,c.clientWidth/16.5);", "var CAP=Math.max(18,c.clientWidth/15);/* b533: ~10% bigger */")
rep("ly==='c'?(S.fcclean==='s'?0.8:0.68)", "ly==='c'?(S.fcclean==='s'?0.82:0.68)")
rep("var APPV=532", "var APPV=533")
CSS = "\n/* b533: tighter read-aloud lines on styled screens so the text can be bigger */\n.fnd.sty .fnd-c.big .fc2dl{line-height:1.72}\n</style>"
i = s.find('</style>'); s = s[:i] + CSS + s[i + len('</style>'):]
open(f, 'w', encoding='utf-8').write(s); print('ok')
