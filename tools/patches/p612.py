#!/usr/bin/env python3
# Build 612 (17 Dec 2026, afternoon): undo parts of b609/b610/b611 + block b612 appended after b611.
import sys
P = sys.argv[1] if len(sys.argv) > 1 else 'index-dev.html'
s = open(P, encoding='utf8').read()
if "var APPV=611," not in s: sys.exit('APPV 611 not found')
s = s.replace("var APPV=611,", "var APPV=612,")
def rep(a, b, n=1):
    global s
    c = s.count(a)
    if c != n: sys.exit('anchor count %d (want %d): %s' % (c, n, a[:80]))
    s = s.replace(a, b)

# ---- 1 Home top back to this morning (b608) for the Gemini designs ----
rep("function icClear(){var v=de.getAttribute('data-gx')", "function icClear(){return;var v=de.getAttribute('data-gx')")
for r in ["'html[data-gn][data-gx=\"D\"] body #app .dh .dh-c,html[data-gn][data-gx=\"E\"] body #app .dh .dh-c{width:min(32vw,124px)!important;margin:6px auto 0!important}'+",
          "'html[data-gn][data-gx=\"F\"] body #app .dh .dh-c{width:76%!important;margin:2px auto 0!important}'+",
          "'html[data-gn][data-gx=\"G\"] body #app .dh.dh-circ{background-position:center 34px,0 0!important}'+",
          "'html[data-gn][data-gx=\"G\"] body #app .dh .dh-c{aspect-ratio:684/250!important}'+"]:
    rep(r, "")
# b610 card nudge only for the other designs' Neat look, not the Gemini designs
rep("'html[data-gn][data-tn8=c] body #app>.tdnT.tdnG{margin-top:-14px!important}", "'html[data-h9][data-tn8=c] body #app>.tdnT.tdnG{margin-top:-14px!important}")
# other picture designs: morning look is the default, Neat is a choice
rep("S.h9!=='o'}\nfunction paceTx", "S.h9==='n'}\nfunction paceTx")
rep("chip('h9','',S.h9!=='o','Neat, like the 16 Dec designs ★')+chip('h9','o',S.h9==='o','As before')",
    "chip('h9','',S.h9!=='n','As this morning ★')+chip('h9','n',S.h9==='n','Neat, like the 16 Dec designs')")
# b611's G mirror strip removed
i = s.index("'html[data-gn][data-gx=\"G\"] body #app .dh.dh-circ{isolation:isolate}'+")
j = s.index("/* 2 Today's name: a little less bold */")
s = s[:i] + s[j:]

# ---- 4 Mārgaḻi: strip opens the sheet again (b611 direct open removed); sheet button after the explanation ----
rep("e.target.closest('#b89st,[data-b11=\"tp\"]')", "e.target.closest('[data-b11=\"tp\"]')")
rep("h=h.replace('<div class=\"b85dk\">','<button class=\"b11-tp\" data-b11=\"tp\">📖 '+T('Read today’s pāśuram '+n+' ›','ఈరోజు పాశురము '+n+' చదవండి ›','आज का पाशुरम '+n+' पढ़ें ›')+'</button><div class=\"b85dk\">')",
    "h=h.replace('<div class=\"b85pr\">','<button class=\"b11-tp\" data-b11=\"tp\">📖 '+T('Read today’s pāśuram '+n+' ›','ఈరోజు పాశురము '+n+' చదవండి ›','आज का पाशुरम '+n+' पढ़ें ›')+'</button><div class=\"b85pr\">')")

# ---- 7 Learn: b611 merge undone (rows back, links back), Revise sheet option back ----
rep("var _r=render;render=function(){var r=_r.apply(this,arguments);try{learn611()}catch(e){console.log(e)}return r};\ntry{learn611()}catch(e){}\n", "")
rep("'#b10ch [data-b10=\"cab\"]{display:none!important}'+", "")

# ---- 5/6 reader: pictures, numbers and dandas ----
rep("<div class=\"b10-pl\">'+esc(S.lang==='te'?p.te:p.lb)+'</div><div class=\"b10-tx\">'",
    "<div class=\"b10-pl\">'+esc(S.lang==='te'?p.te:p.lb)+'</div>'+(window.b12Pic?b12Pic(d.id,id,i):'')+'<div class=\"b10-tx\">'")
rep("return '<div class=\"b10-ln\">'+esc(scr(l))+'</div>'",
    "return '<div class=\"b10-ln\">'+(window.b12Ln?b12Ln(esc(scr(l))):esc(scr(l)))+'</div>'")

e = s.rindex('</script>\n</body>')
s = s[:e] + "/* ===== b612 ===== */\n" + open('tools/patches/p612.js', encoding='utf8').read() + "\n" + s[e:]
open(P, 'w', encoding='utf8').write(s); print('ok')
