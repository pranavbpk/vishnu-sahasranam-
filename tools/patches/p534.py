"""Build 534 (Guru Dev): owner asks of 7 Dec 2026.
1. Chip strips: the selected chip slides into view by itself (every sideways strip in the app, e.g. the
   full chant parts 1-7). The full chant: opening a part scrolls to the verse where you stopped (paused verse or
   Parayanam's carry-on verse) and marks it "You stopped here".
2. One close / back look app-wide: header "Close", "✕ Close", "Close ✕" and "✕" chips become one round ✕ button;
   "‹ Back" chips become one round ‹ button (a pill with the word when it names a place, e.g. ‹ Today).
   Done at render time (uiNorm, before translation), so every screen gets it without touching each one.
3. Saṅkalpa (classic start screen): two new choices on top, full width: 🪷 For the Lord (Bhagavat prīti) and
   🌏 For everyone (Lokāḥ samastāḥ sukhino bhavantu). Done screen names them too.
4. Saṅkalpa, Parayanam complete and Part complete screens take the colours + picture of the chosen Parayanam
   screen style (when a style is on), instead of the old Haldi yellow.
Usage: python3 tools/patches/p534.py index-dev.html"""
import sys
f = sys.argv[1]; s = open(f, encoding='utf-8').read()
def rep(a, b, n=1):
    global s
    c = s.count(a)
    if c != n: raise SystemExit('expected %d of %r, found %d' % (n, a[:90], c))
    s = s.replace(a, b)

# --- 3. Sankalpa choices
rep("P=[['self','🙂','Myself'],['family','👨‍👩‍👧','My family'],",
    "P=[['lord','🪷','For the Lord <small>Bhagavat prīti</small>'],['loka','🌏','For everyone <small>Lokāḥ samastāḥ sukhino bhavantu</small>'],['self','🙂','Myself'],['family','👨‍👩‍👧','My family'],")
rep("'<button data-act=\"fcskf\" data-v=\"'+p[0]+'\" aria-pressed=\"'+(cur===p[0])+'\">",
    "'<button data-act=\"fcskf\" data-v=\"'+p[0]+'\" class=\"'+(p[0]==='lord'||p[0]==='loka'?'ska-w':'')+'\" aria-pressed=\"'+(cur===p[0])+'\">")
rep("{self:'Myself',family:'My family',health:'Good health',studies:'Studies & work',peace:'Peace of mind',thanks:'Gratitude'}[S.fcskf]",
    "{lord:'For the Lord (Bhagavat prīti)',loka:'For everyone (Lokāḥ samastāḥ sukhino bhavantu)',self:'Myself',family:'My family',health:'Good health',studies:'Studies & work',peace:'Peace of mind',thanks:'Gratitude'}[S.fcskf]")

# --- 4. Sankalpa / done / part-done follow the Parayanam screen style
rep("' fnd-sk\" role=\"dialog\" aria-label=\"Sankalpa\"><div class=\"fnd-hd\">", "' fnd-sk'+fcSkSty()+'\" role=\"dialog\" aria-label=\"Sankalpa\">'+fcSkDeco()+'<div class=\"fnd-hd\">")
rep("' fnd-sk\" role=\"dialog\"><div class=\"fnd-skb\">", "' fnd-sk'+fcSkSty()+'\" role=\"dialog\">'+fcSkDeco()+'<div class=\"fnd-skb\">", 2)

# --- 1+2. hooks in render (uiNorm before translation, strips after)
rep("trRun($('app'));jStripPos();", "try{uiNorm()}catch(e){}trRun($('app'));jStripPos();try{uiStrips()}catch(e){}")
# verse seek when a part is opened
rep("FCSEC=v;FCPDF=false;DOCMSG='';render();scrollTo(0,0);fcNavC()}", "FCSEC=v;FCPDF=false;DOCMSG='';render();scrollTo(0,0);fcNavC();fcSeekRes()}")
rep("LP='fc';LPBACK='';FT=false;render(1);scrollTo(0,0)}", "LP='fc';LPBACK='';FT=false;render(1);scrollTo(0,0);fcSeekRes()}")

