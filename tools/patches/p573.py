#!/usr/bin/env python3
# Build 573 (owner, 10 Dec 2026): Guru Dev only.
# - Revise: Today's revision chips and Go smaller; Browse all 108: status tiles, range chips and number tiles smaller.
# - Practice / revision / single-verse verse box: one clean gold border (no halo ring), teal title ribbon without
#   rings (like the Parayanam ribbon), current-line highlight is a soft colour only (no lines round it).
# - Read this aloud label: bright saffron pill with white text.
# - rowFit(): Read aloud shrinks step by step until it takes at most 4 rows (2 for one line); the verse script is set
#   to the same size and also kept to at most 4 rows.
# - Read on my own: ✕ in the sticky bar; "Chant 2 times" tags on any piece that repeats; Tip and Meaning under each
#   of the 108 verses (Tip opens inline; Meaning opens the meaning page and ✕ there comes back to the same verse).
import sys
P = sys.argv[1] if len(sys.argv) > 1 else 'index-dev.html'
s = open(P, encoding='utf8').read()
def rep(old, new, n=1):
    global s
    c = s.count(old)
    if c != n: sys.exit('expected %d, found %d: %r' % (n, c, old[:90]))
    s = s.replace(old, new)

rep("APPV=572,", "APPV=573,")

H = "html:not(#z1):not(#z2):not(#z3):not(#z4):not(#z5):not(#z6) body"
css = """<style id="b573">
/* b573 Revise: smaller today chips and Go */
H .rvxc{gap:6px!important}
H .rvxc button{min-width:40px!important;height:34px!important;font-size:.95rem!important;border-radius:10px!important;padding:0 6px!important}
H .rvxgo{font-size:.9rem!important;padding:8px 15px!important}
/* b573 Browse all 108: smaller */
H .mvkey button{padding:6px 10px!important;font-size:.82rem!important;min-height:0!important;border-radius:11px!important}
H .mvkey button em{font-size:.85rem!important}
H .mvrng button{padding:4px 10px!important;font-size:.76rem!important}
H .mvg{gap:6px!important}
H .mvg button{height:36px!important;font-size:.86rem!important;border-radius:10px!important}
H .mvg button small{font-size:.55rem!important;line-height:1!important}
/* b573 verse box: one clean border, no rings */
H .rpsheet .rpverse{border:2px solid #d2a440!important;box-shadow:0 3px 10px rgba(120,80,20,.08)!important;overflow-x:clip}
H .rpsheet .g7-lbl{background:linear-gradient(180deg,#167168,#0f5a53)!important;color:#fff!important;border:0!important;box-shadow:0 2px 6px rgba(15,70,64,.25)!important}
H .rpsheet .g7-lbl b{color:#fff!important}
H .rpsheet .g7-lbl .g7-vn{color:#ffd98a!important;font-style:normal}
H .rpsheet .rpverse .ln.lcur,H .rpsheet .rpverse.s0 .ln.l1,H .rpsheet .rpverse.s1 .ln.l2{box-shadow:none!important;border:0!important;outline:0!important;background:rgba(255,214,120,.30)!important;border-radius:10px!important}
H .rpsheet{overflow-x:clip;padding-left:10px!important;padding-right:10px!important}
H .rpsheet .rpverse{padding-left:8px!important;padding-right:8px!important}
/* b573 Read this aloud: bright pill */
H :is(.prb.big2,:is(.sa,.te,.enb)+.prb,.dfirst>.prb)::before{color:#fff!important;background:linear-gradient(180deg,#ffb238,#f2761a)!important;border:1.5px solid #ffe3a3!important;box-shadow:0 2px 6px rgba(226,110,20,.35)!important;text-shadow:0 1px 1px rgba(140,50,0,.35)!important;font-weight:800!important}
/* b573 Read on my own */
.scr-bar .scr-x{flex:none;width:34px;height:34px;border-radius:50%;border:1px solid #e2c27a;background:#fff;color:#5a3a12;font-size:1rem;font-weight:800;margin-left:2px}
.scr-ex{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 2px;font-size:.8rem}
.scr-ex button,.scr-ex .rptg{border:1px solid #ecdcb8;background:#fff8e8;color:#6b4a16;border-radius:999px;padding:3px 10px;font-weight:700;font-size:.78rem;line-height:1.4}
.scr-ex .scr-mn{background:#fdecef;border-color:#f3c9d2;color:#8a2440}
.scr-ex .rptg{background:#e7f3f1;border-color:#b9dcd6;color:#0f5f5a}
.scr-tip{background:#fffaf0;border:1px dashed #e2c27a;border-radius:10px;padding:7px 10px;margin:4px 0 2px;font-size:.85rem;line-height:1.45;color:#4a3a22}
</style>""".replace("H ", H + " ")
rep("</style>\n</head>", "</style>\n" + css + "\n</head>")

