#!/usr/bin/env python3
# Build 615 (18 Dec 2026, afternoon): owner's Gemini pictures (G, F sharper; P-V new home designs) and the Learn ways regrouped.
import sys
P = sys.argv[1] if len(sys.argv) > 1 else 'index-dev.html'
s = open(P, encoding='utf8').read()
if "var APPV=614," not in s: sys.exit('APPV 614 not found')
def rep(a, b, n=1):
    global s
    c = s.count(a)
    if c != n: sys.exit('%d× (wanted %d): %s' % (c, n, a[:90]))
    s = s.replace(a, b)
rep("var APPV=614,", "var APPV=615,")
rep("/^gx[D-O]$/", "/^gx[D-V]$/", 2)
# scene table: bt = where Gemini's own bar starts (our strip sits exactly on it); l = words from the left; m = Gemini's lotus and arrow stay
rep("O:{f:'o14',w:588,h:608,c:[140,27,450,132],row:171,p:'amber'}};", """O:{f:'o14',w:588,h:608,c:[140,27,450,132],row:171,p:'amber'},
 F:{f:'f15',w:615,h:529,bt:456,c:[47,12,567,90],row:122,p:'cream',l:1},G:{f:'g15',w:1198,h:1076,bt:933,c:[175,52,1025,200],row:265,p:'ruby',l:1},
 P:{f:'p15',w:592,h:656,bt:585,c:[35,32,557,152],row:201,p:'cream'},Q:{f:'q15',w:592,h:656,bt:585,c:[51,32,541,152],row:201,p:'cream'},
 R:{f:'r15',w:715,h:593,bt:508,c:[87,14,629,96],row:128,p:'teal',l:1},S:{f:'s15',w:620,h:496,bt:436,c:[185,16,443,94],row:138,p:'teal',m:1},
 T:{f:'t15',w:620,h:496,bt:434,c:[184,16,442,94],row:138,p:'cream',m:1},U:{f:'u15',w:620,h:508,bt:447,c:[183,28,441,106],row:150,p:'teal',m:1},
 V:{f:'v15',w:1198,h:1087,bt:944,c:[150,50,1050,200],row:267,p:'cream',l:1}};""")
rep("W=fw<ar.width||innerHeight<900?fw*.925:fw,k=W/s.w,off=(ar.width-W)/2,hp=s.h*k,UP=s.f==='k14'?0:8,",
    "W=s.bt?fw*Math.min(1,(innerHeight<900?328:400)/(s.bt*fw/s.w)):fw<ar.width||innerHeight<900?fw*.925:fw,k=W/s.w,off=(ar.width-W)/2,hp=s.bt?s.bt*k+34:s.h*k,UP=s.bt||s.f==='k14'?0:8,")
rep("""'<span class="n14"><img""", """'<span class="n14'+(s.l?' l':'')+(s.m?' m':'')+'"><img""")
rep("var g=0,f=parseFloat(getComputedStyle(b).fontSize);while(t.scrollHeight", "if(e){e.style.display='';if(t.scrollHeight>n.clientHeight+1)e.style.display='none'}var g=0,f=parseFloat(getComputedStyle(b).fontSize);while(t.scrollHeight")
e = s.rindex('</script>\n</body>')
s = s[:e] + "/* ===== b615 ===== */\n" + open('tools/patches/p615.js', encoding='utf8').read() + "\n" + s[e:]
open(P, 'w', encoding='utf8').write(s); print('ok')
