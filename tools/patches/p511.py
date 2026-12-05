"""Build 511 (Guru Dev): Revise look D is the default; the Old/A/B/C/D switch moves from the bottom of Revise
to You › Language & display › Look & more › "Revise page look" (owner, 5 Dec 2026).
Usage: python3 tools/patches/p511.py index-dev.html"""
import sys, re
f = sys.argv[1]; s = open(f, encoding='utf-8').read()
def rep(a, b, n=1):
    global s
    c = s.count(a)
    if c != n: raise SystemExit('expected %d of %r, found %d' % (n, a[:90], c))
    s = s.replace(a, b)
rep("function rvSw(){if(HT!=='prac')RVM.br=0;return ", "function rvSw(){if(HT!=='prac')RVM.br=0;return '';return ")
rep("var extra=k==='1'?'<h2>Other scripts</h2>",
    "var extra=k==='1'?'<h2>Revise page look</h2><div class=\"chips\">'+[['d','Simple (D)'],['c','C'],['b','B'],['a','A'],['old','Old']].map(function(x){return '<button class=\"chip\" data-act=\"rvsty\" data-v=\"'+x[0]+'\" aria-pressed=\"'+((S.rvsty||'d')===x[0])+'\">'+x[1]+'</button>'}).join('')+'</div><div class=\"mute\" style=\"font-size:.8rem;margin:2px 0 10px\">Simple is the default. The others are kept for trying.</div><h2>Other scripts</h2>")
s = re.sub(r'var APPV=(\d+)', lambda m: 'var APPV=%d' % (int(m.group(1)) + 1), s, count=1)
open(f, 'w', encoding='utf-8').write(s)
print('ok', re.search(r'var APPV=\d+', s).group(0))
