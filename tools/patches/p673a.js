
/* ===== b673 ===== */
/* b673 (30 Dec 2026). Owner's eighth list (31 points) and "a quick glance for the day". Only the four new styles, except the saving of a finished verse.
   Files: a (practice, hands-free, my list), b (Japam, quiet time, acharyas, Today, glance, bell, return to settings).
   Data (this phone): S.rp73 {n,k:'r'|'l'|'y',d,t} a verse chanted to the end and not yet closed with Next; S.ca73 {d,ids} morning things carried to the evening; S.sp69.nm {id:name}, S.sp69.or [ids];
   S.cd73 {d,k:{}} stotras of the daily list chanted from their own page; S.hf69.{d,sp,or,hd,hv} dhyanam, pace, order, finished parts; S.hr73 {g,i,t,T,n} where hands-free stopped; S.hh73 waiting answer "did you chant along"; S.hp73 {d,v} heard today;
   S.q73 {m,s,d:{day:min}} quiet time; S.gl73 0 = no rolling line; S.mv73 0 = Home does not move; S.bl73 {id:day} lines of the bell already seen; S.nt73 {day:1} small act done. */
(function(){
 var W=window,H=W.x56,Y=W.x51,Q=W.x54,Z=W.x67,K9=W.b669,D=document;if(!H||!Z||!K9)return;var T=t34,X=Y.X,esc=Y.esc,PG=Q.PG,SY='art/sty/sym/',P='img/story/',pg=Z.pg,st=Z.st,L3=Z.L3,li=Z.li,s6=Z.s6,dt=Z.dt,c;
 function $(q,o){return (o||D).querySelector(q)}
 function R(){var y=scrollY;sv();render();scrollTo(0,y)}
 function rw(t,s,k){return '<div class="rw68 '+(k||'')+'"><span>'+t+'</span>'+s+'</div>'}
 function sg(a,L,v,k){return '<div class="sg68 '+(k||'')+'">'+L.map(function(x){return '<button data-m73="'+a+':'+x[0]+'" aria-pressed="'+(String(v)===String(x[0]))+'">'+x[1]+'</button>'}).join('')+'</div>'}
 function dy(){var h=new Date().getHours();return h>=15}

 /* ================= a verse chanted to the end is never asked again only because the last button was not tapped ================= */
 function settle(){var a=S.rp73;if(!a||a.t!==TRK)return;delete S.rp73;var n=+a.n;
  if(a.k==='l'){if(S.learned.indexOf(n)<0){S.learned.push(n);S.rev[n]={stage:0,due:addDays(1)};histMark(n,'l')}}
  else if(revDueToday(n)){if(a.k==='y'){var r=S.rev[n];S.rev[n]={stage:r.stage||0,due:addDays(1)}}else advanceRev(n);histMark(n,'r')}
  if(a.d===tdy()){addDay();endDay()}sv()}
 function endDay(){if(S.doneDay===tdy()){while(S.pos<V.length&&S.learned.indexOf(V[S.pos].n)>=0)S.pos++;return}if(S.pos>=V.length||mkList().length)return;S.pos=Math.min(S.pos+S.pace,V.length);while(S.pos<V.length&&S.learned.indexOf(V[S.pos].n)>=0)S.pos++;S.doneDay=tdy();S.doneAt=Date.now();try{S.dayv=S.dayv||{};(S.dayv[tdy()]=S.dayv[tdy()]||{l:[],r:[],k:[]}).f=1}catch(e){}}
 var rn=render;render=function(){try{if(S.rp73&&view==='home'&&!(RP&&RP.on))settle()}catch(e){console.log('b673',e)}var r=rn.apply(this,arguments);try{if(W.late73)W.late73()}catch(e){console.log('b673',e)}return r};

 /* how many times, and which one now: in words and in dots */
 var bn=W.bn71;W.bn71=function(ph,tg,pz,tot,i,w){var r=bn.apply(this,arguments);if(!r||tg||pz||RP.togin)return r;var it=LST[vi]||{},rv=it.r&&it.rt!=='recap',s=r[1].replace(/<b class="g3-n">.*?<\/b> /,''),d='',j;
  if(tot>1)for(j=1;j<=tot&&tot<6;j++)d+='<i class="'+(j<i?'d':j===i?'n':'')+'"></i>';d=d?'<span class="dt73">'+d+'</span>':'';
  if(tot<2)return rv?[r[0],T('Only once','ఒక్కసారి చాలు','केवल एक बार')]:r;
  return [r[0],'<b class="g3-n">'+(rv||!RP.x2?T('Time '+i+' of '+tot,tot+' లో '+i+'వ సారి',tot+' में से '+i+' बार'):T('2 times','2 సార్లు','2 बार'))+'</b> '+d+(rv?'':' '+s)]};
 /* one verse: when it was learned and last practised */
 W.vh73=function(n){var h=(S.hist||{})[n],r=(S.rev||{})[n],o=[];if(S.learned.indexOf(n)<0)return '';if(h&&h.l&&!h.la)o.push(T('Learned ','నేర్చుకున్నది ','सीखा ')+dt(h.l));if(h&&h.p)o.push(T('last practised ','చివరి సాధన ','पिछला अभ्यास ')+dt(h.p));if(r&&r.due)o.push(T('next revision ','తదుపరి రివిజన్ ','अगला दोहराव ')+dt(r.due));return o.length?'<p class="vh73">'+o.join(' · ')+'</p>':''};

 /* ================= hands-free: order, pace, go on where it stopped, and what counts ================= */
 function hf(){return K9.hf()}
 function ord(){var a=hf().or||[],A=['d','v','f','j'].concat((S.sh67||[]).filter(function(x){return x.k==='au'}).map(function(x){return 'x_'+x.id}));return a.filter(function(k){return A.indexOf(k)>=0}).concat(A.filter(function(k){return a.indexOf(k)<0}))}
 function srt(A,f){var o=ord();return A.map(function(x,i){return [o.indexOf(f(x)),i,x]}).sort(function(a,b){return a[0]-b[0]||a[1]-b[1]}).map(function(x){return x[2]})}
 W.hx73=function(L){if(!st())return;L.push(['d','lot',T('Dhyānam','ధ్యానం','ध्यानम्'),T('8 opening verses','8 ధ్యాన శ్లోకాలు','8 ध्यान श्लोक')]);var A=srt(L,function(x){return x[0]});L.length=0;A.forEach(function(x){L.push(x)})};
 W.or73=function(A){if(hf().d)for(var i=8;i;i--)A.unshift({k:'d',t:T('Dhyānam ','ధ్యానం ','ध्यानम् ')+i+' / 8',u:'audio/dhy/d'+i+'.m4a'});return srt(A,function(q){return q.k==='x'?q.id:q.k})};
 function sig(){var a=hf(),j=K9.J();return JSON.stringify([ord().filter(function(k){return a[k]}),a.r,j.g,(S.jp65||{}).m])}
 function can(){var r=S.hr73;return r&&(r.i||r.t>20)&&Date.now()-r.T<864e5&&r.g===sig()?r:null}
 var GO=0,LS=0;W.rs73=function(F){var r=GO&&can(),i;GO=0;if(!r)return [0,0];i=F.findIndex(function(q){return q.t.replace(/<[^>]*>/g,'')===r.n});return i<0?[0,0]:[i,Math.max(0,r.t-3)]};
 W.sk73=function(a,t){var f=function(){if(a.currentTime<t-2)try{a.currentTime=t}catch(e){}};a.addEventListener('loadedmetadata',f,{once:true});a.addEventListener('playing',function(){setTimeout(f,150)},{once:true})};
 W.rt73=function(k){return k==='j'?1:+hf().sp||1};
 W.sv73=function(F,i,t){if(Date.now()-LS<4000||i<0||!F[i])return;LS=Date.now();S.hr73={g:sig(),i:i,t:Math.round(t),T:LS,n:F[i].t.replace(/<[^>]*>/g,'')};sv()};
 function ask(h,v){var L=Object.keys(v).map(Number),due=L.filter(revDueToday),nw=L.filter(function(n){return S.learned.indexOf(n)<0});if(L.length)S.hp73={d:tdy(),v:1};if(!h.f&&!due.length)return nw.length||h.v?{t:nw}:null;S.hh73={d:tdy(),sl:K9.slot(),f:h.f?1:0,v:due,j:h.j?1:0};return S.hh73}
 function askT(q){var A=[];if(q.f)A.push(T('the Sahasranamam','సహస్రనామం','सहस्रनाम'));if(q.v.length)A.push(T('verse','శ్లోకం','श्लोक')+' '+q.v.join(', '));return A.join(' + ')}
 W.he73=function(ok,h,v){if(ok)delete S.hr73;var q=ask(h,v);sv();if(q&&q.d){render();H.sheet('<div class="b fi69 fh73"><h2>🙏 '+T('Did you chant along aloud?','మీరు కూడా పైకి పఠించారా?','क्या आपने साथ में बोला?')+'</h2><p>'+askT(q)+'</p><button class="go66" data-m73="hy">✓ '+T('Yes, I chanted: count it','అవును, పఠించాను: లెక్కించు','हाँ, मैंने बोला: गिनें')+'</button><button class="mr66" data-m73="hn">'+T('I only listened','విన్నాను మాత్రమే','केवल सुना')+'</button><p class="nt67">'+(q.j?T('Your japam is already counted. ','మీ జపం ఇప్పటికే లెక్కలో ఉంది. ','आपका जप पहले ही गिन लिया। '):'')+T('A new verse still needs its practice, once.','కొత్త శ్లోకానికి మాత్రం ఒకసారి సాధన కావాలి.','नए श्लोक का अभ्यास एक बार ज़रूरी है।')+'</p></div>');return}
  if(ok)H.say('🙏 '+T('Complete','పూర్తయింది','पूरा हुआ')+(q?'. '+T('Heard. Now practise it once.','విన్నారు. ఇప్పుడు ఒకసారి సాధన చేయండి.','सुन लिया। अब एक बार अभ्यास करें।'):''))};
 function ansH(y){var q=S.hh73;delete S.hh73;H.shut();if(q&&y){if(q.f){S.parc=(S.parc||0)+1;mark('v',q.sl)}var n=0;(q.v||[]).forEach(function(v){if(revDueToday(v)){advanceRev(v);histMark(v,'r');n++}});if(n){addDay();endDay()}H.say('🙏 '+T('Counted','లెక్కించాం','गिना गया'))}R()}
 function pend(){var q=S.hh73;if(!q)return '';if(q.d!==tdy()){delete S.hh73;return ''}return '<section class="hp73"><p>🎧 '+T('You played ','మీరు విన్నది: ','आपने चलाया: ')+askT(q)+T(' hands-free. Did you chant along?','. కలిసి పఠించారా?','। क्या साथ में बोला?')+'</p><div><button class="y" data-m73="hy">✓ '+T('Yes, count it','అవును, లెక్కించు','हाँ, गिनें')+'</button><button data-m73="hn">'+T('I only listened','విన్నాను','केवल सुना')+'</button></div></section>'}
 /* the app was closed while it played */
 (function(){var a=S.hf69;if(!a||!a.hd&&!a.hv)return;var h=a.hd||{},v=a.hv||{},d=S.hr73&&new Date(S.hr73.T).toDateString()===new Date().toDateString();delete a.hd;delete a.hv;delete a.fd;if(d)ask(h,v);sv()})();
 pg('hf',function(g){var h=g.h||'',a=hf(),o=ord(),r=K9.run()[1]<0&&can();
  h=h.replace(/<button data-m69="ft:([^"]+)"[\s\S]*?<\/button>/g,function(m,k){return '<div class="fr73">'+m+'<button class="up" data-m73="hu:'+k+'"'+(o.indexOf(k)<1?' disabled':'')+' aria-label="'+T('Move up','పైకి','ऊपर')+'">↑</button></div>'});
  var i=h.indexOf('<section class="gp68 o"><div>');if(i>0)h=h.slice(0,i+29)+rw(T('Pace','వేగం','गति'),sg('hs',[['0.85',T('Slow','నెమ్మది','धीमा')],['1',T('Normal','సాధారణం','सामान्य')],['1.2',T('Quick','వేగం','तेज़')]],+a.sp||1))+h.slice(i+29);
  if(r)h=h.replace(/<button class="go66" data-m69="fg"[^>]*>[\s\S]*?<\/button>/,function(m){return '<button class="go66" data-m73="hr">▶ '+T('Continue: ','కొనసాగించు: ','जारी रखें: ')+r.n+' · '+Math.floor(r.t/60)+':'+('0'+r.t%60).slice(-2)+'</button>'+m.replace('go66','mr66').replace(/>[\s\S]*</,'>↺ '+T('Start from the beginning','మొదటి నుండి','शुरू से')+'<')});
  h=h.replace(/<ol class="ti69">/,function(m){return '<ul class="wc73"><li>'+T('Japam: counted by itself.','జపం: తనే లెక్కిస్తుంది.','जप: अपने आप गिना जाता है।')+'</li><li>'+T('Verses to revise and the Sahasranamam: the app asks once at the end if you chanted along.','రివిజన్ శ్లోకాలు, సహస్రనామం: చివర కలిసి పఠించారా అని ఒకసారి అడుగుతుంది.','दोहराने के श्लोक और सहस्रनाम: अंत में एक बार पूछता है कि साथ में बोला क्या।')+'</li><li>'+T('A new verse: hearing helps, but it is learned in Practice.','కొత్త శ్లోకం: వినడం సాయపడుతుంది, కానీ సాధనలోనే నేర్చుకుంటారు.','नया श्लोक: सुनना सहायक है, पर सीखना अभ्यास में होता है।')+'</li></ul>'+m}).replace(T('Use the phone even less','ఫోన్ ఇంకా తక్కువ వాడండి','फ़ोन और भी कम'),T('What counts, and small tips','ఏది లెక్కలోకి వస్తుంది, చిట్కాలు','क्या गिना जाता है, और सुझाव'));
  g.h=h;return g});
 var hc=W.hc70;W.hc70=function(){var h=hc(),r=K9.run()[1]<0&&can();if(r)h=h.replace('data-m69="fg"','data-m73="hr"').replace(/<small>[\s\S]*?<\/small>/,'<small>'+T('Continue: ','కొనసాగించు: ','जारी रखें: ')+r.n+'</small>');return h.replace(/<p class="nt71">[\s\S]*?<\/p>/,'')};

 /* ================= my list: tick, add, remove, move and rename in one place ================= */
 function sp(){return K9.sp()}
 function mark(id,sl,off){var a=S.sd69||(S.sd69={}),d=a[tdy()]||(a[tdy()]={}),x=d[id]||(d[id]={});if(off)delete x[sl];else x[sl]=1}
 function on(x){return x.own||K9.cf(x.id).on}
 W.qi73=function(got){var q=S.q73||{};return {id:'q',im:SY+'lot.webp',t:T('Nārāyaṇa time','నారాయణ సమయం','नारायण समय'),s:T((q.m||5)+' quiet minutes','ప్రశాంతంగా '+(q.m||5)+' నిమిషాలు','शांति के '+(q.m||5)+' मिनट'),d:function(sl){return got('q',sl)},p:0,c:'data-m54="s:qt"',g:'data-m73="qg"'}};
 function cd(){var a=S.cd73;return a&&a.d===tdy()?a:S.cd73={d:tdy(),k:{}}}
 W.nm73=function(A){if(!st())return A;var N=sp().nm||{},o=sp().or||[];A.forEach(function(x){if(N[x.id])x.t=esc(N[x.id]);if(x.id==='l'&&(S.hp73||{}).d===tdy()&&!X.done())x.s='🎧 '+T('Heard today','ఈరోజు విన్నారు','आज सुना')+' · '+x.s;if(x.id==='c'){var q=W.x62.DQ(),n=q.l.filter(cOk).length;if(n&&n<q.l.length&&!q.f)x.s=T(n+' of '+q.l.length+' chanted',q.l.length+' లో '+n+' అయ్యాయి',q.l.length+' में से '+n+' हुए')}});return A.map(function(x,i){var j=o.indexOf(x.id);return [j<0?50+i:j,x]}).sort(function(a,b){return a[0]-b[0]}).map(function(x){return x[1]})};
 /* what was not done in the morning is waiting in the evening */
 W.co73=function(x,sl){if(!st()||sl!=='e'||x.w!=='m'||!dy())return 0;var a=S.ca73;if(!a||a.d!==tdy())a=S.ca73={d:tdy(),ids:[]};if(a.ids.indexOf(x.id)<0){if(x.d(''))return 0;a.ids.push(x.id)}if(!x.d(''))x.s='🌅 '+T('From the morning','ఉదయం నుండి','सुबह का')+' · '+x.s;return 1};
 W.ck73=function(x,sl){return st()?'<button class="ck73" data-m73="tk:'+x.id+':'+(sl||K9.slot())+'" aria-label="'+T('Done without the app: ','యాప్ లేకుండా చేశాను: ','ऐप के बिना किया: ')+x.t+'"></button>':''};
 var OPN=0,OC='';setInterval(function(){var a=$('#b20tp')&&W.b20At&&W.b20At();if(!a||D.hidden)return;if(OC!==a.c){OC=a.c;OPN=0}OPN+=3},3000);
 function cOk(k){var q=W.x62.DQ(),i=q.l.indexOf(k);return !!cd().k[k]||i>=0&&i<q.i&&(q.s||[]).indexOf(k)<0||k==='vsn'&&(((S.lg67||{})[tdy()]||{}).p>0)}
 W.sg73=function(c){if(!st())return;var q=W.x62.DQ(),k=q.l.indexOf(c)>=0?c:c==='tp'&&q.l.indexOf('tpd')>=0?'tpd':'';if(!k||cd().k[k]||OPN<W.x62.mn(k)*60*.3)return;cd().k[k]=1;OPN=0;var n=q.l.filter(cOk).length;if(n===q.l.length&&!X.day().c){X.day().c=1;W.lg69('c');H.say('🙏 '+T('Today’s chanting is complete','ఈరోజు పఠనం పూర్తయింది','आज का पाठ पूरा हुआ'))}else H.say('✓ '+W.x62.nm(k)+' · '+n+' / '+q.l.length);sv()};
 var sa=W.sa69;W.sa69=function(h){var o=sa(h);if(!st())return o;o=o.replace(/<button class="lk66 tk71"[\s\S]*?<\/button>/,'').replace(/(<div class="dn69"><b>)/,'$1');var i=o.indexOf('<div class="rs69">'),p=pend();if(p){if(i<0)i=o.indexOf('<div class="dn69">');o=i<0?o+p:o.slice(0,i)+p+o.slice(i)}
  return o.replace(/<p class="nt71">[\s\S]*?<\/p>/,'')};
 var EN='';
 function edS(){var two=K9.two(),A=K9.items(),L=A.filter(on),F=A.filter(function(x){return !on(x)}),sl=K9.slot(),y=($('#sh56 .p')||{}).scrollTop||0,W3={m:'🌅',e:'🌙',b:'🌅🌙'};
  H.sheet('<div class="b ed73"><h2>'+T('My list','నా జాబితా','मेरी सूची')+'</h2><p>'+T('Tap the circle for anything done with a book, a teacher or by heart.','పుస్తకంతో, గురువుతో లేదా కంఠస్థంగా చేసినవాటికి వృత్తం నొక్కండి.','पुस्तक, गुरु या कंठ से किया हो तो गोला दबाएँ।')+'</p>'
   +L.map(function(x,i){var w=x.own?x.w||'m':K9.cf(x.id).w,d=x.d(two&&w==='b'?sl:'');return '<div class="r"><button class="ck73'+(d?' on':'')+'" data-m73="et:'+x.id+'" aria-pressed="'+!!d+'" aria-label="'+T('Done','అయింది','हो गया')+': '+x.t+'">'+(d?'✓':'')+'</button>'+(EN===x.id?'<input id="en73" maxlength="40" value="'+x.t.replace(/"/g,'&quot;')+'" aria-label="'+T('New name','కొత్త పేరు','नया नाम')+'"><button class="g" data-m73="en:'+x.id+'">'+T('Save','సేవ్','सहेजें')+'</button>':'<b>'+x.t+'</b>'+(two?'<button data-m73="ew:'+x.id+'" aria-label="'+T('Morning, evening or both','ఉదయం, సాయంత్రం, రెండూ','सुबह, शाम या दोनों')+'">'+W3[w]+'</button>':'')+'<button data-m73="eu:'+x.id+'"'+(i?'':' disabled')+' aria-label="'+T('Move up','పైకి','ऊपर')+'">↑</button><button data-m73="er:'+x.id+'" aria-label="'+T('Rename','పేరు మార్చు','नाम बदलें')+'">✎</button><button data-m73="ex:'+x.id+'" aria-label="'+T('Remove','తీసేయి','हटाएँ')+'">✕</button>')+'</div>'}).join('')
   +'<h3>＋ '+T('Add','చేర్చండి','जोड़ें')+'</h3><div class="ch">'+F.map(function(x){return '<button data-m73="ea:'+x.id+'">＋ '+x.t+'</button>'}).join('')+'</div><div class="ad"><input id="ed73" maxlength="60" placeholder="'+T('Your own: walk, sandhya, reading…','మీది: నడక, సంధ్య, పఠనం…','अपना: सैर, संध्या, पढ़ना…')+'" aria-label="'+T('Your own','మీది','अपना')+'"><button data-m73="eo">'+T('Add','చేర్చు','जोड़ें')+'</button></div>'
   +'<details class="fd68"><summary>? '+T('How is each one counted?','ఒక్కొక్కటి ఎలా లెక్కిస్తారు?','हर एक कैसे गिना जाता है?')+'</summary><div><ul class="wc73">'+[
     ['Learn','నేర్చుకోండి','सीखें','today’s revision and the new verse are finished. Morning or evening, both count the same.','నేటి రివిజన్, కొత్త శ్లోకం పూర్తయితే. ఉదయమైనా సాయంత్రమైనా ఒకటే.','आज का दोहराव और नया श्लोक पूरा होने पर। सुबह हो या शाम, एक समान।'],
     ['Chant','పఠనం','पाठ','every stotra of your daily list is chanted to the end, together or one by one.','మీ జాబితాలోని ప్రతి స్తోత్రం చివరి వరకు పఠిస్తే, కలిపి లేదా విడివిడిగా.','सूची का हर स्तोत्र अंत तक बोलने पर, साथ में या अलग-अलग।'],
     ['Parayanam','పారాయణం','पारायण','the whole Sahasranamam is chanted, also hands-free if you say you chanted along.','మొత్తం సహస్రనామం పఠిస్తే. హ్యాండ్స్-ఫ్రీలో కలిసి పఠించినా.','पूरा सहस्रनाम बोलने पर, हैंड्स-फ़्री में साथ बोला हो तब भी।'],
     ['Japam','జపం','जप','your malas or minutes are reached. It counts by itself.','మీ మాలలు లేదా నిమిషాలు చేరితే. తనే లెక్కిస్తుంది.','आपकी मालाएँ या मिनट पूरे होने पर। अपने आप गिनता है।']].concat(X.sw()?[['Swadhyayam','స్వాధ్యాయం','स्वाध्याय','your minutes for the day are heard.','ఆ రోజు నిమిషాలు వింటే.','दिन के मिनट सुनने पर।']]:[]).map(function(z){return '<li><b>'+T(z[0],z[1],z[2])+':</b> '+T(z[3],z[4],z[5])+'</li>'}).join('')+'<li>'+T('What is left from the morning moves to the evening by itself.','ఉదయం మిగిలినవి తమంతట తామే సాయంత్రానికి వెళ్తాయి.','सुबह का बचा हुआ अपने आप शाम में आ जाता है।')+'</li></ul></div></details>'
   +'<button class="lk66" data-m54="s:pl" data-c70="1">'+T('Reminder times and more','గుర్తుచేత సమయాలు, ఇంకా','रिमाइंडर का समय और बहुत कुछ')+' ›</button><button class="go66" data-m56="x">'+T('Done','సరే','हो गया')+'</button></div>');$('#sh56 .p').scrollTop=y;var i=$('#en73');if(i){i.focus();i.select()}}
 function it(id){return K9.items().filter(function(x){return x.id===id})[0]}
 function setW(id,f){var o=sp().own.filter(function(z){return z.id===id})[0];if(o)f(o);else{var c0=K9.cf(id),z={on:c0.on,w:c0.w};f(z);sp().it[id]=z}}

 W.addEventListener('click',function(e){var t=e.target;if(!t.closest)return;var x=t.closest('[data-m73]');if(!x||x.disabled)return;var a=x.getAttribute('data-m73').split(':'),v=a.slice(1).join(':'),b,i;
  var E9=function(){R();edS()};
  switch(a[0]){
   case 'hy':ansH(1);break;case 'hn':ansH(0);break;
   case 'hr':GO=1;i=D.createElement('button');i.setAttribute('data-m69','fg');i.style.display='none';D.body.appendChild(i);i.click();i.remove();break;
   case 'hs':hf().sp=+v;b=K9.au();if(b&&K9.run()[1]>=0&&K9.run()[0]!=='l')b.playbackRate=b.defaultPlaybackRate=+v;R();break;
   case 'hu':b=ord();i=b.indexOf(v);if(i>0){b.splice(i,1);b.splice(i-1,0,v);hf().or=b}R();break;
   case 'tk':mark(a[1],a[2]);R();H.say('✓ '+T('Marked done. Undo with ✎ Edit.','అయిందని గుర్తించాం. ✎ మార్చుతో తిరిగి తీయవచ్చు.','हो गया माना। ✎ बदलें से वापस लें।'));break;
   case 'ed':EN='';edS();break;
   case 'et':b=it(v);i=K9.slot();var g=((S.sd69||{})[tdy()]||{})[v]||{},w=b.own?b.w||'m':K9.cf(v).w,dn=b.d(K9.two()&&w==='b'?i:'');if(!dn)mark(v,i);else if(g.m||g.e){if(w==='b'&&K9.two())mark(v,i,1);else{mark(v,'m',1);mark(v,'e',1)}if(it(v).d(K9.two()&&w==='b'?i:''))H.say(T('Done in the app today','ఈరోజు యాప్‌లో పూర్తయింది','आज ऐप में पूरा हुआ'))}else H.say(T('Done in the app today','ఈరోజు యాప్‌లో పూర్తయింది','आज ऐप में पूरा हुआ'));E9();break;
   case 'ew':setW(v,function(z){z.w=(v==='l'||v==='s'?{m:'e',e:'m',b:'m'}:{m:'e',e:'b',b:'m'})[z.w||'m']});E9();break;
   case 'eu':b=K9.items().filter(on).map(function(z){return z.id});i=b.indexOf(v);if(i>0){b.splice(i,1);b.splice(i-1,0,v);sp().or=b}E9();break;
   case 'er':EN=v;edS();break;case 'en':b=$('#en73').value.trim();i=sp().own.filter(function(z){return z.id===v})[0];if(i){if(b)i.n=b}else{sp().nm=sp().nm||{};if(b)sp().nm[v]=b;else delete sp().nm[v]}EN='';E9();break;
   case 'ex':if(sp().own.some(function(z){return z.id===v}))sp().own=sp().own.filter(function(z){return z.id!==v});else setW(v,function(z){z.on=0});E9();break;
   case 'ea':setW(v,function(z){z.on=1});E9();break;case 'eo':b=$('#ed73').value.trim();if(!b)break;sp().own.push({id:'w'+Date.now().toString(36),n:b,w:K9.slot()});E9();break;
   default:if(!W.act73||!W.act73(a,v,x))return}
  e.preventDefault();e.stopPropagation()},true);
