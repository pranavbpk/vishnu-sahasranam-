"""Build 537 (Guru Dev): Today screen easier for kids and elders (owner: yes to 1, 3, 4, 5; keep the Look switches).
1. The 4 round icons at the top of Today get a word under them: Read · Settings · Full · Messages.
3. Small grey writing: second lines in cards and lists at least 13.5 px and darker (was ~11.5 px, light grey).
4. Less scrolling on Today: "Start today's practice" moves up, right under the Today's practice heading
   (it used to sit under the list, behind the tab bar on a 6.1" phone); Vishnu circle a little smaller.
5. With a Parayanam finish on: Listen · Chant · Know the meaning pills, the Change pill and the round play
   button take the style (white + gold border + style colour / gold play) instead of fixed teal.
Usage: python3 tools/patches/p537.py index-dev.html"""
import sys
f = sys.argv[1]; s = open(f, encoding='utf-8').read()
def rep(a, b, n=1):
    global s
    c = s.count(a)
    if c != n: raise SystemExit('expected %d of %r, found %d' % (n, a[:90], c))
    s = s.replace(a, b)
A = 'html[data-ast]:not([data-ast=""]) '
CSS = r"""
/* b537-1: words under the round icons on Today */
#app .dh-top{padding-bottom:14px}
#app .dh-tr{gap:8px}
#app .dh-ic{overflow:visible}
#app .dh-ic::after{position:absolute;top:calc(100% + 2px);left:50%;transform:translateX(-50%);font-size:10.5px;font-weight:700;line-height:1;color:#5a4a30;white-space:nowrap;pointer-events:none;text-shadow:0 0 4px #fff,0 0 4px #fff}
#app .dh-ic[data-act=rdopen]::after{content:"Read"}
#app .dh-ic[data-act=meopen]::after{content:"Settings"}
#app .dh-ic[data-act=fsgo]::after{content:"Full"}
#app .dh-ic[data-act=msopen]::after{content:"Messages"}
html[data-ul=te] #app .dh-ic[data-act=rdopen]::after{content:"చదవండి"}html[data-ul=te] #app .dh-ic[data-act=meopen]::after{content:"సెట్టింగ్స్"}html[data-ul=te] #app .dh-ic[data-act=fsgo]::after{content:"పెద్దది"}html[data-ul=te] #app .dh-ic[data-act=msopen]::after{content:"సందేశాలు"}
html[data-ul=hi] #app .dh-ic[data-act=rdopen]::after{content:"पढ़ें"}html[data-ul=hi] #app .dh-ic[data-act=meopen]::after{content:"सेटिंग्स"}html[data-ul=hi] #app .dh-ic[data-act=fsgo]::after{content:"बड़ा"}html[data-ul=hi] #app .dh-ic[data-act=msopen]::after{content:"संदेश"}
/* b537-3: second lines bigger and darker */
#app .tck-t small,#app .rlt small,#app .rli small,#app .slk3-t em,#app .card small,#app .tcard small,#app .ltoday small,#app .lpar-s,#app .pth-row small,#app .hv1t small,#app .scb small{font-size:max(13.5px,.84rem)!important;color:#4a4236!important;opacity:1!important}
#app .mute,#app .plain{color:#4a4236}
/* b537-4: Start button right under the heading, smaller circle */
#app .tcard{display:flex;flex-direction:column}
#app .tcard>.thead{order:0}#app .tcard>.btn.hgo{order:1;margin:6px 0 10px}#app .tcard>.tck{order:2}#app .tcard>.ab-sw{order:3}#app .tcard>.wkrs{order:4}#app .tcard>*{order:5}
#app .tcard>.thead{order:0}#app .tcard>.btn.hgo{order:1}#app .tcard>.tck{order:2}#app .tcard>.ab-sw{order:3}#app .tcard>.wkrs{order:4}
#app .dh .dh-c{width:136px;height:136px}
/* b537-5: Today pills + play follow the finish */
"""+A+"""#app .dh-ess span{background:#fff!important;border:1.5px solid #DDB75E!important;color:var(--as-deep)!important;font-size:.84rem;padding:6px 12px}
"""+A+"""#app .slk3-c{background:var(--as-deep)!important;color:#fff!important}
"""+A+"""#app .tck-pl{background:var(--as-gold)!important;color:var(--as-goldfg)!important}
</style>"""
i = s.find('</style>'); s = s[:i] + CSS + s[i + len('</style>'):]
rep("var APPV=536", "var APPV=537")
open(f, 'w', encoding='utf-8').write(s); print('ok')
