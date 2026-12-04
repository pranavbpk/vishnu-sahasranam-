"""Build 503 (Guru Dev): Phala-shruti (33 verses + 6 response lines) and Ending (3 pieces) audio.
Files: audio/phala/p1-33.m4a, audio/phala/r22,r24,r25,r27,r28,r33.m4a, audio/end/e1-3.m4a.
Whole chant plays audio/full2.m4a + audio/full2.json (full.m4a + these 42 pieces). Live/Test keep full.m4a.
Usage: python3 tools/patches/p503.py index-dev.html"""
import sys, json, re
f = sys.argv[1]; s = open(f, encoding='utf-8').read()
def rep(a, b, n=1):
    global s
    c = s.count(a)
    if c != n: raise SystemExit('expected %d of %r, found %d' % (n, a[:80], c))
    s = s.replace(a, b)
# 1 per-item keys for lines without a number (response lines, Sri Krishnarpanamastu)
rep("function fcPage(){", "(function(){var l=0;FC.forEach(function(x){if(x.n){l=x.n;return}if(x.s==='phala')x.k='r'+l;else if(x.s==='end')x.k=String(l+1)})})();\nfunction fcPage(){")
rep("(x.n||'om')", "(x.k||x.n||'om')", 3)
rep("String(y.n||'om')", "String(y.k||y.n||'om')")
# 2 file names
rep("if(sec==='v108')return 'audio/v'+('00'+n).slice(-3)+'.m4a';return ''}",
    "if(sec==='v108')return 'audio/v'+('00'+n).slice(-3)+'.m4a';if(sec==='phala')return 'audio/phala/'+(n.charAt(0)==='r'?n:'p'+n)+'.m4a';if(sec==='end')return 'audio/end/e'+n+'.m4a';return ''}")
rep('FCSECS={"dhy": 180, "dial": 194, "nyasa": 79, "open": 72}', 'FCSECS={"dhy": 180, "dial": 194, "nyasa": 79, "open": 72, "phala": 447, "end": 24}')
rep("['v108','1000 names']];", "['v108','1000 names'],['phala','Blessings'],['end','Ending']];")
# 3 line pause times for the new pieces
add = json.load(open('/home/claude/aud/tcut_add.json'))
m = re.search(r'TCUT=\{[^}]*\}', s)
old = m.group(0); obj = json.loads(old[5:]); obj.update(add)
s = s.replace(old, 'TCUT=' + json.dumps(obj, ensure_ascii=False), 1)
# 4 whole chant file with phala + ending (Dev only)
rep("fetch('audio/full.json')", "fetch('audio/full2.json')")
s = s.replace("'audio/full.m4a", "'audio/full2.m4a")
if "audio/full.m4a'" in s or "'audio/full.m4a" in s: raise SystemExit('full.m4a left')
# 5 'finished' check uses the last piece in the file, not verse 108
rep("var LZ=FULL&&FULL['v108:108'],okT", "var LZ=FULL&&(FULL['end:3']||FULL['v108:108']),okT")
# 6 words
rep("'Opening → end · 33 min'", "'Opening → end · 41 min'")
rep("'Opening prayers → 108 verses · 33 min'", "'Opening prayers → ending · 41 min'")
rep('<div class="fnd-skd" style="margin-top:6px">Phala-śruti and the ending prayers are still to be recorded; until then, chant Kāyena vācā on your own.</div>', '')
rep('"Coming later"', '"In the app: blessings and ending"')
rep('"తర్వాత వస్తుంది"', '"యాప్‌లో: ఫలశ్రుతి, ముగింపు"')
rep('"बाद में आएगा"', '"ऐप में: फलश्रुति और समापन"')
s = re.sub(r'var APPV=(\d+)', lambda m: 'var APPV=%d' % (int(m.group(1)) + 1), s, 1)
open(f, 'w', encoding='utf-8').write(s)
print('ok', re.search(r'var APPV=\d+', s).group(0))
