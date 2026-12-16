#!/usr/bin/env python3
# Build 609 (17 Dec 2026): light colours on every phone (head script), block b609 appended after b608.
import sys
P = sys.argv[1] if len(sys.argv) > 1 else 'index-dev.html'
s = open(P, encoding='utf8').read()
if "var APPV=608," not in s: sys.exit('APPV 608 not found')
s = s.replace("var APPV=608,", "var APPV=609,")
HEAD = ('<meta name="color-scheme" content="light">\n<script>/* b609: keep the app light on phones in dark mode unless the user chose "Follow my phone" */'
 "(function(){try{if(localStorage.getItem('sg_dark')==='1')return;document.documentElement.setAttribute('data-theme','light');"
 "var mm=window.matchMedia;window.matchMedia=function(q){if(/prefers-color-scheme\\s*:\\s*dark/.test(String(q)))return mm.call(window,'(max-width:0px)');return mm.call(window,q)}}catch(e){}})();</script>\n")
if 'b609: keep the app light' not in s:
    i = s.index('<meta charset="utf-8">') + len('<meta charset="utf-8">\n')
    s = s[:i] + HEAD + s[i:]
e = s.rindex('</script>\n</body>')
s = s[:e] + "/* ===== b609 ===== */\n" + open('tools/patches/p609.js', encoding='utf8').read() + "\n" + s[e:]
open(P, 'w', encoding='utf8').write(s); print('ok')
