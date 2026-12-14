#!/usr/bin/env python3
# Build 587: owner's Dec 14 (afternoon) list.
#  1 Bug: the Language sheet (अ) in practice / revision / verse player always said "Read aloud in: English" but showed
#    Telugu (or Hindi) read-aloud when the verse was Telugu. Now the choices are: the verse's own letters / English / Off,
#    and the chosen one is what shows (uses the same S.rde as the Parayanam sheet). The pill also shows the real choice.
#  2 Verse a little smaller than Read aloud (about 88%, English letters 80%), each verse line on one row when it fits at
#    16 px or more; else it wraps evenly. Practice, revision, recap, verse player, normal and full screen. Parayanam verse
#    0.84 (was 0.9), English letters 0.8 (was 0.85). Read on my own verse .9em (was .97em).
#  3 Streak lamp ("N days in a row") stays 6 s (was 3.5 s) with a thin line that runs down; taps in the first 1.5 s are ignored.
#  4 Today's kaiṅkaryam screen: Revised shows 3 verses + "+N more"; words follow the app language (Telugu / Hindi / English).
#  6 Mini player tucked to the side can be dragged anywhere (S.mpXY, fractions of the screen); tap still opens it.
import sys
P = sys.argv[1] if len(sys.argv) > 1 else 'index-dev.html'
s = open(P, encoding='utf8').read()
def rep(old, new, n=1):
    global s
    c = s.count(old)
    if c != n: sys.exit('expected %d, found %d: %r' % (n, c, old[:90]))
    s = s.replace(old, new)
rep("var APPV=586,", "var APPV=587,")
# 1
rep("seg([['both','English'],['scr','Off']],'prshow',sh==='scr'?'scr':'both')+'<div class=\"l1n\">Read aloud is in English letters, or Off (verse only, bigger).</div>",
    "b87RaSeg(cur)+'")
rep("ra=S.prshow==='scr'?'Off':'En';", "ra=S.prshow==='scr'?'Off':({te:'తె',hi:'हि'}[dashL()]||'En');")
# 2
rep("(FCSC==='en'?0.85:0.9)", "(FCSC==='en'?0.8:0.84)")
rep(".scr-t.sa,.scr-t.te{font-size:.97em}", ".scr-t.sa,.scr-t.te{font-size:.9em}")
# 3
rep("B83T=setTimeout(b83StClose,3500)", "B83T=setTimeout(b83StClose,6000);d.dataset.t0=Date.now()")
rep("<button class=\"b83go\">Continue</button>';", "<button class=\"b83go\">Continue</button><i class=\"b87bar\"></i>';")
rep("d.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();b83StClose()})",
    "d.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();if(Date.now()-(+d.dataset.t0||0)<1500)return;b83StClose()})")
CSS = """
/* b587 */
#b83st .b87bar{position:absolute;left:0;bottom:0;height:4px;width:100%;background:linear-gradient(90deg,#f3cf6d,#e8641a);transform-origin:left;animation:b87run 6s linear forwards}
@keyframes b87run{from{transform:scaleX(1)}to{transform:scaleX(0)}}
.svday .svr .b87more{border:1.5px dashed #c8962e;background:#fffaf0;color:#7a4a12;border-radius:10px;padding:0 10px;font:700 .85rem system-ui,sans-serif;min-height:32px;cursor:pointer;white-space:nowrap}
html[data-b87ul=te] .sv-tl,html[data-b87ul=hi] .sv-tl{display:none}
html,body{overflow-x:clip}
html body .rpsheet{overflow-x:clip}
html body #npbar.on.tk.b87fr,html body #fcbar.on.tk.b87fr{position:fixed!important;margin:0!important;border-radius:16px!important;border-right:1px solid rgba(201,138,18,.45)!important;transition:none!important;z-index:9050}
"""
JS = open('tools/patches/p587.js', encoding='utf8').read()
rep("trkInit();\nrender();\n</script>",
    "/* ===== b587 ===== */\n" + JS + "\n(function(){var st=document.createElement('style');st.id='b587';st.textContent=" + repr(CSS) + ";document.head.appendChild(st)})();\ntrkInit();\nrender();\n</script>")
open(P, 'w', encoding='utf8').write(s); print('ok')
