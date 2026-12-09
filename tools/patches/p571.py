#!/usr/bin/env python3
# Build 571 (owner, 10 Dec 2026): calm Today's name card (no moving strip) and no gap above Sloka Guru;
# Swadhyayam card: book + lamp icon with today's study ring; "Listen for" voice more reliable on iPhone;
# clear gold border on the verse box (practice + revision); Read on my own (one long scrolling page with
# auto-scroll); owner card linking the look previews to choose later.
import sys, urllib.parse
P = sys.argv[1] if len(sys.argv) > 1 else 'index-dev.html'
s = open(P, encoding='utf8').read()
def rep(old, new, n=1):
    global s
    c = s.count(old)
    if c != n: sys.exit('expected %d, found %d: %r' % (n, c, old[:90]))
    s = s.replace(old, new)

# ---------- 1. Today's name: calm card, three languages fade in turn ----------
i = s.index("function tdName(){")
j = s.index("function tdnSh(){")
s = s[:i] + r"""function tdName(){try{if(!S.setupDone||S.tdnOff)return '';var x=tdnPick();if(!x)return '';var w=x[1];
 var sl=function(tag,nm,cls,dl,mn){return '<div class="tdn2-x"><div class="tdn2-l1"><b class="'+cls+'">'+nm+'</b>'+(dl?'<em>'+dl+'</em>':'')+'<i>'+tag+'</i></div><div class="tdn2-l2">'+mn+'</div></div>'};
 return '<div class="tdn2 notr" role="button" data-act="tdnsh" aria-label="Today’s name: '+w[1]+', '+w[2]+'"><span class="tdn2-i">🪷</span><div class="tdn2-b"><small>Today’s name</small><div class="tdn2-s">'
  +sl('EN',w[0],'sa',w[1],w[2])+sl('తె',tdnTe(w[0]),'te','',w[3]||w[2])+sl('हि',w[0],'sa','',w[4]||w[2])
  +'</div></div><span class="tdn2-a">›</span></div>'}catch(e){return ''}}
""" + s[j:]
rep("A slim moving line at the top of Today: one name of the Lord each day, in Sanskrit, Telugu and Hindi.",
    "A small card at the top of Today: one name of the Lord each day. Its meaning shows in English, Telugu and Hindi in turn.")

# ---------- 2. Swadhyayam card: study ring + new icon ----------
rep("""return '<div class="dt dt-sw"><button class="dt-b" data-act="ownp" data-v="sw"><small>'+SWIC+' Swadhyayam · my study</small>""",
    """return '<div class="dt dt-sw"><button class="dt-b" data-act="ownp" data-v="sw" style="--swp:'+Math.min(100,Math.round(m/(g||1)*100))+'%"><small>'+SWIC+' Swadhyayam · daily sādhana</small>""")
svg = ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">'
       '<g stroke="#e0a63a" stroke-width="1.6" stroke-linecap="round" opacity=".9">'
       '<path d="M32 4v4M18 9l2.5 3.2M46 9l-2.5 3.2M11 20l3.6 1.6M53 20l-3.6 1.6"/></g>'
       '<path d="M32 10c5 7 6 11.5 0 17.5c-6-6-5-10.5 0-17.5z" fill="#f08a24"/>'
       '<path d="M32 16c2.6 4 3 6.6 0 10c-3-3.4-2.6-6 0-10z" fill="#ffd36b"/>'
       '<path d="M21 28.5h22c-1.2 5-5.6 8-11 8s-9.8-3-11-8z" fill="#c98f2e" stroke="#7a4a10" stroke-width="1"/>'
       '<path d="M7 42c8-4.5 17-4.5 24 0v14c-7-4.5-16-4.5-24 0z" fill="#fff3d6" stroke="#7a1f2e" stroke-width="1.6" stroke-linejoin="round"/>'
       '<path d="M57 42c-8-4.5-17-4.5-24 0v14c7-4.5 16-4.5 24 0z" fill="#fff3d6" stroke="#7a1f2e" stroke-width="1.6" stroke-linejoin="round"/>'
       '<path d="M11 45.5c5-2.2 10.5-2.2 16 .4M11 49.5c5-2.2 10.5-2.2 16 .4M53 45.5c-5-2.2-10.5-2.2-16 .4M53 49.5c-5-2.2-10.5-2.2-16 .4" stroke="#c98f2e" stroke-width="1" fill="none"/>'
       '<path d="M32 41v15" stroke="#7a1f2e" stroke-width="1.6"/></svg>')
