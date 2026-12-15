/* b595 (15 Dec): fixes from the user tests (claude/user-test-2026-12-15.md).
   1 practice header: the Practice style test switch shows only for the owner; header words never cut mid-word
   2 Quiet time tip waits until the verse tip is over and never shows on the first practice day
   3 verse lines in English letters wrap instead of being cut at the right edge
   4 Home pills (Listen · Chant · Know the meaning) wrap with big text
   6 Hindi app + Sanskrit script keeps the Hindi read-aloud after tapping the script chip
   8 "On your own" header counts revisions the same way as the guided header
   9 Today's name stays the same all day; day strip no longer repeats a second "His name"
   10 bigger tap targets (level chip, name language pills); finished class says Finished, not Paused */

/* (1) style switch only for the owner */
var _gsw595=gsw;gsw=function(){try{if(!OWN)return ''}catch(e){return ''}return _gsw595.apply(this,arguments)};

/* (2) Quiet time tip: not during the verse tip, not on day one */
var _qtS595=qtSync;qtSync=function(){try{var first=!(S.days&&S.days.length)&&!(S.learned&&S.learned.length);
  if(typeof RP!=='undefined'&&RP&&RP.on&&(RP.phase==='tip'||first)&&!QTSH){var a=qtOn()&&qtActive();document.documentElement.classList.toggle('qton',a);if(first&&a)QTSH=true;return}}catch(e){}
  var r=_qtS595.apply(this,arguments);
  try{var d=document.getElementById('qttip');if(d&&(S.lang==='te'||S.lang==='hi')&&!d.dataset.tr){d.dataset.tr=1;var k=S.lang==='te'?0:1,T=B595QT[k];d.querySelector('b').textContent=T[0];d.querySelector('span').innerHTML=T[1];d.querySelector('small').textContent=T[2]}}catch(e){}
  return r};
var B595QT=[['నిశ్శబ్ద సమయం','కాల్స్, మెసేజ్‌లు పఠనాన్ని ఆపకుండా <b>Do Not Disturb</b> ఆన్ చేయండి.','పై కుడి మూల నుండి కిందకు లాగండి → Focus → Do Not Disturb'],
 ['शांत समय','कॉल और संदेश पाठ न रोकें, इसके लिए <b>Do Not Disturb</b> चालू करें।','ऊपर दाएँ कोने से नीचे खींचें → Focus → Do Not Disturb']];

/* (6) Hindi read-aloud kept when a Hindi user taps the Sanskrit script chip */
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-act="main"]');if(!b)return;
  setTimeout(function(){try{if(S.lang==='hi'&&S.main==='sa'&&!S.rd){S.rd='hi';sv();render()}}catch(x){}},0)},false);
(function(){try{if(S.lang==='hi'&&S.main==='sa'&&!S.rd&&!S.b595rd){S.rd='hi';S.b595rd=1;sv()}}catch(e){}})();

/* (9a) Today's name: picked once a day, so learning a verse doesn't change it */
var _tdnP595=tdnPick;tdnPick=function(){var d=tdy(),k=(S.tdnSrc||'')+'|'+(typeof TDNOFF!=='undefined'?TDNOFF:0);
  if(S.b595tn&&S.b595tn.d===d&&S.b595tn.k===k&&S.b595tn.x)return S.b595tn.x;
  var x=_tdnP595.apply(this,arguments);if(x){S.b595tn={d:d,k:k,x:x};try{sv()}catch(e){}}return x};

/* (9b) Day strip: the weekday darśan says only the form of the Lord (His name lives in Today's name) */
var _b89i595=b89Info;b89Info=function(){var x=_b89i595.apply(this,arguments);try{if(x&&x.sub&&S.b595nm!=='1'){var p=x.sub.split(' · ');
  if(p.length>1&&/His name|నామం|नाम/.test(p.slice(1).join(' ')))x.sub=p[0]}}catch(e){}return x};

/* (10b) mini player: a class that has ended says Finished */
var _npS595=npSync;npSync=function(){var r=_npS595.apply(this,arguments);try{var t=document.getElementById('np-tm');if(t&&SWA){var L={en:['Playing','Paused','Finished'],te:['వినిపిస్తోంది','ఆపబడింది','పూర్తయింది'],hi:['चल रहा है','रुका हुआ','पूरा हुआ']}[S.lang]||null;
  var s=t.textContent,w=SWA.ended?2:(SWA.paused?1:0);if(L&&/^(Playing|Paused)/.test(s))t.textContent=s.replace(/^(Playing|Paused)/,L[w])}}catch(e){}return r};

