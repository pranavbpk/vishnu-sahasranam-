#!/usr/bin/env python3
# Build 586: owner's Dec 14 list (Parayanam text sizes, language, app opening on My slokas).
#  1 Parayanam, One verse, not full screen: long verses (The question, Nyasa, opening prayers, 1000 names such as 107/108)
#    were shrunk to fit (14-16 px). Now any 2-line verse that would shrink below 90% of the usual size shows half a verse
#    at a time, switching to line 2 while it is chanted (same as Dhyanam and Phala-sruti already did).
#  2 One rule everywhere (normal and full screen): Read aloud = one steady size b86T() (about 22 px on an iPhone, 20-23 px); Read aloud is the main text; the verse script is 85% of its size (never below 17 px).
#    Parayanam, practice/revision/verse player, Read on my own.
#  5 Revise: Today's revision and Recent rows show 3 verses + "+N" (tap to see all).
#  3 App language/script change (You › Language & display) also sets the Parayanam script.
#  4 Coming back to the app after 10+ minutes away opens Today (not My slokas or a sub page), unless something is playing.
#    Message strip taps are ignored for 0.8 s after it appears (it slides in on top of the Today card).
import sys, json
P = sys.argv[1] if len(sys.argv) > 1 else 'index-dev.html'
s = open(P, encoding='utf8').read()
def rep(old, new, n=1):
    global s
    c = s.count(old)
    if c != n: sys.exit('expected %d, found %d: %r' % (n, c, old[:90]))
    s = s.replace(old, new)
rep("var APPV=585,", "var APPV=586,")
# 1
rep("hc=big&&S.fclong!=='whole'&&/^(dhy|phala):/.test(k)&&L.dl&&L.dl.length===nl&&(nl===4||nl===2)",
    "hc=big&&S.fclong!=='whole'&&L.dl&&L.dl.length===nl&&(nl===2||(nl===4&&/^(dhy|phala):/.test(k)))")
rep("var CAP=Math.max(18,c.clientWidth/15);", "var CAP=b86T();")
rep("best<CAP*0.86&&ck&&!FCLG[ck]", "best<CAP*0.9&&ck&&!FCLG[ck]")
# 2
rep("ly==='c'?(S.fcclean==='s'?0.82:0.68)", "ly==='c'?(S.fcclean==='s'?(FCSC==='en'?0.85:0.9):0.68)")
JS = open('tools/patches/p586.js', encoding='utf8').read()
rep(".scr-t.sa,.scr-t.te{font-size:1.08em}", ".scr-t.sa,.scr-t.te{font-size:.97em}")
rep(".scr-t.enb{font-size:.95em}", ".scr-t.enb{font-size:.85em}")
rep(".scr-d{margin-top:4px;color:#0f6b6b;font-size:.8em;", ".scr-d{margin-top:4px;color:#0f6b6b;font-size:1.08em;")
rep("trkInit();\nrender();\n</script>",
    "/* ===== b586 ===== */\n" + JS + "\ntrkInit();\nrender();\n</script>")
open(P, 'w', encoding='utf8').write(s); print('ok')
