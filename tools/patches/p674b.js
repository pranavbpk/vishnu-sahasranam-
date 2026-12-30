 /* ================= Japam: one picture, one number, the malas as small rings ================= */
 W.ml74=function(c,n){var f=Math.floor(c/108),r=c%108;return T(f+' of '+n+(n===1?' mala':' malas'),n+' లో '+f+' మాల',n+' में से '+f+' माला')+(r?' · '+T(r+(r===1?' bead':' beads'),r+' పూసలు',r+' मनके'):'')};
 W.md74=function(g,c,t){if(g.k!=='m')return '<b>'+t+'</b>';var o='',i,f=Math.floor(c/108),n=Math.max(g.n,Math.min(f,g.n+3));if(n<=11)for(i=0;i<n;i++)o+='<i style="--f:'+Math.round(Math.max(0,Math.min(1,(c-i*108)/108))*100)+'%" class="'+(c>=(i+1)*108?'f':'')+'"></i>';return (o?'<span>'+o+'</span>':'')+'<b>'+(f>=g.n?'✓ '+T(f+(f===1?' mala offered':' malas offered'),f+' మాల సమర్పించారు',f+' माला अर्पित')+(c%108?' · +'+c%108:''):T(f+' of '+g.n+(g.n===1?' mala done':' malas done'),g.n+' లో '+f+' మాల అయింది',g.n+' में से '+f+' माला हुई'))+'</b>'};
 function I(p){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>'}
 var IJ=[I('<circle cx="12" cy="12" r="8.500"/><circle cx="12" cy="12" r="4.500"/><circle cx="12" cy="12" r=".8"/>'),I('<path d="M9 18V6l10-2v11"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="16.500" cy="15" r="2.500"/>'),I('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/><path d="M12 15c-3-2-3-5 0-7 3 2 3 5 0 7z"/>'),I('<path d="M8 5L4 9l4 4"/><path d="M4 9h10a6 6 0 010 12h-3"/>')];
 pg('jp',function(g){var b=el(g.h||''),j=$('.jp73',b);if(!j)return g;j.classList.add('jp74');var cn=$('.cn73',j),ma=$('.mala',j),t=$('.tl73',j);if(cn)cn.remove();if(ma)ma.insertAdjacentHTML('beforeend','<span class="bc74"><b class="jc69">0</b><small>/ 108</small></span>');
  if(t)all('button',t).forEach(function(x){var a=x.getAttribute('data-m71')||x.getAttribute('data-m69'),k={js:0,tp:1,dj:2,ju:3}[a],i=$('i',x);if(k!==undefined&&i)i.innerHTML=IJ[k];var s=$('small',x),v=$('b',x);if(a==='tp'&&s&&x.getAttribute('aria-pressed')==='true')v.textContent+=' ✓'});g.h=b.innerHTML;return g});
 var pr=W.pr68;W.pr68=function(){return W.im74(pr.apply(this,arguments))};

 /* ================= Narayana time: look, remember, forget the rest ================= */
 /* words: drafts for Swamy. [line, where the eye goes (or a picture)] */
 var FC={w:[.5,.52,1],f:[.5,.86,2.1],h:[.42,.475,2.5],u:[.5,.4,1.5],c:[.5,.47,2.2],e:[.497,.325,3],s:[.497,.35,2.6]};
 var WY={
 f:[['His form','ఆయన రూపం','उनका रूप'],['From His feet to His smile','పాదాల నుండి చిరునవ్వు వరకు','चरणों से मुस्कान तक'],'pad',[
  [['Sit easily. Bow to your guru.','హాయిగా కూర్చోండి. మీ గురువుకు నమస్కరించండి.','आराम से बैठें। अपने गुरु को प्रणाम करें।'],'w'],
  [['His feet, on the lotus. Rest your head here.','కమలంపై ఆయన పాదాలు. ఇక్కడ తల ఆనించండి.','कमल पर उनके चरण। यहाँ सिर रखें।'],'f'],
  [['His open hand. It says: do not be afraid.','తెరిచిన ఆయన చేయి. భయపడకు అంటోంది.','उनका खुला हाथ। कहता है: डरो मत।'],'h'],
  [['The wheel guards you. The conch calls you home.','చక్రం మిమ్మల్ని కాపాడుతుంది. శంఖం ఇంటికి పిలుస్తుంది.','चक्र आपकी रक्षा करता है। शंख घर बुलाता है।'],'u'],
  [['His heart, where Lakṣmī lives. She speaks for you.','లక్ష్మి నివసించే ఆయన హృదయం. ఆమె మీ తరపున మాట్లాడుతుంది.','उनका हृदय, जहाँ लक्ष्मी रहती हैं। वे आपकी ओर से बोलती हैं।'],'c'],
  [['His eyes, soft like lotus petals. They are on you.','కమల రేకుల వంటి కళ్ళు. అవి మిమ్మల్నే చూస్తున్నాయి.','कमल की पंखुड़ी जैसी आँखें। वे आपको देख रही हैं।'],'e'],
  [['His smile. It is for you.','ఆయన చిరునవ్వు. అది మీ కోసమే.','उनकी मुस्कान। यह आपके लिए है।'],'s'],
  [['Close your eyes. Keep Him in your heart.','కళ్ళు మూసుకోండి. ఆయనను హృదయంలో ఉంచుకోండి.','आँखें बंद करें। उन्हें हृदय में रखें।'],'w']]],
 k:[['His kindness','ఆయన దయ','उनकी दया'],['How He looks after you','మిమ్మల్ని ఎలా చూసుకుంటాడో','वे आपको कैसे सँभालते हैं'],'lot',[
  [['Sit easily. He is already here.','హాయిగా కూర్చోండి. ఆయన ఇక్కడే ఉన్నారు.','आराम से बैठें। वे यहीं हैं।'],'w'],
  [['All the worlds rest in Him. And He has time for you.','లోకాలన్నీ ఆయనలో ఉన్నాయి. అయినా మీ కోసం ఆయనకు సమయం ఉంది.','सब लोक उनमें टिके हैं। फिर भी आपके लिए उनके पास समय है।'],'u'],
  [['A cow runs to her newborn calf and does not see the mud. So He comes to you.','ఆవు తన లేగదూడ వద్దకు పరుగెత్తుతుంది, బురదను చూడదు. అలాగే ఆయన మీ వద్దకు వస్తారు.','गाय अपने नवजात बछड़े के पास दौड़ती है, कीचड़ नहीं देखती। वैसे ही वे आपके पास आते हैं।'],'h'],
  [['He knows every mistake. He has not turned away.','ప్రతి తప్పూ ఆయనకు తెలుసు. అయినా ముఖం తిప్పుకోలేదు.','वे हर भूल जानते हैं। फिर भी मुँह नहीं फेरा।'],'e'],
  [['Even this breath is His gift.','ఈ శ్వాస కూడా ఆయన ఇచ్చిందే.','यह साँस भी उनका उपहार है।'],'c'],
  [['You were never alone. He lives in your heart.','మీరు ఎప్పుడూ ఒంటరి కాదు. ఆయన మీ హృదయంలోనే ఉన్నారు.','आप कभी अकेले नहीं थे। वे आपके हृदय में रहते हैं।'],'c'],
  [['He is glad that you came.','మీరు వచ్చినందుకు ఆయనకు సంతోషం.','आप आए, इससे वे प्रसन्न हैं।'],'s'],
  [['Stay with Him. There is nothing to ask.','ఆయనతో ఉండండి. అడగాల్సింది ఏమీ లేదు.','उनके साथ रहें। कुछ माँगना नहीं है।'],'w']]],
 c:[['How He came','ఆయన ఎలా వచ్చారు','वे कैसे आए'],['To those who called Him','పిలిచిన వారి వద్దకు','पुकारने वालों के पास'],'gajendra',[
  [['He comes when He is called. See Him come.','పిలిస్తే ఆయన వస్తారు. ఆయన రాకను చూడండి.','पुकारने पर वे आते हैं। उन्हें आते देखें।'],'w'],
  [['Gajendra was tired, and called. He came at once.','గజేంద్రుడు అలసిపోయి పిలిచాడు. ఆయన వెంటనే వచ్చారు.','गजेंद्र थक गया था, पुकारा। वे तुरंत आए।'],'gajendra'],
  [['Prahlāda said: He is everywhere. He came out of a pillar.','ఆయన అంతటా ఉన్నాడని ప్రహ్లాదుడు అన్నాడు. స్తంభం నుండి వచ్చారు.','प्रह्लाद ने कहा: वे सब जगह हैं। वे खंभे से प्रकट हुए।'],'narasimha'],
  [['Dhruva was a small boy, alone in the forest. He came to him.','ధ్రువుడు అడవిలో ఒంటరి చిన్న బాలుడు. ఆయన అతని వద్దకు వచ్చారు.','ध्रुव वन में अकेला छोटा बालक था। वे उसके पास आए।'],'dhruva'],
  [['Sudāma brought a handful of poor rice. He ate it with joy.','సుదాముడు గుప్పెడు అటుకులు తెచ్చాడు. ఆయన ఆనందంగా తిన్నారు.','सुदामा मुट्ठी भर चिउड़ा लाए। उन्होंने आनंद से खाया।'],'sudama'],
  [['Śabarī waited all her life. He came to her door.','శబరి జీవితమంతా ఎదురుచూసింది. ఆయన ఆమె గుమ్మానికి వచ్చారు.','शबरी ने जीवन भर प्रतीक्षा की। वे उनके द्वार आए।'],'shabari'],
  [['The world cannot hold Him. A mother’s love tied Him.','లోకం ఆయనను పట్టలేదు. తల్లి ప్రేమ కట్టేసింది.','संसार उन्हें थाम नहीं सकता। माँ के प्रेम ने बाँध लिया।'],'damodara'],
  [['Now call Him, in your own words.','ఇప్పుడు మీ మాటల్లో ఆయనను పిలవండి.','अब अपने शब्दों में उन्हें पुकारें।'],'w']]],
 y:[['I am Yours','నేను నీవాడను','मैं आपका हूँ'],['Leave everything at His feet','అంతా ఆయన పాదాల వద్ద','सब उनके चरणों में'],'dip',[
  [['Sit easily. Bring Him what you carry today.','హాయిగా కూర్చోండి. ఈరోజు మోస్తున్నది ఆయన వద్దకు తీసుకురండి.','आराम से बैठें। आज जो बोझ है, उनके पास लाएँ।'],'w'],
  [['One worry. Touch the screen and leave it at His feet.','ఒక దిగులు. తెరను తాకి ఆయన పాదాల వద్ద వదలండి.','एक चिंता। स्क्रीन छूकर उनके चरणों में छोड़ दें।'],'f'],
  [['Your work, and what comes of it. Leave it here.','మీ పని, దాని ఫలితం. ఇక్కడ వదలండి.','आपका काम और उसका फल। यहाँ छोड़ दें।'],'f'],
  [['The people you love. They are His before they are yours.','మీరు ప్రేమించేవారు. మీకంటే ముందు వారు ఆయనవారు.','जिनसे आप प्रेम करते हैं। वे आपसे पहले उनके हैं।'],'c'],
  [['Your mistakes. His hand is open.','మీ తప్పులు. ఆయన చేయి తెరిచే ఉంది.','आपकी भूलें। उनका हाथ खुला है।'],'h'],
  [['And now, you yourself.','ఇప్పుడు, మిమ్మల్ని మీరే.','और अब, स्वयं को।'],'e'],
  [['Say in your mind: I am Yours.','మనసులో చెప్పండి: నేను నీవాడను.','मन में कहें: मैं आपका हूँ।'],'s'],
  [['He is holding you. Rest.','ఆయన మిమ్మల్ని పట్టుకున్నారు. విశ్రాంతి తీసుకోండి.','वे आपको थामे हैं। विश्राम करें।'],'w']]]};
 var WK=['f','k','c','y'];
 function q7(){var a=S.q73||(S.q73={});a.d=a.d||{};a.m=a.m||5;return a}
 function way(){var a=q7();return WY[a.w]?a.w:WK[Math.floor((pd(tdy())-new Date(2026,0,1))/864e5)%4]}
 var B=null,TA=null,QS=null;
 function au(x,u,l){x.src=u;x.loop=!!l;var p=x.play();if(p&&p.catch)p.catch(function(){})}
 function bell(){if(q7().s!==0)au(B=B||new Audio(),'audio/bell/temple.m4a')}
 function endQ(){var s=QS;QS=null;if(!s)return;clearInterval(s.t);clearTimeout(s.h);removeEventListener('resize',s.rz);try{speechSynthesis.cancel()}catch(e){}if(TA)TA.pause();try{if(s.w)s.w.release()}catch(e){}s.x.remove();D.documentElement.classList.remove('mc56o')}
 function fin(s,done){var m=done?s.m:Math.floor((Date.now()-s.t0)/6e4),a=q7();if(s.cn||m<1)return;s.cn=1;a.d[tdy()]=(a.d[tdy()]||0)+m;if(done)W.lg69('q');sv()}
 function cam(s,k){var f=FC[k]||FC.w,vw=innerWidth,vh=innerHeight,h=Math.min(vh*.66,vw*1.62),w=h*1200/1070,l=(vw-w)/2,t=vh*.05,z=f[2],cx=vw/2,cy=k==='w'?t+h*f[1]:vh*.36,im=s.im;im.style.width=w+'px';im.style.height=h+'px';im.style.left=l+'px';im.style.top=t+'px';var tx=cx-l-z*f[0]*w,ty=cy-t-z*f[1]*h;im.style.transform='translate('+tx.toFixed(1)+'px,'+ty.toFixed(1)+'px) scale('+z+')';s.ft=[Math.max(20,Math.min(vw-20,l+tx+z*.5*w)),Math.min(vh*.7,t+ty+z*.9*h)];s.k=k}
 function show(s,i){var L=s.L[i],t=L3(L[0]),pic=!FC[L[1]],x=s.x;cam(s,pic?'w':L[1]);x.classList.toggle('pic',pic);if(pic){var p=$('.pc img',x);p.src=P+L[1]+'.jpg'}var e=$('.tx p',x);e.textContent=t;e.className='';void e.offsetWidth;e.className='in';if(q7().v)W.say74(t);clearTimeout(s.h);if(i<s.L.length-1)s.h=setTimeout(function(){e.className='out'},Math.max(7000,Math.min(11000,s.dl*620)))}
 W.q74=function(){endQ();var a=q7(),wy=WY[way()],x=D.createElement('div'),s=QS={x:x,m:a.m,t0:Date.now(),L:wy[3],i:-1};s.dl=Math.max(11,Math.min(40,a.m*60*.62/s.L.length));x.id='q74';x.className='notr';x.setAttribute('role','dialog');x.setAttribute('aria-modal','true');x.setAttribute('aria-label',L3(wy[0]));
  x.innerHTML='<img class="sk" src="img/home/sky-night.webp" alt=""><i class="gx"><img src="img/home/gal-wheel.webp" alt=""></i><i class="gl"></i><img class="nr" src="img/home/nar-deep-wheel.webp" alt="'+T('Nārāyaṇa','నారాయణుడు','नारायण')+'"><div class="pc"><img alt=""></div><div class="tx"><p></p><h2>'+(S.main==='te'||S.lang==='te'?'నారాయణ':S.main==='en'?'Nārāyaṇa':'नारायण')+'</h2></div><div class="bt"><button data-m74="qv" aria-pressed="'+!!a.v+'" aria-label="'+T('Voice','గొంతు','आवाज़')+'">🔊</button><button data-m74="qn" aria-pressed="'+!!a.n+'" aria-label="'+T('Tanpura','తంబూరా','तानपूरा')+'">🎵</button><button data-m74="qx" aria-label="'+T('Close','మూసివేయండి','बंद करें')+'">✕</button></div><small class="hn">'+T('Touch anywhere to offer a flower','పువ్వు సమర్పించడానికి ఎక్కడైనా తాకండి','फूल अर्पित करने के लिए कहीं भी छुएँ')+'</small>';
  D.body.appendChild(x);D.documentElement.classList.add('mc56o');s.im=$('.nr',x);s.rz=function(){cam(s,s.k||'w')};addEventListener('resize',s.rz);bell();if(a.n)au(TA=TA||new Audio(),'audio/bell/tanpura-soft.m4a',1);
  try{navigator.wakeLock&&navigator.wakeLock.request('screen').then(function(w){if(QS===s)s.w=w;else w.release()}).catch(function(){})}catch(e){}
  x.addEventListener('pointerdown',function(e){if(e.target.closest('button'))return;flower(s,e.clientX,e.clientY)});
  var f=function(){var g=(Date.now()-s.t0)/1000,i=Math.min(s.L.length-1,Math.floor(g/s.dl));if(i!==s.i){s.i=i;show(s,i)}if(g>14)x.classList.add('h0');if(i===s.L.length-1&&g>s.dl*(s.L.length-1)+12)x.classList.add('sil');if(g>=s.m*60){clearInterval(s.t);fin(s,1);bell();x.classList.remove('sil');x.classList.add('end');cam(s,'w');$('.tx',x).insertAdjacentHTML('beforeend','<div class="en"><p class="in">'+T('He goes with you into the day.','ఆయన మీతో పాటు ఈ రోజులోకి వస్తారు.','वे आपके साथ दिन में चलते हैं।')+'</p><button data-m74="qm3">'+T('Stay 3 more minutes','ఇంకా 3 నిమిషాలు ఉంటాను','3 मिनट और रहूँ')+'</button><button class="o" data-m74="qx">'+T('Go gently','మెల్లగా వెళ్తాను','धीरे से उठूँ')+'</button></div>')}};s.t=setInterval(f,400);f()};
 function flower(s,x,y){var f=D.createElement('img');f.className='fl';f.src=SY+'lot.webp';f.alt='';f.style.left=x+'px';f.style.top=y+'px';s.x.appendChild(f);var g=$('.gl',s.x);g.classList.remove('on');void g.offsetWidth;g.classList.add('on');var a=s.ft,dx=a[0]-x+(Math.random()*70-35),dy=a[1]-y+(Math.random()*24);if(f.animate&&!still())f.animate([{transform:'translate(-50%,-50%) scale(.3)',opacity:0},{transform:'translate(-50%,-70%) scale(1.15) rotate(-12deg)',opacity:1,offset:.18},{transform:'translate(calc(-50% + '+dx+'px),calc(-50% + '+dy+'px)) scale(.62) rotate(20deg)',opacity:1,offset:.85},{transform:'translate(calc(-50% + '+dx+'px),calc(-50% + '+dy+'px)) scale(.6) rotate(20deg)',opacity:0}],{duration:4200,easing:'cubic-bezier(.35,.1,.4,1)',fill:'forwards'});setTimeout(function(){f.remove()},4300)}
 Z.IN.qt=[['A few minutes only with Him.','కొన్ని నిమిషాలు ఆయనతో మాత్రమే.','कुछ मिनट केवल उनके साथ।'],['The mind learns to rest on Him. The rest of the day becomes calmer.','మనసు ఆయనపై నిలవడం నేర్చుకుంటుంది. మిగతా రోజు ప్రశాంతంగా ఉంటుంది.','मन उन पर टिकना सीखता है। बाकी दिन शांत रहता है।'],[['Choose what to remember, or let it change each day.','ఏం తలచుకోవాలో ఎంచుకోండి, లేదా రోజూ మారనివ్వండి.','क्या याद करना है चुनें, या रोज़ बदलने दें।'],['A few short lines come. Between them, only look.','కొన్ని చిన్న వాక్యాలు వస్తాయి. మధ్యలో ఆయననే చూడండి.','कुछ छोटी पंक्तियाँ आएँगी। बीच में केवल उन्हें देखें।'],['Then the words stop. Close your eyes and stay.','తర్వాత మాటలు ఆగుతాయి. కళ్ళు మూసుకుని ఉండండి.','फिर शब्द रुक जाते हैं। आँखें बंद करके रहें।'],['Touch the screen to offer a flower. A bell ends it.','తెరను తాకి పువ్వు సమర్పించండి. గంటతో ముగుస్తుంది.','स्क्रीन छूकर फूल अर्पित करें। घंटी से समाप्त।']]];
 pg('qt',function(g){var a=q7(),n=way(),au0=!WY[a.w],K=Object.keys(a.d),s=0;K.forEach(function(k){s+=a.d[k]});var t=a.d[tdy()]||0;
  g.h='<section class="qp74"><button class="hr" data-m73="qg"><img src="'+P+'nar.webp" alt=""><span><small>'+(au0?T('Today','ఈరోజు','आज'):T('Remember','తలచుకోండి','याद करें'))+'</small><b>'+L3(WY[n][0])+'</b></span><u>▶</u></button><div class="wy">'+WK.map(function(k){var w=WY[k],pic=w[2]==='gajendra';return '<button data-m74="qw:'+k+'" aria-pressed="'+(k===n)+'"><img class="'+(pic?'ph':'')+'" src="'+(pic?P+'gajendra-s.jpg':SY+w[2]+'.webp')+'" alt=""><b>'+L3(w[0])+'</b><small>'+L3(w[1])+'</small></button>'}).join('')+'</div>'
   +'<div class="mn">'+sg('qm',[3,5,10,15,20].map(function(m){return [m,m]}),a.m)+'<span>'+T('minutes','నిమిషాలు','मिनट')+'</span></div><button class="go66" data-m73="qg">▶ '+T('Begin','మొదలు','शुरू करें')+'</button>'
   +'<div class="op">'+[['qw',au0?1:0,T('New each day','రోజూ కొత్తది','रोज़ नया')],['qv',a.v,T('Voice','గొంతు','आवाज़')],['qn',a.n,T('Tanpura','తంబూరా','तानपूरा')],['qb',a.s===0?0:1,T('Bell','గంట','घंटी')]].map(function(z){return '<button data-m74="'+z[0]+'" aria-pressed="'+!!z[1]+'">'+(z[1]?'✓ ':'')+z[2]+'</button>'}).join('')+'</div>'+(t||s?'<p class="nt67">'+(t?'✓ '+T(t+' min today','ఈరోజు '+t+' నిమి.','आज '+t+' मिनट')+' · ':'')+T(s+' min in all','మొత్తం '+s+' నిమి.','कुल '+s+' मिनट')+'</p>':'')+'</section>';return g});

 /* ================= one stotra: today's path, how a verse flows, verses a day ================= */
 var FS=[['ear',['Listen','వినండి','सुनें']],['say',['Repeat','చెప్పండి','दोहराएँ']],['all',['Whole','మొత్తం','पूरा']],['mic',['Record','రికార్డ్','रिकॉर्ड']],['bulb',['Meaning','భావం','अर्थ']]];
 pg('sk',function(g){var b=el(g.h||''),l=$('.lr66',b);if(!l)return g;var k=H.sk(),cur=fam34()===k,fn=cur&&X.done(),v=Y.pv(),r=cur?(v.r||[]).map(Number):[],n=cur?(v.n||[]).map(Number):[],du=$('.du66',b),f=$('.s567',l),p=$('p',l),lk=$('[data-m56="chg"]',l),tot=H.o(k).c,have=X.pg(k),left=Math.max(0,tot-have);
  if(cur&&!fn&&(r.length||n.length)){if(du)du.remove();var few=function(A){return A.length>3?A.length+' '+T('verses','శ్లోకాలు','श्लोक'):H.few(A,3)},h='<div class="pt74">'+(r.length?'<button class="r" data-m66="rev:'+k+'"><small>'+T('First revise','ముందు రివిజన్','पहले दोहराएँ')+'</small><b>'+few(r)+'</b></button><i></i>':'')+(n.length?'<span class="n"><small>'+T('Then learn','తర్వాత కొత్తది','फिर नया')+'</small><b>'+few(n)+'</b></span><i></i>':'')+'<span class="d">'+s6('lot')+'<small>'+T('Done','అయింది','पूरा')+'</small></span></div>';if(p)p.outerHTML=h}
  if(f)f.outerHTML='<button class="fw74" data-m67="lh" aria-label="'+T('How a verse is learned, step by step','శ్లోకం ఎలా నేర్చుకుంటాం','श्लोक कैसे सीखते हैं')+'"><span class="q1">'+T('Each new verse goes like this','ప్రతి కొత్త శ్లోకం ఇలా','हर नया श्लोक ऐसे')+' <u>?</u></span><span class="q2">'+FS.map(function(x,i){return '<span style="--i:'+i+'"><i>'+Z.IC[x[0]]+'</i><b>'+L3(x[1])+'</b></span>'}).join('')+'</span></button>';
  if(lk&&cur){var d=new Date(pd(tdy()));d.setDate(d.getDate()+Math.ceil(left/(S.pace||1)));lk.outerHTML='<div class="pc74"><h4>'+T('New verses a day','రోజుకు కొత్త శ్లోకాలు','रोज़ नए श्लोक')+'</h4><div>'+[1,2,3,5].map(function(z){return '<button data-m74="pc:'+z+'" aria-pressed="'+(S.pace===z)+'"><b>'+z+'</b><small>'+Z_mm(z*6)+'</small></button>'}).join('')+'</div>'+(left?'<p>'+T(left+' left. All learned by ',left+' మిగిలాయి. అన్నీ వచ్చే రోజు: ',left+' बाकी। सब पूरे: ')+'<b>'+dt(d,{day:'numeric',month:'long'})+'</b></p>':'')+'</div>'}
  g.h=b.innerHTML;return g});
 function Z_mm(n){return n+' '+T('min','ని.','मि.')}

 /* ================= Find, one section at a time ================= */
 var FG=[['',['All','అన్నీ','सब']],['n',['Names','నామాలు','नाम']],['s',['Stotras','స్తోత్రాలు','स्तोत्र']],['k',['Stories','కథలు','कथाएँ']],['q',['Questions','ప్రశ్నలు','प्रश्न']],['p',['Pages','పేజీలు','पृष्ठ']]];
 function grp(a){return /mvopen/.test(a)?'n':/data-m56="o:|data-m57="rd:/.test(a)?'s':/stopen/.test(a)?'k':/data-m73="dq/.test(a)?'q':'p'}
 W.fc74='';W.fh74=function(){return st()?'<div class="fc74">'+FG.map(function(x){return '<button data-m74="fg:'+x[0]+'" aria-pressed="'+(W.fc74===x[0])+'">'+L3(x[1])+'</button>'}).join('')+'</div>':''};
 W.ff74=function(A){return st()&&W.fc74?A.filter(function(x){return grp(x.a)===W.fc74}):A};
 var SM={st:'s',ch:'s',ds:'q',ka:'k'},im=W.im74;W.im74=function(h){h=im(h);var g=st()&&SM[Q.sec()];return g?h.replace(/(<div class="r71">[\s\S]*?<\/p>)/,'$1<button data-m74="fs:'+g+'" aria-label="'+T('Find here','ఇక్కడ వెతకండి','यहाँ खोजें')+'">'+Z.IC.find+'</button>'):h};
 var ix=W.ix73;W.ix73=function(add){ix(add);if(st())add(T('My day, week, month','నా రోజు, వారం, నెల','मेरा दिन, सप्ताह, महीना'),T('Section','విభాగం','विभाग'),'data-m54="s:rh"',SY+'cak.webp','daily weekly monthly todo checklist track')};

 W.act74=function(a,v,x,e){var b=q7(),y;
  switch(a[0]){
   case 'qw':b.w=v||(WY[b.w]?'':way());R();break;case 'qm':b.m=+v;R();break;case 'qb':b.s=b.s===0?1:0;R();break;
   case 'qv':b.v=b.v?0:1;sv();if(QS){x.setAttribute('aria-pressed',!!b.v);if(b.v)W.say74(L3(QS.L[QS.i][0]));else try{speechSynthesis.cancel()}catch(z){}}else R();break;
   case 'qn':b.n=b.n?0:1;sv();if(QS){x.setAttribute('aria-pressed',!!b.n);if(b.n)au(TA=TA||new Audio(),'audio/bell/tanpura-soft.m4a',1);else if(TA)TA.pause()}else R();break;
   case 'qx':if(QS)fin(QS,0);endQ();R();break;
   case 'qm3':endQ();y=b.m;b.m=3;W.q74();b.m=y;sv();break;
   case 'pc':S.pace=+v;R();break;
   case 'fs':W.fc74=v;y=D.createElement('button');y.setAttribute('data-m67','find');y.style.display='none';D.body.appendChild(y);var ev=new MouseEvent('click',{bubbles:true,cancelable:true});ev.f74=1;y.dispatchEvent(ev);y.remove();setTimeout(function(){var z=$('.fc74 [aria-pressed=true]');if(z)z.parentNode.scrollLeft=z.offsetLeft-60},60);break;
   case 'fg':W.fc74=v;all('.fc74 button').forEach(function(z){z.setAttribute('aria-pressed',z===x)});y=$('#fq67');W.fr74(y?y.value:'');break;
   default:return false}return true};

 var c=W.c74=D.createElement('style');c.id='b674css';c.textContent=__CSS__;D.head.appendChild(c);
 W.b674={way:way,guess:guess,q:function(){return QS}};
 try{render(1)}catch(e){console.log('b674',e)}
})();
