#!/usr/bin/env python3
# Build 584: owner's Dec 12 note: Today's name hide for today + undo, clearer Today's practice, full-chant progress. Behind S.nf83.
import sys, json
P = sys.argv[1] if len(sys.argv) > 1 else 'index-dev.html'
s = open(P, encoding='utf8').read()
def rep(old, new, n=1):
    global s
    c = s.count(old)
    if c != n: sys.exit('expected %d, found %d: %r' % (n, c, old[:90]))
    s = s.replace(old, new)
rep("var APPV=583,", "var APPV=584,")
JS = open('tools/patches/p584.js', encoding='utf8').read()
CSS = open('tools/patches/p584.css', encoding='utf8').read()
rep("trkInit();\nrender();\n</script>",
    "/* ===== b584 ===== */\n" + JS + "\n(function(){var st=document.createElement('style');st.id='b584';st.textContent=" + json.dumps(CSS) + ";document.head.appendChild(st)})();\ntrkInit();\nrender();\n</script>")
open(P, 'w', encoding='utf8').write(s); print('ok')
