#!/usr/bin/env python3
# Build 570 (owner, 9 Dec 2026 evening): Today's name as a slim moving strip at the top in 3 languages,
# names from your own verses (or all 1000, or hidden); Parayanam pill one line; done rows on Today
# compact (✓ 81–85); verse box: single gold border (no double line).
import sys
P = sys.argv[1] if len(sys.argv) > 1 else 'index-dev.html'
s = open(P, encoding='utf8').read()
def rep(old, new, n=1):
    global s
    c = s.count(old)
    if c != n: sys.exit('expected %d, found %d: %r' % (n, c, old[:90]))
    s = s.replace(old, new)

# 1. verse box: one gold border only
rep("box-shadow:inset 0 0 0 4px #fffdf6,inset 0 0 0 5.5px #ead39a,0 4px 14px rgba(120,80,20,.1)!important;padding:14px 12px!important}",
    "box-shadow:0 3px 12px rgba(120,80,20,.08)!important;padding:14px 12px!important}")

# 2. Today's name: pool + strip
i = s.index("function tdName(){")
j = s.index("function satSoon(){")
s = s[:i] + r"""function tdnPool(){var L=tdNameList();if(S.tdnSrc==='all')return L;var my=(S.learned||[]).slice();if(!my.length){var nx=(S.pos||0)+1;if(nx>108)nx=1;my=[nx]}var o=L.filter(function(x){return my.indexOf(x[0])>=0});return o.length?o:L}
function tdnPick(){var L=tdnPool();if(!L.length)return null;var d=Math.floor((pd(tdy())-new Date(2026,0,1))/864e5);return L[((d%L.length)+L.length)%L.length]}
function tdnTe(t){try{return toTe(t)}catch(e){return t}}
function tdName(){try{if(!S.setupDone||S.tdnOff)return '';var x=tdnPick();if(!x)return '';var w=x[1],seg='<span class="tdnt-s"><b class="sa">'+w[0]+'</b> <em>'+w[1]+'</em> · '+w[2]+'</span><i>✦</i><span class="tdnt-s"><b class="te">'+tdnTe(w[0])+'</b> · '+(w[3]||w[2])+'</span><i>✦</i><span class="tdnt-s"><b class="sa">'+w[0]+'</b> · '+(w[4]||w[2])+'</span><i>✦</i>';
 return '<div class="tdnt notr" role="button" data-act="tdnsh" aria-label="Today’s name: '+w[1]+'"><span class="tdnt-l">🪷<small>Today’s<br>name</small></span><div class="tdnt-w"><div class="tdnt-r">'+seg+seg+'</div></div></div>'}catch(e){return ''}}
function tdnSh(){if(!window.TDNS)return '';var x=tdnPick();if(!x)return '';var w=x[1],src=S.tdnSrc==='all'?'all':'my';
 return '<div class="dmsh-bg" data-act="tdnsh"></div><div class="l1sh tdnsh notr"><div class="l1h"><b>🪷 Today’s name</b><button data-act="tdnsh">Done</button></div>'
 +'<div class="tdns-n"><b class="sa">'+w[0]+'</b><b class="te">'+tdnTe(w[0])+'</b><span>'+w[1]+'</span></div>'
 +'<div class="tdns-m"><p><small>English</small>'+w[2]+'</p>'+(w[3]?'<p><small>తెలుగు</small>'+w[3]+'</p>':'')+(w[4]?'<p><small>हिन्दी</small>'+w[4]+'</p>':'')+'</div>'
 +'<button class="tdns-v" data-act="vcard" data-v="'+x[0]+'">Open verse '+x[0]+' ›</button>'
 +'<div class="l1l">NAMES FROM</div><div class="l1seg"><button data-act="tdnsrc" data-v="my" aria-pressed="'+(src==='my')+'">My verses</button><button data-act="tdnsrc" data-v="all" aria-pressed="'+(src==='all')+'">All 1000 names</button></div>'
 +'<div class="l1n">'+(src==='my'?'A new name each day, only from verses you have learned (or the verse you are learning now).':'A new name each day, in order through all the names.')+'</div>'
 +'<button class="tdns-x" data-act="tdnoff">Hide Today’s name</button><div class="l1n">You can turn it back on in You › Language &amp; display.</div></div>'}
function tdnSet(){var on=!S.tdnOff;return '<h2>Today’s name</h2><div class="mute" style="margin:-4px 0 6px">A slim moving line at the top of Today: one name of the Lord each day, in Sanskrit, Telugu and Hindi.</div><div class="chips">'+[['1','Show'],['0','Hide']].map(function(z){return '<button class="chip" data-act="tdnon" data-v="'+z[0]+'" aria-pressed="'+((z[0]==='1')===on)+'">'+z[1]+'</button>'}).join('')+'</div><div class="chips">'+[['my','From my verses'],['all','All 1000 names']].map(function(z){return '<button class="chip" data-act="tdnsrc" data-v="'+z[0]+'" aria-pressed="'+((S.tdnSrc==='all'?'all':'my')===z[0])+'">'+z[1]+'</button>'}).join('')+'</div>'}
""" + s[j:]

# 3. place the strip at the very top of Today
rep("b=satSoon()?ban+bigHome(P)+tdName()+P.NOTE:bigHome(P)+tdName()+P.NOTE+ban;",
    "b=tdName()+(satSoon()?ban+bigHome(P)+P.NOTE:bigHome(P)+P.NOTE+ban);")

