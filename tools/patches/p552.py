#!/usr/bin/env python3
# Build 552: Parayanam screen tidy from owner's iPhone screenshots (voice, 8 Dec 2026).
# 1 Title "Vishnu Sahasranamam" bolder, and also shown (slim) in full screen.
# 2 Verse label ("Sahasranama · verse 61") bigger.
# 3 Start: the oval toast is replaced by a bar that slides up from the bottom with a real "Start again" button.
# 4 Speaker lines (Arjuna uvāca, Pārvatī uvāca, Brahmā uvāca, Bhagavān uvāca ...) bold, bigger, highlighted pill.
import sys
P = sys.argv[1] if len(sys.argv) > 1 else 'index-dev.html'
s = open(P, encoding='utf8').read()
def rep(old, new, n=1):
    global s
    c = s.count(old)
    if c != n:
        sys.exit('expected %d, found %d: %r' % (n, c, old[:80]))
    s = s.replace(old, new)

# 1b: title in full screen
rep("+'<div class=\"sty-hd sty-fh\"><button class=\"fnd-ib\" data-act=\"fcfull\" aria-label=\"Leave full screen\">⤡</button>'+fcStyChip(I,pz,nm)+'<button class=\"fnd-ib\" data-act=\"fcds\" data-v=\"set\" aria-label=\"Settings\">⚙︎</button></div>'",
    "+'<div class=\"sty-hd sty-fh\"><button class=\"fnd-ib\" data-act=\"fcfull\" aria-label=\"Leave full screen\">⤡</button>'+fcStyChip(I,pz,nm)+'<button class=\"fnd-ib\" data-act=\"fcds\" data-v=\"set\" aria-label=\"Settings\">⚙︎</button></div>'+'<div class=\"sty-nm sty-fnm\">'+fcStyNm(k)+'</div>'")

# 4b: speaker also in Book view
rep("'<div class=\"fc2v fnd-bv'+(k===I.k?' cur':'')+'\" data-fck=\"'+k+'\"><span class=\"fnd-cd\">'+fcCode(k)+'</span>'",
    "'<div class=\"fc2v fnd-bv'+(k===I.k?' cur':'')+'\" data-fck=\"'+k+'\"><span class=\"fnd-cd\">'+fcCode(k)+'</span>'+(L.sp?'<div class=\"fnv-sp\">'+L.sp+'</div>':'')")

# 3: Start slide-up bar
old_start = s[s.index("else if(a==='fcstart'){"):]
old_start = old_start[:old_start.index("\n")]
new_start = ("else if(a==='fcstart'){if(!(FCA.one&&FULL&&FCA.k))return;var nw=Date.now(),pm=S.fcsc==='p';"
 "if(!FCSTT||nw-FCSTT>5000){FCSTT=nw;fcSlide('↺','Go back to the start?',pm?'Of this part':'Of the whole chant','Start again',fcStartGo);return}fcStartGo()}")
s = s.replace(old_start, new_start)
rep("function g4Toast(t){",
 "function fcStartGo(){FCSTT=0;fcSlideX();if(!(FCA.one&&FULL&&FCA.k))return;var pm=S.fcsc==='p',pt=FCA.k.split(':')[0].replace(/^r/,''),aks=Object.keys(FULL),sk=pm?aks.filter(function(k){return k.split(':')[0]===pt})[0]:(FCA.whole&&FCA.keys&&FCA.keys.length?FCA.keys[0]:aks[0]);if(!sk)return;if(pm)FCA.part=pt;FCA.rb='';FCA.rp=0;FCA.hold=false;fcOnePlay(sk);fcSlide('✓','Starting from the beginning','','',null,1800)}\n"
 "/* b552: slide-up bar (replaces the oval toast on the Parayanam Start button) */\nvar FCSLT=0;\n"
 "function fcSlideX(){clearTimeout(FCSLT);var d=document.getElementById('fcsl');if(d){d.classList.remove('on');setTimeout(function(){if(d.parentNode&&!d.classList.contains('on'))d.parentNode.removeChild(d)},450)}}\n"
 "function fcSlide(ic,t,sub,btn,fn,ms){try{clearTimeout(FCSLT);var d=document.getElementById('fcsl');if(!d){d=document.createElement('div');d.id='fcsl';d.setAttribute('role','status');document.body.appendChild(d)}"
 "d.innerHTML='<i>'+ic+'</i><span><b>'+t+'</b>'+(sub?'<small>'+sub+'</small>':'')+'</span>'+(btn?'<button class=\"go\">'+btn+'</button><button class=\"x\" aria-label=\"Close\">✕</button>':'');"
 "if(btn){d.querySelector('.go').onclick=function(e){e.stopPropagation();fn&&fn()};d.querySelector('.x').onclick=function(e){e.stopPropagation();FCSTT=0;fcSlideX()}}"
 "d.classList.toggle('sm',!btn);void d.offsetWidth;d.classList.add('on');FCSLT=setTimeout(function(){FCSTT=0;fcSlideX()},ms||5000)}catch(e){}}\n"
 "function g4Toast(t){")

