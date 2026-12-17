#!/usr/bin/env python3
# Build 611 (17 Dec 2026): small edits inside block b610 + block b611 appended after b610.
import sys
P = sys.argv[1] if len(sys.argv) > 1 else 'index-dev.html'
s = open(P, encoding='utf8').read()
if "var APPV=610," not in s: sys.exit('APPV 610 not found')
s = s.replace("var APPV=610,", "var APPV=611,")
def rep(a, b):
    global s
    if s.count(a) != 1: sys.exit('anchor not unique/found: ' + a[:60])
    s = s.replace(a, b)
# 5 Śrī Lakṣmī Aṣṭottaram: reader file, shelf row, Learn row
rep("nk:{f:'narayana-kavacham'}}", "nk:{f:'narayana-kavacham'},lk:{f:'lakshmi-ashtottaram'}}")
LK = "T('Śrī Lakṣmī Aṣṭottaram','శ్రీ లక్ష్మీ అష్టోత్తరం','श्री लक्ष्मी अष्टोत्तरम्')"
LKS = "T('108 names of Śrī Mahālakṣmī','శ్రీ మహాలక్ష్మి 108 నామాలు','श्री महालक्ष्मी के 108 नाम')"
rep(" +'<div class=\"b10-l\">'+T('Books'",
    " +'<button class=\"b10-big\" data-b10=\"rdo\" data-v=\"lk\"><i>🌸</i><span><b>'+" + LK + "+'</b><small>'+" + LKS + "+'</small></span></button>'\n +'<div class=\"b10-l\">'+T('Books'")
rep("  +row('shelf','','📚'", "  +row('rdo','lk','🌸','lt-maroon'," + LK + "," + LKS + ")\n  +row('shelf','','📚'")
# 6 Copy my look: Home design stays on each phone
rep("lastMv|lway|cab|pty|S|v)$", "lastMv|lway|cab|pty|hds|S|v)$")
e = s.rindex('</script>\n</body>')
s = s[:e] + "/* ===== b611 ===== */\n" + open('tools/patches/p611.js', encoding='utf8').read() + "\n" + s[e:]
open(P, 'w', encoding='utf8').write(s); print('ok')
