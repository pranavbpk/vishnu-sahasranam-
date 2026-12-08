#!/usr/bin/env python3
# Build 559 (owner, voice 8 Dec 2026):
# 1 📖 How to read sheet: language chips (English / తెలుగు / हिन्दी) at the top. It followed the meaning language (S.ml),
#   so after once picking Telugu in a meaning page it only showed Telugu with no way to switch.
# 2 Settings: "👀 See it" pill on Language & display; on Today/any tab a "⚙ Back to settings" pill returns to the same
#   place and scroll. Back inside a settings sub-page goes to the settings list, not to You.
import sys
P = sys.argv[1] if len(sys.argv) > 1 else 'index-dev.html'
s = open(P, encoding='utf8').read()
def rep(old, new, n=1):
    global s
    c = s.count(old)
    if c != n: sys.exit('expected %d, found %d: %r' % (n, c, old[:80]))
    s = s.replace(old, new)
# 1
rep("+(view==='verse'&&LST&&LST[vi]?vtBlock():rd4More())+'</div>'}",
    "+'<div class=\"rdlc\">'+chipsLang(cL())+'</div>'+(view==='verse'&&LST&&LST[vi]?vtBlock():rd4More())+'</div>'}")
rep("function rdTable(card){var d=RD[S.lang]||RD.en,sc=S.lang==='te'?'te':S.lang==='hi'?'sa':'';",
    "function rdTable(card){var d=RD[cL()]||RD.en,sc=cL()==='te'?'te':cL()==='hi'?'sa':'';")
# 2
rep(" if(a==='mesub'){SETSUB='';SETB=''}\n return false}",
    " if(a==='mesub'&&v===''&&HMS==='set'&&SETSUB){SETSUB='';SETB='';render(1);scrollTo(0,0);return true}\n"
    " if(a==='mesub'){SETSUB='';SETB=''}\n"
    " if(a==='setpeek'){SETRET={HMS:HMS,SETSUB:SETSUB,SETB:SETB,panel:panel,y:scrollY,HT:HT};HMS='';panel='';SETSUB='';SETB='';HT='today';view='home';render(1);scrollTo(0,0);return true}\n"
    " if(a==='setret'){var r=SETRET;SETRET=null;if(!r)return true;view='home';HT='me';HMS=r.HMS;panel=r.panel;SETSUB=r.SETSUB;SETB=r.SETB;render(1);setTimeout(function(){scrollTo(0,r.y)},30);return true}\n"
    " if(a==='setretx'){SETRET=null;render();return true}\n"
    " return false}\nvar SETRET=null;\n"
    "function setPeekH(){if(view!=='home'||OWNP)return '';if(HT==='me'&&HMS==='set'&&!SETRET)return '<button class=\"spk\" data-act=\"setpeek\">👀 See it on Today</button>';"
    "if(SETRET&&!(HT==='me'&&HMS==='set'))return '<div class=\"spk spr\"><button data-act=\"setret\">⚙ Back to settings</button><button class=\"x\" data-act=\"setretx\" aria-label=\"Close\">✕</button></div>';return ''}")
rep("(PL.on?plSheet():''))+(RDOPEN?rdSheet():'')", "(PL.on?plSheet():''))+setPeekH()+(RDOPEN?rdSheet():'')")
css = ("/* b559 */ .rdlc{margin:-2px 0 8px}.rdlc .chips{justify-content:center}.rdlc .mlnote{display:none}"
 ".spk{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(84px + env(safe-area-inset-bottom,0px));z-index:60;border:2px solid #e0b64a;background:#1f2b5e;color:#fff;font:inherit;font-weight:800;font-size:.92rem;border-radius:999px;padding:10px 18px;box-shadow:0 6px 18px rgba(0,0,0,.28);white-space:nowrap}"
 ".spk.spr{display:flex;align-items:center;gap:2px;padding:4px 6px 4px 4px}.spk.spr button{border:0;background:none;color:#fff;font:inherit;font-weight:800;padding:7px 12px}.spk.spr .x{opacity:.75;padding:7px 8px}"
 "\n/* b558 */")
rep("/* b558 */", css)
rep("var APPV=558,", "var APPV=559,")
open(P, 'w', encoding='utf8').write(s); print('ok')
