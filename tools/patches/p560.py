#!/usr/bin/env python3
# Build 560 (owner, voice 8 Dec 2026): single-verse player (pl1): Meaning button bright (was the faded "quiet" style),
# "Vishnu Sahasranāmam · Verse N of 108" label bigger, and one small Show row: Verse · Read aloud · Both (S.prshow, shared with practice).
import sys
P = sys.argv[1] if len(sys.argv) > 1 else 'index-dev.html'
s = open(P, encoding='utf8').read()
def rep(old, new, n=1):
    global s
    c = s.count(old)
    if c != n: sys.exit('expected %d, found %d: %r' % (n, c, old[:80]))
    s = s.replace(old, new)
rep("+(P1&&M[n]?'<div class=\"vacw q\"><div class=\"vacts\"><button class=\"vact vm\" data-act=\"plmean\"",
    "+(P1?plShow1():'')+(P1&&M[n]?'<div class=\"vacw\"><div class=\"vacts\"><button class=\"vact vm\" data-act=\"plmean\"")
rep("function plLbl1(n){",
    "function plShow1(){var sh=S.prshow==='scr'||S.prshow==='dash'?S.prshow:'both';return '<div class=\"pl1sh\"><span>Show</span>'+[['scr','Verse'],['dash','Read aloud'],['both','Both']].map(function(x){return '<button data-act=\"prshow\" data-v=\"'+x[0]+'\" aria-pressed=\"'+(sh===x[0])+'\">'+x[1]+'</button>'}).join('')+'</div>'}\nfunction plLbl1(n){")
css = ("/* b560 */ html body .rpsheet.pl1 .g7-lbl{font-size:.96rem!important;padding:6px 14px!important;top:-19px!important;white-space:nowrap;max-width:94%}html body .rpsheet.pl1 .rpverse{padding-top:28px!important;margin-top:26px!important}html body .rpsheet.pl1 .rdsel{margin-top:10px!important}.pl1m{display:flex;justify-content:center;margin:4px 0 8px}.pl1m button{border:1.5px solid #d9776a;background:linear-gradient(180deg,#ffe3dc,#ffc9bd);color:#7a1410;font:inherit;font-weight:900;font-size:.92rem;border-radius:999px;padding:7px 20px;box-shadow:0 2px 6px rgba(160,40,30,.2)}html body .rpsheet.pl1 .g7-lbl b{font-weight:900}html body .rpsheet.pl1 .g7-lbl .g7-lo{font-size:1.05rem}"
 "html body .rpsheet.pl1 .vacts{opacity:1!important}html body .rpsheet.pl1 .vact.vm{background:linear-gradient(180deg,#ffe3dc,#ffc9bd)!important;border:1.5px solid #d9776a!important;color:#7a1410!important;font-weight:900;opacity:1!important;box-shadow:0 2px 6px rgba(160,40,30,.2)}"
 ".pl1sh{display:flex;align-items:center;justify-content:center;gap:4px;margin:6px 0 4px;font-size:.8rem}.pl1sh span{color:#7a6548;font-weight:700;margin-right:4px}.pl1sh button{border:1.5px solid #e3cf9f;background:#fff;border-radius:999px;padding:4px 11px;font:inherit;font-size:.8rem;color:#3a2a18}.pl1sh button[aria-pressed=true]{background:#0f6b6b;border-color:#0f6b6b;color:#fff;font-weight:800}"
 "\n/* b559 */")
rep("/* b559 */", css)
rep("var APPV=559,", "var APPV=560,")
rep("+(P1&&M[n]?'<div class=\"vacw\"><div class=\"vacts\"><button class=\"vact vm\" data-act=\"plmean\" aria-label=\"Meaning of verse '+n+'\"><span>🪷</span><b>Meaning</b></button></div></div>':'')",
    "+(P1&&M[n]?'<div class=\"pl1m\"><button data-act=\"plmean\" aria-label=\"Meaning of verse '+n+'\">🪷 Meaning</button></div>':'')")
open(P, 'w', encoding='utf8').write(s); print('ok')
