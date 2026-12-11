#!/usr/bin/env python3
# Build 580 (owner's list, 11 Dec 2026 afternoon). Guru Dev only.
#  - Only one mini player shows at a time (the paused Swadhyayam bar steps aside when the whole chant is used, and the
#    other way round). Calm frosted-cream bars. Swipe right to tuck a bar to the side (tap the tab to open it again).
#  - Swadhyayam icon: lamp & book by default (setting: palm-leaf, book on a stand, Om & book, old mala).
#  - Practice: verse / Tips / Meaning start at the top of the verse box (was centred, which left an empty band above).
#  - Read aloud a little smaller (Medium = 86% of before); setting Small / Medium / Large. Full screen 1.12x (was 1.22x).
#  - Read-aloud colour setting A-F (default B Peacock teal).
#  - Full screen top looks like the small window: ribbon, small guru picture, "New verse 1 of 2".
#  - Today's name: top tab (picture A) is the default; sheet shows the IAST spelling and "All my names";
#    My names page (By day from today on, By verse). Parayanam: tab on the right edge (setting: or strip at the top).
#  - Swadhyayam card on Today: Now / A / B (default) / C (setting).
#  - Search box on You for settings.
import sys, json
P = sys.argv[1] if len(sys.argv) > 1 else 'index-dev.html'
s = open(P, encoding='utf8').read()
def rep(old, new, n=1):
    global s
    c = s.count(old)
    if c != n: sys.exit('expected %d, found %d: %r' % (n, c, old[:90]))
    s = s.replace(old, new)
rep("var APPV=579,", "var APPV=580,")
rep(",cur=0;if(document.documentElement.hasAttribute('data-rpfs')&&b.closest('.rpsheet:not(.g2d):not(.g5rec):not(.plsh)'))mn*=1.22;",
    ",cur=0;mn*=(typeof raK==='function'?raK():1);if(document.documentElement.hasAttribute('data-rpfs')&&b.closest('.rpsheet:not(.g2d):not(.g5rec):not(.plsh)'))mn*=1.12;")
JS = open('tools/patches/p580.js', encoding='utf8').read()
CSS = open('tools/patches/p580.css', encoding='utf8').read()
rep("trkInit();\nrender();\n</script>",
    "/* ===== b580 ===== */\n" + JS + "\n(function(){var st=document.createElement('style');st.id='b580';st.textContent=" + json.dumps(CSS) + ";document.head.appendChild(st)})();\ntrkInit();\nrender();\n</script>")
open(P, 'w', encoding='utf8').write(s); print('ok')
