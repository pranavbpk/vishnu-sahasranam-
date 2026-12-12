#!/usr/bin/env python3
# Build 585: owner's Dec 12 evening list.
#  1 Home: Look A/B switches (Slim rows / Tiles) off the screens, kept in You › Language & display (owner only).
#  2 Day card: "More about Him ›" sheet (who He is, did you know, His name + verse, prayer for the day). DRAFT for Swamy.
#  3 Learn: Daśāvatāra + Devotees & teachers cards; Today: "Did you know" line. Each can be hidden.
#  4 Bug: tapping EN/తె/हि (or anything) in Today's name made the card disappear. Cause: b581 reused the name TDNL,
#    which already held the list of all names; the list became a number → error → sheet empty. b581's variable is now TDNLG.
#  5 My progress side window: cards were 16 px wider than the window (cut on the right). Fits now.
#  6 Read aloud: half a line per row, one size for the verse (setting "Read aloud lines").
#  7 Small pieces (half-lines) play from their own short files audio/v2/pc/ (tools/make-pieces.py), so they end cleanly.
import sys, json
P = sys.argv[1] if len(sys.argv) > 1 else 'index-dev.html'
s = open(P, encoding='utf8').read()
def rep(old, new, n=1):
    global s
    c = s.count(old)
    if c != n: sys.exit('expected %d, found %d: %r' % (n, c, old[:90]))
    s = s.replace(old, new)
rep("var APPV=584,", "var APPV=585,")
# 4
rep("var TDNL=null,TDNMORE=false;", "var TDNLG=null,TDNMORE=false;")
rep("lg=TDNL===null?tdnLg():TDNL", "lg=TDNLG===null?tdnLg():TDNLG")
rep("else if(a==='tdnl'){TDNL=+v;render()}", "else if(a==='tdnl'){TDNLG=+v;render()}")
# 7: piece files during Listen; piece-local times everywhere Listen/turn use them (class voice keeps the whole-file times)
rep("var want=rpUrl(RP.n,RP.tried?'.mp3':'.m4a');", "var pcu=RP.tried?'':b85PcUrl(RP.n,sg);RP.pcf=!!pcu;var want=pcu||rpUrl(RP.n,RP.tried?'.mp3':'.m4a');")
rep("if(Date.now()-RP.lt<1500){try{rpA.currentTime=segB(RP.seg)[0]}", "if(Date.now()-RP.lt<1500&&!RP.pcf){try{rpA.currentTime=segB(RP.seg)[0]}")
rep("if(atEnd&&Date.now()-RP.lt>1200){rpTurn();return}", "if(atEnd&&(RP.pcf||Date.now()-RP.lt>1200)){rpTurn();return}")
rep("rpA.onerror=function(){if(rpA._ul)return;if(RP.tried===0){", "rpA.onerror=function(){if(rpA._ul)return;if(RP.pcf){RP.pcf=false;RP.tried=0}if(RP.tried===0){")
n = s.count('segB(')
s = s.replace('segB(', 'segBL(')
rep('function segBL(sg){var z0=', 'function segB(sg){var z0=')
rep("var n=RP.n,sb=segBL(RP.seg),s0=sb[0]>0", "var n=RP.n,sb=segB(RP.seg),s0=sb[0]>0")
print('segB uses', n)
JS = open('tools/patches/p585.js', encoding='utf8').read()
CSS = open('tools/patches/p585.css', encoding='utf8').read()
rep("trkInit();\nrender();\n</script>",
    "/* ===== b585 ===== */\n" + JS + "\n(function(){var st=document.createElement('style');st.id='b585';st.textContent=" + json.dumps(CSS) + ";document.head.appendChild(st)})();\ntrkInit();\nrender();\n</script>")
open(P, 'w', encoding='utf8').write(s); print('ok')
