/* ===== b688 and b689 (1 Jan 2027, night). The calmer Home he said yes to, from the clickable preview. Only the four new styles.
   b689: Daily sadhana anew (he did not like the boxes, nor Pictures / List / One line of 688): garlands (S.v88.ds = gar | line | old).
   S.v88 = {top calm|old, ds gar|line|old, tv mix|big|list, lt auto|day|eve, cw line|whole|only, ra 1|0, nw below|fade}; S.rd88 = {d day, k {box:1}} what was read in Today.
   Press and hold a part of Home, or its ⋯, opens its own choices. ===== */
(function(){
 var W=window,H=W.x56,Z=W.x67,K9=W.b669,D=document,h7=W.h674,B=W.b686,A8=W.act86;if(!B||!A8||!W.pick86)return;
 var T=t34,st=Z.st,L3=Z.L3,$=h7.$,all=h7.all,el=h7.el,R=h7.R,plain=W.u76.plain,I=W.u76.I,root=D.documentElement;
 var DEF={top:'calm',ds:'gar',tv:'mix',lt:'auto',cw:'line',ra:'1',nw:'below'};
 function v(k){var a=S.v88||{};return a[k]==null?DEF[k]:String(a[k])}
 var NM={ds:['Daily sadhana looks like','నిత్య సాధన రూపం','नित्य साधना का रूप'],top:['Top of Home','హోమ్ పై భాగం','होम का ऊपरी भाग'],tv:['Today looks like','ఈరోజు రూపం','आज का रूप'],lt:['Light','వెలుగు','प्रकाश'],cw:['Words while chanting','పఠిస్తున్నప్పుడు మాటలు','पाठ के समय शब्द'],ra:['Read-aloud line','పలికే వరుస','बोलने की पंक्ति'],nw:['Words in Nārāyaṇa time','నారాయణ సమయంలో మాటలు','नारायण समय के शब्द']};
 var OP={
  ds:[['gar',['Garlands','పూలమాలలు','पुष्पमालाएँ']],['line',['Simple names','పేర్లు మాత్రమే','केवल नाम']],['old',['As before','ఇంతకు ముందులా','पहले जैसा']]],
  top:[['calm',['Calm','ప్రశాంతం','शांत']],['old',['As before','ఇంతకు ముందులా','पहले जैसा']]],
  tv:[['mix',['One big, rest small','ఒకటి పెద్దది, మిగతావి చిన్నవి','एक बड़ा, बाकी छोटे']],['big',['All big','అన్నీ పెద్దవి','सब बड़े']],['list',['List','జాబితా','सूची']]],
  lt:[['auto',['By the time','సమయాన్ని బట్టి','समय के अनुसार']],['day',['Day','పగలు','दिन']],['eve',['Evening','సాయంత్రం','शाम']]],
  cw:[['line',['One line','ఒక్క వరుస','एक पंक्ति']],['whole',['Whole verse','శ్లోకం అంతా','पूरा श्लोक']],['only',['Only the Lord','స్వామి మాత్రమే','केवल भगवान']]],
  ra:[['1',['Show','చూపు','दिखाएँ']],['0',['Hide','దాచు','छिपाएँ']]],
  nw:[['below',['Stay below Him','ఆయన కింద ఉండాలి','उनके नीचे रहें']],['fade',['Come and go','వచ్చి వెళ్ళాలి','आएँ और जाएँ']]]};
 function look(){['top','tv','nw'].forEach(function(k){if(st())root.setAttribute('data-'+k+'88',v(k));else root.removeAttribute('data-'+k+'88')});var h=new Date().getHours(),l=v('lt'),e=l==='eve'||l==='auto'&&(h>=18||h<4);root.toggleAttribute('data-eve88',!!(st()&&e));var p=$('#pl86');if(p)pl(p)}
 function opt(k){return '<h3>'+L3(NM[k])+'</h3><div class="op88">'+OP[k].map(function(x){return '<button data-m86="v8:'+k+'.'+x[0]+'" aria-pressed="'+(v(k)===x[0])+'">'+L3(x[1])+'</button>'}).join('')+'</div>'}
 function row(a,t){return '<button class="mr66" '+a+'>'+t+' ›</button>'}
 var RW={hf:['data-m54="s:hf"',['Hands-free list','ఫోన్ పక్కన పెట్టి వినే జాబితా','फ़ोन रखकर सुनने की सूची']],dwm:['data-m54="s:rh"',['Day, week, month','రోజు, వారం, నెల','दिन, सप्ताह, महीना']],plan:['data-m73="ed"',['What is in my sadhana','నా సాధనలో ఏమేమి ఉండాలి','मेरी साधना में क्या हो']],hs:['data-m75="hs"',['Show or hide parts of Home','హోమ్ భాగాలు చూపు, దాచు','होम के भाग दिखाएँ, छिपाएँ']],all:['data-m86="gy:hm"',['All settings of Home','హోమ్ సెట్టింగ్‌లు అన్నీ','होम की सब सेटिंग']],snd:['data-m86="snd"',['Sound behind the chant','పఠనం వెనుక శబ్దం','पाठ के पीछे की ध्वनि']],ths:['data-m86="ths"',['Colour of the screen','తెర రంగు','स्क्रीन का रंग']],lg:['data-m67="lang"',['Language and letters','భాష, లిపి','भाषा और लिपि']],hp:['data-m75="hs"',['Picture of the Lord, show or hide','స్వామి చిత్రం, చూపు లేదా దాచు','भगवान का चित्र, दिखाएँ या छिपाएँ']]};
 var SH={sv:[['ds'],['hf','plan','dwm','hs','all']],tv:[['tv','lt'],['hs','all']],top:[['top'],['hp','lg','all']],cw:[['cw','ra'],['snd','ths','lg']],nw:[['nw'],['snd','ths','lg']]},CUR='';
 function sheet(k){CUR=k;var x=SH[k];H.sheet('<div class="b hs75 v88s"><h2>'+T('Change this part','ఈ భాగాన్ని మార్చు','यह भाग बदलें')+'</h2>'+x[0].map(opt).join('')+'<div class="rw88">'+x[1].map(function(r){return row(RW[r][0],L3(RW[r][1]))}).join('')+'</div><button class="go66" data-m56="x">'+T('Done','సరే','हो गया')+'</button></div>')}
 A8.s8=function(k){sheet(k);return false};
 A8.v8=function(s){var a=s.split('.');S.v88=S.v88||{};S.v88[a[0]]=a[1];sv();look();all('#sh56 [data-m86^="v8:'+a[0]+'."]').forEach(function(b){b.setAttribute('aria-pressed',b.getAttribute('data-m86')===('v8:'+s))});if(!$('#pl86'))render();else if(B.up)B.up(1);return false};
 A8.w8=function(){sheet($('#pl86.him')?'nw':'cw');return false};

 /* ---- Daily sadhana ---- */
 function img(x){return '<img class="'+(/sym\//.test(x.im)?'sy':'ph')+'" src="'+x.im+'" alt="">'}
 function nm(x){return String(x.t).split(' · ')[0]}
 function sub(x){return String(x.s).replace(/^(🌅|☀️) [^·<]*· /,'')}
var SUN=I('<circle cx="12" cy="12" r="4.200" fill="currentColor"/><path d="M12 3v2.200M12 18.800V21M3 12h2.200M18.800 12H21M5.600 5.600l1.600 1.600M16.800 16.800l1.600 1.600M18.400 5.600l-1.600 1.600M7.200 16.800l-1.600 1.600"/>'),MOON=I('<path fill="currentColor" d="M14.500 3.500a8.700 8.700 0 105.900 12.600A7.400 7.400 0 0114.500 3.500z"/>'),EAR=I('<path d="M4 14v-2a8 8 0 0116 0v2"/><rect x="3" y="13.500" width="4.500" height="7" rx="2"/><rect x="16.500" y="13.500" width="4.500" height="7" rx="2"/>');
 var LAST={};
 function box(s){
  var L=$('.sl69',s),two=L&&!L.classList.contains('one'),x=two&&$('[aria-selected=true]',L),sl=x?x.getAttribute('data-m69').slice(3):'',A=K9.view69(sl);if(!A.length)return '';
  var dn=function(y){return !!K9.dn(y,sl)},n=A.filter(dn).length,N=A.length,nx=A.filter(function(y){return !dn(y)})[0],k=sl||K9.slot(),al=$('.al86 .g',s),m=v('ds'),left=N-n,wk=$('.wk56',s);
  var tap=function(y){return dn(y)?'data-m75="wy:'+y.id+':'+sl+'"':'data-m86="i8:'+y.id+':'+k+'"'};
  var P={m:[SUN,T('Morning','ఉదయం','सुबह')],a:[SUN,T('Noon','మధ్యాహ్నం','दोपहर')],e:[MOON,T('Evening','సాయంత్రం','शाम')]};
  var tabs=two?'<div class="tb89" role="tablist">'+all('button',L).filter(function(z){return /^vs:/.test(z.getAttribute('data-m69')||'')}).map(function(z){var q=z.getAttribute('data-m69').slice(3),V=K9.view69(q),c=V.filter(function(y){return K9.dn(y,q)}).length;return '<button role="tab" data-m69="vs:'+q+'" aria-selected="'+(q===sl)+'" aria-label="'+P[q][1]+', '+c+' / '+V.length+'">'+P[q][0]+'<span>'+P[q][1]+'</span></button>'}).join('')+'</div>':'<div class="tb89"><h3>'+T('Daily sadhana','నిత్య సాధన','नित्य साधना')+'</h3></div>';
  var say=nx?n?T(left+' more to offer',left+' ఇంకా ఉన్నాయి',left+' और शेष'):{m:T('A new day, begin with Him','కొత్త రోజు, ఆయనతో మొదలు','नया दिन, उनके साथ आरंभ'),a:T('Pause, and turn to Him','కాసేపు ఆగి, ఆయన వైపు','ठहरें, उनकी ओर मुड़ें'),e:T('The day ends with Him','ఆయనతో ఈ రోజు ముగింపు','दिन का समापन उनके साथ')}[k]||'':T('All is offered to Him','అన్నీ ఆయనకు సమర్పితం','सब उन्हें समर्पित');
  var key=tdy()+k,old=LAST[key]||[],now=A.filter(dn).map(function(y){return String(y.id)});
  var h='<div class="g89 '+k+(nx?'':' full')+(m==='line'?' ln':'')+'" style="--k:'+(n/N).toFixed(2)+'"><i class="gw89"></i>'+(k==='e'?'<i class="sr89"></i>':'')+tabs+'<button class="dt89" data-m86="s8:sv" aria-label="'+T('Change Daily sadhana','నిత్య సాధన మార్చు','नित्य साधना बदलें')+'">⋯</button><p class="sy89">'+say+'</p>';
  h+='<div class="go89">'+(nx?'<button class="b" '+nx.g+'>'+(nx.own?'✓ '+nm(nx):'▶ '+T('Begin ','','')+nm(nx))+'</button>':'<span class="b">🙏 '+T('Nārāyaṇāyeti samarpayāmi','నారాయణాయేతి సమర్పయామి','नारायणायेति समर्पयामि')+'</span>')+(al&&$('b',al)?'<button class="e" data-m86="'+al.getAttribute('data-m86')+'" aria-label="'+T('Listen hands-free: ','ఫోన్ పక్కన పెట్టి వినండి: ','फ़ोन रखकर सुनें: ')+$('b',al).textContent+'">'+EAR+'</button>':'')+'</div>';
  if(m==='line')h+='<div class="l89">'+A.map(function(y){var d=dn(y);return '<button class="'+(d?'d':y===nx?'n':'')+'" '+tap(y)+'>'+(d?'<img src="art/sty/sym/lot.webp" alt="'+T('Done','అయింది','हो गया')+'">':'')+'<b>'+nm(y)+'</b><small>'+(d?'':sub(y))+'</small></button>'}).join('')+'</div>';
  else h+='<div class="m89 c'+N+'">'+A.map(function(y){var d=dn(y),z=Object.assign({},y);if(y.id==='c'&&/ico\/narayana/.test(y.im))z.im='img/story/madhusudana-s.jpg';return '<button class="'+(d?'d':y===nx?'n':'')+(d&&LAST[key]&&old.indexOf(String(y.id))<0?' nw':'')+'" '+tap(y)+' aria-label="'+nm(y)+(d?', '+T('done','అయింది','हो गया'):'')+'"><i>'+(d?'<img class="ma" src="art/sty/sym/mal.webp" alt="">':'')+img(z)+(d?'':'<img class="fr" src="img/gem2/med14-j.webp" alt="">')+'</i><b>'+nm(y)+'</b><small>'+(d?T('offered','సమర్పితం','समर्पित'):sub(y))+'</small></button>'}).join('')+'</div>';
  if(wk)h+='<button class="w89" data-m54="s:jo" aria-label="'+(wk.getAttribute('aria-label')||'')+'">'+all('i',wk).map(function(z){var d=/✓/.test(z.textContent)||/(^|\s)(d|on|y|f)(\s|$)/.test(z.className),t=/(^|\s)t(\s|$)/.test(z.className);return '<span class="'+(d?'d ':'')+(t?'t':'')+'"><img src="art/sty/sym/lot.webp" alt=""><small>'+z.textContent.replace('✓','')+'</small></span>'}).join('')+'</button>';
  setTimeout(function(){LAST[key]=now},1500);
  return h+'</div>'}
 var sa=W.sa69;W.sa69=function(h){var o=sa(h);if(!st()||v('ds')==='old')return o;var b=el(o),s=$('.ms69',b);if(!s)return o;var x=box(s);if(!x)return o;
  all('.h65,.sl69,.pb69,.al86,.al84,.rs69:not(.x),.gd75,.dl84,.mo79,.dh75,.go65,.sm79,.wk56,.ft75',s).forEach(function(z){z.remove()});s.classList.add('ms88');s.insertAdjacentHTML('afterbegin',x);return b.innerHTML};
 /* a picture that is not done yet: start it, open it, or say that it is done already */
 A8.i8=function(id,p){var a=[String(id),p&&p[2]||K9.slot()],x=K9.items().filter(function(y){return String(y.id)===a[0]})[0];if(!x)return false;IT=[x,a[1]];H.sheet('<div class="b hs75 v88s i88"><i>'+img(x)+'</i><h2>'+nm(x)+'</h2><p>'+(x.t.indexOf(' · ')>0?x.t.split(' · ').slice(1).join(' · ')+' · ':'')+sub(x)+'</p>'+(x.own?'':'<button class="go66" data-m86="g8:g">▶ '+T('Start','మొదలు','शुरू करें')+'</button>')+'<button class="mr66" data-m86="g8:d">✓ '+T('I have done it already','ఇది ఇప్పటికే చేశాను','यह मैं कर चुका हूँ')+'</button>'+(x.own||x.c===x.g?'':'<button class="mr66" data-m86="g8:c">'+T('Open its page','దాని పేజీ తెరవు','इसका पेज खोलें')+' ›</button>')+'</div>');return false};
 var IT=null;A8.g8=function(k){var x=IT&&IT[0];H.shut();if(!x)return false;var b=D.createElement('div');b.innerHTML='<button hidden '+(k==='d'?'data-m73="tk:'+x.id+':'+IT[1]+'"':x[k])+'></button>';b=b.firstChild;($('#h36')||$('#app')).appendChild(b);b.click();b.remove();return false};

 /* ---- Today: what was read turns soft green ---- */
 var BX=['dm77','k77','gu83','sy74','qz','ac74'];
 function rd(){if(!S.rd88||S.rd88.d!==tdy())S.rd88={d:tdy(),k:{}};return S.rd88.k}
 var t0=W.td74;W.td74=function(){var h=t0.apply(this,arguments);if(!st())return h;var b=el(h),s=$('.t77',b),r=rd();if(!s)return h;s.classList.add('t88');BX.forEach(function(k){var x=$('.'+k,s);if(x){if(r[k])x.classList.add('r88');x.insertAdjacentHTML('beforeend','<i class="tk88" aria-hidden="true">✓</i>')}});var o=$('.of',s);if(o&&$('[aria-pressed=true]',o))o.classList.add('r88');s.insertAdjacentHTML('beforeend','<button class="ch88" data-m86="s8:tv">⋯ '+T('Change how Today looks','ఈరోజు రూపం మార్చు','आज का रूप बदलें')+'</button>');return b.innerHTML};
 W.addEventListener('click',function(e){var t=e.target;if(!t.closest||!st()||root.hasAttribute('data-tc86'))return;var k=BX.filter(function(z){return t.closest('.t88 .'+z)})[0];if(k&&t.closest('button')&&!rd()[k]){rd()[k]=1;sv();var x=t.closest('.t88 .'+k);x.classList.add('r88')}},true);

 /* ---- top of Home: search in the corner ---- */
 var l0=W.late73;W.late73=function(){l0.apply(this,arguments);try{look();var h=$('#h36 .h55'),b=h&&$('.fd88',h);if(!h)return;if(!st()||v('top')!=='calm'||(S.hd75||{}).srch){if(b)b.remove();return}if(!b)h.insertAdjacentHTML('beforeend','<button class="fd88" data-m67="find" aria-label="'+T('Find anything','ఏదైనా వెతకండి','कुछ भी खोजें')+'">'+I('<circle cx="11" cy="11" r="6.500"/><path d="M16 16l4.500 4.500"/>')+'</button>')}catch(e){console.log('b688',e)}};
 /* language sits at the top of Find */
 new MutationObserver(function(){var f=$('#sh56 .fs67 .fc74');if(f&&st()&&!$('#sh56 .lg88'))f.insertAdjacentHTML('beforebegin','<button class="lg88" data-m67="lang">🌐 '+T('Language and letters','భాష, లిపి','भाषा और लिपि')+'<b>'+{en:'English',te:'తెలుగు',hi:'हिन्दी'}[S.lang||'en']+' ›</b></button>')}).observe(D.body,{childList:true,subtree:true});

 /* ---- hands-free player: how much of the words ---- */
 function pl(o){o.setAttribute('data-cw',v('cw'));o.setAttribute('data-ra',v('ra'))}
 W.cw88=function(o,on){if(!$('.w88',o)){var g=$('.tp',o);g.insertAdjacentHTML('beforeend','<button class="w88" data-m86="w8" aria-label="'+T('Change the words, sound, colour','మాటలు, శబ్దం, రంగు మార్చు','शब्द, ध्वनि, रंग बदलें')+'">⋯</button>');$('.wd',o).insertAdjacentHTML('beforeend','<button class="as88" data-m86="v8:cw.line"></button>')}
  $('.as88',o).textContent=T('Show the words','మాటలు చూపు','शब्द दिखाएँ');pl(o);var k=on+v('cw')+v('ra')+$('.ls',o).textContent.slice(0,40);if(o.k88===k)return false;o.k88=k;return v('cw')==='line'};

 /* ---- press and hold ---- */
 W.pk88=function(e){var t=e.target;if(t.closest&&t.closest('.g89')){sheet('sv');return}var r=W.pick86(e);if(r==='go')return r;var b=$('#sh56 .b.hs75'),k=t.closest&&(t.closest('.t88')?'tv':t.closest('.h55,.ns57')?'top':''),d=b&&$('.go66[data-m56=x]',b);if(k&&d&&!$('.op88',b)){d.insertAdjacentHTML('beforebegin',SH[k][0].map(opt).join(''))}return r};
 var HT0=0,HX=0,HY=0,HD=0;function off(){clearTimeout(HT0);HT0=0}
 D.addEventListener('pointerdown',function(e){HD=0;off();if(!st()||root.hasAttribute('data-tc86')||!e.isPrimary||e.button>0||!e.target.closest||!e.target.closest('#h36')||e.target.closest('#sh56,input,textarea'))return;HX=e.clientX;HY=e.clientY;var t=e.target;HT0=setTimeout(function(){HT0=0;if($('#sh56'))return;W.pk88({target:t});if($('#sh56'))HD=Date.now()},560)},true);
 D.addEventListener('pointermove',function(e){if(HT0&&Math.hypot(e.clientX-HX,e.clientY-HY)>9)off()},true);['pointerup','pointercancel'].forEach(function(n){D.addEventListener(n,off,true)});addEventListener('scroll',off,true);
 W.addEventListener('click',function(e){if(HD&&Date.now()-HD<2500){HD=0;e.preventDefault();e.stopImmediatePropagation()}},true);
 W.addEventListener('contextmenu',function(e){if(st()&&e.target.closest&&e.target.closest('#h36'))e.preventDefault()},true);
 try{look();render(1)}catch(e){console.log('b688',e)}
})();
