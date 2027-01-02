/* b699 (2 Jan 2027): Pranav's list after testing build 698.
   Trying the app as a new person is now a real new start: a copy is kept, everything begins empty, "Back to mine" puts all back. Before, his own stotra, resume place and finished day showed through. */
(function(){
 var W=window,D=document,A8=W.act86,H=W.x56,K9=W.b669,Z=W.x67;if(!A8||!H||!K9||!Z)return;var T=t34,st=Z.st,$=function(q,o){return (o||D).querySelector(q)};
 A8.tr99=function(){if(!W.ENVP){H.say(T('Only in the test app','పరీక్ష యాప్‌లో మాత్రమే','केवल जाँच ऐप में'));return false}if(S.tr94)A8.f9('back');return A8.rs98('go')};
 /* sound: who still had the old first choice gets the new one, once */
 var g=S.bg86;if(g&&!g.d9){if(g.s==='tan'&&g.l===2&&String(g.p)==='1'&&!g.pa&&g.hf){g.l=1;g.pa=1}g.d9=1;sv()}
 /* Narayana Kavacham in or out of the lists */
 var r0=render;render=function(){try{nkSync();names()}catch(e){}return r0.apply(this,arguments)};nkSync();
 /* names of holy days and the small messages on Home, in Telugu and Hindi too */
 var NM={'Prabodhini Ekadashi':['ప్రబోధినీ ఏకాదశి','प्रबोधिनी एकादशी'],'Utpanna Ekadashi':['ఉత్పన్న ఏకాదశి','उत्पन्ना एकादशी'],'Vaikunta Ekadashi · Gita Jayanti':['వైకుంఠ ఏకాదశి · గీతా జయంతి','वैकुंठ एकादशी · गीता जयंती'],'Saphala Ekadashi':['సఫలా ఏకాదశి','सफला एकादशी'],'Monthly Sahasranama parayanam':['నెలవారీ సహస్రనామ పారాయణం','मासिक सहस्रनाम पारायण'],'Vishnu Sahasranama Parayanam':['విష్ణు సహస్రనామ పారాయణం','विष्णु सहस्रनाम पारायण'],
  'First verse learned':['మొదటి శ్లోకం నేర్చుకున్నారు','पहला श्लोक सीखा'],'3 verses learned':['3 శ్లోకాలు నేర్చుకున్నారు','3 श्लोक सीखे'],'5 verses learned':['5 శ్లోకాలు నేర్చుకున్నారు','5 श्लोक सीखे'],'10 verses learned':['10 శ్లోకాలు నేర్చుకున్నారు','10 श्लोक सीखे'],'A quarter of the way there':['పావు వంతు అయింది','एक चौथाई हो गया'],'Halfway through':['సగం అయింది','आधा हो गया'],'Three quarters done':['ముప్పావు వంతు అయింది','तीन चौथाई हो गया'],'3 days in a row':['వరుసగా 3 రోజులు','लगातार 3 दिन'],'A full week of practice':['ఒక వారం సాధన','पूरे सप्ताह का अभ्यास'],'Three weeks of steady practice':['మూడు వారాల సాధన','तीन सप्ताह का अभ्यास']};
 function tr(t){var z=NM[t];return z&&S.lang==='te'?z[0]:z&&S.lang==='hi'?z[1]:t}
 function names(){if(typeof SAT==='undefined'||!SAT)return;[['days','name'],['events','title'],['weekly','title']].forEach(function(x){(SAT[x[0]]||[]).forEach(function(d){if(d.o99===undefined)d.o99=d[x[1]];if(NM[d.o99])d[x[1]]=tr(d.o99)})})}
 var p0=W.tmPick;if(p0)W.tmPick=function(){var q=p0.apply(this,arguments);if(q&&q.t&&S.lang!=='en')Object.keys(NM).forEach(function(k){if(q.t.indexOf(k)>=0)q.t=q.t.replace(k,tr(k))});return q};
 /* small buttons under Begin */
 var PL='＋ '+'';
 W.rw99=function(one,sl,nx){var h=W.rd99?W.rd99():'',l=nx&&nx.id==='l'?'<button data-m86="av99">'+T('Choose verses','శ్లోకాలు ఎంచుకో','श्लोक चुनें')+'</button>':'';if(!h&&!one)return '';h=h||'<div class="tw99">'+l+'</div>';return one?h.replace(/<\/div>$/,'<button data-m74="pa:'+(sl||'m')+'">'+PL+T('Add','చేర్చు','जोड़ें')+'</button></div>'):h};
 /* any verse, learned or not, today or not: one touch begins it with the guide */
 A8.av99=function(){var nx=0;try{nx=+todayV()}catch(e){}H.sheet('<div class="b hs75 av99"><h2>'+T('Which verse?','ఏ శ్లోకం?','कौन-सा श्लोक?')+'</h2><p>'+W.x62.nm(fam34())+'. '+T('Touch one and the guide begins. Green: you have learned it.','ఒకటి తాకండి, గైడ్ మొదలుపెడతారు. ఆకుపచ్చ: మీరు నేర్చుకున్నవి.','एक छुएँ, गाइड शुरू करेंगे। हरा: आप सीख चुके हैं।')+'</p><div class="gr99">'+V.map(function(v){var l=S.learned.indexOf(v.n)>=0;return '<button data-m86="gv99:'+v.n+'" class="'+(l?'l':'')+(+v.n===nx&&!l?' n':'')+'" aria-label="'+T('Verse ','శ్లోకం ','श्लोक ')+v.n+(l?', '+T('learned','నేర్చుకున్నది','सीखा हुआ'):'')+'">'+v.n+'</button>'}).join('')+'</div></div>');return false};
 A8.gv99=function(n){H.shut();var b=D.createElement('button');b.hidden=true;b.setAttribute('data-act','gov');b.setAttribute('data-v',n);($('#app')||D.body).appendChild(b);b.click();return false};
 /* done for today, and a wish for more: the next verse, the next part, or any verse */
 W.mr99=function(A,dn){var L=A.filter(function(x){return x.id==='l'&&dn(x)})[0],C=A.filter(function(x){return x.id==='v'&&dn(x)})[0],am=C&&W.A97.get('v'),b='';
  if(L){b+='<button class="g" '+L.g+'>✨ '+W.nx76().replace(/^[^:]*: */,T('Learn ','నేర్చుకో: ','सीखें: '))+'</button>'}
  if(am&&am.a&&am.b<108){var n=am.b-am.a+1,a=am.b+1,z=Math.min(108,a+n-1);b+='<button class="g" data-m86="nx99:'+a+'.'+z+'">✨ '+T('Chant ','పఠించు: ','पाठ: ')+a+'–'+z+'</button>'}
  if(L)b+='<button data-m86="av99">'+T('Others','ఇతరాలు','अन्य')+' ›</button>';return b?'<div class="mr99"><p>'+T('Today’s is done. Want more now?','ఈరోజుది అయింది. ఇంకా కావాలా?','आज का हो गया। और चाहिए?')+'</p>'+b+'</div>':''};
 A8.nx99=function(v){var a=String(v).split('.');(S.am97||(S.am97={})).v={a:+a[0],b:+a[1],c:108};sv();W.b686.play1([{k:'f',n:1}]);return false};
 /* for Pranav only: the app as Swamy knows it, or the new one. The earlier style has its own App style buttons on You, so there is always a way back */
 function sty(){var y=$('#app .yo68');if(!OWN||$('#app .st99')||!y)return;var n=!!st();
  y.insertAdjacentHTML('afterbegin','<section class="st99"><b>'+T('Show the app as','యాప్ రూపం','ऐप का रूप')+'</b><div role="group"><button data-m86="ow99:0" aria-pressed="'+!n+'">'+T('Earlier, for Swamy','పాతది, స్వామికి','पुराना, स्वामी जी के लिए')+'</button><button data-m86="ow99:1" aria-pressed="'+n+'">'+T('New','కొత్తది','नया')+'</button></div><small>'+T('Only you see this. Your progress is the same in both.','ఇది మీకు మాత్రమే కనిపిస్తుంది. రెండింటిలో ప్రగతి ఒకటే.','यह केवल आपको दिखता है। प्रगति दोनों में एक ही है।')+'</small></section>')}
 A8.ow99=function(v){var b=D.createElement('button');b.hidden=true;b.setAttribute('data-m67','new:'+v);($('#app')||D.body).appendChild(b);b.click();b.remove();return false};
 var t0=0;new MutationObserver(function(){if(t0)return;t0=1;requestAnimationFrame(function(){t0=0;try{sty();bell()}catch(e){console.log('b699',e)}})}).observe(D.body,{childList:true,subtree:true});
 /* the bell: one clear way to close, one to put the messages away */
 function bell(){var b=$('#sh56 .bl70');if(!b||$('.cl99',b))return;var n=b.querySelectorAll('[data-m70^="bx:"][data-m70$=":n"]').length;
  b.insertAdjacentHTML('beforeend','<div class="cl99"><button class="go66" data-m56="x">'+T('Close','మూసివేయి','बंद करें')+'</button>'+(n?'<button class="mr66" data-m86="bc99">✓ '+T('I have read the messages','సందేశాలు చదివాను','संदेश पढ़ लिए')+'</button>':'')+'</div>')}
 A8.bc99=function(){for(var i=0;i<30;i++){var b=$('#sh56 [data-m70^="bx:"][data-m70$=":n"]');if(!b)break;b.click()}return false};
 try{render()}catch(e){console.log('b699',e)}
})();
