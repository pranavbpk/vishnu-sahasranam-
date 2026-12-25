#!/usr/bin/env python3
# Build 642 (25 Dec 2026): link to the six clickable app designs (private page of the owner) at the top of the Test list.
import sys
P=sys.argv[1] if len(sys.argv)>1 else 'index-dev.html'
s=open(P,encoding='utf8').read()
def rep(a,b):
    global s
    if s.count(a)!=1: sys.exit('%d× %s'%(s.count(a),a[:120]))
    s=s.replace(a,b)
rep('var APPV=641,','var APPV=642,');rep("var APPRULESV='Build 641","var APPRULESV='Build 642")
rep("'<p>Go from top to bottom. Tap <b>Try it</b>,","'<a href=\"https://claude.ai/artifact/1uTbRXA9tzzwLZY4QiRNmJ\" target=\"_blank\" rel=\"noopener\" style=\"display:block;margin:4px 0 14px;padding:15px;border-radius:14px;background:#0f6b6b;color:#fff;font-weight:700;text-align:center;text-decoration:none\">Six new app designs: open and try ›</a><p>Go from top to bottom. Tap <b>Try it</b>,")
open(P,'w',encoding='utf8').write(s)
