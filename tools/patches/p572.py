#!/usr/bin/env python3
# Build 572 (owner, 10 Dec 2026): Guru Dev uses the owner's new recordings of verses 1-107 (audio/v2/),
# their class chanting (audio/v2/cls/), new cut points (cuts4/pada4/segends4/trim2), new Chant all 108
# (audio/v2/all108.*), new whole chant (audio/full3.*) and new phala 1, 6, 12, 15 (audio/v2/phala/).
# Verse 108 keeps the old take until the owner confirms the extra phrase at its start. Level chip removed
# from the practice header (done separately in the same build). Live and Guru Test untouched.
import sys
P = sys.argv[1] if len(sys.argv) > 1 else 'index-dev.html'
s = open(P, encoding='utf8').read()
def rep(old, new, n=1):
    global s
    c = s.count(old)
    if c != n: sys.exit('expected %d, found %d: %r' % (n, c, old[:90]))
    s = s.replace(old, new)
V = "(+n<108?'audio/v2/v':'audio/v')+('00'+n).slice(-3)"
rep("function gSrc(n){return 'audio/v'+('00'+n).slice(-3)}", "function gSrc(n){return " + V + "}")
rep("if(sec==='v108')return 'audio/v'+('00'+n).slice(-3)+'.m4a';", "if(sec==='v108')return " + V + "+'.m4a';")
rep("return 'audio/v'+('00'+n).slice(-3)+ext}", "return " + V + "+ext}")
rep("url='audio/cls/v'+('00'+n).slice(-3)+'.m4a'", "url=(+n<108?'audio/v2/cls/v':'audio/cls/v')+('00'+n).slice(-3)+'.m4a'")
rep("if(sec==='phala')return 'audio/phala/'+(n.charAt(0)==='r'?n:'p'+n)+'.m4a';",
    "if(sec==='phala')return (/^(1|6|12|15)$/.test(n)?'audio/v2/phala/':'audio/phala/')+(n.charAt(0)==='r'?n:'p'+n)+'.m4a';")
rep("fetch('audio/trim.json')", "fetch('audio/trim2.json')")
rep("fetch('audio/cuts3.json')", "fetch('audio/cuts4.json')", 2)
rep("fetch('audio/segends3.json')", "fetch('audio/segends4.json')")
rep("fetch('audio/pada3.json')", "fetch('audio/pada4.json')")
rep("fetch('audio/all108.json')", "fetch('audio/v2/all108.json')")
rep("plA.src='audio/all108.m4a'", "plA.src='audio/v2/all108.m4a'")
rep('<a href="audio/all108.m4a"', '<a href="audio/v2/all108.m4a"', 2)
rep("fetch('audio/full2.json')", "fetch('audio/full3.json')")
rep("fcEl.src='audio/full2.m4a#t='", "fcEl.src='audio/full3.m4a#t='")
open(P, 'w', encoding='utf8').write(s); print('ok')
