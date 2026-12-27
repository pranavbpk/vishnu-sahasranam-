
/* ===== b663 ===== */
/* b663 (27 Dec 2026). Simple Home only: the six-step path is replaced by three plain choices (Learn, Chant the whole, Meaning) on every stotra page,
   and the step icons leave the learning card. The other Homes keep the path. Nothing saved changes. */
(function(){
 var W=window,H=W.x56;if(!H)return;var T=t34,Y=W.x51,X=Y.X,Q=W.x54,PG=Q&&Q.PG;if(!PG)return;
 function me(){return S.nh36==='d30'}
 W.st62=function(){return ''};
 var sk=PG.sk;PG.sk=function(){var g=sk();if(!me())return g;
  var k=H.sk(),i=g.h.indexOf('<p class="hp54">'),n=X.pg(k),c=H.o(k).c,d=H.dueN(k),cur=fam34()===k,all=n>=c,fin=cur&&X.done(),pr=k==='vsn'?(S.parc||0):(((S.pt57||{})[k]||{}).p||0),K=H.K;if(i<0)return g;
  var row=function(a,ic,t,s){return '<button class="c63" '+a+'><i>'+ic+'</i><span><b>'+t+'</b><small>'+s+'</small></span><u>›</u></button>'};
  g.h=g.h.slice(0,i)
   +'<section class="l63"><div><i>'+K.learn+'</i><span><b>'+T('Learn','నేర్చుకోండి','सीखें')+'</b><small>'+(all?T('You know every verse. Keep them fresh.','అన్ని శ్లోకాలూ వచ్చు. మర్చిపోకుండా చెప్పండి.','हर श्लोक आता है। दोहराते रहें।'):T('Repeat after the guide. The app shows what comes next.','గైడ్ చెప్పింది తిరిగి చెప్పండి. తర్వాత ఏమిటో యాప్ చూపిస్తుంది.','गाइड के बाद दोहराएँ। आगे क्या है, ऐप दिखाता है।'))+'</small></span></div>'
   +'<button class="go63" '+(cur?'data-act="start"':'data-m56="l:'+k+'"')+'>▶ '+(fin?T('Learn more','ఇంకా నేర్చుకోండి','और सीखें'):T('Begin','మొదలు','शुरू करें'))+(cur?' · '+Y.mins()+' '+T('min','నిమి.','मिनट'):'')+'</button>'
   +(d?'<button class="r63" data-m56="r:'+k+'">'+d+' '+T('to revise today','ఈరోజు రివిజన్','आज दोहराने हैं')+' ›</button>':'')+'</section>'
   +row('data-m57="hc:'+k+'"',K.lamp,T('Chant the whole','మొత్తం పఠించండి','पूरा पाठ करें'),T('Listen, read or offer a parayanam.','వినండి, చదవండి, లేదా పారాయణం చేయండి.','सुनें, पढ़ें या पारायण करें।')+(pr?' '+T('Offered ','సమర్పించినవి ','अर्पित ')+pr+'×':''))
   +row('data-m56="m:'+k+'"',K.mean,T('Meaning','భావం','अर्थ'),T('Read it any time.','ఎప్పుడైనా చదవండి.','कभी भी पढ़ें।'))
   +(cur?'<button class="lk56" data-m54="s:rm">'+T('Remember it easily','సులభంగా గుర్తుంచుకోండి','आसानी से याद रखें')+' ›</button>':'');
  return g};
 var c=document.createElement('style');c.id='b663css';c.textContent=__CSS__;document.head.appendChild(c);
 if(H.on())try{render(1)}catch(e){}
})();