JS = r"""
/* b534: one close/back look, selected chip slides into view, full chant opens at your verse, sankalpa follows the style */
function fcSkSty(){return S.fcclean==='s'?fcStyCls(fcStyK())+' sk-sty':''}
function fcSkDeco(){return S.fcclean==='s'?fcStyDeco(fcStyK()):''}
var XSVG='<svg class="xi" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"/></svg>';
var BSVG='<svg class="xi" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M14.5 5.5L8 12l6.5 6.5" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
var XSKIPC=/\b(btn|fnd-sk2|skl-lk|lnkb|fnd-skgo|swl-ca|stn-done|swst-done|ow-x|mf-chx|vsmk|mpsh-x|mvno|unno)\b/,XMINI=/\b(np-c|fb-c|fl-b)\b/;
function uiNorm(){var app=$('app');if(!app)return;var B=app.querySelectorAll('button');
 for(var i=0;i<B.length;i++){var b=B[i];if(b.querySelector('svg.xi'))continue;if(b.children.length)continue;var cl=b.className||'';if(XSKIPC.test(cl))continue;
  var t=(b.textContent||'').replace(/\s+/g,' ').trim(),act=b.getAttribute('data-act')||'';if(/del|chk|ord|clr/.test(act))continue;
  if(t==='✕'||t==='Close'||t==='✕ Close'||t==='Close ✕'){if(t==='Close'&&!/chip|g6-cl|fnd-ib/.test(cl))continue;
   b.innerHTML=XSVG;if(!b.getAttribute('aria-label'))b.setAttribute('aria-label','Close');if(!XMINI.test(cl)&&!/fnd-ib|skl-ib/.test(cl))b.classList.add('xb');continue}
  var m=/^‹\s*(.*)$/.exec(t);if(m&&/chip|dha|mtb-b|swl-bk1|ow-b|swst-bk|skl-ib/.test(cl)){var lb=m[1];
   if(!lb||lb==='Back'){b.innerHTML=BSVG;if(!b.getAttribute('aria-label'))b.setAttribute('aria-label','Back');if(!/skl-ib/.test(cl))b.classList.add('xb')}
   else{b.innerHTML=BSVG+'<span>'+lb+'</span>';b.classList.add('xb','xbl')}}}}
var STRK=typeof WeakMap!=='undefined'?new WeakMap():null;
function uiStrips(){if(!STRK)return;var app=$('app');if(!app)return;var Q=app.querySelectorAll('.on,[aria-pressed="true"],[aria-selected="true"]'),seen=[];
 for(var i=0;i<Q.length;i++){var el=Q[i],p=el.parentElement,sc=null;for(var d=0;d<2&&p&&p!==app;d++,p=p.parentElement){if(p.scrollWidth>p.clientWidth+4){var ox=getComputedStyle(p).overflowX;if(ox==='auto'||ox==='scroll'){sc=p;break}}}
  if(!sc||seen.indexOf(sc)>=0||/\bjstrip\b|\bfc2nav\b/.test(sc.className))continue;seen.push(sc);
  var key=(el.getAttribute('data-v')||'')+'|'+(el.textContent||'').slice(0,30),old=STRK.get(sc);STRK.set(sc,key);if(old===key)continue;
  var l=el.offsetLeft-sc.offsetLeft,w=el.offsetWidth,vis=l>=sc.scrollLeft+4&&l+w<=sc.scrollLeft+sc.clientWidth-4;if(old!==undefined&&vis)continue;
  var to=Math.max(0,l-(sc.clientWidth-w)/2);try{sc.scrollTo({left:to,behavior:old===undefined?'auto':'smooth'})}catch(e){sc.scrollLeft=to}}
 fcHere()}
function fcResK(){if(FCA&&FCA.k&&FCA.pz)return FCA.k;if(FCA&&FCA.k)return '';return S.fcres&&S.fcres.k||''}
function fcHere(){if(LP!=='fc'||view!=='home')return;var k=fcResK();if(!k||k.split(':')[0]!==FCSEC)return;var el=document.querySelector('.fc2l [data-fck="'+k+'"]');if(el)el.classList.add('fc2here')}
function fcSeekRes(){setTimeout(function(){if(LP!=='fc')return;var k=fcResK();if(!k||k.split(':')[0]!==FCSEC)return;var el=document.querySelector('.fc2l [data-fck="'+k+'"]');if(!el)return;var L=document.querySelectorAll('.fc2l [data-fck]');if(L[0]===el)return;el.classList.add('fc2here');var r=el.getBoundingClientRect();try{window.scrollTo({top:r.top+window.pageYOffset-Math.max(90,(innerHeight-r.height)/2.6),behavior:'smooth'})}catch(e){window.scrollTo(0,r.top+window.pageYOffset-120)}},80)}
Object.assign(UIT,{"For the Lord":["భగవంతుని కోసం","भगवान के लिए"],"For everyone":["అందరి కోసం","सबके लिए"]});
"""
rep("trkInit();\nrender();\n</script>", JS + "trkInit();\nrender();\n</script>")

