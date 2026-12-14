/* b587 (owner 14 Dec): see tools/patches/p587.py for the list */
/* (1) Language sheet in practice / revision / verse player: Read aloud in = the verse's own letters, English, or Off (was always labelled English) */
function b87RaK(c){if(S.prshow==='scr')return 'off';return S.rde&&(c==='te'||c==='hi')?'en':'same'}
function b87RaO(c){var n={te:'తెలుగు',hi:'हिन्दी'}[c];return (n?[['same',n],['en','English']]:[['same','English']]).concat([['off','Off']])}
function b87RaSeg(c){var k=b87RaK(c);return '<div class="l1seg">'+b87RaO(c).map(function(x){return '<button data-act="l1ra" data-v="'+x[0]+'" aria-pressed="'+(k===x[0])+'">'+x[1]+'</button>'}).join('')+'</div>'+
 '<div class="l1n">'+(c==='te'||c==='hi'?'Read aloud in the verse’s own letters, in English letters, or Off (verse only).':'Read aloud is in English letters, or Off (verse only).')+'</div>'}
document.addEventListener('click',function(ev){var b=ev.target&&ev.target.closest&&ev.target.closest('[data-act=l1ra]');if(!b)return;ev.stopPropagation();ev.preventDefault();var v=b.getAttribute('data-v');
 if(v==='off'){S.prshow='scr';S.fcshow='scr'}else{if(S.prshow==='scr'||!S.prshow){S.prshow='both'}if((S.fcshow||'both')==='scr')S.fcshow='both';if(v==='en')S.rde=1;else delete S.rde}
 sv();render()},true);

/* (2) Verse a little smaller than Read aloud, each line of the verse on one row when it can be (min 16 px, so it stays easy to read); if it still doesn't fit it wraps evenly. Normal and full screen. */
function b87Vs(){var T=b86T(),ind=/[ऀ-ॿఀ-౿]/;document.querySelectorAll('.rpsheet .rpverse').forEach(function(rv){if(rv.closest('.recg,.dvsh,.dmsh'))return;
 rv.querySelectorAll('.pd').forEach(function(p){if(p.closest('.prb')||!p.offsetWidth)return;var I=ind.test(p.textContent),f=T*(I?0.88:0.8),lo=16;
  p.style.removeProperty('text-wrap');var rows=function(){var lh=parseFloat(getComputedStyle(p).lineHeight)||f*1.45;return Math.round(p.offsetHeight/lh)};
  for(;;){p.style.setProperty('font-size',f.toFixed(1)+'px','important');if(rows()<=1||f<=lo)break;f=Math.max(lo,f-0.5)}
  if(rows()>1)p.style.setProperty('text-wrap','balance')});
 /* b587 fix: a single read-aloud name wider than the box (e.g. verse 105 Yaj-na-guh-ya-man-na-man-naa-da with the iPhone Telugu font) is shrunk to fit the box itself, measured on screen */
 var pb=rv.querySelector('.prb');if(!pb)return;var cs=getComputedStyle(pb),av=pb.getBoundingClientRect().width-(parseFloat(cs.paddingLeft)||0)-(parseFloat(cs.paddingRight)||0)-4;
 if(av>50)[].forEach.call(pb.querySelectorAll('.wd'),function(x){var w=x.getBoundingClientRect().width;if(w>av){var f=parseFloat(getComputedStyle(x).fontSize)||20;x.style.setProperty('font-size',(f*av/w*0.97).toFixed(1)+'px','important')}})})}
var B87VS=b86Vs;b86Vs=function(){var r=B87VS.apply(this,arguments);try{b87Vs()}catch(e){}return r};
window.addEventListener('resize',function(){setTimeout(function(){try{b87Vs()}catch(e){}},120)});

