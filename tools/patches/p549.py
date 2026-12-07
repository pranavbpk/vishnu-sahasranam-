# Build 549 (Guru Dev, owner): Today's practice card before practice, in the same Krishna look
# - Start today's practice: calmer button in the style colour with gold text and a gold ▶ circle (was a big yellow bar)
# - Rows: gold ring tick, soft gold borders; Swamy's class row in the style colour with an Om badge (was plain)
# - Look A/B switch smaller
import sys
p='index-dev.html';s=open(p,encoding='utf-8').read()
s=s.replace('var APPV=548','var APPV=549',1)
css="""/* b549 Today's practice card */
html body #app .tcard .btn.hgo{position:relative;min-height:50px!important;border-radius:16px!important;background:linear-gradient(180deg,color-mix(in srgb,var(--as-deep,#0D4747) 88%,#fff),var(--as-deep,#0D4747))!important;color:#f6d77a!important;border:1.5px solid #d9a62e!important;box-shadow:0 4px 12px rgba(0,0,0,.18)!important;font-size:1.05rem!important;font-weight:800!important;padding-left:52px!important;text-shadow:none!important}
html body #app .tcard .btn.hgo::before{content:'▶';position:absolute;left:12px;top:50%;transform:translateY(-50%);width:30px;height:30px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:.85rem;color:var(--as-deep,#0D4747);background:radial-gradient(circle at 35% 30%,#ffe08a,#e0a92a);box-shadow:0 2px 5px rgba(0,0,0,.25)}
html body #app .tcard .tck{border:1.5px solid #ead39a!important;border-radius:16px!important;overflow:hidden;background:#fff!important}
html body #app .tcard .tck-r{border-color:#f1e3bd!important}
html body #app .tcard .tck-k{border-color:#d9a62e!important}
html body #app .tcard .tck-r[data-act=ownp]{position:relative;background:linear-gradient(120deg,var(--as-deep,#0D4747),color-mix(in srgb,var(--as-deep,#0D4747) 78%,#fff))!important;overflow:hidden}
html body #app .tcard .tck-r[data-act=ownp]::after{content:'';position:absolute;right:44px;top:-10px;width:60px;height:74px;background:url(art/sty/sym/fea.webp) center/contain no-repeat;opacity:.28;transform:rotate(20deg);pointer-events:none}
html body #app .tcard .tck-r[data-act=ownp] .tck-t b{color:#fff!important}
html body #app .tcard .tck-r[data-act=ownp] .tck-t small{color:#d9efe9!important}
html body #app .tcard .tck-r[data-act=ownp] .tck-k:not(.ok):not(.pt){background:#fffaf0 url(art/sty/sym/om.webp) center/72% no-repeat!important;border:2px solid #d9a62e!important;color:transparent!important}
html body #app .tcard .tck-r[data-act=ownp] .tck-i{filter:brightness(1.6)}
html body #app .ab-sw{font-size:.78rem;gap:4px;justify-content:flex-end;opacity:.85}
html body #app .ab-sw .chip{min-height:0;padding:3px 9px;font-size:.74rem}
"""
i=s.index('</style>');s=s[:i]+css+s[i:]
open(p,'w',encoding='utf-8').write(s);print('ok')