CSS = r"""
/* b534: one close / back look */
button.xb{width:38px!important;height:38px!important;min-width:38px;padding:0!important;border-radius:50%!important;display:inline-flex!important;align-items:center;justify-content:center;gap:4px;flex:none;
 background:rgba(255,255,255,.82)!important;color:#5a3a1a!important;border:1px solid rgba(140,100,40,.22)!important;box-shadow:0 1px 2px rgba(60,30,0,.08),0 4px 12px rgba(120,80,20,.10)!important;
 -webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);font-size:0!important;line-height:1;transition:transform .12s ease,background .12s ease;vertical-align:middle}
button.xb:active{transform:scale(.92);background:rgba(255,245,225,.95)!important}
button.xb.xbl{width:auto!important;border-radius:999px!important;padding:0 14px 0 9px!important;font-size:.9rem!important;font-weight:650}
button.xb.xbl span{font-size:.9rem}
button.xb svg,.fnd-ib svg.xi,.skl-ib svg.xi{display:block;flex:none}
.fnd-ib svg.xi,.skl-ib svg.xi{width:18px;height:18px}
/* b534: full chant, where you stopped */
.fc2v.fc2here{outline:2.5px solid #e0a020;outline-offset:3px;border-radius:14px;position:relative}
.fc2v.fc2here::before{content:"📍 You stopped here";position:absolute;top:-13px;left:12px;background:#e0a020;color:#3a2206;font-size:.72rem;font-weight:800;padding:2px 9px;border-radius:999px;z-index:2}
/* b534: sankalpa two wide choices */
.ska-g button.ska-w{grid-column:1/-1;flex-wrap:wrap;line-height:1.25;padding:9px 10px}
.ska-g button.ska-w small{flex-basis:100%;font-size:.78rem;opacity:.75;font-weight:500}
.fnd-sk.sk-sty>.sty-deco::after{content:"";position:absolute;inset:0;background:linear-gradient(color-mix(in srgb,var(--tab,#000) 62%,transparent),color-mix(in srgb,var(--tab,#000) 30%,transparent) 45%,transparent 80%)}
/* b534: sankalpa + done screens follow the Parayanam screen style */
.fnd-sk.sk-sty>.sty-deco{position:fixed}
.fnd-sk.sk-sty>*:not(.sty-deco):not(.fnm-bg):not(.fnd-sh):not(.fnd-qk){position:relative;z-index:1}
.fnd-sk.sk-sty .fnd-skb>h2,.fnd-sk.sk-sty .fnd-skd,.fnd-sk.sk-sty .fnd-skt,.fnd-sk.sk-sty .fnd-skc,.fnd-sk.sk-sty .fnd-tt{text-shadow:0 1px 8px color-mix(in srgb,var(--tab,#000) 55%,transparent)}
.fnd-sk.sk-sty .fnd-skb>h2{color:var(--acc)}
.fnd-sk.sk-sty .ska-card{background:color-mix(in srgb,var(--card,#fffcf3) 94%,transparent);border-color:var(--cardb,#f0d58a)}
.fnd-sk.sk-sty .ska-g button{border-color:var(--cardb,#efd48c)}
.fnd-sk.sk-sty .ska-g button[aria-pressed=true],.fnd-sk.sk-sty .ska-go,.fnd-sk.sk-sty .fnd-skgo{background:var(--gold)!important;border-color:transparent!important;color:var(--goldfg)!important;text-shadow:none}
.fnd-sk.sk-sty .ska-go{box-shadow:0 6px 18px rgba(0,0,0,.25)}
.fnd-sk.sk-sty .ska-row button,.fnd-sk.sk-sty .fnd-sk2{background:color-mix(in srgb,var(--card,#fffaf0) 92%,transparent);border-color:var(--cardb,#e9c86a)}
</style>"""
i = s.find('</style>'); s = s[:i] + CSS + s[i + len('</style>'):]
rep("var APPV=533", "var APPV=534")
open(f, 'w', encoding='utf-8').write(s); print('ok')
