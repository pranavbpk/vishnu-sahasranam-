#!/usr/bin/env python3
# Build 581 (owner's list, 11 Dec 2026 evening). Guru Dev only.
#  - Satsang: the word "online" is gone (subtitle, Online pills, Parayanam tab). The call shows as "📹 WhatsApp video call".
#  - Mini player: a small » handle at the right end. Tap it (or swipe right) to tuck the bar to the side.
#  - Today's name: bigger arrow on the top tab. The sheet is smaller: one name, its meaning (EN/తె/हि switch),
#    the verse meaning (3 lines, "Read the whole meaning"), ▶ Listen, Verse › each name, My names. Options folded away.
#  - Parayanam tab: bigger arrow; Right edge / Left edge / Bottom / Strip at the top. "Hide for today" no longer
#    brings back the big strip on the day itself (bug). "Show it again today" in You › Language & display.
#  - Saṅkalpa: one-screen layout (A) in six looks from the owner's Gemini pictures (Palm-leaf & mandala default),
#    plus Classic. You › Language & display › Saṅkalpa look.
#  - Swadhyayam icon: the six Gemini pictures (img/swi/g-*.webp), Lamp & book default; old drawn lamp kept.
import sys, json
P = sys.argv[1] if len(sys.argv) > 1 else 'index-dev.html'
s = open(P, encoding='utf8').read()
def rep(old, new, n=1):
    global s
    c = s.count(old)
    if c != n: sys.exit('expected %d, found %d: %r' % (n, c, old[:90]))
    s = s.replace(old, new)
rep("var APPV=580,", "var APPV=581,")
rep("We chant together online, then a short talk", "We chant together, then a short talk")
rep("అందరం కలిసి ఆన్‌లైన్‌లో పారాయణం", "అందరం కలిసి పారాయణం")
rep("हम मिलकर ऑनलाइन पारायण करते हैं", "हम मिलकर पारायण करते हैं")
rep("(sOnline(e)&&!map?'💻':'📍')", "(sOnline(e)&&!map?'📹':'📍')")
rep("(sOnline(e)?sOnl():'<span>📍 '", "(sOnline(e)?'<span>📹 '+oEsc(satWh(e.where)||'Video call')+'</span>':'<span>📍 '")
rep("Live counts will come with the online version.", "Live counts will come in a later version.")
JS = open('tools/patches/p581.js', encoding='utf8').read()
CSS = open('tools/patches/p581.css', encoding='utf8').read()
rep("trkInit();\nrender();\n</script>",
    "/* ===== b581 ===== */\n" + JS + "\n(function(){var st=document.createElement('style');st.id='b581';st.textContent=" + json.dumps(CSS) + ";document.head.appendChild(st)})();\ntrkInit();\nrender();\n</script>")
open(P, 'w', encoding='utf8').write(s); print('ok')
