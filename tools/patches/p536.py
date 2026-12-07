"""Build 536 (Guru Dev): Parayanam finish fixes after the owner's check.
- Satsang invite (and any card with its own gradient/picture) lost its colour: the gold corners replaced the
  card's background-image. Now corners go only on plain cards: astCorn() after each render adds .asc to finish
  cards whose computed background-image is none. Gradient cards keep their look, with the gold border only.
- Corners smaller (14 px, 4 px in) so they never touch the text.
Usage: python3 tools/patches/p536.py index-dev.html"""
import sys, re
f = sys.argv[1]; s = open(f, encoding='utf-8').read()
def rep(a, b, n=1):
    global s
    c = s.count(a)
    if c != n: raise SystemExit('expected %d of %r, found %d' % (n, a[:90], c))
    s = s.replace(a, b)

m = re.search(r'(html\[data-ast\]:not\(\[data-ast=""\]\) \.card,[^{]*)\{border:1\.5px solid #DDB75E!important;box-shadow:0 4px 14px rgba\(120,80,20,\.08\)!important;\n (background-image:[^\n]*)\n (background-position:[^\n]*)\}', s)
if not m: raise SystemExit('finish block not found')
sel, bgi, bgp = m.group(1), m.group(2), m.group(3)
new = (sel + '{border:1.5px solid #DDB75E!important;box-shadow:0 4px 14px rgba(120,80,20,.08)!important}\n'
       'html[data-ast]:not([data-ast=""]) .asc{' + bgi + ';background-size:14px 14px!important;'
       'background-position:4px 4px,right 4px top 4px,left 4px bottom 4px,right 4px bottom 4px!important}')
new = new.replace('background-repeat:no-repeat!important;background-size:22px 22px!important;', 'background-repeat:no-repeat!important;')
s = s[:m.start()] + new + s[m.end():]

rep("try{uiStrips()}catch(e){}", "try{uiStrips()}catch(e){}try{astCorn()}catch(e){}")
JS = r"""
/* b536: gold corners only on plain cards (keeps the Satsang invite and other coloured cards as they are) */
var ASCSEL='.card,.tcard,.rvx,.ltoday,.lpar,.rlist,.sc-hero,.sdc,.dh-slk3,.mesum';
function astCorn(){var R=document.documentElement;if(!R.dataset.ast)return;var app=$('app');if(!app)return;var L=app.querySelectorAll(ASCSEL);for(var i=0;i<L.length;i++){var e=L[i];if(e.classList.contains('asc'))continue;if(getComputedStyle(e).backgroundImage==='none')e.classList.add('asc')}}
"""
rep("trkInit();\nrender();\n</script>", JS + "trkInit();\nrender();\n</script>")
rep("var APPV=535", "var APPV=536")
open(f, 'w', encoding='utf-8').write(s); print('ok')
