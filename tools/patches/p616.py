#!/usr/bin/env python3
# Build 616 (18 Dec 2026, evening): small progress bar inside the Sloka Guru plate again, slim one-line Today's name, 16 home designs removed.
import sys
P = sys.argv[1] if len(sys.argv) > 1 else 'index-dev.html'
s = open(P, encoding='utf8').read()
if "var APPV=615," not in s: sys.exit('APPV 615 not found')
def rep(a, b, n=1):
    global s
    c = s.count(a)
    if c != n: sys.exit('%d× (wanted %d): %s' % (c, n, a[:90]))
    s = s.replace(a, b)
rep("var APPV=615,", "var APPV=616,")
rep("/^gx[D-V]$/", "/^gx[D-LNRV]$/", 2)
# b614: no big strip, no separate plate; F G J K R V are drawn by b616
rep("old=S.pb14==='o'&&!SC[v];", "old=true;")
rep(" var s=SC[v];if(!s){lev();return}", " if(window.b16Home&&b16Home(v,dh,cd,app)){lev();return}var s=SC[v];if(!s){lev();return}")
rep("if(S.gxm==='given'&&v&&!SC[v])return;", "if(S.gxm==='given'&&v&&!/[NRV]/.test(v))return;")
rep("function gxm(){return S.gxm==='given'?'given':'neat'}", "function gxm(){return S.gxm==='given'&&!/^gx[NRV]$/.test(S.hds||'')?'given':'neat'}")
# the side tab rests above the plate now
rep("p=document.querySelector('#app .p14');if(!d)return;", "p=document.querySelector('#app .gx5');if(!d)return;")
# settings: rows for things that are gone
a = s.index("+(S.hds?'<div class=\"mute\" style=\"font-size:.78rem;margin:8px 0 4px;font-weight:700\">'+T('Progress bar on these designs'")
b = s.index("};", a); s = s[:a] + s[b:]
a = s.index("+'<h2>🖼 Other designs (A–C, Sunrise, Japa mala, Temple)</h2>"); b = s.index("+'</div>'", a) + len("+'</div>'"); s = s[:a] + s[b:]
a = s.index("+'<h2>🪷 Today’s name card (Gemini designs)</h2>"); b = s.index("+'</div>'", a) + len("+'</div>'")
s = s[:a] + "+'<h2>🪷 Today’s name card (picture designs)</h2><div class=\"chips\">'+(window.b16Set?b16Set():'')+'</div>'" + s[b:]
rep("Gemini, 16 Dec (exactly as given)", "Picture designs")
rep("grp=[['now|gem','As now, or Gemini’s design exactly as given'],['var','Gemini’s pictures, with a change (live progress ring)'],['own','New ideas']]", "grp=[['now','']]")
# practice: Read aloud always one row per half-line (4 rows); letters get a little smaller for long verses instead of wrapping
rep("if(F<17){F=Math.min(19,cap);wrap=true}", "if(F<17){pb.classList.add('b16n');set(P,20);mw=Math.max.apply(null,U.map(wOf))||1;F=Math.min(17,20*(W+6)/mw*.99);nar=1;for(var q=0;q<9;q++){set(P,F);if(Math.max.apply(null,U.map(wOf))<=W+2)break;F*=.97}if(F<12.5){F=Math.min(17,cap);wrap=true}}")
rep("var F=0,G=0,wrap=false;", "var F=0,G=0,wrap=false,nar=0;")
rep("c={F:F,G:G,wrap:wrap}}", "c={F:F,G:G,wrap:wrap,nar:nar}}if(pb)pb.classList.toggle('b16n',!!c.nar);")
rep("if(pb)pb.classList.remove('b99t');if(pb)pb.querySelectorAll('.b596i')", "if(pb)pb.classList.remove('b99t','b16n');if(pb)pb.querySelectorAll('.b596i')")
e = s.rindex('</script>\n</body>')
s = s[:e] + "/* ===== b616 ===== */\n" + open('tools/patches/p616.js', encoding='utf8').read() + "\n" + s[e:]
open(P, 'w', encoding='utf8').write(s); print('ok')
