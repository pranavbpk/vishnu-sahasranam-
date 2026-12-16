#!/usr/bin/env python3
# Build 608 (17 Dec 2026): replaces block b607 with b608 (one-line Today's name card, pace on the plate, smaller
# Learning now box, less space above Today's practice, Parayanam tab "Show it again" fix).
import sys
P = sys.argv[1] if len(sys.argv) > 1 else 'index-dev.html'
s = open(P, encoding='utf8').read()
if "var APPV=607," not in s: sys.exit('APPV 607 not found')
s = s.replace("var APPV=607,", "var APPV=608,")
a = s.index("/* ===== b607 ===== */"); e = s.rindex('</script>\n</body>')
s = s[:a] + "/* ===== b608 ===== */\n" + open('tools/patches/p608.js', encoding='utf8').read() + "\n" + s[e:]
open(P, 'w', encoding='utf8').write(s); print('ok')
