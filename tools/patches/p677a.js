/* ===== b677 (31 Dec 2026). Owner's twelfth list. Only the four new styles.
   a: Home (morning and evening switch, done boxes without green, eye on top, one touch to Narayana), quiet blessings in the sky, Today, words for morning and night.
   b: Practice (dots, My verses folded), five minutes (whole verse), Japam (long mantra, it hears me), Narayana time (know Him), who sees each part of Home.
   Data: S.ds77 '' pills | 'm' temple band | 'b' as in build 676; S.sh77 {h:'n' now and then | 'o' once | '0' never, x:{kind:1 = off}}; S.td77 {d,k:{part:1}} what was read today; S.mv77 1 = all verses open; S.jm69.pl {name: seconds of one name}. ===== */
(function(){
 var W=window,H=W.x56,Y=W.x51,Q=W.x54,Z=W.x67,K9=W.b669,D=document,h7=W.h674;if(!W.b676)return;var T=t34,st=Z.st,s6=Z.s6,esc=Y.esc,L3=Z.L3,$=h7.$,all=h7.all,el=h7.el,R=h7.R,X=Y.X,I=W.u76.I,IG=W.u76.IG,plain=W.u76.plain;
 var EY=I('<path d="M3 12s3.500-6 9-6 9 6 9 6-3.500 6-9 6-9-6-9-6z"/><circle cx="12" cy="12" r="2.600"/>'),SU=I('<circle cx="12" cy="12" r="4.200" fill="currentColor"/><path d="M12 3v2.500M12 18.500V21M3 12h2.500M18.500 12H21M5.600 5.600l1.800 1.800M16.600 16.600l1.800 1.800M18.400 5.600l-1.800 1.800M7.400 16.600l-1.800 1.800"/>'),MO='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14.500 3.500a8.700 8.700 0 105.900 12.600A7.400 7.400 0 0114.500 3.500z"/><circle cx="18.300" cy="6.200" r="1"/></svg>',SP=IG.v;
 function hid(k){return !!(S.hd75||{})[k]||!W.b676.may('h_'+k)}
 W.hid77=hid;

 /* ================= My sadhana ================= */
 var sa=W.sa69;W.sa69=function(h){var o=sa(h);if(!st())return o;var b=el(o),s=$('.ms69',b);if(!s)return o;
  var hd=$('.h65',s),t=$('h3',hd),ch=$('.ch',hd);if(t&&!/^🙏/.test(t.textContent.trim()))t.innerHTML='<i>'+SU+'</i>'+T('Daily sadhana','నిత్య సాధన','नित्य साधना');
  if(ch)ch.insertAdjacentHTML('beforebegin','<button class="ey77" data-m75="hs" aria-label="'+T('Show or hide parts of Home','హోమ్ భాగాలు చూపు, దాచు','होम के भाग दिखाएँ, छिपाएँ')+'">'+EY+'</button>');
  var old=$('.ft75 [data-m75=hs]',s);if(old)old.remove();
  var L=$('.dy75',s);if(L&&S.ds77!=='b'){L.classList.add('ds77');all('.sl76',L).forEach(function(x){x.remove()});(L.classList.contains('one')?[]:all('button',L)).forEach(function(z){var e=z.classList.contains('e');z.insertAdjacentHTML('afterbegin','<i class="sm77">'+(e?MO:SU)+'</i>');var m=$('small',z);if(m)m.textContent=m.textContent.replace('✓ ','')})}
  return b.innerHTML};

 /* ================= one touch to Him, from the picture on Home ================= */
 function touch(){var h=$('#h36 .h55'),b=$('.nt77',h||D);if(!h)return;if(hid('nt77')){if(b)b.remove();return}if(b)return;h.insertAdjacentHTML('beforeend','<button class="nt77" data-m73="qg" aria-label="'+T('Nārāyaṇa time: be with Him now','నారాయణ సమయం: ఇప్పుడే ఆయనతో','नारायण समय: अभी उनके साथ')+'">'+s6('pad')+'<span>'+T('Be with Him','ఆయనతో','उनके साथ')+'</span></button>')}

 /* ================= the sky: quiet most of the time. Now and then one blessing comes down ================= */
 var KD={f:['Flowers','పూలు','पुष्प'],y:['His conch, wheel, mace, sword and bow','ఆయన శంఖం, చక్రం, గద, ఖడ్గం, ధనుస్సు','उनके शंख, चक्र, गदा, खड्ग, धनुष'],v:['His avatāras','ఆయన అవతారాలు','उनके अवतार'],a:['Our ācārya','మన ఆచార్యులు','हमारे आचार्य']};
 var V7={f:[['']],
  y:[['cak',['Sudarśana','సుదర్శనం','सुदर्शन'],['came as Tirumaḻisai Āḻvār','తిరుమళిశై ఆళ్వారుగా వచ్చారు','तिरुमळिशै आळ्वार बनकर आए']],['sha',['Pāñcajanya','పాంచజన్యం','पाञ्चजन्य'],['came as Poygai Āḻvār','పొయ్‌గై ఆళ్వారుగా వచ్చారు','पोय्गै आळ्वार बनकर आए']],['gad',['Kaumodakī','కౌమోదకి','कौमोदकी'],['came as Bhūtattāḻvār','పూదత్తాళ్వారుగా వచ్చారు','भूतत्ताळ्वार बनकर आए']],['nan',['Nandaka','నందకం','नन्दक'],['came as Pēy Āḻvār','పేయాళ్వారుగా వచ్చారు','पेय् आळ्वार बनकर आए']],['sar',['Śārṅga','శార్ఙ్గం','शार्ङ्ग'],['came as Tirumaṅgai Āḻvār','తిరుమంగై ఆళ్వారుగా వచ్చారు','तिरुमंगै आळ्वार बनकर आए']]],
  v:[['varaha-s.jpg',['Varāha','వరాహ','वराह']],['narasimha-s.jpg',['Narasiṁha','నరసింహ','नरसिंह']],['vamana-s.jpg',['Vāmana','వామన','वामन']],['parashurama-s.jpg',['Paraśurāma','పరశురామ','परशुराम']],['@img/hc/c27.webp',['Śrī Rāma','శ్రీరామ','श्रीराम']],['govinda-s.jpg',['Śrī Kṛṣṇa','శ్రీకృష్ణ','श्रीकृष्ण']]],
  a:[['ramanuja-s.jpg',['Śrī Rāmānuja','శ్రీ రామానుజ','श्री रामानुज'],['Ādiśeṣa came as our ācārya','ఆదిశేషుడే మన ఆచార్యుడై వచ్చారు','आदिशेष हमारे आचार्य बनकर आए']]]};
 function sh(){return S.sh77||(S.sh77={h:(S.hd75||{}).fl?'0':'n',x:{}})}
 var CU=null,NX=Date.now()+7000,NI=Math.floor(Date.now()/864e5),ON=0,SD=true,DU=13000;
 function kinds(){return ['y','f','v','f','a','f'].filter(function(k){return !(sh().x||{})[k]})}
 function mk(){var K=kinds();if(!K.length)return null;var k=K[NI%K.length],A=V7[k],x=A[NI%A.length];NI++;var h='',i;
  if(k==='f'){for(i=0;i<9;i++)h+='<i class="'+(i%4===3?'lot':'pt')+'" style="left:'+((i%2?67:4)+i*7%27)+'%;--d:'+(8+i%4)+'s;--l:'+(i*.32).toFixed(2)+'s;--w:'+((i%2?1:-1)*(10+i*5))+'px;--z:'+(.7+i%3*.17).toFixed(2)+'">'+(i%4===3?s6('lot'):'')+'</i>'}
  else{var sy=k==='y',L=SD=!SD;h='<div class="md77 '+(L?'l':'r')+(sy?' sy':'')+'"><b><img src="'+(sy?'art/sty/sym/'+x[0]+'.webp':x[0].charAt(0)==='@'?x[0].slice(1):'img/story/'+x[0])+'" alt=""></b><span>'+L3(x[1])+(x[2]?'<small>'+L3(x[2])+'</small>':'')+'</span></div>'}
  return {h:h,t:Date.now(),k:k}}
 function sky(){var h=$('#h36 .h55'),p=$('.fs77',h||D),off=!h||sh().h==='0'||h7.still();if(CU&&Date.now()-CU.t>DU){CU=null}if(off||!CU){if(p)p.remove();return}if(p)return;var e=D.createElement('div');e.className='fs77 fs76';e.setAttribute('aria-hidden','true');e.innerHTML=CU.h;var d=(CU.t-Date.now())/1000;all('i',e).forEach(function(z){z.style.setProperty('--l',(parseFloat(z.style.getPropertyValue('--l'))+d).toFixed(2)+'s')});e.style.setProperty('--o',d.toFixed(2)+'s');h.appendChild(e)}
 W.fl77=sky;
 setInterval(function(){try{if(!st()||D.hidden||view!=='home')return;if(CU){sky();return}if(Date.now()<NX||scrollY>220||Q.sec()||HT!=='today'||sh().h==='0'||sh().h==='o'&&ON||!$('#h36 .h55')||$('#sh56,#q74,#ms76,#dj69'))return;CU=mk();ON=1;NX=Date.now()+95000;sky()}catch(e){}},1000);
 function skS(){var a=sh();H.sheet('<div class="b hs75"><h2>🌸 '+T('What comes from the sky','ఆకాశం నుండి ఏమి రావాలి','आकाश से क्या आए')+'</h2><p>'+T('One at a time, above the picture on Home.','హోమ్ చిత్రం పైన, ఒక్కోసారి ఒకటి.','होम के चित्र पर, एक बार में एक।')+'</p><div class="sg68">'+[['n',T('Now and then','అప్పుడప్పుడు','कभी-कभी')],['o',T('Once, when I open','తెరిచినప్పుడు ఒకసారి','खोलने पर एक बार')],['0',T('Never','వద్దు','कभी नहीं')]].map(function(x){return '<button data-m77="sh:'+x[0]+'" aria-pressed="'+(a.h===x[0])+'">'+x[1]+'</button>'}).join('')+'</div>'+(a.h==='0'?'':Object.keys(KD).map(function(k){return '<button class="sr75" role="switch" aria-checked="'+!(a.x||{})[k]+'" data-m77="sk:'+k+'"><b>'+L3(KD[k])+'</b><i></i></button>'}).join(''))+(a.h==='0'?'':'<button class="mr66" data-m77="st">▶ '+T('Show me one','ఒకటి చూపు','एक दिखाएँ')+'</button>')+'<button class="go66" data-m56="x">'+T('Done','సరే','हो गया')+'</button></div>')}
 if(W.HP75){W.HP75.forEach(function(g){g[2]=g[2].filter(function(x){return x[0]!=='fl'})});W.HP75[0][2].push(['nt77',['Be with Him (one touch)','ఆయనతో (ఒక్క తాకిడి)','उनके साथ (एक स्पर्श)']])}
 /* on top of the "show or hide" sheet: the look of the morning and evening, and the sky */
 W.hx77=function(){return '<h3>'+T('Morning and evening','ఉదయం, సాయంత్రం','सुबह और शाम')+'</h3><div class="sg68">'+[['',T('Sun and moon','సూర్యుడు, చంద్రుడు','सूर्य और चंद्र')],['m',T('Temple band','ఆలయ పట్టీ','मंदिर पट्टी')],['b',T('As before','ముందులా','पहले जैसा')]].map(function(x){return '<button data-m77="ds:'+x[0]+'" aria-pressed="'+((S.ds77||'')===x[0])+'">'+x[1]+'</button>'}).join('')+'</div><button class="mr66" data-m77="so">🌸 '+T('What comes from the sky','ఆకాశం నుండి ఏమి రావాలి','आकाश से क्या आए')+' ›</button>'};

 /* ================= Today: special day first, one box after another, done ones become one line ================= */
 function td(){var a=S.td77;if(!a||a.d!==tdy())a=S.td77={d:tdy(),k:{}};return a.k}
 var KP=['govinda','govardhana','damodara','sudama'];
 function kpic(n){return 'img/story/'+KP[(Math.floor(pd(tdy())/864e5)+(n||0))%4]+'.jpg'}
 var t0=W.td74;W.td74=function(){var h=t0.apply(this,arguments);if(!st())return h;var b=el(h),s=$('.t74',b);if(!s)return h;var k=$('.kr',s),of=$('.of',s),sy=$('.sy74',s),ac=$('.ac74',s),q=$('.qz',s),K=td(),n=0,tk=function(e,z){if(e&&K[z]){e.classList.add('rd77');n++}};
  s.classList.add('t77');if(k){var g=plain($('p span',k).innerHTML);k.classList.add('k77');$('img',k).src=kpic();$('img',k).insertAdjacentHTML('afterend','<em class="gt77">'+g+'</em><button class="sp77" data-m74="hr" aria-label="'+T('Hear today','ఈరోజుది వినండి','आज का सुनें')+'">'+SP+'</button>');$('p',k).remove();tk(k,'kr')}
  if(of&&of.classList.contains('d')){n++;$('small',of).textContent=T('Offered','సమర్పించారు','अर्पित')}
  if(sy){$('u',sy).textContent='›';tk(sy,'sy')}if(ac){$('span',ac).insertAdjacentHTML('afterend','<u>›</u>');tk(ac,'ac')}if(q&&$('.mo',q))n++;
  if(sy&&of)of.after(sy);if(q&&ac)s.appendChild(ac);var all5=[k,of,sy,q,ac].filter(Boolean).length;
  s.insertAdjacentHTML('beforeend','<p class="en77'+(n>=all5?' f':'')+'">'+(n>=all5?s6('lot')+T('You received all of today. Carry one line with you.','ఈరోజుది అంతా స్వీకరించారు. ఒక మాట మీతో తీసుకెళ్ళండి.','आज का सब ग्रहण किया। एक पंक्ति साथ ले जाएँ।'):n?T(n+' of '+all5+' received today',all5+' లో '+n+' స్వీకరించారు',all5+' में से '+n+' ग्रहण किए'):'')+'</p>');return b.innerHTML};
 var hm=W.hm67;W.hm67=function(){var h=hm.apply(this,arguments);if(!st()||h.indexOf('t77')<0)return h;var b=el(h),t=$('.t77',b),x=$('.td65 [data-m57="mq"]',b);if(t&&x){var w=x.closest('.td65');if(w.children.length>1){var c=w.cloneNode(false);c.appendChild(x);w=c}w.classList.add('dm77');t.insertBefore(w,t.firstChild)}all('.td65',b).forEach(function(z){if(!z.children.length)z.remove()});return b.innerHTML};

 /* ================= words for the morning and the night ================= */
 Z.pg('mn',function(g){if(!st())return g;var b=el(g.h||''),c=all('.gm69',b),sl=K9.slot(),go=$('.go66[data-m69=home]',b),L=K9.view69(K9.two()?sl:''),n=L.filter(function(x){return !K9.dn(x,sl)})[0],hr=$('.rw68.solo',b);
  c.forEach(function(s,i){var e=s.classList.contains('e'),m=$('small',s),r=/(\d+\.\d+)/.exec(m.textContent),p=$('p',s);s.classList.add('g77');m.innerHTML=(e?MO:SU)+' '+(e?T('For the night','రాత్రికి','रात के लिए'):T('For the morning','ఉదయానికి','सुबह के लिए'));s.insertAdjacentHTML('afterbegin','<div class="im"><img src="'+(e?'img/story/nar.webp':kpic())+'" alt=""><em class="gt77">'+T('Gita ','గీత ','गीता ')+(r?r[1]:'')+'</em></div>');if(p)p.innerHTML='<img src="art/sty/sym/lot.webp" alt=""><span>'+p.innerHTML.replace('🪷 ','')+'</span>'});
  if(go)go.outerHTML='<button class="nx77" data-m69="home">'+(n?'<small>'+T('Next in my sadhana','నా సాధనలో తర్వాత','मेरी साधना में आगे')+'</small><b>'+n.t.split(' · ')[0]+'</b>':'<b>🙏 '+T('My sadhana is complete','నా సాధన పూర్తయింది','मेरी साधना पूरी हुई')+'</b>')+'<u>›</u></button>';
  if(hr){hr.classList.add('hr77');hr.remove();b.insertBefore(hr,b.firstChild)}g.h=b.innerHTML;return g});

 /* language on the band of every page. It changes the whole app, so the choice is the same everywhere */
 function lng(){var s=Q.sec();if(!s){if(HT==='prac')all('#app .hd54 :is(h1,h2),#app>.fth b').forEach(function(x){if(/^(Revise|రివిజన్|दोहराएँ|रिवीज़न)$/.test(x.textContent.trim()))x.textContent=T('Practice','సాధన','अभ्यास')});return}var b=all('#app .hd54,#app>.fth').filter(function(x){return x.getClientRects().length})[0];if(!b||$('.hb75',b))return;var f=$('.hh70',b);[['lang',{en:'EN',te:'తె',hi:'हि'}[S.lang||'en'],T('Language','భాష','भाषा')]].concat(Z.IN[s]?[['how:'+s,'?',T('How to use','ఎలా వాడాలి','कैसे करें')]]:[]).forEach(function(z){var e=D.createElement('button');e.className='hb75';e.setAttribute('data-m67',z[0]);e.setAttribute('aria-label',z[2]);e.textContent=z[1];b.insertBefore(e,f)});var h=$('h2,b',b),ic=$('img',b),z=22;if(h){var ov=function(){var g=D.createRange();g.selectNodeContents(h);return g.getBoundingClientRect().width>h.clientWidth-2};while(ov()&&z>17){z-=.5;h.style.setProperty('font-size',z+'px','important')}if(ov()&&ic){ic.style.display='none';h.classList.toggle('w75',ov())}}}

 var lt=W.late73;W.late73=function(){lt.apply(this,arguments);if(!st())return;try{D.documentElement.setAttribute('data-ds77',S.ds77||'p');touch();lng();if(W.lt77)W.lt77()}catch(e){console.log('b677',e)}};
 W.addEventListener('click',function(e){var t=e.target;if(!t.closest||!st())return;var y=t.closest('.t77 :is(.kr,.sy74,.ac74)');if(y){var k=y.classList.contains('kr')?'kr':y.classList.contains('sy74')?'sy':'ac';if(!td()[k]){td()[k]=1;sv();if(t.closest('.sp77'))setTimeout(R,50)}}
  var x=t.closest('[data-m77]');if(!x)return;var a=x.getAttribute('data-m77').split(':'),v=a[1];
  switch(a[0]){
   case 'ds':S.ds77=v;sv();render();W.hs76();break;
   case 'so':skS();break;case 'sh':sh().h=v;NX=Date.now()+3000;ON=0;sv();skS();break;case 'sk':var z=sh();z.x=z.x||{};if(z.x[v])delete z.x[v];else z.x[v]=1;sv();skS();break;
   case 'st':H.shut();var o9=$('.fs77');if(o9)o9.remove();scrollTo(0,0);CU=mk();NX=Date.now()+95000;sky();break;
   default:if(!W.ac77||!W.ac77(a[0],v,x,a))return}
  e.preventDefault();e.stopPropagation()},true);
})();
