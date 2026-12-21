#!/usr/bin/env python3
# Build 630 (21 Dec 2026): see p630.js. Reader One screen layout, old Learn page back, offline texts for Guru Dev.
import sys, glob, json
P = sys.argv[1] if len(sys.argv) > 1 else 'index-dev.html'
s = open(P, encoding='utf8').read()
if "var APPV=629," not in s: sys.exit('APPV 629 not found')
def rep(a, b, n=1):
    global s
    c = s.count(a)
    if c != n: sys.exit('%d× (wanted %d): %s' % (c, n, a[:110]))
    s = s.replace(a, b)
rep("var APPV=629,", "var APPV=630,")
rep("if(W.lay28)return", "if(W.lay28&&S.ly28!=='old')return")
# Learn: tiles off, old lists shown again (code stays; S.lg28on would bring them back)
rep("function lg28(){var old=document.querySelectorAll('#app .lg28');for(var i=0;i<old.length;i++)old[i].remove();",
    "function lg28(){var old=document.querySelectorAll('#app .lg28');for(var i=0;i<old.length;i++)old[i].remove();if(!S.lg28on)return;")
a = s.index("css('.hid28{display:none!important}#app .hh:has(")
b = s.index("{display:none!important}'", a + 40) + len("{display:none!important}'")
s = s[:a] + "css('.hid28{display:none!important}'" + s[b:]
pre = sorted(glob.glob('content/*.json') + glob.glob('content/stotras/*.json'))
i = s.rindex('</script>')
s = s[:i] + 'window.PRE30=' + json.dumps(pre) + ';\n' + open('tools/patches/p630.js', encoding='utf8').read().lstrip('\n') + s[i:]
open(P, 'w', encoding='utf8').write(s)
print('ok', len(pre), 'text files for offline')
