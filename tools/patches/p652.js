/* ===== b652 ===== */
/* b652 (25 Dec 2026). Owner: "do we ask people initially what they are here for, and show the app accordingly? Not everyone has Swadhyayam. Show me a few styles after 13, not much clutter".
   One question (S.wy52 = what they chose, in the order they tapped), then a Home that shows only that. Homes d14 one card, d15 picture cards, d16 one at a time, d17 lotus.
   l learn, c chant, p daily prayers, r meanings and stories, g satsang, s Swadhyayam (only where it already shows: students). Nothing is locked: "Everything in the app" opens the whole list.
   S.vw52 'any' = the test switch "see it as someone who is not a student". Progress, streak and revision are not touched; S.wy52 is used by these four Homes only.
   New purpose = one more entry in IT and in ORD. No entry without something behind it (seva waits for the guru). */
(function(){
 var W=window,Y=W.x51;if(!Y)return;var HM=Y.HM,X=Y.X,T=t34,esc=Y.esc,ASK=false,SEL=null,TB=null,sw0=X.sw;
 function mine(){return /^d1[4-7]$/.test(S.nh36||'')}
 X.sw=function(){return mine()&&S.vw52==='any'?false:sw0()};
 function p52(k){return (S.op52||{})[k]===tdy()}
 var IT={
 l:{i:'lotus',c:'#0b6e6b',p:['img/story/dhruva.jpg','55% 40%'],n:function(){return T('Learn','నేర్చుకో','सीखें')},q:function(){return [T('Learn a stotra','స్తోత్రం నేర్చుకోవాలి','स्तोत्र सीखना'),T('Verse by verse, with the guide','శ్లోకం శ్లోకంగా, గైడ్‌తో','एक-एक श्लोक, गाइड के साथ')]},
  g:function(){var h=X.done(),n=Y.pv().n,v=h&&n.length?n[0]:todayV()||1,i=Y.info();return {t:Y.open50(v)||i.t,s:esc(i.o.nm)+' · '+Y.vno(v),a:h&&!n.length?'data-h43="feel"':'data-act="start"',b:!h?T('Begin · '+Y.mins()+' min','మొదలు · '+Y.mins()+' నిమి.','शुरू करें · '+Y.mins()+' मिनट'):n.length?T('Learn more','ఇంకా నేర్చుకోండి','और सीखें'):T('Feel the verse','శ్లోకాన్ని అనుభవించండి','श्लोक को महसूस करें'),d:h}}},
 c:{i:'mala',c:'#b4480f',p:['img/story/dhyanam.jpg','50% 35%'],n:function(){return T('Chant','పఠనం','पाठ')},q:function(){return [T('Chant every day','రోజూ పఠించాలి','रोज़ पाठ करना'),T('Read and chant along','చూస్తూ కలిసి పఠించండి','देखकर साथ में पाठ')]},
  g:function(){var d=!!X.day().c;return {t:esc(Y.info().o.nm),s:T('Chant along, whole or a part','మొత్తం లేదా కొంత, కలిసి పఠించండి','पूरा या एक भाग, साथ में'),a:'data-h36="c"',b:d?T('Chant again','మళ్ళీ పఠించండి','फिर पाठ करें'):T('Chant along','కలిసి పఠించండి','साथ में पाठ करें'),d:d,x:Y.cd()}}},
 p:{i:'lamp',c:'#a87408',p:['img/story/shabari.jpg','50% 45%'],n:function(){return T('Prayers','ప్రార్థనలు','प्रार्थना')},q:function(){return [T('Daily prayers','నిత్య ప్రార్థనలు','नित्य प्रार्थना'),T('A few quiet minutes','కొన్ని ప్రశాంత నిమిషాలు','कुछ शांत मिनट')]},
  g:function(){return {t:T('Daily prayers','నిత్య ప్రార్థనలు','नित्य प्रार्थना'),s:T('Opening prayers and today’s name','ప్రారంభ ప్రార్థనలు, నేటి నామం','आरंभ की प्रार्थनाएँ और आज का नाम'),a:'data-h43="dp" data-m52="p"',b:T('Open the prayers','ప్రార్థనలు తెరవండి','प्रार्थनाएँ खोलें'),d:p52('p')}}},
 r:{i:'read',c:'#1f5a9e',p:['img/story/narasimha.jpg','50% 35%'],n:function(){return T('Read','చదువు','पढ़ें')},q:function(){return [T('Meanings and stories','భావాలు, కథలు','अर्थ और कथाएँ'),T('Know the Lord’s names','భగవంతుని నామాలు తెలుసుకోండి','भगवान के नाम जानें')]},
  g:function(){var o=Y.one(todayV()||1);return {t:T('Meanings and stories','భావాలు, కథలు','अर्थ और कथाएँ'),s:esc(o)||T('Know the Lord’s names','భగవంతుని నామాలు తెలుసుకోండి','भगवान के नाम जानें'),a:'data-h43="rd" data-m52="r"',b:T('Read','చదవండి','पढ़ें'),d:p52('r')}}},
 g:{i:'ppl',c:'#a32652',p:['img/story/govardhana.jpg','50% 50%'],n:function(){return T('Satsang','సత్సంగం','सत्संग')},q:function(){return [T('Satsang','సత్సంగం','सत्संग'),T('Chant together with others','అందరితో కలిసి పఠించండి','सबके साथ मिलकर पाठ')]},
  g:function(){var g=Y.st45();return {t:T('Satsang','సత్సంగం','सत्संग'),s:esc(g.t)||T('Chant together with others','అందరితో కలిసి పఠించండి','सबके साथ मिलकर पाठ'),a:'data-act="ht" data-v="sat"',b:T('See the satsang','సత్సంగం చూడండి','सत्संग देखें'),d:0,w:!g.on,on:g.on}}},
 s:{i:'ear',c:'#5a3f9e',p:['img/story/sudama.jpg','60% 40%'],n:function(){return T('Swadhyayam','స్వాధ్యాయం','स्वाध्याय')},q:function(){return [T('Swadhyayam','స్వాధ్యాయం','स्वाध्याय'),T('The guru’s classes','గురువుగారి తరగతులు','गुरुजी की कक्षाएँ')]},
  g:function(){var m=swMin(tdy()),g=swGoal();return {t:T('Swadhyayam','స్వాధ్యాయం','स्वाध्याय'),s:m+' / '+g+' '+T('min today','నిమి. ఈరోజు','मिनट आज'),a:'data-act="ownp" data-v="sw"',b:T('Listen to the class','క్లాస్ వినండి','कक्षा सुनें'),d:m>=g}}}};
 function ord(){return ['l','c','p','r','g'].concat(X.sw()?['s']:[])}
 function chosen(){var O=ord(),a=(S.wy52||[]).filter(function(k){return O.indexOf(k)>=0});return a.length?a:['l','c']}
 function next(A){var g=A.filter(function(k){return k==='g'&&IT.g.g().on})[0];return g||A.filter(function(k){var x=IT[k].g();return !x.d&&!x.w})[0]||null}
 function ic(k){return Y.IC[IT[k].i]}
 function im(k,c){return '<img class="'+(c||'')+'" src="'+IT[k].p[0]+'" alt="" style="object-position:'+IT[k].p[1]+'">'}
 function offered(){return T('Today’s sadhana is offered 🙏','ఈరోజు సాధన సమర్పితం 🙏','आज की साधना अर्पित 🙏')}
 function foot(){return '<div class="ft52"><button data-m52="all">'+T('Everything in the app','యాప్‌లో ఉన్నవన్నీ','ऐप में सब कुछ')+'</button><button data-m52="ask">'+T('Change my choices','నా ఎంపికలు మార్చండి','मेरे चुनाव बदलें')+'</button></div>'+(sw0()&&S.try36!=='off'?'<div class="vw52"><span>'+T('Test: see it as','పరీక్ష: ఇలా చూడండి','जाँच: ऐसे देखें')+'</span><button data-m52="vw:any" aria-pressed="'+(S.vw52==='any')+'">'+T('Anyone','ఎవరైనా','कोई भी')+'</button><button data-m52="vw:" aria-pressed="'+(S.vw52!=='any')+'">'+T('Student','శిష్యులు','शिष्य')+'</button></div>':'')}
 function top(){return '<div class="tb52"><button data-act="sdo">🔥 '+streak()+'</button><h2>'+Y.NS()+'</h2><button data-act="msopen" aria-label="'+T('Messages','సందేశాలు','संदेश')+'">🔔</button></div>'}
 /* the question */
 function ask(){var s=SEL||(SEL=(S.wy52||[]).slice());return '<div class="as52"><div class="om52"><img src="icon-512.png" alt=""></div><h2>'+T('What brings you here?','మీరు ఇక్కడికి దేని కోసం వచ్చారు?','आप यहाँ किसलिए आए हैं?')+'</h2><p>'+T('Choose one or more. The first one you tap comes first.','ఒకటి లేదా ఎక్కువ ఎంచుకోండి. మొదట నొక్కినది ముందు వస్తుంది.','एक या अधिक चुनें। जिसे पहले दबाएँगे, वह पहले आएगा।')+'</p><div class="gr52">'+ord().map(function(k){var j=s.indexOf(k),q=IT[k].q();return '<button data-m52="tg:'+k+'" aria-pressed="'+(j>=0)+'" style="--t:'+IT[k].c+'">'+im(k)+'<em>'+(j>=0?j+1:'')+'</em><span><b>'+q[0]+'</b></span></button>'}).join('')+'</div><button class="B43" data-m52="ok"'+(s.length?'':' disabled')+'>'+T('Continue','కొనసాగించండి','आगे बढ़ें')+'</button><button class="ns52" data-m52="skip">'+T('Not sure? Begin with a verse','తెలియదా? ఒక శ్లోకంతో మొదలుపెట్టండి','पता नहीं? एक श्लोक से शुरू करें')+'</button></div>'}
 function wrap(f){return function(){if(ASK||!S.wy52||!S.wy52.length)return ask();return f(chosen())}}
 function rows(A){return A.length?'<div class="ro52">'+A.map(function(k){var x=IT[k].g();return '<button '+x.a+' style="--t:'+IT[k].c+'"'+(x.d?' class="d"':'')+'><i>'+(x.d?'✓':ic(k))+'</i><span><b>'+IT[k].q()[0]+'</b><small>'+x.s+'</small></span><u>›</u></button>'}).join('')+'</div>':''}
 function card(k,done){var x=IT[k].g();return '<div class="cd52" style="--t:'+IT[k].c+'"><small>'+(done?offered():IT[k].q()[0])+'</small><h3>'+x.t+'</h3><p>'+x.s+'</p><button class="B43" '+x.a+'>▶ '+x.b+'</button>'+(x.d?'':x.x||'')+'</div>'}
 HM.d14=wrap(function(A){var n=next(A),k=n||A[0];return Y.ban51()+card(k,!n)+rows(A.filter(function(q){return q!==k}))+foot()});
 HM.d15=wrap(function(A){var n=next(A)||A[0];return top()+'<div class="pc52'+(A.length>3?' m':'')+'">'+A.map(function(k){var x=IT[k].g();return '<button '+x.a+' class="'+(k===n?'n':'')+'" style="--t:'+IT[k].c+'">'+im(k)+'<span><small>'+IT[k].q()[0]+(x.d?' ✓':'')+'</small><b>'+(k==='l'||k==='c'?x.t:x.s)+'</b></span><em>'+(k===n?'▶ '+x.b:'▶')+'</em></button>'}).join('')+'</div>'+foot()});
 HM.d16=wrap(function(A){if(!TB||A.indexOf(TB)<0)TB=next(A)||A[0];var k=TB,x=IT[k].g();return top()+(A.length>1?'<div class="ch52" role="tablist">'+A.map(function(q){return '<button role="tab" data-m52="tb:'+q+'" aria-selected="'+(q===k)+'" style="--t:'+IT[q].c+'">'+(IT[q].g().d?'✓ ':'')+IT[q].n()+'</button>'}).join('')+'</div>':'')+'<div class="on52" style="--t:'+IT[k].c+'">'+im(k)+'<div><h3>'+x.t+'</h3><p>'+x.s+'</p><button class="B43" '+x.a+'>▶ '+x.b+'</button>'+(x.d?'':x.x||'')+'</div></div>'+foot()});
 HM.d17=wrap(function(A){var n=next(A),k=n||A[0],N=A.length,x=IT[k].g(),pt='';for(var i=0;i<16;i++)pt+='<path transform="rotate('+i*22.5+' 100 100)" d="M100 100C84 70 86 36 100 12c14 24 16 58 0 88z"/>';
  return top()+'<div class="lo52"><svg viewBox="0 0 200 200" aria-hidden="true">'+pt+'</svg><img src="icon-512.png" alt="">'+A.map(function(q,i){var a=(N===1?90:N===2?i*180+180:-90+i*360/N)*Math.PI/180;return '<button '+IT[q].g().a+' class="'+(q===n?'n':'')+(IT[q].g().d?' d':'')+'" style="--t:'+IT[q].c+';left:'+(50+37*Math.cos(a)).toFixed(1)+'%;top:'+(50+37*Math.sin(a)).toFixed(1)+'%"><i>'+(IT[q].g().d?'✓':ic(q))+'</i><b>'+IT[q].n()+'</b></button>'}).join('')+'</div>'+'<div class="lt52" style="--t:'+IT[k].c+'"><small>'+(n?T('Now','ఇప్పుడు','अभी')+' · '+IT[k].q()[0]:offered())+'</small><h3>'+x.t+'</h3><button class="B43" '+x.a+'>▶ '+x.b+'</button>'+(x.d?'':x.x||'')+'</div>'+foot()});
 function all(on){var o=document.getElementById('sh52');if(o)o.remove();if(!on)return;o=document.createElement('div');o.id='sh52';o.className='notr';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.innerHTML='<div class="p"><div class="h"><b>'+T('Everything in the app','యాప్‌లో ఉన్నవన్నీ','ऐप में सब कुछ')+'</b><button data-m52="allx" aria-label="'+T('Close','మూసివేయండి','बंद करें')+'">✕</button></div><div class="g">'+Y.BX().map(function(b){return '<button '+b.a+' style="--t:'+b.c+'"><i>'+Y.IC[b.i]+'</i><b>'+b.t+'</b></button>'}).join('')+'</div></div>';document.body.appendChild(o)}
 /* taps: everything in these Homes is an existing action; data-m52 are the few of its own */
 W.addEventListener('click',function(e){var t=e.target;if(!t.closest)return;if(t.id==='sh52')return all(0);var b=t.closest('[data-m52]');
  if(!b){var c=t.closest('#sh52 button');if(c)setTimeout(function(){all(0)},0);return}
  var a=b.getAttribute('data-m52').split(':');
  if(a[0]==='p'||a[0]==='r'){S.op52=S.op52||{};S.op52[a[0]]=tdy();sv();return}
  e.preventDefault();e.stopPropagation();
  if(a[0]==='all')return all(1);if(a[0]==='allx')return all(0);
  if(a[0]==='ask'){ASK=true;SEL=null}
  else if(a[0]==='tg'){var i=SEL.indexOf(a[1]);if(i>=0)SEL.splice(i,1);else SEL.push(a[1]);render();return}
  else if(a[0]==='ok'){if(!SEL||!SEL.length)return;S.wy52=SEL;SEL=null;ASK=false;TB=null}
  else if(a[0]==='skip'){S.wy52=['l'];SEL=null;ASK=false;TB=null}
  else if(a[0]==='tb'){TB=a[1];render();return}
  else if(a[0]==='vw'){S.vw52=a[1];TB=null}
  sv();render(1);scrollTo(0,0)},true);
 document.addEventListener('keydown',function(e){if(e.key==='Escape')all(0)});
 /* someone who does not learn has no use for the Revise tab */
 var af=W.af43;W.af43=function(on){var r=af.apply(this,arguments),de=document.documentElement,q=on&&mine()&&(!S.wy52||ASK);de.toggleAttribute('data-ask52',!!q);if(mine()&&S.wy52&&chosen().indexOf('l')<0)de.setAttribute('data-nl52','');else de.removeAttribute('data-nl52');return r};
 var c=document.createElement('style');c.id='b652css';c.textContent=__RCSS__+__CSS__;document.head.appendChild(c);
 if(W.b20Re&&document.getElementById('b20tp'))b20Re();
 if(mine())try{render(1)}catch(e){}
})();
