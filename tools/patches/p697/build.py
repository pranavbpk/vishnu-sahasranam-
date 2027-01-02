#!/usr/bin/env python3
"""Build 697: python3 tools/patches/p697/build.py  (starts from build 696 in git, so it can be run again)"""
import os,subprocess
H=os.path.dirname(os.path.abspath(__file__));RT=os.path.abspath(H+'/../../..')
s=subprocess.run(['git','-C',RT,'show',os.environ.get('BASE696','bc05d67')+':index-dev.html'],capture_output=True,check=True).stdout.decode()
def r(a,b,n=1):
    global s;c=s.count(a);assert c==n,(c,a[:110]);s=s.replace(a,b)
r('APPV=696','APPV=697')
# the hands-free player: a part, or some verses, of the Sahasranamam ('y' = one verse of the whole chant) and of the other stotras
r(" W.b686.pages=pages;"," W.b686.pages=pages;W.b686.lbl=lbl;")
r("  if(k==='f')return ['img/story/nar-s.webp',T('Sahasranamam, whole'","  if(k==='f'&&W.A97&&W.A97.get('v'))return ['img/story/nar-s.webp',T('Sahasranamam','సహస్రనామం','सहस्रनाम')+' · '+W.A97.lab('v'),T('Guide’s voice','గైడ్ గొంతు','गाइड की आवाज़')];\n  if(k==='f')return ['img/story/nar-s.webp',T('Sahasranamam, whole'")
r("if(k==='f')return 40/wps();if(k==='j')","if(W.A97&&W.A97.get(k==='f'?'v':k))return W.A97.min(k==='f'?'v':k);if(k==='f')return 40/wps();if(k==='j')")
r("  else if(k==='f')for(j=0;j<n;j++)o.push({k:'f',","  else if(k==='f'&&W.A97&&W.A97.get('v'))return new Promise(function(ok){fullLoad(function(){var Y=W.A97.keys(W.A97.get('v'));for(j=0;j<n;j++)Y.forEach(function(y){o.push({k:'y',y:y,t:T('Sahasranamam','సహస్రనామం','सहस्रनाम')+' · '+W.A97.lab('v'),u:fcAu(y)})});ok(o)})});\n  else if(k==='f')for(j=0;j<n;j++)o.push({k:'f',")
r("return pages(id).then(function(L){if(!L.length)return o;var nm=plain(inf(it)[1]);if(r)","var am=W.A97&&W.A97.get(k);return pages(id).then(function(L){if(am)L=L.slice(am.a-1,am.b);if(!L.length)return o;var nm=plain(inf(it)[1]);if(am)nm+=' · '+W.A97.lab(k);if(r&&!am)")
r(" W.b686.start=start;W.b686.lst=lst;",""" W.b686.start=start;W.b686.lst=lst;
 W.b686.play1=function(L){W.hfs86();try{H.shut()}catch(e){}K9.hf().z=0;RN={sl:sl0(),L:L,t0:Date.now(),un:null,one:1};H.say(T('One moment…','ఒక్క క్షణం…','एक क्षण…'));if(bg().hf&&url()){OK=1;play(1)}build(L,0).then(function(A){if(!A.length){play(0);RN=null;W.hfx86();H.say(T('The sound did not open. Try once more.','శబ్దం తెరుచుకోలేదు. మళ్ళీ ప్రయత్నించండి.','ध्वनि नहीं खुली। एक बार फिर कोशिश करें।'));return}W.hfr86(A,0,0);open86()})};""")
r("if(!a||!RN||!a.a||a.a.paused||Date.now()-LS<5000)return;","if(!a||!RN||RN.one||!a.a||a.a.paused||Date.now()-LS<5000)return;")
r("var it=RN.L[q.x];if(!it)return;mark(it,RN.sl);","var it=RN.L[q.x];if(!it)return;mark(it,RN.sl);if(q.k==='y'){W.lg69('v');if(X.day)addDay()}")
r("if(q.k==='f')return 2384;","if(q.k==='y')return ((FULL||{})[q.y]||[0,13])[1]+.4;if(q.k==='f')return 2384;")
r("if(q.k==='f')return 1980;","if(q.k==='f')return 1980;if(q.k==='y')return ((FULL||{})[q.y]||[0,13])[1];")
r("  if(q.k==='d'){w=dw(q.p);return {id:'d'+q.p,","  if(q.k==='y'){o=q.y.split(':');k=FULL&&FULL[q.y];return {id:'y'+q.y,t:L3(SEC[o[0]]||['','',''])+(o[1]&&o[1]!=='om'?' '+o[1]:''),w:fcw(q.y),on:k&&k[2]?t<k[2]?0:1:0}}\n  if(q.k==='d'){w=dw(q.p);return {id:'d'+q.p,")
r("  else if(q.k==='v'||q.k==='d'){for(j=a;j<=b;j++){i=q.k==='v'","  else if(q.k==='y'){for(j=n.a.i+a;j<=n.a.i+b;j++){var y9=n.a.q[j];if(!y9||y9.k!=='y'||y9.x!==q.x)continue;w=fcw(y9.y);o.push({id:y9.y+j,c:j===n.a.i,l:w.l,r:w.r,m:w.m})}}\n  else if(q.k==='v'||q.k==='d'){for(j=a;j<=b;j++){i=q.k==='v'")
# a long word must not run past the edge of the player
r("return x.scrollHeight>b.clientHeight-6||x.scrollWidth>b.clientWidth+1}","if(x.scrollHeight>b.clientHeight-6||x.scrollWidth>b.clientWidth+1)return true;var R=b.getBoundingClientRect();return [].some.call(x.querySelectorAll('p'),function(e){if(!e.firstChild||!e.getClientRects().length)return false;var g=D.createRange();g.selectNodeContents(e);var z=g.getBoundingClientRect();return z.right>R.right-10||z.left<R.left+6})}")
r(" addEventListener('resize',function(){var o=$('#pl86');if(o)fit(o)});"," addEventListener('resize',function(){var o=$('#pl86');if(o)fit(o)});try{D.fonts.addEventListener('loadingdone',function(){var o=$('#pl86');if(o)fit(o)})}catch(e){}")
# first screen and the line on Home
i=s.index('/* b694: the first screen.');j=s.index('</script>',i);s=s[:i]+open(H+'/i.js').read()+'</script>\n<script>\n'+open(H+'/f.js').read()+s[j:]
i=s.rindex('</body>');s=s[:i]+'<style id="b697css">\n'+open(H+'/h.css').read()+'</style>\n'+s[i:]
open(RT+'/index-dev.html','w').write(s);print('ok',len(s))