/* (4) Today's kaiṅkaryam screen: Revised shows 3 verses + "+N more"; words follow the app language */
var B87EXP=0;
function b87More(){document.querySelectorAll('.svday .svr').forEach(function(r){var bs=r.querySelectorAll('.svc'),m=r.querySelector('.b87more');
 if(B87EXP||bs.length<=3){if(m)m.remove();[].forEach.call(bs,function(b){b.style.removeProperty('display')});return}
 [].forEach.call(bs,function(b,i){if(i>=3)b.style.setProperty('display','none','important');else b.style.removeProperty('display')});
 var t='+'+(bs.length-3)+' '+(S.lang==='te'?'ఇంకా':S.lang==='hi'?'और':'more');
 if(!m){m=document.createElement('button');m.className='b87more notr';r.appendChild(m)}if(m.textContent!==t)m.textContent=t})
 var R=document.documentElement,u=(S.lang==='te'||S.lang==='hi')?S.lang:'';if((R.dataset.b87ul||'')!==u)R.dataset.b87ul=u}
var B87RF=0;new MutationObserver(function(){if(B87RF)return;B87RF=requestAnimationFrame(function(){B87RF=0;try{b87More()}catch(e){}})}).observe(document.getElementById('app'),{childList:true,subtree:true});
document.addEventListener('click',function(ev){var m=ev.target&&ev.target.closest&&ev.target.closest('.b87more');if(!m)return;ev.stopPropagation();ev.preventDefault();B87EXP=1;b87More()},true);
document.addEventListener('click',function(ev){var b=ev.target&&ev.target.closest&&ev.target.closest('[data-act=enddone]');if(b)B87EXP=0},true);
(function(){var A={"Today’s kaiṅkaryam is complete":["ఈరోజు కైంకర్యం పూర్తయింది","आज का कैंकर्य पूर्ण हुआ"],"Jai Śrīman Nārāyaṇa":["జై శ్రీమన్నారాయణ","जय श्रीमन्नारायण"],
 "śrīmate rāmānujāya namaḥ":["శ్రీమతే రామానుజాయ నమః","श्रीमते रामानुजाय नमः"],"✨ Learned":["✨ నేర్చుకున్నవి","✨ सीखे"],"🔁 Revised":["🔁 రివిజన్","🔁 रिवीज़न"],
 "Thank your ācārya:":["మీ ఆచార్యులకు నమస్కరించండి:","अपने आचार्य को प्रणाम करें:"],"Asmad gurubhyo namaḥ":["అస్మద్ గురుభ్యో నమః","अस्मद् गुरुभ्यो नमः"],
 "🙏 Done for today":["🙏 ఈరోజుకు పూర్తి","🙏 आज के लिए पूरा"],"Today’s blessing":["ఈరోజు ఆశీర్వాదం","आज का आशीर्वाद"],"🌸 Today’s blessing":["🌸 ఈరోజు ఆశీర్వాదం","🌸 आज का आशीर्वाद"],
 "Tap to open · a verse for you":["తెరవడానికి నొక్కండి · మీ కోసం ఒక శ్లోకం","खोलने के लिए दबाएँ · आपके लिए एक श्लोक"],"🌸 Puṣpa vṛṣṭi":["🌸 పుష్ప వృష్టి","🌸 पुष्प वृष्टि"],
 "verses learned":["శ్లోకాలు నేర్చుకున్నారు","श्लोक सीखे"],"in a row":["వరుసగా","लगातार"],"today":["ఈరోజు","आज"],"practised":["సాధన చేశారు","अभ्यास किया"],
 "day in a row":["రోజు వరుసగా","दिन लगातार"],"days in a row":["రోజులు వరుసగా","दिन लगातार"],
 "Your lamp is lit for today. Jai Śrīman Nārāyaṇa 🙏":["ఈరోజు మీ దీపం వెలిగింది. జై శ్రీమన్నారాయణ 🙏","आज आपका दीप जल गया. जय श्रीमन्नारायण 🙏"],
 "Your lamp is burning bright. Jai Śrīman Nārāyaṇa 🙏":["మీ దీపం ప్రకాశంగా వెలుగుతోంది. జై శ్రీమన్నారాయణ 🙏","आपका दीप उज्ज्वल जल रहा है. जय श्रीमन्नारायण 🙏"],
 "A full week. Your lamp is burning bright. 🙏":["ఒక పూర్తి వారం. మీ దీపం ప్రకాశంగా వెలుగుతోంది. 🙏","पूरा एक सप्ताह. आपका दीप उज्ज्वल जल रहा है. 🙏"],
 "Three weeks of steady practice. Jai Śrīman Nārāyaṇa 🙏":["మూడు వారాల నిరంతర సాధన. జై శ్రీమన్నారాయణ 🙏","तीन सप्ताह का लगातार अभ्यास. जय श्रीमन्नारायण 🙏"],
 "A full maṇḍala of practice. Jai Śrīman Nārāyaṇa 🙏":["ఒక పూర్తి మండల సాధన. జై శ్రీమన్నారాయణ 🙏","पूरे एक मंडल का अभ्यास. जय श्रीमन्नारायण 🙏"],
 "108 days. Truly inspiring. Jai Śrīman Nārāyaṇa 🙏":["108 రోజులు. నిజంగా స్ఫూర్తిదాయకం. జై శ్రీమన్నారాయణ 🙏","108 दिन. सचमुच प्रेरणादायक. जय श्रीमन्नारायण 🙏"],
 "Mo":["సో","सो"],"Tu":["మం","मं"],"We":["బు","बु"],"Th":["గు","गु"],"Fr":["శు","शु"],"Sa":["శ","श"],"Su":["ఆ","र"],
 "📤 Share the blessing":["📤 ఆశీర్వాదం పంచుకోండి","📤 आशीर्वाद साझा करें"]};
 for(var k in A)if(!UIT.hasOwnProperty(k))UIT[k]=A[k];
 UIP.push([/^(\d+) days?$/,'$1 రోజులు','$1 दिन'],[/^in a row · (\d+) of (\d+) verses$/,'వరుసగా · $2లో $1 శ్లోకాలు','लगातार · $2 में से $1 श्लोक'],[/^📖 Verse (\d+) meaning$/,'📖 శ్లోకం $1 అర్థం','📖 श्लोक $1 का अर्थ'])})();

