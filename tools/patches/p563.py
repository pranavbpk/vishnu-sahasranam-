#!/usr/bin/env python3
# Build 563 (owner, voice 8 Dec 2026):
# 1 Language: one round अ icon at the top (next to ⚙ on practice; top right on the verse player). Opens the Language
#   sheet (Verse in / Read aloud / Show). Script tabs row hidden on the new practice screen; pill removed from the player.
# 2 Verse player: script lines in boxes like practice (.ln l1/l2), current line glows (lcur, from the word timing), verse bigger.
# 3 "🗣 Read this aloud" badge: saffron instead of teal, everywhere.
import sys
P = sys.argv[1] if len(sys.argv) > 1 else 'index-dev.html'
s = open(P, encoding='utf8').read()
def rep(old, new, n=1):
    global s
    c = s.count(old)
    if c != n: sys.exit('expected %d, found %d: %r' % (n, c, old[:80]))
    s = s.replace(old, new)
AI = "<button class=\"g4-ib lgi\" data-act=\"pl1lang\" aria-label=\"Language\">अ</button>"
rep('<span class="g4-ics"><button class="g4-ib g4-set" data-act="gset" aria-label="Settings">⚙️</button></span></div>',
    '<span class="g4-ics">' + AI + '<button class="g4-ib g4-set" data-act="gset" aria-label="Settings">⚙️</button></span></div>')
rep('<span class="g4-ics"></span></div>', '<span class="g4-ics">' + AI + '</span></div>')
rep("+(P1?pl1Pill():'')", "")
rep("+(P1?mSheet()+pl1LangSh():'')", "+(P1?mSheet():'')")
rep("(PL.on?plSheet():''))+setPeekH()", "(PL.on?plSheet():''))+setPeekH()+pl1LangSh()")
# verse lines in boxes for the player
rep("(function(){var a='<div class=\"'+(mn==='te'?'te':mn==='en'?'enb':'sa')+'\">'+ndn(v[mn][0])+'<br>'+ndn(v[mn][1])+'</div>'",
    "(function(){var a='<div class=\"'+(mn==='te'?'te':mn==='en'?'enb':'sa')+'\">'+(P1?'<div class=\"ln l1\">'+ndn(v[mn][0])+'</div><div class=\"ln l2\">'+ndn(v[mn][1])+'</div>':ndn(v[mn][0])+'<br>'+ndn(v[mn][1]))+'</div>'")
# current line glow in the player
rep(" PL.T.forEach(function(x){var e=document.querySelector('.rpsheet .wd[data-l=\"'+x.l+'\"][data-w=\"'+x.j+'\"]');",
    " if(PL.one&&!PL.all){var cl=-1;PL.T.forEach(function(x){if(t>=x.a)cl=x.l});if(plA.paused&&t<0.05)cl=-1;[0,1].forEach(function(l){[].forEach.call(document.querySelectorAll('.rpsheet.pl1 .rpverse .ln.l'+(l+1)),function(e){e.classList.toggle('lcur',l===cl)})})}\n"
    " PL.T.forEach(function(x){var e=document.querySelector('.rpsheet .wd[data-l=\"'+x.l+'\"][data-w=\"'+x.j+'\"]');")
css = ("/* b563 */ .g4-ics{display:flex;align-items:center;gap:8px}.lgi{width:42px;height:42px;border-radius:50%;border:2px solid #e0b64a!important;background:#0f4f4f!important;color:#fff!important;font-weight:800;font-size:1.15rem;display:grid;place-items:center;padding:0}"
 "html body .rpsheet.g2 .rdsel,html body .rpsheet.pl1 .rdsel{display:none!important}"
 "html body .rpsheet.pl1 .rpverse.rpverse.rpverse :is(.sa,.te,.enb),html body .rpsheet.pl1 .rpverse.rpverse.rpverse :is(.sa,.te,.enb) .ln{font-size:min(1.32rem,5.4vw)!important;line-height:1.5!important;opacity:1!important}html body .rpsheet.pl1 .pl1m{display:flex!important;width:auto!important;justify-content:center!important;padding:0!important}html body .rpsheet.pl1 .rpverse :is(.sa,.te,.enb) .ln{border-radius:10px;padding:2px 8px;margin:2px 0}"
 "html body .rpsheet.pl1 .rpverse .prb .ln{border-radius:12px;padding:4px 8px;margin:3px 0}"
 "html body .rpsheet.pl1 .pl1m{margin:6px 0 4px!important}"
 # read aloud badge
 "html body .rpverse :is(.prb.big2,:is(.sa,.te,.enb)+.prb,.dfirst>.prb)::before,html body .rpsheet .rpverse :is(.prb.big2,:is(.sa,.te,.enb)+.prb,.dfirst>.prb)::before,html body .rpsheet.g3 .rpverse :is(.prb.big2,:is(.sa,.te,.enb)+.prb,.dfirst>.prb)::before{display:table!important;padding:4px 11px 4px 9px!important;border-radius:10px!important;color:#fff!important;background:linear-gradient(180deg,#f08a24,#c2410c)!important;border:1.5px solid #f6c45a!important;box-shadow:0 2px 6px rgba(194,65,12,.3)!important}"
 "\n/* b562 */")
rep("/* b562 */", css)
rep("var APPV=562,", "var APPV=563,")
open(P, 'w', encoding='utf8').write(s); print('ok')
