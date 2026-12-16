#!/usr/bin/env python3
# Build 607 (16 Dec 2026): replaces block b606 with b607 (Gemini designs keep their look: narrower Today's name card and
# Sloka Guru plate; neat Parayanam tab with same-height window; compact Today's practice; settings kept).
import sys
P = sys.argv[1] if len(sys.argv) > 1 else 'index-dev.html'
s = open(P, encoding='utf8').read()
if "var APPV=606," not in s: sys.exit('APPV 606 not found')
s = s.replace("var APPV=606,", "var APPV=607,")
a = s.index("/* ===== b606 ===== */"); e = s.rindex('</script>\n</body>')
s = s[:a] + "/* ===== b607 ===== */\n" + open('tools/patches/p607.js', encoding='utf8').read() + "\n" + s[e:]
open(P, 'w', encoding='utf8').write(s); print('ok')
