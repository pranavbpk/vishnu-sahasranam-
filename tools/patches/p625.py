#!/usr/bin/env python3
# Build 625 (19 Dec 2026): the owner's five corrected Narayana Kavacham pictures (1, 5, 7, 30, 33; new file names so old copies don't stay).
import sys,re
from PIL import Image
P = sys.argv[1] if len(sys.argv) > 1 else 'index-dev.html'
s = open(P, encoding='utf8').read()
if "var APPV=624," not in s: sys.exit('APPV 624 not found')
s = s.replace("var APPV=624,", "var APPV=625,")
m = re.search(r"NKH=\[([\d,]+)\];", s); H = m[1].split(',')
B = [1,5,7,30,33]
for n in B: H[n] = str(Image.open('img/nk/v%db.webp' % n).height)
s = s.replace(m[0], "NKH=[%s],NKB={1:1,5:1,7:1,30:1,33:1};" % ','.join(H))
a = "src=\"img/nk/v'+n+'.webp\""
if s.count(a) != 1: sys.exit('pic not found')
s = s.replace(a, "src=\"img/nk/v'+n+(NKB[n]?'b':'')+'.webp\"")
open(P, 'w', encoding='utf8').write(s)
