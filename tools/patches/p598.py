#!/usr/bin/env python3
# Build 598 (15 Dec): meaning on every verse, verse 105 size, small pieces pc2, browse-108 bug, Read on my own pill/dandas/size, meaning + names.
import sys
P = sys.argv[1] if len(sys.argv) > 1 else 'index-dev.html'
s = open(P, encoding='utf8').read()
def rep(old, new, n=1):
    global s
    c = s.count(old)
    if c != n: sys.exit('expected %d, found %d: %r' % (n, c, old[:90]))
    s = s.replace(old, new)
rep("var APPV=597,", "var APPV=598,")
# word highlight in a padded piece file: skip the silence before and after
rep("put(ln,bb[0],bb[1]===null?dur:bb[1])", "put(ln,bb[0]+(RP.pcf?b98Pad(0):0),bb[1]===null?dur-(RP.pcf?b98Pad(1):0):bb[1])")
JS = open('tools/patches/p598.js', encoding='utf8').read()
rep("trkInit();\nrender();\n</script>", "/* ===== b598 ===== */\n" + JS + "\ntrkInit();\nrender();\n</script>")
open(P, 'w', encoding='utf8').write(s); print('ok')