/* styles */
(function(){var c=document.createElement('style');c.id='b595css';c.textContent=
 '.gvt>span{white-space:nowrap}.gvt .lvch{flex:0 0 auto}'+
 
 '.dh-ess{flex-wrap:wrap;row-gap:6px}'+
 '.lvch{min-height:32px;padding:4px 12px}'+
 '[data-b92="tl"],.b92tl{min-height:30px;min-width:34px}';
 document.head.appendChild(c)})();

/* (5) Telugu / Hindi: words that were still English (drafts for review) */
Object.assign(UIT,{"Today’s name":["నేటి నామం","आज का नाम"],"🪷 Today’s name":["🪷 నేటి నామం","🪷 आज का नाम"],"▶ Listen":["▶ వినండి","▶ सुनें"],
 "Read the whole meaning ▾":["పూర్తి అర్థం చదవండి ▾","पूरा अर्थ पढ़ें ▾"],"📖 Each name ›":["📖 ప్రతి నామం ›","📖 हर नाम ›"],"⚙ Options":["⚙ ఎంపికలు","⚙ विकल्प"],
 "NAMES FROM":["నామాలు ఎక్కడి నుండి","नाम कहाँ से"],"My verses":["నా శ్లోకాలు","मेरे श्लोक"],"All 1000 names":["మొత్తం 1000 నామాలు","सभी 1000 नाम"],
 "Hide for today":["ఈ రోజుకు దాచండి","आज के लिए छिपाएँ"],"It comes back tomorrow.":["రేపు మళ్ళీ వస్తుంది.","कल फिर दिखेगा।"],"Turn off always":["ఎప్పటికీ ఆపివేయండి","हमेशा के लिए बंद करें"],
 "▶ Hear it":["▶ వినండి","▶ सुनें"],"✨ New verse":["✨ కొత్త శ్లోకం","✨ नया श्लोक"],"Together":["అందరూ కలిసి","सब साथ"],
 "Now, all together · get ready":["ఇప్పుడు అందరూ కలిసి · సిద్ధంగా ఉండండి","अब सब साथ · तैयार रहें"],"▶ Tap to continue":["▶ కొనసాగించడానికి నొక్కండి","▶ जारी रखने के लिए दबाएँ"],
 "👂 Listen for":["👂 శ్రద్ధగా వినండి","👂 ध्यान से सुनें"],"Start the verse":["శ్లోకం మొదలుపెట్టండి","श्लोक शुरू करें"],"Starts by itself":["దానంతటదే మొదలవుతుంది","अपने आप शुरू होगा"],
 "✓ I know it":["✓ నాకు వచ్చు","✓ मुझे आता है"],"Quick check · 1 min":["త్వరిత పరీక్ష · 1 ని.","जल्दी जाँच · 1 मि."],"The guide starts now…":["గురువు ఇప్పుడు మొదలుపెడతారు…","गुरु अब शुरू करेंगे…"],
 "New verse starts in":["కొత్త శ్లోకం మొదలవడానికి","नया श्लोक शुरू होने में"],"Start now ›":["ఇప్పుడే మొదలుపెట్టండి ›","अभी शुरू करें ›"],
 "✋ Wait, I need a moment":["✋ ఆగండి, కొంచెం సమయం కావాలి","✋ रुकिए, थोड़ा समय चाहिए"],"How did it go?":["ఎలా జరిగింది?","कैसा रहा?"],
 "👍 Good":["👍 బాగుంది","👍 अच्छा"],"🔁 Not yet":["🔁 ఇంకా లేదు","🔁 अभी नहीं"]});
