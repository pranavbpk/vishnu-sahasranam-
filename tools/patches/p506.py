"""Build 506 (Guru Dev): practice sound safety.
Owner: a new verse came, the guide was cut off, the practice screen went away but the voice kept going.
Found: tapping Next verse / I'm done during a revision opened the 'Now let us learn something new'
screen while the old verse's guide (and its turns, class chanting) kept running behind it.
Fixes:
 1 rpHalt(): every move to another verse (goNext) stops the guide, class chanting, timers first.
 2 rpStart also stops any guide sound still playing before the new verse starts (tip speaks in silence).
 3 Watchdog: guide sound never plays without the practice screen (transition screen, home, closed).
 4 Sound stopped by the phone (call, Siri, other app) while listening: after 3 s the screen shows
   'Tap to continue' instead of looking like it is still playing.
 5 Guide file fails to load: try the same file once more (there are no .mp3 files), then a clear
   message with Try again (was 'Guide audio for this verse is coming soon').
Usage: python3 tools/patches/p506.py index-dev.html"""
import sys, re
f = sys.argv[1]; s = open(f, encoding='utf-8').read()
def rep(a, b, n=1):
    global s
    c = s.count(a)
    if c != n: raise SystemExit('expected %d of %r, found %d' % (n, a[:80], c))
    s = s.replace(a, b)

# 1 halt before moving to another verse
rep("function goNext(){mgStop();DVS=false;MGD={};",
    "function rpHalt(){try{rpKill();clsStop();clearInterval(RP.tm);clearInterval(RP.sm);clearInterval(RP.hl);clearTimeout(RP.adv);clearTimeout(RP.chk);rpA.onended=null;rpA.pause();if(RP.wl)RP.wl.release()}catch(e){}RP.on=false}\n"
    "function goNext(){mgStop();rpHalt();DVS=false;MGD={};")
# 2 new verse: silence first
rep("function rpStart(){rpKill();if(gA)gA.pause();",
    "function rpStart(){rpKill();clsStop();try{rpA.onended=null;rpA.pause()}catch(e){}if(gA)gA.pause();")
# 5 load error: retry the same .m4a once, then a clear message
rep("rpA.onerror=function(){if(rpA._ul)return;if(RP.tried===0){RP.tried=1;rpA.src=rpUrl(RP.n,'.mp3');var q=rpA.play();if(q&&q.catch)q.catch(function(){})}else{RP.err=true;render()}};",
    "rpA.onerror=function(){if(rpA._ul)return;if(RP.tried===0){RP.tried=1;var t0=rpA.currentTime||0;rpA.src=rpUrl(RP.n,'.m4a')+'?r='+Date.now();try{rpA.currentTime=t0}catch(e){}var q=rpA.play();if(q&&q.catch)q.catch(function(){})}else{RP.err=true;render()}};")
rep("if(RP.err)return '<div class=\"rpsheet\"><div class=\"rpph turn\">Guide audio for this verse is coming soon.</div>",
    "if(RP.err)return '<div class=\"rpsheet\"><div class=\"rpph turn\">The guide\\u2019s sound did not load. Check the internet, then try again.</div><button class=\"btn\" data-act=\"rperr\">\\u21bb Try again</button>")
rep("else if(a==='rpplay'){",
    "else if(a==='rperr'){RP.err=false;RP.tried=0;RP.on=true;RP.paused=false;render();rpListen()}\n  else if(a==='rpplay'){")
# 3 + 4 watchdog (once a second)
rep("function rpCheck(){",
    "setInterval(function(){try{var on=!rpA.paused&&!/^data:/.test(rpA.src||'');"
    "if(on&&(!RP.on||view!=='verse'||transMsg)){rpHalt();return}"
    "if(RP.on&&GS.on&&view==='verse'&&RP.phase==='listen'&&!RP.paused&&!RP.blocked&&!RP.err&&!RP.wait&&rpA.paused&&!rpA.ended&&document.visibilityState==='visible'){RP.stl=(RP.stl||0)+1;if(RP.stl>=3){RP.stl=0;RP.blocked=true;render()}}else RP.stl=0}catch(e){}},1000);\n"
    "function rpCheck(){")
s = re.sub(r'var APPV=(\d+)', lambda m: 'var APPV=%d' % (int(m.group(1)) + 1), s, 1)
open(f, 'w', encoding='utf-8').write(s)
print('ok', re.search(r'var APPV=\d+', s).group(0))
