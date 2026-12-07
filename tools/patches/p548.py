# Build 548 (Guru Dev, owner said OK to the v2 mock-ups)
# 1 Progress tile "🦚 Peacock feather" (ribst 'fea'): small ivory tile, feather fills with colour by % learned. One-time switch for users on Glass.
# 2 My progress window: style-coloured header with feather, gold border, flute/conch/chakra icons, flute-style bar with a feather at the tip, narrower.
# 3 Week: bamboo flute with 7 holes (done = gold) and a feather.
# 4 Swadhyayam on Today: style-coloured card with Om badge, gold border, soft feather.
import sys
p='index-dev.html';s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a)
    if c!=n: sys.exit('count %d for %r'%(c,a[:70]))
    s=s.replace(a,b)
rep('var APPV=547','var APPV=548')
rep("RIBST=[['sc','🐚 Shankha & chakra'],","RIBST=[['fea','🦚 Peacock feather'],['sc','🐚 Shankha & chakra'],")
rep("  if(st==='gl')return hint+B+",
    "   if(st==='fea')return hint+B+'<span class=\"fea\" style=\"--p:'+pc+'\"><img class=\"g\" src=\"art/sty/sym/fea.webp\" alt=\"\"><img class=\"c\" src=\"art/sty/sym/fea.webp\" alt=\"\"></span><small class=\"fp\">'+pc+'%</small><b class=\"fn\">'+L+'<i>of '+TOTAL+'</i></b><span class=\"fd\">'+day+'</span></button>';\n   if(st==='gl')return hint+B+")
