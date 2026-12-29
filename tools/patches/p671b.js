 /* ================= Japam: the name, the way, the mala. Settings one tap away, tanpura in every way ================= */
 function J(){return S.jm69||{}}
 var TB=null,TG=null,TS=null,TC=null;
 function tpOn(){var j=J();if(!j.dr||j.md==='l'||!st()||TS)return;var C=W.AudioContext||W.webkitAudioContext;if(!C)return;TC=TC||new C();if(TC.state==='suspended')TC.resume();TS=1;(TB?Promise.resolve(TB):fetch('audio/bell/tanpura.m4a').then(function(r){return r.arrayBuffer()}).then(function(a){return new Promise(function(o,n){TC.decodeAudioData(a,o,n)})})).then(function(b){TB=b;if(TS!==1)return;TG=TC.createGain();TG.gain.value=.0001;TG.gain.linearRampToValueAtTime(vol(),TC.currentTime+2.5);TS=TC.createBufferSource();TS.buffer=b;TS.loop=true;TS.loopStart=1;TS.loopEnd=17;TS.connect(TG);TG.connect(TC.destination);TS.start(0,1)}).catch(function(){TS=null})}
 function vol(){return J().dr===2?.42:.2}
 function tpOff(){if(TS&&TS!==1){try{var s=TS,g=TG;g.gain.cancelScheduledValues(TC.currentTime);g.gain.setValueAtTime(g.gain.value,TC.currentTime);g.gain.linearRampToValueAtTime(.0001,TC.currentTime+.8);setTimeout(function(){try{s.stop()}catch(e){}},900)}catch(e){}}TS=null}
 W.tp71=function(){return !!TS};
 function tpChk(){if(TS&&(Q.sec()!=='jp'&&!$('#dj69')||view!=='home'||J().md!=='t'||!J().dr))tpOff()}
 D.addEventListener('visibilitychange',function(){if(D.hidden)tpOff()});
 var JS71='';
 pg('jp',function(g){var h=g.h||'',a=h.indexOf('<details class="fd68 js69"'),z=h.indexOf('</details>',a);if(a<0)return g;JS71=h.slice(h.indexOf('<div>',a)+5,z-6);h=h.slice(0,a)+h.slice(z+10);var j=J(),gl=j.g.split(':'),n=+gl[1];
  JS71=JS71.replace(/<div class="rw68[^"]*"><span>[^<]*<\/span><div class="sg68[^"]*"><button data-m69="ja:[\s\S]*?<\/div><\/div>/,'');
  var ch='<div class="jc71"><button data-m71="js">🎯 '+(gl[0]==='m'?T(n+(n>1?' malas':' mala'),n+' మాల'+(n>1?'లు':''),n+' माला'):T(n+' min',n+' నిమి.',n+' मिनट'))+'</button><button data-m71="tp" aria-pressed="'+!!j.dr+'">🎵 '+T('Tanpura','తంబూరా','तानपूरा')+': '+[T('off','ఆఫ్','बंद'),T('light','మెల్లగా','हल्का'),T('more','ఇంకొంచెం','थोड़ा तेज़')][j.dr||0]+'</button><button data-m71="js">⚙ '+T('Settings','సెట్టింగ్‌లు','सेटिंग')+'</button><button class="q" data-m67="how:jp" aria-label="'+T('How to do japam','జపం ఎలా చేయాలి','जप कैसे करें')+'">?</button></div>';
  g.h=h.replace('<button class="mala"',ch+'<button class="mala"');return g});
 function jsS(){var y=($('#sh56 .p')||{}).scrollTop||0;PG.jp();H.sheet('<div class="b js71"><h2>⚙ '+T('Japam settings','జపం సెట్టింగ్‌లు','जप सेटिंग')+'</h2>'+rw(T('Soft tanpura behind','వెనుక మెల్లని తంబూరా','पीछे हल्का तानपूरा'),sg('td',[[0,T('Off','ఆఫ్','बंद')],[1,T('Light','మెల్లగా','हल्का')],[2,T('A little more','ఇంకొంచెం','थोड़ा तेज़')]],J().dr||0))+JS71+'<button class="go66" data-m56="x">'+T('Done','సరే','हो गया')+'</button></div>');$('#sh56 .p').scrollTop=y}
 function setDr(v){S.jm69.dr=v;sv();tpOff();if(v&&J().md==='t')setTimeout(tpOn,60);if(v&&J().md==='v')H.say(T('While it hears you the tanpura stays silent, so that the count is right.','వింటున్నప్పుడు లెక్క సరిగా ఉండటానికి తంబూరా ఆగుతుంది.','सुनते समय तानपूरा चुप रहता है, ताकि गिनती सही रहे।'))}

 /* ================= hands-free: own audio, the words, "check later" ================= */
 var XB=null;function xdb(id){return new Promise(function(ok){var go=function(){try{var r=XB.transaction('f').objectStore('f').get(id);r.onsuccess=function(){ok(r.result)};r.onerror=function(){ok(null)}}catch(e){ok(null)}};if(XB)return go();var q=indexedDB.open('sg_u67',1);q.onupgradeneeded=function(){q.result.createObjectStore('f',{keyPath:'id'})};q.onsuccess=function(){XB=q.result;go()};q.onerror=function(){ok(null)}})}
 function au(){return (S.sh67||[]).filter(function(x){return x.k==='au'})}
 W.hx71=function(L){if(!st())return;au().forEach(function(x){L.push(['x_'+x.id,'flu',esc(x.n),T('My audio','నా ఆడియో','मेरा ऑडियो')])})};
 W.hm71=function(k){var x=au().filter(function(z){return 'x_'+z.id===k})[0];return x?+x.m||5:0};
 W.hn71=function(a){return au().some(function(x){return a['x_'+x.id]})};
 W.hq71=function(a){return Promise.all(au().filter(function(x){return a['x_'+x.id]}).map(function(x){return x.f?xdb(x.id).then(function(r){return r&&r.b?{k:'x',t:esc(x.n),u:URL.createObjectURL(r.b)}:null}):{k:'x',t:esc(x.n),u:x.u}})).then(function(A){return A.filter(Boolean)})};
 function vn(q){var m=/audio\/v(\d+)\.m4a/.exec(q&&q.u||'');return m?+m[1]:0}
 var CUR=null;W.np71=function(q){CUR=q;var n=vn(q);return (n?'<button class="w" data-m71="wd:'+n+'">📜 '+T('See the words','పదాలు చూడండి','शब्द देखें')+'</button>':'')+'<button class="w" data-m71="ck">🔖 '+T('Check later','తర్వాత చూస్తా','बाद में देखूँगा')+'</button>'};
 function wdS(n){var v=V[vIdx(+n)],m=M[n]||{},te=S.main==='te',L=v[S.main]||v.sa;H.sheet('<div class="b vs68 wd71"><h2>'+T('Verse ','శ్లోకం ','श्लोक ')+n+'</h2><p class="tx '+(te?'te':S.main==='en'?'':'sa')+'">'+L.slice(0,2).map(esc).join('<br>')+'</p><p class="pr">'+(S.lang==='en'?v.pr.slice(0,2).map(esc).join('<br>'):'')+'</p><p class="mn">🪷 '+esc((m.v||[])[li()]||(m.v||[])[0]||'')+'</p><small>'+T('The sound goes on while you look.','మీరు చూస్తున్నా శబ్దం కొనసాగుతుంది.','देखते समय ध्वनि चलती रहेगी।')+'</small></div>')}
 pg('hf',function(g){var A=S.ck71||[];
  g.h=(g.h||'').replace('<section class="gp68 o"><div>','<button class="ab67 ha71" data-m67="addS">'+Z.IC.plus+'<span><b>'+T('Add my own audio','నా ఆడియో చేర్చండి','अपना ऑडियो जोड़ें')+'</b><small>'+T('A file from the phone, or a link to an audio file','ఫోన్‌లోని ఫైల్, లేదా ఆడియో ఫైల్ లింక్','फ़ोन की फ़ाइल, या ऑडियो फ़ाइल का लिंक')+'</small></span></button><p class="nt71">'+T('YouTube stops when the phone is locked. Its videos stay in My shelf, to watch with the screen on.','ఫోన్ లాక్ చేస్తే యూట్యూబ్ ఆగిపోతుంది. ఆ వీడియోలు “నా అర”లో ఉంటాయి, తెర తెరిచి చూడండి.','फ़ोन लॉक होते ही यूट्यूब रुक जाता है। वे वीडियो “मेरी शेल्फ़” में रहते हैं, स्क्रीन खोलकर देखें।')+'</p><section class="gp68 o"><div>')
   +(A.length?H.h3(T('To check','చూడాల్సినవి','देखने हैं'))+'<div class="ck71">'+A.map(function(x,i){return '<div><button '+(x.n?'data-act="mvopen" data-v="'+x.n+'"':'data-m54="s:sf"')+'><b>'+x.t+'</b><small>'+dt(x.d)+'</small></button><button class="x" data-m71="cx:'+i+'" aria-label="'+T('Done','అయింది','हो गया')+'">✓</button></div>'}).join('')+'</div>':'');return g});

 /* ================= meanings: tap a name, swipe to the next verse ================= */
 W.nm71=function(w,i){return '<div class="nm71"><div>'+w.map(function(q,j){return '<button data-m56="mi:'+(j-i)+'" aria-pressed="'+(i===j)+'">'+esc(S.lang==='te'?toTe(q[0]):S.lang==='en'&&S.main==='en'?q[1]||q[0]:q[0])+'</button>'}).join('')+'</div><p>'+esc(w[i][2+li()]||w[i][2])+'</p></div>'};
 var SX=0,SY0=0;D.addEventListener('touchstart',function(e){var t=e.target.closest&&e.target.closest('#mc56 .p');SX=t?e.touches[0].clientX:0;SY0=t?e.touches[0].clientY:0},{passive:true});
 D.addEventListener('touchend',function(e){if(!SX)return;var x=e.changedTouches[0].clientX-SX,y=e.changedTouches[0].clientY-SY0;SX=0;if(Math.abs(x)<60||Math.abs(y)>50)return;var b=$('#mc56 [data-m56="mn:'+(x<0?1:-1)+'"]');if(b&&!b.disabled)b.click()},{passive:true});

 /* ================= Dharma Sandehalu: five short lines after the answer ================= */
 var DP=null;fetch('content/deep.json').then(function(r){return r.json()}).then(function(j){DP=j.d;if(st()&&Q.sec()==='ds')render()}).catch(function(){});
 W.dp71=function(k){var d=st()&&DP&&DP[k];if(!d)return '';return '<ul class="dp71">'+[['m','🪔',T('Why it matters','ఎందుకు ముఖ్యం','क्यों ज़रूरी है')],['n','🔬',T('What science knows','విజ్ఞానం ఏం చెప్తుంది','विज्ञान क्या जानता है')],['x','🌿',T('If we do not','చేయకపోతే','न करें तो')],['d','✋',T('Today I can','ఈరోజు నేను','आज मैं')],['p','🌸',T('Be proud','గర్వించండి','गर्व करें')]].map(function(x){return '<li class="'+x[0]+'"><i>'+x[1]+'</i><span><b>'+x[2]+'</b>'+esc(L3(d[x[0]]))+'</span></li>'}).join('')+'</ul>'};

 /* ================= stories: three of our acharyas, and one question after each story ================= */
 var KJ=null;fetch('content/kids.json').then(function(r){return r.json()}).then(function(j){KJ=j;Object.keys(j.s).forEach(function(k){if(!STO[k])STO[k]=j.s[k]});if(st()&&/^ka$/.test(Q.sec()))render()}).catch(function(){});
 pg('ka',function(g){if(!KJ)return g;var z=S.qz71||{},A=Object.keys(KJ.s).map(function(k){var s=KJ.s[k];return ['data-act="stopen" data-v="'+k+'"',s.img,'50% 30%',esc(L3([s.t.en,s.t.te,s.t.hi])),T('Our acharyas','మన ఆచార్యులు','हमारे आचार्य')]});g.L=g.L.slice(0,3).concat(A,g.L.slice(3)).map(function(x){var m=/stopen" data-v="(\w+)"/.exec(x[0]);if(m&&z[m[1]]){x=x.slice();x[4]=(x[4]?x[4]+' · ':'')+'🌸'}return x});return g});
 var QP={};
 function story(){var s=st()&&KJ&&$('#app .stc'),o=$('#qz71');if(!s||typeof STV==='undefined'||!KJ.q[STV]){if(o)o.remove();return}var k=STV,x=KJ.s[k];if(x&&!$('#app .stpic')){var p=D.createElement('div');p.className='stpic'+(/sym\//.test(x.img)?' sy':'');p.innerHTML='<img src="'+x.img+'" alt="">';s.parentNode.insertBefore(p,s)}
  var q=KJ.q[k],r=k.length%3,A=[0,1,2].map(function(i){return (i+r)%3}),a=QP[k],h='<small>'+T('One question','ఒక ప్రశ్న','एक प्रश्न')+'</small><h3>'+esc(L3(q[0]))+'</h3>'+A.map(function(i){return '<button data-m71="qz:'+i+'" class="'+(a===undefined?'':i===0?'y':i===a?'n':'')+'"'+(a===undefined?'':' disabled')+'>'+esc(L3(q[1][i]))+'</button>'}).join('')+(a===undefined?'':'<p class="r">'+(a===0?'🌸 '+T('Yes! Well done.','అవును! బాగా చెప్పారు.','हाँ! बहुत अच्छे।'):'🙏 '+T('Good try. The green one is right.','మంచి ప్రయత్నం. ఆకుపచ్చది సరైనది.','अच्छी कोशिश। हरा वाला सही है।'))+'</p>');
  if(!o||!o.isConnected){o=D.createElement('section');o.id='qz71';o.className='gq67 notr';s.parentNode.insertBefore(o,s.nextSibling)}if(o.__h!==h){o.innerHTML=h;o.__h=h}}

 /* ================= reminders: say what the two times are; one, two, or my own ================= */
 var PO=0;if(typeof pshCard==='function'){var pc=pshCard;pshCard=function(){var h=pc.apply(this,arguments);if(!st())return h;var a=h.indexOf('<button class="psh-r"'),z=h.indexOf('<div class="psh-b">');if(a<0||z<0)return h;var p=pshP(),m=pre(p),i=h.indexOf('<div class="psh-tm">');
   var top='<div class="ps71"><b>'+T('How many a day?','రోజుకు ఎన్ని?','दिन में कितने?')+'</b>'+sg('ps',[[1,T('One','ఒకటి','एक')],[2,T('Two','రెండు','दो')],[0,T('My own','నా ఎంపిక','अपनी पसंद')]],PO?0:m)+'<p>🌅 <b>'+T('Morning','ఉదయం','सुबह')+'</b> '+T('today’s practice','నేటి సాధన','आज की साधना')+(PO||m!==1?'<br>🌙 <b>'+T('Evening','సాయంత్రం','शाम')+'</b> '+T('only if you have not practised yet','ఇంకా సాధన చేయకపోతేనే','केवल यदि अभी साधना न की हो'):'')+'</p></div>';
   if(!PO&&m===1)top=top.replace('class="ps71"','class="ps71 one"');h=h.slice(0,i)+top+h.slice(i,a)+(PO||m===0?h.slice(a,z):'<p class="nt67">'+T('Satsang days are reminded separately, only when there is one.','సత్సంగం ఉన్నప్పుడు మాత్రమే దానికి వేరుగా గుర్తు చేస్తాం.','सत्संग की याद अलग से, केवल जब हो।')+'</p>')+h.slice(z);return h.replace('Practice reminder',T('Morning','ఉదయం','सुबह')).replace('Evening reminder',T('Evening','సాయంత్రం','शाम'))}}
 function pre(p){if(p.day===0||p.rev===0||p.sat===0||p.tdn===1||p.sw!==0)return 0;return p.stk===0?1:2}
 function setPre(v){var p=pshP();PO=v?0:1;if(v){p.day=p.rev=p.sat=1;p.sw=0;p.tdn=0;p.stk=v===2?1:0;p.fes=v===2?1:0}sv();render();try{pshSync(1)}catch(e){}}

 var CO=0;W.rf71=function(b){if(!st())return b;return '<section class="gp68 fo71'+(CO?' o':'')+'"><button class="gh" data-m71="co" aria-expanded="'+!!CO+'">'+s6('dip')+'<b>'+T('Or use my phone’s calendar','లేదా నా ఫోన్ క్యాలెండర్ వాడండి','या फ़ोन का कैलेंडर')+'</b><u>⌄</u></button>'+(CO?'<div><p class="nt67">'+T('Choose one way only, or you will be reminded twice.','ఒక్క పద్ధతి మాత్రమే ఎంచుకోండి, లేకుంటే రెండుసార్లు గుర్తు చేస్తుంది.','एक ही तरीका चुनें, नहीं तो दो बार याद आएगा।')+'</p>'+b+'</div>':'')+'</section>'};

 /* ---- after each drawing ---- */
 function late(){var s=st(),de=D.documentElement;if(s&&de.dataset.lkk!=='s')de.dataset.lkk='s';greetD();story();him();setTimeout(him,140);tpChk()}
 var rn=render;render=function(){var r=rn.apply(this,arguments);try{late()}catch(e){console.log('b671',e)}return r};

 /* ================= taps ================= */
 W.addEventListener('click',function(e){var t=e.target;if(!t.closest)return;
  if(st()){if(t.closest('#sh56 .js71 [data-m69]'))setTimeout(jsS,0);
   if(t.closest('[data-m69="jt"]'))tpOn();if(t.closest('[data-m69^="jd:"]'))setTimeout(tpChk,0);
   if(t.closest('#b20tp .t20-x')&&W.x62.on()){var k0=W.x62.cur();beat();setTimeout(function(){if($('#b20tp')||$('#dc62')||!W.x62.on())return;W.x62.off();TK='';render();if(k0)askS(k0,1)},250)}}
  var x=t.closest('[data-m71]');if(!x)return;e.preventDefault();e.stopPropagation();var a=x.getAttribute('data-m71').split(':'),v=a[1]===undefined?'':a[1],b;
  switch(a[0]){
   case 'yes':H.shut();W.x62.next();render();break;case 'later':H.shut();R();break;case 'cnt':done71();sv();W.x62.cardX();W.x62.rdr();H.sec('');break;
   case 'tk':tkS();break;case 'ti':var it=K9.view69(a[2]||'').filter(function(z){return z.id===v})[0],on=((S.sd69||{})[tdy()]||{})[v]||{},sl=a[2]||K9.slot();if(!it)break;if(on[sl])tick(v,sl,1);else if(!K9.dn(it,a[2]||''))tick(v,sl);else{H.say(T('Done in the app today','ఈరోజు యాప్‌లో పూర్తయింది','आज ऐप में पूरा हुआ'));break}b=$('#sh56 .p').scrollTop;R();tkS();$('#sh56 .p').scrollTop=b;break;
   case 'gl':S.gl71='l';if(v==='c'){b=K9.sp();b.pl='c';b.it=b.it||{};['l','v','c','j'].forEach(function(k){b.it[k]={on:k==='c'?1:0,w:K9.DF[k][1]}});sv();H.sk('vsn');H.sec('ch')}else R();break;
   case 'jr':H.sheet('<div class="b"><h2>'+T('Where this can take me','ఇది నన్ను ఎక్కడికి తీసుకెళ్తుంది','यह मुझे कहाँ ले जाएगा')+'</h2>'+steps()+'</div>');break;
   case 'iv':b=S.iv71||(S.iv71={x:{}});b.x[v]=1;b.d=tdy();sv();if(a[2]){H.sec(v==='c'?'ds':'sa');if(v==='c')H.say(T('Write to Swamy’s team below.','కింద స్వామి బృందానికి రాయండి.','नीचे स्वामी जी की टीम को लिखें।'));if(v==='t')setTimeout(function(){var q=$('[data-m68="sv:t"]');if(q)q.click()},80)}else R();break;
   case 'tr':setTr(v);R();break;case 'hm':S.hm71=+v;R();break;case 'sty':setSty(v);break;
   case 'js':jsS();break;case 'tp':setDr(((J().dr||0)+1)%3);R();break;case 'td':setDr(+v);R();jsS();break;
   case 'wd':wdS(v);break;case 'ck':if(!CUR)break;b=S.ck71||(S.ck71=[]);b.unshift({n:vn(CUR),t:CUR.t.split(' · ')[0],d:tdy()});S.ck71=b.filter(function(z,i){return b.findIndex(function(y){return y.t===z.t})===i}).slice(0,30);R();H.say('🔖 '+T('Kept. It is below, under To check.','ఉంచాము. కింద “చూడాల్సినవి”లో ఉంది.','रख लिया। नीचे “देखने हैं” में है।'));break;case 'cx':S.ck71.splice(+v,1);R();break;
   case 'qz':QP[STV]=+v;if(+v===0){(S.qz71||(S.qz71={}))[STV]=1;sv()}story();break;case 'ps':setPre(+v);break;case 'co':CO=CO?0:1;R();break}},true);
 function tick(id,sl,off){var a=S.sd69||(S.sd69={}),d=a[tdy()]||(a[tdy()]={}),x=d[id]||(d[id]={});if(off)delete x[sl];else x[sl]=1;sv()}

 c=W.c71=D.createElement('style');c.id='b671css';c.textContent=__CSS__;D.head.appendChild(c);
 W.b671={left:left,askS:askS,days:days,steps:steps,him:him};
 try{render(1)}catch(e){console.log('b671',e)}
})();