css = (
"/* b552 */ "
# 1 title
"html body .sty-nm .gt{font-size:1.22rem!important;font-weight:900!important;letter-spacing:.06em;filter:drop-shadow(0 1px 0 rgba(0,0,0,.55)) drop-shadow(0 0 5px rgba(0,0,0,.3))!important;-webkit-text-stroke:.3px rgba(0,0,0,.25)}"
"html body .sty-nm .gt.dv{font-size:1.25rem!important}html body .sty-nm{min-height:28px}html body .sty-nm .ln{height:2px}html body .sty-nm .dm{width:8px;height:8px}"
"html body .sty-fnm{margin-top:2px!important;min-height:22px!important;gap:8px}html body .sty-fnm .gt{font-size:1.05rem!important}html body .sty-fnm .ln{flex-basis:30px}html body .sty-fnm small{display:none}"
# 2 verse label
"html body .fnd.sty .fnd-c.big>.fnd-no{font-size:1rem!important}"
"html body .fnd.sty.hd-h1 .fnd-c.big>.fnd-no{font-size:1.08rem!important}"
"html body .fnd.sty.hd-h2 .fnd-c.big>.fnd-no,html body .fnd.sty.hd-h3 .fnd-c.big>.fnd-no,html body .fnd.sty.hd-h4 .fnd-c.big>.fnd-no{font-size:1.04rem!important;padding:6px 20px!important;max-width:84%}"
"html body .fnd.sty.hd-h3 .fnd-c.big>.fnd-no::before,html body .fnd.sty.hd-h3 .fnd-c.big>.fnd-no::after{top:8px;bottom:-7px}"
"html body .fnd:not(.sty) .fnd-no{font-size:.95rem}"
# 4 speaker
"html body .fnv-sp,html body .fc2sp{display:block;width:max-content;max-width:94%;margin:6px auto 8px!important;padding:5px 16px;border-radius:999px;background:linear-gradient(180deg,#fff3dc,#ffe3b3);border:1.5px solid #e0a43a;color:#9a3412!important;font-weight:900!important;font-size:1.06rem!important;letter-spacing:.02em;text-align:center;box-shadow:0 2px 6px rgba(154,52,18,.15);align-self:center}"
"html body .fnv-sp::before,html body .fc2sp::before{content:'🗣 ';font-weight:400}"
"html body .fnd-bv .fnv-sp{margin:4px auto 6px!important}"
# 3 slide bar
"#fcsl{position:fixed;left:12px;right:12px;bottom:calc(env(safe-area-inset-bottom,0px) + 12px);max-width:480px;margin:0 auto;z-index:120;display:flex;align-items:center;gap:10px;background:#fffaf0;color:#3a2a18;border:2px solid #e0b64a;border-radius:18px;padding:10px 10px 10px 12px;box-shadow:0 -6px 26px rgba(0,0,0,.28);transform:translateY(140%);opacity:0;transition:transform .42s cubic-bezier(.2,.9,.3,1.12),opacity .3s;font-size:.95rem;line-height:1.25}"
"#fcsl.on{transform:none;opacity:1}"
"#fcsl>i{flex:none;display:flex;align-items:center;justify-content:center;width:40px;height:40px;border-radius:50%;background:#1f2b5e;color:#f0c24b;border:2px solid #e0b64a;font-style:normal;font-weight:800;font-size:1.2rem}"
"#fcsl>span{flex:1;min-width:0}#fcsl b{display:block;color:#7a1f1f;font-size:1rem}#fcsl small{display:block;color:#7a6548;font-size:.8rem;margin-top:1px}"
"#fcsl .go{flex:none;border:0;border-radius:12px;padding:10px 14px;font:inherit;font-weight:800;background:#1f2b5e;color:#fff;white-space:nowrap}"
"#fcsl .x{flex:none;border:0;background:none;color:#8a6a3a;font-size:1.05rem;padding:8px 6px}"
"#fcsl.sm{justify-content:center;max-width:320px}#fcsl.sm>i{width:30px;height:30px;font-size:.95rem;background:#2f7d4f;color:#fff}#fcsl.sm>span{flex:none}\n/* b551 */")
rep("/* b551 */", css)

rep("var APPV=551,", "var APPV=552,")
open(P, 'w', encoding='utf8').write(s)
print('ok')
