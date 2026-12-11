#!/usr/bin/env python3
# Build 579 (owner's list, 11 Dec 2026). Guru Dev only.
#  - Dark empty line above the tab bar: the Swadhyayam bar (#npbar) kept its old key after hiding, so it came back empty. Fixed.
#  - Swadhyayam bar and Whole-chant bar can be dragged up/down (remembered in S.npOff).
#  - Parayanam: the next verse's first words no longer leak (40 ms edge check; stop-after-each-verse, part end and
#    range repeat stop at the verse end instead of after the next verse has started).
#  - Verse 108 opening phrase "Shree sarva praharanayudha om namah iti": once only (practice: first round only;
#    Parayanam 2x repeat starts at line 1).
#  - Word highlight in practice follows the speech start/end and the half-line pauses (trim2 + pada4).
#  - Dhyanam / Phala-sruti (and other long non-108 verses) in Parayanam One verse: one line at a time, big.
#  - Today's name follows the language (Telugu app or Telugu script -> Telugu; Hindi -> Hindi; else English), one row.
#  - Sankalpa: selected "For everyone" readable in every style; no hard edge under the top picture; smaller round icons.
#  - Practice: less empty space above Verse/Tips/Meaning (Parayanam style); full screen shows
#    "Vishnu Sahasranamam · N of 108" and the buttons sit higher above the phone's bottom edge.
#  - Language & display: neat small Back pill, page-look switch hidden inside a sub page, small See it on Today / Preview pills.
#  - Satsang / Revise / Learn / You: one short line under the title saying what the tab is for (en/te/hi).
#  - Microsoft sign-in: when the daily sign-in ends, the app first tries a silent sign-in (no account picker) once per 20 min;
#    sign-in uses login_hint so the account picker is skipped.
#  - New colour theme "Black & pink".
#  - Owner only: You > "My vision" page (the Nitya Sadhana circle from the owner's notebook, with what is built now).
import sys, json
P = sys.argv[1] if len(sys.argv) > 1 else 'index-dev.html'
s = open(P, encoding='utf8').read()
def rep(old, new, n=1):
    global s
    c = s.count(old)
    if c != n: sys.exit('expected %d, found %d: %r' % (n, c, old[:90]))
    s = s.replace(old, new)

rep("var APPV=578,", "var APPV=579,")

# 1. empty dark bar: reset the key when the Swadhyayam bar hides
rep("if(!show){if(d.className){d.className='';d.innerHTML='';d.dataset.on=''}return}",
    "if(!show){if(d.className){d.className='';d.innerHTML='';d.dataset.on='';d.dataset.k=''}return}")
# 2. draggable bars: bottom offset
rep("d.style.bottom='calc('+(b+8)+'px + '+(nav?'0px':'env(safe-area-inset-bottom,0px)')+')'",
    "d.style.bottom='calc('+(b+8+npOff())+'px + '+(nav?'0px':'env(safe-area-inset-bottom,0px)')+')'", 2)

# 3. Parayanam: stop at the verse end (no words of the next verse)
rep("var k=fcKeyAt(t);",
    "var k=fcKeyAt(t);/* b579: decide at the end of this verse, not after the next one has started */(function(){var c0=FULL[FCA.k];if(c0&&k===FCA.k&&!FCA.pz&&t>=c0[0]+c0[1]-0.05&&((S.fcsc==='p'&&FCA.part)||(NEWORG()&&S.fcauto==='0')||(FCA.rng&&FCA.k===FCA.rng.b))){var ks0=Object.keys(FULL),j0=ks0.indexOf(FCA.k);if(j0>=0&&j0<ks0.length-1)k=ks0[j0+1]}})();")
# 4. verse 108 phrase once: Parayanam repeats start at line 1
rep("var FCRSK={'phala:27':3.05};", "var FCRSK={'phala:27':3.05,'v108:108':4.9};")
rep("fcEl.currentTime=L9[0]+0.02", "fcEl.currentTime=L9[0]+(FCRSK['v108:108']||0.02)")
# practice: the phrase only in round 1
rep("function segB(sg){var c=RP.cut||0,", "function segB(sg){var z0=(HOFF[RP.n]&&TRK==='vsn'&&RP.round>1)?HOFF[RP.n]-0.45:0,c=RP.cut||0,")
rep("if(sg===0)return [0,ce];", "if(sg===0)return [z0,ce];")
rep("if(sg===5)return [0,pe(0)];", "if(sg===5)return [z0,pe(0)];")
rep("return [p.t[1],null]}return [0,null]}", "return [p.t[1],null]}return [z0,null]}")

