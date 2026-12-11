#!/usr/bin/env python3
# Build 582: Home progress circles smaller (S.hcs n/s/x, default s); full chant parts bar A/B/C (S.fcj, default b).
import sys, json
P = sys.argv[1] if len(sys.argv) > 1 else 'index-dev.html'
s = open(P, encoding='utf8').read()
def rep(old, new, n=1):
    global s
    c = s.count(old)
    if c != n: sys.exit('expected %d, found %d: %r' % (n, c, old[:90]))
    s = s.replace(old, new)
rep("var APPV=581,", "var APPV=582,")
JS = open('tools/patches/p582.js', encoding='utf8').read()
CSS = open('tools/patches/p582.css', encoding='utf8').read()
rep("trkInit();\nrender();\n</script>",
    "/* ===== b582 ===== */\n" + JS + "\n(function(){var st=document.createElement('style');st.id='b582';st.textContent=" + json.dumps(CSS) + ";document.head.appendChild(st)})();\ntrkInit();\nrender();\n</script>")
open(P, 'w', encoding='utf8').write(s); print('ok')
