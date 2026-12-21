
/* ===== b627 ===== */
/* b627 (21 Dec 2026). Owner's list of 21 Dec:
   2  Slim progress line under the name "Sloka Guru" on the As now Home (all learned / total, and today's practice x of y). Setting: Look & more › Progress under the name.
   3  Today's practice: the sloka's small picture sits before its name (it used to cover the verse numbers).
   5  Satsang: only the Simple list look; the other looks are in the Time capsule (You › More › Time capsule).
   6  Next parayanam: "I'll join" marks you in one tap and becomes "You're joining"; the card opens when tapped; the order is shown on the card.
   10 "Before you begin": ✕ at the top, the Start button stays in view.
   11 Auto-scroll in the stotra readers (⇣ button, three speeds, moves to the next verse by itself).
   12 Hanuman Chalisa: Telugu text from the owner's posters, pictures for 42 parts.
   15 Taniyan picture whole; pictures in the readers open full screen when tapped. */
(function(){
 var W=window;
 function T(e,t,h){return S.lang==='te'&&t?t:S.lang==='hi'&&h?h:e}
 function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
 function css(t){var c=document.createElement('style');c.id='b627css';c.textContent=t;document.head.appendChild(c)}
 function toast(t){var o=document.getElementById('t27');if(o)o.remove();o=document.createElement('div');o.id='t27';o.className='notr';o.textContent=t;document.body.appendChild(o);setTimeout(function(){if(o.parentNode)o.remove()},3200)}
 try{UIT['🙏 I’ll join']=['🙏 నేను చేరుతాను','🙏 मैं जुड़ूँगा'];UIT['✓ You’re joining ›']=['✓ మీరు చేరుతున్నారు ›','✓ आप जुड़ रहे हैं ›']}catch(e){}

 /* ---------- 5 Satsang: Simple list only (the old looks stay in the code for now, and in the Time capsule) ---------- */
 if(S.uiSat!=='e'){S.uiSat='e';sv()}

 /* ---------- 6 Next parayanam ---------- */
 W.ord27=function(e){var o=[];try{o=sOrd(e)||[]}catch(x){}if(!o.length)return '';
  return '<div class="sc-o27"><b>'+T('Order','క్రమం','क्रम')+'</b>'+o.map(function(x){return esc(x[0])}).join(' <i>→</i> ')+'</div>'};
 function satGo(id){var b=document.createElement('button');b.setAttribute('data-act','satopen');b.setAttribute('data-v',id);b.style.display='none';(document.getElementById('app')||document.body).appendChild(b);b.click();b.remove()}
 W.addEventListener('click',function(ev){var t=ev.target;if(!t.closest)return;
  var r=t.closest('[data-act="rsvp27"]');
  if(r){ev.preventDefault();ev.stopPropagation();var id=r.getAttribute('data-v');S.rsvp=S.rsvp||{};S.rsvp[id]={r:'yes',n:0,t:Date.now()};sv();render();
   toast(T('🙏 Noted. We will remind you the day before and 1 hour before.','🙏 నమోదైంది. ఒక రోజు ముందు, ఒక గంట ముందు గుర్తు చేస్తాం.','🙏 नोट हो गया। एक दिन पहले और एक घंटा पहले याद दिलाएँगे।'));return}
  var h=t.closest('.sc-hero[data-e27]');
  if(h&&!t.closest('a,button,input,select,label')){ev.preventDefault();ev.stopPropagation();
   if(h.getAttribute('data-l27')){var j=h.querySelector('a.sc-b,[data-act="paray"]');if(j){j.click();return}}
   satGo(h.getAttribute('data-e27'))}},true);

 /* ---------- 2 progress line under the name (As now Home only) ---------- */
 function pl27(){var old=document.querySelectorAll('#app .pl27');for(var i=0;i<old.length;i++)old[i].remove();
  if(S.pl27==='off'||(S.hds||'')!==''||view!=='home'||HT!=='today'||OWNP)return;
  var t=document.querySelector('#app .dh h1.dh-t');if(!t)return;
  var L=S.learned.length,Tt=TOTAL;try{if(nf83()){var F=b84Fc();L=F.L;Tt=F.T}}catch(e){}
  var pc=Math.round(L/Math.max(1,Tt)*100),d=0,n=0,k=document.querySelector('#app .tck-n'),m=k&&/(\d+)\D+(\d+)/.exec(k.textContent||'');if(m){d=+m[1];n=+m[2]}
  var all=n&&d>=n;
  t.insertAdjacentHTML('afterend','<span class="pl27 notr'+(all?' ok':'')+'" data-act="sdo" role="button" aria-label="'+esc(T('My progress','నా ప్రగతి','मेरी प्रगति'))+': '+L+' / '+Tt+'"><span class="pl27-b"><i style="width:'+Math.max(2,Math.min(100,pc))+'%"></i></span><span class="pl27-t"><span>'+L+' / '+Tt+' · '+pc+'%</span>'+(n?'<span class="pl27-d">'+(all?'✓ '+T('Today done','ఈరోజు పూర్తి','आज पूरा'):T('Today','ఈరోజు','आज')+': '+d+' '+T('of','/','में से')+' '+n+' '+T('done','పూర్తి','पूरे'))+'</span>':'')+'</span></span>')}
 /* Time capsule row on the You page (after "How the app works") */
 function tcRow(){if(view!=='home'||HT!=='me'||OWNP||document.querySelector('#app [data-act="tc27"]'))return;var L=document.querySelectorAll('#app .swst-it[data-act="lpopen"]'),a=L[L.length-1];if(!a)return;
  var c=a.cloneNode(true);c.setAttribute('data-act','tc27');c.removeAttribute('data-v');var b=c.querySelector('b'),m=c.querySelector('small'),f=c.firstElementChild;
  if(b)b.textContent=T('Time capsule','టైమ్ క్యాప్సూల్','टाइम कैप्सूल');if(m)m.textContent=T('How the app looked before','ముందు యాప్ ఎలా ఉండేది','पहले ऐप कैसा था');if(f&&f!==b&&!f.contains(b))f.textContent='🕰';a.insertAdjacentElement('afterend',c)}
 var _r=render;render=function(){var x=_r.apply(this,arguments);try{pl27()}catch(e){}try{tcRow()}catch(e){}return x};
 var _s=W.b20Set;W.b20Set=function(){var v=S.pl27==='off'?'off':'on';return '<h2>📊 '+T('Progress under the name','పేరు కింద ప్రగతి','नाम के नीचे प्रगति')+'</h2><div class="chips">'
  +[['on',T('Show ★','చూపించు ★','दिखाएँ ★')],['off',T('Hide (as before)','దాచు (ముందులా)','छिपाएँ (पहले जैसा)')]].map(function(o){return '<button class="chip" data-act="uiab" data-v="pl27:'+o[0]+'" aria-pressed="'+(v===o[0])+'">'+o[1]+'</button>'}).join('')
  +'</div><div class="mute" style="margin:-2px 0 10px">'+T('As now design: a slim line under Sloka Guru with all you have learned and today’s practice.','As now డిజైన్: Sloka Guru కింద సన్నని గీత.','As now डिज़ाइन: Sloka Guru के नीचे पतली पट्टी।')+'</div>'+(_s?_s():'')};

 /* ---------- 11 auto-scroll in the readers ---------- */
 var AS={on:0,sp:+S.as27||2,raf:0,last:0,hold:0,wl:null,wait:0,acc:0},SPD=[0,16,28,44];
 function rd(){return document.getElementById('b20tp')||document.getElementById('b10rd')}
 function asBtn(){var b=document.getElementById('as27'),r=rd(),cover=document.getElementById('b26ab')||document.getElementById('zv27');
  if(!r||cover){if(b)b.remove();if(AS.on)asStop();return}
  if(!b){b=document.createElement('button');b.id='as27';b.className='notr';b.setAttribute('aria-label',T('Auto-scroll','ఆటో స్క్రోల్','अपने-आप स्क्रॉल'));document.body.appendChild(b)}
  var lb=AS.on?'⇣ '+['',T('Slow','నెమ్మది','धीमा'),T('Medium','మధ్యమ','मध्यम'),T('Fast','వేగం','तेज़')][AS.sp]:'⇣ '+T('Scroll','స్క్రోల్','स्क्रॉल');
  if(b.textContent!==lb)b.textContent=lb;b.classList.toggle('on',!!AS.on)}
 function asStop(){AS.on=0;cancelAnimationFrame(AS.raf);AS.raf=0;try{if(AS.wl)AS.wl.release()}catch(e){}AS.wl=null}
 function asStart(){AS.on=1;AS.last=0;AS.acc=0;try{if(navigator.wakeLock)navigator.wakeLock.request('screen').then(function(w){AS.wl=w}).catch(function(){})}catch(e){}AS.raf=requestAnimationFrame(asTick)}
 function asTick(ts){if(!AS.on)return;AS.raf=requestAnimationFrame(asTick);var r=rd();if(!r){asStop();return}
  var dt=AS.last?Math.min(80,ts-AS.last):0;AS.last=ts;if(Date.now()<AS.hold||Date.now()<AS.wait)return;
  var max=r.scrollHeight-r.clientHeight;
  if(r.scrollTop>=max-2){var nx=r.querySelector('[data-t20="s"][data-v="1"]:not([disabled])');
   if(nx&&r.id==='b20tp'&&!r.querySelector('[data-t20="v"][data-v="all"][aria-pressed="true"]')){AS.wait=Date.now()+2500;setTimeout(function(){if(AS.on&&rd()===r){nx.click();setTimeout(function(){var q=rd();if(q)q.scrollTop=0},60)}},2400)}
   else{asStop();asBtn();toast(T('The end 🙏','ముగింపు 🙏','समाप्त 🙏'))}return}
  AS.acc+=SPD[AS.sp]*dt/1000*(parseFloat(getComputedStyle(r).fontSize)/16||1);if(AS.acc>=1){var p=Math.floor(AS.acc);AS.acc-=p;r.scrollTop+=p}}
 document.addEventListener('click',function(ev){var b=ev.target.closest&&ev.target.closest('#as27');if(!b)return;ev.preventDefault();ev.stopPropagation();
  if(!AS.on){asStart();toast(T('Auto-scroll on. Tap ⇣ again for faster, or touch the text to pause.','ఆటో స్క్రోల్ మొదలైంది. వేగం మార్చడానికి ⇣ మళ్లీ నొక్కండి.','स्क्रॉल चालू। तेज़ करने के लिए ⇣ फिर दबाएँ।'))}
  else if(AS.sp<3){AS.sp++;S.as27=AS.sp;sv()}else{AS.sp=1;S.as27=1;sv();asStop()}asBtn()},true);
 ['touchstart','wheel','mousedown'].forEach(function(n){document.addEventListener(n,function(ev){if(AS.on&&ev.target.closest&&!ev.target.closest('#as27')&&rd()&&rd().contains(ev.target))AS.hold=Date.now()+2500},{passive:true})});
 document.addEventListener('touchend',function(){if(AS.on)AS.hold=Date.now()+1500},{passive:true});
 document.addEventListener('visibilitychange',function(){if(document.hidden&&AS.on){asStop();asBtn()}});
 setInterval(asBtn,500);

 /* ---------- 15 pictures in the readers open full screen ---------- */
 function zvOpen(src){var o=document.getElementById('zv27');if(o)o.remove();o=document.createElement('div');o.id='zv27';o.className='notr';
  o.innerHTML='<button class="zv-x" aria-label="Close">✕</button><div class="zv-s"><img src="'+esc(src)+'" alt=""></div><small>'+T('Pinch or double-tap to zoom','జూమ్ చేయడానికి రెండుసార్లు నొక్కండి','ज़ूम के लिए दो बार टैप करें')+'</small>';
  document.body.appendChild(o);var im=o.querySelector('img'),s=o.querySelector('.zv-s'),lt=0;
  o.querySelector('.zv-x').onclick=function(){o.remove()};
  s.addEventListener('click',function(e){var n=Date.now();if(n-lt<350){o.classList.toggle('z');if(o.classList.contains('z')){s.scrollLeft=(s.scrollWidth-s.clientWidth)/2;s.scrollTop=(s.scrollHeight-s.clientHeight)/3}}lt=n})}
 document.addEventListener('click',function(ev){var im=ev.target.closest&&ev.target.closest('#b20tp img.t20-i');if(!im||im.closest('[data-t20="o"]')||im.closest('#b20hm'))return;ev.preventDefault();ev.stopPropagation();zvOpen(im.getAttribute('src'))},true);
 W.addEventListener('popstate',function(){var o=document.getElementById('zv27');if(o)o.remove()});

 /* ---------- 5 Time capsule (You › More) ---------- */
 var TC=null;
 W.tc27=function(){function draw(){var o=document.getElementById('tc27');if(!o){o=document.createElement('div');o.id='tc27';o.className='notr';document.body.appendChild(o)}
   o.innerHTML='<div class="tc-w"><div class="tc-h"><button class="tc-x" aria-label="Close">✕</button><div><b>🕰 '+T('Time capsule','టైమ్ క్యాప్సూల్','टाइम कैप्सूल')+'</b><small>'+T('How Sloka Guru looked before, newest first','ముందు యాప్ ఎలా ఉండేదో','पहले ऐप कैसा दिखता था')+'</small></div></div>'
    +TC.items.map(function(x){return '<div class="tc-i"><div class="tc-d"><span>'+esc(x.d)+'</span><em>'+esc(x.b)+'</em></div><b>'+esc(x.t)+'</b><p>'+esc(x.s)+'</p>'+(x.img?'<img src="'+esc(x.img)+'" alt="" loading="lazy">':'')+(x.open?'<a href="'+esc(x.open)+'" target="_blank" rel="noopener">'+T('Open this version','ఈ వెర్షన్ తెరవండి','यह संस्करण खोलें')+' ↗</a>':'')+'</div>'}).join('')
    +'<p class="tc-f">'+T('Everything removed from the app is also kept on GitHub, so any of it can come back.','యాప్ నుండి తీసినవన్నీ GitHubలో భద్రంగా ఉన్నాయి.','ऐप से हटाया सब कुछ GitHub पर सुरक्षित है।')+'</p></div>';
   o.querySelector('.tc-x').onclick=function(){o.remove()};
   o.querySelectorAll('.tc-i img').forEach(function(im){im.onclick=function(){zvOpen(im.getAttribute('src'))}})}
  if(TC)return draw();fetch('content/time-capsule.json').then(function(r){return r.json()}).then(function(j){TC=j;draw()}).catch(function(){toast(T('Could not open it. Please try again when online.','తెరవలేకపోయాం.','खुल नहीं सका।'))})};
 document.addEventListener('click',function(ev){var b=ev.target.closest&&ev.target.closest('[data-act="tc27"]');if(!b)return;ev.preventDefault();ev.stopPropagation();tc27()},true);

 css('#t27{position:fixed;left:50%;bottom:calc(96px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:100100;max-width:88vw;padding:10px 16px;border-radius:14px;background:#2e2220;color:#fff;font:600 14px/1.4 system-ui,sans-serif;box-shadow:0 6px 20px rgba(0,0,0,.25);text-align:center}'
  +'#app .pl27{display:block;width:min(240px,64%);margin:2px auto 6px;text-align:center;cursor:pointer}#app .pl27-b{display:block;height:6px;border-radius:9px;background:#efdcb4;overflow:hidden}#app .pl27-b i{display:block;height:100%;border-radius:9px;background:var(--acc,#0f6b6b)}#app .pl27.ok .pl27-b i{background:#3f7d3a}'
  +'#app .pl27-t{display:flex;justify-content:space-between;gap:8px;margin-top:3px;font:600 12px/1.3 system-ui,sans-serif;color:#6b4a1f}#app .pl27-d{color:var(--acc,#0f6b6b)}#app .pl27.ok .pl27-d{color:#3f7d3a}'
  +'#app .tck-im27{display:inline-block!important;width:26px!important;height:26px!important;vertical-align:-7px;margin-right:7px;border-width:1.5px!important;flex:none}'
  +'.sc-o27{margin:8px 0 2px;font-size:.86rem;line-height:1.45;opacity:.92}.sc-o27 b{display:inline-block;margin-right:6px;padding:1px 8px;border-radius:99px;background:rgba(217,166,46,.22);font-size:.75rem;letter-spacing:.03em;text-transform:uppercase}.sc-o27 i{font-style:normal;opacity:.6}.sc-hero[data-e27]{cursor:pointer}'
  +'#b26ab .a26-h{position:sticky;top:0;z-index:2;background:#fbf6ec;padding:6px 0 8px;margin-top:-6px}#b26ab .a26-x{flex:none;width:44px;height:44px;margin:0;padding:0;border-radius:50%;border:1.5px solid #d9b56a;background:#fff;color:#5a3a12;font-size:18px}#b26ab .a26-go{position:sticky;bottom:calc(8px + env(safe-area-inset-bottom,0px));box-shadow:0 6px 18px rgba(15,107,107,.3)}'
  +'@media(max-width:380px){#b26ab .a26-h img{width:48px;height:48px}#b26ab .a26-h b{font-size:1.1rem}#b26ab .a26-l button{padding:0 7px}}'
  +'#as27{position:fixed;left:12px;bottom:calc(92px + env(safe-area-inset-bottom,0px));z-index:100005;min-height:40px;padding:0 14px;border-radius:99px;border:1.5px solid #d9b56a;background:rgba(255,253,248,.94);color:#5a3a12;font:700 14px system-ui,sans-serif;box-shadow:0 4px 14px rgba(0,0,0,.12)}#as27.on{background:#0f6b6b;color:#fff;border-color:#0f6b6b}html[data-f26] #as27{bottom:calc(16px + env(safe-area-inset-bottom,0px))}'
  +'#zv27{position:fixed;inset:0;z-index:100200;background:#111;display:flex;flex-direction:column}#zv27 .zv-s{flex:1;overflow:auto;display:flex;align-items:center;justify-content:center;touch-action:pinch-zoom pan-x pan-y}#zv27 img{max-width:100%;max-height:100%;object-fit:contain}#zv27.z .zv-s{display:block}#zv27.z img{max-width:none;max-height:none;width:220%}'
  +'#zv27 .zv-x{position:absolute;top:calc(10px + env(safe-area-inset-top,0px));right:12px;z-index:2;width:46px;height:46px;border-radius:50%;border:0;background:rgba(255,255,255,.9);font-size:20px}#zv27 small{color:#bbb;text-align:center;padding:6px 0 calc(10px + env(safe-area-inset-bottom,0px));font:13px system-ui,sans-serif}'
  +'#b20tp .t20-2 .t20-i,#b20tp .t20-c>.t20-i{cursor:zoom-in}'
  +'#tc27{position:fixed;inset:0;z-index:100010;overflow-y:auto;background:#fbf6ec;color:#2e2220;font:16px/1.5 system-ui,-apple-system,sans-serif}.tc-w{max-width:560px;margin:0 auto;padding:calc(10px + env(safe-area-inset-top,0px)) 14px 40px}'
  +'.tc-h{position:sticky;top:0;z-index:2;display:flex;align-items:center;gap:12px;padding:8px 0 10px;background:#fbf6ec}.tc-h b{display:block;font:700 1.3rem Georgia,serif;color:#7a1f2b}.tc-h small{color:#6b5443}.tc-x{flex:none;width:44px;height:44px;border-radius:50%;border:1.5px solid #d9b56a;background:#fff;font-size:18px;margin:0;padding:0}'
  +'.tc-i{position:relative;margin:0 0 14px 10px;padding:12px 14px 14px;border-left:3px solid #d9a62e;background:#fffdf8;border-radius:0 14px 14px 0}.tc-i:before{content:"";position:absolute;left:-9px;top:16px;width:13px;height:13px;border-radius:50%;background:#d9a62e;border:2px solid #fbf6ec}'
  +'.tc-d{display:flex;justify-content:space-between;gap:8px;font-size:.8rem;color:#8a5a00;font-weight:700}.tc-d em{font-style:normal;color:#0f5c5c}.tc-i>b{display:block;margin-top:2px;color:#2e2220}.tc-i p{margin:2px 0 8px;font-size:.92rem;color:#5d4837}.tc-i img{display:block;width:100%;border-radius:10px;border:1px solid #ecdcb8;cursor:zoom-in}.tc-i a{display:inline-block;margin-top:8px;font-weight:700;color:#0f6b6b}.tc-f{text-align:center;color:#6b5443;font-size:.85rem}');
 render(1)})();