/* (6) Mini player tucked to the side: a small tab you can drag anywhere on the screen; tap it to open the bar again */
function b87Pos(){['npbar','fcbar'].forEach(function(id){var d=document.getElementById(id);if(!d)return;var p=S.mpXY;
 if(d.classList.contains('tk')&&d.classList.contains('on')&&p){var w=d.offsetWidth||66,h=d.offsetHeight||50,x=Math.max(4,Math.min(innerWidth-w-4,p.x*innerWidth)),y=Math.max(40,Math.min(innerHeight-h-70,p.y*innerHeight));
  d.classList.add('b87fr');d.style.setProperty('left',x+'px','important');d.style.setProperty('top',y+'px','important');d.style.setProperty('right','auto','important');d.style.setProperty('bottom','auto','important')}
 else if(d.classList.contains('b87fr')){d.classList.remove('b87fr');['left','top','right','bottom'].forEach(function(k){d.style.removeProperty(k)})}})}
var B87NP=npSync;npSync=function(){var r=B87NP.apply(this,arguments);try{b87Pos()}catch(e){}return r};
var B87FB=fcBarSync;fcBarSync=function(){var r=B87FB.apply(this,arguments);try{b87Pos()}catch(e){}return r};
(function(){var D=null,SUP=0;
 window.addEventListener('pointerdown',function(e){var b=e.target.closest&&e.target.closest('#npbar.on.tk,#fcbar.on.tk');if(!b)return;e.stopPropagation();var r=b.getBoundingClientRect();D={x:e.clientX,y:e.clientY,ox:r.left,oy:r.top,b:b,mv:false}},true);
 window.addEventListener('pointermove',function(e){if(!D)return;e.stopPropagation();var dx=e.clientX-D.x,dy=e.clientY-D.y;if(!D.mv&&Math.hypot(dx,dy)<8)return;if(!D.mv){D.mv=true;D.b.classList.add('drag')}if(e.cancelable)e.preventDefault();
  S.mpXY={x:(D.ox+dx)/innerWidth,y:(D.oy+dy)/innerHeight};b87Pos()},{capture:true,passive:false});
 function end(e){if(!D)return;if(e)e.stopPropagation();if(D.mv){SUP=Date.now();D.b.classList.remove('drag');sv()}D=null}
 window.addEventListener('pointerup',end,true);window.addEventListener('pointercancel',end,true);
 window.addEventListener('click',function(e){if(Date.now()-SUP<450&&e.target.closest&&e.target.closest('#npbar,#fcbar')){e.stopPropagation();e.preventDefault()}},true);
 window.addEventListener('resize',function(){try{b87Pos()}catch(x){}})})();
