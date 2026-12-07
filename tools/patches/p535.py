"""Build 535 (Guru Dev): "Parayanam finish" for the whole app (owner: keep every screen, the Vishnu photo and the
layout as they are; only borrow the Parayanam style's colours, gold borders/corners, gold buttons and bottom bar).
S.apst = '' (Off, default) | 'par' (same as my Parayanam style) | any FCSTY key. Light mode only.
Setting: You › Look & more › Colours › "Parayanam finish" (under the Colours chips).
Usage: python3 tools/patches/p535.py index-dev.html"""
import sys
f = sys.argv[1]; s = open(f, encoding='utf-8').read()
def rep(a, b, n=1):
    global s
    c = s.count(a)
    if c != n: raise SystemExit('expected %d of %r, found %d' % (n, a[:90], c))
    s = s.replace(a, b)

rep("('<h2>Colours</h2><div class=\"chips\">'+themeBtns()+'</div>')",
    "('<h2>Colours</h2><div class=\"chips\">'+themeBtns()+'</div>')+astSet()")
rep(" ['--acc','--acc-ink','--soft','--gold-bg','--sf','--sf-ink'].forEach(function(k,i){st.setProperty(k,c[i])})}",
    " ['--acc','--acc-ink','--soft','--gold-bg','--sf','--sf-ink'].forEach(function(k,i){st.setProperty(k,c[i])});try{astApply(dk)}catch(e){}}")
rep("else if(a==='theme'){S.theme=v;sv();applyTheme();render()}",
    "else if(a==='theme'){S.theme=v;sv();applyTheme();render()}else if(a==='apst'){S.apst=v;sv();applyTheme();render()}")

JS = r"""
/* b535: Parayanam finish for the whole app (colours, gold borders + corners, gold buttons, bottom bar). Layout untouched. */
var ASTDK={tir:1,nil:1,pea:1,ngt:1,kri:1,kum:1,pur:1,roy:1,san:1};
function astHex(h){h=h.replace('#','');return [parseInt(h.substr(0,2),16),parseInt(h.substr(2,2),16),parseInt(h.substr(4,2),16)]}
function astLum(h){var c=astHex(h);return .299*c[0]+.587*c[1]+.114*c[2]}
function astMix(a,b,t){var x=astHex(a),y=astHex(b);return '#'+x.map(function(v,i){return ('0'+Math.round(v*(1-t)+y[i]*t).toString(16)).slice(-2)}).join('')}
function astK(){var k=S.apst||'';if(k==='par')k=S.fcclean==='s'?fcStyK():'';return FCSTY.some(function(x){return x[0]===k})?k:''}
function astApply(dk){var R=document.documentElement,st=R.style,k=dk?'':astK();R.dataset.ast=k;if(!k)return;var x=FCSTY.filter(function(z){return z[0]===k})[0],a=x[2],b=x[3],deep=astLum(a)<astLum(b)?a:b,lite=deep===a?b:a;
 if(astLum(deep)>150)deep=astMix(deep,'#000000',.45);
 st.setProperty('--acc',deep);st.setProperty('--acc-ink','#fff');st.setProperty('--soft',astMix(deep,'#ffffff',.88));
 st.setProperty('--as-deep',deep);st.setProperty('--as-deep2',astMix(deep,'#000000',.25));st.setProperty('--as-tint',astMix(deep,'#FBF6EA',.94));
 st.setProperty('--as-gold',ASTDK[k]?'linear-gradient(180deg,#FFF0B8,#F0C040 50%,#C98A12)':'linear-gradient(180deg,#D49A28,#A86E10 55%,#7A4A08)');
 st.setProperty('--as-goldfg',ASTDK[k]?'#3A2206':'#FFF6DC');st.setProperty('--sf','#C98A12');st.setProperty('--sf-ink','#3A2206')}
function astSet(){var cur=S.apst||'',o=[['','Off · as now'],['par','Same as my Parayanam']].concat(FCSTY.map(function(x){return [x[0],x[1]]}));
 return '<h2>Parayanam finish</h2><div class="mute" style="margin:-4px 0 6px">Gold borders, corners and buttons in the colours of a Parayanam style, on every screen. Layout and pictures stay the same.</div><div class="chips">'+o.map(function(z){var x=FCSTY.filter(function(q){return q[0]===z[0]})[0];return '<button class="chip" data-act="apst" data-v="'+z[0]+'" aria-pressed="'+(cur===z[0])+'">'+(x?'<span class="sd" style="background:linear-gradient(135deg,'+x[2]+' 50%,'+x[3]+' 50%)"></span>':'')+z[1]+'</button>'}).join('')+'</div>'}
try{astApply(window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches)}catch(e){}
"""
rep("trkInit();\nrender();\n</script>", JS + "trkInit();\nrender();\n</script>")

