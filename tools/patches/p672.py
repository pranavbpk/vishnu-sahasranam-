#!/usr/bin/env python3
# Build 672 (29 Dec 2026): run on build 671. Only the number: the picture of Sri Ramanuja (from Pranav) is in img/story/ramanuja.jpg and content/kids.json.
import sys
P=sys.argv[1] if len(sys.argv)>1 else 'index-dev.html';s=open(P,encoding='utf8').read()
for a,b in (('var APPV=671,','var APPV=672,'),("var APPRULESV='Build 671 · 29 Dec 2026'","var APPRULESV='Build 672 · 29 Dec 2026'")):
    assert s.count(a)==1,a;s=s.replace(a,b)
open(P,'w',encoding='utf8').write(s)
