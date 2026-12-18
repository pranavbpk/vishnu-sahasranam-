#!/usr/bin/env python3
# Build 620 (18 Dec 2026, night): Tiruppavai reader with pictures, meanings, chant along. See p620.js.
import sys
P = sys.argv[1] if len(sys.argv) > 1 else 'index-dev.html'
s = open(P, encoding='utf8').read()
if "var APPV=619," not in s: sys.exit('APPV 619 not found')
def rep(a, b, n=1):
    global s
    c = s.count(a)
    if c != n: sys.exit('%d× (wanted %d): %s' % (c, n, a[:90]))
    s = s.replace(a, b)
rep("var APPV=619,", "var APPV=620,")
rep("+(window.b17Set?b17Set():'')", "+(window.b17Set?b17Set():'')+(window.b20Set?b20Set():'')")
rep("function scr(l){var s=RD.sc||S.rdsc", "window.b10Sc={d:teDeva,l:teLat};\nfunction scr(l){var s=RD.sc||S.rdsc")
e = s.rindex('</script>\n</body>')
s = s[:e] + "/* ===== b620 ===== */\n" + open('tools/patches/p620.js', encoding='utf8').read() + "\n" + s[e:]
open(P, 'w', encoding='utf8').write(s); print('ok')
