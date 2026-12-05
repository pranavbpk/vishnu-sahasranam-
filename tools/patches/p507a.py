"""Guru Test: only the audio cut-point part of build 507 (owner, 5 Dec 2026): reads audio/cuts2.json, pada2.json,
segends2.json; segB accepts a stop before the next start; listen stop timed exactly. No APPV bump (run after p506).
Usage: python3 tools/patches/p507a.py index-proto.html"""
import sys, re
f = sys.argv[1]; s = open(f, encoding='utf-8').read()
def rep(a, b, n=1):
    global s
    c = s.count(a)
    if c != n: raise SystemExit('expected %d of %r, found %d' % (n, a[:90], c))
    s = s.replace(a, b)
# ---- 1 audio cut points
rep("fetch('audio/cuts.json')", "fetch('audio/cuts2.json')", 2)
rep("fetch('audio/pada.json')", "fetch('audio/pada2.json')")
rep("fetch('audio/segends.json')", "fetch('audio/segends2.json')")
rep("ce=c>0&&e&&e.c>=c&&e.c<c+0.5?e.c:c,pe=function(k){var x=p.t[k],y=e&&e.p&&e.p[k];return y&&y>=x&&y<x+0.5?y:x};",
    "ce=c>0&&e&&e.c>=c-1&&e.c<c+0.5?e.c:c,pe=function(k){var x=p.t[k],y=e&&e.p&&e.p[k];return y&&y>=x-1&&y<x+0.5?y:x};")
rep("if(sEnd!==null&&ct>=sEnd){clearInterval(smi);rpA.pause();rpTurn()}},40)}};",
    "if(sEnd!==null&&ct>=sEnd){clearInterval(smi);rpA.pause();rpTurn();return}"
    "if(sEnd!==null&&!rpA.paused&&!R0.arm){var rm=(sEnd-ct)/(rpA.playbackRate||1);if(rm<0.25){R0.arm=1;var rd1=rd0;setTimeout(function(){R0.arm=0;if(RP===R0&&RP.on&&RP.phase==='listen'&&RP.round===rd1&&RP.seg===sg&&!RP.paused){clearInterval(smi);rpA.pause();rpTurn()}},Math.max(0,rm*1000-20))}}},40)}};")

open(f, 'w', encoding='utf-8').write(s)
print('ok')
