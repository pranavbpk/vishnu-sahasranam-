#!/usr/bin/env python3
# Build 595 (15 Dec): fixes from the user tests (claude/user-test-2026-12-15.md).
import sys
P = sys.argv[1] if len(sys.argv) > 1 else 'index-dev.html'
s = open(P, encoding='utf8').read()
def rep(old, new, n=1):
    global s
    c = s.count(old)
    if c != n: sys.exit('expected %d, found %d: %r' % (n, c, old[:90]))
    s = s.replace(old, new)
rep("var APPV=594,", "var APPV=595,")
# (8) On your own header: same revision count as the guided header
rep("(it.r?'🔁 Revision':'✨ New verse')+(LST.length>1?' · '+(vi+1)+' of '+LST.length:'')", "(it.r?'🔁 ':'✨ ')+sessPos()")
# (7) microphone message without the technical error name; says what to do when access was refused
rep("RECERR='🎙 The microphone did not start ('+((e&&e.name)||'error')+'). Tap record again. If it keeps failing, allow the microphone for this site in Settings › Safari.';",
    "RECERR=(e&&e.name==='NotAllowedError')?'🎙 The app is not allowed to use the microphone. On iPhone: Settings › Safari › Microphone › Allow (or Ask), then tap record again.':'🎙 The microphone did not start. Tap record again. If it keeps failing, close other apps that use the microphone and try again.';")
JS = open('tools/patches/p595.js', encoding='utf8').read()
rep("trkInit();\nrender();\n</script>", "/* ===== b595 ===== */\n" + JS + "\ntrkInit();\nrender();\n</script>")
open(P, 'w', encoding='utf8').write(s); print('ok')
