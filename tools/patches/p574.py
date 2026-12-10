#!/usr/bin/env python3
# Build 574 (owner, 10 Dec 2026 4 pm): Guru Dev only. Practice/revision screens NOT touched (owner will pick a build to go back to).
# - Read on my own › अ sheet: "READ ALOUD IN" = the verse's own script (తెలుగు / हिन्दी / संस्कृत) | English | Hide.
#   Own option S.scrra (does not change Parayanam's setting).
# - Today's name: 3 styles in You › Language & display (S.tdnSty): Calm card (now, default) | Teal strip (Venu's design,
#   ‹ › to move between days, tap the dots to switch language) | On the picture (badge over the top picture).
import sys
P = sys.argv[1] if len(sys.argv) > 1 else 'index-dev.html'
s = open(P, encoding='utf8').read()
def rep(old, new, n=1):
    global s
    c = s.count(old)
    if c != n: sys.exit('expected %d, found %d: %r' % (n, c, old[:90]))
    s = s.replace(old, new)

rep("APPV=573,", "APPV=574,")

# ---- Read on my own: read-aloud script
rep("function fcDK(){return (S.rde&&(FCSC==='te'||FCSC==='hi'))?'en':FCSC}",
    "function fcDK(){if(window.SCRDKO)return SCRDKO;return (S.rde&&(FCSC==='te'||FCSC==='hi'))?'en':FCSC}")
rep("""  p[2].forEach(function(k){var L=fcLinesK(k);if(!L)return;""",
    """  p[2].forEach(function(k){window.SCRDKO=S.scrra==='en'?'en':null;var L;try{L=fcLinesK(k)}finally{window.SCRDKO=null}if(!L)return;""")
rep("""<div class="l1l">EASY DASH LINES</div><div class="l1seg"><button data-act="scrdl" data-v="1" aria-pressed="'+dl+'">Show</button><button data-act="scrdl" data-v="0" aria-pressed="'+!dl+'">Hide</button></div>""",
    """'+(FCSC==='en'?'':'<div class="l1l">READ ALOUD IN</div><div class="l1seg"><button data-act="scrra" data-v="n" aria-pressed="'+(dl&&S.scrra!=='en')+'">'+({te:'తెలుగు',hi:'हिन्दी',sa:'संस्कृत'}[FCSC]||'Same')+'</button><button data-act="scrra" data-v="en" aria-pressed="'+(dl&&S.scrra==='en')+'">English</button><button data-act="scrra" data-v="off" aria-pressed="'+!dl+'">Hide</button></div>')+'""")
rep("else if(a==='scrdl'){",
    "else if(a==='scrra'){var sk4=(scrTop()||{getAttribute:function(){return ''}}).getAttribute('data-sk');if(v==='off')S.scrdl='0';else{S.scrdl='1';if(v==='en')S.scrra='en';else delete S.scrra}sv();SCRGO=sk4;render()} else if(a==='scrdl'){")

# ---- Today's name styles
rep("function tdnPick(){var L=tdnPool();if(!L.length)return null;var d=Math.floor((pd(tdy())-new Date(2026,0,1))/864e5);",
    "var TDNOFF=0;function tdnPick(){var L=tdnPool();if(!L.length)return null;var d=Math.floor((pd(tdy())-new Date(2026,0,1))/864e5)+TDNOFF;")
rep("function tdName(){try{if(!S.setupDone||S.tdnOff)return '';var x=tdnPick();if(!x)return '';var w=x[1];",
    "function tdName(){try{if(!S.setupDone||S.tdnOff)return '';var x=tdnPick();if(!x)return '';var w=x[1];if(S.tdnSty==='a')return tdnA(x);if(S.tdnSty==='b')return tdnB(x);")
rep("function tdnSet(){", r"""/* b574 (owner): Today's name styles to try */
function tdnA(x){var w=x[1],li=+(S.tdnL||0)%3,nm=li===1?tdnTe(w[0]):w[0],mn=li===1?(w[3]||w[2]):li===2?(w[4]||w[2]):w[2],dl=li===0?w[1]:'';
 return '<div class="tdnA notr"><button class="tdnA-ar" data-act="tdnmv" data-v="-1" aria-label="Previous name">‹</button><div class="tdnA-b" role="button" data-act="tdnsh"><span class="tdnA-i">🪷</span><div class="tdnA-t"><small>'+(TDNOFF?(TDNOFF<0?'Earlier name':'Coming name'):'Today’s name')+'</small><div class="tdnA-n"><b class="'+(li===1?'te':'sa')+'">'+nm+'</b>'+(dl?'<em>'+dl+'</em>':'')+'</div><div class="tdnA-m">'+mn+'</div></div></div><button class="tdnA-ar" data-act="tdnmv" data-v="1" aria-label="Next name">›</button><button class="tdnA-d" data-act="tdnlang" aria-label="Change language">'+[0,1,2].map(function(i){return '<i'+(i===li?' class="on"':'')+'></i>'}).join('')+'<span>'+['EN','తె','हि'][li]+'</span></button></div>'}
function tdnB(x){var w=x[1];return '<div class="tdnB notr" role="button" data-act="tdnsh"><small>Today’s name</small><b class="sa">'+w[0]+'</b><em>'+w[1]+'</em><span>'+w[2]+'</span></div>'}
function tdnSet(){""")
rep("""[['my','From my verses'],['all','All 1000 names']].map(function(z){return '<button class="chip" data-act="tdnsrc" data-v="'+z[0]+'" aria-pressed="'+((S.tdnSrc==='all'?'all':'my')===z[0])+'">'+z[1]+'</button>'}).join('')+'</div>'}""",
    """[['my','From my verses'],['all','All 1000 names']].map(function(z){return '<button class="chip" data-act="tdnsrc" data-v="'+z[0]+'" aria-pressed="'+((S.tdnSrc==='all'?'all':'my')===z[0])+'">'+z[1]+'</button>'}).join('')+'</div><div class="mute" style="margin:8px 0 4px">Style to try</div><div class="chips">'+[['c','Calm card'],['a','Teal strip'],['b','On the picture']].map(function(z){return '<button class="chip" data-act="tdnsty" data-v="'+z[0]+'" aria-pressed="'+((S.tdnSty||'c')===z[0])+'">'+z[1]+'</button>'}).join('')+'</div>'}""")
