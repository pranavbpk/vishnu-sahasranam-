#!/usr/bin/env python3
# Build 590 (owner 14 Dec, late list): portrait screen, verse/read-aloud text size for the whole app, more Telugu/Hindi,
# Swadhyayam card follows the last class played, uvāca ribbon colour, Today's name tab look, day strip without weekday.
import sys,json
P = sys.argv[1] if len(sys.argv) > 1 else 'index-dev.html'
s = open(P, encoding='utf8').read()
def rep(old, new, n=1):
    global s
    c = s.count(old)
    if c != n: sys.exit('expected %d, found %d: %r' % (n, c, old[:90]))
    s = s.replace(old, new)
rep("var APPV=589,", "var APPV=590,")
# Swadhyayam: follow the last class played (Today row, home card, D card)
rep("if(wk)c=LEC.filter(function(y){return y.id==='od_'+wk.id})[0];", "if(wk)c=LEC.filter(function(y){return y.id==='od_'+wk.id})[0];c=b90SwPick(c);", 3)
rep(" swhplay:function(){var wk=S.swwk,c=wk&&LEC.filter(function(y){return y.id==='od_'+wk.id})[0];",
    " swhplay:function(){var wk=S.swwk,c=wk&&LEC.filter(function(y){return y.id==='od_'+wk.id})[0];c=b90SwPick(c,1)||c;")
# More about Him sheet: no "Prayer for today"
n = s.count('🙏 Prayer for today')
if n < 1: sys.exit('prayer label not found')
s = s.replace('🙏 Prayer for today', '🙏 Nāma smaraṇam')
TR = open('tools/patches/p590tr.js', encoding='utf8').read()
JS = open('tools/patches/p590.js', encoding='utf8').read()
CSS = open('tools/patches/p590.css', encoding='utf8').read()
rep("trkInit();\nrender();\n</script>", "/* ===== b590 ===== */\n" + TR + "\n" + JS + "\n(function(){var st=document.createElement('style');st.id='b590';st.textContent=" + json.dumps(CSS) + ";document.head.appendChild(st)})();\ntrkInit();\nrender();\n</script>")
open(P, 'w', encoding='utf8').write(s); print('ok', n)
