#!/usr/bin/env python3
# Build 606 (16 Dec 2026): replaces block b605 with b606 (settings for Parayanam tab / whole-chant bar size,
# Find a section list, Gemini designs "Clean" (default) / "As given", badge Off).
import sys
P = sys.argv[1] if len(sys.argv) > 1 else 'index-dev.html'
s = open(P, encoding='utf8').read()
if "var APPV=605," not in s: sys.exit('APPV 605 not found')
s = s.replace("var APPV=605,", "var APPV=606,")
a = s.index("/* ===== b605 ===== */"); e = s.rindex('</script>\n</body>')
s = s[:a] + "/* ===== b606 ===== */\n" + open('tools/patches/p606.js', encoding='utf8').read() + "\n" + s[e:]
open(P, 'w', encoding='utf8').write(s); print('ok')