rep("else if(a==='tdnsrc'){",
    "else if(a==='tdnsty'){if(v==='c')delete S.tdnSty;else S.tdnSty=v;sv();render()} else if(a==='tdnmv'){TDNOFF=Math.max(-30,Math.min(30,TDNOFF+(+v)));render()} else if(a==='tdnlang'){S.tdnL=((+(S.tdnL||0))+1)%3;sv();render()} else if(a==='tdnsrc'){")

css = """<style id="b574">
.tdnA{position:relative;display:flex;align-items:center;gap:6px;margin:0 0 4px;padding:8px 6px 14px;border-radius:16px;background:linear-gradient(100deg,#0f5f5a 0%,#167168 45%,#b8862b 100%);border:1.5px solid #e7c06a;box-shadow:0 3px 10px rgba(15,70,64,.25);color:#fff}
.tdnA-ar{flex:none;width:30px;height:30px;border-radius:50%;border:0;background:rgba(255,255,255,.18);color:#ffe7a8;font-size:1.15rem;font-weight:800;line-height:1}
.tdnA-b{flex:1;min-width:0;display:flex;align-items:center;gap:8px;cursor:pointer}
.tdnA-i{flex:none;width:36px;height:36px;border-radius:50%;background:#fff8e6;display:flex;align-items:center;justify-content:center;font-size:1.2rem}
.tdnA-t{min-width:0}
.tdnA-t small{display:block;font:800 .6rem/1.1 system-ui,sans-serif;letter-spacing:.09em;text-transform:uppercase;color:#ffe2a0}
.tdnA-n{display:flex;align-items:baseline;gap:6px;white-space:nowrap;overflow:hidden}
.tdnA-n b{color:#fff;font-size:1.18rem;font-weight:700}
.tdnA-n em{font-style:normal;color:#ffe2a0;font-weight:800;font-size:.86rem}
.tdnA-m{font-size:.82rem;color:#f4ecd8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tdnA-d{position:absolute;left:50%;bottom:-10px;transform:translateX(-50%);display:flex;align-items:center;gap:4px;background:#fff8e6;border:1px solid #e2c27a;border-radius:999px;padding:2px 9px;font:800 .62rem system-ui,sans-serif;color:#6b4a16}
.tdnA-d i{width:5px;height:5px;border-radius:50%;background:#e2c27a;display:inline-block}
.tdnA-d i.on{background:#0f5f5a;width:12px;border-radius:3px}
.tdnB{position:absolute;z-index:6;right:22px;top:var(--tdnBt,200px);width:96px;background:#fffaf0;border:1.5px solid #e2c27a;border-radius:14px;padding:6px 4px;text-align:center;box-shadow:0 3px 8px rgba(0,0,0,.2);cursor:pointer}
.tdnB small{display:block;font:800 .52rem system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#a0782a}
.tdnB b{display:block;font-size:1.2rem;color:#7a1a1a;line-height:1.2}
.tdnB em{display:block;font-style:normal;font-weight:800;font-size:.74rem;color:#0f5f5a}
.tdnB span{display:block;font-size:.64rem;color:#5a4a36;line-height:1.25}
</style>"""
rep("</style>\n<style id=\"b573\">", "</style>\n" + css + "\n<style id=\"b573\">")
rep("try{raFit()}catch(e){}try{rowFit()}catch(e){}", "try{raFit()}catch(e){}try{rowFit()}catch(e){}try{tdnBPos()}catch(e){}")
rep("function tdnB(x){", "function tdnBPos(){var b=document.querySelector('.tdnB'),h=document.querySelector('.dh-t');if(!b)return;if(!h){b.style.display='none';return}b.style.display='';b.style.top=Math.round(h.getBoundingClientRect().top+(window.scrollY||0)+2)+'px'}\nfunction tdnB(x){")
open(P, 'w', encoding='utf8').write(s); print('ok')
