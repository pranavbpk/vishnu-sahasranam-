#!/usr/bin/env python3
# Build 621 (19 Dec 2026): Tiruppavai pictures chosen to match each meaning (img/tp3), fuller meanings
# (one line / meaning / what it is really saying), the whole story on All 30; verse meaning page: Read aloud follows the language tapped.
import sys
P = sys.argv[1] if len(sys.argv) > 1 else 'index-dev.html'
s = open(P, encoding='utf8').read()
if "var APPV=620," not in s: sys.exit('APPV 620 not found')
def rep(a, b, n=1):
    global s
    c = s.count(a)
    if c != n: sys.exit('%d× (wanted %d): %s' % (c, n, a[:90]))
    s = s.replace(a, b)
rep("var APPV=620,", "var APPV=621,")
rep(",A=null,TMP={4:1,24:1}; /* 4 and 24: booklet picture until the owner's new ones come */", ",A=null,AB=null,GR=[];")
rep("ME=r[1].m||{};", "ME=r[1].m||{};AB=r[1].about;GR=r[1].groups||[];")
a = s.index("function pic(n,lz){"); b = s.index("\n", a)
s = s[:a] + """function pic(n,lz){return '<img class="t20-i'+(n?'':' p0')+'" src="img/tp3/p'+n+'.webp" width="'+(n?762:1200)+'" height="'+(n?303:751)+'" alt=""'+(lz?' loading="lazy"':'')+'>'}""" + s[b:]
rep("""'</span></summary><p>'+esc(m[l])+'</p></details>'}""",
 """'</span></summary>'+(m.c?'<p class="t21-c">'+esc(l==='te'?m.ct:m.c)+'</p>':'')+'<p>'+esc(m[l])+'</p>'+(m.i?'<p class="t21-i"><b>🪷 '+(l==='te'?'ఇందులోని అసలు మాట':'What it is really saying')+'</b>'+esc(l==='te'?m.it:m.i)+'</p>':'')+'</details>'}""")
rep("""h='<div class="t20-g">';for(var i=1;i<=30;i++)h+='<button data-t20="o\"""",
 """var te=S.lang==='te';h=AB?'<details class="t20-c t20-m t21-a"'+(S.ab21==='0'?'':' open')+'><summary>🪷 '+T('The whole story','మొత్తం కథ','पूरी कथा')+'</summary><p>'+esc(te?AB.te:AB.en)+'</p></details>':'';h+='<div class="t20-g">';for(var i=1;i<=30;i++)h+=GR.map(function(g){return g[0]===i?'<h3 class="t21-h"><small>'+(g[0]===g[1]?g[0]:g[0]+'–'+g[1])+'</small>'+esc(te?g[3]:g[2])+'<em>'+esc(te?g[5]:g[4])+'</em></h3>':''}).join('')+'<button data-t20="o\"""")
rep("if(O&&e.target.classList&&e.target.classList.contains('t20-m')){S.mo20=", "if(O&&e.target.classList&&e.target.classList.contains('t20-m')){S[e.target.classList.contains('t21-a')?'ab21':'mo20']=")
rep("'#b20tp .t20-v{padding:11px 14px}", "'#b20tp .t20-i.p0{aspect-ratio:1200/751}#b20tp .t20-m .t21-c{font-weight:700;color:#7a1f2b;font-size:calc(var(--f) + 1px);line-height:1.45;padding-bottom:8px}#b20tp .t20-m .t21-i{margin:0 12px 14px;padding:11px 13px;border-radius:13px;background:#fff3d6}#b20tp .t21-i b{display:block;color:#7a4a08;margin-bottom:3px}#b20tp .t21-h{grid-column:1/-1;margin:12px 2px 0;font-size:1.12rem;line-height:1.35;color:#7a1f2b}#b20tp .t21-h small{display:inline-block;margin-right:8px;padding:1px 10px;border-radius:99px;background:#ffedbd;color:#7a5200;font-size:13px;vertical-align:2px}#b20tp .t21-h em{display:block;font:400 14.5px/1.45 system-ui,sans-serif;color:#5d4837;margin-top:2px}'+\n'#b20tp .t20-v{padding:11px 14px}")
e = s.rindex('</script>\n</body>')
s = s[:e] + """/* ===== b621 ===== */
/* Verse meaning page: Read aloud uses the language tapped on that page (this page only; practice keeps its own setting) */
(function(){var _m=meanVerse;meanVerse=function(){if(!S.mlp)return _m.apply(this,arguments);var d=dashL;dashL=function(){return S.mlp};try{return _m.apply(this,arguments)}finally{dashL=d}}})();
""" + s[e:]
open(P, 'w', encoding='utf8').write(s); print('ok')
