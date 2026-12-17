/* b610 (17 Dec 2026). Owner's list:
   - Revise › Listen to all: choose "My learned verses" or "All 108". Learned verses now play from the one long
     recording (skipping verses not learned), so they keep going when the screen locks.
   - Chant along with the book (new): guru chants, you follow the book. Choose verses from–to and how many times.
     In Learn, on Today (first-time choice "How would you like to learn?") and in Settings.
   - Parayanam (Book / All verses / One verse): only the word being chanted lights up (no verse or line band).
   - Stotras to read: Tiruppāvai (with today's Mārgaḻi pāśuram), Nārāyaṇa Kavacham. Books shelf.
   - Today's name card: a little bigger card, the name a little smaller. Never touching the icons.
   - Neat home designs: less space at the top, Today's practice higher.
   - Copy my look to another phone (so Mom's practice screen looks like mine). */
(function(){
var de=document.documentElement;
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function T(en,te,hi){return S.lang==='te'&&te?te:S.lang==='hi'&&hi?hi:en}
function tst(m){var d=document.createElement('div');d.className='b10-toast';d.textContent=m;document.body.appendChild(d);setTimeout(function(){d.classList.add('on')},20);setTimeout(function(){d.remove()},2600)}
function ov(id,html){var o=document.getElementById(id);if(!html){if(o)o.remove();return null}if(!o){o=document.createElement('div');o.id=id;o.className='b10-ov notr';document.body.appendChild(o)}o.innerHTML=html;return o}
function fire(act,v){var b=document.createElement('button');b.setAttribute('data-act',act);if(v!=null)b.setAttribute('data-v',v);b.style.display='none';(document.getElementById('app')||document.body).appendChild(b);b.click();b.remove()}

/* ================= 1. Listen to all: choose, learned verses from the one long file ================= */
function lrnList(){return S.learned.slice().sort(function(a,b){return a-b}).filter(function(n){return vIdx(n)>=0})}
function lrnStart(){var l=lrnList();if(!l.length)return;
 if(typeof M108==='undefined'||!M108){plStart();return}
 try{if(gA)gA.pause()}catch(e){}try{rpA.pause()}catch(e){}
 var keep=S.pl108||0;PL={on:true,list:l,idx:0,paused:false,all:true,nosm:false,lrn:true,keep:keep};plPlay(0);S.pl108=keep;sv()}
function lrnGap(){try{if(!PL.on||!PL.lrn||!sm()||PL.paused||PL.done)return;if(S.pl108!==PL.keep){S.pl108=PL.keep}
 if(PL.seek!=null)return;var k=PL.idx,m=smAt(k),ct=plA.currentTime;if(!m)return;
 if(ct>=m[0]+m[1]+0.08){if(k<PL.list.length-1){var nx=smAt(k+1);if(ct<nx[0]-0.25){PL.idx=k+1;try{plA.currentTime=nx[0]+0.02}catch(e){}PL.cut=nx[2]||0;PL.T=null;try{plMeta()}catch(e){}render()}}
  else{plA.pause();PL.done=true;PL.paused=true;render()}}}catch(e){}}
plA.addEventListener('timeupdate',lrnGap);setInterval(lrnGap,150);
function lchHtml(){var n=lrnList().length;
 return '<div class="b10-sh"><div class="b10-h"><b>🎧 '+T('Listen to…','వినండి…','सुनें…')+'</b><button class="b10-x" data-b10="lchx" aria-label="Close">✕</button></div>'
 +'<button class="b10-big" data-b10="lrn"'+(n?'':' disabled')+'><i>🎧</i><span><b>'+T('My learned verses','నేర్చుకున్న శ్లోకాలు','मेरे सीखे श्लोक')+'</b><small>'+(n?n+' '+T('verses, one after another','శ్లోకాలు, ఒకదాని తర్వాత ఒకటి','श्लोक, एक के बाद एक'):T('None learned yet','ఇంకా ఏదీ నేర్చుకోలేదు','अभी कोई नहीं'))+'</small></span></button>'
 +'<button class="b10-big" data-b10="all"><i>📿</i><span><b>'+T('All 108 verses','మొత్తం 108 శ్లోకాలు','सभी 108 श्लोक')+'</b><small>'+T('The thousand names, about 25 min','సహస్ర నామాలు, సుమారు 25 ని.','सहस्र नाम, लगभग 25 मिनट')+'</small></span></button>'
 +'<button class="b10-big" data-b10="cab"><i>📖</i><span><b>'+T('Chant along with the book','పుస్తకంతో కలిసి పఠించండి','पुस्तक के साथ पाठ')+'</b><small>'+T('Guru chants, you follow the text','గురువు పఠిస్తారు, మీరు పుస్తకం చూస్తూ','गुरु पढ़ते हैं, आप पाठ देखते हैं')+'</small></span></button>'
 +'<p class="b10-m">'+T('Keeps playing when the screen locks.','స్క్రీన్ లాక్ అయినా ఆగదు.','स्क्रीन लॉक होने पर भी चलता रहता है।')+'</p></div>'}

/* ================= 2. Chant along with the book ================= */
function cab(){var c=S.cab||{};return {w:c.w==='all'?'all':'n',f:Math.max(1,Math.min(108,+c.f||1)),t:Math.max(1,Math.min(108,+c.t||10)),n:[1,3,5,11].indexOf(+c.n)>=0?+c.n:1}}
function cabSet(k,v){var c=cab();c[k]=v;if(c.t<c.f){if(k==='f')c.t=c.f;else c.f=c.t}S.cab=c;sv()}
function opts(a,b,cur){var h='';for(var i=a;i<=b;i++)h+='<option value="'+i+'"'+(i===cur?' selected':'')+'>'+i+'</option>';return h}
function cabHtml(){var c=cab();
 return '<div class="b10-sh"><div class="b10-h"><b>📖 '+T('Chant along with the book','పుస్తకంతో కలిసి పఠించండి','पुस्तक के साथ पाठ')+'</b><button class="b10-x" data-b10="cabx" aria-label="Close">✕</button></div>'
 +'<p class="b10-m" style="text-align:left;margin:0 0 10px">'+T('The guru chants. You read the book on the screen and chant along. Each word lights up as it is chanted. Like keeping the book open while the chant plays on TV.','గురువు పఠిస్తారు. మీరు తెరపై పుస్తకం చూస్తూ కలిసి పఠించండి. పలికే పదం వెలుగుతుంది.','गुरु पढ़ते हैं। आप स्क्रीन पर पुस्तक देखते हुए साथ में पढ़ें। बोला जा रहा शब्द चमकता है।')+'</p>'
 +'<div class="b10-l">'+T('What','ఏది','क्या')+'</div><div class="b10-ch"><button data-b10="cw" data-v="n" aria-pressed="'+(c.w==='n')+'">'+T('Some verses','కొన్ని శ్లోకాలు','कुछ श्लोक')+'</button><button data-b10="cw" data-v="all" aria-pressed="'+(c.w==='all')+'">'+T('Whole chant, start to end','పూర్తి పారాయణం','पूरा पाठ')+'</button></div>'
 +(c.w==='n'?'<div class="b10-l">'+T('Verses','శ్లోకాలు','श्लोक')+'</div><div class="b10-rg"><label>'+T('From','నుండి','से')+' <select data-b10s="f">'+opts(1,108,c.f)+'</select></label><label>'+T('To','వరకు','तक')+' <select data-b10s="t">'+opts(1,108,c.t)+'</select></label></div>'
   +'<div class="b10-ch b10-q"><button data-b10="cq" data-v="1-10">1–10</button><button data-b10="cq" data-v="1-27">1–27</button><button data-b10="cq" data-v="28-54">28–54</button><button data-b10="cq" data-v="1-108">1–108</button></div>':'')
 +'<div class="b10-l">'+T('How many times','ఎన్నిసార్లు','कितनी बार')+'</div><div class="b10-ch">'+[1,3,5,11].map(function(x){return '<button data-b10="cn" data-v="'+x+'" aria-pressed="'+(c.n===x)+'">×'+x+'</button>'}).join('')+'</div>'
 +'<button class="b10-go" data-b10="cabgo">▶ '+T('Start','ప్రారంభించండి','शुरू करें')+'</button>'
 +'<p class="b10-m">'+T('Text size, speed and script: use the buttons at the top of the book.','అక్షరాల పరిమాణం, వేగం, లిపి: పుస్తకం పైన బటన్లు.','अक्षर का आकार, गति, लिपि: पुस्तक के ऊपर बटन।')+'</p></div>'}
function cabGo(){var c=cab();ov('b10cab');var o=S.fcsk;S.fcsk='0';S.fcdv='book';sv();fire('paray');S.fcsk=o;sv();
 var tries=0,iv=setInterval(function(){tries++;if(typeof FULL!=='undefined'&&FULL&&FCA&&FCA.one&&FCA.k){clearInterval(iv);
   var a,b;if(c.w==='all'){var ks=fcWholeKeys('');a=ks[0];b=ks[ks.length-1]}else{a='v108:'+c.f;b='v108:'+c.t}
   if(!FULL[a]||!FULL[b])return;fcRdStart(a,{a:a,b:b,n:c.n,i:0});S.lway=S.lway||'b';sv();render()}
  else if(tries>60)clearInterval(iv)},150)}
function cabCard(){var c=cab(),lbl=c.w==='all'?T('Whole chant','పూర్తి పారాయణం','पूरा पाठ'):T('Verses','శ్లోకాలు','श्लोक')+' '+c.f+'–'+c.t;
 return '<div class="b10-cc notr"><button class="b10-cc-m" data-b10="cab"><i>📖</i><span><b>'+T('Chant along with the book','పుస్తకంతో కలిసి పఠించండి','पुस्तक के साथ पाठ')+'</b><small>'+lbl+' · ×'+c.n+'</small></span></button><button class="b10-cc-p" data-b10="cabgo" aria-label="Start">▶</button></div>'}
function wayCard(){return '<div class="b10-way notr"><b>🙏 '+T('How would you like to learn?','మీరు ఎలా నేర్చుకోవాలనుకుంటున్నారు?','आप कैसे सीखना चाहेंगे?')+'</b>'
 +'<button data-b10="way" data-v="s"><i>🪜</i><span><b>'+T('Step by step','అడుగు అడుగుగా','कदम दर कदम')+'</b><small>'+T('One verse a day: listen, repeat after the guru, record','రోజుకు ఒక శ్లోకం: విని, గురువు తర్వాత చెప్పి, రికార్డ్','रोज़ एक श्लोक: सुनें, गुरु के बाद दोहराएँ, रिकॉर्ड')+'</small></span></button>'
 +'<button data-b10="way" data-v="b"><i>📖</i><span><b>'+T('Chant along with the book','పుస్తకంతో కలిసి పఠించండి','पुस्तक के साथ पाठ')+'</b><small>'+T('Guru chants many verses, you follow the text','గురువు పఠిస్తారు, మీరు పుస్తకం చూస్తూ','गुरु पढ़ते हैं, आप पाठ देखते हैं')+'</small></span></button>'
 +'<small class="b10-m">'+T('You can do both. Change it any time in You › Settings.','రెండూ చేయవచ్చు. ఎప్పుడైనా మీరు › సెట్టింగ్స్‌లో మార్చండి.','दोनों कर सकते हैं। कभी भी बदलें।')+'</small></div>'}

/* ================= 3. Stotras to read + Books ================= */
var STX={tp:{f:'tiruppavai'},nk:{f:'narayana-kavacham'}},RD={id:'',sc:''},BOOKS=[{t:'Śrīpati Stuti Mālā',te:'శ్రీపతి స్తుతి మాల',u:'books/sripati-sthuthi-mala.pdf',d:'497 pages · Telugu · 10.8 MB'}];
function stLoad(id,cb){var x=STX[id];if(x.d)return cb(x.d);fetch('content/stotras/'+x.f+'.json').then(function(r){return r.json()}).then(function(j){x.d=j;cb(j)}).catch(function(){tst('Could not open. Check the internet and try again.')})}
var TE0=0x0C00;
function teDeva(s){var o='';for(var i=0;i<s.length;i++){var c=s.charCodeAt(i);o+=(c>=0x0C00&&c<=0x0C7F)?String.fromCharCode(c-0x0C00+0x0900):s[i]}return o}
var IV={'అ':'a','ఆ':'ā','ఇ':'i','ఈ':'ī','ఉ':'u','ఊ':'ū','ఋ':'ṛ','ౠ':'ṝ','ఎ':'e','ఏ':'ē','ఐ':'ai','ఒ':'o','ఓ':'ō','ఔ':'au'},
 VS={'ా':'ā','ి':'i','ీ':'ī','ు':'u','ూ':'ū','ృ':'ṛ','ౄ':'ṝ','ె':'e','ే':'ē','ై':'ai','ొ':'o','ో':'ō','ౌ':'au'},
 CN={'క':'k','ఖ':'kh','గ':'g','ఘ':'gh','ఙ':'ṅ','చ':'c','ఛ':'ch','జ':'j','ఝ':'jh','ఞ':'ñ','ట':'ṭ','ఠ':'ṭh','డ':'ḍ','ఢ':'ḍh','ణ':'ṇ','త':'t','థ':'th','ద':'d','ధ':'dh','న':'n','ప':'p','ఫ':'ph','బ':'b','భ':'bh','మ':'m','య':'y','ర':'r','ఱ':'ṟ','ల':'l','ళ':'ḷ','ఴ':'ḻ','వ':'v','శ':'ś','ష':'ṣ','స':'s','హ':'h'};
function teLat(s){var o='';for(var i=0;i<s.length;i++){var ch=s[i],nx=s[i+1];
 if(CN[ch]){o+=CN[ch];if(nx==='్'){i++}else if(VS[nx]){o+=VS[nx];i++}else o+='a';continue}
 if(IV[ch]){o+=IV[ch];continue}if(ch==='ం')o+='ṁ';else if(ch==='ః')o+='ḥ';else if(ch==='ఽ')o+="'";else if(ch==='।')o+='|';else if(ch==='॥')o+='||';else o+=ch}return o}
function scr(l){var s=RD.sc||S.rdsc||(S.lang==='hi'?'d':S.lang==='te'||S.main==='te'?'t':'l');return s==='d'?teDeva(l):s==='l'?teLat(l):l}
function mgDay(){var d=new Date(),a=new Date(2026,11,16,12),b=new Date(2027,0,14,12);d.setHours(12,0,0,0);if(d<a||d>b)return 0;return Math.round((d-a)/864e5)+1}
function rdHtml(d){var fs=+S.rdfs||0,sc=RD.sc||S.rdsc||(S.lang==='hi'?'d':S.lang==='te'||S.main==='te'?'t':'l'),md=d.id==='tp'?mgDay():0;
 var h='<div class="b10-rd fs'+fs+'"><div class="b10-rdt"><button class="b10-x" data-b10="rdx" aria-label="Close">✕</button><b>'+esc(S.lang==='te'?d.te:d.name)+'</b><span class="b10-rdb"><button data-b10="rdfs" data-v="-1">A−</button><button data-b10="rdfs" data-v="1">A+</button></span></div>'
 +'<div class="b10-rds"><button data-b10="rdsc" data-v="t" aria-pressed="'+(sc==='t')+'">తెలుగు</button><button data-b10="rdsc" data-v="d" aria-pressed="'+(sc==='d')+'">देवनागरी</button><button data-b10="rdsc" data-v="l" aria-pressed="'+(sc==='l')+'">English</button></div>'
 +'<div class="b10-by">'+esc(d.by)+'</div>';
 if(md)h+='<button class="b10-mg" data-b10="rdgo" data-v="p'+md+'">🪔 '+T('Mārgaḻi day '+md+' · today’s pāśuram '+md,'మార్గళి '+md+'వ రోజు · ఈరోజు పాశురము '+md,'मार्गऴि दिन '+md+' · आज का पाशुरम '+md)+' ›</button>';
 if(d.id==='tp'){h+='<div class="b10-jump">';for(var i=1;i<=30;i++)h+='<button data-b10="rdgo" data-v="p'+i+'"'+(i===md?' class="on"':'')+'>'+i+'</button>';h+='</div>'}
 d.parts.forEach(function(p,i){var id=/^Pāśuram (\d+)/.test(p.lb)?'p'+RegExp.$1:'s'+i;
  h+='<section class="b10-pt'+(id==='p'+md?' today':'')+'" id="b10-'+id+'"><div class="b10-pl">'+esc(S.lang==='te'?p.te:p.lb)+'</div><div class="b10-tx">'
   +p.l.map(function(l){if(l==='~')return '<i class="b10-gap"></i>';if(l.charAt(0)==='@')return '<div class="b10-sp">'+esc(scr(l.slice(1)))+'</div>';return '<div class="b10-ln">'+esc(scr(l))+'</div>'}).join('')+'</div></section>'});
 h+='<p class="b10-m">'+esc(T('Typed from the book you follow. Draft: please tell us any mistake.','మీరు చదివే పుస్తకం నుండి టైప్ చేశాం. తప్పులుంటే తెలపండి.','आपकी पुस्तक से टाइप किया गया। गलती हो तो बताएँ।'))+'</p><button class="b10-go" data-b10="rdx">✕ '+T('Close','మూసివేయండి','बंद करें')+'</button></div>';return h}
function rdOpen(id,go){RD.id=id;stLoad(id,function(d){var o=ov('b10rd',rdHtml(d));o.classList.add('b10-full');document.body.classList.add('b10-lock');
 var t=go||(id==='tp'&&mgDay()?'p'+mgDay():'');if(t)setTimeout(function(){var e=document.getElementById('b10-'+t);if(e)e.scrollIntoView({block:'start'})},60)})}
function rdRe(){var o=document.getElementById('b10rd');if(!o)return;var y=o.scrollTop;stLoad(RD.id,function(d){o.innerHTML=rdHtml(d);o.scrollTop=y})}
function shelfHtml(){var h='<div class="b10-rd"><div class="b10-rdt"><button class="b10-x" data-b10="rdx" aria-label="Close">✕</button><b>📚 '+T('Stotras & books','స్తోత్రాలు & పుస్తకాలు','स्तोत्र और पुस्तकें')+'</b></div>'
 +'<div class="b10-l">'+T('Read','చదవండి','पढ़ें')+'</div>'
 +'<button class="b10-big" data-b10="rdo" data-v="tp"><i>🪷</i><span><b>'+T('Tiruppāvai','తిరుప్పావై','तिरुप्पावै')+'</b><small>'+T('Śrī Āṇḍāḷ · 30 pāśurams','శ్రీ ఆండాళ్ · 30 పాశురాలు','श्री आण्डाळ् · 30 पाशुरम')+(mgDay()?' · '+T('today '+mgDay(),'ఈరోజు '+mgDay(),'आज '+mgDay()):'')+'</small></span></button>'
 +'<button class="b10-big" data-b10="rdo" data-v="nk"><i>🛡️</i><span><b>'+T('Nārāyaṇa Kavacham','నారాయణ కవచం','नारायण कवचम्')+'</b><small>'+T('Śrīmad Bhāgavatam 6.8 · 42 verses','శ్రీమద్భాగవతం 6.8 · 42 శ్లోకాలు','श्रीमद्भागवत 6.8 · 42 श्लोक')+'</small></span></button>'
 +'<div class="b10-l">'+T('Books','పుస్తకాలు','पुस्तकें')+'</div>'
 +BOOKS.map(function(b,i){return '<button class="b10-big" data-b10="book" data-v="'+i+'"><i>📕</i><span><b>'+esc(S.lang==='te'?b.te:b.t)+'</b><small>'+esc(b.d)+' · '+T('opens the PDF','PDF తెరుచుకుంటుంది','PDF खुलेगी')+'</small></span></button>'}).join('')
 +'<p class="b10-m">'+T('More stotras and books will be added here.','మరిన్ని స్తోత్రాలు, పుస్తకాలు ఇక్కడ చేరుతాయి.','और स्तोत्र, पुस्तकें यहाँ आएँगी।')+'</p></div>';return h}
function shelfOpen(){var o=ov('b10rd',shelfHtml());o.classList.add('b10-full');document.body.classList.add('b10-lock');RD.id=''}
function rdClose(){ov('b10rd');document.body.classList.remove('b10-lock')}

/* ================= 4. Copy my look to another phone ================= */
var LKNO=/^(pace|pos|hide|lang|main|dl|vset|dlv2|uiSet|setupDone|rdSeen|pr|doneAt|known|knownPos|pl108|plOpen|satx|level|start|extraOpen|tdnOpened|histFill|lastMv|lway|cab|pty|S|v)$|^b\d|V$|seen|Seen|Open$|^sw|^fcres|^push/;
function lookCode(){var o={};Object.keys(S).forEach(function(k){var v=S[k];if(LKNO.test(k))return;if(v===null||v===undefined)return;var t=typeof v;if(t==='string'&&v.length<=40||t==='number'||t==='boolean')o[k]=v});
 try{if(localStorage.getItem('sg_dark')==='1')o._dk=1}catch(e){}return btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
function lookApply(code){try{var j=JSON.parse(decodeURIComponent(escape(atob(code.trim().replace(/-/g,'+').replace(/_/g,'/')))));var n=0;
 Object.keys(j).forEach(function(k){if(k==='_dk'){try{localStorage.setItem('sg_dark','1')}catch(e){}return}if(LKNO.test(k))return;S[k]=j[k];n++});sv();return n}catch(e){return -1}}
function lookHtml(){var c=lookCode(),url=location.origin+location.pathname+'?look='+c;
 return '<div class="b10-sh"><div class="b10-h"><b>📲 '+T('Copy my look to another phone','నా లుక్‌ను మరో ఫోన్‌కు','मेरा लुक दूसरे फ़ोन पर')+'</b><button class="b10-x" data-b10="lkx" aria-label="Close">✕</button></div>'
 +'<p class="b10-m" style="text-align:left">'+T('Makes another phone look like yours: practice screen style, colours, home design, text sizes and display choices. Progress, language and verses-a-day are not copied.','మీ ఫోన్‌లో ఉన్నట్లే మరో ఫోన్‌లో కనిపిస్తుంది. ప్రగతి, భాష కాపీ కావు.','दूसरा फ़ोन आपके जैसा दिखेगा। प्रगति और भाषा कॉपी नहीं होती।')+'</p>'
 +'<div class="b10-l">1 · '+T('On this phone','ఈ ఫోన్‌లో','इस फ़ोन पर')+'</div><button class="b10-go" data-b10="lkshare" data-v="'+esc(url)+'">📤 '+T('Send my look (WhatsApp, message…)','నా లుక్ పంపండి','मेरा लुक भेजें')+'</button>'
 +'<button class="b10-sm" data-b10="lkcopy" data-v="'+esc(c)+'">📋 '+T('Copy the look code','కోడ్ కాపీ చేయండి','कोड कॉपी करें')+'</button>'
 +'<div class="b10-l">2 · '+T('On the other phone','మరో ఫోన్‌లో','दूसरे फ़ोन पर')+'</div><p class="b10-m" style="text-align:left">'+T('Open the link inside the app’s own browser, or paste the code here in the other phone’s app:','లింక్ తెరవండి, లేదా ఆ ఫోన్ యాప్‌లో ఇక్కడ కోడ్ పేస్ట్ చేయండి:','लिंक खोलें, या उस फ़ोन के ऐप में यहाँ कोड चिपकाएँ:')+'</p>'
 +'<textarea id="b10lkin" rows="2" placeholder="'+T('Paste the look code','కోడ్ పేస్ట్ చేయండి','कोड चिपकाएँ')+'"></textarea><button class="b10-sm" data-b10="lkapply">✓ '+T('Use this look','ఈ లుక్ వాడండి','यह लुक लगाएँ')+'</button></div>'}
/* ?look=... in the address: ask, then apply */
(function(){try{var m=/[?&]look=([^&#]+)/.exec(location.search);if(!m)return;var code=m[1];history.replaceState(null,'',location.pathname+location.hash);
 setTimeout(function(){ov('b10lk','<div class="b10-sh"><div class="b10-h"><b>📲 '+T('A look was shared with you','మీకు ఒక లుక్ పంపారు','आपके साथ लुक साझा किया गया')+'</b></div><p class="b10-m" style="text-align:left">'+T('Use it on this phone? Your progress stays as it is.','ఈ ఫోన్‌లో వాడాలా? మీ ప్రగతి మారదు.','इस फ़ोन पर लगाएँ? आपकी प्रगति वैसी ही रहेगी।')+'</p><button class="b10-go" data-b10="lkyes" data-v="'+esc(code)+'">✓ '+T('Yes, use this look','అవును, వాడండి','हाँ, लगाएँ')+'</button><button class="b10-sm" data-b10="lkx">'+T('No thanks','వద్దు','नहीं')+'</button></div>')},900)}catch(e){}})();

/* ================= 5. clicks ================= */
document.addEventListener('click',function(e){var t=e.target;if(!t.closest)return;
 var pa=t.closest('[data-act="plstart"]');if(pa){e.preventDefault();e.stopPropagation();ov('b10ch',lchHtml());return}
 var b=t.closest('[data-b10]');if(!b)return;e.preventDefault();e.stopPropagation();var a=b.getAttribute('data-b10'),v=b.getAttribute('data-v');
 if(a==='lchx'){ov('b10ch');return}
 if(a==='lrn'){ov('b10ch');lrnStart();return}
 if(a==='all'){ov('b10ch');fire('pl108','');return}
 if(a==='cab'){ov('b10ch');ov('b10cab',cabHtml());return}
 if(a==='cabx'){ov('b10cab');return}
 if(a==='cw'){cabSet('w',v);ov('b10cab',cabHtml());return}
 if(a==='cn'){cabSet('n',+v);ov('b10cab',cabHtml());return}
 if(a==='cq'){var p=v.split('-');S.cab=Object.assign(cab(),{f:+p[0],t:+p[1]});sv();ov('b10cab',cabHtml());return}
 if(a==='cabgo'){cabGo();return}
 if(a==='way'){S.lway=v;sv();if(v==='b')ov('b10cab',cabHtml());render();return}
 if(a==='rdo'){rdOpen(v);return}
 if(a==='rdx'){rdClose();return}
 if(a==='shelf'){shelfOpen();return}
 if(a==='rdfs'){S.rdfs=Math.max(-1,Math.min(3,(+S.rdfs||0)+(+v)));sv();rdRe();return}
 if(a==='rdsc'){RD.sc=v;S.rdsc=v;sv();rdRe();return}
 if(a==='rdgo'){var el=document.getElementById('b10-'+v);if(el)el.scrollIntoView({block:'start',behavior:'smooth'});return}
 if(a==='book'){var bk=BOOKS[+v];if(bk)window.open(bk.u,'_blank');return}
 if(a==='look'){ov('b10lk',lookHtml());return}
 if(a==='lkx'){ov('b10lk');return}
 if(a==='lkshare'){var u=v;try{if(navigator.share){navigator.share({title:'Sloka Guru look',text:T('Open this to make your Sloka Guru look like mine:','నా లాగే కనిపించేలా ఇది తెరవండి:','मेरे जैसा दिखाने के लिए यह खोलें:'),url:u}).catch(function(){});return}}catch(x){}try{navigator.clipboard.writeText(u);tst('Link copied')}catch(x){}return}
 if(a==='lkcopy'){try{navigator.clipboard.writeText(v);tst(T('Code copied','కోడ్ కాపీ అయింది','कोड कॉपी हुआ'))}catch(x){}return}
 if(a==='lkapply'||a==='lkyes'){var code=a==='lkyes'?v:(document.getElementById('b10lkin')||{}).value||'';var n=lookApply(code);if(n<0){tst(T('That code did not work','కోడ్ పని చేయలేదు','कोड काम नहीं किया'));return}ov('b10lk');tst(T('Look applied','లుక్ వచ్చింది','लुक लग गया'));setTimeout(function(){location.reload()},700);return}
},true);
document.addEventListener('change',function(e){var s=e.target.closest&&e.target.closest('[data-b10s]');if(!s)return;cabSet(s.getAttribute('data-b10s'),+s.value);ov('b10cab',cabHtml())},true);

/* ================= 6. render hook: Learn rows, Today cards, card/icon gap ================= */
function learnRows(){if(view!=='home'||HT!=='lib'||OWNP||LP)return;var app=document.getElementById('app');if(!app||app.querySelector('.b10-lr'))return;var par=app.querySelector('.lpar');if(!par)return;
 var row=function(act,v,ic,col,t,s){return '<button class="rli lrow" data-b10="'+act+'"'+(v?' data-v="'+v+'"':'')+'><span class="lci '+col+'">'+ic+'</span><span class="rlt"><b>'+t+'</b><small>'+s+'</small></span><span class="rla">›</span></button>'};
 par.insertAdjacentHTML('afterend','<div class="rlist b10-lr">'+row('cab','','📖','lt-green',T('Chant along with the book','పుస్తకంతో కలిసి పఠించండి','पुस्तक के साथ पाठ'),T('Guru chants, you follow the text · choose verses and times','గురువు పఠిస్తారు, మీరు పుస్తకం చూస్తూ · శ్లోకాలు, సార్లు ఎంచుకోండి','गुरु पढ़ते हैं, आप पाठ देखते हैं'))+'</div>');
 var last=app.querySelector('.lsoon')||app.querySelector('nav.htabs');var blk='<div class="hh b10-lr">'+T('STOTRAS & BOOKS','స్తోత్రాలు & పుస్తకాలు','स्तोत्र और पुस्तकें')+'</div><div class="rlist b10-lr">'
  +row('rdo','tp','🪷','lt-pink',T('Tiruppāvai','తిరుప్పావై','तिरुप्पावै'),T('30 pāśurams','30 పాశురాలు','30 पाशुरम')+(mgDay()?' · '+T('today: '+mgDay(),'ఈరోజు: '+mgDay(),'आज: '+mgDay()):''))
  +row('rdo','nk','🛡️','lt-blue',T('Nārāyaṇa Kavacham','నారాయణ కవచం','नारायण कवचम्'),T('Śrīmad Bhāgavatam 6.8','శ్రీమద్భాగవతం 6.8','श्रीमद्भागवत 6.8'))
  +row('shelf','','📚','lt-saffron',T('Books','పుస్తకాలు','पुस्तकें'),T('Books of our tradition to read','మన సంప్రదాయ పుస్తకాలు','हमारी परंपरा की पुस्तकें'))+'</div>';
 if(last)last.insertAdjacentHTML('beforebegin',blk)}
function todayCards(){if(view!=='home'||HT!=='today'||OWNP)return;var app=document.getElementById('app');if(!app)return;app.querySelectorAll('.b10-way,.b10-cc').forEach(function(x){x.remove()});
 var pn=app.querySelector('.dh-panel')||app.querySelector('.tcard');if(!pn)return;
 if(!S.lway&&S.learned.length<3)pn.insertAdjacentHTML('afterend',wayCard());else if(S.lway==='b')pn.insertAdjacentHTML('afterend',cabCard())}
function gapFix(){var cd=document.querySelector('#app .tdnT'),top=document.querySelector('#app .dh .dh-top');if(!cd||!top)return;top.style.marginTop='';
 var a=cd.getBoundingClientRect(),b=top.getBoundingClientRect();if(!a.height||!b.height)return;if(b.left>a.right||b.right<a.left)return;var need=a.bottom+6-b.top;if(need>0)top.style.marginTop=need.toFixed(0)+'px'}
var _r=render;render=function(){var r=_r.apply(this,arguments);try{learnRows()}catch(e){console.log(e)}try{todayCards()}catch(e){console.log(e)}try{gapFix();setTimeout(gapFix,120);setTimeout(gapFix,500)}catch(e){}return r};

/* ================= 7. settings: How I like to learn, Copy my look ================= */
var _hs=hdsSet;hdsSet=function(){var w=S.lway||'';
 return '<h2>📲 '+T('Copy my look to another phone','నా లుక్ మరో ఫోన్‌కు','मेरा लुक दूसरे फ़ोन पर')+'</h2><div class="mute" style="margin:-4px 0 6px">'+T('Make Mom’s or Dad’s app look exactly like yours.','అమ్మ/నాన్నగారి యాప్ మీ లాగే కనిపించేలా.','माँ-पापा का ऐप आपके जैसा।')+'</div><div class="chips"><button class="chip" data-b10="look">📲 '+T('Copy my look','నా లుక్ కాపీ','मेरा लुक कॉपी')+'</button></div>'
  +'<h2>📖 '+T('How I like to learn','నేను ఎలా నేర్చుకుంటాను','मैं कैसे सीखता हूँ')+'</h2><div class="chips"><button class="chip" data-b10="way" data-v="s" aria-pressed="'+(w!=='b')+'">🪜 '+T('Step by step','అడుగు అడుగుగా','कदम दर कदम')+'</button><button class="chip" data-b10="way" data-v="b" aria-pressed="'+(w==='b')+'">📖 '+T('Chant along with the book (card on Today)','పుస్తకంతో కలిసి (ఈరోజులో కార్డ్)','पुस्तक के साथ')+'</button></div>'
  +_hs.apply(this,arguments)};

/* ================= 8. styles ================= */
var st=document.createElement('style');st.id='b610';
st.textContent=
/* Parayanam: only the word lights up */
'.fnd .fc2v.cur,.fnd .fc2v.fc2on,.fnd .lnon,#app .fc2v.fc2on .lnon{background:transparent!important;box-shadow:none!important}'+
'.fnd .fc2v.cur,.fnd .fc2v.fc2on{box-shadow:inset 3px 0 0 #d9a62e!important}'+
/* Today's name: card a little bigger, name a little smaller */
'html[data-gn][data-tn8] body #app .tdnT.tdnG{height:52px!important;padding:0 6px 0 15px!important;gap:10px!important;max-width:92%!important}'+
'html[data-gn][data-tn8] body #app .tdnT.tdnG .tdnG-tx small{font-size:.8em!important;letter-spacing:.03em!important}'+
'html[data-gn][data-tn8] body #app .tdnT.tdnG .tdnG-tx b{font-size:1.42em!important}'+
'html[data-gn][data-tn8] body #app .tdnT.tdnG .tdnG-ar{width:32px!important;height:32px!important}'+
'html[data-gn][data-tn8] body #app .tdnT.tdnG::before{width:26px!important;height:26px!important}'+
/* Neat other designs: less space at the top */
'html[data-gn][data-tn8=c] body #app>.tdnT.tdnG{margin-top:-14px!important}html[data-h9] body #app>.tdnT{margin-bottom:-6px!important}'+
'html[data-h9] body #app .dh.dh-circ{padding-top:4px!important}'+
'html[data-h9] body #app .dh .dh-top{padding-top:0!important;padding-bottom:4px!important}'+
/* overlays */
'.b10-ov{position:fixed;inset:0;z-index:300;background:rgba(30,20,10,.45);display:flex;align-items:flex-end;justify-content:center}'+
'.b10-ov.b10-full{align-items:stretch;background:#fbf6ec;overflow-y:auto;-webkit-overflow-scrolling:touch}'+
'body.b10-lock{overflow:hidden}'+
'.b10-sh{box-sizing:border-box;width:100%;max-width:480px;max-height:92vh;overflow-y:auto;background:#fffaf0;border-radius:22px 22px 0 0;padding:14px 16px calc(18px + env(safe-area-inset-bottom,0px));box-shadow:0 -6px 24px rgba(0,0,0,.25);border-top:3px solid #d4a23c;font:15px/1.4 system-ui,-apple-system,sans-serif;color:#3a2a1a}'+
'.b10-h{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px}.b10-h b{font-size:1.1rem;color:#7a1f2b}'+
'.b10-x{width:36px;height:36px;border-radius:50%;border:1.5px solid #e0c48a;background:#fff;font-size:15px;color:#6b4a1a}'+
'.b10-big{display:flex;align-items:center;gap:12px;width:100%;text-align:left;margin:0 0 9px;padding:12px 14px;border-radius:16px;border:1.5px solid #e6cf9c;background:#fff;font:inherit;color:inherit}'+
'.b10-big:disabled{opacity:.45}.b10-big>i{font-style:normal;font-size:26px}.b10-big b{display:block;font-size:1.02rem;color:#0f5c5c}.b10-big small{display:block;color:#6b5a52;font-size:.82rem;margin-top:1px}'+
'.b10-m{color:#7a6a5a;font-size:.82rem;text-align:center;margin:8px 0 0}'+
'.b10-l{font:800 .72rem/1 system-ui,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#9a6a1a;margin:12px 0 6px}'+
'.b10-ch{display:flex;flex-wrap:wrap;gap:7px}.b10-ch button{padding:8px 13px;border-radius:99px;border:1.5px solid #d9b56a;background:#fff;font:600 14px system-ui,sans-serif;color:#5a3a12}'+
'.b10-ch button[aria-pressed=true]{background:#0f6b6b;border-color:#0f6b6b;color:#fff}.b10-q{margin-top:7px}.b10-q button{padding:5px 11px;font-size:13px}'+
'.b10-rg{display:flex;gap:12px}.b10-rg label{display:flex;align-items:center;gap:6px;font-weight:600}.b10-rg select{font:600 16px system-ui;padding:6px 8px;border-radius:10px;border:1.5px solid #d9b56a;background:#fff}'+
'.b10-go{display:block;width:100%;margin-top:14px;padding:13px;border-radius:14px;border:0;background:#0f6b6b;color:#fff;font:800 16px system-ui,sans-serif}'+
'.b10-sm{display:block;width:100%;margin-top:8px;padding:10px;border-radius:12px;border:1.5px solid #d9b56a;background:#fff;font:600 14px system-ui,sans-serif;color:#5a3a12}'+
'#b10lkin{box-sizing:border-box;width:100%;border-radius:10px;border:1.5px solid #d9b56a;padding:8px;font:13px monospace}'+
'.b10-toast{position:fixed;left:50%;bottom:100px;transform:translate(-50%,20px);opacity:0;transition:.25s;z-index:400;background:#2b1d12;color:#fff;padding:9px 16px;border-radius:99px;font:600 14px system-ui}.b10-toast.on{opacity:1;transform:translate(-50%,0)}'+
/* Today cards */
'.b10-way{margin:10px 0 0;padding:12px;border-radius:18px;background:linear-gradient(180deg,#fffaf0,#fbefd4);border:1.5px solid #e0b860;font:14px/1.35 system-ui,sans-serif;color:#3a2a1a}'+
'.b10-way>b{display:block;color:#7a1f2b;font-size:1rem;margin-bottom:8px}'+
'.b10-way button{display:flex;align-items:center;gap:10px;width:100%;text-align:left;margin:0 0 7px;padding:10px 12px;border-radius:14px;border:1.5px solid #e6cf9c;background:#fff;font:inherit;color:inherit}'+
'.b10-way button i{font-style:normal;font-size:22px}.b10-way button b{display:block;color:#0f5c5c}.b10-way button small{display:block;color:#6b5a52;font-size:.8rem}.b10-way .b10-m{display:block}'+
'.b10-cc{display:flex;align-items:center;gap:8px;margin:10px 0 0;padding:8px 8px 8px 12px;border-radius:16px;background:#fffaf0;border:1.5px solid #e0b860}'+
'.b10-cc-m{flex:1;display:flex;align-items:center;gap:10px;border:0;background:none;text-align:left;font:14px/1.3 system-ui,sans-serif;color:#3a2a1a;padding:0}'+
'.b10-cc-m i{font-style:normal;font-size:22px}.b10-cc-m b{display:block;color:#0f5c5c}.b10-cc-m small{color:#6b5a52}'+
'.b10-cc-p{width:44px;height:44px;border-radius:50%;border:0;background:#0f6b6b;color:#fff;font-size:18px}'+
/* reader */
'.b10-rd{box-sizing:border-box;width:100%;max-width:560px;margin:0 auto;padding:0 14px calc(30px + env(safe-area-inset-bottom,0px));font:16px/1.5 system-ui,-apple-system,sans-serif;color:#2e2220}'+
'.b10-rdt{position:sticky;top:0;z-index:2;display:flex;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top,0px)) 0 8px;background:#fbf6ec;border-bottom:1.5px solid #ecdcb8}'+
'.b10-rdt b{flex:1;font-size:1.15rem;color:#7a1f2b}.b10-rdb{display:flex;gap:6px}.b10-rdb button{min-width:40px;height:36px;border-radius:10px;border:1.5px solid #d9b56a;background:#fff;font:700 14px system-ui;color:#5a3a12}'+
'.b10-rds{display:flex;gap:6px;margin:10px 0 4px}.b10-rds button{flex:1;padding:7px;border-radius:99px;border:1.5px solid #d9b56a;background:#fff;font:600 13px system-ui;color:#5a3a12}.b10-rds button[aria-pressed=true]{background:#0f6b6b;border-color:#0f6b6b;color:#fff}'+
'.b10-by{color:#8a6a3a;font-size:.85rem;margin:4px 0 8px}'+
'.b10-mg{display:block;width:100%;margin:4px 0 8px;padding:10px 12px;border-radius:14px;border:1.5px solid #e0a52c;background:linear-gradient(180deg,#fff8e1,#ffeeba);font:700 14px system-ui;color:#7a3a00;text-align:left}'+
'.b10-jump{display:flex;flex-wrap:wrap;gap:5px;margin:0 0 10px}.b10-jump button{width:36px;height:32px;border-radius:9px;border:1px solid #e0c48a;background:#fff;font:600 13px system-ui;color:#5a3a12}.b10-jump button.on{background:#e8890c;color:#fff;border-color:#e8890c}'+
'.b10-pt{margin:0 0 12px;padding:12px 14px;border-radius:16px;background:#fffdf8;border:1.5px solid #ecdcb8;scroll-margin-top:70px}.b10-pt.today{border-color:#e8890c;box-shadow:0 0 0 3px rgba(232,137,12,.18)}'+
'.b10-pl{display:inline-block;margin-bottom:6px;padding:2px 10px;border-radius:99px;background:#7a1f2b;color:#fff;font:700 12px system-ui}'+
'.b10-tx{font-size:1.12rem;line-height:1.75;color:#3b1d12}.b10-ln{padding-left:1.2em;text-indent:-1.2em}.b10-sp{font-weight:700;color:#0f5c5c;margin-top:6px}.b10-gap{display:block;height:10px}'+
'.b10-rd.fs-1 .b10-tx{font-size:1rem}.b10-rd.fs1 .b10-tx{font-size:1.28rem}.b10-rd.fs2 .b10-tx{font-size:1.45rem}.b10-rd.fs3 .b10-tx{font-size:1.65rem}';
document.head.appendChild(st);
try{render()}catch(e){}
})();
