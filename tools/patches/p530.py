"""Build 530 (Guru Dev): one-line meanings for all 108 verses + 'Listen to the meanings'.
- OL data (content/oneline.json, drafts for guru review) embedded as var OL.
- Learn > Verse meanings: '🎧 Listen to the meanings' card (Today's verse / Learned / All 108):
  guru's verse audio, then its one line read by the phone voice, then the next verse.
  View switch: Numbers (old grid) / One line each (list of 108 one-liners).
- Verse meaning page: 'In one line' card under the verse with ▶ Hear the meaning; old card renamed 'Full meaning'.
- Player stops when leaving the page or tapping anything else; pauses when the screen locks; keeps screen awake.
Usage: python3 tools/patches/p530.py index-dev.html"""
import sys, re, json
f = sys.argv[1]; s = open(f, encoding='utf-8').read()
def rep(a, b, n=1):
    global s
    c = s.count(a)
    if c != n: raise SystemExit('expected %d of %r, found %d' % (n, a[:90], c))
    s = s.replace(a, b)

ol = json.load(open('content/oneline.json', encoding='utf-8'))['v']
OLJS = 'var OL=' + json.dumps({int(k): v for k, v in ol.items()}, ensure_ascii=False, separators=(',', ':')) + ';\n'

JS = r'''
var OLP={on:0,list:[],i:0,ph:'',rng:'today',pz:0},olA=null,OLT=0,OLWL=null,MLV='grid';
function olK(){return LI[mL()]||0}
function olLine(n){var o=OL[n];return o?(o[olK()]||o[0]):''}
function olRange(r){if(r==='learned')return S.learned.slice().sort(function(a,b){return a-b});if(r==='all'){var a=[];for(var n=1;n<=TOTAL;n++)a.push(n);return a}var t=todayV();return t?[t]:[]}
function olWake(on){try{if(on){if(!OLWL&&navigator.wakeLock)navigator.wakeLock.request('screen').then(function(w){OLWL=w}).catch(function(){})}else if(OLWL){OLWL.release();OLWL=null}}catch(e){}}
function olHush(){try{if(typeof gxA!=='undefined'&&gxA)gxA.pause()}catch(e){}try{if(typeof plA!=='undefined'&&plA)plA.pause()}catch(e){}try{speechSynthesis.cancel()}catch(e){}}
function olStop(){clearTimeout(OLT);OLT++;try{if(olA)olA.pause()}catch(e){}try{speechSynthesis.cancel()}catch(e){}OLP.on=0;OLP.pz=0;OLP.ph='';olWake(0)}
function olStart(list,rng){olHush();olStop();if(!list.length)return;OLP={on:1,list:list,i:0,ph:'',rng:rng,pz:0};
 try{var u=new SpeechSynthesisUtterance(' ');u.volume=0;speechSynthesis.speak(u)}catch(e){}
 if(!olA){olA=new Audio();olA.preload='auto';olA.addEventListener('ended',function(){if(OLP.on&&OLP.ph==='verse'&&!OLP.pz)olMean()});olA.addEventListener('error',function(){if(OLP.on&&OLP.ph==='verse')olMean()})}
 olWake(1);olVerse()}
function olVerse(){var n=OLP.list[OLP.i];OLP.ph='verse';olA.src=gSrc(n)+'.m4a';var p=olA.play();if(p&&p.catch)p.catch(function(){OLP.pz=1;render()});render()}
function olMean(){var n=OLP.list[OLP.i],t=olLine(n),tok=++OLT;OLP.ph='mean';render();
 var nxt=function(){if(tok!==OLT||!OLP.on||OLP.pz)return;OLT++;var k=++OLT;setTimeout(function(){if(k===OLT&&OLP.on&&!OLP.pz)olNext()},800)};
 var ss=window.speechSynthesis;if(!ss||!t){setTimeout(nxt,Math.max(2500,t.length*70));return}
 try{ss.cancel();var u=new SpeechSynthesisUtterance(t),l=mL();u.lang={en:'en-IN',te:'te-IN',hi:'hi-IN'}[l]||'en-IN';var pv=pickVoice(l);if(pv)u.voice=pv;else if(pv===null&&l!=='en'&&!olMean.warned){olMean.warned=1;g4Toast(l==='te'?'No Telugu voice on this phone. iPhone: Settings › Accessibility › Spoken Content › Voices › Telugu':'No Hindi voice on this phone. iPhone: Settings › Accessibility › Spoken Content › Voices › Hindi')}
  u.rate=0.9;var done=0;u.onend=u.onerror=function(){if(!done){done=1;nxt()}};ss.speak(u);
  setTimeout(function(){if(!done&&tok===OLT&&OLP.on&&!OLP.pz&&!ss.speaking){done=1;nxt()}},Math.max(4000,t.length*120))}catch(e){setTimeout(nxt,3000)}}
function olNext(){if(OLP.i+1>=OLP.list.length){olStop();OLP.ph='end';render();return}OLP.i++;olVerse()}
function olToggle(){if(!OLP.on)return;if(OLP.pz){OLP.pz=0;olWake(1);if(OLP.ph==='mean')olMean();else{var p=olA.play();if(p&&p.catch)p.catch(function(){OLP.pz=1;render()})}}else{OLP.pz=1;OLT++;try{olA.pause()}catch(e){}try{speechSynthesis.cancel()}catch(e){}olWake(0)}render()}
document.addEventListener('visibilitychange',function(){if(document.visibilityState==='hidden'&&OLP.on&&!OLP.pz)olToggle()});
function olCard(){var r=OLP.rng==='one'?'today':OLP.rng,lc=S.learned.length,tv=todayV(),sel=[['today','Today · '+(tv||'')],['learned','Learned ('+lc+')'],['all','All 108']],
 cnt=olRange(r).length,min=Math.max(1,Math.round(cnt*24/60)),playing=OLP.on&&!OLP.pz,nowH='';
 if(OLP.on){var n=OLP.list[OLP.i],x=V[vIdx(n)]||{},sc=(mL()==='te'||S.main==='te')&&x.te?x.te:x.sa;
  nowH=OLP.ph==='mean'?'<span class="olst">📖 MEANING · VERSE '+n+'</span><div class="olnl">'+olLine(n)+'</div>':'<span class="olst">🎙 THE GURU CHANTS VERSE '+n+'</span><div class="olsa '+(sc===x.te?'te':'sk')+'">'+(sc?sc[0]+'<br>'+sc[1]:'')+'</div>';
  nowH+='<div class="olpos">'+(OLP.i+1)+' of '+OLP.list.length+(OLP.pz?' · paused':'')+'</div>'}
 else nowH=OLP.ph==='end'?'<span class="olst">FINISHED 🙏</span>':'<span class="olst">PRESS ▶ TO START</span><div class="olsub">The guru chants a verse, then its meaning is read in one line.</div>';
 return '<div class="olc"><b>🎧 Listen to the meanings</b><div class="olsel">'+sel.map(function(z){var dis=z[0]==='learned'&&!lc;return '<button data-act="olrng" data-v="'+z[0]+'" class="'+(r===z[0]?'on':'')+'"'+(dis?' disabled':'')+'>'+z[1]+'</button>'}).join('')+'</div>'
  +'<div class="olrow"><button class="olpp" data-act="olplay" aria-label="'+(playing?'Pause':'Play')+'">'+(playing?'❚❚':'▶')+'</button><div><b>'+(r==='today'?'Verse '+(tv||''):cnt+' verses · about '+min+' min')+'</b><div class="olsub">'+{en:'English',te:'తెలుగు',hi:'हिन्दी'}[mL()]+(OLP.on?' · <span data-act="olnext" class="olskip">Next ›</span>':'')+'</div></div>'+(OLP.on?'<button class="olx" data-act="olstop" aria-label="Stop">■</button>':'')+'</div>'
  +'<div class="olnow">'+nowH+'</div></div>'}
function olList(){var h='';for(var n=1;n<=TOTAL;n++){var l=S.learned.indexOf(n)>=0;h+='<button class="olr" data-act="mvopen" data-v="'+n+'"><span class="olno'+(l?' l':'')+'">'+n+'</span><span>'+olLine(n)+'</span></button>'}return h}
function olVs(){return '<div class="olvs"><button data-act="mlv" data-v="grid" class="'+(MLV==='grid'?'on':'')+'">▦ Numbers</button><button data-act="mlv" data-v="line" class="'+(MLV==='line'?'on':'')+'">☰ One line each</button></div>'}
function olOne(n){var on=OLP.on&&OLP.rng==='one'&&OLP.list[0]===n,pl=on&&!OLP.pz;return OL[n]?'<div class="card olone"><b class="olt">IN ONE LINE</b><div class="olnl2">'+olLine(n)+'</div><button class="btn olh" data-act="olhear" data-v="'+n+'">'+(pl?'❚❚ Pause':on&&OLP.ph==='mean'?'📖 Reading…':'▶ Hear the meaning')+'</button><span class="olsub2">'+(on?(OLP.ph==='verse'?'Guru is chanting the verse…':''):'verse, then the line')+'</span></div>':''}
'''