uri = "data:image/svg+xml," + urllib.parse.quote(svg, safe='/:=" ,.-')
uri = uri.replace('"', "'")

# ---------- 3. "Listen for" voice: keep the utterance alive, unlock on first tap, retry once ----------
i = s.index("function tipSay(){")
j = s.index("var TIPWAIT=6000;")
s = s[:i] + r"""/* b571 (owner: 'Listen for sometimes doesn't work'): on iPhone a speak() right after cancel() is often dropped,
   an utterance that is not kept can be thrown away before it ends, and the voice stays silent until it was started once
   inside a tap. Now: the voice is woken on the first tap, cancel only when something is speaking, keep the utterance,
   resume() first, try once more if it has not started after 1.3 s, and if it still fails the tip opens to read. */
function ttsUnlock(){if(window._ttsOK)return;try{var u=new SpeechSynthesisUtterance(' ');u.volume=0;speechSynthesis.speak(u);window._ttsOK=1}catch(e){}}
document.addEventListener('touchend',ttsUnlock,{passive:true});document.addEventListener('click',ttsUnlock);
function tipSay(){var busy=false;try{busy=speechSynthesis.speaking||speechSynthesis.pending}catch(e){}TIPK++;clearTimeout(RP.tipT);clearInterval(RP.tipI);RP.tipAt=0;if(busy){try{speechSynthesis.cancel()}catch(e){}}
 var k=TIPK,n=RP.n,t=tipTxt(n);RP.tipst=0;
 function one(){if(k!==TIPK)return;try{var u=new SpeechSynthesisUtterance('Verse '+n+'. Listen for this. '+t.replace(/-/g,''));window._tipU=u;u.rate=0.9;var vs=speechSynthesis.getVoices(),pv=vs.filter(function(x){return /en-IN/i.test(x.lang)})[0]||vs.filter(function(x){return /^en/i.test(x.lang)})[0];if(pv)u.voice=pv;
  u.onstart=function(){if(k===TIPK){RP.tipst=1;render()}};u.onend=function(){acWake();if(k===TIPK&&RP.tipst===1){RP.tipMin=1;RP.tipst=2;render();tipEnd(TIPWAIT)}};u.onerror=function(ev){if(k===TIPK&&RP.tipst!==1&&!(ev&&ev.error==='interrupted'))fail()};
  try{speechSynthesis.resume()}catch(e){}speechSynthesis.speak(u)}catch(e){fail()}}
 function fail(){if(k!==TIPK||RP.tipst===-1)return;RP.tipst=-1;RP.tipOpen=true;render();tipEnd(9000)}
 if(busy)setTimeout(one,180);else one();
 setTimeout(function(){if(k===TIPK&&RP.on&&RP.phase==='tip'&&!RP.tipst){try{speechSynthesis.cancel()}catch(e){}setTimeout(one,200)}},1300);
 setTimeout(function(){if(k===TIPK&&RP.on&&RP.phase==='tip'&&!RP.tipst){try{speechSynthesis.cancel()}catch(e){}fail()}},3200)}
""" + s[j:]

# ---------- 4. Read on my own: one long scrolling page ----------
rep("if(LP==='fc')return fcPage();", "if(LP==='scr')return scrPage();if(LP==='fc')return fcPage();")
rep("t('lt-maroon','fcread2','','📜','The full chant','Read the text · listen part by part')+",
    "t('lt-maroon','fcread2','','📜','The full chant','Read the text · listen part by part')+t('lt-green','lpopen','scr','📖','Read on my own','One long page, start to end · just scroll · auto-scroll')+")
