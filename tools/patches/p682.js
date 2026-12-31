
<script>
/* ===== b682 (31 Dec 2026). Only the four new styles. No new data.
   Today: a folded line says what it is (small act, name of Narayana). Our acharyas: the lesson for us is shown under the story.
   Practice: one strip on top, how a verse becomes yours: learn, revise, by heart, with the person's own numbers. It opens the page that explains each step (the same page as "Each new verse goes like this"). ===== */
(function(){
 var W=window,Q=W.x54,Z=W.x67,D=document,h7=W.h674;if(!W.b676||!W.hid77)return;var T=t34,st=Z.st,$=h7.$,el=h7.el,s6=Z.s6;
 var t0=W.td74;W.td74=function(){var h=t0.apply(this,arguments);if(!st())return h;var b=el(h),s=$('.t77',b);if(!s)return h;
  var o=$('.of.d small',s);if(o)o.innerHTML='<b>'+T('Today’s small act','ఈరోజు చిన్న పని','आज का छोटा काम')+'</b> · ✓ '+T('offered','సమర్పించారు','अर्पित');
  var q=$('.qz.f78 .ql78',s);if(q){var i=$('i',q),x=$('span',q),ok=S.qz74&&S.qz74.p;i.innerHTML=s6('cak');x.insertAdjacentHTML('afterbegin','<small><b>'+T('Know a name of Nārāyaṇa','నారాయణ నామం తెలుసుకోండి','नारायण का एक नाम जानें')+'</b> · ✓</small>')}
  return b.innerHTML};

 /* learn, revise, by heart */
 function cnt(){var L=S.learned||[],R=S.rev||{},r=L.filter(function(n){return R[n]}).length;return {r:r,h:L.length-r}}
 function strip(){var c=cnt(),A=[['bud',T('Learn','నేర్చుకోండి','सीखें'),T('Listen, say it back, record','వినండి, తిరిగి చెప్పండి, రికార్డ్','सुनें, दोहराएँ, रिकॉर्ड करें'),T('6 min a verse','శ్లోకానికి 6 ని.','6 मि. प्रति श्लोक')],['mal',T('Revise','రివిజన్','दोहराएँ'),T('Again after 1, 3 and 7 days','1, 3, 7 రోజులకు మళ్ళీ','1, 3, 7 दिन बाद फिर'),c.r?T(c.r+' coming back',c.r+' మళ్ళీ వస్తాయి',c.r+' लौटेंगे'):T('2 min a verse','శ్లోకానికి 2 ని.','2 मि. प्रति श्लोक')],['lot',T('By heart','కంఠస్థం','कंठस्थ'),T('It stays with you for life','జీవితమంతా మీతోనే','जीवन भर आपके साथ'),c.h?T(c.h+(c.h===1?' verse':' verses')+' yours',c.h+' మీవి',c.h+' आपके'):T('Your first is near','మొదటిది దగ్గరలో','पहला पास है')]];
  return '<button class="jy82" data-m67="lh"><span class="t">'+T('How a verse becomes yours','శ్లోకం మీది ఎలా అవుతుంది','श्लोक आपका कैसे बनता है')+' <u>?</u></span><span class="g">'+A.map(function(x,i){return '<span class="s'+i+'"><i>'+s6(x[0])+'</i><b>'+x[1]+'</b><small>'+x[2]+'</small><em>'+x[3]+'</em></span>'}).join('')+'</span></button>'}
 W.jy82=strip;
 var pr=W.pr68;W.pr68=function(){var o=pr.apply(this,arguments);if(!st())return o;return strip()+o};
 /* the page it opens: revision and by heart are steps too */
 W.addEventListener('click',function(e){if(!st()||!e.target.closest||!e.target.closest('[data-m67=lh]'))return;setTimeout(function(){var b=$('#sh56 .lh67');if(!b||$('.x82',b))return;var h=$('h2',b),ps=b.querySelectorAll('p'),p=ps[ps.length-1],ol=$('ol',b);if(h)h.textContent=T('How a verse becomes yours','శ్లోకం మీది ఎలా అవుతుంది','श्लोक आपका कैसे बनता है');if(ps[0]&&ps.length>1)ps[0].insertAdjacentHTML('afterend','<h3 class="x82">1. '+T('Learn it','నేర్చుకోండి','सीखें')+'</h3>');if(p&&ps.length>1)p.outerHTML='<h3 class="x82">2. '+T('Revise it','రివిజన్ చేయండి','दोहराएँ')+'</h3><p>'+T('It comes back after 1, 3 and 7 days. The guide chants it, you chant it back from memory. “Good” moves it on. “Not yet” brings it again tomorrow.','1, 3, 7 రోజులకు మళ్ళీ వస్తుంది. గైడ్ పఠిస్తారు, మీరు గుర్తుతో తిరిగి చెప్పండి. “బాగుంది” అంటే ముందుకు. “ఇంకా లేదు” అంటే రేపు మళ్ళీ.','1, 3 और 7 दिन बाद लौटता है। गाइड पाठ करते हैं, आप याद से दोहराएँ। “अच्छा” से आगे बढ़ता है। “अभी नहीं” से कल फिर आता है।')+'</p><h3 class="x82">3. '+T('By heart','కంఠస్థం','कंठस्थ')+'</h3><p>'+T('Now it is yours. Chant it in parayanam, with or without the book.','ఇప్పుడు అది మీది. పారాయణంలో పుస్తకంతో, లేకుండా పఠించండి.','अब यह आपका है। पारायण में पुस्तक के साथ या बिना पाठ करें।')+'</p>'},0)},true);
 var c=W.c82=D.createElement('style');c.id='b682css';c.textContent=__CSS__;D.head.appendChild(c);
 try{render(1)}catch(e){console.log('b682',e)}
})();
</script>
