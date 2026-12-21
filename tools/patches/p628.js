
/* ===== b628 ===== */
/* b628 (21 Dec 2026). Owner said yes to the previews of 21 Dec (canvas "Sloka Guru previews 21 Dec"):
   8+13 Learn: "Stotras · Slokas · Pāśurams" tiles at the top (each with its own progress), Continue where you left off;
        the old Learn by heart and Stotras & books lists are hidden (still in the page, so every button keeps working).
   9    Stotra reader: top bar is only ✕, the name and Aa. Aa opens one sheet: letters, Text/Easy, size, scroll by itself,
        meaning language, About, Full screen. The number strip is replaced by "n / max ▾" in the bottom bar.
   18   Today's practice: each stotra row shows its own count (done / all).
   Also: Today's practice keeps Revise and New on one line (2 numbers + "+N"); RSVP: answer is "saved", with a
        WhatsApp button to tell the organiser (WhatsApp app first, then the web link); a "can't come" answer shows on the card. */
(function(){
 var W=window;
 function T(e,t,h){return S.lang==='te'&&t?t:S.lang==='hi'&&h?h:e}
 function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
 function css(t){var c=document.createElement('style');c.id='b628css';c.textContent=t;document.head.appendChild(c)}
 function toast(t){var o=document.getElementById('t27');if(o)o.remove();o=document.createElement('div');o.id='t27';o.className='notr';o.textContent=t;document.body.appendChild(o);setTimeout(function(){if(o.parentNode)o.remove()},3400)}

 /* ---------- WhatsApp: open the app itself first (the web link often does nothing inside a Home Screen app) ---------- */
 W.waOpen28=function(u){var m=/^https:\/\/wa\.me\/(\d*)\?text=(.*)$/.exec(u||''),app=m?'whatsapp://send?'+(m[1]?'phone='+m[1]+'&':'')+'text='+m[2]:'';
  var gone=false,h=function(){if(document.hidden)gone=true};document.addEventListener('visibilitychange',h);
  if(app){try{location.href=app}catch(e){}}
  setTimeout(function(){document.removeEventListener('visibilitychange',h);if(!gone){var w=null;try{w=window.open(u,'_blank')}catch(e){}if(!w)location.href=u}},app?1400:0)};
 document.addEventListener('click',function(ev){var a=ev.target.closest&&ev.target.closest('a.wa28');if(!a)return;ev.preventDefault();ev.stopPropagation();waOpen28(a.getAttribute('href'))},true);

 /* ---------- 8+13 Learn tiles ---------- */
 W.b20Go&&(function(){var g=W.b20Go;W.b20Go=function(id,v,n){S.last28={c:id,t:Date.now()};sv();return g.apply(this,arguments)}})();
 document.addEventListener('click',function(ev){var b=ev.target.closest&&ev.target.closest('[data-b10="rdo"]');if(b&&b.getAttribute('data-v')){S.last28={c:b.getAttribute('data-v'),t:Date.now()};sv()}},true);
 var NM={tp:['Tiruppāvai','తిరుప్పావై','तिरुप्पावै'],nk:['Nārāyaṇa Kavacham','నారాయణ కవచం','नारायण कवचम्'],lk:['Lakṣmī Aṣṭottaram','లక్ష్మీ అష్టోత్తరం','लक्ष्मी अष्टोत्तरम्'],hc:['Hanuman Chalisa','హనుమాన్ చాలీసా','हनुमान चालीसा']};
 function lg28(){var old=document.querySelectorAll('#app .lg28');for(var i=0;i<old.length;i++)old[i].remove();
  if(view!=='home'||HT!=='lib'||OWNP||LP)return;var q=document.querySelector('#app .libq');if(!q)return;var c=q.parentElement;
  var kids=[].slice.call(c.children),hd=function(re){return kids.filter(function(x){return /\bhh\b/.test(x.className)&&re.test(x.textContent)})[0]};
  
  var vs=c.querySelector('[data-act="ht"][data-v="today"]'),hl=c.querySelector('[data-act="ht"][data-v="hc"]'),rd=function(k){return c.querySelector('[data-b10="rdo"][data-v="'+k+'"]')},bk=c.querySelector('[data-b10="shelf"]');
  var sub=function(el){var s=el&&el.querySelector('small');return s?s.textContent:''},img=function(el){if(!el)return '';var s=el.querySelector('img');if(s)return s.getAttribute('src');var L=el.querySelectorAll('[style*="url("]');for(var i=0;i<L.length;i++){var m=/url\(\s*["'&quot;]*([^"')&]+)/.exec(L[i].getAttribute('style')||'');if(m)return m[1]}return ''};
  var T5=[];
  if(vs)T5.push({k:'vs',n:T('Vishnu Sahasranamam','విష్ణు సహస్రనామం','विष्णु सहस्रनाम'),s:S.learned.length+' '+T('of 108 learned','/108 నేర్చుకున్నారు','/108 सीखे'),p:S.learned.length/108,im:img(vs),el:vs});
  if(rd('hc')||hl){var hn=0;try{hn=S.hc&&S.hc.on?hcN():0}catch(e){}T5.push({k:'hc',n:T.apply(null,NM.hc),s:S.hc&&S.hc.on?hn+' '+T('of 43 learned','/43 నేర్చుకున్నారు','/43 सीखे'):sub(rd('hc'))||'40 verses',p:S.hc&&S.hc.on?hn/43:null,im:img(rd('hc'))||img(hl),el:rd('hc')||hl,lh:hl})}
  ['tp','nk','lk'].forEach(function(k){var e=rd(k);if(e)T5.push({k:k,n:T.apply(null,NM[k]),s:sub(e),im:img(e),el:e})});
  if(!T5.length)return;
  var L=S.last28&&Date.now()-S.last28.t<14*864e5&&T5.filter(function(x){return x.k===S.last28.c})[0];
  var h='<div class="lg28 notr">'+(L?'<button class="lg-cn" data-l28="'+L.k+'">'+(L.im?'<span class="lg-ci" style="background-image:url(\''+esc(L.im)+'\')"></span>':'')+'<span><small>'+T('Continue where you left off','ఆపిన చోటు నుండి','जहाँ छोड़ा था वहीं से')+'</small><b>'+esc(L.n)+'</b></span><i>›</i></button>':'')
   +'<div class="lg-h"><span>'+T('Stotras · Slokas · Pāśurams','స్తోత్రాలు · శ్లోకాలు · పాశురాలు','स्तोत्र · श्लोक · पाशुरम्')+'</span></div><div class="lg-g">'
   +T5.map(function(x){return '<div class="lg-t"><button class="lg-b" data-l28="'+x.k+'"><span class="lg-i"'+(x.im?' style="background-image:url(\''+esc(x.im)+'\')"':'')+'>'+(x.im?'':'🪷')+'</span><b>'+esc(x.n)+'</b>'+(x.p!=null?'<span class="lg-p"><i style="width:'+Math.max(2,Math.round(x.p*100))+'%"></i></span>':'')+'<small>'+esc(x.s)+'</small></button>'
    +(x.k==='hc'&&x.lh?'<button class="lg-lh" data-l28="hcl">🎯 '+T('Learn by heart','కంఠస్థం','कंठस्थ')+'</button>':'')+'</div>'}).join('')
   +(bk?'<button class="lg-t lg-bk" data-l28="bk"><b>📚 '+T('Books','పుస్తకాలు','पुस्तकें')+'</b><small>'+T('Read the full books','పూర్తి పుస్తకాలు','पूरी पुस्तकें')+'</small></button>':'')+'</div></div>';
  (c.querySelector('.ltoday')||q).insertAdjacentHTML('afterend',h);
  lg28.map={};T5.forEach(function(x){lg28.map[x.k]=x.el});lg28.map.hcl=hl;lg28.map.bk=bk}
 document.addEventListener('click',function(ev){var b=ev.target.closest&&ev.target.closest('[data-l28]');if(!b)return;ev.preventDefault();ev.stopPropagation();
  var e=(lg28.map||{})[b.getAttribute('data-l28')];if(e)e.click()},true);

 /* ---------- 9 reader: Aa sheet and number picker ---------- */
 function R(){return document.getElementById('b20tp')}
 function q(sel){var r=R();return r?r.querySelector(sel):null}
 function seg(lbl,items){return '<div class="aa-s"><small>'+lbl+'</small><div class="aa-g">'+items.map(function(x){return '<button data-a28p="'+esc(x[0])+'"'+(x[2]?' aria-pressed="true"':'')+'>'+x[1]+'</button>'}).join('')+'</div></div>'}
 function pr(sel){var e=q(sel);return !!(e&&e.getAttribute('aria-pressed')==='true')}
 function aaDraw(){var o=document.getElementById('aa28');if(!o){o=document.createElement('div');o.id='aa28';o.className='notr';document.body.appendChild(o);
   o.addEventListener('click',function(ev){if(ev.target===o){o.remove();return}var b=ev.target.closest('[data-a28p]');if(!b)return;var v=b.getAttribute('data-a28p');
    if(v==='x'){o.remove();return}if(v.indexOf('as:')===0){W.as27set&&as27set(+v.slice(3))}else{var t=q(v);if(t)t.click();if(/data-b26/.test(v)){o.remove();return}}
    setTimeout(function(){if(document.getElementById('aa28'))aaDraw()},90)})}
  var sp=W.as27get?as27get():0,h='<div class="aa-w"><div class="aa-bar"></div><div class="aa-t"><b>'+T('Reading settings','చదివే విధానం','पढ़ने की सेटिंग')+'</b><button data-a28p="x" aria-label="Close">✕</button></div>';
  if(q('[data-t20="sc"]'))h+=seg(T('Letters','లిపి','लिपि'),[['[data-t20="sc"][data-v="t"]','తెలుగు',pr('[data-t20="sc"][data-v="t"]')],['[data-t20="sc"][data-v="d"]','हिन्दी',pr('[data-t20="sc"][data-v="d"]')],['[data-t20="sc"][data-v="l"]','English',pr('[data-t20="sc"][data-v="l"]')]]);
  if(q('[data-t20="ez"]'))h+=seg(T('Text','పాఠం','पाठ'),[['[data-t20="ez"][data-v=""]',T('As written','పాఠం','जैसा लिखा'),pr('[data-t20="ez"][data-v=""]')],['[data-t20="ez"][data-v="1"]',T('Easy (split words)','సులభం','आसान'),pr('[data-t20="ez"][data-v="1"]')]]);
  h+='<div class="aa-s"><small>'+T('Size','అక్షర పరిమాణం','आकार')+'</small><div class="aa-sz"><button data-a28p=\'[data-t20="fs"][data-v="-1"]\'>A−</button><span>'+T('Smaller · bigger','చిన్నది · పెద్దది','छोटा · बड़ा')+'</span><button data-a28p=\'[data-t20="fs"][data-v="1"]\' class="big">A+</button></div></div>';
  h+=seg(T('Scroll by itself','దానంతట అదే స్క్రోల్','अपने-आप स्क्रॉल'),[['as:0',T('Off','ఆఫ్','बंद'),!sp],['as:1',T('Slow','నెమ్మది','धीमा'),sp===1],['as:2',T('Medium','మధ్యమ','मध्यम'),sp===2],['as:3',T('Fast','వేగం','तेज़'),sp===3]]);
  if(q('[data-t20="ml"]'))h+=seg(T('Meaning in','భావం భాష','अर्थ की भाषा'),[['[data-t20="ml"][data-v="en"]','English',pr('[data-t20="ml"][data-v="en"]')],['[data-t20="ml"][data-v="te"]','తెలుగు',pr('[data-t20="ml"][data-v="te"]')],['[data-t20="ml"][data-v="hi"]','हिन्दी',pr('[data-t20="ml"][data-v="hi"]')]]);
  h+='<div class="aa-2">'+(q('[data-b26="ab"]')?'<button data-a28p=\'[data-b26="ab"]\'>ⓘ '+T('About this stotra','ఈ స్తోత్రం గురించి','इस स्तोत्र के बारे में')+'</button>':'')+(q('[data-b26="full"]')?'<button data-a28p=\'[data-b26="full"]\'>⛶ '+T('Full screen','పూర్తి స్క్రీన్','पूर्ण स्क्रीन')+'</button>':'')+'</div>'
   +'<p class="aa-f">'+T('Same settings in every stotra. They stay for next time.','అన్ని స్తోత్రాల్లో ఇవే సెట్టింగ్స్.','हर स्तोत्र में यही सेटिंग।')+'</p></div>';
  o.innerHTML=h}
 function numDraw(){var o=document.getElementById('aa28');if(o)o.remove();o=document.createElement('div');o.id='aa28';o.className='notr';document.body.appendChild(o);
  var L=[].slice.call(document.querySelectorAll('#b20tp .t20-p [data-t20="n"]'));
  o.innerHTML='<div class="aa-w"><div class="aa-bar"></div><div class="aa-t"><b>'+T('Go to a verse','శ్లోకానికి వెళ్ళండి','श्लोक पर जाएँ')+'</b><button data-a28p="x" aria-label="Close">✕</button></div><div class="aa-n">'
   +L.map(function(b){return '<button data-a28n="'+b.getAttribute('data-v')+'"'+(b.getAttribute('aria-pressed')==='true'?' aria-pressed="true"':'')+(b.classList.contains('t')?' class="t"':'')+'>'+b.innerHTML+'</button>'}).join('')+'</div></div>';
  o.addEventListener('click',function(ev){if(ev.target===o||ev.target.closest('[data-a28p="x"]')){o.remove();return}var b=ev.target.closest('[data-a28n]');if(!b)return;var t=q('.t20-p [data-t20="n"][data-v="'+b.getAttribute('data-a28n')+'"]');o.remove();if(t)t.click()})}
 document.addEventListener('click',function(ev){var b=ev.target.closest&&ev.target.closest('[data-a28]');if(!b)return;ev.preventDefault();ev.stopPropagation();if(b.getAttribute('data-a28')==='num')numDraw();else aaDraw()},true);
 setInterval(function(){var o=document.getElementById('aa28');if(o&&!R())o.remove()},600);

 /* ---------- after each render ---------- */
 var _r=render;render=function(){var x=_r.apply(this,arguments);try{lg28()}catch(e){}return x};

 css('.hid28{display:none!important}#app .hh:has(+ .rlist [data-act="ht"][data-v="today"]),#app .rlist:has(> [data-act="ht"][data-v="today"]),html body #app div.hh:has(+ .rlist > [data-b10=\"rdo\"]),#app .rlist:has(> [data-b10="rdo"]){display:none!important}'
  +'#app .lg28{display:flex;flex-direction:column;gap:10px;margin:10px 0 6px}#app .lg-cn{display:flex;align-items:center;gap:12px;width:100%;padding:10px 14px;border:0;border-radius:16px;background:var(--acc,#0f6b6b);color:#fff;text-align:left;font:inherit}#app .lg-cn span{display:flex;flex-direction:column;flex:1}#app .lg-cn small{font-size:.78rem;opacity:.9}#app .lg-cn b{font-size:1rem}#app .lg-cn i{font-style:normal;font-size:1.3rem}'
  +'#app .lg-ci{flex:none;width:40px;height:40px;border-radius:50%;background:#fff center/cover;border:2px solid #ffe08a}'
  +'#app .lg-h{display:flex;align-items:center;gap:8px;margin-top:4px;font:800 .8rem system-ui,sans-serif;letter-spacing:.06em;color:#7a1f2b;text-transform:uppercase}#app .lg-h:after{content:"";flex:1;height:1px;background:#e3cf9e}'
  +'#app .lg-g{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}#app .lg-t{display:flex;flex-direction:column;gap:6px;min-width:0}'
  +'#app .lg-b,#app .lg-bk{display:flex;flex-direction:column;align-items:flex-start;gap:5px;width:100%;flex:1;padding:12px;border-radius:16px;background:#fffdf8;border:1.5px solid #ecdcb8;text-align:left;font:inherit;color:#2e2220}#app .lg-b b,#app .lg-bk b{font-size:.95rem;line-height:1.25}#app .lg-b small,#app .lg-bk small{font-size:.78rem;color:#6b5443;line-height:1.3}'
  +'#app .lg-i{width:46px;height:46px;border-radius:50%;background:#f3e6c8 center/cover;border:2px solid #d9a62e;display:flex;align-items:center;justify-content:center;font-size:1.4rem}#app .lg-p{display:block;width:100%;height:5px;border-radius:5px;background:#efdcb4;overflow:hidden}#app .lg-p i{display:block;height:100%;background:var(--acc,#0f6b6b);border-radius:5px}'
  +'#app .lg-lh{min-height:38px;border-radius:12px;border:1.5px solid #d9b56a;background:#fff3d6;color:#5a3a12;font:700 .82rem system-ui,sans-serif}#app .lg-bk{justify-content:center;border-style:dashed}'
  +'#b20tp .t20-h .t20-a,#b20tp .t20-h .t20-sg.s,#b20tp .t20-h .t20-p,#b20tp .t20-v .t22-t,#b20tp .t20-m summary .t20-sg{display:none!important}'
  +'#b20tp .t20-aa{flex:none;margin-left:auto;min-width:56px;height:44px;padding:0 14px;border-radius:22px;border:1.5px solid #d9b56a;background:#fff;color:#5a3a12;font:700 17px Georgia,serif}'
  +'#b20tp .t20-nb{min-height:44px;padding:0 16px;border-radius:99px;border:1.5px solid #d9b56a;background:#fff;color:#5a3a12;font:700 15px system-ui,sans-serif}'
  +'#aa28{position:fixed;inset:0;z-index:100150;background:rgba(30,20,10,.45);display:flex;align-items:flex-end;justify-content:center}#aa28 .aa-w{width:100%;max-width:520px;max-height:88vh;overflow-y:auto;background:#fbf6ec;border-radius:24px 24px 0 0;padding:8px 18px calc(18px + env(safe-area-inset-bottom,0px));box-sizing:border-box;font:16px system-ui,-apple-system,sans-serif;color:#2e2220}'
  +'#aa28 .aa-bar{width:44px;height:5px;border-radius:3px;background:#d8c8a8;margin:0 auto 6px}#aa28 .aa-t{display:flex;align-items:center;margin-bottom:6px}#aa28 .aa-t b{flex:1;font:700 1.25rem Georgia,serif;color:#7a1f2b}#aa28 .aa-t button{width:44px;height:44px;border-radius:50%;border:1.5px solid #d9b56a;background:#fff;font-size:17px}'
  +'#aa28 .aa-s{margin:10px 0}#aa28 .aa-s>small{display:block;font-weight:700;color:#6b5443;font-size:.82rem;margin-bottom:6px}#aa28 .aa-g{display:flex;border:1.5px solid #d9b56a;border-radius:99px;overflow:hidden;background:#fff}#aa28 .aa-g button{flex:1;min-height:44px;border:0;background:transparent;color:#5a3a12;font:600 15px system-ui,sans-serif}#aa28 .aa-g button[aria-pressed="true"]{background:#0f6b6b;color:#fff}'
  +'#aa28 .aa-sz{display:flex;align-items:center;gap:10px}#aa28 .aa-sz button{width:60px;height:46px;border-radius:12px;border:1.5px solid #d9b56a;background:#fff;font:700 15px Georgia,serif}#aa28 .aa-sz button.big{font-size:21px}#aa28 .aa-sz span{flex:1;text-align:center;color:#6b5443;font-size:.85rem}'
  +'#aa28 .aa-2{display:flex;gap:10px;margin-top:14px}#aa28 .aa-2 button{flex:1;min-height:46px;border-radius:14px;border:1.5px solid #d9b56a;background:#fff;color:#5a3a12;font:600 14px system-ui,sans-serif}#aa28 .aa-f{text-align:center;color:#6b5443;font-size:.8rem;margin:12px 0 0}'
  +'#aa28 .aa-n{display:grid;grid-template-columns:repeat(auto-fill,minmax(52px,1fr));gap:8px;padding:6px 0}#aa28 .aa-n button{min-height:46px;border-radius:12px;border:1.5px solid #ecdcb8;background:#fff;font:700 15px system-ui,sans-serif;color:#2e2220}#aa28 .aa-n button.t{border-color:#d9a62e;background:#fff3d6}#aa28 .aa-n button[aria-pressed="true"]{background:#0f6b6b;color:#fff;border-color:#0f6b6b}'
  +'#app .tck-1l{display:flex;flex-wrap:nowrap;align-items:center;gap:10px;overflow:hidden;white-space:nowrap}#app .tck-1l .tck-c{display:inline-flex;flex-wrap:nowrap;align-items:center;white-space:nowrap;margin:0}#app .tck-cnt{flex:none;margin-left:6px;font:700 .8rem system-ui,sans-serif;color:var(--acc,#0f6b6b);align-self:center}'
  +'#app .sev-ok small a{color:#0f6b6b;font-weight:700;white-space:nowrap}');
 render(1)})();
