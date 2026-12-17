#!/usr/bin/env python3
# Build 610 (17 Dec 2026): block b610 appended after b609.
import sys
P = sys.argv[1] if len(sys.argv) > 1 else 'index-dev.html'
s = open(P, encoding='utf8').read()
if "var APPV=609," not in s: sys.exit('APPV 609 not found')
s = s.replace("var APPV=609,", "var APPV=610,")
e = s.rindex('</script>\n</body>')
s = s[:e] + "/* ===== b610 ===== */\n" + open('tools/patches/p610.js', encoding='utf8').read() + "\n" + s[e:]
open(P, 'w', encoding='utf8').write(s); print('ok')
