#!/usr/bin/env python3
# Build 613 (17 Dec 2026, evening): scene pictures without the blurred band, Lord below the icons; Learn "who it's for" lines.
import sys
P = sys.argv[1] if len(sys.argv) > 1 else 'index-dev.html'
s = open(P, encoding='utf8').read()
if "var APPV=612," not in s: sys.exit('APPV 612 not found')
s = s.replace("var APPV=612,", "var APPV=613,")
e = s.rindex('</script>\n</body>')
s = s[:e] + "/* ===== b613 ===== */\n" + open('tools/patches/p613.js', encoding='utf8').read() + "\n" + s[e:]
open(P, 'w', encoding='utf8').write(s); print('ok')
