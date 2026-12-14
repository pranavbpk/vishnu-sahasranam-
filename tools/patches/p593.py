#!/usr/bin/env python3
# Build 593 (owner 15 Dec, morning): Today's name top tab again; mini player slide/drag fix; Daśāvatāra & devotees page;
# simple Why we chant; Verses for life's needs A/B + my prayer verse; sign in with Microsoft to back up; Today's name reminder.
import sys
P = sys.argv[1] if len(sys.argv) > 1 else 'index-dev.html'
s = open(P, encoding='utf8').read()
def rep(old, new, n=1):
    global s
    c = s.count(old)
    if c != n: sys.exit('expected %d, found %d: %r' % (n, c, old[:90]))
    s = s.replace(old, new)
rep("var APPV=592,", "var APPV=593,")
# coming back from the Microsoft sign-in for backup: ask for the same scopes it was started with
rep("try{msRedirect()}catch(e){}", "try{if(localStorage.getItem('sg_bk'))MSSC='openid profile offline_access User.Read Files.ReadWrite.AppFolder'}catch(e){}try{msRedirect()}catch(e){}")
JS = open('tools/patches/p593.js', encoding='utf8').read()
rep("trkInit();\nrender();\n</script>", "/* ===== b593 ===== */\n" + JS + "\ntrkInit();\nrender();\n</script>")
open(P, 'w', encoding='utf8').write(s); print('ok')
