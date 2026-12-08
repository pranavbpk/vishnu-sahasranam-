#!/usr/bin/env python3
# Build 551: progress badge options A (small box), B (ring round Krishna + line), C (ring + badge) in Settings.
import sys
P = sys.argv[1] if len(sys.argv) > 1 else 'index-dev.html'
s = open(P, encoding='utf8').read()

def rep(old, new, n=1):
    global s
    c = s.count(old)
    if c != n:
        sys.exit('expected %d, found %d: %r' % (n, c, old[:80]))
    s = s.replace(old, new)

rep("var RIBST=[['fea','🦚 Peacock feather'],",
    "var RIBST=[['fea','🦚 Peacock feather'],['fsm','🦚 Small box'],['krl','⭕ Ring round Krishna + line'],['krb','⭕ Ring round Krishna + badge'],")

# helpers
rep("function dhRib(){",
    "function krSt(){var v=ribSt();return (v==='krl'||v==='krb')&&krCirc()?v:''}function krCirc(){try{return dhS()==='circle'}catch(e){return false}}"
    "function krPc(){return Math.round(S.learned.length/TOTAL*100)}"
    "function krX(k){var st=krSt(),L=S.learned.length,pc=krPc(),al=' data-act=\"sdo\" aria-label=\"My progress: '+L+' of '+TOTAL+' learned\"';"
    "if(k==='b'&&st==='krb')return '<button class=\"kr-bd\"'+al+'>'+L+' / '+TOTAL+'</button>';"
    "if(k==='l'&&st==='krl')return '<button class=\"kr-ln\"'+al+'>'+L+' of '+TOTAL+' learnt · '+pc+'% · '+S.pace+' a day</button>';return ''}\n"
    "function dhRib(){")

# A: small box reuses the feather tile markup with an extra class; B/C: no tile
rep("if(st!=='rib'){var hint=",
    "if(st==='krl'||st==='krb'){if(!krCirc())st='fsm';else return ''}\n  if(st!=='rib'){var hint=")
rep("if(st==='fea')return hint+B+'<span class=\"fea\"",
    "if(st==='fsm')B=B.replace('rb-fsm','rb-fea rb-fsm');\n   if(st==='fea'||st==='fsm')return hint+B+'<span class=\"fea\"")

# circle home: ring on the picture, badge or line
rep("<div class=\"dh-c\" data-act=\"img\" role=\"button\" aria-label=\"View the picture\" style=\"background-image:'+im+'\"></div>'+ttl+slk+ess+'</div>';",
    "<div class=\"dh-c'+(krSt()?' kr':'')+'\" data-act=\"img\" role=\"button\" aria-label=\"View the picture\" style=\"background-image:'+im+';--krp:'+krPc()+'%\"></div>'+krX('b')+ttl+krX('l')+slk+ess+'</div>';")

rep("Tap it for your progress.</div>')",
    "Tap it for your progress. The two Ring round Krishna choices show on the round-picture Home; other Home looks use the small box.</div>')")


rep("/* b550 */", "/* b551 */ html body #app .rb2.rb-fsm{width:auto!important;min-width:54px;height:auto!important;min-height:0!important;padding:6px 9px!important;background:#fffaf0!important}html body #app .rb2.rb-fsm .fea{display:none!important}html body #app .dh-c.kr{position:relative;overflow:visible!important;box-shadow:0 0 28px rgba(255,190,80,.45)!important}html body #app .dh-c.kr::after{content:'';position:absolute;inset:-11px;border-radius:50%;background:conic-gradient(#c8962a 0 var(--krp),rgba(200,150,42,.2) var(--krp) 100%);-webkit-mask:radial-gradient(farthest-side,transparent calc(100% - 8px),#000 calc(100% - 7px));mask:radial-gradient(farthest-side,transparent calc(100% - 8px),#000 calc(100% - 7px));pointer-events:none}html body #app .kr-bd{display:block;width:max-content;position:relative;z-index:3;margin:-40px auto 12px;transform:translateX(62px);background:#c8962a;color:#fff;font:800 14px/1 system-ui,-apple-system,sans-serif;padding:6px 11px;border-radius:14px;border:2px solid #fffaf0;box-shadow:0 2px 6px rgba(120,80,0,.25)}html body #app .kr-ln{display:block;width:max-content;max-width:92%;margin:4px auto 6px;padding:4px 14px;border-radius:14px;background:#fffaf0;border:1px solid #e2c47a;color:#1e3b36;font:700 14px/1.3 system-ui,-apple-system,sans-serif;position:relative;z-index:2}\\n/* b550 */")

# version
rep("var APPV=550,", "var APPV=551,")

open(P, 'w', encoding='utf8').write(s)
print('ok')