# one-time: Glass users move to the feather (owner's choice); they can switch back in settings
rep("function ribSt(){var v=S.ribst||'sc';","function ribSt(){if(!S.feaMv){S.feaMv=1;if(S.ribst==='gl'){S.ribst='fea'}try{sv()}catch(e){}}var v=S.ribst||'sc';")
css="""/* b548 peacock feather tile */
#app .rb2.rb-fea{width:66px;padding:5px 4px 6px;border-radius:16px;background:linear-gradient(180deg,#fffaf0,#f6ead0);border:2px solid #d9a62e;box-shadow:0 5px 14px rgba(0,0,0,.22),inset 0 0 0 3px #fffaf0,inset 0 0 0 4px color-mix(in srgb,var(--as-deep,#0D4747) 35%,transparent);display:flex;flex-direction:column;align-items:center;gap:1px;color:var(--as-deep,#0D4747);line-height:1.05}
#app .rb-fea .fea{position:relative;display:block;width:30px;height:44px}
#app .rb-fea .fea img{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:contain}
#app .rb-fea .fea img.g{filter:grayscale(1) opacity(.3)}
#app .rb-fea .fea img.c{clip-path:inset(calc(100% - var(--p)*1%) 0 0 0)}
#app .rb-fea .fp{font-size:.62rem;font-weight:800;color:#a8730f}
#app .rb-fea .fn{font-size:1.05rem;font-weight:800;color:#7a1d10;display:flex;flex-direction:column;align-items:center}
#app .rb-fea .fn i{font-style:normal;font-size:.58rem;font-weight:600;color:#5a4a36}
#app .rb-fea .fd{font-size:.66rem;font-weight:800;color:var(--as-deep,#0D4747)}
/* b548 My progress window */
.sdrw.dts{width:214px!important;background:#fffaf0!important;border:2.5px solid #d9a62e!important;border-right:0!important;border-radius:18px 0 0 18px!important;box-shadow:0 14px 40px rgba(0,0,0,.3)!important;gap:6px!important;padding:0 0 8px!important;overflow-x:hidden}
.sdrw .sdrw-h{background:linear-gradient(120deg,var(--as-deep,#0D4747),color-mix(in srgb,var(--as-deep,#0D4747) 75%,#fff))!important;border-bottom:2px solid #d9a62e;padding:8px 10px!important;margin:0!important}
.sdrw .sdrw-h b{color:#f2d27a!important;font-size:1rem!important;display:flex;align-items:center;gap:6px}
.sdrw .sdrw-h b::before{content:'';width:20px;height:20px;background:url(art/sty/sym/fea.webp) center/contain no-repeat}
.sdrw .sdrw-h .chip{background:rgba(255,250,240,.15)!important;color:#fff!important;border:1.5px solid #d9a62e!important;min-height:0!important;padding:3px 9px!important}
.sdrw .dt{position:relative;background:#fff!important;border:1.5px solid #ead39a!important;border-radius:14px!important;margin:0 8px!important;padding:6px 6px 6px 40px!important}
.sdrw .dt::before{content:'';position:absolute;left:8px;top:50%;transform:translateY(-50%);width:24px;height:24px;background:center/contain no-repeat}
.sdrw .dt-ln::before{background-image:url(art/sty/sym/flu.webp)}
.sdrw .dt-pc::before{background-image:url(art/sty/sym/sha.webp)}
.sdrw .dt:not(.dt-ln):not(.dt-pc)::before{background-image:url(art/sty/sym/cak.webp)}
.sdrw .dt small{color:#8a6a2a!important;font-weight:700;font-size:.68rem!important}
.sdrw .dt b{color:var(--as-deep,#0D4747)!important;font-size:.92rem!important}.sdrw .dt .dt-n{color:#7a1d10!important}
.sdrw .dt em{font-size:.72rem!important}
.sdrw .dt-bar{position:relative;height:9px!important;border-radius:8px!important;background:repeating-linear-gradient(90deg,#d8c29a 0 10px,#cdb487 10px 12px)!important;box-shadow:inset 0 1px 2px rgba(0,0,0,.25);overflow:visible!important;margin:4px 12px 3px 0!important}
.sdrw .dt-bar u{position:relative;display:block;height:100%;border-radius:8px;background:linear-gradient(180deg,#ffe08a,#e0a92a 60%,#b9800f)!important}
.sdrw .dt-bar u::after{content:'';position:absolute;right:-9px;top:-7px;width:16px;height:22px;background:url(art/sty/sym/fea.webp) center/contain no-repeat;transform:rotate(25deg)}
/* b548 week as a bamboo flute */
#app .wkrs{position:relative;padding:28px 14px 10px!important;border-radius:40px;background:linear-gradient(180deg,#e9d3a0,#d7b679 45%,#c39a56)!important;box-shadow:inset 0 2px 0 rgba(255,255,255,.5),inset 0 -3px 0 rgba(90,50,0,.3),0 3px 8px rgba(0,0,0,.2)}
#app .wkrs::after{content:'';position:absolute;right:-8px;top:-18px;width:44px;height:58px;background:url(art/sty/sym/fea.webp) center/contain no-repeat;transform:rotate(18deg);pointer-events:none}
#app .wkr{position:relative;display:flex;flex-direction:column;align-items:center}
#app .wkr small{position:absolute;top:-20px;font-size:.72rem;color:#5a3410!important;font-weight:800}
#app .wkr .rg{width:34px!important;height:34px!important;border:0!important;background:radial-gradient(circle,#4a2a0c 0 55%,#3a1f06)!important;box-shadow:inset 0 3px 5px rgba(0,0,0,.6),0 1px 0 rgba(255,255,255,.4)!important}
#app .wkr .rg i{color:#e9d3a0!important;font-weight:800}
#app .wkr .rg:not(.k-n){background:radial-gradient(circle at 40% 35%,#fff3b0,#f2c230 50%,#c98a12)!important;box-shadow:0 0 10px rgba(255,210,80,.9)!important}
#app .wkr .rg:not(.k-n) i{color:#4a1e06!important}
#app .wkr.td .rg{outline:2.5px solid #fff;outline-offset:1px}
#app .wkr .rg::before,#app .wkr .rg::after{display:none!important}
/* b548 Swadhyayam card */
#app .dt-sw{position:relative;background:linear-gradient(120deg,var(--as-deep,#0D4747),color-mix(in srgb,var(--as-deep,#0D4747) 78%,#fff))!important;border:2px solid #d9a62e!important;border-radius:20px!important;box-shadow:0 6px 16px rgba(0,0,0,.22)!important;overflow:hidden}
#app .dt-sw::before{content:'';position:absolute;right:-14px;top:-12px;width:90px;height:110px;background:url(art/sty/sym/fea.webp) center/contain no-repeat;opacity:.35;transform:rotate(20deg);pointer-events:none}
#app .dt-sw .dt-b{padding-left:66px!important;position:relative}
#app .dt-sw .dt-b::before{content:'';position:absolute;left:12px;top:50%;transform:translateY(-50%);width:44px;height:44px;border-radius:50%;background:#fffaf0 url(art/sty/sym/om.webp) center/70% no-repeat;border:2px solid #d9a62e}
#app .dt-sw small{color:#f2d27a!important;font-weight:800;letter-spacing:.03em}
#app .dt-sw b{color:#fff!important;font-size:1.1rem}
#app .dt-sw em{color:#d9efe9!important}
/* b548 Sloka Guru title with Krishna's flute and peacock feather (Home picture on) */
html[data-asc]:not([data-asc=""]) #app .dh-t{position:relative;display:inline-block;font-weight:700!important;padding:2px 34px 4px 34px!important;letter-spacing:.01em;overflow:visible!important}
html[data-asc]:not([data-asc=""]) #app .dh-t::before{content:''!important;display:block!important;position:absolute;left:-20px;top:-16px;width:48px;height:58px;background:url(art/sty/sym/flu.webp) center/contain no-repeat;transform:rotate(-78deg);filter:drop-shadow(0 2px 3px rgba(0,0,0,.25));pointer-events:none;opacity:1!important}
html[data-asc]:not([data-asc=""]) #app .dh-t::after{content:''!important;display:block!important;position:absolute;right:-14px;top:-22px;width:40px;height:56px;background:url(art/sty/sym/fea.webp) center/contain no-repeat;transform:rotate(22deg);pointer-events:none;opacity:1!important;filter:drop-shadow(0 2px 3px rgba(0,0,0,.25))}
"""
i=s.index('</style>');s=s[:i]+css+s[i:]
open(p,'w',encoding='utf-8').write(s);print('ok')
