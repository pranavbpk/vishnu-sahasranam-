"""Build 531 (Guru Dev): Parayanam fixes from the owner (7 Dec 2026).
1. Start button: '↺ Start' in every Parayanam bar (styled dock, normal bar, full screen). Tap twice
   (within 3.5 s) to go back to the very beginning of the whole chant (or the start of the part
   when playing one part). First tap shows a toast so a stray tap never loses your place.
2. All verses / Book: while the chant is playing, only the current verse shows (plus a small
   'Next ›' line). When paused, the whole part shows again so you can scroll and read.
3. Sri Rama Rama Rameti: the verse is said 3 times, then the 'Sri Ramanama varanana Om nama iti'
   line once (before: that line followed each of the 3 times).
Usage: python3 tools/patches/p531.py index-dev.html"""
import sys
f = sys.argv[1]; s = open(f, encoding='utf-8').read()
def rep(a, b, n=1):
    global s
    c = s.count(a)
    if c != n: raise SystemExit('expected %d of %r, found %d' % (n, a[:90], c))
    s = s.replace(a, b)

# 3. repeats: repeat at the end of the base verse itself; the r-line (Om nama iti) is never repeated
rep("hasR=bk===FCA.k&&FCA.k.indexOf('phala:')===0&&!!FULL[FCA.k.replace(':',':r')];",
    "hasR=bk!==FCA.k;/* b531: repeat the verse itself; its r-line (Om nama iti) plays once after the last time */")
rep("Śrī Rāma Rāma Rāmeti 3 times (with its Om nama iti line each time)",
    "Śrī Rāma Rāma Rāmeti 3 times, then its Om nama iti line once")

# 1. Start buttons
ST = '<button class="fnd-s fcst-b" data-act="fcstart" aria-label="Go back to the start"><i>↺</i><small>Start</small></button>'
rep('<div class="sty-ct"><button class="fnd-s" data-act="fcprev" aria-label="Previous verse">⏮</button>',
    '<div class="sty-ct">' + ST + '<button class="fnd-s" data-act="fcprev" aria-label="Previous verse">⏮</button>')
rep('data-v="map" aria-label="Choose a part">☰<small>Parts</small></button><button class="fnd-s" data-act="fcprev" aria-label="Previous verse">◀︎</button>',
    'data-v="map" aria-label="Choose a part">☰<small>Parts</small></button>' + ST + '<button class="fnd-s" data-act="fcprev" aria-label="Previous verse">◀︎</button>')
rep('<div class="fnd-fb"><button class="fnd-s" data-act="fcprev" aria-label="Previous verse">◀︎</button>',
    '<div class="fnd-fb">' + ST + '<button class="fnd-s" data-act="fcprev" aria-label="Previous verse">◀︎</button>')
rep(" else if(a==='fcprev'||a==='fcnext'){",
    " else if(a==='fcstart'){if(!(FCA.one&&FULL&&FCA.k))return;var nw=Date.now(),pm=S.fcsc==='p',pt=FCA.k.split(':')[0].replace(/^r/,'');if(!FCSTT||nw-FCSTT>3500){FCSTT=nw;g4Toast(pm?'Tap ↺ Start again to go back to the start of this part':'Tap ↺ Start again to go back to the very beginning');return}FCSTT=0;var aks=Object.keys(FULL),sk=pm?aks.filter(function(k){return k.split(':')[0]===pt})[0]:(FCA.whole&&FCA.keys&&FCA.keys.length?FCA.keys[0]:aks[0]);if(!sk)return;if(pm)FCA.part=pt;FCA.rb='';FCA.rp=0;FCA.hold=false;fcOnePlay(sk);g4Toast('↺ From the start')}\n else if(a==='fcprev'||a==='fcnext'){")
rep("function fcD(I,PP){", "var FCSTT=0;\nfunction fcD(I,PP){")

# 2. Only the current verse while playing (All verses, Book)
rep(" var body='';\n if(dv==='one')body=", " var FO=!!(FCA.k&&!FCA.pz),FNX=FO&&fcNb(I.k,1)?'<div class=\"fnd-pk fco-nx\">'+(S.fcclean==='s'?'<b class=\"sty-nxt\">Next ›</b><span class=\"sty-nxv\">'+fcGhost(fcNb(I.k,1)).replace(/<[^>]+>/g,'')+'</span>':'↓ '+fcGhost(fcNb(I.k,1)).replace(/<[^>]+>/g,''))+'</div>':'';\n var body='';\n if(dv==='one')body=")
rep("else if(dv==='list')body='<div class=\"fnd-ls\">",
    "else if(dv==='list')body='<div class=\"fnd-ls'+(FO?' fco':'')+'\">")
rep("return '<div class=\"fnd-li'+(k===I.k?' cur':'')+'\">'+fcDCard(k,false)+'</div>'}).join('')+'</div>';",
    "return '<div class=\"fnd-li'+(k===I.k?' cur':'')+'\">'+fcDCard(k,false)+'</div>'}).join('')+FNX+'</div>';")
rep("else body='<div class=\"fnd-bk\"><div class=\"fnd-bkt\">",
    "else body='<div class=\"fnd-bk'+(FO?' fco':'')+'\"><div class=\"fnd-bkt\">")
rep("+'</div>'}).join('')+'</div></div>';\n if(dv!=='one')setTimeout(fcFitCur,40);",
    "+'</div>'}).join('')+FNX+'</div></div>';\n if(dv!=='one')setTimeout(fcFitCur,40);")

CSS = """
/* b531: Start button; only the current verse while playing in All verses / Book */
.fcst-b{display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1}
.fcst-b i{font-style:normal;font-size:1.15rem}.fcst-b small{font-size:.62rem;font-weight:700;margin-top:2px}
.sty-ct{position:relative}.sty-ct .fcst-b{position:absolute;left:0;top:50%;transform:translateY(-50%);width:50px;height:44px;font-size:1rem}
.fnd-ct .fcst-b{width:48px;height:58px;border-radius:16px}
.fnd-fb .fcst-b{width:46px;height:46px}
@media(max-width:380px){.fnd-ct{gap:5px}.fnd-ct .fnd-pt2,.fnd-ct .fcst-b{width:44px;height:52px}.fnd-ct .fnd-s:not(.fnd-pt2):not(.fcst-b){width:44px;height:44px}}
.fco .fnd-li:not(.cur),.fco .fnd-bv:not(.cur){display:none}
.fco-nx{margin-top:10px;opacity:.85}
</style>"""
i = s.find('</style>')
s = s[:i] + CSS + s[i + len('</style>'):]
rep("var APPV=530", "var APPV=531")
open(f, 'w', encoding='utf-8').write(s)
print('ok')
