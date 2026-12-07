"""Build 540 (Guru Dev): owner 7 Dec (voice).
1. Practice done card: one line "✅ Practice done today · 🙏 time · 🌿 Normal ⌄"; Learned and Revised side by side on one row
   (wrap only when long), so Tomorrow's verses comes up.
2. Smaller gap between the Sloka Guru header and the practice card.
3. Revise: separate "Practice level" box removed; the level chip sits in the Today's revision heading.
Usage: python3 tools/patches/p540.py index-dev.html"""
import sys, re
f = sys.argv[1]; s = open(f, encoding='utf-8').read()
def rep(a, b, n=1):
    global s
    c = s.count(a)
    if c != n: raise SystemExit('expected %d of %r, found %d' % (n, a[:90], c))
    s = s.replace(a, b)
rep("""<b>Practice done today</b>'+(t?'<small>🙏 '+t+'</small>':'')+'</div><div class="tdD3-lv">'+lvlChip('thl tdl3')+'</div>'+row('📗 Learned',l,'','l')+row('🔁 Revised',r,' rv','r')+'</div>'""",
    """<b>Practice done today</b>'+(t?'<small>🙏 '+t+'</small>':'')+lvlChip('thl tdl3')+'</div><div class="tdD3-rr">'+row('📗 Learned',l,'','l')+row('🔁 Revised',r,' rv','r')+'</div></div>'""")
rep("<b>Today’s revision</b>'+(c?'<span class=\"rvxp\">'+c+' verse'+(c>1?'s':'')+'</span>':'')+'</div>';",
    "<b>Today’s revision</b>'+(c?'<span class=\"rvxp\">'+c+' verse'+(c>1?'s':'')+'</span>':'')+(S.learned.length?lvlChip('rvlv'):'')+'</div>';")
rep("rvD1()+rvD2()+dCard()", "rvD1()+dCard()")
CSS = r"""
/* b540-1: done card on fewer lines */
#app .tdD3-h{flex-wrap:nowrap;gap:6px}
#app .tdD3-h b{font-size:1.02rem;white-space:nowrap}
#app .tdD3-i{width:26px;height:26px;font-size:.9rem}
#app .tdD3-h small{margin-left:auto;font-size:.78rem}
#app .tdD3-h .lvch{flex:none;margin:0;padding:4px 8px;font-size:.8rem;white-space:nowrap}
#app .tdD3-rr{display:flex;flex-wrap:wrap;gap:6px 16px;padding-left:2px}
#app .tdD3-rr .tdD3-r{gap:5px}
#app .tdD3-rr .tdD3-l{width:auto;margin-right:2px}
#app .tdD3-rr .tdD3-c{min-width:36px;height:30px;font-size:.95rem}
#app .tcard.tdone>.wkrs{margin-top:8px}
/* b540-2: smaller gap under the header */
#app .dh{margin-bottom:0}
#app .dh-panel{padding-top:0}
#app .dh-panel>.tcard:first-child,#app .tcard{margin-top:2px}
/* b540-3: level chip in Today's revision heading */
#app .rvxh .rvlv{margin-left:auto;flex:none;padding:4px 9px;font-size:.8rem}
"""
i = s.index('/* b539-1:'); j = s.index('</style>', i)
s = s[:j] + CSS + s[j:]
s = re.sub(r"var APPV=(\d+),", lambda m: 'var APPV=%d,' % (int(m.group(1)) + 1), s, count=1)
open(f, 'w', encoding='utf-8').write(s); print('ok')
# follow-up: groups side by side (flex:none), header fits one line (no circle, no 🙏, smaller chip)
