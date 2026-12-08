#!/usr/bin/env python3
# Build 558 (owner, voice 8 Dec 2026): the single-verse player (Kaṇṭhastham, Recent, Practise any verse) looks like the
# practice screen: ✕ + "Verse N / Listen and revise" top bar, guru banner, "Vishnu Sahasranāmam · Verse N of 108" label,
# a Meaning button (pauses, opens the same meaning sheet). No extra settings.
import sys
P = sys.argv[1] if len(sys.argv) > 1 else 'index-dev.html'
s = open(P, encoding='utf8').read()
def rep(old, new, n=1):
    global s
    c = s.count(old)
    if c != n: sys.exit('expected %d, found %d: %r' % (n, c, old[:80]))
    s = s.replace(old, new)
# mSheet: verse can come from MSH.n
rep("function mSheet(){if(!MSH)return '';var it=LST[vi];if(!it)return '';var n=V[it.i].n,",
    "function mSheet(){if(!MSH)return '';var it=LST[vi];if(!it&&!MSH.n)return '';var n=MSH.n||V[it.i].n,")
# plSheet: new head for one-verse player
rep("function plSheet(){var n=PL.list[PL.idx],v=V[vIdx(n)],mn=S.main||'sa';\n return '<div class=\"rpsheet plsh\"><div class=\"row\">",
    "function plSheet(){var n=PL.list[PL.idx],v=V[vIdx(n)],mn=S.main||'sa',P1=PL.one&&!PL.all;\n return (P1?plHead1(n):'<div class=\"rpsheet plsh\"><div class=\"row\">")
rep("+(PL.one&&PL.rep>1&&!PL.done?'<span class=\"rph2\">Time '+PL.k+' of '+PL.rep+'</span>':'')+'</div><div class=\"rpverse'",
    "+(PL.one&&PL.rep>1&&!PL.done?'<span class=\"rph2\">Time '+PL.k+' of '+PL.rep+'</span>':'')+'</div>')+'<div class=\"rpverse'")
rep("+' sh'+(S.prshow==='scr'||S.prshow==='dash'?S.prshow:'both')+'\">'+rdChips()+(function(){",
    "+' sh'+(S.prshow==='scr'||S.prshow==='dash'?S.prshow:'both')+'\">'+(P1?plLbl1(n):'')+rdChips()+(P1&&M[n]?'<div class=\"vacw q\"><div class=\"vacts\"><button class=\"vact vm\" data-act=\"plmean\" aria-label=\"Meaning of verse '+n+'\"><span>🪷</span><b>Meaning</b></button></div></div>':'')+(function(){")
rep("<span>'+icSvg('⏭')+'</span>Next verse</button></div></div></div>'}",
    "<span>'+icSvg('⏭')+'</span>Next verse</button></div></div>'+(P1?mSheet():'')+'</div>'}\n"
    "function plHead1(n){var st=PL.done?'Finished':PL.paused?'Paused':'Listening',sub='Whole verse'+(PL.rep>1?' · time '+Math.min(PL.k,PL.rep)+' of '+PL.rep:'');"
    "return '<div class=\"rpsheet plsh g2 pl1\"><div class=\"g2-tb g4-tb\"><button class=\"g2-x xb\" data-act=\"plclose\" aria-label=\"Close\"><svg class=\"xi\" viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" aria-hidden=\"true\"><path d=\"M6.5 6.5l11 11M17.5 6.5l-11 11\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.3\" stroke-linecap=\"round\"></path></svg></button><div class=\"g2-t g4-t\"><b>Verse '+n+'</b><small>'+(S.learned.indexOf(n)>=0?'Listen and revise':'Listen')+'</small></div><span class=\"g4-ics\"></span></div>'"
    "+'<div class=\"g2-st listen\"><span class=\"g9-av g\"><img src=\"art/g2-guru.jpg\" alt=\"Guru\"><em>Guru</em></span><div class=\"g2-bt\"><b>'+st+'</b><small><span>'+sub+'</span></small></div><span class=\"g2-r\">🎧</span></div>'}\n"
    "function plLbl1(n){return '<div class=\"g7-lbl\"><span class=\"g7-lo\">🪷</span><b>Vishnu Sahasranāmam</b><i>·</i><span><em class=\"g7-vn\">Verse '+n+' of 108</em></span></div>'}")
# action
rep(" else if(a==='plpause'){", " else if(a==='plmean'){if(!plA.paused){plA.pause();PL.paused=true}MSH={m:'m',n:PL.list[PL.idx],t:Date.now()};render()}\n else if(a==='plpause'){")
css = "/* b558 */ .rpsheet.pl1 .g2-st{margin-bottom:8px}.rpsheet.pl1 .rpverse{margin-top:0}\n/* b556 Krishna look */"
rep("/* b556 Krishna look */", css)
rep("var APPV=557,", "var APPV=558,")
open(P, 'w', encoding='utf8').write(s); print('ok')