CSS = '''.olc{background:linear-gradient(180deg,#1d5c55,#0f3f3a);color:#fff;border-radius:18px;padding:14px;margin:6px 0 12px}
.olc b{font-size:1.02rem}.olsel{display:flex;gap:6px;margin-top:10px}.olsel button{flex:1;border:0;border-radius:10px;background:#ffffff22;color:#fff;font:inherit;font-size:.82rem;padding:8px 2px;min-height:40px}
.olsel button.on{background:#f2c230;color:#3a2206;font-weight:800}.olsel button[disabled]{opacity:.45}
.olrow{display:flex;gap:10px;align-items:center;margin-top:10px}.olrow>div{flex:1}.olpp{width:52px;height:52px;border-radius:50%;border:0;background:#f2c230;color:#3a2206;font-size:1.2rem;flex:none}
.olx{width:40px;height:40px;border-radius:50%;border:0;background:#ffffff22;color:#fff;font-size:.9rem;flex:none}
.olsub{font-size:.8rem;color:#d8ece8}.olskip{text-decoration:underline;cursor:pointer;padding:4px}
.olnow{margin-top:10px;background:#ffffff14;border-radius:12px;padding:10px;font-size:.93rem;min-height:92px}.olst{font-size:.72rem;opacity:.85;letter-spacing:.04em;font-weight:700}
.olsa{color:#fff;margin-top:4px;line-height:1.6}.olnl{margin-top:4px;font-size:1rem;line-height:1.45}.olpos{font-size:.72rem;opacity:.7;margin-top:6px}
.olvs{display:flex;gap:6px;margin:4px 0 10px}.olvs button{flex:1;border:1.5px solid #ecd9a8;background:#fffcf3;border-radius:999px;padding:7px 8px;font:inherit;font-size:.85rem;min-height:40px;color:#3a2206}.olvs button.on{background:var(--acc);border-color:var(--acc);color:#fff;font-weight:700}
.olr{display:flex;gap:10px;align-items:flex-start;width:100%;text-align:left;background:#fffcf3;border:1px solid #ecd9a8;border-radius:14px;padding:10px;margin-top:7px;font:inherit;font-size:.9rem;line-height:1.38;color:#3a2206}
.olno{flex:none;width:28px;height:28px;border-radius:50%;background:#e9dcc0;color:#5a4320;display:grid;place-items:center;font-size:.78rem;font-weight:700}.olno.l{background:#2e7d4f;color:#fff}
.olone{background:#fff3d0;border-color:#ecd28a}.olt{display:block;font-size:.72rem;color:#8a6a2a;letter-spacing:.06em}.olnl2{font-size:1.05rem;line-height:1.45;margin:2px 0 10px}
.olh{width:auto;display:inline-block;padding:9px 14px;margin:0}.olsub2{font-size:.78rem;color:#8a6a2a;margin-left:8px}
'''

