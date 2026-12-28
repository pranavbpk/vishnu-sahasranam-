
 /* ================= Home ================= */
 /* below Nitya Sadhana: a row of lotus petals with a gold line, the sheet grows out of it */
 W.pt70=function(){var o='',i,w=39,x;for(i=0;i<=10;i++){x=i*w;o+='<path class="b" d="M'+(x-w/2)+' 34C'+(x-w/2)+' 20 '+(x-8)+' 13 '+x+' 5C'+(x+8)+' 13 '+(x+w/2)+' 20 '+(x+w/2)+' 34z"/>'}for(i=0;i<10;i++){x=i*w+w/2;o+='<path class="f" d="M'+(x-w/2)+' 36C'+(x-w/2)+' 25 '+(x-7)+' 21 '+x+' 13C'+(x+7)+' 21 '+(x+w/2)+' 25 '+(x+w/2)+' 36z"/><path class="v" d="M'+x+' 20v12M'+(x-6)+' 27q2 3 2 7M'+(x+6)+' 27q-2 3-2 7"/><circle class="g" cx="'+x+'" cy="9.500" r="1.700"/>'}return '<svg class="sk pt70" viewBox="0 0 390 36" preserveAspectRatio="xMidYMax slice" aria-hidden="true">'+o+'</svg>'};
 /* listen with the phone put away: one tap starts it */
 W.hc70=function(){var a=K9.hf(),on=K9.run()[1]>=0,v=K9.vn().length,L=[],m=0;if(a.v&&v){L.push(T('Today’s verses','నేటి శ్లోకాలు','आज के श्लोक'));m+=K9.hfMin('v')}if(a.f){L.push(T('Sahasranamam','సహస్రనామం','सहस्रनाम'));m+=K9.hfMin('f')}if(a.j){L.push(T('Japam','జపం','जप'));m+=K9.hfMin('j')}if(a.z&&a.z<m)m=a.z;
  return '<section class="hc70'+(on?' on':'')+'"><button class="p" data-m69="'+(on?'fs':'fg')+'" aria-label="'+(on?T('Stop','ఆపు','रोकें'):T('Play','ప్లే','चलाएँ'))+'">'+(on?'❚❚':'▶')+'</button><button class="t" data-m54="s:hf"><b>'+(on?T('Playing. Lock the phone.','వస్తోంది. ఫోన్ లాక్ చేయండి.','चल रहा है। फ़ोन लॉक करें।'):T('Listen hands-free','ఫోన్ పక్కన పెట్టి వినండి','फ़ोन रखकर सुनें'))+'</b><small>'+(L.length?L.join(' + ')+' · '+mm(m):T('Choose what to play','ఏం వినాలో ఎంచుకోండి','क्या चलाना है चुनें'))+'</small></button><button class="c" data-m54="s:hf">'+T('Choose','ఎంచుకోండి','चुनें')+'</button></section>'};
 /* a new person first says how much time there is; the list is then made from it */
 W.st70=function(sp){if(Z.me()||sp.pl)return '';return '<section class="st70"><h4>🌱 '+T('How much time do you have each day?','రోజుకు ఎంత సమయం ఉంది?','रोज़ कितना समय है?')+'</h4><div>'+[['5',mm(5),T('Learn a verse','ఒక శ్లోకం నేర్చుకోండి','एक श्लोक सीखें')],['15',mm(15),T('Learn, and japam','నేర్చుకోవడం, జపం','सीखना और जप')],['30',mm(30),T('Learn, chant, japam','నేర్చుకోవడం, పఠనం, జపం','सीखना, पाठ, जप')]].map(function(x){return '<button data-m70="st:'+x[0]+'"><b>'+x[1]+'</b><small>'+x[2]+'</small></button>'}).join('')+'</div><button class="lk66" data-m70="st:0">'+T('I will choose myself','నేనే ఎంచుకుంటాను','मैं स्वयं चुनूँगा')+' ›</button></section>'};
 var g9=W.gm69;W.gm69=function(){return '<p class="td70">🎁 '+T('Gifts of the day: a word of the Lord, a story, the festival. Nothing to finish here.','ఈరోజు బహుమతులు: భగవంతుని మాట, కథ, పండుగ. ఇక్కడ పూర్తి చేయాల్సింది ఏదీ లేదు.','आज के उपहार: भगवान का वचन, कथा, पर्व। यहाँ कुछ पूरा नहीं करना।')+'</p>'+g9()};
 var tb=W.tb68;W.tb68=function(x){return tb(x).replace(/(data-m67="tb:me"[\s\S]*?<small>)([^<]*)/,function(_,a,b){return a+(b==='✓'?T('all done','అన్నీ అయ్యాయి','सब हो गया'):b.replace(' / ','/')+' '+T('done','అయ్యాయి','हो गए'))}).replace(/(data-m67="tb:to"[\s\S]*?<small>)[^<]*/,'$1'+T('gifts','బహుమతులు','उपहार')).replace(/(data-m67="tb:ex"[\s\S]*?<small>)[^<]*/,'$1'+T('explore','అన్వేషణ','खोजें'))};
 /* colours of the Home title, size of the cards, the saved look: in You */
 var TC=[['','#a01f3b',T('Maroon','మెరూన్','मरून')],['p','#146b8c',T('Peacock','నెమలి నీలం','मोरपंखी')],['g','#1f7048',T('Tulasi','తులసి','तुलसी')],['v','#5b2f9c',T('Violet','ఊదా','बैंगनी')],['s','#c2570f',T('Saffron','కాషాయం','केसरिया')],['n','#24317f',T('Night blue','రాత్రి నీలం','रात्रि नील')],['r','#b0336c',T('Lotus pink','పద్మ గులాబీ','कमल गुलाबी')]];
 function rw(t,s){return '<div class="rw68"><span>'+t+'</span>'+s+'</div>'}
 function sg(a,L,v,k){return '<div class="sg68 '+(k||'')+'">'+L.map(function(x){return '<button data-m70="'+a+':'+x[0]+'" aria-pressed="'+(String(v)===String(x[0]))+'"'+(x[2]?' aria-label="'+x[2]+'"':'')+'>'+x[1]+'</button>'}).join('')+'</div>'}
 var yo=W.yo68;W.yo68=function(){var h=yo(),o=(S.fd68||{}).look,x;if(o===undefined)o=1;if(!o)return h;x=rw(T('Title colour','శీర్షిక రంగు','शीर्षक का रंग'),sg('tc',TC.map(function(z){return [z[0],'<i style="background:'+z[1]+'"></i>',z[2]]}),S.tc70||'','tc'))+rw(T('Sadhana cards','సాధన కార్డులు','साधना कार्ड'),sg('cs',[['',T('Small','చిన్నవి','छोटे')],['b',T('Big','పెద్దవి','बड़े')]],S.cs70||''))+'<button class="ln68" data-m70="pearl"><i>'+s6('lot')+'</i><span><b>'+T('My saved look: Pearl with tabs','నా సేవ్ చేసిన రూపం: ముత్యం, ట్యాబ్‌లు','मेरा सहेजा रूप: मोती, टैब')+'</b><small>'+T('One tap brings it back','ఒక్క నొక్కుతో తిరిగి వస్తుంది','एक टैप से वापस')+'</small></span><u>›</u></button>';
  var i=h.indexOf(T('Home title','హోమ్ శీర్షిక','होम शीर्षक')),j=i<0?-1:h.indexOf('<div class="rw68">',i);return j<0?h:h.slice(0,j)+x+h.slice(j)};

 /* ---- after each drawing ---- */
 var NT=0;function late(){var s=st(),de=D.documentElement;['data-tc70','data-cs70'].forEach(function(a,i){var v=s?[S.tc70,S.cs70][i]||'':'';if(v)de.setAttribute(a,v);else de.removeAttribute(a)});hearts();if(PK)deco();
  var b=s&&$('#h36 [data-act="msopen"]');if(b){var n=bellN(),x=$('.n70',b);if(!n){if(x)x.remove()}else{if(!x){x=D.createElement('u');x.className='n70';b.appendChild(x)}x.textContent=n>9?'9+':n}}
  var f=s&&$('#h36 .fv56');if(f){var on=(S.fv56||[]).length+(S.fx70||[]).length;if(f.textContent!==(on?'♥':'♡'))f.textContent=on?'♥':'♡'}}
 var rn=render;render=function(){var r=rn.apply(this,arguments);try{late()}catch(e){console.log('b670',e)}return r};

 /* ================= taps ================= */
 W.addEventListener('click',function(e){var t=e.target;if(!t.closest)return;
  if(PK){var p=pickable().filter(function(q){return q.contains(t)})[0];if(p){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();var m=$('img',p),k=here()+'|'+selOf(p);[].forEach.call(p.querySelectorAll('.pk70'),function(z){z.remove()});var o={a:k,t:lab(p),i:m?m.getAttribute('src'):'',s:secN()};if(/m56="dd:/.test(k))o.g=1;togF(o);deco();return}if(t.closest('.hd54,.fth,.htabs')){PK=0;deco()}}
  if(st()&&t.closest('[data-act="msopen"]')){e.preventDefault();e.stopPropagation();bellS();return}
  if(t.closest('[data-act="bksave"]')){S.bk70=tdy();sv()}
  if(t.closest('#sh56 [data-c70]'))setTimeout(H.shut,0);
  var x=t.closest('[data-m70]');if(!x)return;e.preventDefault();e.stopPropagation();var a=x.getAttribute('data-m70').split(':'),v=a[1]===undefined?'':a[1],b;
  switch(a[0]){
   case 'au':if(AO){auOff();pill()}else auOn();break;case 'as':S.au70=Math.max(1,Math.min(5,(S.au70||2)+ +v));sv();pill();break;
   case 'bx':b=bs();if(a[2]==='n')b.news.push(v);else b.ids.push(v);sv();bellS();late();break;case 'bt':b=S.bl70||(S.bl70={});b[v]=show(v)?0:1;sv();bellS();late();break;
   case 'hd':H.shut();H.sec('sa');b=$('[data-m68="sv:h"]');if(b)b.click();break;
   case 'fh':heartS();break;case 'fp':b=here();H.shut();var w5=b.indexOf('sk:')===0?'data-m56="o:'+b.slice(3)+'"':'data-m54="s:'+b+'"',i5=(S.fv56||[]).indexOf(w5);if(i5>=0||b.indexOf('sk:')===0){S.fv56=S.fv56||[];if(i5>=0)S.fv56.splice(i5,1);else S.fv56.push(w5);H.say(i5>=0?T('Removed from favourites','ఇష్టమైనవి నుండి తీసేశాం','प्रिय से हटाया'):'♥ '+T('Added to favourites','ఇష్టమైనవిలో చేరింది','प्रिय में जोड़ा'));R();break}togF({a:b,t:secN(),i:($('#h36 .hd54 img')||$('#app > .fth img')||{getAttribute:function(){return ''}}).getAttribute('src'),s:''});R();break;case 'pk':H.shut();PK=1;deco();break;case 'pkx':PK=0;deco();hearts();break;
   case 'fg':b=togF({a:'go:'+v+':'+a[2],t:H.nm(v)+' · '+T('Verse ','శ్లోకం ','श्लोक ')+a[2],i:($('#b20tp .f35 img')||{getAttribute:function(){return ''}}).getAttribute('src'),s:(($('#b20tp .g69 b')||{}).textContent||'')});x.textContent=b?'♥':'♡';x.setAttribute('aria-pressed',b);break;
   case 'fs':b=togF({a:'vs:'+v,t:H.nm('vsn')+' · '+v,i:'img/mean/v'+('00'+v).slice(-3)+'.jpg',s:(V[vIdx(+v)]||{sa:['']}).sa[0].slice(0,40)});x.textContent=b?'♥':'♡';x.setAttribute('aria-pressed',b);break;
   case 'fy':v=x.getAttribute('data-m70').slice(3);b=togF({a:'yt:'+v,t:x.parentNode.textContent.replace(/[♥♡]/g,'').trim(),i:'https://i.ytimg.com/vi/'+v+'/mqdefault.jpg',s:T('Talk','ప్రవచనం','प्रवचन')});x.textContent=b?'♥':'♡';break;
   case 'fw':b=togF({a:'word:'+v+':'+a[2],t:L3(K9.word(v,+a[2])[0]),i:'',s:T('Gita ','గీత ','गीता ')+K9.word(v,+a[2])[1]});R();break;
   case 'fo':favOpen(fx()[+v]);break;case 'fr':fx().splice(+v,1);R();break;case 'f5':S.fv56.splice(+v,1);R();break;case 'fe':FE=FE?0:1;R();break;
   case 'st':b=K9.sp();b.pl=v;b.it=b.it||{};var on={5:['l'],15:['l','j'],30:['l','c','j'],0:['l']}[v];['l','v','c','j'].forEach(function(k){b.it[k]={on:on.indexOf(k)>=0?1:0,w:K9.DF[k][1]}});if(v==='0'){sv();H.sec('pl')}else{R();H.say(T('Your list is ready. Change it any time with Arrange.','మీ జాబితా సిద్ధం. “అమర్చండి”తో ఎప్పుడైనా మార్చవచ్చు.','आपकी सूची तैयार है। “सजाएँ” से कभी भी बदलें।'))}break;
   case 'tc':S.tc70=v;R();H.say(T('Saved. See it on Home.','సేవ్ అయింది. హోమ్‌లో చూడండి.','सहेजा गया। होम पर देखें।'));break;case 'cs':S.cs70=v;R();break;
   case 'pearl':S.nh36='d30';S.hs65='1';S.lay67='t';S.tt68='';S.tc70='';S.cs70='';sv();H.sec('');X.act('ht','today');break}},true);

 c=W.c70=D.createElement('style');c.id='b670css';c.textContent=__CSS__;D.head.appendChild(c);
 W.b670={bell:bell,on:function(){return AO},box:box,pickable:pickable};
 try{render(1)}catch(e){console.log('b670',e)}
})();