rep("a==='lpclose'){", "a==='lpclose'){scrStop();")
js = r"""
/* b571 (owner): Read on my own. One long page with the whole chant (opening prayers to ending), no Next buttons.
   Just scroll. Jump to a part or verse, text size, script, dash lines on/off, slow auto-scroll, remembers your place.
   Reading only: not counted as a Parayanam and nothing is tracked except where you stopped (S.scrk). */
var SCRJ=false,SCRO=false,SCRA={on:false,sp:2,acc:0,t:0,raf:0,wl:null},SCRT=0,SCRGO='';
var SCRSP=[8,14,22,32,46];
function scrKeys(){var o=[];FCORD.forEach(function(x){var sec=x[0],ks;if(sec==='v108'){ks=[];for(var n=1;n<=108;n++)ks.push('v108:'+n)}else if(sec==='dhy')ks=DHY.map(function(d,i){return 'dhy:'+(i+1)});else ks=FC.filter(function(y){return y.s===sec}).map(function(y){return sec+':'+(y.k||y.n||'om')});o.push([sec,x[1],ks])});return o}
function scrPage(){var fs=S.scrfs==null?1:+S.scrfs,dl=S.scrdl!=='0',h='';
 h+='<div class="fth"><b>📖 Read on my own</b><button class="chip" data-act="lpclose">✕</button></div>';
 h+='<div class="scr-bar"><button class="scr-j" data-act="scrj">☰ Jump to</button><span class="scr-w" id="scrwh">Opening prayers</span><button class="scr-s scr-lg" data-act="scro" aria-label="Script and text size">अ<small>Aa</small></button><button class="scr-p'+(SCRA.on?' on':'')+'" data-act="scrauto">'+(SCRA.on?'❚❚':'▶')+'<small>Auto</small></button></div>';
 var rk=S.scrk&&S.scrk!=='open:1'?S.scrk:'';
 if(rk)h+='<button class="scr-cont" data-act="scrgo" data-v="'+rk+'">↓ Continue from '+scrLbl(rk)+'</button>';
 h+='<div class="scrl" style="--scrf:'+[0.95,1.1,1.25,1.42,1.6][fs]+'rem">';
 scrKeys().forEach(function(p){h+='<h3 class="scr-h" id="scr-'+p[0]+'" data-sec="'+p[1]+'">'+p[1]+'</h3>';
  p[2].forEach(function(k){var L=fcLinesK(k);if(!L)return;var vn=k.indexOf('v108:')===0;
   h+='<div class="scr-v'+(vn?' scr-t108':'')+'" data-sk="'+k+'"'+(vn?' data-act="vcard" data-v="'+L.n+'" role="button"':'')+'>'+(L.sp?'<div class="scr-sp">'+L.sp+'</div>':'')+(L.n?'<span class="scr-n">'+L.n+'</span>':'')+'<div class="scr-t '+L.cls+'">'+L.lines.map(function(l){return '<div>'+ndn(l)+'</div>'}).join('')+'</div>'+(dl&&L.dl&&L.dl.length&&FCSC!=='en'?'<div class="scr-d">'+L.dl.map(function(q){return '<div>'+q+'</div>'}).join('')+'</div>':'')+'</div>'})});
 h+='<div class="scr-end">🙏<b>Jai Sriman Narayana</b><button class="chip" data-act="scrgo" data-v="top">↑ Back to the top</button></div></div>';
 if(SCRA.on)h+='<div class="scr-ac"><button data-act="scrauto">❚❚ Pause</button><button data-act="scrsp" data-v="-1">−</button><span>Speed '+(SCRA.sp+1)+'</span><button data-act="scrsp" data-v="1">+</button></div>';
 if(SCRO)h+='<div class="dmsh-bg" data-act="scro"></div><div class="l1sh scrjs notr"><div class="l1h"><b>अ Read in</b><button data-act="scro">Done</button></div><div class="l1l">SCRIPT</div><div class="l1seg">'+[['sa','संस्कृत'],['te','తెలుగు'],['hi','हिन्दी'],['en','English']].map(function(x){return '<button data-act="scrsc" data-v="'+x[0]+'" aria-pressed="'+(FCSC===x[0])+'">'+x[1]+'</button>'}).join('')+'</div><div class="l1l">EASY DASH LINES</div><div class="l1seg"><button data-act="scrdl" data-v="1" aria-pressed="'+dl+'">Show</button><button data-act="scrdl" data-v="0" aria-pressed="'+!dl+'">Hide</button></div><div class="l1l">TEXT SIZE</div><div class="scr-sz"><button data-act="scrfs" data-v="-1">A−</button><span>'+(fs+1)+' of 5</span><button data-act="scrfs" data-v="1">A+</button></div></div>';
 if(SCRJ)h+='<div class="dmsh-bg" data-act="scrj"></div><div class="l1sh scrjs notr"><div class="l1h"><b>☰ Jump to</b><button data-act="scrj">Done</button></div>'+scrKeys().map(function(p){return '<button class="scrj-p" data-act="scrgo" data-v="'+p[2][0]+'">'+p[1]+'</button>'}).join('')+'<div class="l1l">VERSE</div><div class="scrj-g">'+Array.apply(null,Array(108)).map(function(_,i){return '<button data-act="scrgo" data-v="v108:'+(i+1)+'">'+(i+1)+'</button>'}).join('')+'</div></div>';
 setTimeout(scrGoPend,30);return h}
function scrLbl(k){var p=k.split(':'),nm=fcPartNm(p[0]);return p[0]==='v108'?'verse '+p[1]:nm}
function scrEl(k){return document.querySelector('.scrl [data-sk="'+k+'"]')}
function scrTo(k,sm){var e=k==='top'?null:scrEl(k);var y=e?e.getBoundingClientRect().top+pageYOffset-120:0;try{scrollTo({top:y,behavior:sm?'smooth':'auto'})}catch(x){scrollTo(0,y)}}
function scrGoPend(){if(LP!=='scr')return;if(SCRGO){var k=SCRGO;SCRGO='';scrTo(k,false)}scrOnScroll()}
function scrTop(){var L=document.querySelectorAll('.scrl [data-sk]');for(var i=0;i<L.length;i++){if(L[i].getBoundingClientRect().bottom>130)return L[i]}return null}
function scrOnScroll(){if(LP!=='scr'||HT!=='lib')return;var e=scrTop();if(!e)return;var k=e.getAttribute('data-sk'),w=$('scrwh');if(w)w.textContent=k.indexOf('v108:')===0?'Verse '+k.split(':')[1]+' of 108':fcPartNm(k.split(':')[0]);
 clearTimeout(SCRT);SCRT=setTimeout(function(){if(S.scrk!==k){S.scrk=k;sv()}},1200)}
window.addEventListener('scroll',scrOnScroll,{passive:true});
function scrStop(){if(!SCRA.on)return;SCRA.on=false;cancelAnimationFrame(SCRA.raf);try{if(SCRA.wl)SCRA.wl.release()}catch(e){}SCRA.wl=null}
function scrStep(ts){if(!SCRA.on)return;if(LP!=='scr'||HT!=='lib'||view!=='home'){scrStop();return}var dt=SCRA.t?Math.min(100,ts-SCRA.t):16;SCRA.t=ts;SCRA.acc+=SCRSP[SCRA.sp]*dt/1000;var d=Math.floor(SCRA.acc);if(d>=1){SCRA.acc-=d;window.scrollBy(0,d)}
 if(innerHeight+pageYOffset>=document.documentElement.scrollHeight-4){scrStop();render();return}SCRA.raf=requestAnimationFrame(scrStep)}
function scrStart(){SCRA.on=true;SCRA.t=0;SCRA.acc=0;try{if(navigator.wakeLock)navigator.wakeLock.request('screen').then(function(l){SCRA.wl=l}).catch(function(){})}catch(e){}SCRA.raf=requestAnimationFrame(scrStep)}
document.addEventListener('touchstart',function(e){if(SCRA.on&&!(e.target.closest&&e.target.closest('.scr-ac,.scr-bar'))){scrStop();render()}},{passive:true});
"""
k = s.index("\n", s.index("var FCORD="))
s = s[:k+1] + js + s[k+1:]
rep(" else if(a==='pl1lang'){window.PL1LS=!window.PL1LS;render()}",
    " else if(a==='pl1lang'){window.PL1LS=!window.PL1LS;render()}"
    " else if(a==='scrj'){SCRJ=!SCRJ;SCRO=false;render()} else if(a==='scro'){SCRO=!SCRO;SCRJ=false;render()}"
    " else if(a==='scrgo'){SCRJ=false;render();scrTo(v,true)}"
    " else if(a==='scrfs'){var sk=(scrTop()||{getAttribute:function(){return ''}}).getAttribute('data-sk');S.scrfs=Math.max(0,Math.min(4,(S.scrfs==null?1:+S.scrfs)+(+v)));sv();SCRGO=sk;render()}"
    " else if(a==='scrsc'){var sk2=(scrTop()||{getAttribute:function(){return ''}}).getAttribute('data-sk');FCSC=v;S.fcscr=v;sv();SCRGO=sk2;render()}"
    " else if(a==='scrdl'){var sk3=(scrTop()||{getAttribute:function(){return ''}}).getAttribute('data-sk');S.scrdl=v==='0'?'0':'1';sv();SCRGO=sk3;render()}"
    " else if(a==='scrauto'){if(SCRA.on)scrStop();else scrStart();render()}"
    " else if(a==='scrsp'){SCRA.sp=Math.max(0,Math.min(4,SCRA.sp+(+v)));render()}")

