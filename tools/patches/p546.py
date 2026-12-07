# Build 546 (Guru Dev, owner): Saṅkalpa screen tidy — clear ✕ / ⚙ corner buttons, readable
# "Parayanams completed", even "I chant for" boxes with a small ✓ badge on the chosen one.
import sys
p='index-dev.html';s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a)
    if c!=n: sys.exit('count %d for %r'%(c,a[:70]))
    s=s.replace(a,b)
rep('var APPV=545','var APPV=546')
rep("+'</i>'+p[2]+(cur===p[0]?' ✓':'')+'</button>'","+'</i>'+p[2]+'</button>'")
css="""/* b546 Saṅkalpa */
html body .fnd-sk .fnd-ib{width:44px;height:44px;background:rgba(8,18,52,.72)!important;border:1.5px solid #E8B84A!important;color:#fff!important;box-shadow:0 2px 10px rgba(0,0,0,.35)!important;opacity:1!important;font-size:1.1rem}
html body .fnd-sk .fnd-ib svg{stroke:#fff;color:#fff}
html body .fnd-sk .fnd-skc{display:inline-block;margin:14px auto 0;padding:7px 16px;border-radius:999px;background:rgba(255,250,240,.92)!important;border:1.5px solid #DDB75E;color:#5a3d12!important;font-weight:700;opacity:1!important;text-shadow:none!important}
html body .fnd-sk .fnd-skc b{color:#b3261e!important}
html body .fnd-sk .fnd-skb{text-align:center}
html body .fnd-sk .ska-card{padding:14px!important;border-radius:22px!important;background:rgba(255,250,240,.96)!important;border:2px solid #E8B84A!important;box-shadow:0 8px 26px rgba(0,0,0,.25)!important}
html body .fnd-sk .ska-g{display:grid!important;grid-template-columns:1fr 1fr!important;gap:8px!important}
html body .fnd-sk .ska-g button{position:relative;min-height:52px;margin:0!important;border-radius:14px!important;border:1.5px solid #e6cf94!important;background:#fff!important;color:#3a2206!important;box-shadow:none!important;font-weight:600;display:flex!important;flex-direction:row;flex-wrap:wrap;align-items:center;justify-content:center;gap:2px 6px;padding:8px 8px!important;line-height:1.25}
html body .fnd-sk .ska-g button.ska-w{grid-column:span 2;min-height:60px}
html body .fnd-sk .ska-g button.ska-w small{flex-basis:100%;text-align:center;font-weight:500;font-size:.8rem;opacity:.8;display:block}
html body .fnd-sk .ska-g button.ska-w[aria-pressed=true]{background:linear-gradient(#fff6d6,#ffe9a8)!important;background-image:linear-gradient(#fff6d6,#ffe9a8)!important}
html body .fnd-sk .ska-g button i{font-style:normal}
html body .fnd-sk .ska-g button[aria-pressed=true]{background:linear-gradient(#fff6d6,#ffe9a8)!important;border:2.5px solid #d9a21e!important;font-weight:800}
html body .fnd-sk .ska-g button[aria-pressed=true]::after{content:'✓';position:absolute;top:-8px;right:-6px;width:24px;height:24px;border-radius:50%;background:#1f7a3a;color:#fff;font-size:.8rem;font-weight:900;display:flex;align-items:center;justify-content:center;border:2px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,.25)}
html body .fnd-sk .ska-in{margin-top:8px!important;border-radius:14px!important;border:1.5px solid #e6cf94!important;background:#fffdf7!important;padding:12px 14px!important;width:100%;box-sizing:border-box}
html body .fnd-sk .ska-row button{border-radius:14px!important}
"""
i=s.index('</style>');s=s[:i]+css+s[i:]
open(p,'w',encoding='utf-8').write(s);print('ok')