# 5. highlight anchored on speech start/end and the half-line pauses
rep(" if(sg===0)put(0,0,cut);else if(sg===1)put(1,cut,dur);\n else if(cut>0){put(0,0,cut);put(1,cut,dur)}",
    " /* b579: anchor on where the voice starts/ends (trim2) and the half-line pauses (pada4) */var tr0=(TRK==='vsn'&&typeof TRIM!=='undefined'&&TRIM&&TRIM[RP.n])||null,ss0=tr0?Math.max(0,tr0[0]-0.05):0,ee1=tr0?Math.min(dur,tr0[1]+0.05):dur,PD=TRK==='vsn'&&PADA[RP.n];\n"
    " var putP=function(l,a,b){var k=PD&&PD.w&&PD.w[l],tm=PD&&PD.t&&PD.t[l],ws=L[l];if(k>0&&k<ws.length&&tm>a+0.3&&tm<b-0.3){var keep=L[l];L[l]=ws.slice(0,k);put(l,a,tm);var n0=T.length;L[l]=ws.slice(k);put(l,tm,b);for(var q=n0;q<T.length;q++)T[q].j+=k;L[l]=keep}else put(l,a,b)};\n"
    " if(sg===0)putP(0,ss0,cut);else if(sg===1)putP(1,cut,ee1);\n else if(cut>0){putP(0,ss0,cut);putP(1,cut,ee1)}")

# 6. Today's name language
rep("lg=S.lang==='te'?1:S.lang==='hi'?2:0", "lg=tdnLg()", 2)
rep("+sl('EN',w[0],'sa',w[1],w[2])+sl('తె',tdnTe(w[0]),'te','',w[3]||w[2])+sl('हि',w[0],'sa','',w[4]||w[2])",
    "+(tdnLg()===1?sl('తె',tdnTe(w[0]),'te','',w[3]||w[2]):tdnLg()===2?sl('हि',w[0],'sa','',w[4]||w[2]):sl('EN',w[0],'sa',w[1],w[2]))")
rep("return '<div class=\"tdn2 notr\"", "return '<div class=\"tdn2 one notr\"")

# 7. theme Black & pink
rep("sunrise:{n:'Sunrise orange',",
    "kali:{n:'Black & pink',l:['#1d1a20','#fff','#f7e4ec','#ffe6f0','#d6336c','#fff'],d:['#f48fb1','#0d0b0f','#2a2230','#3a1a28','#f06292','#1b0a12']},\nsunrise:{n:'Sunrise orange',")

# 8. full screen: sloka name + verse number under the title
rep("<div class=\"g2-t g4-t\"><b>'+t+'</b>'+(sub?'<small>'+sub+'</small>':'')+'</div>",
    "<div class=\"g2-t g4-t\"><b>'+t+'</b>'+(sub?'<small>'+sub+'</small>':'')+fsSub(t)+'</div>")

# 9. owner-only vision row on You
rep("if(OWN)h+='<div class=\"nmid\"><b>📝 App name for now",
    "if(OWN)h+='<button class=\"visrow\" data-act=\"mesub\" data-v=\"vis\"><span>🪷</span><b>My vision for the app<small>Only you see this · the Nitya Sadhana circle</small></b><i>›</i></button>';if(OWN)h+='<div class=\"nmid\"><b>📝 App name for now")

# 10. Dhyanam / Phala-sruti 4-line verses: one line at a time (was one half), so the words can be big
rep("hf=function(i){return hc?' data-hf=\"'+(i<nl/2?0:1)+'\"':''}", "hf=function(i){return hc?' data-hf=\"'+i+'\"':''}")
rep("h2=on.l>=nl2/2?1:0;", "h2=Math.max(0,Math.min(on.l,nl2-1));")

JS = open('tools/patches/p579.js', encoding='utf8').read()
CSS = open('tools/patches/p579.css', encoding='utf8').read()
rep("trkInit();\nrender();\n</script>",
    "/* ===== b579 ===== */\n" + JS + "\n(function(){var st=document.createElement('style');st.id='b579';st.textContent=" + json.dumps(CSS) + ";document.head.appendChild(st)})();\ntrkInit();\nrender();\n</script>")
open(P, 'w', encoding='utf8').write(s); print('ok')