# 4. sheet + actions + setting
rep("pl1LangSh()+(RDOPEN?rdSheet():'')", "pl1LangSh()+tdnSh()+(RDOPEN?rdSheet():'')")
rep(" else if(a==='pl1lang'){window.PL1LS=!window.PL1LS;render()}",
    " else if(a==='pl1lang'){window.PL1LS=!window.PL1LS;render()}"
    " else if(a==='tdnsh'){window.TDNS=!window.TDNS;render()}"
    " else if(a==='tdnsrc'){S.tdnSrc=v==='all'?'all':'my';sv();render()}"
    " else if(a==='tdnoff'){S.tdnOff=1;window.TDNS=false;sv();render()}"
    " else if(a==='tdnon'){S.tdnOff=v==='1'?0:1;sv();render()}")
rep("return lpSet()+apscSet()+", "return lpSet()+apscSet()+tdnSet()+")
# vcard from the sheet closes the sheet first
rep("if(a==='vcard'){RVM.sheet=+v;", "if(a==='vcard'){window.TDNS=false;RVM.sheet=+v;")

# 5. done rows compact: all done -> one chip "✓ 81–85"; otherwise up to 3 chips + "+N"
rep("function tckChips(L){var more=L.length>5?L.length-4:0;",
    "function tckChips(L){if(L.length>2&&L.every(function(c){return c.ok})){var ns=L.map(function(c){return +(c.d||c.n)}),run=ns.every(function(n,k){return !k||n===ns[k-1]+1}),rc=L.some(function(c){return c.rec});return '<i class=\"ok\">✓ '+(run&&!isNaN(ns[0])?ns[0]+'–'+ns[ns.length-1]:L.length+' verses')+(rc?' 🎙':'')+'</i>'}var more=L.length>4?L.length-3:0;")
rep("if(more)L=L.slice(0,4);return L.map(", "if(more)L=L.slice(0,3);return L.map(")

css = (r"""/* b570 */ .tdnt{display:flex;align-items:center;gap:8px;margin:0 0 8px;padding:5px 10px 5px 8px;border-radius:999px;background:linear-gradient(90deg,#0f5f5c,#127371);border:1.5px solid #d9a62e;box-shadow:0 2px 8px rgba(15,80,80,.18);cursor:pointer;overflow:hidden}
.tdnt-l{display:flex;align-items:center;gap:4px;flex:0 0 auto;color:#f3d27a;font-size:1rem;padding-right:8px;border-right:1px solid rgba(243,210,122,.45)}.tdnt-l small{font:800 .58rem/1.05 system-ui,sans-serif;letter-spacing:.03em;text-transform:uppercase}
.tdnt-w{flex:1;overflow:hidden;-webkit-mask-image:linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent);mask-image:linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent)}
.tdnt-r{display:inline-flex;white-space:nowrap;align-items:center;animation:tdnmq 42s linear infinite;will-change:transform}.tdnt:active .tdnt-r{animation-play-state:paused}
.tdnt-s{color:#f6f1e3;font-size:.86rem}.tdnt-s b{color:#ffd97a;font-size:1.05rem;font-weight:700;margin-right:2px}.tdnt-s em{color:#bfe6df;font-style:normal;font-weight:700;font-size:.8rem}.tdnt-r>i{color:#d9a62e;font-style:normal;margin:0 14px;font-size:.7rem}
@keyframes tdnmq{from{transform:translateX(0)}to{transform:translateX(-50%)}}
@media (prefers-reduced-motion:reduce){.tdnt-r{animation:none}.tdnt-w{overflow-x:auto}}
.tdns-n{text-align:center;margin:6px 0 4px}.tdns-n b{display:block;color:#7a1f1f;font-size:1.7rem;line-height:1.3}.tdns-n b.te{font-size:1.35rem;color:#8a3a1a}.tdns-n span{display:block;color:#0f6b6b;font-weight:800;margin-top:2px}
.tdns-m p{margin:6px 0;padding:8px 10px;background:#fffaf0;border:1px solid #ecd9a8;border-radius:12px;color:#3f3020;font-size:.92rem}.tdns-m small{display:block;font:800 .62rem system-ui,sans-serif;color:#9a7b4a;letter-spacing:.05em;text-transform:uppercase}
.tdns-v{display:block;width:100%;margin:8px 0 4px;padding:10px;border:0;border-radius:999px;background:#0f6b6b;color:#fff;font:700 .92rem system-ui,sans-serif}
.tdns-x{display:block;margin:12px auto 0;border:0;background:none;color:#8a4a2a;text-decoration:underline;font:600 .85rem system-ui,sans-serif}
.tdnsh{max-height:86vh;overflow:auto}
html body #app .satsl{margin:0 0 8px}html body #app .satsl-b{padding:5px 12px!important;font-size:.84rem!important;min-height:0!important;animation:satglow 2.4s ease-in-out 3}html body #app .satsl-b>span:nth-child(2){white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}html body #app .satsl-b>span:nth-child(2) *{display:inline!important}html body #app .satsl-t{white-space:nowrap;font-size:.78rem}html body #app .satsl-x{width:30px!important;height:30px!important;min-height:0!important;align-self:center}
@keyframes satglow{0%,100%{box-shadow:0 0 0 0 rgba(217,166,46,0)}50%{box-shadow:0 0 0 5px rgba(217,166,46,.35)}}
.tck-c{flex-wrap:nowrap!important;overflow:hidden}.tck-c i{white-space:nowrap}
""" + "/* b569 */")
rep("/* b569 */", css)
rep("var APPV=569,", "var APPV=570,")
open(P, 'w', encoding='utf8').write(s); print('ok')
