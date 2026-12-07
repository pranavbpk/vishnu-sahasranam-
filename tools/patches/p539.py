"""Build 539 (Guru Dev): owner 7 Dec (voice) — Today done card tidy; Satsang details sheet tidy; Chant along gold.
1. Practice done card: done line first (one line, time on the right), Learned/Revised, then the week, then tomorrow's verses.
   (The week used to jump above, with a stray dashed line on top.) Normal chip sits under the heading line.
2. Satsang details sheet: sticky top bar with the kind + "✕ Close" (bottom Close removed); no repeated title block;
   title and small lines light on the dark card (were maroon / red on teal); Online green pill; "What happens" tighter.
3. Learn › Parayanam › Chant along: same gold as Start today's practice in every style.
Usage: python3 tools/patches/p539.py index-dev.html"""
import sys, re
f = sys.argv[1]; s = open(f, encoding='utf-8').read()
def rep(a, b, n=1):
    global s
    c = s.count(a)
    if c != n: raise SystemExit('expected %d of %r, found %d' % (n, a[:90], c))
    s = s.replace(a, b)
# 1 done card header: title + time on line 1, level chip on line 2
rep("""<b>Practice done today</b>'+(t?'<small>🙏 '+t+'</small>':'')+lvlChip('thl tdl3')+'</div>'""",
    """<b>Practice done today</b>'+(t?'<small>🙏 '+t+'</small>':'')+'</div><div class="tdD3-lv">'+lvlChip('thl tdl3')+'</div>'""")
# 2 sheet header -> sticky bar
rep("""<div class="sc-shh sk-'+k+'"><div class="sc-kb sk-'+k+'">'+K.ic+' '+K.l+' · '+sRepTx(e,d)+'</div><h3>'+oEsc(e.title)+'</h3><b>'+d.toLocaleDateString([],{weekday:'long',day:'numeric',month:'short'})+' · '+sTm(d)+'</b><div>'+oEsc(e.where||'')+'</div></div>'""",
    """<div class="sc-top"><span class="sc-topk">'+K.ic+' '+K.l+'<small>'+sRepTx(e,d)+'</small></span><button class="sc-x" data-act="satclose" aria-label="Close">✕ Close</button></div>'""")
rep("""+'<button class="btn ghost" data-act="satclose">Close</button></div></div>'}""", """+'</div></div>'}""")
# Online pill in the sheet's where line
rep("""+(e.where||map?'<div><i>📍</i><span>'+(map?""", """+(e.where||map?'<div><i>'+(sOnline(e)&&!map?'💻':'📍')+'</i><span>'+(sOnline(e)&&!map?sOnl()+' '+oEsc((e.where||'').replace(/^\\s*online\\s*[·:-]?\\s*/i,'')):map?""")
rep("""<a href="'+satMapUrl(map)+'" target="_blank" rel="noopener">'+oEsc(e.where||map)+'</a><small>Tap for directions</small>':oEsc(e.where))+'</span></div>':'')""",
    """<a href="'+satMapUrl(map)+'" target="_blank" rel="noopener">'+oEsc(e.where||map)+'</a><small>Tap for directions</small>':oEsc(e.where))+'</span></div>':'')""")
CSS = r"""
/* b539-1: practice done card order + tidy */
#app .tcard.tdone>.tdD{order:1}#app .tcard.tdone>.wkrs{order:2;margin-top:12px}#app .tcard.tdone>*{order:3}
#app .tdD3-h b{white-space:nowrap;font-size:1.15rem}
#app .tdD3-h small{font-size:.85rem}
#app .tdD3-lv{margin:-4px 0 2px 38px}
#app .tdD3-lv .thl{margin:0}
#app .tdD3-l{width:96px}
/* b539-2: Satsang details sheet */
.sc-top{position:sticky;top:-10px;z-index:3;margin:-10px -16px 0;padding:12px 16px 10px;display:flex;align-items:center;gap:10px;background:var(--bg);border-bottom:1px solid #ecdcb6}
.sc-topk{flex:1;min-width:0;font-weight:800;font-size:.95rem;color:var(--acc,#0f6b6b)}
.sc-topk small{display:block;font-weight:600;font-size:.78rem;color:#6d5330}
.sc-x{flex:none;border:1.5px solid #DDB75E;background:#fff;color:#5a4420;border-radius:999px;padding:7px 14px;font:inherit;font-weight:700;font-size:.9rem;cursor:pointer}
.sc-grab{display:none}
html .sev h2{color:#fff6dc!important;margin-top:8px}
html .sev .sev-rows small{color:rgba(255,246,220,.75)!important}
html .sev .sev-rows a{color:#ffe7a8}
.sev .sc-onl{background:rgba(64,200,120,.2);border-color:rgba(120,230,160,.55);color:#c9f7d8}
.sev .sc-onl i{background:#5ce08f}
.sc-shb .sc-ord li{padding:4px 0}
.sc-shb .sc-ox b{font-size:.98rem}
.sc-shb .sc-ox small{display:block;font-size:.82rem!important;line-height:1.35;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:56vw}
.sc-shb .card h3{font-size:1.05rem}
/* b539-3: Chant along gold */
#app .lpar-go{background:linear-gradient(180deg,#d9a531,#a8730f)!important;color:#fff!important;box-shadow:0 3px 10px rgba(150,100,20,.25)!important}
"""
i = s.index('/* b538-2:'); j = s.index('</style>', i)
s = s[:j] + CSS + s[j:]
s = re.sub(r"var APPV=(\d+),", lambda m: 'var APPV=%d,' % (int(m.group(1)) + 1), s, count=1)
open(f, 'w', encoding='utf-8').write(s); print('ok')
# follow-up: sev small text selector made stronger (#app), sev-prep text a little smaller