# ---------- 5. owner card: looks to choose later ----------
rep("""<small>Other ideas: Nitya Sadhana · Abhyasa · Sadhana Deepa · to check with Swamy</small></div>';""",
    """<small>Other ideas: Nitya Sadhana · Abhyasa · Sadhana Deepa · to check with Swamy</small></div>';
  if(OWN)h+='<div class="nmid pvlk"><b>🎨 Looks to choose later</b><small>Previews only, not in the app yet. Tell Claude which one you pick.</small><a href="preview-dec9.html" target="_blank" rel="noopener">Satsang D / E · Swadhyayam tab ›</a><a href="preview-dec9b.html" target="_blank" rel="noopener">Krishna look Soft / Rich · My journey A / B · Swadhyayam Peacock / Simple ›</a></div>';""")

css = (r"""/* b571 */ .tdn2{display:flex;align-items:center;gap:10px;margin:0 0 -8px;padding:7px 10px 7px 8px;border-radius:18px;background:linear-gradient(120deg,#fffaf0,#fbefd4);border:1.5px solid #d9b45a;box-shadow:0 2px 8px rgba(120,80,20,.1);cursor:pointer}
.tdn2-i{flex:0 0 38px;height:38px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:1.25rem;background:#fff;border:1.5px solid #e2c27a}
.tdn2-b{flex:1;min-width:0}.tdn2-b>small{display:block;font:800 .6rem/1.1 system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#a0782e}
.tdn2-s{display:grid}.tdn2-x{grid-area:1/1;min-width:0;opacity:0;animation:tdn2f 18s infinite}.tdn2-x:nth-child(2){animation-delay:-12s}.tdn2-x:nth-child(3){animation-delay:-6s}
@keyframes tdn2f{0%{opacity:0;transform:translateY(3px)}3%,30%{opacity:1;transform:none}34%,100%{opacity:0}}
@media (prefers-reduced-motion:reduce){.tdn2-x{animation:none}.tdn2-x:first-child{opacity:1}}
.tdn2-l1{display:flex;align-items:baseline;gap:6px;white-space:nowrap;overflow:hidden}.tdn2-l1 b{color:#7a1f1f;font-size:1.12rem;font-weight:700}.tdn2-l1 em{font-style:normal;color:#0f6b6b;font-weight:800;font-size:.84rem;overflow:hidden;text-overflow:ellipsis}.tdn2-l1 i{margin-left:auto;font-style:normal;font:700 .58rem system-ui,sans-serif;color:#a0782e;border:1px solid #e2c27a;border-radius:6px;padding:0 4px;flex:0 0 auto}
.tdn2-l2{color:#4a3a22;font-size:.84rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tdn2-a{color:#b08a3e;font-size:1.3rem;font-weight:700;flex:0 0 auto}
html body #app .satsl{margin-bottom:-6px}
#app .dt-sw .dt-b::before{background:#fffaf0 url("__SWICON__") center/82% no-repeat!important;width:46px!important;height:46px!important;left:13px!important}
#app .dt-sw .dt-b::after{content:'';position:absolute;left:8px;top:50%;transform:translateY(-50%);width:56px;height:56px;border-radius:50%;background:conic-gradient(#f6d77e var(--swp,0%),rgba(255,255,255,.2) 0);-webkit-mask:radial-gradient(farthest-side,transparent calc(100% - 4px),#000 calc(100% - 4px));mask:radial-gradient(farthest-side,transparent calc(100% - 4px),#000 calc(100% - 4px));pointer-events:none}
#app .dt-sw .dt-b{padding-left:74px!important}
html:not(#z1):not(#z2):not(#z3):not(#z4) body .rpsheet .rpverse,html:not(#z1):not(#z2):not(#z3):not(#z4) body .o2v .rpverse{border:2.5px solid #c8962e!important;box-shadow:0 0 0 3px rgba(240,214,150,.5),0 4px 14px rgba(120,80,20,.12)!important}
html:not(#z1) body .rpsheet .rpverse :is(.prb.big2,:is(.sa,.te,.enb)+.prb,.dfirst>.prb)::before{border:1.5px solid #d9a74a!important}
.scr-bar{position:sticky;top:0;z-index:5;display:flex;align-items:center;gap:6px;margin:0 -4px 6px;padding:7px 6px;background:rgba(255,250,240,.97);border:1.5px solid #e2c27a;border-radius:14px;box-shadow:0 3px 10px rgba(120,80,20,.1)}
.scr-bar button{border:1px solid #e2c27a;background:#fff;border-radius:999px;padding:6px 9px;font:700 .8rem system-ui,sans-serif;color:#5a3a12;min-height:0}
.scr-w{flex:1;min-width:0;font:800 .8rem system-ui,sans-serif;color:#0f6b6b;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.scr-bar .scr-p{background:#0f6b6b;color:#fff;border-color:#0f6b6b;display:flex;align-items:center;gap:3px}.scr-bar .scr-p small{font-size:.66rem}.scr-bar .scr-p.on{background:#c2410c;border-color:#c2410c}
.scr-bar .scr-lg{display:flex;align-items:baseline;gap:2px;font-size:.95rem;color:#7a1f1f}.scr-bar .scr-lg small{font-size:.62rem;color:#8a6a2a}.scr-sz{display:flex;align-items:center;justify-content:center;gap:16px;margin:4px 0 6px}.scr-sz button{border:1px solid #e2c27a;background:#fff;border-radius:999px;width:56px;height:38px;font:800 .95rem system-ui,sans-serif;color:#5a3a12}.scr-sz span{font:700 .85rem system-ui,sans-serif;color:#6b5530}.scr-dl{border:1px solid #e2c27a;background:#fff;border-radius:999px;padding:6px 10px;font:700 .78rem system-ui,sans-serif;color:#8a6a2a}.scr-dl[aria-pressed=true]{background:#fff3d1;color:#7a1f1f;border-color:#c8962e}
.scr-cont{display:block;width:100%;margin:0 0 10px;padding:9px;border:1.5px dashed #c8962e;border-radius:12px;background:#fffaf0;color:#7a1f1f;font:700 .9rem system-ui,sans-serif}
.scrl{font-size:var(--scrf,1.1rem);background:#fffdf7;border:1.5px solid #e2c27a;border-radius:18px;padding:6px 14px 16px}
.scr-h{position:relative;margin:22px 0 10px;text-align:center;color:#7a1f1f;font-size:1.05rem;letter-spacing:.02em}.scr-h::before,.scr-h::after{content:'❖';color:#d9a62e;font-size:.7rem;margin:0 8px;vertical-align:2px}
.scr-v{position:relative;padding:8px 0 10px 30px;border-bottom:1px solid #f1e4c4}.scr-v:last-of-type{border-bottom:0}
.scr-n{position:absolute;left:0;top:10px;min-width:22px;text-align:center;font:800 .68rem system-ui,sans-serif;color:#a0782e;background:#fff3d1;border-radius:8px;padding:2px 3px}
.scr-t{line-height:1.7;color:#2e2220}.scr-t.sa,.scr-t.te{font-size:1.08em}.scr-t.enb{font-size:.95em}
.scr-d{margin-top:4px;color:#0f6b6b;font-size:.8em;font-weight:600;line-height:1.55}
.scr-sp{font:700 .72rem system-ui,sans-serif;color:#8a6a2a;margin-bottom:2px}
.scr-t108{cursor:pointer}
.scr-end{text-align:center;padding:24px 0 8px;font-size:1.6rem}.scr-end b{display:block;font-size:1.05rem;color:#7a1f1f;margin:4px 0 12px}
.scr-ac{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(84px + env(safe-area-inset-bottom));z-index:30;display:flex;align-items:center;gap:8px;padding:6px 8px;border-radius:999px;background:#0f6b6b;border:1.5px solid #d9a62e;box-shadow:0 6px 18px rgba(0,0,0,.25);color:#fff;font:700 .8rem system-ui,sans-serif}
.scr-ac button{white-space:nowrap;border:0;background:rgba(255,255,255,.16);color:#fff;border-radius:999px;min-width:34px;height:32px;padding:0 10px;font:800 .85rem system-ui,sans-serif}
.scrjs{max-height:82vh;overflow:auto}.scrj-p{display:block;width:100%;text-align:left;margin:4px 0;padding:9px 12px;border:1px solid #ecd9a8;border-radius:12px;background:#fffaf0;font:700 .9rem system-ui,sans-serif;color:#5a3a12}
.scrj-g{display:grid;grid-template-columns:repeat(6,1fr);gap:5px}.scrj-g button{padding:8px 0;border:1px solid #ecd9a8;border-radius:10px;background:#fff;font:700 .82rem system-ui,sans-serif;color:#7a1f1f}
.pvlk a{display:block;margin-top:6px;padding:8px 10px;border-radius:10px;background:#fff;border:1px solid #e2c27a;color:#0f6b6b;font-weight:700;font-size:.85rem;text-decoration:none}
""".replace("__SWICON__", uri) + "/* b569 */")
rep("/* b569 */", css)
rep("var APPV=570,", "var APPV=571,")
open(P, 'w', encoding='utf8').write(s); print('ok')