def corn(r):
    return ("url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='22' height='22' viewBox='0 0 22 22'%3E%3Cg transform='rotate("+str(r)+" 11 11)'%3E%3Cg fill='none' stroke='%23C9962F' stroke-width='1.4' stroke-linecap='round'%3E%3Cpath d='M2 20V7Q2 2 7 2h13'/%3E%3Cpath d='M5.5 16V9q0-3.5 3.5-3.5h7' stroke-width='.8'/%3E%3C/g%3E%3Ccircle cx='9' cy='9' r='1.4' fill='%23D9A62E'/%3E%3C/g%3E%3C/svg%3E\")")
CORN = ','.join([corn(0), corn(90), corn(270), corn(180)])
CSS = r"""
/* b535: Parayanam finish (html[data-ast]) */
html[data-ast]:not([data-ast=""]) body{background:var(--as-tint)}
html[data-ast]:not([data-ast=""]) .card,html[data-ast]:not([data-ast=""]) .tcard,html[data-ast]:not([data-ast=""]) .rvx,html[data-ast]:not([data-ast=""]) .ltoday,html[data-ast]:not([data-ast=""]) .lpar,html[data-ast]:not([data-ast=""]) .rlist,html[data-ast]:not([data-ast=""]) .sc-hero,html[data-ast]:not([data-ast=""]) .sdc,html[data-ast]:not([data-ast=""]) .dh-slk3,html[data-ast]:not([data-ast=""]) .mesum{border:1.5px solid #DDB75E!important;box-shadow:0 4px 14px rgba(120,80,20,.08)!important;
 background-image:CORN!important;background-repeat:no-repeat!important;background-size:22px 22px!important;
 background-position:5px 5px,right 5px top 5px,left 5px bottom 5px,right 5px bottom 5px!important}
html[data-ast]:not([data-ast=""]) .btn.sf,html[data-ast]:not([data-ast=""]) .btn.pri,html[data-ast]:not([data-ast=""]) .hgo,html[data-ast]:not([data-ast=""]) .lpar-go,html[data-ast]:not([data-ast=""]) .rvxgo,html[data-ast]:not([data-ast=""]) .ska-go{background:var(--as-gold)!important;color:var(--as-goldfg)!important;box-shadow:0 5px 14px rgba(120,80,20,.25)}
html[data-ast]:not([data-ast=""]) .hh{color:var(--as-deep)!important;display:flex;align-items:center;gap:8px}
html[data-ast]:not([data-ast=""]) .hh::after{content:"";flex:1;height:1px;background:linear-gradient(90deg,#D9A62E,transparent)}
html[data-ast]:not([data-ast=""]) .fth b,html[data-ast]:not([data-ast=""]) h2{color:var(--as-deep)}
html[data-ast]:not([data-ast=""]) .htabs{background:linear-gradient(180deg,var(--as-deep),var(--as-deep2))!important;border-top:2px solid #D9A62E!important}
html[data-ast]:not([data-ast=""]) .htabs button{color:rgba(255,255,255,.82)!important}
html[data-ast]:not([data-ast=""]) .htabs button span{color:rgba(255,255,255,.9)!important}
html[data-ast]:not([data-ast=""]) .htabs button[aria-pressed="true"]{color:#F6D77A!important}
html[data-ast]:not([data-ast=""]) .htabs button[aria-pressed="true"] span{background:var(--as-gold)!important;color:var(--as-goldfg)!important}
html[data-ast]:not([data-ast=""]) .chip[aria-pressed="true"]{background:var(--as-deep)!important;border-color:var(--as-deep)!important;color:#fff!important}
html[data-ast]:not([data-ast=""]) button.xb{border-color:#DDB75E!important;color:var(--as-deep)!important}
</style>""".replace('CORN', CORN)
i = s.find('</style>'); s = s[:i] + CSS + s[i + len('</style>'):]
rep("var APPV=534", "var APPV=535")
open(f, 'w', encoding='utf-8').write(s); print('ok')
