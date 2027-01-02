/* b694: the first screen. New people only (no setup, no verses learned): one question, one touch, and the matching page that the app already has opens.
   S.fq94 = read | learn | daily | child | look. S.lt94 = days a lotus was offered on the child's Home, S.ld94 = today's story heard. S.tr94 = what to put back after a trial (Find > First screen). */
(function(){
 var W=window,H=W.x56,Z=W.x67,K9=W.b669,A8=W.act86,D=document;if(!H||!Z||!K9||!A8)return;var T=t34,st=Z.st,$=function(q,o){return (o||D).querySelector(q)},LG='';
 var DO=[['read','img/home/nar-deep-wheel.webp',function(){return [T('Chant or listen','పఠించడం, వినడం','पाठ करना या सुनना'),T('I know it, or I follow the words','నాకు వచ్చు, లేదా చూసి చదువుతాను','मुझे आता है, या देखकर पढ़ूँगा')]}],
  ['learn','img/home/b-sw.webp',function(){return [T('Learn','నేర్చుకోవడం','सीखना'),T('One verse a day, with the guide','గైడ్‌తో, రోజుకు ఒక శ్లోకం','गाइड के साथ, रोज़ एक श्लोक')]}],
  ['daily','img/hc/c27.webp',function(){return [T('My daily sadhana','నా నిత్య సాధన','मेरी नित्य साधना'),T('Japam, stotras, all in one place','జపం, స్తోత్రాలు, అన్నీ ఒకే చోట','जप, स्तोत्र, सब एक जगह')]}],
  ['child','img/story/dhruva-s.jpg',function(){return [T('For my child','నా బిడ్డ కోసం','मेरे बच्चे के लिए'),T('A story, then one verse a day','ఒక కథ, తర్వాత రోజుకు ఒక శ్లోకం','एक कथा, फिर रोज़ एक श्लोक')]}]];
 var KS=[['dhruva','Dhruva, who sat and called Him','ఆయనను పిలిచిన ధ్రువుడు','ध्रुव, जिसने उन्हें पुकारा'],['damodara','Dāmodara, tied with a rope','తాడుతో కట్టబడిన దామోదరుడు','रस्सी से बँधे दामोदर'],['gajendra','Gajendra, who called for help','సాయం కోసం పిలిచిన గజేంద్రుడు','गजेंद्र, जिसने मदद के लिए पुकारा'],['govardhana','Kṛṣṇa lifts the hill','కొండను ఎత్తిన కృష్ణుడు','कृष्ण ने पर्वत उठाया'],['narasimha','Prahlāda and Narasimha','ప్రహ్లాదుడు, నరసింహుడు','प्रह्लाद और नरसिंह'],['shabari','Śabarī and her berries','శబరి, ఆమె పండ్లు','शबरी और उसके बेर'],['vamana','Vāmana, the small boy','చిన్న బాలుడు వామనుడు','छोटे बालक वामन'],['sudama','Sudāma’s handful of rice','సుదాముని గుప్పెడు అటుకులు','सुदामा के मुट्ठी भर चावल'],['varaha','Varāha lifts the Earth','భూమిని ఎత్తిన వరాహుడు','वराह ने पृथ्वी उठाई'],['govinda','Why He is called Govinda','గోవిందుడు అనే పేరు ఎందుకు','उन्हें गोविंद क्यों कहते हैं']];
 function isNew(){return !S.setupDone&&!S.fq94&&!(S.learned||[]).length&&!(S.days||[]).length&&!OWN}
 function shut(){var o=$('#f94');if(o)o.remove();D.documentElement.classList.remove('f94on')}
 function show(){var o=$('#f94');if(!o){o=D.createElement('div');o.id='f94';o.className='notr';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');D.body.appendChild(o);D.documentElement.classList.add('f94on')}
  var l=S.lang||'en';o.setAttribute('aria-label',T('What brings you here?','మీరు దేని కోసం వచ్చారు?','आप किसलिए आए हैं?'));
  o.innerHTML='<div class="in"><div class="lg" role="group" aria-label="Language">'+[['en','English'],['te','తెలుగు'],['hi','हिन्दी']].map(function(x){return '<button data-m86="fl:'+x[0]+'" aria-pressed="'+(l===x[0])+'">'+x[1]+'</button>'}).join('')+(LG==='try'||S.fq94?'<button class="x" data-m86="f9:x" aria-label="'+T('Close','మూసివేయి','बंद करें')+'">✕</button>':'')+'</div><img class="him" src="img/home/nar-deep-wheel.webp" alt="Śrī Nārāyaṇa"><h1>'+T('What brings you here?','మీరు దేని కోసం వచ్చారు?','आप किसलिए आए हैं?')+'</h1><p>'+T('Touch one. Everything else stays open to you.','ఒకటి తాకండి. మిగతావన్నీ కూడా మీకు తెరిచే ఉంటాయి.','एक छुएँ। बाकी सब भी आपके लिए खुला है।')+'</p>'+DO.map(function(x){var t=x[2]();return '<button class="o" data-m86="f9:'+x[0]+'"><img src="'+x[1]+'" alt=""><span><b>'+t[0]+'</b><small>'+t[1]+'</small></span><em>›</em></button>'}).join('')+'<button class="lk" data-m86="f9:look">'+T('Just look around','ఊరికే చూస్తాను','बस देखना है')+' ›</button></div>'}
 A8.fl=function(v){S.lang=v;if(!LG&&!S.fq94)S.main=v==='te'?'te':v==='hi'?'sa':'en';sv();if(LG==='try'||S.fq94)render();show();return false};
 function cp(x){return x==null?x:JSON.parse(JSON.stringify(x))}
 function plan(k,first){var p=K9.sp(),on={read:['v'],learn:['l'],daily:['j','v','l','q'],child:['l']}[k]||['l'],a=p.it||(p.it={});p.pl=p.pl||'c';
  ['l','v','c','j','s','q'].forEach(function(z){if(on.indexOf(z)>=0)a[z]=Object.assign({w:'m'},a[z],{on:1});else if(first)a[z]={on:0,w:K9.DF[z]?K9.DF[z][1]:'m'}});
  if(first){if(k==='daily')p.or=['j','v','q','l'];S.hl86=k==='read'?{x:[{k:'f',n:1}]}:k==='daily'?{x:[{k:'j',n:1},{k:'f',n:1},{k:'v',n:1}]}:{}}}
 function home(){if(W.x54&&W.x54.sec&&W.x54.sec())H.sec('');try{u76.tap('data-act','ht:today')}catch(e){}HT='today';render(1);scrollTo(0,0)}
 A8.f9=function(k){
  if(k==='x'){LG='';shut();return false}
  if(k==='try'){H.shut();LG='try';show();return false}
  if(k==='again'){H.shut();LG='';show();return false}
  if(k==='back'){var b=S.tr94;S.tr94=null;if(b){S.dm67=b.dm;S.fq94=b.fq;S.gl71=b.gl;S.np70=b.np;S.hl86=b.hl;S.sy90=b.sy;S.lt94=b.lt;S.ld94=b.ld}if(!S.tr94)delete S.tr94;sv();home();H.say(T('Back to your own Home','మీ హోమ్‌కు తిరిగి వచ్చారు','अपने होम पर वापस'));return false}
  var first=!S.fq94;
  if(LG==='try'){if(!S.tr94)S.tr94={dm:S.dm67||'',fq:S.fq94,gl:S.gl71,np:cp(S.np70),hl:cp(S.hl86),sy:cp(S.sy90),lt:cp(S.lt94),ld:cp(S.ld94)};S.dm67='n';S.np70={it:{},own:[],tm:['06:00','19:00']};S.sy90=null;S.lt94=[];S.ld94=null;first=true}
  LG='';S.fq94=k;S.gl71='l';if(!S.setupDone){S.uiSet=1;S.setupDone=true;S.rdSeen=1;if(S.po67==null)S.po67=0;S.lang=S.lang||'en';if(!S.main||S.main==='sa'&&S.lang!=='hi')S.main=S.lang==='te'?'te':S.lang==='hi'?'sa':'en'}
  if(!st()){S.nh36='d30';S.hs65=S.lp67||'1';S.lay67='t'}
  plan(k,first);sv();shut();home();
  u76.tap('data-m67',k==='look'?'tb:to':'tb:me');scrollTo(0,0);
  if(k==='read'){H.sk('vsn');H.sec('ch');scrollTo(0,0)}
  return false};
 function lot(){return S.lt94||(S.lt94=[])}
 function ld(){var a=S.ld94;return a&&a.d===tdy()?a:{d:tdy()}}
 A8.ks=function(v){if(v==='s'){var a=ld();a.s=1;S.ld94=a;sv();return}var L=lot();if(L.indexOf(tdy())<0){L.push(tdy());sv();render();var o=D.createElement('img');o.className='fly94';o.src='art/sty/sym/lot.webp';o.alt='';D.body.appendChild(o);setTimeout(function(){o.remove()},2300)}H.say(T('Your lotus is at His feet. Come again tomorrow.','మీ తామర ఆయన పాదాల వద్ద ఉంది. రేపు మళ్ళీ రండి.','आपका कमल उनके चरणों में है। कल फिर आइए।'));return false};
 function row(n,done,t,s,a){return '<button '+a+' class="'+(done?'d':'')+'"><i>'+(done?'✓':n)+'</i><span><b>'+t+'</b><small>'+s+'</small></span><u>›</u></button>'}
 function child(){var L=lot(),off=L.indexOf(tdy())>=0,x=KS[(L.length-(off?1:0))%KS.length],it=K9.items().filter(function(y){return y.id==='l'})[0],dn=it&&K9.dn(it,K9.two()?K9.slot():''),a=ld();
  return '<section class="c94"><img src="img/story/'+x[0]+'.jpg" alt=""><h3>'+T(x[1],x[2],x[3])+'</h3>'
   +row(1,a.s,T('Hear the story','కథ వినండి','कथा सुनो'),T('with pictures, 2 minutes','చిత్రాలతో, 2 నిమిషాలు','चित्रों के साथ, 2 मिनट'),'data-act="stopen" data-v="'+x[0]+'" data-ks94="1"')
   +row(2,dn,T('Say today’s verse','ఈరోజు శ్లోకం చెప్పు','आज का श्लोक बोलो'),T('with the guide, line by line','గైడ్‌తో, వరుస వరుసగా','गाइड के साथ, एक-एक पंक्ति'),'data-act="start"')
   +row(3,off,T('Offer a lotus','ఒక తామర సమర్పించు','एक कमल चढ़ाओ'),L.length?T(L.length+(L.length>1?' lotuses':' lotus')+' so far','ఇప్పటి వరకు '+L.length,'अब तक '+L.length):T('done for today','ఈరోజుకు పూర్తి','आज का पूरा'),'data-m86="ks:l"')+'</section>'}
 function chant(){return '<section class="r94"><img src="img/home/nar-deep-wheel.webp" alt=""><div><h3>'+T('Vishnu Sahasranamam','విష్ణు సహస్రనామం','विष्णु सहस्रनाम')+'</h3><button class="go66" data-m66="play:vsn">▶ '+T('Chant along','కలిసి పఠించండి','साथ में पाठ करें')+'</button><button class="lk66" data-m86="rc:">'+T('Read by myself, other stotras','నేనే చదువుతాను, ఇతర స్తోత్రాలు','स्वयं पढ़ूँ, अन्य स्तोत्र')+' ›</button></div></section>'}
 A8.rc=function(){H.sec('ch');scrollTo(0,0);return false};
 function also(){var A=[['img/story/dhyanam-s.jpg',T('Nārāyaṇa time','నారాయణ సమయం','नारायण समय'),'data-m73="qg"'],['img/home/nar-deep-wheel.webp',T('Chant','పఠనం','पाठ'),'data-m86="rc:"','read'],['img/home/b-sw.webp',T('Learn','నేర్చుకో','सीखें'),'data-act="start"','learn'],['art/sty/sym/gra.webp',T('All stotras','అన్ని స్తోత్రాలు','सभी स्तोत्र'),'data-m54="s:st"']];
  return '<section class="a94"><h4>'+T('Also here for you','ఇవి కూడా మీ కోసం','ये भी आपके लिए')+'</h4><div>'+A.filter(function(x){return x[3]!==S.fq94}).map(function(x){return '<button '+x[2]+'><img src="'+x[0]+'" alt="">'+x[1]+'</button>'}).join('')+'</div><button class="lk66" data-m86="f9:again">'+T('Change what opens first','మొదట ఏది తెరవాలో మార్చు','पहले क्या खुले, बदलें')+' ›</button></section>'}
 var s0=W.sa69;W.sa69=function(h){var o=s0(h),k=S.fq94;if(!k||!st())return o;var t=S.tr94?'<button class="tr94" data-m86="f9:back">👤 '+T('You are trying it as a new person','కొత్తవారిలా చూస్తున్నారు','आप नए व्यक्ति की तरह देख रहे हैं')+' · <b>'+T('Back to mine','నా హోమ్‌కు','मेरे होम पर')+'</b></button>':'';return t+(k==='child'?child():(k==='read'?chant():'')+o)+also()};
 D.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-ks94]');if(b)A8.ks('s')},true);
 function go(){if(isNew()){if(!$('#f94'))show()}else if($('#f94')&&LG!=='try'&&!S.fq94)shut()}
 try{if(/[?&]first\b/.test(location.search)&&!isNew()){LG='try';setTimeout(show,600)}}catch(e){}
 W.f94={show:show,isNew:isNew};go();setTimeout(go,300);setTimeout(go,1200);
 function again(){if(S.fq94&&st()&&view==='home'&&!$('.a94')&&$('.ms69,.g89'))render()}
 try{again()}catch(e){}setTimeout(again,400);
})();