# data + functions
rep("function mL(){return S.mlp||mRa()}", OLJS + "function mL(){return S.mlp||mRa()}" + JS)
# css
rep(".mgrid{display:grid;grid-template-columns:repeat(6,1fr);gap:7px}", ".mgrid{display:grid;grid-template-columns:repeat(6,1fr);gap:7px}\n" + CSS)
# meanings list: listen card + view switch + one-line list
rep("""+'<input id="nq" class="mq" type="search" placeholder="🔍 Find a name of Vishnu, e.g. Govinda" value="'+MQ.replace(/"/g,'&quot;')+'" autocomplete="off"><div id="mres">'+meanRes()+'</div>""",
    """+olCard()+'<input id="nq" class="mq" type="search" placeholder="🔍 Find a name of Vishnu, e.g. Govinda" value="'+MQ.replace(/"/g,'&quot;')+'" autocomplete="off"><div id="mres">'+meanRes()+'</div>""")
rep("""return '<div class="mute" style="margin:4px 0 8px">Tap a verse. Green = learned.</div><div class="mgrid">'+c+'</div>'}""",
    """if(MLV==='line')return olVs()+olList();return olVs()+'<div class="mute" style="margin:4px 0 8px">Tap a verse. Green = learned.</div><div class="mgrid">'+c+'</div>'}""")
# verse page: one line card, rename full meaning
rep("""<h2 style="margin-top:0">📖 Meaning</h2><p style="margin:0">'+m.v[k]+'</p></div>':'';""",
    """<h2 style="margin-top:0">📖 Full meaning</h2><p style="margin:0">'+m.v[k]+'</p></div>':'';mv=olOne(n)+mv;""")
# actions: stop player on any other tap; new actions
rep(""" var t=e.target.closest('[data-act]');if(!t)return;var a=t.dataset.act,v=t.dataset.v;""",
    """ var t=e.target.closest('[data-act]');if(!t)return;var a=t.dataset.act,v=t.dataset.v;
 if(OLP.on&&!/^ol|^clang$|^mlv$/.test(a))olStop();
 if(a==='olrng'){olStop();OLP.ph='';OLP.rng=v;render();return}
 if(a==='olplay'){if(OLP.on&&OLP.rng!=='one')olToggle();else olStart(olRange(OLP.rng==='one'?'today':OLP.rng),OLP.rng==='one'?'today':OLP.rng);return}
 if(a==='olstop'){olStop();render();return}
 if(a==='olnext'){if(OLP.on){OLT++;try{olA.pause()}catch(e){}try{speechSynthesis.cancel()}catch(e){}OLP.pz=0;olNext()}return}
 if(a==='olhear'){var n0=+v;if(OLP.on&&OLP.rng==='one'&&OLP.list[0]===n0)olToggle();else olStart([n0],'one');return}
 if(a==='mlv'){MLV=v;render();return}""")
s = re.sub(r'var APPV=(\d+)', lambda m: 'var APPV=%d' % (int(m.group(1)) + 1), s, count=1)
open(f, 'w', encoding='utf-8').write(s)
print('ok', re.search(r'var APPV=\d+', s).group(0))
