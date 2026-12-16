#!/usr/bin/env python3
# Build 605 (16 Dec 2026): Gemini designs without the extra badge, bigger name plate, Today's practice on the first screen;
# badge Off; short Parayanam tab; short whole-chant pill; section names.
import sys
P = sys.argv[1] if len(sys.argv) > 1 else 'index-dev.html'
s = open(P, encoding='utf8').read()
def rep(old, new, n=1):
    global s
    c = s.count(old)
    if c != n: sys.exit('expected %d, found %d: %r' % (n, c, old[:90]))
    s = s.replace(old, new)
rep("var APPV=604,", "var APPV=605,")
JS = open('tools/patches/p605.js', encoding='utf8').read()
i = s.rindex('</script>\n</body>')
s = s[:i] + "/* ===== b605 ===== */\n" + JS + "\n" + s[i:]
open(P, 'w', encoding='utf8').write(s); print('ok')
