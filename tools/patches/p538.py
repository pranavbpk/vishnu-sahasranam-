"""Build 538 (Guru Dev): owner 7 Dec — home less cluttered, colours fixed; Satsang list prettier.
1. Remove the words under the round icons on Today (b537-1).
2. On the coloured (dark) Today header, second lines stay light: "Part 5 of 6 · 1000 names", "learned", "a day"
   (b537-3 had made them dark brown on red).
3. Satsang: "Online" becomes a green pill with a dot (list rows + big card); rows get a date tile
   (FRI / 11 / DEC) in the style colour; "You're coming" is a green pill; order numbers in gold circles.
Usage: python3 tools/patches/p538.py index-dev.html"""
import sys, re
f = sys.argv[1]; s = open(f, encoding='utf-8').read()
def rep(a, b, n=1):
    global s
    c = s.count(a)
    if c != n: raise SystemExit('expected %d of %r, found %d' % (n, a[:90], c))
    s = s.replace(a, b)
# 1 remove icon words block
i = s.index('/* b537-1: words under the round icons on Today */'); j = s.index('/* b537-3:', i)
s = s[:i] + s[j:]
# 2 drop slk3 em from the dark rule
rep('#app .rli small,#app .slk3-t em,#app .card small', '#app .rli small,#app .card small')
CSS = r"""
/* b538-2: light second lines on the dark Today header */
#app .slk3-t em{font-size:max(13px,.82rem)}
#app .dh.dv2 .slk3-t em,#app .dh.dv4 .slk3-t em,#app .dh.dv6 .slk3-t em{color:#f6dfb4!important;opacity:1!important}
#app .dh.dv2 .scb small,#app .dh.dv4 .scb small,#app .dh.dv6 .scb small,#app .dh.dv2 .scb b,#app .dh.dv4 .scb b,#app .dh.dv6 .scb b{color:#fbe7b0!important}
/* b538-3: Satsang list */
.sc-onl{display:inline-flex;align-items:center;gap:5px;padding:2px 9px 2px 7px;border-radius:999px;background:#e3f5e8;color:#17703c;font-weight:700;font-size:.78rem;line-height:1.5;border:1px solid #b6e2c3;vertical-align:middle}
.sc-onl i{width:7px;height:7px;border-radius:50%;background:#22a55a;box-shadow:0 0 0 3px rgba(34,165,90,.2)}
.sc-hero .sc-onl{background:rgba(64,200,120,.2);border-color:rgba(120,230,160,.55);color:#c9f7d8}
.sc-hero .sc-onl i{background:#5ce08f;box-shadow:0 0 0 3px rgba(92,224,143,.25)}
.sc-dt{width:52px;flex:none;border-radius:12px;overflow:hidden;text-align:center;background:#fff;border:1.5px solid #DDB75E;box-shadow:0 2px 6px rgba(120,80,20,.1);line-height:1.1}
.sc-dt small{display:block;background:var(--acc,#0f6b6b);color:#fff;font-size:.66rem;font-weight:800;letter-spacing:.06em;padding:3px 0}
.sc-dt b{display:block;font-size:1.35rem;font-weight:800;color:#3a2e1a;padding:3px 0 0}
.sc-dt em{display:block;font-style:normal;font-size:.66rem;font-weight:700;color:#8a6a2e;letter-spacing:.06em;padding:0 0 4px}
.sc-ev{padding:12px 0}
.sc-ex b{font-size:1rem;line-height:1.3;margin:1px 0 3px}
.sc-ex small.sc-ml{display:flex!important;flex-wrap:wrap;align-items:center;gap:6px;color:#4a4236!important}
.sc-st{display:inline-block;margin-top:6px;padding:2px 10px;border-radius:999px;background:#1f8a4c;color:#fff;font-size:.74rem}
.sc-go{color:#c9a24a}
.sc-ord .sc-n{background:#fff8e6!important;border:1.5px solid #DDB75E;color:#8a5a10!important;font-weight:800}
.sc-ord li.now .sc-n{background:var(--acc,#0f6b6b)!important;color:#fff!important}
.sc-otm{color:#8a6a2e;font-weight:600}
"""
rep('html[data-ast]:not([data-ast=""]) #app .tck-pl{background:var(--as-gold)!important;color:var(--as-goldfg)!important}\n</style>',
    'html[data-ast]:not([data-ast=""]) #app .tck-pl{background:var(--as-gold)!important;color:var(--as-goldfg)!important}\n' + CSS + '</style>')
# JS: online pill helper, row date tile, hero pill
rep("function sOnline(e){", "function sOnl(){return '<span class=\"sc-onl\"><i></i>Online</span>'}\nfunction sOnline(e){")
rep("+'<div class=\"sc-m\">'+(sOnline(e)?'💻 ':'📍 ')+oEsc(e.where||'')+' · about '",
    "+'<div class=\"sc-m\">'+(sOnline(e)?sOnl()+' '+oEsc((e.where||'').replace(/^\\s*online\\s*[·:-]?\\s*/i,'')):'📍 '+oEsc(e.where||''))+' · about '")
rep("""<span class="sc-ic sk-'+k+'">'+K.ic+'</span><span class="sc-ex"><span class="sc-kb sk-'+k+'">'+K.l+'</span><b>'+oEsc(e.title)+'</b><small>'+(x.live?'● Live now':sDay(d)+' · '+sTm(d))+(e.where?' · '+(sOnline(e)?'💻 Online':'📍 '+oEsc(e.where)):'')+'</small>'""",
    """<span class="sc-dt"><small>'+d.toLocaleDateString([],{weekday:'short'}).toUpperCase()+'</small><b>'+d.getDate()+'</b><em>'+d.toLocaleDateString([],{month:'short'}).toUpperCase()+'</em></span><span class="sc-ex"><span class="sc-kb sk-'+k+'">'+K.ic+' '+K.l+'</span><b>'+oEsc(e.title)+'</b><small class="sc-ml">'+(x.live?'● Live now':'🕢 '+sTm(d))+(e.where?(sOnline(e)?sOnl():'<span>📍 '+oEsc(e.where)+'</span>'):'')+'</small>'""")
s = re.sub(r"var APPV=(\d+),", lambda m: 'var APPV=%d,' % (int(m.group(1)) + 1), s, 1)
open(f, 'w', encoding='utf-8').write(s); print('ok')
# (follow-up applied by hand in the same build: date tile top text white, kind label in style colour, time without clock emoji, small gap under icons)
