#!/usr/bin/env python3
# Build 554 (owner, voice 8 Dec 2026): Revise: "1, 3 and 7 days" line as a teal pill, distinct from "Revision done";
# Practise any verse subtitle styled.
import sys
P = sys.argv[1] if len(sys.argv) > 1 else 'index-dev.html'
s = open(P, encoding='utf8').read()
def rep(old, new, n=1):
    global s
    c = s.count(old)
    if c != n: sys.exit('expected %d, found %d: %r' % (n, c, old[:80]))
    s = s.replace(old, new)
css = ("/* b554 */ "
 "html body .rvxn{display:flex!important;width:max-content;max-width:100%;box-sizing:border-box;align-items:center;gap:6px;margin:8px auto 2px!important;padding:4px 10px!important;border-radius:999px;background:linear-gradient(90deg,#e6f4f1,#f1ecfa)!important;border:1px solid #b9d9d2;color:#0f5f56!important;font-size:.72rem!important;font-weight:700!important;font-style:italic;white-space:nowrap}"
 "html body .revn{background:linear-gradient(90deg,#e6f4f1,#f1ecfa);border:1px solid #b9d9d2;border-radius:999px;color:#0f5f56!important;font-style:italic;font-weight:700!important;padding:5px 12px}"
 "html body .rvxs.ok{color:#1f6b3a!important;font-weight:800}"
 "html body .mvsub{display:inline-block;margin-top:4px!important;padding:3px 12px;border-radius:999px;background:linear-gradient(90deg,#eaf0fb,#f5ecfb);border:1px solid #c9d4ee;color:#2f4f86!important;font-size:.8rem!important;font-weight:700;font-style:italic}"
 "@media(max-width:370px){html body .rvxn{white-space:normal;text-align:center}}""\n/* b553 */")
rep("/* b553 */", css)
rep("var APPV=553,", "var APPV=554,")
open(P, 'w', encoding='utf8').write(s); print('ok')