# rowFit after raFit
rep("try{raFit()}catch(e){}try{vsFit()}catch(e){}", "try{raFit()}catch(e){}try{rowFit()}catch(e){}try{vsFit()}catch(e){}")
js = r"""
/* b573 (owner): Read aloud in at most 4 rows (2 per line), big but not spread out; verse script the same size, also at most 4 rows */
function fitRows(el){var t=[];[].forEach.call(el.querySelectorAll('.wd,.lendw,.vw'),function(w){var r=w.getClientRects();for(var i=0;i<r.length;i++)if(r[i].height>6)t.push(r[i].bottom)});t.sort(function(a,b){return a-b});var c=0,last=-999;t.forEach(function(x){if(x-last>12){c++;last=x}});return c}
function rowFit(){var vw=Math.min(window.innerWidth||400,520);[].forEach.call(document.querySelectorAll('.rpsheet .rpverse'),function(rv){if(rv.closest('.recg,.dvsh,.dmsh'))return;var p=rv.querySelector(':scope>.prb');if(!p||!p.offsetHeight)return;rv.style.zoom='';
 var nl=p.querySelectorAll('.ln').length||1,lim=nl>1?4:2,ps=[].slice.call(p.querySelectorAll('.ln .pd'));if(!ps.length)return;
 var base=ps.map(function(e){return parseFloat(getComputedStyle(e).fontSize)||22}),mx=Math.max.apply(null,base),mn=Math.max(18,vw*.046),r=1;
 function set(L,B,f){L.forEach(function(e,i){e.style.setProperty('font-size',(B[i]*f).toFixed(1)+'px','important')})}
 for(var k=0;k<16&&fitRows(p)>lim&&mx*r>mn;k++){r=Math.max(mn/mx,r*.94);set(ps,base,r)}
 var sc=rv.querySelector(':scope>.sa,:scope>.te,:scope>.enb');if(!sc||rv.classList.contains('shdash'))return;var ss=[].slice.call(sc.querySelectorAll('.ln .pd'));if(!ss.length)return;
 var f=mx*r*(sc.classList.contains('enb')?1:1.12),sb=ss.map(function(){return f});set(ss,sb,1);var q=1;
 for(var k2=0;k2<12&&fitRows(sc)>lim&&f*q>15;k2++){q*=.94;set(ss,sb,q)}})}
"""
rep("/* b478 (owner): the whole Read aloud should be on the screen", js + "/* b478 (owner): the whole Read aloud should be on the screen")

# Read on my own
rep("""<button class="scr-p'+(SCRA.on?' on':'')+'" data-act="scrauto">'+(SCRA.on?'❚❚':'▶')+'<small>Auto</small></button></div>';""",
    """<button class="scr-p'+(SCRA.on?' on':'')+'" data-act="scrauto">'+(SCRA.on?'❚❚':'▶')+'<small>Auto</small></button><button class="scr-x" data-act="lpclose" aria-label="Close">✕</button></div>';""")
rep("""+'<div class="scr-t '+L.cls+'">'+L.lines.map(function(l){return '<div>'+ndn(l)+'</div>'}).join('')+'</div>'+(dl&&L.dl&&L.dl.length&&FCSC!=='en'?'<div class="scr-d">'+L.dl.map(function(q){return '<div>'+q+'</div>'}).join('')+'</div>':'')+'</div>'})});""",
    """+'<div class="scr-t '+L.cls+'">'+L.lines.map(function(l){return '<div>'+ndn(l)+'</div>'}).join('')+'</div>'+(dl&&L.dl&&L.dl.length&&FCSC!=='en'?'<div class="scr-d">'+L.dl.map(function(q){return '<div>'+q+'</div>'}).join('')+'</div>':'')+scrEx(k,vn?L.n:0)+'</div>'})});""")
rep("function scrLbl(k){", r"""var SCRTP={};
function scrEx(k,n){var rt=rptTxt(k,1),v=n?V[vIdx(n)]:null,tp=v&&v.tip?v.tip:'';if(!rt&&!n)return '';
 return '<div class="scr-ex notr">'+(rt?'<span class="rptg">'+rt+'</span>':'')+(tp?'<button data-act="scrtip" data-v="'+n+'">💡 Tip</button>':'')+(n?'<button class="scr-mn" data-act="mvopen" data-v="'+n+'">🪷 Meaning</button>':'')+'</div>'+(tp&&SCRTP[n]?'<div class="scr-tip">'+tp+'</div>':'')}
function scrLbl(k){""")
rep("else if(a==='mvopen'){if(LP==='needs'){NBK=LPBACK;LPBACK='needs'}",
    "else if(a==='mvopen'){if(LP==='needs'){NBK=LPBACK;LPBACK='needs'}if(LP==='scr'){scrStop();NBK=LPBACK;LPBACK='scr'}")
rep("if(LP==='mv'&&LPBACK==='needs'){LP='needs';LPBACK=NBK||'';NBK='';render(1);return}",
    "if(LP==='mv'&&LPBACK==='needs'){LP='needs';LPBACK=NBK||'';NBK='';render(1);return}if(LP==='mv'&&LPBACK==='scr'){LP='scr';LPBACK=NBK||'';NBK='';SCRGO='v108:'+MV;render(1);return}")
rep("else if(a==='lpclose'){", "else if(a==='scrtip'){SCRTP[v]=!SCRTP[v];render()}\n else if(a==='lpclose'){")
open(P, 'w', encoding='utf8').write(s); print('ok')
