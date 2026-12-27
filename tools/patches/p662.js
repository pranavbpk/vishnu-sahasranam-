/* ===== b662 ===== */
/* b662 (27 Dec 2026). Owner's list of 27 Dec.
   Every style: Begin opens the prayer screen again (it was hidden behind the new Homes); Begin never ends in nothing (st62go); repeats of 107/108/27/32 counted per verse;
   Parayanam opens in full screen, one verse, Krishna blue (set once, S.def62; can be changed); All verses and Book show a long verse a line at a time (bit62).
   Homes 9+, 23+, 26+, Simple: stotra pictures as wide as the page with their names, the one-line meaning as a plate under the picture, Chant along + full screen first (S.rf62 = 0 after leaving full screen).
   New Home "Simple" (d30): its own look (S.ly55.home is swapped with home62), one progress line, steps as small icons (st62), daily chanting (page dc, S.dq62 {l:[keys], i, d}), four boxes and More, simpler Practice, three views of every list. */
(function(){
 var W=window,H=W.x56,Y=W.x51,Q=W.x54,D=document;if(!H||!Q)return;var T=t34,X=Y.X,esc=Y.esc,PG=Q.PG,K=H.K,on=H.on,row=H.row,hp=H.hp,h3=H.h3,B='img/home/b-',P='img/story/';
 function me(){return S.nh36==='d30'}
 function $(q,o){return (o||D).querySelector(q)}

 /* ---- first open of this build ---- */
 if(!S.def62){S.def62=1;S.fcsty='kri';S.fcclean='s';S.fcfull=1;S.fcdv='one';S.sp20='';delete S.fclong;sv()}
 /* the Simple Home keeps its own choices; the other three keep theirs */
 function swap(){var d=me()?1:0;if((S.l62||0)===d)return;var a=S.ly55||(S.ly55={}),t=a.home;a.home=a.home62||(d?{c8:'chandan',r:'one',p:'card',h:['se']}:{});a.home62=t;S.l62=d;sv()}
 var rn=render;render=function(){swap();return rn.apply(this,arguments)};

 /* ---- Begin always does something ---- */
 function fix(){var n=0;while(S.pos<V.length&&S.learned.indexOf(V[S.pos].n)>=0){S.pos++;n++}
  if(S.pos>=V.length&&S.learned.length<V.length)for(var i=0;i<V.length;i++)if(S.learned.indexOf(V[i].n)<0){S.pos=i;n++;break}if(n)sv()}
 W.st62go=function(){var L=mkList();if(!L.some(function(x){return !x.r}))fix();L=mkList();if(L.length)return false;
  H.sheet('<div class="b"><h2>🙏 '+T('You know every verse','అన్ని శ్లోకాలూ మీకు వచ్చు','आपको हर श्लोक आता है')+'</h2><p>'+T('Nothing is due for revision today. Chant the whole, or practise any verse.','ఈరోజు రివిజన్ ఏమీ లేదు. మొత్తం పఠించండి, లేదా ఏ శ్లోకమైనా సాధన చేయండి.','आज दोहराने को कुछ नहीं। पूरा पाठ करें, या कोई भी श्लोक दोहराएँ।')+'</p><button class="B43" data-m62="whole">'+T('Chant the whole','మొత్తం పఠించండి','पूरा पाठ करें')+'</button><button class="lk56" data-m62="any">'+T('Practise any verse','ఏ శ్లోకమైనా సాధన','कोई भी श्लोक दोहराएँ')+' ›</button></div>');return true};

 /* ---- Parayanam, All verses / Book / a long verse: show the line being chanted, in full size ---- */
 var BT={};
 function lines(c){return [[].slice.call(c.querySelectorAll('.fc2t>div')),[].slice.call(c.querySelectorAll('.fc2d>.fc2dl'))]}
 function bit(c,k){var L=lines(c);if(L[0].length===1&&L[1].length>1){var q=L[0][0].textContent.split(/,\s+/);if(q.length===L[1].length){L[0][0].innerHTML=q.map(function(x,i){return '<span class="s62">'+esc(x)+(i<q.length-1?',':'')+'</span>'}).join(' ');}}var sp=L[0].length===1?[].slice.call(L[0][0].querySelectorAll('.s62')):[];if(sp.length)L[0]=sp;var n=Math.max(L[0].length,L[1].length),m=L[0].length&&L[1].length?Math.min(L[0].length,L[1].length):n;if(m<2)return 0;c.classList.add('bt62');var w=c.querySelector('.fwon,.fswon'),g=BT[k]||0;if(w)[0,1].forEach(function(j){L[j].forEach(function(e,i){if(e.contains(w))g=Math.floor(i*m/L[j].length)})});g=Math.min(g,m-1);BT[k]=g;[0,1].forEach(function(j){L[j].forEach(function(e,i){e.classList.toggle('h62',Math.floor(i*m/L[j].length)!==g)})});return m}
 var fc=fcFitCur;fcFitCur=function(){fc();if(S.fclong==='whole')return;var sc=$('.fnd-ls,.fnd-bk'),it=sc&&(sc.querySelector('.fnd-li.cur')||sc.querySelector('.fnd-bv.cur'));if(!it)return;var c=it.classList.contains('fc2v')?it:it.querySelector('.fc2v'),z=parseFloat(it.style.getPropertyValue('--fzc'))||1;if(!c)return;if(c.classList.contains('bt62')||z<.92){if(bit(c,c.getAttribute('data-fck')))fc()}};
 var fd=fcFitD;fcFitD=function(){fd();if(S.fclong==='whole')return;var c=$('.fnd-c.big');if(!c||c.classList.contains('hlf'))return;var e=c.querySelector('.fc2d:not(.fnd-hide)')||c.querySelector('.fc2t');if(!e)return;if(c.classList.contains('bt62')||parseFloat(getComputedStyle(e).fontSize)<b86T()*.86){if(bit(c,c.getAttribute('data-fck')))fd()}};
 setInterval(function(){if(!FCA||!FCA.k)return;var c=$('.fnd .bt62');if(!c)return;var k=c.getAttribute('data-fck'),g=BT[k]||0;if(k!==FCA.k)return;bit(c,k);if((BT[k]||0)!==g){if(c.classList.contains('big'))fd();else fc()}},120);

 /* ---- stotra reader: big picture, names always readable, one line as a plate under it ---- */
 function big(O){var p=$('.f35',O);if(!p)return;var h=p.parentNode,g=$('.g26',O);if(g&&!g.classList.contains('pl62')){h.parentNode.insertBefore(g,h.nextSibling);g.classList.add('pl62')}
  var b=$('.f35-b',p),r=parseFloat(p.style.getPropertyValue('--r'))||1.4,fr=p.classList.contains('fl41')?parseFloat(p.style.getPropertyValue('--fr'))||r:r,w=h.clientWidth-8,full=w/fr;
  if(!p.classList.contains('ws52')){var ph=parseFloat(p.style.getPropertyValue('--ph'))||0,want=r>=1.42?full:Math.min(full,Math.max(270,innerHeight*.43));if(ph<want){p.style.setProperty('--ph',Math.floor(want)+'px');ph=want}
   p.classList.remove('nl59');p.classList.toggle('sm38',ph<205);p.classList.toggle('xs38',ph<150)}
  if(p.classList.contains('fl41')){var R=b.getBoundingClientRect();[].forEach.call(p.querySelectorAll('.f35-t'),function(e){e.style.marginBottom='0px';e.style.marginLeft='0px';e.style.visibility='';var q=e.getBoundingClientRect(),d=q.bottom-R.bottom+6;if(d>90)e.style.visibility='hidden';else if(d>0)e.style.marginBottom=d+'px';if(q.left<R.left+4)e.style.marginLeft=(R.left+4-q.left)*2+'px';else if(q.right>R.right-4)e.style.marginLeft=(R.right-4-q.right)*2+'px'});var Z=[].slice.call(p.querySelectorAll('.f35-t'));Z.forEach(function(e){e.classList.add('sh62')});Z.forEach(function(e,i){var hit=function(){var q=e.getBoundingClientRect();return q.top<R.top+2||q.bottom>R.bottom-2||Z.some(function(o,j){if(j===i)return false;var z=o.getBoundingClientRect();return q.left<z.right-2&&q.right>z.left+2&&q.top<z.bottom-2&&q.bottom>z.top+2})};if(hit())e.classList.remove('sh62')})}}
 var ff=W.fit38;W.fit38=function(O,k){ff(O,k);if(on())big(O)};
 function bar(){var O=D.getElementById('b20tp'),f=D.documentElement.hasAttribute('data-f26'),x=D.getElementById('fx62');if(!O||!f||!on()){if(x)x.remove();return}
  if(!x){x=D.createElement('div');x.id='fx62';x.className='notr';D.body.appendChild(x)}var a=W.b20At(),q=RUN&&cur(),t=q?'<button class="nx" data-m62="skip">'+T('Daily chanting','నిత్య పఠనం','नित्य पाठ')+' '+(DQ().i+1)+' / '+DQ().l.length+' · '+T('Skip','దాటు','आगे')+' ›</button>':'<b>'+(a?nm(a.c):'')+'</b>',h='<button class="x" data-m62="shut" aria-label="'+T('Close','మూసివేయండి','बंद करें')+'">✕</button>'+t;if(x.__h!==h){x.innerHTML=h;x.__h=h}}
 setInterval(bar,300);
 W.op62=function(){if(on()&&S.rf62!==0)W.b26Full(1);bar()};
 W.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('#b26x,#b20tp [data-b26=full]');if(b&&on()){S.rf62=D.documentElement.hasAttribute('data-f26')?0:1;sv();setTimeout(bar,30)}},true);

 /* ---- daily chanting: my stotras, one after another ---- */
 var RUN=0,CD=0,MN={vsn:42,hc:5,tp:16,tpd:1,nk:9,lk:6},ALLK=['vsn','nk','hc','tpd','tp','lk','sr','gi','la'];
 function nm(k){return k==='tpd'?T('Tiruppāvai, today’s song','తిరుప్పావై, నేటి పాశురం','तिरुप्पावै, आज का पाशुरम'):W.pt57[k]?esc(W.pt57[k].nm):H.nm(k)}
 function pic(k){return H.pic(k==='tpd'?'tp':k)}
 function mn(k){return W.pt57[k]?W.pt57[k].min:MN[k]||5}
 function DQ(){var q=S.dq62;if(!q)q=S.dq62={l:OWN||X.sw()?['nk','hc','tpd']:['hc','lk'],i:0,d:''};if(q.d!==tdy()){q.d=tdy();q.i=0;q.f=0}return q}
 function cur(){return DQ().l[DQ().i]}
 function tot(){return DQ().l.reduce(function(a,k){return a+mn(k)},0)}
 function pn(){return H.mgN()||(new Date().getDate()-1)%30+1}
 function run(){var q=DQ(),k=cur();if(!k)return;RUN=1;sv();cardX();
  if(k==='vsn'){W.b26Full(0);H.sec('');X.act('paray');return}
  if(W.pt57[k]){W.rd57(k);setTimeout(function(){var b=$('#rd57 .pl');if(b&&!/❚/.test(b.textContent))b.click()},900);return}
  var c=k==='tpd'?'tp':k;W.b20Go(c,'chant',k==='tpd'?pn():c==='hc'||c==='lk'?1:0);var n=0,t=setInterval(function(){var a=W.b20At(),b=$('#b20tp [data-t20=play]');if(++n>60||!RUN)return clearInterval(t);if(D.getElementById('b26ab')||!a||a.c!==c||!b)return;clearInterval(t);if(!/❚/.test(b.textContent))setTimeout(function(){var z=$('#b20tp [data-t20=play]');if(z&&!/❚/.test(z.textContent))z.click()},700)},250)}
 function rdr(){var x=$('#b20tp .t20-x');if(x)x.click()}
 function cardX(){clearInterval(CD);var x=D.getElementById('dc62');if(x)x.remove()}
 function card(){cardX();var q=DQ(),k=cur(),done=q.i>=q.l.length,x=D.createElement('div'),s=6,snd=k==='vsn';x.id='dc62';x.className='notr';x.setAttribute('role','dialog');
  x.innerHTML='<div>'+(done?'<i class="o">🪔</i><h2>'+T('Today’s chanting is complete','ఈరోజు పఠనం పూర్తయింది','आज का पाठ पूरा हुआ')+'</h2><p class="v">'+(S.main==='te'||S.lang==='te'?'సర్వం శ్రీకృష్ణార్పణమస్తు':'सर्वं श्रीकृष्णार्पणमस्तु')+'</p><button class="B43" data-m62="fin">🙏 '+T('Close','మూసివేయండి','बंद करें')+'</button>'
   :'<small>'+q.i+' / '+q.l.length+' ✓</small><img src="'+pic(k)+'" alt=""><h2>'+T('Next: ','తర్వాత: ','आगे: ')+nm(k)+'</h2><button class="B43" data-m62="run">▶ '+T('Start','మొదలు','शुरू')+(snd?'':' <span>('+s+')</span>')+'</button><button class="lk56" data-m62="stop">'+T('Stop here for now','ఇక్కడ ఆపండి','अभी यहीं रुकें')+'</button>')+'</div>';D.body.appendChild(x);
  if(!done&&!snd)CD=setInterval(function(){s--;var e=$('#dc62 .B43 span');if(!e)return clearInterval(CD);e.textContent='('+s+')';if(s<=0){rdr();run()}},1000)}
 function next(){var q=DQ();q.i++;if(q.i>=q.l.length){q.f=1;X.day().c=1;RUN=0}sv();card()}
 W.last62=function(c,n){return RUN&&cur()==='tpd'&&c==='tp'&&n===pn()};
 W.end62=function(c,n){if(!RUN)return false;var k=cur();if((k==='tpd'?'tp':k)!==c)return false;next();return true};
 PG.dc=function(){var q=DQ(),l=q.l,go=q.i>0&&q.i<l.length,rest=ALLK.filter(function(k){return l.indexOf(k)<0}),sp=S.sp20||'';
  return {nt:1,L:[],h:hp(T('Your stotras for every day, one after another. Press Start once.','ప్రతిరోజూ మీ స్తోత్రాలు, ఒకదాని తర్వాత ఒకటి. ఒక్కసారి మొదలు నొక్కండి.','रोज़ के आपके स्तोत्र, एक के बाद एक। बस एक बार शुरू दबाएँ।'))
   +(l.length?'<button class="B43 go62" data-m62="'+(go?'run':'first')+'">▶ '+(q.f?T('Chant again','మళ్ళీ పఠించండి','फिर पाठ करें'):go?T('Continue: ','కొనసాగించండి: ','जारी रखें: ')+nm(cur()):T('Start','మొదలు','शुरू करें'))+(go?'':' · '+tot()+' '+T('min','నిమి.','मिनट'))+'</button>':'')
   +'<div class="dl62">'+l.map(function(k,i){return '<div class="'+(q.f||i<q.i?'d':'')+'"><em>'+(q.f||i<q.i?'✓':i+1)+'</em><img src="'+pic(k)+'" alt=""><span><b>'+nm(k)+'</b><small>'+mn(k)+' '+T('min','నిమి.','मिनट')+(k==='vsn'?' · '+T('with sound','శబ్దంతో','आवाज़ के साथ'):'')+'</small></span><button data-m62="up:'+i+'"'+(i?'':' disabled')+' aria-label="'+T('Move up','పైకి','ऊपर')+'">↑</button><button data-m62="up:'+(i+1)+'"'+(i<l.length-1?'':' disabled')+' aria-label="'+T('Move down','కిందికి','नीचे')+'">↓</button><button data-m62="rm:'+i+'" aria-label="'+T('Remove','తీసేయండి','हटाएँ')+'">✕</button></div>'}).join('')+'</div>'
   +(rest.length?h3(T('Add','చేర్చండి','जोड़ें'))+'<div class="ad62">'+rest.map(function(k){return '<button data-m62="ad:'+k+'">＋ '+nm(k)+'</button>'}).join('')+'</div>':'')
   +h3(T('Speed','వేగం','गति'))+'<div class="sg54 sp62">'+[['s',T('Slow','నెమ్మది','धीमा')],['',T('Normal','మామూలు','सामान्य')],['b',T('Bit faster','కొంచెం వేగం','थोड़ा तेज़')],['f',T('Fast','వేగం','तेज़')]].map(function(x){return '<button data-m62="sp:'+x[0]+'" aria-selected="'+(sp===x[0])+'">'+x[1]+'</button>'}).join('')+'</div>'
   +'<p class="so54">🔈 '+T('Only the Sahasranamam has the guide’s voice today. For the others the words light up and you chant. When recordings are added, they will play here by themselves.','ఇప్పుడు సహస్రనామానికి మాత్రమే గైడ్ గొంతు ఉంది. మిగతా వాటిలో పదాలు వెలుగుతాయి, మీరు పఠించండి. రికార్డింగ్‌లు చేర్చాక ఇక్కడే వస్తాయి.','अभी केवल सहस्रनाम में गाइड की आवाज़ है। बाकी में शब्द चमकते हैं और आप पाठ करते हैं। रिकॉर्डिंग जुड़ने पर यहीं बजेगी।')+'</p>'}};
 Q.IC.dc=K.play;var sx=W.sx55;W.sx55=function(A){A=sx(A);if(on()&&Q.sec()==='dc')A.push({k:'dc',c:'#0b6e6b',d:'#07504f',t:T('My daily chanting','నా నిత్య పఠనం','मेरा नित्य पाठ')});return A};

 /* ---- the steps as small icons: where I am, what comes next ---- */
 W.st62=function(k,A){var u=A.now,n=A[u+1];return '<button class="sp6" data-m56="o:'+k+'" aria-label="'+T('Step ','మెట్టు ','कदम ')+(u+1)+' / 6, '+A[u].t+'"><span>'+A.map(function(x,i){return '<i class="'+(i===u?'u':x.d?'f':'')+'">'+K[x.i]+'</i>'}).join('')+'</span><em><b>'+A[u].t+'</b>'+(n?'<small>'+T('Next: ','తర్వాత: ','आगे: ')+[T('listen','వినడం','सुनना'),T('learn','నేర్చుకోవడం','सीखना'),T('meaning','భావం','अर्थ'),T('revise','రివిజన్','दोहराना'),T('chant all','మొత్తం పఠనం','पूरा पाठ'),T('parayanam','పారాయణం','पारायण')][u+1]+'</small>':'')+'</em><u>›</u></button>'};

 /* ---- Simple Home ---- */
 function line(){var E=null;try{E=satEv().filter(function(x){return !x.past})[0]||null}catch(e){}var d=E?parDays(E):0,k=fam34(),w=!E?(S.parc||0)+' '+T('offered','సమర్పించారు','अर्पित'):E.live?T('Now','ఇప్పుడే','अभी'):d===0?T('Today','ఈరోజు','आज'):d===1?T('Tomorrow','రేపు','कल'):new Date(E.st).toLocaleDateString(S.lang==='te'?'te-IN':S.lang==='hi'?'hi-IN':'en-AU',{weekday:'short',day:'numeric',month:'short'});
  return '<div class="ln62"><button '+(E?'data-b80="ptgo"':'data-m54="s:pa"')+'><img src="art/sty/sym/dip.webp" alt=""><span>'+T('Parayanam','పారాయణం','पारायण')+'</span><b>'+w+'</b></button><button data-m54="s:jo"><img src="art/sty/sym/lot.webp" alt=""><span>'+T('Learned','నేర్చినవి','सीखे')+'</span><b>'+X.pg(k)+' / '+H.o(k).c+'</b></button></div>'}
 var tp=W.tp56;W.tp56=function(t){var h=tp(t);if((((S.ly55||{}).home||{}).r)==='one')h=h.replace(/<button class="rg56 [\s\S]*?<\/button>/g,'')+line();return h};
 function daily(){var q=DQ(),l=q.l,go=q.i>0&&q.i<l.length;return '<section class="dy62"><button class="a" data-m54="s:dc"><small>'+T('My daily chanting','నా నిత్య పఠనం','मेरा नित्य पाठ')+(q.f?' · ✓':'')+'</small><b>'+(l.length?l.map(function(k){return nm(k).split(',')[0]}).join(' › '):T('Choose your stotras','మీ స్తోత్రాలు ఎంచుకోండి','अपने स्तोत्र चुनें'))+'</b><em>'+(l.length?tot()+' '+T('min','నిమి.','मिनट')+' · '+T('Change','మార్చండి','बदलें'):'')+' ›</em></button>'+(l.length?'<button class="g" data-m62="'+(go?'run':'first')+'" aria-label="'+T('Start my daily chanting','నా నిత్య పఠనం మొదలు','मेरा नित्य पाठ शुरू करें')+'"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z" fill="currentColor"/></svg></button>':'')+'</section>'}
 var hb=Y.HM.d30,MO=0;Y.HM.d30=function(){var h=hb.apply(this,arguments);if(!h||Q.sec()||h.indexOf('op55')>=0)return h;var i=h.indexOf('<section class="lc57');if(i<0)i=h.indexOf('<div class="ms55');var j=h.indexOf('<div class="ms55'),g=h.indexOf('<div class="g55'),e=h.indexOf('<button class="ar55');if(i<0||g<0||e<0)return h;
  var box=function(at,im,t,s){return '<button '+at+'><img src="'+im+'" alt=""><span><b>'+t+'</b><small>'+s+'</small></span></button>'};
  return h.slice(0,i)+W.pr56('card')+daily()+'<div class="bx62">'
   +box('data-m56="o:vsn"',P+'dhyanam.jpg',T('Sahasranamam','సహస్రనామం','सहस्रनाम'),T('Learn, chant, know','నేర్చుకోండి, పఠించండి','सीखें, पाठ करें'))+box('data-m54="s:pa"',B+'pa.webp',T('Parayanam','పారాయణం','पारायण'),T('Start to end','మొదలు నుండి చివరి వరకు','आरंभ से अंत'))
   +box('data-m54="s:st"',B+'st.webp',T('Other stotras','ఇతర స్తోత్రాలు','अन्य स्तोत्र'),T('Chalisa, Tiruppāvai…','చాలీసా, తిరుప్పావై…','चालीसा, तिरुप्पावै…'))+(X.sw()?box('data-act="ownp" data-v="sw"',B+'sw.webp',T('Swadhyayam','స్వాధ్యాయం','स्वाध्याय'),swMin(tdy())+' / '+swGoal()+' '+T('min today','నిమి. ఈరోజు','मिनट आज')):box('data-m54="s:sa"',B+'sa.webp',T('Satsang','సత్సంగం','सत्संग'),T('Chant together','కలిసి పఠించండి','साथ में पाठ')))+'</div>'
   +'<details class="mo62"'+(MO?' open':'')+'><summary data-m62="more"><b>'+T('More','ఇంకా','और')+'</b><small>'+T('My week, prayers, satsang, stories, books','నా వారం, ప్రార్థనలు, సత్సంగం, కథలు, పుస్తకాలు','मेरा हफ़्ता, प्रार्थना, सत्संग, कथाएँ, पुस्तकें')+'</small></summary>'+(j>0?h.slice(j,g).replace(/<div class="ex55">[\s\S]*$/,''):'')+h.slice(g,e)+'</details>'+h.slice(e)};

 /* ---- Practice: today first, three helpers, the rest folded ---- */
 var pm=PG.pm,PM=0;PG.pm=function(){if(!me())return pm();var A=S.learned.length;return {nt:1,L:[],h:W.pr56('card')
   +row('data-act="ht" data-v="prac"',K.rev,T('Practise any verse','ఏ శ్లోకమైనా సాధన','किसी भी श्लोक का अभ्यास'),T('Pick a verse, or mark what you know.','శ్లోకం ఎంచుకోండి, లేదా వచ్చినవి గుర్తించండి.','श्लोक चुनें, या जो आता है चिह्नित करें।'))
   +row('data-m54="s:rm"',K.mean,T('Remember it easily','సులభంగా గుర్తుంచుకోండి','आसानी से याद रखें'),T('Hide the words little by little.','పదాలు కొద్దికొద్దిగా దాచండి.','शब्द धीरे-धीरे छिपाएँ।'))
   +(A?row('data-act="plstart"',K.chant,T('Listen to all I know','నాకు వచ్చినవన్నీ వినండి','सीखे हुए सब सुनें'),T('Good while walking or cooking.','నడుస్తూ, వంట చేస్తూ వినవచ్చు.','चलते या खाना बनाते समय अच्छा।')):'')
   +'<details class="mo62"'+(PM?' open':'')+'><summary data-m62="pmore"><b>'+T('More','ఇంకా','और')+'</b><small>'+T('Weekly recap, my recordings, level','వారపు రివిజన్, రికార్డింగ్‌లు, స్థాయి','साप्ताहिक दोहराव, रिकॉर्डिंग, स्तर')+'</small></summary><div class="lv62"><b>'+T('Practice level','సాధన స్థాయి','अभ्यास स्तर')+'</b>'+lvlChip()+'</div>'
   +(A?row('data-act="recap"',K.cal,T('Weekly recap','వారపు రివిజన్','साप्ताहिक दोहराव'),T('This week’s verses, one after another.','ఈ వారం శ్లోకాలు, ఒకదాని తర్వాత ఒకటి.','इस हफ़्ते के श्लोक, एक के बाद एक।')):'')+row('data-m57="recs"',K.play,T('My recordings','నా రికార్డింగ్‌లు','मेरी रिकॉर्डिंग'),T('Hear yourself beside the guide.','మీ గొంతును గైడ్‌తో పోల్చి వినండి.','अपनी आवाज़ गाइड के साथ सुनें।'))+'<button class="lk56" data-m57="old">'+T('Open the earlier practice screen','పాత సాధన స్క్రీన్ తెరవండి','पुरानी अभ्यास स्क्रीन खोलें')+' ›</button></details>'}};

 /* ---- every list: boxes, big pictures or list ---- */
 var VI={'':'<path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/>',b:'<path d="M4 4h16v10H4zM4 17h16M4 20h9"/>',l:'<path d="M9 6h11M9 12h11M9 18h11M4 6h1M4 12h1M4 18h1"/>'};
 function vw(){var c=S.lt54||'';return '<div class="vw62" role="group" aria-label="'+T('View','చూపు','दृश्य')+'">'+[['',T('Boxes','పెట్టెలు','डिब्बे')],['b',T('Big pictures','పెద్ద చిత్రాలు','बड़े चित्र')],['l',T('List','జాబితా','सूची')]].map(function(x){return '<button data-m62="vw:'+x[0]+'" aria-pressed="'+(c===x[0])+'" aria-label="'+x[1]+'"><svg viewBox="0 0 24 24" aria-hidden="true">'+VI[x[0]]+'</svg></button>'}).join('')+'</div>'}
 function rows(h){return h.replace(/(?:<button class="r56(?: [a-z]+)?" [^>]*><img [\s\S]*?<\/button>){2,}/g,function(m){return '<div class="rw62 v'+(S.lt54||'')+'">'+m+'</div>'})}
 var hq=Y.HM.d30;Y.HM.d30=function(){var s=Q.sec(),h=hq.apply(this,arguments);if(!h||!s)return h;var z=rows(h),two=z!==h,L=/data-m54="lt"/.test(h);if(!two&&!L)return h;if(S.lt54==='b')z=z.replace(/img\/ico\/andal\.webp/g,'img/tp3/p0b.webp').replace(/img\/ico\/narayana\.webp/g,'img/nk/v0.webp').replace(/img\/ico\/lakshmi\.webp/g,'img/lk/v0.webp').replace(/img\/deity\/hanuman\.jpg/g,'img/hc/c1.webp').replace(/img\/home\/b-vs\.webp/g,P+'dhyanam.jpg');h=z.replace(/<button[^>]*data-m54="lt"[\s\S]*?<\/button>/,'').replace(/class="g55 /g,'class="g55 v62'+(S.lt54||'')+' ');var i=h.indexOf('<p class="hp54">'),e=i<0?-1:h.indexOf('</p>',i)+4;return e>4?h.slice(0,e)+vw()+h.slice(e):h};

 /* ---- taps ---- */
 W.addEventListener('click',function(e){var t=e.target;if(!t.closest)return;if(t.closest('[data-act=fcdonex]')&&RUN&&cur()==='vsn'){setTimeout(next,250);return}
  if(RUN&&t.closest('#b20tp .t20-x')&&e.isTrusted)RUN=0;
  var b=t.closest('[data-m62]');if(!b)return;e.preventDefault();e.stopPropagation();var a=b.getAttribute('data-m62').split(':'),q=DQ(),l=q.l,v=a[1];
  switch(a[0]){
   case 'whole':H.shut();X.act('paray');break;case 'any':H.shut();X.act('ht','prac');scrollTo(0,0);break;
   case 'shut':RUN=0;rdr();bar();break;case 'skip':rdr();next();break;
   case 'first':q.i=0;q.f=0;run();break;case 'run':rdr();run();break;case 'stop':RUN=0;cardX();rdr();render();break;case 'fin':cardX();rdr();H.sec('');break;
   case 'up':v=+v;if(l[v]&&v>0){var x=l[v-1];l[v-1]=l[v];l[v]=x}q.i=0;q.f=0;H.re();break;case 'rm':l.splice(+v,1);q.i=0;q.f=0;H.re();break;case 'ad':l.push(v);q.i=0;q.f=0;H.re();break;case 'sp':S.sp20=v||'';H.re();break;
   case 'more':MO=MO?0:1;b.parentNode.open=!!MO;break;case 'pmore':PM=PM?0:1;b.parentNode.open=!!PM;break;
   case 'vw':S.lt54=v||'';H.re();break}},true);
 var c=D.createElement('style');c.id='b662css';c.textContent=__CSS__;D.head.appendChild(c);
 if(on())try{render(1)}catch(e){}
})();
