
/* ===== b676 (31 Dec 2026). Owner's eleventh list. Only the four new styles.
   a: Japam page, japam with Him, small player, Narayana time (sounds, words, eyes closed with the phone locked).
   b: Home (part of day, what was done, petals, words of praise, news line), Today, a colour for each section, Satsang tiles.
   c: Learn boxes: show, hide, add, who sees them. CSS.
   Data: S.q73.n 0 | 1 tanpura | 'k' river | 'v' own voice; S.dk76 side of the small player; S.lh76 {box:1 hidden}; S.lx76 own boxes; S.lv76 owner's draft of content/boxes.json; S.ms76 praise already shown. ===== */
(function(){
 var W=window,H=W.x56,Y=W.x51,Q=W.x54,Z=W.x67,K9=W.b669,D=document,h7=W.h674;if(!H||!Z||!h7||!W.b675)return;var T=t34,st=Z.st,s6=Z.s6,esc=Y.esc,L3=Z.L3,$=h7.$,all=h7.all,el=h7.el,R=h7.R,X=Y.X;
 function I(p){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>'}
 function plain(h){return el(String(h)).textContent}
 function tap(a,v){var b=D.createElement('button');b.setAttribute(a,v);b.style.display='none';D.body.appendChild(b);b.click();b.remove()}
 var IG={v:I('<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z"/><path d="M15.500 9a4 4 0 010 6M18 6.500a8 8 0 010 11"/>'),n:I('<path d="M9 18V6l10-2v11"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="16.500" cy="15" r="2.500"/>'),x:I('<path d="M6 6l12 12M18 6L6 18"/>'),lk:I('<rect x="5" y="11" width="14" height="9" rx="2.500"/><path d="M8 11V8a4 4 0 018 0v3"/>'),ey:I('<path d="M3 12s3.500-6 9-6 9 6 9 6-3.500 6-9 6-9-6-9-6z"/><circle cx="12" cy="12" r="2.600"/>'),un:I('<path d="M8 5L4 9l4 4"/><path d="M4 9h10a6 6 0 010 12h-3"/>'),st:I('<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.200 2.200M16.200 16.200l2.200 2.200M18.400 5.600l-2.200 2.200M7.800 16.200l-2.200 2.200"/>'),mc:I('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/>'),go:I('<circle cx="12" cy="12" r="8.500"/><circle cx="12" cy="12" r="4"/>')};
 var PL='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>',PA='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 5h3.500v14H7zM13.500 5H17v14h-3.500z"/></svg>';
 W.u76={I:I,IG:IG,plain:plain,tap:tap};

 /* ================= sound behind Narayana time ================= */
 function q7(){var a=S.q73||(S.q73={});a.d=a.d||{};a.m=a.m||5;if(a.n===undefined)a.n=1;return a}
 function rec(){return (K9.J().r||{}).na}
 function getR(id){return new Promise(function(ok){var q=indexedDB.open('sg_j69',1);q.onupgradeneeded=function(){q.result.createObjectStore('f',{keyPath:'id'})};q.onerror=function(){ok()};q.onsuccess=function(){try{var r=q.result.transaction('f').objectStore('f').get(id);r.onsuccess=function(){ok(r.result)};r.onerror=function(){ok()}}catch(e){ok()}}})}
 var VU='';
 /* his own "Narayana", once in 12 seconds over the soft tanpura, as one sound: goes on when the phone is locked */
 function mkV(){if(VU||!rec())return Promise.resolve(VU);var K=W.AudioContext||W.webkitAudioContext;if(!K)return Promise.resolve('');var c=new K(),sr=16000,dc=function(b){return new Promise(function(o,n){c.decodeAudioData(b,o,n)})},m=function(x){var a=x.getChannelData(0),k=x.sampleRate/sr,L=Math.floor(x.length/k),o=new Float32Array(L);for(var i=0;i<L;i++)o[i]=a[i*k|0];return o};
  return Promise.all([getR('na').then(function(r){return r&&r.b?r.b.arrayBuffer().then(dc):null}),fetch('audio/bell/tanpura-soft.m4a').then(function(r){return r.arrayBuffer()}).then(dc)]).then(function(z){if(c.close)c.close();if(!z[0])return '';var v=m(z[0]),t=m(z[1]),mx=.01,i,j;for(i=0;i<v.length;i++)mx=Math.max(mx,Math.abs(v[i]));var g=.42/mx,N=t.length,o=new Int16Array(N);for(i=6*sr;i+v.length<N;i+=Math.max(12*sr,v.length+4*sr))for(j=0;j<v.length;j++)t[i+j]+=v[j]*g;for(i=0;i<N;i++)o[i]=Math.max(-1,Math.min(1,t[i]))*32767;var h=new DataView(new ArrayBuffer(44)),w=function(p,s){for(var q=0;q<s.length;q++)h.setUint8(p+q,s.charCodeAt(q))};w(0,'RIFF');h.setUint32(4,36+N*2,true);w(8,'WAVEfmt ');h.setUint32(16,16,true);h.setUint16(20,1,true);h.setUint16(22,1,true);h.setUint32(24,sr,true);h.setUint32(28,sr*2,true);h.setUint16(32,2,true);h.setUint16(34,16,true);w(36,'data');h.setUint32(40,N*2,true);return VU=URL.createObjectURL(new Blob([h.buffer,o.buffer],{type:'audio/wav'}))}).catch(function(){return ''})}
 W.qs76=function(lk){var n=q7().n;return n==='k'?'audio/bell/kaveri.m4a':n==='v'&&VU?VU:n||lk?'audio/bell/tanpura-soft.m4a':''};
 var SO=[[0,['Silence','నిశ్శబ్దం','मौन']],[1,['Tanpura','తంబూరా','तानपूरा']],['k',['Kāverī river','కావేరి నది','कावेरी नदी']],['v',['Nārāyaṇa in my voice','నా గొంతులో నారాయణ','मेरी आवाज़ में नारायण']]];
 function sou(){return SO.map(function(x){var on=String(q7().n)===String(x[0]);return '<button data-m76="qn:'+x[0]+'" aria-pressed="'+on+'">'+(on?'✓ ':'')+L3(x[1])+(x[0]==='v'&&!rec()?' 🎙':'')+'</button>'}).join('')}
 W.bt76=function(a){return '<div class="bt b76"><button data-m74="qv" aria-pressed="'+!!a.v+'">'+IG.v+'<span>'+T('Voice','గొంతు','आवाज़')+'</span></button><button data-m76="qm" aria-pressed="'+!!q7().n+'">'+IG.n+'<span>'+T('Sound','శబ్దం','ध्वनि')+'</span></button><button data-m74="qx">'+IG.x+'<span>'+T('Close','మూసివేయండి','बंद करें')+'</span></button></div><div class="so76" hidden>'+sou()+'</div>'};

 /* words of our sampradaya. Drafts for Swamy. No rahasya mantra is shown: those come only from the acharya. */
 var WY=W.WY74,FC=W.FC74,g=function(i,a){WY.k[3][i][2]=a};FC.p=[.5,.66,2];FC.n=[.5,.43,2.7];
 WY.f[1]=['As Tiruppāṇ Āḻvār saw Him','తిరుప్పాణి ఆళ్వారు చూసినట్లు','जैसे तिरुप्पाणि आळ्वार ने देखा'];
 WY.f[3]=[
  [['Tiruppāṇ Āḻvār stood before Raṅganātha and looked, slowly. Look with him.','తిరుప్పాణి ఆళ్వారు రంగనాథుని ముందు నిలిచి నెమ్మదిగా చూశారు. ఆయనతో కలిసి చూడండి.','तिरुप्पाणि आळ्वार रंगनाथ के सामने खड़े होकर धीरे-धीरे देखते रहे। उनके साथ देखें।'],'w'],
  [['The lotus feet. They came by themselves into the Āḻvār’s eyes.','పాద పద్మాలు. అవే వచ్చి ఆళ్వారు కళ్ళలో నిలిచాయి.','चरण-कमल। वे स्वयं आकर आळ्वार की आँखों में बस गए।'],'f'],
  [['The golden silk, like the sky at evening.','సంధ్యాకాశం వంటి బంగారు పట్టు వస్త్రం.','संध्या के आकाश जैसा सुनहरा पीतांबर।'],'p'],
  [['His open hand: do not fear, I am here.','అభయ హస్తం: భయపడకు, నేనున్నాను.','अभय हस्त: डरो मत, मैं हूँ।'],'h'],
  [['On His heart lives Śrī. She never leaves Him, and never forgets us.','ఆయన హృదయంలో శ్రీదేవి. ఆమె ఆయనను వీడదు, మనల్ని మరువదు.','उनके हृदय पर श्रीदेवी। वे न उन्हें छोड़ती हैं, न हमें भूलती हैं।'],'c'],
  [['The garland and tulasī at His neck.','మెడలో పూలమాల, తులసి.','गले में वनमाला और तुलसी।'],'n'],
  [['The long, dark eyes. The Āḻvār forgot himself here.','విశాలమైన నల్లని కళ్ళు. ఇక్కడ ఆళ్వారు తనను తాను మరిచిపోయారు.','बड़ी, श्याम आँखें। यहाँ आळ्वार स्वयं को भूल गए।'],'e'],
  [['Having seen Him, he wished to see nothing else. Close your eyes and keep Him.','ఆయనను చూశాక ఇంకేదీ చూడాలనిపించలేదు. కళ్ళు మూసి ఆయనను నిలుపుకోండి.','उन्हें देखकर और कुछ देखने की इच्छा न रही। आँखें बंद कर उन्हें रखें।'],'w']];
 g(1,['Sauśīlya: the great One, easy with the small','సౌశీల్యం','सौशील्य']);g(2,['Vātsalya: love that sees no fault','వాత్సల్యం','वात्सल्य']);g(3,['Kṣamā: He forgives','క్షమ','क्षमा']);g(4,['Kṛpā: grace','కృప','कृपा']);g(5,['Antaryāmī: the One within','అంతర్యామి','अंतर्यामी']);
 WY.y[0]=['Śaraṇāgati','శరణాగతి','शरणागति'];WY.y[1]=['I am Yours, Your servant','నేను నీవాడను, నీ దాసుడను','मैं आपका हूँ, आपका दास'];
 WY.y[3][3]=[['Śrī is beside Him. She takes your hand and says: he is ours, keep him.','శ్రీదేవి ఆయన పక్కనే ఉంది. మీ చేయి పట్టుకుని “వీడు మనవాడు, కాపాడండి” అంటుంది.','श्रीदेवी उनके पास हैं। वे आपका हाथ पकड़कर कहती हैं: यह हमारा है, इसे सँभालिए।'],'c',['Puruṣakāra: She speaks for us','పురుషకారం','पुरुषकार']];
 WY.y[3][6]=[['Say in your mind: I am Yours. I am Your servant.','మనసులో చెప్పండి: నేను నీవాడను. నీ దాసుడను.','मन में कहें: मैं आपका हूँ। आपका दास हूँ।'],'s'];
 WY.d=[['Walk to Śrīraṅgam','శ్రీరంగానికి నడక','श्रीरंगम की यात्रा'],['From the Kāverī to His feet','కావేరి నుండి ఆయన పాదాలకు','कावेरी से उनके चरणों तक'],'gar',[
  [['It is early. In your mind, bathe in the Kāverī. The water is cool.','తెల్లవారుజాము. మనసులో కావేరిలో స్నానం చేయండి. నీరు చల్లగా ఉంది.','भोर है। मन में कावेरी में स्नान करें। जल शीतल है।'],'w'],
  [['The great gopuram is before you. Fold your hands.','పెద్ద గోపురం మీ ముందు ఉంది. చేతులు జోడించండి.','महान गोपुरम सामने है। हाथ जोड़ें।'],'img/home/b-dd.webp'],
  [['Seven walls, seven gates. At each gate leave one worry.','ఏడు ప్రాకారాలు, ఏడు ద్వారాలు. ప్రతి ద్వారం వద్ద ఒక దిగులు వదలండి.','सात प्राकार, सात द्वार। हर द्वार पर एक चिंता छोड़ें।'],'w'],
  [['Garuḍa waits before Him with folded wings. Stand beside him.','గరుడుడు ఆయన ముందు రెక్కలు ముడిచి నిలిచాడు. ఆయన పక్కన నిలవండి.','गरुड़ उनके सामने पंख समेटे खड़े हैं। उनके पास खड़े हों।'],'w'],
  [['He rests on Ādiśeṣa. The lamp is raised, and you see Him.','ఆయన ఆదిశేషునిపై శయనించి ఉన్నారు. దీపం ఎత్తారు, మీరు ఆయనను చూశారు.','वे आदिशेष पर शयन कर रहे हैं। दीप उठा, और आपने उन्हें देखा।'],'img/home/b-dd.webp'],
  [['The lamp comes to His feet. Look only there.','దీపం ఆయన పాదాల వద్దకు వచ్చింది. అక్కడే చూడండి.','दीप उनके चरणों पर आया। केवल वहीं देखें।'],'f'],
  [['The śaṭhāri touches your head. It is His feet.','శఠారి మీ తలను తాకింది. అవి ఆయన పాదాలే.','शठारि आपके सिर को छूती है। वे उनके चरण हैं।'],'f'],
  [['Take the tīrtham and tulasī. Do not hurry back.','తీర్థం, తులసి తీసుకోండి. తిరిగి తొందర వద్దు.','तीर्थ और तुलसी लें। लौटने की जल्दी नहीं।'],'s']]];
 W.WK74.push('d');

 /* eyes closed: bell, sound, bell as a list of sounds. It ends by itself with the phone locked. */
 var o7=W.or73;W.or73=function(A){if(!W.qo76)return o7(A);var a=K9.hf(),f=W.qo76;W.qo76=null;Object.keys(f).forEach(function(k){if(f[k]===undefined)delete a[k];else a[k]=f[k]});var t=T('Nārāyaṇa time','నారాయణ సమయం','नारायण समय'),n=Math.max(1,Math.round(q7().m*60/96)),u=W.qs76(1),L=[{k:'q',t:t,u:'audio/bell/temple.m4a'}];while(n--)L.push({k:'q',t:t,u:u});L.push({k:'q',t:t,u:'audio/bell/temple.m4a'});return L};
 function lock(){var a=K9.hf(),f={};['q','d','v','f','j'].concat(Object.keys(a).filter(function(k){return /^x_/.test(k)})).forEach(function(k){f[k]=a[k];a[k]=k==='q'?1:0});W.qo76=f;tap('data-m69','fg');H.say('🔒 '+T('You can lock the phone now. A bell will end it.','ఇప్పుడు ఫోన్ లాక్ చేయవచ్చు. గంటతో ముగుస్తుంది.','अब फ़ोन लॉक कर सकते हैं। घंटी से समाप्त होगा।'))}
 Z.pg('qt',function(g){if(q7().n==='v')mkV();var b=el(g.h||''),p=$('.qp74',b);if(!p)return g;var hr=$('.hr',p),go=$('.go66',p),op=$('.op',p),wy=$('.wy',p);
  if(wy)wy.insertAdjacentHTML('beforeend','<button class="jw" data-m76="jw"><img src="art/sty/sym/tul.webp" alt=""><b>'+T('Japam with Him','ఆయనతో జపం','उनके साथ जप')+'</b><small>'+T('Each touch is one name and one flower','ఒక్కో తాకిడి ఒక నామం, ఒక పువ్వు','हर स्पर्श एक नाम, एक फूल')+'</small></button>');
  if(go)go.outerHTML='<div class="g2 g276"><button class="a" data-m73="qg">'+IG.ey+'<span><b>'+T('See Him','ఆయనను చూడండి','उन्हें देखें')+'</b><small>'+T('Screen stays on','తెర వెలుగుతూ ఉంటుంది','स्क्रीन जलती रहेगी')+'</small></span></button><button class="b" data-m76="ql">'+IG.lk+'<span><b>'+T('Eyes closed','కళ్ళు మూసుకుని','आँखें बंद')+'</b><small>'+T('Phone can be locked','ఫోన్ లాక్ చేయవచ్చు','फ़ोन लॉक हो सकता है')+'</small></span></button></div>';
  if(op){var n=$('[data-m74=qn]',op);if(n)n.remove();op.insertAdjacentHTML('beforebegin','<h3 class="hs76">'+T('Sound behind','వెనుక శబ్దం','पीछे की ध्वनि')+'</h3><div class="op so">'+sou()+'</div><h3 class="hs76">'+T('Also','ఇంకా','और')+'</h3>')}
  g.h=b.innerHTML;return g});

 /* ================= Japam ================= */
 function nm(){return K9.nama()}
 function long(){var n=nm();return plain(n.tx||n.n).length}
 W.vg76=function(){var l=st()?long():0;return l>60?[24,16]:l>16?[15,9]:[7,4]};
 var OP=0;
 Z.pg('jp',function(g){var b=el(g.h||''),j=$('.jp74',b);if(!j)return g;j.classList.add('jp76');var n=nm(),J=K9.J(),r=K9.run()[0],au=K9.au(),ps=r==='l'&&au&&au.paused,tx=n.tx||n.n,lg=long()>26,rc=(J.r||{})[n.id],gl=J.g.split(':'),t=J.md==='t';
  ['.tx73','.ln73','.tl73','.nm','.go66'].forEach(function(q){all(q,j).forEach(function(x){x.remove()})});
  var ch=function(a,i,x,c){return '<button '+a+' class="'+c+'">'+i+'<b>'+x+'</b></button>'};
  $('.md',j).insertAdjacentHTML('beforebegin','<div class="nm76"><img src="'+n.p+'" style="object-position:'+n.o+'" alt=""><button class="x'+(lg?' lg':'')+(OP?' o':'')+'" data-m76="jx"'+(lg?' aria-expanded="'+!!OP+'"':' tabindex="-1"')+'><b class="notr">'+tx.replace(/\n/g,' ')+'</b></button><button class="c" data-m69="jn">'+T('Change','మార్చండి','बदलें')+'</button></div>');
  $('.md',j).insertAdjacentHTML('afterend','<div class="op76">'+ch('data-m71="js"',IG.go,gl[0]==='m'?gl[1]+' '+T(gl[1]==='1'?'mala':'malas','మాల','माला'):gl[1]+' '+T('min','నిమి.','मिनट'),'g')+(J.md==='v'?'':ch('data-m71="tp" aria-pressed="'+!!J.dr+'"',IG.n,T('Tanpura','తంబూరా','तानपूरा')+(J.dr?' ✓':''),'t'))+ch('data-m76="jw"',IG.ey,T('With Him','ఆయనతో','उनके साथ'),'h')+ch('data-m71="js"',IG.st,T('Settings','సెట్టింగ్‌లు','सेटिंग'),'s')+'</div>');
  var ma=$('.mala',j),ex=$('.ex',j);if(lg&&J.md==='v'&&ex)ex.textContent=T('Say all of it, then stay quiet for one second','మొత్తం చెప్పి, ఒక సెకను ఆగండి','पूरा बोलें, फिर एक सेकंड रुकें');
  if(t&&ma)ma.insertAdjacentHTML('afterend','<button class="un76" data-m69="ju">'+IG.un+'<span>'+T('Undo','వెనక్కి','वापस')+'</span></button>');
  var go='';if(!t){if(r==='l'||r==='v'||r==='w')go='<div class="g2">'+(r==='l'?'<button class="go66" data-m76="pp">'+(ps?PL+' '+T('Go on','కొనసాగించు','जारी रखें'):PA+' '+T('Pause','ఆపి ఉంచు','रोकें'))+'</button>':'')+'<button class="'+(r==='l'?'mr66':'go66')+'" data-m69="js">⏹ '+T('End','ముగించు','समाप्त')+'</button></div>';
   else if(J.md==='l'&&!rc)go='<button class="go66" data-m69="jr">'+IG.mc+' '+T('Record it once in your voice','మీ గొంతులో ఒకసారి రికార్డ్','अपनी आवाज़ में एक बार रिकॉर्ड')+'</button><p class="nt76">'+T('Then the app says it, you repeat, and it counts, even with the phone locked. Until then only a soft bell plays.','తర్వాత యాప్ చెబుతుంది, మీరు తిరిగి చెప్పండి, అదే లెక్కిస్తుంది, ఫోన్ లాక్ అయినా. అప్పటివరకు మెల్లని గంట మాత్రమే వస్తుంది.','फिर ऐप बोलेगा, आप दोहराएँ, वही गिनेगा, फ़ोन लॉक हो तब भी। तब तक केवल हल्की घंटी बजेगी।')+'</p><button class="mr66" data-m69="jg">'+T('Start with the bell','గంటతో మొదలు','घंटी से शुरू')+'</button>';
   else go='<button class="go66" data-m69="jg">'+PL+' '+T('Start','మొదలు','शुरू')+'</button>'+(J.md==='l'?'<button class="lk76" data-m69="jr">'+IG.mc+' '+T('Record again','మళ్ళీ రికార్డ్','फिर रिकॉर्ड')+'</button>':'')}
  var q=$('.jq69',j);if(q&&go)q.insertAdjacentHTML('afterend','<div class="gg76">'+go+'</div>');g.h=b.innerHTML;return g});

 /* Japam with Him: the quiet view of Narayana time, each touch one name and one flower; or the app says it; or it hears you */
 var JT=0;
 function dn(){var g=K9.goal(),d=K9.J().s[tdy()]||{},c=(S.jp65||{}).d[tdy()]||0;return g.k==='m'?c>=g.n*108:(d.t||0)>=g.n*60-1}
 W.jt76=function(){if(K9.J().md==='t')tap('data-m69','jt')};
 W.je76=function(){clearInterval(JT);W.jw76=null;if(K9.run()[0])tap('data-m69','js')};
 function withHim(){var n=nm(),pic=n.id==='na'||!/^(ra|go|kr|nr|lk|ha)$/.test(n.id),L=[],i,c0=pic?['w','f','c','e','s']:[n.p],was=dn();for(i=0;i<60;i++)L.push([n.q[i%4],c0[i%c0.length]]);W.jw76=[[plain(n.n),plain(n.n),plain(n.n)],['','',''],'',L];W.q74();var x=$('#q74');if(!x)return;x.classList.add('jw76');$('.tx h2',x).textContent=plain(n.n).slice(0,40);$('.tx h2',x).insertAdjacentHTML('afterend','<div class="ct76"><b></b><small></small></div>');var h=$('.hn',x),m=K9.J().md;h.textContent=m==='t'?T('Say it, touch anywhere: one name, one flower','చెప్పి, ఎక్కడైనా తాకండి: ఒక నామం, ఒక పువ్వు','बोलें, कहीं भी छुएँ: एक नाम, एक फूल'):m==='l'?T('Listen and repeat. It counts.','విని తిరిగి చెప్పండి. అదే లెక్కిస్తుంది.','सुनें और दोहराएँ। यह गिनता है।'):T('Say it aloud. It hears and counts.','పైకి చెప్పండి. అదే విని లెక్కిస్తుంది.','ज़ोर से बोलें। यह सुनकर गिनता है।');
  if(m!=='t')tap('data-m69','jg');var f=function(){var c=(S.jp65||{}).d[tdy()]||0,b=$('.ct76 b',x);if(!b)return;b.textContent=c?(c%108||108):0;$('.ct76 small',x).textContent=' / 108'+(c>=108?' · '+W.ml74(c,K9.goal().k==='m'?K9.goal().n:Math.floor(c/108)||1).split(' · ')[0]:'');x.style.setProperty('--j',c?(c%108||108)/108:0);
   if(!was&&dn()){was=true;x.classList.add('end');$('.tx',x).insertAdjacentHTML('beforeend','<div class="en"><p class="in">'+T('Your garland of names is at His feet.','మీ నామాల మాల ఆయన పాదాల వద్ద ఉంది.','आपकी नामों की माला उनके चरणों में है।')+'</p><button class="o" data-m74="qx">🙏 '+T('Finish','ముగించు','समाप्त')+'</button></div>')}};clearInterval(JT);JT=setInterval(f,300);f()}

 /* ================= the small player: true state, push it to either side ================= */
 function cur(){var a=W.hq74(),hf=a.i>=0&&a.q[a.i];return {h:!!hf,a:hf?a.a:K9.au(),r:K9.run()[0],t:hf?plain(hf.t):plain(nm().n)}}
 W.mu76=function(){var x=$('#mb69');if(x){if(!K9.run()[0]&&W.hq74().i<0)x.remove();else W.mb76(x)}if(Q.sec()==='jp'&&view==='home'&&st()&&!$('#sh56'))render()};
 W.mb76=function(x){var c=cur(),a=c.a,ps=c.r==='v'?false:!a||a.paused,h,n=nm(),s=S.dk76||'';if(a&&!a.b76){a.b76=1;['play','pause'].forEach(function(k){a.addEventListener(k,function(){var y=$('#mb69');if(y)W.mb76(y);if(k==='pause'&&Q.sec()==='jp'&&K9.run()[0]==='l'&&!$('#sh56'))render()})});a.addEventListener('timeupdate',prog)}
  x.className='notr m76 '+s+(ps?' ps':'');h='<button class="pc" data-m76="mo" aria-label="'+T('Open the player','ప్లేయర్ తెరవండి','प्लेयर खोलें')+'"><img src="'+(c.h?'img/story/nar-s.webp':W.im74(n.p))+'" alt=""><span class="eq75"><i></i><i></i><i></i></span></button><button class="tt" data-m54="s:'+(c.h?'hf':'jp')+'"><b>'+esc(c.t).slice(0,60)+'</b><small>'+(c.r==='v'?T('Listening to you','మిమ్మల్ని వింటోంది','आपको सुन रहा है'):ps?T('Paused','ఆగి ఉంది','रुका है'):c.h?T('Playing','వస్తోంది','चल रहा है'):T('Japam','జపం','जप'))+' <em></em></small></button>'+(c.h?'<input type="range" min="0" max="1000" value="0" aria-label="'+T('Move in the sound','శబ్దంలో కదలండి','ध्वनि में आगे-पीछे')+'">':'')+(c.r==='v'?'':'<button class="pp" data-m76="pp" aria-label="'+(ps?T('Play','వినిపించు','चलाएँ'):T('Pause','ఆపి ఉంచు','रोकें'))+'">'+(ps?PL:PA)+'</button>')+'<button class="xx" data-m69="'+(c.h?'fs':'js')+'" aria-label="'+T('Stop','ఆపు','रोकें')+'">'+IG.x+'</button>';
  if(x.__h!==h){x.__h=h;x.innerHTML=h}prog();if(!x.d76){x.d76=1;drag(x)}};
 function mmss(s){s=Math.max(0,Math.floor(s||0));return Math.floor(s/60)+':'+('0'+s%60).slice(-2)}
 function prog(){var x=$('#mb69');if(!x)return;var c=cur(),a=c.a,e=$('.tt em',x),r=$('input',x);if(!e||!a)return;if(c.h){e.textContent=a.duration?'· '+mmss(a.duration-a.currentTime):'';if(r&&!r.m&&a.duration)r.value=a.currentTime/a.duration*1000}else{var n=(S.jp65||{d:{}}).d[tdy()]||0;e.textContent='· '+(n?n%108||108:0)+' / 108'}}
 function drag(x){var x0=0,y0=0,on=0,d=0;x.addEventListener('input',function(e){if(e.target.type!=='range')return;var a=cur().a;e.target.m=1;clearTimeout(x.tm);x.tm=setTimeout(function(){e.target.m=0},600);if(a&&a.duration)a.currentTime=Math.min(a.duration-1,e.target.value/1000*a.duration)});
  x.addEventListener('pointerdown',function(e){if(e.target.type==='range')return;on=1;d=0;x0=e.clientX});
  W.addEventListener('pointermove',function(e){if(!on)return;d=e.clientX-x0;if(Math.abs(d)>8)x.style.transform='translateX('+d+'px)'},{passive:true});
  var up=function(){if(!on)return;on=0;x.style.transform='';if(Math.abs(d)>70){S.dk76=d<0?'l':'r';sv();x.k76=Date.now();W.mb76(x)}else if(Math.abs(d)>8)x.k76=Date.now()};W.addEventListener('pointerup',up);W.addEventListener('pointercancel',up);
  x.addEventListener('click',function(e){if(Date.now()-(x.k76||0)<350){e.preventDefault();e.stopPropagation()}},true)}

 var ac=W.ac76;W.ac76=function(a,v,x){var b;switch(a){
  case 'qn':b=q7();b.n=v==='1'?1:v==='0'?0:v;sv();if(v==='v'&&!rec()){b.n=1;S.jp65.m='na';sv();if($('#q74'))tap('data-m74','qx');tap('data-m69','jr');H.say(T('Say “Nārāyaṇa” once, softly. It will then play in your voice.','“నారాయణ” అని ఒకసారి మెల్లగా చెప్పండి. తర్వాత మీ గొంతులో వస్తుంది.','“नारायण” एक बार धीरे बोलें। फिर आपकी आवाज़ में चलेगा।'));return 1}
   if($('#q74')){$('#q74 .so76').innerHTML=sou();$('#q74 [data-m76=qm]').setAttribute('aria-pressed',!!b.n);if(v==='v')mkV().then(function(){if($('#q74')&&W.ta76)W.ta76()});else W.ta76()}else{if(v==='v')mkV();R()}return 1;
  case 'qm':b=$('#q74 .so76');b.hidden=!b.hidden;return 1;
  case 'ql':(q7().n==='v'?mkV():Promise.resolve()).then(lock);return 1;
  case 'jw':withHim();return 1;case 'jx':if(long()>26){OP=OP?0:1;R()}return 1;
  case 'mo':if(S.dk76){S.dk76='';sv();b=$('#mb69');if(b)W.mb76(b)}else H.sec(cur().h?'hf':'jp');return 1;
  case 'pp':b=cur();if(b.a){if(b.a.paused){var p=b.a.play();if(p&&p.catch)p.catch(function(){})}else b.a.pause();setTimeout(W.mu76,60)}return 1}return ac?ac(a,v,x):0};
})();
