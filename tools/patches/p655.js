/* ===== b655 ===== */
/* b655 (26 Dec 2026). Owner: 9, 23 and 26 are good: small boxes, 3 in a row, realistic pictures, arrange them himself; Narayana of Kavacham verse 31 on top without the seated person and the galaxies.
   Homes d27 (9+), d28 (23+), d29 (26+). They are copies: 9, 23 and 26 stay as they were. Same section pages, Practice and tabs as b654 (W.x54).
   S.ly55[place] = {o:order, h:hidden, c:boxes in a row 2-4, s:shape sq|ar|ci, t:top picture, p:practice card|line|off, m:my sadhana 0|1}; place = 'home' or a section key. Nothing else is stored by arranging.
   New sections here only: pa Parayanam, dd Divya Deshams (S.dd55 = visited), ts Five minutes a day (S.ts55 = {day:[done]}), jo My journey as a page. A new section = one entry in W.sx55 and one in W.x54.PG. */
(function(){
 var W=window,Y=W.x51,Z=W.x52,Q=W.x54;if(!Y||!Z||!Q)return;var X=Y.X,T=t34,esc=Y.esc,HM=Y.HM,PG=Q.PG,ED='',B='img/home/b-',P='img/story/',DR=null;
 function on(){return /^d2[789]$/.test(S.nh36||'')}
 function L(k){var a=S.ly55||{};return a[k]||{}}
 function LS(k){S.ly55=S.ly55||{};return S.ly55[k]||(S.ly55[k]={})}
 var DEF={d27:{s:'sq',t:'peacock',p:'card'},d28:{s:'ar',t:'ivory',p:'line'},d29:{s:'ci',t:'sunrise',p:'line'}};
 function opt(n){var a=L('home');return a[n]!==undefined?a[n]:(DEF[S.nh36]||DEF.d27)[n]}
 function cols(k){return +L(k).c||3}
 /* order: what the person set, new things at the end */
 function sort(k,A,key){var o=L(k).o||[],h=L(k).h||[];return A.map(function(x,i){var j=o.indexOf(key(x));return {x:x,k:key(x),i:j<0?1000+i:j,h:h.indexOf(key(x))>=0}}).sort(function(a,b){return a.i-b.i})}
 function started(){return S.learned.length>0||!!S.wy52||!!S.sad45}
 /* ---- sections that only these three have ---- */
 function I(d){return '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+'</svg>'}
 Q.IC.dd=I('<path d="M8 43h32M12 43l2-12h20l2 12M15 31l2-9h14l2 9M18 22l1.500-8h9l1.500 8M20 14c0-4 8-4 8 0M24 10V5"/><path d="M21 43v-6a3 3 0 016 0v6" fill="currentColor" fill-opacity=".25"/>');
 Q.IC.ts=I('<path d="M24 8c6 7 6 20 0 30-6-10-6-23 0-30z" fill="currentColor" fill-opacity=".2"/><path d="M24 38C13 38 6 31 5 20c9 0 16 6 19 18zM24 38c11 0 18-7 19-18-9 0-16 6-19 18z"/>');
 W.sx55=function(A){if(!on())return A;A=A.map(function(b){if(b.k==='jo')b.a='';b.im=B+b.k+'.webp';return b});
  var x={k:'pa',a:'data-act="paray"',c:'#b4480f',d:'#8a3208',t:T('Parayanam','పారాయణం','पारायण'),s:T('Whole chant','మొత్తం పఠనం','पूरा पाठ')},y={k:'dd',c:'#7a5a12',d:'#5a400a',t:T('Divya Deshams','దివ్య దేశాలు','दिव्य देशम'),s:(S.dd55||[]).length+' / 108'},z={k:'ts',c:'#0b6e6b',d:'#07504f',t:T('5 minutes a day','రోజుకు 5 నిమిషాలు','रोज़ 5 मिनट'),s:td().length+' / 4 '+T('today','ఈరోజు','आज')};
  [x,y,z].forEach(function(b){b.im=B+b.k+'.webp'});A.splice(1,0,x);var i=A.map(function(b){return b.k}).indexOf('ka');A.splice(i+1,0,y);A.splice(3,0,z);return A};
 function day(){return Math.floor((pd(tdy())-new Date(2026,0,1))/864e5)}
 function td(){return (S.ts55||{})[tdy()]||[]}
 function steps(){var st=Object.keys(STO).filter(hasPic),l=['en','te','hi'][S.lang==='te'?1:S.lang==='hi'?2:0],k=st[day()%st.length],n=1+(day()*7)%108,nm='';try{var w=tdnPick()[1];nm=S.lang==='te'?tdnTe(w[0]):w[0]}catch(e){}
  return [['n','data-act="tdnsh"',B+'nm.webp',T('One name','ఒక నామం','एक नाम'),nm],['v','data-act="mvopen" data-v="'+n+'"',B+'vs.webp',T('One verse','ఒక శ్లోకం','एक श्लोक'),T('Verse ','శ్లోకం ','श्लोक ')+n+T(', meaning',', భావం',', अर्थ')],['s','data-act="stopen" data-v="'+k+'"',P+k+'-s.jpg',T('One story','ఒక కథ','एक कथा'),esc(STO[k].t[l]||STO[k].t.en)],['g','data-m54="s:se"',B+'se.webp',T('One good act','ఒక మంచి పని','एक अच्छा काम'),T('A small seva','చిన్న సేవ','छोटी सेवा')]]}
 PG.ts=function(){var D=td(),d=new Date(),h='';d.setDate(d.getDate()-6);for(var i=0;i<7;i++){var c=((S.ts55||{})[dstr(d)]||[]).length;h+='<span class="'+(c>3?'f':c?'p':'')+'"><img src="art/sty/sym/lot.webp" alt=""><small>'+d.getDate()+'</small></span>';d.setDate(d.getDate()+1)}
  return {nt:1,L:[],h:'<p class="hp54">'+T('For everyone, every day. No need to learn by heart. Do one, or all four.','అందరికీ, ప్రతిరోజూ. కంఠస్థం అవసరం లేదు. ఒకటి చేయండి, లేదా నాలుగూ.','सबके लिए, हर दिन। कंठस्थ करना ज़रूरी नहीं। एक करें, या चारों।')+'</p><div class="ts55">'+steps().map(function(s){var z=D.indexOf(s[0])>=0;return '<button '+s[1]+' data-t55="'+s[0]+'" class="'+(z?'d':'')+'"><img src="'+s[2]+'" alt=""><span><b>'+s[3]+'</b><small>'+s[4]+'</small></span><i>'+(z?'✓':'›')+'</i></button>'}).join('')+'</div><h3 class="h54">'+T('My lotuses, last 7 days','నా తామరలు, గత 7 రోజులు','मेरे कमल, पिछले 7 दिन')+'</h3><div class="lt55">'+h+'</div><p class="hp54">'+T('One step opens the lotus a little. All four open it fully.','ఒక మెట్టుతో తామర కొంచెం విచ్చుకుంటుంది. నాలుగూ చేస్తే పూర్తిగా.','एक कदम से कमल थोड़ा खिलता है। चारों से पूरा।')+'</p>'}};
 PG.jo=function(){var A=['vsn','hc','tp','nk','lk'],d=new Date(),wk=0,dn=0,i;for(i=0;i<7;i++){wk+=swMin(dstr(d));d.setDate(d.getDate()-1)}
  d=new Date();var mo=d.getMonth();while(d.getMonth()===mo){if(S.days.indexOf(dstr(d))>=0)dn++;d.setDate(d.getDate()-1)}
  var bar=function(p,c){return '<s><q style="width:'+Math.min(100,p)+'%'+(c?';background:'+c:'')+'"></q></s>'};
  return {nt:1,L:[],h:'<div class="n55"><button data-act="sdo"><b>'+streak()+'</b><small>'+T('days in a row','వరుస రోజులు','लगातार दिन')+'</small></button><button data-act="sdo"><b>'+dn+'</b><small>'+T('days this month','ఈ నెల రోజులు','इस महीने दिन')+'</small></button><button data-m54="s:ts"><b>'+td().length+'/4</b><small>'+T('steps today','ఈరోజు మెట్లు','आज के कदम')+'</small></button></div>'
   +(X.sw()?'<h3 class="h54">'+T('Swadhyayam','స్వాధ్యాయం','स्वाध्याय')+'</h3><button class="j55" data-act="ownp" data-v="sw"><img src="'+B+'sw.webp" alt=""><span><b>'+swMin(tdy())+' / '+swGoal()+' '+T('min today','నిమి. ఈరోజు','मिनट आज')+'</b><small>'+wk+' '+T('min in the last 7 days','నిమి. గత 7 రోజుల్లో','मिनट पिछले 7 दिन में')+'</small>'+bar(swMin(tdy())/swGoal()*100,'#5a3f9e')+'</span></button>':'')
   +'<h3 class="h54">'+T('Learned by heart','కంఠస్థం','कंठस्थ')+'</h3>'+A.filter(function(k){return k==='vsn'||X.pg(k)||k===fam34()}).map(function(k){var o=W.O136(k),n=X.pg(k);return '<button class="j55" data-h36="sp:'+k+'"><img src="'+(k==='vsn'?B+'vs.webp':k==='tp'?'img/ico/andal.webp':k==='nk'?'img/ico/narayana.webp':k==='lk'?'img/ico/lakshmi.webp':'img/deity/hanuman.jpg')+'" alt=""><span><b>'+esc(o.nm)+'</b><small>'+n+' / '+o.c+'</small>'+bar(n/o.c*100,'#0b6e6b')+'</span></button>'}).join('')
   +'<button class="B43" data-act="sdo" style="margin-top:16px">'+T('See the calendar','క్యాలెండర్ చూడండి','कैलेंडर देखें')+'</button>'}};
 /* ---- the 108 Divya Deshams: region, then name|Telugu. Names only; draft for the guru ---- */
 var DD=__DD__,OP=0;
 function ddn(s){var a=s.split('|');return S.lang==='te'?a[1]:S.lang==='hi'?W.b10Sc.d(a[1]):a[0]}
 PG.dd=function(){var V1=S.dd55||[],n=0;return {nt:1,L:[],h:'<div class="dh55"><img src="img/tp3/p0.webp" alt=""><div><b>'+V1.length+' / 108</b><small>'+T('temples I have visited','నేను దర్శించిన ఆలయాలు','मंदिर जिनके दर्शन किए')+'</small></div></div><p class="hp54">'+T('The 108 holy abodes of Vishnu sung by the Alwars. Open a region and tap a temple you have visited.','ఆళ్వార్లు కీర్తించిన విష్ణువు 108 దివ్య క్షేత్రాలు. ప్రాంతం తెరిచి, మీరు దర్శించిన ఆలయాన్ని నొక్కండి.','आळ्वारों द्वारा गाए गए विष्णु के 108 दिव्य धाम। क्षेत्र खोलें और जहाँ दर्शन किए हों, उसे दबाएँ।')+'</p>'+DD.map(function(r,i){var f=n;n+=r[3].length;var v=r[3].filter(function(_,j){return V1.indexOf(f+j+1)>=0}).length;
   return '<div class="dr55"><button data-d55="r'+i+'" aria-expanded="'+(OP===i)+'"><span><b>'+T(r[0],r[1],r[2])+'</b><small>'+T(r[4],r[5],r[6])+'</small></span><em>'+v+' / '+r[3].length+'</em><i>'+(OP===i?'⌃':'⌄')+'</i></button>'+(OP===i?'<div>'+r[3].map(function(x,j){var q=f+j+1,z=V1.indexOf(q)>=0;return '<button data-d55="'+q+'" aria-pressed="'+z+'"><small>'+q+'</small><span>'+ddn(x)+'</span><i>'+(z?'✓':'')+'</i></button>'}).join('')+'</div>':'')+'</div>'}).join(''),f:'<p class="so54">🪷 '+T('A picture and a short story for each temple will come after the guru’s review.','ప్రతి ఆలయానికి చిత్రం, చిన్న కథ గురువు పరిశీలన తర్వాత వస్తాయి.','हर मंदिर का चित्र और छोटी कथा गुरु की समीक्षा के बाद आएगी।')+'</p>'}};
 /* ---- top ---- */
 function top(){var x=null,nm='';try{x=S.tdnOff?null:tdnPick()}catch(e){}if(x)nm=S.lang==='te'?tdnTe(x[1][0]):x[1][0];var t=opt('t');
  return '<div class="h55 '+t+'"><div class="tp51"><button data-act="sdo" aria-label="'+T('My progress','నా పురోగతి','मेरी प्रगति')+'">🔥 '+streak()+'</button>'+(nm?'<button class="nm" data-act="tdnsh"><small>'+T('Today’s name','నేటి నామం','आज का नाम')+'</small> <b>'+nm+'</b></button>':'<i></i>')+'<button data-act="msopen" aria-label="'+T('Messages','సందేశాలు','संदेश')+'">🔔</button></div><img src="img/home/nar-'+t+'.webp" alt="'+T('Sriman Narayana','శ్రీమన్నారాయణుడు','श्रीमन्नारायण')+'"></div>'
   +'<div class="ns54 ns55"><small>'+(S.main==='te'||S.lang==='te'?'శ్రీ గురుభ్యో నమః':'श्री गुरुभ्यो नमः')+'</small><h2>'+Y.NS()+'</h2></div>'}
 /* ---- practice: the stotra in bold, its words in the chosen letters, New and Revise on one line ---- */
 function words(n){try{var v=V[vIdx(n)],l=(v[S.main]||v.sa)[0];return esc(l.replace(/[|।॥]+\s*$/,'').trim())}catch(e){return ''}}
 function nums(a){return a.map(function(n){return Y.vsn()?n:esc(st31V(n).chip||n)}).join(', ')}
 function prac(m){if(m==='off')return '';var p=Y.pv(),d=X.done(),i=Y.info(),nn=p.n,on1=(nn.length?'<span>'+T('New','కొత్తవి','नए')+' <b>'+nums(nn)+'</b></span>':'')+(p.r.length?'<span>'+T('Revise','రివిజన్','दोहराएँ')+' <b>'+nums(p.r)+'</b></span>':''),
   ln='<div class="nl55">'+(d?'<span class="ok">✓ '+T('Done today','ఈరోజు పూర్తి','आज पूरा')+'</span>'+(nn.length?'<span>'+T('Next','తర్వాత','आगे')+' <b>'+nums(nn)+'</b></span>':''):on1)+'</div>',nm='<h3>'+esc(i.o.nm)+'</h3>';
  if(m==='line')return '<button class="pl55" data-act="start"><img src="'+B+'vs.webp" alt=""><div>'+nm+ln+'</div><em>'+(d?T('More','ఇంకా','और'):T('Begin','మొదలు','शुरू'))+'</em></button>';
  return '<div class="pc55">'+nm+'<p lang="'+(S.main==='te'?'te':S.main==='en'?'en':'sa')+'">'+words(nn.length?nn[0]:todayV()||1)+'</p>'+ln+'<div class="bt55"><button class="B43" data-act="start">▶ '+(d?T('Learn more','ఇంకా నేర్చుకోండి','और सीखें'):T('Begin','మొదలు','शुरू करें')+' · '+Y.mins()+' '+T('min','నిమి.','मिनट'))+'</button><button data-act="popen">'+T('Change','మార్చండి','बदलें')+'</button></div></div>'}
 /* ---- my sadhana: before anything is chosen, the four small steps everyone can do ---- */
 function sadh(){if(!L('home').m&&L('home').m!==undefined)return '';var h,t,b='';
  if(started()){t=T('My sadhana today','ఈరోజు నా సాధన','आज की मेरी साधना');b='<button data-h43="my">'+T('Change','మార్చండి','बदलें')+'</button>';h=Y.mine45().map(function(k){var x=Z.IT[k];if(!x)return '';var g=x.g();return '<button '+g.a+' class="'+(g.d?'d':'')+'" style="--t:'+x.c+'"><i>'+(g.d?'✓':Z.ic(k))+'</i><b>'+x.n()+'</b></button>'}).join('')}
  else{var D=td();t=T('Five minutes today','ఈరోజు ఐదు నిమిషాలు','आज पाँच मिनट');h=steps().map(function(s){var z=D.indexOf(s[0])>=0;return '<button '+s[1]+' data-t55="'+s[0]+'" class="'+(z?'d':'')+'"><i>'+(z?'✓':'<img src="'+s[2]+'" alt="">')+'</i><b>'+s[3]+'</b></button>'}).join('')}
  return '<div class="ms55"><div><h3>'+t+'</h3>'+b+'</div><div class="r">'+h+'</div></div>'}
 /* ---- the boxes ---- */
 function cell(k,at,im,pos,t,s,o,extra){return '<button '+(ED?'data-e55="'+esc(k)+'" aria-label="'+t+'"':at)+' class="c55'+(o.h?' off':'')+'"'+(o.c?' style="--t:'+o.c+';--d:'+o.d+'"':'')+'><em><img src="'+im+'" alt="" draggable="false" loading="lazy" style="object-position:'+(pos||'50% 50%')+'"'+(/swi\//.test(im)?' class="w"':'')+'></em><b>'+t+'</b>'+(s?'<small>'+s+'</small>':'')+(extra||'')+(ED?'<u data-x55="'+esc(k)+'">'+(o.h?'＋':'✕')+'</u>':'')+'</button>'}
 function grid(k,A,html){return '<div class="g55 '+(opt('s'))+' n'+cols(k)+(ED?' ed':'')+'" data-g55="'+k+'">'+A.filter(function(q){return ED||!q.h}).map(html).join('')+'</div>'}
 function chips(k){var c=function(n,v,t){var cur=n==='c'?cols(k):n==='m'?(L('home').m===undefined?1:L('home').m):opt(n);return '<button data-o55="'+n+':'+v+'" aria-pressed="'+(String(cur)===String(v))+'">'+t+'</button>'},r=function(t,h){return '<div class="or55"><span>'+t+'</span><div>'+h+'</div></div>'};
  return '<div class="op55"><p>'+T('Drag a box to move it. ✕ hides it, ＋ brings it back.','పెట్టెను లాగి జరపండి. ✕ దాచుతుంది, ＋ తిరిగి తెస్తుంది.','डिब्बे को खींचकर हटाएँ। ✕ छिपाता है, ＋ वापस लाता है।')+'</p>'+r(T('In a row','ఒక వరుసలో','एक पंक्ति में'),c('c',2,'2')+c('c',3,'3')+c('c',4,'4'))
   +r(T('Shape','ఆకారం','आकार'),c('s','sq',T('Square','చతురస్రం','चौकोर'))+c('s','ar',T('Temple','ఆలయం','मंदिर'))+c('s','ci',T('Circle','వృత్తం','गोल')))
   +(k==='home'?r(T('Top','పైన','ऊपर'),c('t','peacock',T('Peacock','నెమలి','मोर'))+c('t','ivory',T('Ivory','దంతం','हाथीदाँत'))+c('t','sunrise',T('Sunrise','ఉదయం','सूर्योदय')))+r(T('Practice','సాధన','अभ्यास'),c('p','card',T('Card','కార్డు','कार्ड'))+c('p','line',T('One line','ఒక వరుస','एक पंक्ति'))+c('p','off',T('Hide','దాచు','छिपाएँ')))+r(T('My sadhana','నా సాధన','मेरी साधना'),c('m',1,T('Show','చూపు','दिखाएँ'))+c('m',0,T('Hide','దాచు','छिपाएँ'))):'')
   +'<div class="dn55"><button data-o55="reset">'+T('Start again','మళ్ళీ మొదటి నుండి','फिर से')+'</button><button class="go" data-o55="done">✓ '+T('Done','సరే','ठीक है')+'</button></div></div>'}
 function edb(){return '<button class="ar55" data-o55="edit">✎ '+T('Arrange my boxes','నా పెట్టెలు అమర్చండి','मेरे डिब्बे सजाएँ')+'</button>'}
 function home(){var A=sort('home',Q.SX(),function(b){return b.k});
  return top()+(ED?chips('home'):prac(opt('p'))+sadh())+'<div class="ex55"><h3>'+T('Explore','అన్వేషించండి','खोजें')+'</h3></div>'+grid('home',A,function(q){var b=q.x;return cell(b.k,b.a||'data-m54="s:'+b.k+'"',b.im,'',b.t,b.s,{h:q.h,c:b.c,d:b.d})})+(ED?'<div class="dn55 z"><button class="go" data-o55="done">✓ '+T('Done','సరే','ठीक है')+'</button></div>':edb())+Q.foot()}
 ['d27','d28','d29'].forEach(function(k){HM[k]=function(){if(Q.prc())return '';if(Q.sec()){if(ED&&ED!==Q.sec())ED='';return Q.page()}if(ED&&ED!=='home')ED='';return home()}});
 /* contents of a section in the same boxes (list stays a list) */
 W.gr55=function(k,A){if(!on()||S.lt54==='l'&&!ED)return '';return (ED?chips(k):'')+grid(k,sort(k,A,function(x){return x[0]}),function(q){var x=q.x;return cell(x[0],x[0],x[1],x[2],x[3],x[4],{h:q.h},x[5]?'<s><q style="width:'+Math.min(100,x[5])+'%"></q></s>':'')})+(ED?'':edb())};
 function re(){var y=scrollY;sv();render();scrollTo(0,y)}
 /* ---- taps ---- */
 W.addEventListener('click',function(e){if(!on()||!e.target.closest)return;var c=e.target.closest,b;
  if(b=e.target.closest('[data-x55]')){e.preventDefault();e.stopPropagation();var o=LS(ED),k=b.getAttribute('data-x55'),h=o.h||(o.h=[]),i=h.indexOf(k);if(i>=0)h.splice(i,1);else h.push(k);return re()}
  if(e.target.closest('[data-e55]')){e.preventDefault();e.stopPropagation();return}
  if(b=e.target.closest('[data-o55]')){e.preventDefault();e.stopPropagation();var a=b.getAttribute('data-o55').split(':');
   if(a[0]==='edit'){ED=Q.sec()||'home';render();var g=document.querySelector('.op55');if(g)scrollTo(0,g.getBoundingClientRect().top+scrollY-12);return}if(a[0]==='done'){ED='';render();scrollTo(0,0);return}
   if(a[0]==='reset'){var z=ED;if(S.ly55)delete S.ly55[z];if(z!=='home'&&S.ly55&&S.ly55.home)delete S.ly55.home.s;return re()}
   LS(a[0]==='c'?ED:'home')[a[0]]=a[0]==='c'||a[0]==='m'?+a[1]:a[1];return re()}
  if(b=e.target.closest('[data-d55]')){e.preventDefault();e.stopPropagation();var v=b.getAttribute('data-d55');if(v.charAt(0)==='r'){v=+v.slice(1);OP=OP===v?-1:v;return re()}var D=S.dd55||(S.dd55=[]),j=D.indexOf(+v);if(j>=0)D.splice(j,1);else D.push(+v);return re()}
  if(b=e.target.closest('[data-t55]')){var t=b.getAttribute('data-t55'),A=S.ts55||(S.ts55={}),d=A[tdy()]||(A[tdy()]=[]);if(d.indexOf(t)<0)d.push(t);var ks=Object.keys(A);if(ks.length>60)delete A[ks[0]];sv()}
  if(c&&e.target.closest('.htabs'))ED=''},true);
 /* ---- drag: the box follows the finger, the others make room; the page scrolls near the edges ---- */
 function mv(x,y){var d=DR,el=d.el;el.style.transform='';var r=el.getBoundingClientRect();el.style.transform='translate('+(x-d.dx-r.left)+'px,'+(y-d.dy-r.top)+'px) scale(1.06)'}
 function hit(x,y){var g=DR.el.parentNode,A=[].slice.call(g.children),i,q,r,me=A.indexOf(DR.el);for(i=0;i<A.length;i++){q=A[i];if(q===DR.el)continue;r=q.getBoundingClientRect();if(x>r.left+r.width*.2&&x<r.right-r.width*.2&&y>r.top&&y<r.bottom){g.insertBefore(DR.el,i>me?q.nextSibling:q);return}}}
 function tick(){if(!DR)return;var y=DR.y,s=y<110?-9:y>innerHeight-150?9:0;if(s&&DR.on){scrollBy(0,s);mv(DR.x,DR.y);hit(DR.x,DR.y);mv(DR.x,DR.y)}DR.raf=requestAnimationFrame(tick)}
 document.addEventListener('pointerdown',function(e){if(!ED||!on()||e.target.closest('[data-x55]'))return;var el=e.target.closest('[data-e55]');if(!el)return;var r=el.getBoundingClientRect();DR={el:el,dx:e.clientX-r.left,dy:e.clientY-r.top,x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,id:e.pointerId};try{el.setPointerCapture(e.pointerId)}catch(x){}DR.raf=requestAnimationFrame(tick)});
 document.addEventListener('pointermove',function(e){if(!DR||e.pointerId!==DR.id)return;DR.x=e.clientX;DR.y=e.clientY;if(!DR.on){if(Math.abs(DR.x-DR.x0)+Math.abs(DR.y-DR.y0)<6)return;DR.on=1;DR.el.classList.add('dg')}e.preventDefault();mv(DR.x,DR.y);hit(DR.x,DR.y);mv(DR.x,DR.y)},{passive:false});
 function end(e){if(!DR||e&&e.pointerId!==DR.id)return;var d=DR;DR=null;cancelAnimationFrame(d.raf);d.el.classList.remove('dg');d.el.style.transform='';if(d.on)keep(d.el.parentNode)}
 function keep(g){LS(ED).o=[].map.call(g.children,function(q){return q.getAttribute('data-e55')});re()}
 document.addEventListener('pointerup',end);document.addEventListener('pointercancel',end);
 document.addEventListener('keydown',function(e){var el=ED&&document.activeElement&&document.activeElement.closest&&document.activeElement.closest('[data-e55]');if(!el||!/^Arrow(Left|Right)$/.test(e.key))return;e.preventDefault();var k=el.getAttribute('data-e55'),g=el.parentNode,n=e.key==='ArrowLeft'?el.previousElementSibling:el.nextElementSibling;if(!n)return;g.insertBefore(el,e.key==='ArrowLeft'?n:n.nextSibling);keep(g);var q=[].filter.call(document.querySelectorAll('[data-e55]'),function(x){return x.getAttribute('data-e55')===k})[0];if(q)q.focus()});
 /* numbers: always one line, smaller letters when there are many */
 function fit(){[].forEach.call(document.querySelectorAll('.nl55'),function(x){var f=16;x.style.fontSize='';while(x.scrollWidth>x.clientWidth+1&&f>11.5){f-=.5;x.style.fontSize=f+'px'}})}
 function fitP(){var x=document.querySelector('.pc55 p'),f=18;if(!x)return;x.style.fontSize='';x.style.whiteSpace='nowrap';while(x.scrollWidth>x.clientWidth+1&&f>14){f-=.5;x.style.fontSize=f+'px'}if(x.scrollWidth>x.clientWidth+1){x.style.fontSize='17px'}x.style.whiteSpace=''}
 var af=W.af43;W.af43=function(){var r=af.apply(this,arguments);if(on()){fit();fitP()}return r};W.addEventListener('resize',function(){if(on()){fit();fitP()}});
 var c=document.createElement('style');c.id='b655css';c.textContent=__CSS__;document.head.appendChild(c);
 if(on())try{render(1)}catch(e){}
})();
