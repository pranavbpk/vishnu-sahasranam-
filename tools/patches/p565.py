#!/usr/bin/env python3
# Build 565 (owner, voice, 8 Dec 2026):
# 1. Words cut off in a new verse (verse 80): timing files widened by tools/fix-margins.py; here the class chanting
#    ("your turn") starts 0.1 s after the guide's start (class voices lag the guide) and the your-turn window now
#    always lasts until the class chanting has finished both times (it was ending ~0.2-1 s early, cutting the last word).
# 2. "Read this aloud" badge: soft gold with deep maroon text and a maroon speaking-person icon (was saffron + blue emoji).
# 3. "Vishnu Sahasranāmam · Verse N of 108" label on the practice / verse screens made bigger.
import sys
P = sys.argv[1] if len(sys.argv) > 1 else 'index-dev.html'
s = open(P, encoding='utf8').read()
def rep(old, new, n=1):
    global s
    c = s.count(old)
    if c != n: sys.exit('expected %d, found %d: %r' % (n, c, old[:80]))
    s = s.replace(old, new)

# 1. class chanting
rep("var n=RP.n,sb=segB(RP.seg),s0=sb[0]||0,e0=sb[1]",
    "var n=RP.n,sb=segB(RP.seg),s0=sb[0]>0?sb[0]+0.1:0,e0=sb[1]")
rep("var q=rpA.play();if(q&&q.catch)q.catch(function(){});var t0=Date.now();\n  clearInterval(RP.cm)",
    "var q=rpA.play();if(q&&q.catch)q.catch(function(){});var t0=Date.now();"
    "/* b565: keep your turn open until the class has finished (was cutting the last word) */"
    "try{var len=(isFinite(e)&&e<1e8?e:(isFinite(rpA.duration)?rpA.duration:12))-s0,need=t0+(len*reps/(rpA.playbackRate||1)+(reps-1)*0.45+0.7)*1000;"
    "if(RP.end&&RP.end<need){RP.dur=(RP.dur||0)+(need-RP.end);RP.end=need}}catch(x){}\n  clearInterval(RP.cm)")

# 2 + 3. styles
ICON = ("url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 16 16'%3E"
        "%3Cg fill='%238a1c26'%3E%3Ccircle cx='5.6' cy='5' r='3.1'/%3E%3Cpath d='M0 15.5c0-3.4 2.5-5.6 5.6-5.6s5.6 2.2 5.6 5.6z'/%3E%3C/g%3E"
        "%3Cg fill='none' stroke='%23c2410c' stroke-width='1.4' stroke-linecap='round'%3E%3Cpath d='M11 3.3c1 .9 1 2.6 0 3.5'/%3E%3Cpath d='M13.1 1.8c1.9 1.7 1.9 4.8 0 6.5'/%3E%3C/g%3E%3C/svg%3E\")")
SEL = ":is(.prb.big2,:is(.sa,.te,.enb)+.prb,.dfirst>.prb)::before"
css = ("/* b565 */ html:not(#z5) body " + SEL + "{content:" + ICON + " \"\\00a0 Read this aloud\"!important;display:table!important;"
       "padding:4px 11px 4px 8px!important;border-radius:10px!important;color:#7a1f2b!important;"
       "background:linear-gradient(180deg,#fff7e0,#f6dea0)!important;border:1.5px solid #d8a64a!important;"
       "box-shadow:0 2px 6px rgba(150,100,20,.18)!important;text-shadow:none!important;font-size:.8rem!important}"
       "html[data-ul=\"te\"]:not(#z5) body " + SEL + "{content:" + ICON + " \"\\00a0 ఇలా పలకండి\"!important}"
       "html[data-ul=\"hi\"]:not(#z5) body " + SEL + "{content:" + ICON + " \"\\00a0 ऐसे बोलें\"!important}"
       "html:not(#z5) body .rpsheet.g3.g3-lotus .rpverse :is(.sa,.te,.enb)+.prb::after{content:\"Read aloud\"!important;color:#7a1f2b!important}"
       "html:not(#z5) body .rpsheet .g7-lbl,html:not(#z5) body .rpsheet .g4-side .g7-lbl{font-size:.95rem!important;padding:7px 18px 7px 15px!important;margin-top:-20px!important;line-height:1.25!important}"
       "html:not(#z5) body .rpsheet .g7-lbl .g7-lo{font-size:1.05rem!important}"
       "html:not(#z5) body .rpsheet .g3-card,html:not(#z5) body .rpsheet:not(.g3) .rpverse{margin-top:30px!important}"
       "\n/* b564 */")
rep("/* b564 */", css)
rep("var APPV=564,", "var APPV=565,")
for f in ('cuts', 'pada', 'segends'):
    k = "audio/%s2.json" % f; c = s.count(k)
    if not c: sys.exit('missing ' + k)
    s = s.replace(k, "audio/%s3.json" % f)
open(P, 'w', encoding='utf8').write(s); print('ok')
