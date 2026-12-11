#!/usr/bin/env python3
# Build 583: Dec 12 ideas behind one switch (S.nf83): verses-a-day picker, today circle, streak lamp, day card, hidden tradition labels.
import sys, json
P = sys.argv[1] if len(sys.argv) > 1 else 'index-dev.html'
s = open(P, encoding='utf8').read()
def rep(old, new, n=1):
    global s
    c = s.count(old)
    if c != n: sys.exit('expected %d, found %d: %r' % (n, c, old[:90]))
    s = s.replace(old, new)
rep("var APPV=582,", "var APPV=583,")
JS = open('tools/patches/p583.js', encoding='utf8').read()
CSS = open('tools/patches/p583.css', encoding='utf8').read()
rep("trkInit();\nrender();\n</script>",
    "/* ===== b583 ===== */\n" + JS + "\n(function(){var st=document.createElement('style');st.id='b583';st.textContent=" + json.dumps(CSS) + ";document.head.appendChild(st)})();\ntrkInit();\nrender();\n</script>")
open(P, 'w', encoding='utf8').write(s); print('ok')
