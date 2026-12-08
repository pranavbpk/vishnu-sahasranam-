#!/usr/bin/env python3
# Build 566 (owner said yes, voice, 8 Dec 2026): week strip slim, under the "Today's practice" heading,
# with "N of 7 days this week". Gold dot = practised, light gold = part done, teal ring = today. Was a big bamboo flute at the bottom.
import sys
P = sys.argv[1] if len(sys.argv) > 1 else 'index-dev.html'
s = open(P, encoding='utf8').read()
def rep(old, new, n=1):
    global s
    c = s.count(old)
    if c != n: sys.exit('expected %d, found %d: %r' % (n, c, old[:80]))
    s = s.replace(old, new)
rep("return '<div class=\"wkrs\">'+c+'</div>'}",
    "var nd=0,d2=new Date();d2.setDate(d2.getDate()-wd);for(var j=0;j<7;j++){var k2=dayKind(dstr(d2));if(k2==='f'||k2==='p')nd++;d2.setDate(d2.getDate()+1)}"
    "return '<div class=\"wkrs wk6\"><div class=\"wk6h\">'+nd+' of 7 days this week</div>'+c+'</div>'}")
css = ("/* b566 week strip slim */ #app .tcard>.wkrs.wk6{order:0!important;position:relative;display:flex!important;flex-wrap:wrap;justify-content:space-between;align-items:center;"
       "margin:4px 0 12px!important;padding:6px 10px 8px!important;border-radius:14px!important;background:#fbf3e0!important;border:1px solid #ecd9a8!important;box-shadow:none!important}"
       "#app .tcard.tdone>.wkrs.wk6{order:2!important}"
       "#app .wkrs.wk6::after{display:none!important}"
       "#app .wk6 .wk6h{flex:0 0 100%;font:700 .8rem/1.2 system-ui,sans-serif;color:#7a5a2a;margin:0 0 6px 2px}"
       "#app .wk6 .wkr{flex-direction:column!important;background:none!important;border:0!important;padding:0 2px!important}"
       "#app .wk6 .wkr small{position:static!important;display:block;font-size:.68rem!important;color:#9a7b4a!important;margin:0 0 3px;font-weight:700}"
       "#app .wk6 .wkr .rg{width:22px!important;height:22px!important;background:#fff!important;border:2px solid #e2c98e!important;box-shadow:none!important;border-radius:50%!important}"
       "#app .wk6 .wkr .rg i{display:none!important}"
       "#app .wk6 .wkr .rg.k-f{background:linear-gradient(180deg,#f3c95a,#d9a13a)!important;border-color:#c98f25!important}"
       "#app .wk6 .wkr .rg.k-p{background:#f8e2a8!important;border-color:#d9a13a!important}"
       "#app .wk6 .wkr.td .rg{border:2.5px solid #0f6e66!important}#app .wk6 .wkr.td small{color:#0f6e66!important}"
       "\n/* b565 */")
rep("/* b565 */", css)
rep("var APPV=565,", "var APPV=566,")
open(P, 'w', encoding='utf8').write(s); print('ok')