UIP.push([/^Good: back in (\d+) days · Not yet: back tomorrow$/,'బాగుంది: $1 రోజుల తర్వాత మళ్ళీ · ఇంకా లేదు: రేపు మళ్ళీ','अच्छा: $1 दिन बाद फिर · अभी नहीं: कल फिर'],
 [/^🔁 Revision (\d+) of (\d+)$/,'🔁 మననం $1 / $2','🔁 दोहराना $1 / $2'],[/^✨ New verse (\d+) of (\d+)$/,'✨ కొత్త శ్లోకం $1 / $2','✨ नया श्लोक $1 / $2'],
 [/^Verse (\d+) · what it means$/,'శ్లోకం $1 · అర్థం','श्लोक $1 · अर्थ'],[/^📜 My names \((\d+)\)$/,'📜 నా నామాలు ($1)','📜 मेरे नाम ($1)'],
 [/^🙏 Welcome back · your (\d+) verses are safe$/,'🙏 మళ్ళీ స్వాగతం · మీ $1 శ్లోకాలు భద్రంగా ఉన్నాయి','🙏 फिर से स्वागत · आपके $1 श्लोक सुरक्षित हैं'],
 [/^🙏 Welcome back · your verse is safe$/,'🙏 మళ్ళీ స్వాగతం · మీ శ్లోకం భద్రంగా ఉంది','🙏 फिर से स्वागत · आपका श्लोक सुरक्षित है']);
/* Today's name card and sheet are kept out of the normal translation (so the name itself stays as it is); translate their labels here */
var _trR595=trRun;trRun=function(root){var r=_trR595.apply(this,arguments);try{var l=S.lang;if(l!=='te'&&l!=='hi')return r;
  var SK=TRSKIP.replace(',.notr','');document.querySelectorAll('.tdnsh,.tdnT').forEach(function(el){var w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),n,a=[];while(n=w.nextNode())a.push(n);
   a.forEach(function(x){var pe=x.parentElement;if(!pe||pe.closest(SK))return;var t=x.nodeValue.trim();if(!t||!/[A-Za-z]/.test(t))return;var q=trS(t,l);if(q!==null&&q!==t)x.nodeValue=x.nodeValue.replace(t,q)})})}catch(e){}return r};
UIP.unshift([/^Finish by (.+) at (\d+) verses? a day$/,'$1 నాటికి పూర్తి · రోజుకు $2','$1 तक पूरा · रोज़ $2']);

/* (3) a verse line that still does not fit after the size fitting wraps at a word instead of being cut */
function b595Wrap(){try{document.querySelectorAll('.rpverse .ln .pd.sl,.vbox .ln .pd.sl,#app .ln .pd.sl').forEach(function(e){if(!e.offsetParent||e.classList.contains('pdw'))return;
  if(e.scrollWidth>e.clientWidth+2){e.classList.add('pdw','b595w');e.style.removeProperty('font-size')}})}catch(x){}}
var _r595=render;render=function(){var r=_r595.apply(this,arguments);setTimeout(b595Wrap,80);setTimeout(b595Wrap,400);return r};
setInterval(b595Wrap,1000);
(function(){var c=document.createElement('style');c.textContent='.ln .pd.sl.b595w{white-space:normal!important;display:block}';document.head.appendChild(c)})();
Object.assign(UIT,{"🎙 The app is not allowed to use the microphone. On iPhone: Settings › Safari › Microphone › Allow (or Ask), then tap record again.":["🎙 మైక్రోఫోన్ వాడటానికి యాప్‌కు అనుమతి లేదు. iPhoneలో: Settings › Safari › Microphone › Allow (లేదా Ask), తర్వాత మళ్ళీ రికార్డ్ నొక్కండి.","🎙 ऐप को माइक्रोफ़ोन की अनुमति नहीं है। iPhone पर: Settings › Safari › Microphone › Allow (या Ask), फिर दोबारा रिकॉर्ड दबाएँ।"],
 "🎙 The microphone did not start. Tap record again. If it keeps failing, close other apps that use the microphone and try again.":["🎙 మైక్రోఫోన్ మొదలవలేదు. మళ్ళీ రికార్డ్ నొక్కండి. మళ్ళీ అలాగే అయితే, మైక్ వాడే ఇతర యాప్‌లు మూసి మళ్ళీ ప్రయత్నించండి.","🎙 माइक्रोफ़ोन शुरू नहीं हुआ। दोबारा रिकॉर्ड दबाएँ। फिर भी न चले तो माइक इस्तेमाल करने वाले दूसरे ऐप बंद करके फिर कोशिश करें।"]});
