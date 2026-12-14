#!/usr/bin/env python3
# Build 591 (owner 14 Dec, night): calendar on the day strip (India + Melbourne), no underline under read-aloud names,
# short Telugu words + a few English words, app name stays English, Telugu/Hindi title font, smaller gap under Today's name.
import sys
P = sys.argv[1] if len(sys.argv) > 1 else 'index-dev.html'
s = open(P, encoding='utf8').read()
def rep(old, new, n=1):
    global s
    c = s.count(old)
    if c != n: sys.exit('expected %d, found %d: %r' % (n, c, old[:90]))
    s = s.replace(old, new)
rep("var APPV=590,", "var APPV=591,")
JS = open('tools/patches/p591.js', encoding='utf8').read()
rep("trkInit();\nrender();\n</script>", "/* ===== b591 ===== */\n" + JS + "\ntrkInit();\nrender();\n</script>")
open(P, 'w', encoding='utf8').write(s); print('ok')
