(function(){
 var W=window,H=W.x56,Y=W.x51,Q=W.x54,Z=W.x67,K9=W.b669,D=document,h7=W.h674;if(!W.b676)return;var T=t34,st=Z.st,s6=Z.s6,esc=Y.esc,L3=Z.L3,$=h7.$,all=h7.all,el=h7.el,R=h7.R,plain=W.u76.plain;

 /* ================= which time now: ✓ for each one finished, the number for the one now ================= */
 var CK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg>';
 var bn=W.bn71;W.bn71=function(ph,tg,pz,tot,i,w){var r=bn.apply(this,arguments);if(!r||tg||pz||RP.togin||tot<2||tot>5)return r;var s=String(r[1]).replace(/<b class="g3-n">[\s\S]*?<\/b> ?/,'').replace(/<span class="dt73">[\s\S]*?<\/span>/,'').trim(),d='',j;for(j=1;j<=tot;j++)d+='<i class="'+(j<i?'d':j===i?'n':'')+'">'+(j<i?CK:j)+'</i>';
  return [r[0],'<span class="dt77" role="img" aria-label="'+T('Time '+i+' of '+tot,tot+' లో '+i+'వ సారి',tot+' में से '+i+' बार')+'">'+d+'</span>'+(s?' <span class="wt77">'+s+'</span>':'')]};

 /* ================= My verses: only the verses around today; the rest on a tap ================= */
 var pr=W.pr68;W.pr68=function(){var o=pr.apply(this,arguments);if(!st())return o;var b=el(o),m=$('.mp68',b);if(!m)return o;var G=$('.gd',m),A=all('button',G),h=$('h3',m),n=S.learned.length,t=V.length;
  all('.gd button,.pt68 .w button',b).forEach(function(z){if(z.textContent.trim().length>4)z.classList.add('wd77')});
  h.insertAdjacentHTML('afterend','<i class="br77"><i style="width:'+Math.round(n/t*100)+'%"></i></i>');
  if(A.length>14){var op=!!S.mv77;if(!op){var c=A.findIndex(function(z){return z.classList.contains('x')});if(c<0)c=A.findIndex(function(z){return z.classList.contains('d')});if(c<0)c=0;var a=Math.max(0,Math.min(A.length-12,Math.floor(c/6)*6-(c>=6?6:0))),w=0;A.forEach(function(z,i){if(i<a||i>=a+12-w)z.remove();else if(z.classList.contains('wd77'))w++});['.pg','.lg','.nt67','.lk66'].forEach(function(q){var z=$(q,m);if(z)z.remove()})}
   m.insertAdjacentHTML('beforeend','<button class="al77" data-m77="mv" aria-expanded="'+op+'">'+(op?T('Show less','తక్కువ చూపు','कम दिखाएँ')+' ⌃':T('See all '+t+' verses','మొత్తం '+t+' శ్లోకాలు','सभी '+t+' श्लोक')+' ⌄')+'</button>')}
  return b.innerHTML};

 /* ================= five minutes: the whole verse on a tap, in the same box ================= */
 var WV=0;Z.pg('ts',function(g){var b=el(g.h||''),l=$('.dk56 [data-act=mvopen]',b);if(!l)return g;var n=+l.getAttribute('data-v'),v=V[vIdx(n)],m=S.main||'sa',L=v&&(v[m]||v.sa)||[];if(!L.length)return g;var o=WV===n;l.insertAdjacentHTML('beforebegin','<button class="wv77" data-m77="wv:'+n+'" aria-expanded="'+o+'">📜 '+(o?T('Close the verse','శ్లోకం మూసివేయండి','श्लोक बंद करें')+' ⌃':T('See the whole verse','మొత్తం శ్లోకం చూడండి','पूरा श्लोक देखें')+' ⌄')+'</button>'+(o?'<p class="vx77 notr '+m+'">'+L.map(function(x){return String(x)}).join('<br>')+'</p>':''));g.h=b.innerHTML;return g});

 /* ================= Japam: a long mantra in two lines that fit; how it hears ================= */
 function nm(){return K9.nama()}
 function halves(t){t=t.replace(/\s+/g,' ').trim();var a=t.split(/\s*[।॥|\n]+\s*/).filter(Boolean);if(a.length===2)return a;var w=t.split(' '),i,c=0,h=t.length/2;for(i=0;i<w.length-1;i++){c+=w[i].length+1;if(c>=h-2)break}return [w.slice(0,i+1).join(' '),w.slice(i+1).join(' ')].filter(Boolean)}
 Z.pg('jp',function(g){var b=el(g.h||''),j=$('.jp76',b);if(!j)return g;var x=$('.nm76 .x',j),n=nm(),t=plain(n.tx||n.n);if(x&&x.classList.contains('lg')&&t.length<130){$('.nm76',j).classList.add('lg77');$('b',x).innerHTML=halves(t).map(function(y){return '<span>'+esc(y)+'</span>'}).join('')}
  var c=$('.nm76 .c',j);if(c&&x.classList.contains('lg')){c.setAttribute('aria-label',T('Change','మార్చండి','बदलें'));c.textContent='✎'}
  if(K9.run()[0]==='v'){var e=$('.ex',j);if(e)e.outerHTML='<div class="vh77" aria-live="polite"><i><u></u></i><span>'+T('Listening to you…','మిమ్మల్ని వింటోంది…','आपको सुन रहा है…')+'</span></div>'}
  else if(K9.J().md==='v'){var e2=$('.ex',j);if(e2)e2.innerHTML=T('Say it aloud with a small pause after each. The first three teach it your pace.','పైకి చెప్పి, ప్రతిసారీ కొంచెం ఆగండి. మొదటి మూడు మీ వేగం నేర్పుతాయి.','ज़ोर से बोलें, हर बार थोड़ा रुकें। पहले तीन आपकी गति सिखाते हैं।')}
  g.h=b.innerHTML;return g});
 W.lt77=function(){all('.lg77 .x b>span,#sh56 .jn69 .w77 b>span').forEach(function(s){if(!s.getClientRects().length)return;var f=17.5;s.style.fontSize=f+'px';while(s.scrollWidth>s.clientWidth+1&&f>11.5){f-=.5;s.style.fontSize=f+'px'}})};
 /* the list of names: a long mantra takes the whole row, in two lines */
 W.jn77=function(){all('#sh56 .jn69 .l button').forEach(function(z){var b=$('b',z),t=b.textContent,id=(z.getAttribute('data-m69')||'').slice(3),o=(K9.J().own||[]).filter(function(q){return q.id===id})[0];if(o)t=plain(o.tx||o.n);if(t.length>22&&t.length<130){z.classList.add('w77');b.innerHTML=halves(t).map(function(y){return '<span>'+esc(y)+'</span>'}).join('')}});W.lt77()};
 var qv=W.q74;W.q74=function(){qv.apply(this,arguments);if(!W.jw76)return;var x=$('#q74'),t=plain(nm().tx||nm().n);if(x)setTimeout(function(){var h=$('.tx h2',x);if(h&&t.length>22){h.classList.add('lg77h');h.innerHTML=halves(t).map(esc).join('<br>')}},0)};

 /* seconds of voice in one name: kept after it has heard three, before that a guess from the letters */
 function syl(t){t=plain(t);var n=0,i,c;for(i=0;i<t.length;i++){c=t.charCodeAt(i);var o=c>=0x0900&&c<0x0980?c-0x0900:c>=0x0C00&&c<0x0C80?c-0x0C00:-1;if(o<0)continue;var nx=t.charCodeAt(i+1)-(c-o);if(o>=5&&o<=0x14||o>=0x15&&o<=0x39&&nx!==0x4D)n++}if(!n)n=(t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').match(/[aeiou]+/gi)||[]).length;return Math.max(1,n)}
 W.nl77=function(set){var J=K9.J(),id=nm().id,p=J.pl||(J.pl={});if(set){p[id]=set;return set}return {L:p[id]||Math.max(.35,syl(nm().tx||nm().n)*.19),k:!!p[id]}};
 W.sy77=syl;
 /* one step of listening. s = state, e = loudness now, dt = seconds. Returns how many names were said */
 W.hr77=function(s,e,dt,hi){if(!s.B){s.B=[];s.pk=0;s.on=0;s.off=9;s.run=0;s.n=0}if(e<2e-6){s.v=false;return 0}s.pk=Math.max(e,s.pk*Math.pow(.88,dt));s.B.push(e);if(s.B.length>200)s.B.shift();if(s.n++%8===0){var z=s.B.slice().sort(function(a,b){return a-b});var q=z[z.length*.1|0];s.fl=s.pk<q*1.7?q:Math.min(q,s.pk*.22)}if(s.B.length<12){s.v=false;return 0}
  var th=Math.max((s.fl||.001)*(hi?1.8:2.4),s.pk*(hi?.1:.16),hi?.0012:.002),v=e>th,L=s.L,r=0;s.v=v;
  if(v){s.on+=dt;s.off=0;if(s.on>=L*(s.k?1.4:3.5)){r=s.k?1:Math.floor(s.on/L);s.on-=r*L;s.run=1}}
  else{s.off+=dt;if(s.off>=(L>2.5?.6:.24)&&s.on>0){var full=s.on>=L*(s.run?.6:.7)||L<1.5&&!s.run&&s.on>=Math.max(.14,L*.3)||s.off>2.2&&s.on>=L*.45;if(full){r=1;if(!s.run&&s.on>L*.3&&s.on<L*2.4){s.L=L*.55+s.on*.45;s.c=(s.c||0)+1;if(s.c>=3){s.k=1;W.nl77(s.L)}}s.on=0;s.run=0}else if(s.off>2.2||L<1.5&&s.off>.5){s.on=0;s.run=0}}}
  return r};
 /* what the listener shows: a bar that moves with the voice, and plain words */
 W.vu77=function(s,e,dead){var x=$('.vh77');if(!x)return;$('u',x).style.width=Math.min(100,Math.round(Math.sqrt(e/Math.max(.02,s.pk||.02))*100))+'%';x.classList.toggle('on',!!s.v);var t=dead?T('No sound is reaching the app. Stop and start again, or use “I tap”.','శబ్దం రావడం లేదు. ఆపి మళ్ళీ మొదలుపెట్టండి, లేదా “నేను నొక్కుతాను” వాడండి.','आवाज़ नहीं आ रही। रोककर फिर शुरू करें, या “मैं दबाऊँ” चुनें।'):s.v?T('I hear you','వినిపిస్తోంది','सुन रहा हूँ'):s.off>6?T('Say it aloud, near the phone','ఫోన్ దగ్గర పైకి చెప్పండి','फ़ोन के पास ज़ोर से बोलें'):T('Listening to you…','మిమ్మల్ని వింటోంది…','आपको सुन रहा है…'),p=$('span',x);if(p.textContent!==t)p.textContent=t};

 /* ================= Narayana time: also know Him. Drafts for Swamy ================= */
 var WY=W.WY74,N12=[['Keśava','కేశవ','केशव',['He is the source of Brahmā and Śiva too.','బ్రహ్మ, శివులకు కూడా మూలం ఆయనే.','ब्रह्मा और शिव के भी मूल वे हैं।'],'w'],['Nārāyaṇa','నారాయణ','नारायण',['The home of all beings. All rest in Him.','అన్ని జీవులకు ఇల్లు. అందరూ ఆయనలోనే.','सब जीवों का घर। सब उनमें हैं।'],'c'],['Mādhava','మాధవ','माधव',['The Lord of Śrī. She is always with Him.','శ్రీదేవి పతి. ఆమె ఎప్పుడూ ఆయనతోనే.','श्रीदेवी के पति। वे सदा साथ हैं।'],'c'],['Govinda','గోవింద','गोविन्द',['He looks after the cows, the earth, and us.','ఆవులను, భూమిని, మనల్ని కాపాడతారు.','गायों, पृथ्वी और हमारी रक्षा करते हैं।'],'img/story/govinda.jpg'],['Viṣṇu','విష్ణు','विष्णु',['He is in everything, everywhere.','అన్నిటిలో, అంతటా ఆయనే.','वे सब में, सब जगह हैं।'],'w'],['Madhusūdana','మధుసూదన','मधुसूदन',['He removed the demon Madhu, and returned the Vedas.','మధు అనే అసురుని తొలగించి వేదాలు తిరిగి ఇచ్చారు.','मधु असुर को हटाकर वेद लौटाए।'],'img/story/madhusudana.jpg'],['Trivikrama','త్రివిక్రమ','त्रिविक्रम',['Three steps, and all the worlds were under His feet.','మూడు అడుగులు, లోకాలన్నీ ఆయన పాదాల కింద.','तीन पग, और सब लोक उनके चरणों तले।'],'f'],['Vāmana','వామన','वामन',['The greatest came as a small boy.','అందరికంటే గొప్పవాడు చిన్న బాలునిగా వచ్చారు.','सबसे महान एक छोटे बालक बनकर आए।'],'img/story/vamana.jpg'],['Śrīdhara','శ్రీధర','श्रीधर',['He carries Śrī on His heart.','శ్రీదేవిని హృదయంపై ధరిస్తారు.','श्रीदेवी को हृदय पर धारण करते हैं।'],'c'],['Hṛṣīkeśa','హృషీకేశ','हृषीकेश',['The master of our senses. Give Him your eyes and ears.','మన ఇంద్రియాలకు ప్రభువు. కళ్ళు, చెవులు ఆయనకు ఇవ్వండి.','हमारी इंद्रियों के स्वामी। आँख, कान उन्हें दें।'],'e'],['Padmanābha','పద్మనాభ','पद्मनाभ',['From the lotus at His navel the worlds began.','ఆయన నాభి కమలం నుండి లోకాలు మొదలయ్యాయి.','उनके नाभि-कमल से लोक आरंभ हुए।'],'w'],['Dāmodara','దామోదర','दामोदर',['Bound by a rope, because His mother loved Him.','తల్లి ప్రేమ వల్ల తాడుకు కట్టుబడ్డారు.','माँ के प्रेम के कारण रस्सी से बँध गए।'],'img/story/damodara.jpg']];
 WY.t=[['His twelve names','ఆయన పన్నెండు నామాలు','उनके बारह नाम'],['Keśava to Dāmodara','కేశవ నుండి దామోదర వరకు','केशव से दामोदर तक'],'cak',N12.map(function(x){return [x[3],x[4],[x[0],x[1],x[2]]]})];
 WY.p=[['His five forms','ఆయన ఐదు రూపాలు','उनके पाँच रूप'],['Where to find Him','ఆయన ఎక్కడ ఉంటారు','वे कहाँ मिलते हैं'],'lot',[
  [['Our teachers say: He makes Himself easy to reach, step by step.','మన ఆచార్యులు అంటారు: ఆయన మెట్టు మెట్టుగా మనకు దగ్గరవుతారు.','हमारे आचार्य कहते हैं: वे पग-पग हमारे निकट आते हैं।'],'w'],
  [['In Vaikuṇṭha, with Śrī and all who love Him.','వైకుంఠంలో, శ్రీదేవితో, ప్రేమించేవారందరితో.','वैकुंठ में, श्रीदेवी और सब भक्तों के साथ।'],'w',['Para','పర','पर']],
  [['On the milk ocean, where the devas call Him.','పాల సముద్రంపై, దేవతలు పిలిచే చోట.','क्षीर सागर पर, जहाँ देवता पुकारते हैं।'],'u',['Vyūha','వ్యూహ','व्यूह']],
  [['As Rāma, as Kṛṣṇa. He walked on this earth.','రామునిగా, కృష్ణునిగా. ఈ భూమిపై నడిచారు.','राम बनकर, कृष्ण बनकर। इस धरती पर चले।'],'img/story/govinda.jpg',['Vibhava','విభవ','विभव']],
  [['In your heart, as you sit here.','మీ హృదయంలో, మీరు ఇక్కడ కూర్చున్నప్పుడు.','आपके हृदय में, जब आप यहाँ बैठे हैं।'],'c',['Antaryāmī','అంతర్యామి','अंतर्यामी']],
  [['In the temple and in your home. He waits there for you.','ఆలయంలో, మీ ఇంట్లో. అక్కడ మీ కోసం వేచి ఉన్నారు.','मंदिर में और आपके घर में। वहाँ वे आपकी प्रतीक्षा करते हैं।'],'img/home/b-dd.webp',['Arcā','అర్చ','अर्चा']],
  [['The last is the easiest. Look at Him in your home today.','చివరిది అన్నిటికంటే సులభం. ఈరోజు మీ ఇంట్లో ఆయనను చూడండి.','अंतिम सबसे सुलभ है। आज अपने घर में उन्हें देखें।'],'e']]];
 WY.n=[['What Nārāyaṇa means','నారాయణ అంటే','नारायण का अर्थ'],['One name, two thoughts','ఒక నామం, రెండు భావాలు','एक नाम, दो भाव'],'om',[
  [['Say it once, slowly: Nārāyaṇa.','ఒకసారి నెమ్మదిగా చెప్పండి: నారాయణ.','एक बार धीरे से कहें: नारायण।'],'w'],
  [['Nāra: all beings that do not perish. You are one of them.','నార: నశించని జీవులన్నీ. మీరూ అందులో ఒకరు.','नार: वे सब जीव जो नष्ट नहीं होते। आप भी उनमें हैं।'],'c'],
  [['Ayana: the home, the way, the place to reach.','అయన: ఇల్లు, మార్గం, చేరాల్సిన చోటు.','अयन: घर, मार्ग, पहुँचने का स्थान।'],'f'],
  [['First thought: He is the home of all. We are inside Him.','మొదటి భావం: అందరికీ ఇల్లు ఆయనే. మనం ఆయనలో ఉన్నాం.','पहला भाव: वे सबका घर हैं। हम उनमें हैं।'],'u'],
  [['Second thought: all are His home. He is inside us.','రెండో భావం: అందరూ ఆయనకు ఇల్లు. ఆయన మనలో ఉన్నారు.','दूसरा भाव: सब उनका घर हैं। वे हममें हैं।'],'c'],
  [['So you are never outside Him, and never without Him.','కాబట్టి మీరు ఎప్పుడూ ఆయన బయట లేరు, ఆయన లేకుండా లేరు.','इसलिए आप न कभी उनसे बाहर हैं, न उनके बिना।'],'e'],
  [['Rest in the name.','నామంలో విశ్రాంతి తీసుకోండి.','नाम में विश्राम करें।'],'s']]];
 ['n','p','t'].forEach(function(k){W.WK74.push(k)});
 Z.pg('qt',function(g){var b=el(g.h||''),w=$('.wy',b);if(!w)return g;var a=$('[data-m74="qw:f"]',w),k=$('[data-m74="qw:n"]',w),j=$('.jw',w),h=function(t){return '<h3 class="kh77">'+t+'</h3>'};if(a&&k&&j){k.insertAdjacentHTML('beforebegin',h(T('Know Him','ఆయనను తెలుసుకోండి','उन्हें जानें')));w.classList.add('wy77');var f=$('.kh77',w);w.insertBefore(j,f);w.insertAdjacentHTML('afterbegin',h(T('Be with Him','ఆయనతో ఉండండి','उनके साथ रहें')))}g.h=b.innerHTML;return g});

 /* ================= owner: who sees each part of Home ================= */
 var LV=[['all',['Everyone','అందరికీ','सबको']],['guru',['Students','శిష్యులకు','शिष्यों को']],['me',['Only me','నాకే','केवल मुझे']],['off',['No one','ఎవరికీ కాదు','किसी को नहीं']]];
 var HO7='';W.ho77=function(){return (W.HP75||[]).map(function(G){return '<details class="fd68 ho77"'+(HO7===G[0]?' open':'')+'><summary data-m77="hg:'+G[0]+'">'+L3(G[1])+'</summary>'+G[2].map(function(x){var k='h_'+x[0],l=W.b676.lv(k);return '<div class="wh76"><b>'+L3(x[1])+'</b><div>'+LV.map(function(z){return '<button data-m76="lw:'+k+':'+z[0]+'" aria-pressed="'+(l===z[0])+'">'+L3(z[1])+'</button>'}).join('')+'</div></div>'}).join('')+'</details>'}).join('')};
 W.ow77=function(){return typeof OWN!=='undefined'&&OWN?'<button class="mr66" data-m77="ad">🔑 '+T('Who sees what (only you see this)','ఎవరికి ఏది (ఇది మీకు మాత్రమే)','किसे क्या दिखे (केवल आपको)')+' ›</button>':''};
 W.hk77=function(){var o=Object.keys(S.hd75||{});(W.HP75||[]).forEach(function(G){G[2].forEach(function(x){if(o.indexOf(x[0])<0&&!W.b676.may('h_'+x[0]))o.push(x[0])})});return o};

 W.ac77=function(a,v,x){switch(a){
  case 'mv':S.mv77=S.mv77?0:1;var y=x.getBoundingClientRect().top;R();if(!S.mv77){var m=$('.mp68');if(m&&m.getBoundingClientRect().top<80)scrollTo(0,scrollY+m.getBoundingClientRect().top-100)}return 1;
  case 'wv':WV=WV===+v?0:+v;R();return 1;
  case 'hg':HO7=HO7===v?'':v;var P7=x.closest('.ow76');all('.ho77',P7).forEach(function(z){z.open=$('summary',z)===x&&!!HO7});return 1;
  case 'ad':S.lo76=1;sv();W.u76.tap('data-m76','lb');setTimeout(function(){var z=$('#sh56 .ow76');if(z)z.scrollIntoView({block:'start'})},60);return 1}return 0};
 var ix=W.ix73;W.ix73=function(add){ix(add);if(!st())return;add(T('What comes from the sky on Home','ఆకాశం నుండి వచ్చేవి','आकाश से क्या आए'),T('Setting','సెట్టింగ్','सेटिंग'),'data-m77="so"','art/sty/sym/lot.webp','flowers petals shower avatar nandaka');if(OWN)add(T('Who sees what','ఎవరికి ఏది','किसे क्या दिखे'),T('Setting','సెట్టింగ్','सेटिंग'),'data-m77="ad"','art/sty/sym/cak.webp','admin students enable disable')};
 var c=W.c77=D.createElement('style');c.id='b677css';c.textContent=__CSS__;D.head.appendChild(c);
 try{render(1)}catch(e){console.log('b677',e)}
})();
