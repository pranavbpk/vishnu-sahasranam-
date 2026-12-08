#!/usr/bin/env python3
# Build 553 (owner, voice 8 Dec 2026): Today's Swadhyayam card (label bigger, class name smaller, play button clear of the feather);
# Revise: smaller Revise today / Coming back / Kanthastham boxes, "by heart" under Kanthastham (English only), darker 1-3-7 line.
import sys
P = sys.argv[1] if len(sys.argv) > 1 else 'index-dev.html'
s = open(P, encoding='utf8').read()
def rep(old, new, n=1):
    global s
    c = s.count(old)
    if c != n: sys.exit('expected %d, found %d: %r' % (n, c, old[:80]))
    s = s.replace(old, new)
rep("['ok','🌿','Kaṇṭhastham',nO]].map(function(x){var on=",
    "['ok','🌿','Kaṇṭhastham<i class=\"kby\">by heart</i>',nO]].map(function(x){var on=")
css = ("/* b553 */ "
 # Swadhyayam card on Today
 "#app .dt-sw small{font-size:.88rem!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#f6d77e!important;font-weight:900!important;letter-spacing:.02em;display:block}"
 "#app .dt-sw b{font-size:.92rem!important;font-weight:700!important;line-height:1.25!important;display:-webkit-box!important;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;margin-top:2px}"
 "#app .dt-sw em{font-size:.74rem!important}"
 "#app .dt-sw::before{right:auto!important;left:44px!important;top:auto!important;bottom:-22px!important;width:64px!important;height:80px!important;opacity:.22!important;transform:rotate(-24deg)!important}"
 "#app .dt-sw .dt-plr{position:relative;z-index:2;width:46px;height:46px;font-size:1.05rem;box-shadow:0 0 0 3px #f6d77e,0 4px 10px rgba(0,0,0,.35)!important}"
 # Revise boxes
 ".rvn .vstop button{padding:4px 4px!important;border-radius:12px}.rvn .vstop b{font-size:.92rem!important}.rvn .vstop small{font-size:.68rem!important;line-height:1.15}"
 ".rvn .vstop .vsar{font-size:.55rem!important;line-height:1}"
 ".rvn .vstop button[aria-expanded=true]{padding-bottom:10px!important}"
 ".kby{display:block;font-style:normal;font-size:.6rem;font-weight:600;opacity:.85}html[data-ul=te] .kby,html[data-ul=hi] .kby{display:none}"
 # 1-3-7 line
 ".rvxn{color:#2e2220!important;font-size:.8rem!important;font-weight:600}.revn{color:#2e2220!important;font-weight:600}\n/* b552 */")
rep("/* b552 */", css)
rep("var APPV=552,", "var APPV=553,")
open(P, 'w', encoding='utf8').write(s); print('ok')
