/* ===== b688 and b689 (1 Jan 2027, night). The calmer Home he said yes to, from the clickable preview. Only the four new styles.
   b689: Daily sadhana anew (he did not like the boxes, nor Pictures / List / One line of 688): garlands (S.v88.ds = gar | line | old).
   b690: the plan and the hands-free list were two lists. join90() brings the owner's morning list into the plan once (S.mg90 keeps the plan from before); sync90() then keeps both alike (S.sy90 = what was there last time).
   b691: ds also list and thumb; v88.sh few|all (FOP = opened for now); vows and the week stand on a maroon foot (.ft91).
   S.v88 = {top calm|old, ds gar|line|old, tv mix|big|list, lt auto|day|eve, cw line|whole|only, ra 1|0, nw below|fade}; S.rd88 = {d day, k {box:1}} what was read in Today.
   Press and hold a part of Home, or its ⋯, opens its own choices. ===== */
(function(){
 var W=window,H=W.x56,Z=W.x67,K9=W.b669,D=document,h7=W.h674,B=W.b686,A8=W.act86;if(!B||!A8||!W.pick86)return;
 var T=t34,st=Z.st,L3=Z.L3,$=h7.$,all=h7.all,el=h7.el,R=h7.R,plain=W.u76.plain,I=W.u76.I,root=D.documentElement;
 var DEF={sh:'few',top:'calm',ds:'gar',tv:'mix',lt:'auto',cw:'line',ra:'1',nw:'below'};
 function v(k){var a=S.v88||{};return a[k]==null?DEF[k]:String(a[k])}
 var NM={sh:['Show first','ముందు చూపేవి','पहले दिखाएँ'],ds:['Daily sadhana looks like','నిత్య సాధన రూపం','नित्य साधना का रूप'],top:['Top of Home','హోమ్ పై భాగం','होम का ऊपरी भाग'],tv:['Today looks like','ఈరోజు రూపం','आज का रूप'],lt:['Light','వెలుగు','प्रकाश'],cw:['Words while chanting','పఠిస్తున్నప్పుడు మాటలు','पाठ के समय शब्द'],ra:['Read-aloud line','పలికే వరుస','बोलने की पंक्ति'],nw:['Words in Nārāyaṇa time','నారాయణ సమయంలో మాటలు','नारायण समय के शब्द']};
 var OP={
  ds:[['gar',['Garlands','పూలమాలలు','पुष्पमालाएँ']],['list',['List with pictures','చిత్రాలతో జాబితా','चित्रों के साथ सूची']],['thumb',['Small pictures','చిన్న చిత్రాలు','छोटे चित्र']],['line',['Simple names','పేర్లు మాత్రమే','केवल नाम']],['old',['As before','ఇంతకు ముందులా','पहले जैसा']]],
  sh:[['few',['The next few','తర్వాతివి కొన్ని','आगे के कुछ']],['all',['All of them','అన్నీ','सब']]],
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
 var SH={sv:[['ds','sh'],['hf','plan','dwm','hs','all']],tv:[['tv','lt'],['hs','all']],top:[['top'],['hp','lg','all']],cw:[['cw','ra'],['snd','ths','lg']],nw:[['nw'],['snd','ths','lg']]},CUR='';
 function sheet(k){CUR=k;var x=SH[k];H.sheet('<div class="b hs75 v88s"><h2>'+T('Change this part','ఈ భాగాన్ని మార్చు','यह भाग बदलें')+'</h2>'+x[0].map(opt).join('')+'<div class="rw88">'+x[1].map(function(r){return row(RW[r][0],L3(RW[r][1]))}).join('')+'</div><button class="go66" data-m56="x">'+T('Done','సరే','हो गया')+'</button></div>')}
 A8.s8=function(k){sheet(k);return false};
 A8.v8=function(s){var a=s.split('.');S.v88=S.v88||{};S.v88[a[0]]=a[1];sv();look();all('#sh56 [data-m86^="v8:'+a[0]+'."]').forEach(function(b){b.setAttribute('aria-pressed',b.getAttribute('data-m86')===('v8:'+s))});if(!$('#pl86'))render();else if(B.up)B.up(1);return false};
 A8.w8=function(){sheet($('#pl86.him')?'nw':'cw');return false};

 /* ---- Daily sadhana ---- */
 function img(x){return '<img class="'+(/sym\//.test(x.im)?'sy':'ph')+'" src="'+x.im+'" alt="">'}
 function nm(x){return String(x.t).split(' · ')[0]}
 function sub(x){return String(x.s).replace(/^(🌅|☀️) [^·<]*· /,'')}
var SUN=I('<circle cx="12" cy="12" r="4.200" fill="currentColor"/><path d="M12 3v2.200M12 18.800V21M3 12h2.200M18.800 12H21M5.600 5.600l1.600 1.600M16.800 16.800l1.600 1.600M18.400 5.600l-1.600 1.600M7.200 16.800l-1.600 1.600"/>'),MOON=I('<path fill="currentColor" d="M14.500 3.500a8.700 8.700 0 105.900 12.600A7.400 7.400 0 0114.500 3.500z"/>'),EAR=I('<path d="M4 14v-2a8 8 0 0116 0v2"/><rect x="3" y="13.500" width="4.500" height="7" rx="2"/><rect x="16.500" y="13.500" width="4.500" height="7" rx="2"/>');
 var LAST={},FOP={};A8.fo=function(k){FOP[k]=!FOP[k];render();return false};
 /* his own vow and his private rules: two quiet lines, never among the pictures */
 function ex90(){var o='',a=H.san&&H.san(),hid=W.hid77||function(){return 0},M=S.md67||{},q=(M.h||[]).length,d=((M.d||{})[tdy()]||[]).length,sy=function(n){return '<img src="art/sty/sym/'+n+'.webp" alt="">'};
  var one=function(pg,ic,t,sb,p){return '<button data-m54="s:'+pg+'"><i>'+sy(ic)+'<img class="fr" src="img/gem2/med14-j.webp" alt=""></i><span><b>'+t+'</b><small>'+sb+'</small>'+(p==null?'':'<u><u style="width:'+Math.min(100,p*100).toFixed(0)+'%"></u></u>')+'</span></button>'};
  if(!hid('sank')&&(a||OWN))o+=one('sn','dip',T('Sankalpam','సంకల్పం','संकल्प'),a?(W.pt57&&W.pt57[a.k]?H.esc?H.esc(W.pt57[a.k].nm):W.pt57[a.k].nm:H.nm(a.k))+' · '+a.d.length+' / '+a.t:T('Take a vow before Him','ఆయన ముందు సంకల్పం చేయండి','उनके सामने संकल्प लें'),a?a.d.length/a.t:null);
  if(!hid('disc')&&OWN)o+=one('md','cak',T('My discipline','నా నియమం','मेरा नियम'),q?d+' / '+q+' '+T('today','ఈరోజు','आज'):T('Only you see this','మీకు మాత్రమే','केवल आपको दिखता है'),q?d/q:null);
  return o?'<div class="ex90">'+o+'</div>':''}
 /* ---- one list: the plan and the hands-free list ---- */
 var P2K={v:'f',l:'v'},K2P={f:'v',v:'l'},CAN=/^(j|q|v|l|c_(nk|hc|tp|tpd|lk|sr|gi|la))$/;
 function pw(id,k){var a=K9.sp().it,c=K9.cf(id),w=c.on?(c.w==='b'?'me':c.w||''):'';if(w.indexOf(k)<0)w=['m','a','e'].filter(function(z){return z===k||w.indexOf(z)>=0}).join('');a[id]=Object.assign({},a[id],{on:1,w:w==='me'?'b':w})}
 function kin(k){return (((S.hl86||{})[k])||B.lst(k)||[]).map(function(x){return K2P[x.k]||x.k}).filter(function(x){return CAN.test(x)})}
 function pin(k){return K9.items().filter(function(x){if(x.own)return 0;var c=K9.cf(x.id);return c.on&&W.hs74(c.w,k)}).map(function(x){return x.id})}
 function join90(){if(S.mg90||!OWN||!st()||!K9.two()||!S.hl86)return;var p=K9.sp(),L=kin('m');S.mg90={d:tdy(),it:JSON.parse(JSON.stringify(p.it||{})),or:(p.or||[]).slice()};if(!L.length){sv();return}p.it=p.it||{};L.forEach(function(id){pw(id,'m')});var o=(p.or||[]).slice();p.or=L.filter(function(x,i){return L.indexOf(x)===i});K9.items().map(function(x){return x.id}).concat(o).forEach(function(x){if(p.or.indexOf(x)<0)p.or.push(x)});sv()}
 function sync90(){if(!st()||!K9.two()||!S.hl86)return 0;var ch=0,Y=S.sy90||{},N={};['m','e'].forEach(function(k){var P=pin(k),Q=kin(k),o=Y[k];if(o){P.forEach(function(id){if(o.p.indexOf(id)<0&&Q.indexOf(id)<0&&CAN.test(id)){S.hl86[k]=(S.hl86[k]||[]).concat([{k:P2K[id]||id,n:1}]);ch=1}});o.p.forEach(function(id){if(P.indexOf(id)<0&&Q.indexOf(id)>=0){S.hl86[k]=(S.hl86[k]||[]).filter(function(x){return (K2P[x.k]||x.k)!==id});ch=1}});Q.forEach(function(id){if(o.q.indexOf(id)<0&&P.indexOf(id)<0){pw(id,k);ch=1}})}N[k]={p:pin(k),q:kin(k)}});if(JSON.stringify(N)!==JSON.stringify(Y)){S.sy90=N;sv()}return ch}
 W.b690={sync:sync90,join:join90};
 function box(s){
  var L=$('.sl69',s),two=L&&!L.classList.contains('one'),x=two&&$('[aria-selected=true]',L),sl=x?x.getAttribute('data-m69').slice(3):'',A0=K9.view69(sl),car=function(y){return sl==='e'&&/^🌅/.test(y.s)},A=A0.filter(function(y){return !car(y)}),C=A0.filter(car);if(!A0.length)return '';
  var dn=function(y){return !!K9.dn(y,sl)},n=A.filter(dn).length,N=A.length||1,nx=A.concat(C).filter(function(y){return !dn(y)})[0],k=sl||K9.slot(),al=$('.al86 .g',s),m=v('ds'),left=A.length-n+C.filter(function(y){return !dn(y)}).length,wk=$('.wk56',s);
  var tap=function(y){return dn(y)?'data-m75="wy:'+y.id+':'+sl+'"':'data-m86="i8:'+y.id+':'+k+'"'};
  var P={m:[SUN,T('Morning','ఉదయం','सुबह')],a:[SUN,T('Noon','మధ్యాహ్నం','दोपहर')],e:[MOON,T('Evening','సాయంత్రం','शाम')]};
  var tabs=two?'<div class="tb89" role="tablist">'+all('button',L).filter(function(z){return /^vs:/.test(z.getAttribute('data-m69')||'')}).map(function(z){var q=z.getAttribute('data-m69').slice(3),V=K9.view69(q),c=V.filter(function(y){return K9.dn(y,q)}).length;return '<button role="tab" data-m69="vs:'+q+'" aria-selected="'+(q===sl)+'" aria-label="'+P[q][1]+', '+c+' / '+V.length+'">'+P[q][0]+'<span>'+P[q][1]+'</span></button>'}).join('')+'</div>':'';
  var say=nx?n?T(left+' more to offer',left+' ఇంకా ఉన్నాయి',left+' और शेष'):{m:T('A new day, begin with Him','కొత్త రోజు, ఆయనతో మొదలు','नया दिन, उनके साथ आरंभ'),a:T('Pause, and turn to Him','కాసేపు ఆగి, ఆయన వైపు','ठहरें, उनकी ओर मुड़ें'),e:T('The day ends with Him','ఆయనతో ఈ రోజు ముగింపు','दिन का समापन उनके साथ')}[k]||'':T('All is offered to Him','అన్నీ ఆయనకు సమర్పితం','सब उन्हें समर्पित');
  var key=tdy()+k,old=LAST[key]||[],now=A.filter(dn).map(function(y){return String(y.id)});
  var h='<div class="g89 '+k+(nx?'':' full')+(m==='line'?' ln':'')+'" style="--k:'+(n/N).toFixed(2)+'"><i class="gw89"></i>'+(k==='e'?'<i class="sr89"></i>':'')+'<h3 class="h90">'+T('Daily sadhana','నిత్య సాధన','नित्य साधना')+'</h3>'+tabs+'<button class="dt89" data-m86="s8:sv" aria-label="'+T('Change Daily sadhana','నిత్య సాధన మార్చు','नित्य साधना बदलें')+'">⋯</button><p class="sy89">'+say+'</p>';
  var at=al&&$('b',al)?$('b',al).textContent:'',ac=al&&al.getAttribute('data-m86')||'',re=/res/.test(ac),tm=at.split(' · ').pop(),wh=at.split(' · ').slice(0,-1).join(' · ').replace(/^[^:]*: /,'');
  h+='<div class="go90'+(nx&&at?'':' o')+'">'+(nx?'<button class="b" '+nx.g+'><b>'+(nx.own?'✓ '+T('Done','అయింది','हो गया'):'▶ '+T('Begin','మొదలు','आरंभ'))+'</b><small>'+nm(nx)+'</small></button>':'<span class="z">🙏 '+T('Nārāyaṇāyeti samarpayāmi','నారాయణాయేతి సమర్పయామి','नारायणायेति समर्पयामि')+'</span>')+(at?'<button class="e" data-m86="'+ac+'"><b>'+EAR+(re?T('Go on','కొనసాగించు','जारी रखें'):T('Start all','అన్నీ వరుసగా','सब क्रम से'))+'</b><small>'+(re?wh+' · '+tm:T('hands-free · ','హ్యాండ్స్-ఫ్రీ · ','हैंड्स-फ़्री · ')+tm)+'</small></button>':'')+'</div>';
  /* not everything at once: what was just done, what is next, and one way to the rest */
  var lim={gar:3,list:4,line:4}[m]||99,cut=nx&&A.length>lim+1&&v('sh')==='few',few=cut&&!FOP[k],ix=Math.max(0,A.indexOf(nx)<0?0:A.indexOf(nx)-1),S0=few?Math.min(ix,A.length-lim):0,V=few?A.slice(S0,S0+lim):A,rest=A.length-V.length;
  var tog=!cut?'':'<button class="fo91" data-m86="fo:'+k+'" aria-expanded="'+!few+'">'+(few?T('Show all '+A.length,'మొత్తం '+A.length+' చూపు','सब '+A.length+' दिखाएँ'):T('Show less','తక్కువ చూపు','कम दिखाएँ'))+'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="'+(few?'M6 9.500l6 6 6-6':'M6 14.500l6-6 6 6')+'"/></svg></button>';
  var pic=function(y){var z=Object.assign({},y);if(y.id==='c'&&/ico\/narayana/.test(y.im))z.im='img/story/madhusudana-s.jpg';return img(z)},cl=function(y){var d=dn(y);return (d?'d':y===nx?'n':'')+(d&&LAST[key]&&old.indexOf(String(y.id))<0?' nw':'')},ma='<img class="ma" src="art/sty/sym/mal.webp" alt="">',lab=function(y){return ' aria-label="'+nm(y)+(dn(y)?', '+T('done','అయింది','हो गया'):'')+'"'};
  var PL='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',add='data-m74="pa:'+(sl||'m')+'"',AD=T('Add','చేర్చు','जोड़ें');
  if(m==='line')h+='<div class="l89">'+V.map(function(y){var d=dn(y);return '<button class="'+(d?'d':y===nx?'n':'')+'" '+tap(y)+'>'+(d?'<img src="art/sty/sym/lot.webp" alt="'+T('Done','అయింది','हो गया')+'">':'')+'<b>'+nm(y)+'</b><small>'+(d?'':sub(y))+'</small></button>'}).join('')+'</div>';
  else if(m==='list')h+='<div class="l91">'+V.map(function(y){return '<button class="'+cl(y)+'" '+tap(y)+lab(y)+'><i>'+(dn(y)?ma:'')+pic(y)+'</i><b>'+nm(y)+'</b><small>'+(dn(y)?T('offered','సమర్పితం','समर्पित'):sub(y))+'</small></button>'}).join('')+(few?'':'<button class="ad" '+add+'><i>'+PL+'</i><b>'+AD+'</b></button>')+'</div>';
  else if(m==='thumb')h+='<div class="t91">'+A.map(function(y){return '<button class="'+cl(y)+'" '+tap(y)+lab(y)+'><i>'+(dn(y)?ma:'')+pic(y)+'</i><b>'+nm(y)+'</b></button>'}).join('')+'<button class="ad" '+add+'><i>'+PL+'</i><b>'+AD+'</b></button></div>';
  else h+='<div class="m89 c'+(few?0:A.length+1)+(few||A.length>6?' mny':'')+'">'+V.map(function(y){var d=dn(y);return '<button class="'+cl(y)+'" '+tap(y)+lab(y)+'><i>'+(d?ma:'')+pic(y)+(d?'':'<img class="fr" src="img/gem2/med14-j.webp" alt="">')+'</i><b>'+nm(y)+'</b><small>'+(d?T('offered','సమర్పితం','समर्पित'):sub(y))+'</small></button>'}).join('')+(few?'<button class="ad90 mo91" data-m86="fo:'+k+'"><i><em>+'+rest+'</em></i><b>'+T('more','మరిన్ని','और')+'</b></button>':'<button class="ad90" '+add+'><i>'+PL+'</i><b>'+AD+'</b></button>')+'</div>';
  if(!(few&&m==='gar'))h+=tog;
  if(C.length)h+='<div class="ca90"><p>'+T('Waiting from the morning','ఉదయం నుండి ఉన్నవి','सुबह से शेष')+'</p><div>'+C.map(function(y){var d=dn(y);return '<button class="'+(d?'d':y===nx?'n':'')+'" '+tap(y)+'><i>'+img(y)+(d?'<u>✓</u>':'')+'</i><small>'+nm(y)+'</small></button>'}).join('')+'</div></div>';
  var e9=ex90();if(e9||wk)h+='<div class="ft91">'+e9;
  if(wk)h+='<button class="w89" data-m54="s:jo" aria-label="'+(wk.getAttribute('aria-label')||'')+'">'+all('i',wk).map(function(z){var d=/✓/.test(z.textContent)||/(^|\s)(d|on|y|f)(\s|$)/.test(z.className),t=/(^|\s)t(\s|$)/.test(z.className);return '<span class="'+(d?'d ':'')+(t?'t':'')+'"><img src="art/sty/sym/lot.webp" alt=""><small>'+z.textContent.replace('✓','')+'</small></span>'}).join('')+'</button>';if(e9||wk)h+='</div>';
  setTimeout(function(){LAST[key]=now},1500);
  return h+'</div>'}
 var sa=W.sa69;W.sa69=function(h){try{join90();sync90()}catch(e){console.log('b690',e)}var o=sa(h);if(!st()||v('ds')==='old')return o;var b=el(o),s=$('.ms69',b);if(!s)return o;var x=box(s);if(!x)return o;
  all('.h65,.sl69,.pb69,.al86,.al84,.rs69,.sh71,.sk80,.xr74,.gd75,.dl84,.mo79,.dh75,.go65,.sm79,.wk56,.ft75',s).forEach(function(z){z.remove()});s.classList.add('ms88');s.insertAdjacentHTML('afterbegin',x);return b.innerHTML};
 /* a picture that is not done yet: start it, open it, or say that it is done already */
 A8.i8=function(id,p){var a=[String(id),p&&p[2]||K9.slot()],x=K9.items().filter(function(y){return String(y.id)===a[0]})[0];if(!x)return false;IT=[x,a[1]];H.sheet('<div class="b hs75 v88s i88"><i>'+img(x)+'</i><h2>'+nm(x)+'</h2><p>'+(x.t.indexOf(' · ')>0?x.t.split(' · ').slice(1).join(' · ')+' · ':'')+sub(x)+'</p>'+(x.own?'':'<button class="go66" data-m86="g8:g">▶ '+T('Start','మొదలు','शुरू करें')+'</button>')+'<button class="mr66" data-m86="g8:d">✓ '+T('I have done it already','ఇది ఇప్పటికే చేశాను','यह मैं कर चुका हूँ')+'</button>'+(x.own||x.c===x.g?'':'<button class="mr66" data-m86="g8:c">'+T('Open its page','దాని పేజీ తెరవు','इसका पेज खोलें')+' ›</button>')+'<button class="mr66" data-m74="'+(x.own?'pa:'+a[1]:'pt:'+x.id+':'+(K9.two()&&W.hs74(x.w,a[1])?a[1]:'m'))+'" data-r90="1">'+(x.own?T('Change the list','జాబితా మార్చు','सूची बदलें')+' ›':'✕ '+T('Take it off my list','నా జాబితా నుండి తీసేయి','मेरी सूची से हटाएँ'))+'</button></div>');return false};
 W.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('#sh56 [data-r90]');if(b&&/^pt/.test(b.getAttribute('data-m74')))setTimeout(function(){if($('#sh56 .i88')){H.shut();render()}},60)},true);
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
 W.pk88=function(e){var t=e.target;if(t.closest&&t.closest(v('ds')==='old'?'.ms69':'.g89')){sheet('sv');return}var r=W.pick86(e);if(r==='go')return r;var b=$('#sh56 .b.hs75'),k=t.closest&&(t.closest('.t88')?'tv':t.closest('.h55,.ns57')?'top':''),d=b&&$('.go66[data-m56=x]',b);if(k&&d&&!$('.op88',b)){d.insertAdjacentHTML('beforebegin',SH[k][0].map(opt).join(''))}return r};
 var HT0=0,HX=0,HY=0,HD=0;function off(){clearTimeout(HT0);HT0=0}
 D.addEventListener('pointerdown',function(e){HD=0;off();if(!st()||root.hasAttribute('data-tc86')||!e.isPrimary||e.button>0||!e.target.closest||!e.target.closest('#h36')||e.target.closest('#sh56,input,textarea'))return;HX=e.clientX;HY=e.clientY;var t=e.target;HT0=setTimeout(function(){HT0=0;if($('#sh56'))return;W.pk88({target:t});if($('#sh56'))HD=Date.now()},560)},true);
 D.addEventListener('pointermove',function(e){if(HT0&&Math.hypot(e.clientX-HX,e.clientY-HY)>9)off()},true);['pointerup','pointercancel'].forEach(function(n){D.addEventListener(n,off,true)});addEventListener('scroll',off,true);
 W.addEventListener('click',function(e){if(HD&&Date.now()-HD<2500){HD=0;e.preventDefault();e.stopImmediatePropagation()}},true);
 W.addEventListener('contextmenu',function(e){if(st()&&e.target.closest&&e.target.closest('#h36'))e.preventDefault()},true);
 try{look();render(1)}catch(e){console.log('b688',e)}
})();
