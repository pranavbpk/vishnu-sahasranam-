#!/usr/bin/env python3
# Build 556 (owner, voice 8 Dec 2026): Krishna look on Satsang, Learn, Revise and You.
# html[data-kt]=tab on those four main pages. Faint feather + flute behind the page, deep-colour titles with a feather,
# gold-diamond section heads with a gold line, ivory cards with soft gold borders, Krishna touches on the Satsang cards.
import sys
P = sys.argv[1] if len(sys.argv) > 1 else 'index-dev.html'
s = open(P, encoding='utf8').read()
def rep(old, new, n=1):
    global s
    c = s.count(old)
    if c != n: sys.exit('expected %d, found %d: %r' % (n, c, old[:80]))
    s = s.replace(old, new)
rep("document.documentElement.dataset.ht=(view==='home'&&HT==='me'&&!OWNP)?'me':'';",
    "document.documentElement.dataset.ht=(view==='home'&&HT==='me'&&!OWNP)?'me':'';document.documentElement.dataset.kt=(view==='home'&&!OWNP&&!HMS&&!(typeof LP!=='undefined'&&LP)&&!(typeof PL!=='undefined'&&PL.on)&&!(typeof RP!=='undefined'&&RP&&RP.on)&&!END&&['sat','lib','prac','me'].indexOf(HT)>=0)?HT:'';")
K = "html[data-kt]:not([data-kt=''])"
A = K + " #app"
css = ("/* b556 Krishna look */ "
 + K + "{--kd:var(--as-deep,var(--acc,#0D4747));--kg:#d9a62e}"
 + A + "{position:relative;z-index:0}"
 + A + "::before{content:'';position:fixed;inset:0;z-index:-1;pointer-events:none;opacity:.13;background:url(art/sty/sym/fea.webp) right -38px top 64px/150px auto no-repeat,url(art/sty/sym/flu.webp) left -46px bottom 96px/240px auto no-repeat}"
 + A + "::after{content:'';position:fixed;left:0;right:0;top:0;height:260px;z-index:-2;pointer-events:none;background:radial-gradient(ellipse at 50% 0,color-mix(in srgb,var(--kd) 12%,transparent),transparent 70%)}"
 # page title
 + A + ">.fth{background:linear-gradient(180deg,var(--bg) 70%,color-mix(in srgb,var(--bg) 85%,transparent))!important;border-bottom:0!important;box-shadow:0 2px 0 -1px rgba(217,166,46,.0)}"
 + A + ">.fth::after{content:'';position:absolute;left:0;right:0;bottom:0;height:2px;background:linear-gradient(90deg,transparent,var(--kg) 20%,var(--kg) 80%,transparent)}"
 + A + ">.fth>b:first-child{color:var(--kd)!important;font-size:1.28rem!important;font-weight:900!important;display:inline-flex;align-items:center;gap:4px}"
 + A + ">.fth>b:first-child::after{content:'';width:22px;height:26px;background:url(art/sty/sym/fea.webp) center/contain no-repeat;margin-left:4px;transform:rotate(18deg)}"
 # section heads
 + A + " .hh," + A + " .sc-hh," + A + " .swst-gh{display:flex!important;align-items:center;gap:8px;color:color-mix(in srgb,var(--kd) 88%,#000)!important;font-size:.84rem!important;font-weight:900!important;letter-spacing:.07em!important;margin-top:18px!important;margin-bottom:2px!important;justify-content:flex-start!important}html[data-kt]:not([data-kt='']) #app .swst-gh>*{margin-left:auto}"
 + A + " .hh::before," + A + " .sc-hh::before," + A + " .swst-gh::before{content:'❖';color:var(--kg);font-size:.95rem;letter-spacing:0}"
 + A + " .hh::after," + A + " .sc-hh::after{content:'';flex:1;height:1.5px;background:linear-gradient(90deg,var(--kg),transparent);opacity:.8}"
 # cards
 + A + " .card:not(.sc-hero):not(.psh)," + A + " .rlist," + A + " .swst-g," + A + " .libq," + A + " .ltoday{border:1.5px solid #e6c875!important;border-radius:18px!important;background:linear-gradient(180deg,#fffdf8,#fff7e8)!important;box-shadow:0 5px 16px rgba(120,80,0,.09)!important}"
 + A + " .rli{background:transparent!important}"
 + A + " .rli+.rli{border-top:1px solid #f1e2bd!important}"
 # Satsang
 + "html[data-kt=sat] #app .sc-hero{border:2.5px solid var(--kg)!important;box-shadow:0 8px 22px rgba(0,0,0,.22)}"
 + "html[data-kt=sat] #app .sc-hero::after{content:'';position:absolute;right:-18px;bottom:-26px;width:120px;height:150px;background:url(art/sty/sym/fea.webp) center/contain no-repeat;opacity:.28;transform:rotate(-24deg);pointer-events:none}"
 + "html[data-kt=sat] #app .sc-hh+.card{position:relative;overflow:hidden;border-left:5px solid var(--kg)!important}"
 + "html[data-kt=sat] #app .sc-hh+.card::after{content:'';position:absolute;right:-30px;bottom:-6px;width:170px;height:60px;background:url(art/sty/sym/flu.webp) center/contain no-repeat;opacity:.2;pointer-events:none}"
 + "html[data-kt=sat] #app .sc-seg{border:1.5px solid #e6c875;border-radius:16px;background:#fffaf0}"
 # Revise
 + "html[data-kt=prac] #app .rvx1{position:relative}html[data-kt=prac] #app .revtab>div{position:relative;overflow:hidden}"
 + "html[data-kt=prac] #app .rvx1::after{content:'';position:absolute;right:-10px;top:-14px;width:70px;height:86px;background:url(art/sty/sym/fea.webp) center/contain no-repeat;opacity:.14;transform:rotate(22deg);pointer-events:none}"
 # You
 + "html[data-kt=me] #app .mesum{position:relative;overflow:hidden;border:1.5px solid #e6c875!important}"
 + "html[data-kt=me] #app .mesum::after{content:'';position:absolute;right:-14px;bottom:-18px;width:90px;height:110px;background:url(art/sty/sym/fea.webp) center/contain no-repeat;opacity:.14;transform:rotate(-20deg);pointer-events:none}"
 + "\n/* b555 */")
rep("/* b555 */", css)
rep("var APPV=555,", "var APPV=556,")
open(P, 'w', encoding='utf8').write(s); print('ok')
