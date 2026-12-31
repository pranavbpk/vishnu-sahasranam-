/* ===== b686 (1 Jan 2027). Owner's list of 1 Jan 2027 (16 points, and Narayana time at a set time). Only the four new styles, except the fixes (language, parayanam size, japam before the Lord).
   a: one sound engine behind the voice (S.bg86 {s sound, l 1..3 strength, p pace, pa in Parayanam, hf in hands-free}; files audio/bell/bg/<sound>-<strength>.m4a, because an iPhone does not let a page change loudness).
      Hands-free as one list for each part of the day that he makes himself (S.hl86 {m,a,e:[{k,n}]}), the same list as "Start all" on Home. A stotra without a recording plays as words on the screen with the tanpura, page by page.
      The player (#pl86): words of what is playing in his letters and language, calm colours (S.pc86), move anywhere.
      S.hr86 where it stopped; S.hg86 0|1|2 gap in japam; S.rp86 1 = a pause after each verse to say it back; S.au86 {stotra: id of an audio in My shelf}.
   b: Narayana time (108 qualities, the way to Vaikuntha, own words S.q73.tx, look of the words S.tx86, a set time S.nt86), Home picture S.hp86, morning and evening open and close (S.mc86), Today, touch to change, find a setting. ===== */
(function(){
 var W=window,H=W.x56,Y=W.x51,Q=W.x54,Z=W.x67,K9=W.b669,D=document,h7=W.h674;if(!W.hid77||!W.hfs86)return;
 var T=t34,st=Z.st,L3=Z.L3,s6=Z.s6,li=Z.li,$=h7.$,all=h7.all,el=h7.el,R=h7.R,X=Y.X,esc=Y.esc,plain=W.u76.plain,I=W.u76.I,SY='art/sty/sym/',P='img/story/';
 function mm(n){n=Math.max(1,Math.round(n));return n<60?n+' '+T('min','నిమి.','मिनट'):Math.floor(n/60)+' '+T('h','గం.','घं.')+(n%60?' '+n%60+' '+T('min','నిమి.','मिनट'):'')}
 function ms(s){s=Math.max(0,Math.round(s));return Math.floor(s/60)+':'+('0'+s%60).slice(-2)}
 function wait(f){setTimeout(f,0)}
 W.b686={};

 /* ================= language: Hindi letters no longer stay behind when another language is chosen ================= */
 W.ln86=function(){if((S.main||'sa')==='sa')S.rd=S.lang==='hi'?'hi':'sa';try{var c=b86Sc();FCSC=c;S.fcscr=c;FCLG={}}catch(e){}sv()};
 if(S.rd==='hi'&&S.lang!=='hi'||S.rd==='sa'&&S.lang==='hi')W.ln86();
 W.ra86=function(){var c=S.main||'sa',k=S.prshow==='scr'?'off':(S.rde||c==='en'||c==='sa'&&S.lang!=='hi')?'en':'same',nm=c==='te'?'తెలుగు':S.lang==='hi'&&c==='sa'?'हिन्दी':'';
  return '<h4>'+T('Read aloud is written in','పలికే వరుస లిపి','बोलने की पंक्ति की लिपि')+'</h4><div class="sg67">'+(nm?[['same',nm]]:[]).concat([['en','English'],['off',T('Off','వద్దు','बंद')]]).map(function(x){return '<button data-m86="ra:'+x[0]+'" aria-pressed="'+(k===x[0])+'">'+x[1]+'</button>'}).join('')+'</div>'};

 /* ================= the sound behind the voice ================= */
 var SN=[['0',['None','వద్దు','नहीं'],''],['tan',['Tanpura','తంబూరా','तानपूरा'],'veena'],['murali',['Krishna’s flute','కృష్ణుని మురళి','कृष्ण की मुरली'],'flute'],['veena',['Veena','వీణ','वीणा'],'veena'],['flute',['High flute','పై స్వరం వేణువు','ऊँची बाँसुरी'],'flute'],['ksheera',['Milk ocean','పాల సముద్రం','क्षीर सागर'],'sea'],['dawn',['Temple at dawn','ఉదయపు ఆలయం','भोर का मंदिर'],'bell'],['river',['Kāverī river','కావేరి నది','कावेरी नदी'],'sea']];
 function bg(){var a=S.bg86||(S.bg86={s:'tan',l:2,p:1,pa:0,hf:1});return a}
 function url(){var b=bg();return b.s==='0'?'':'audio/bell/bg/'+b.s+'-'+b.l+'.m4a'}
 var BG=null,BU='',ON=0,OK=0,OT=0;
 function mk(){if(!BG){BG=new Audio();BG.preload='auto'}return BG}
 function play(on){clearTimeout(OT);ON=on?1:0;var u=url();if(!on||!u){if(BG)BG.pause();return}mk();if(BU!==u){BU=u;BG.src=u;BG.loop=true}try{BG.preservesPitch=BG.webkitPreservesPitch=true}catch(e){}BG.defaultPlaybackRate=BG.playbackRate=+bg().p||1;if(BG.paused){var p=BG.play();if(p&&p.catch)p.catch(function(){})}OK=1}
 function off(ms9){clearTimeout(OT);OT=setTimeout(function(){play(0)},ms9||0)}
 /* the iPhone lets a sound start by itself only after it was once started inside a touch */
 D.addEventListener('click',function(){if(OK||ON||!bg().pa&&!(S.nt86||{}).a)return;OK=1;mk();BU='';BG.loop=false;BG.src='audio/bell/silence.m4a';var p=BG.play();if(p&&p.catch)p.catch(function(){OK=0})},true);
 function hfOn(){var a=W.hq74();return a.i>=0&&a.q[a.i]?a:null}
 function hook(a,want){if(!a||a.b86)return;a.b86=1;['play','playing'].forEach(function(k){a.addEventListener(k,function(){if(want())play(1)})});a.addEventListener('pause',function(){if(ON&&!a.ended)off(hfOn()&&a===W.hq74().a?250:1300)});a.addEventListener('ended',function(){if(ON)off(6000)});if(!a.paused&&want())play(1)}
 function wantH(){var a=hfOn(),q=a&&a.q[a.i];return !!q&&bg().hf&&q.k!=='q'}
 setInterval(function(){try{if(typeof fcEl!=='undefined'&&fcEl)hook(fcEl,function(){return bg().pa&&!hfOn()&&!!FCA.k});var a=hfOn();if(a)hook(a.a,wantH);
   if(ON&&!PV&&!a&&!(typeof fcEl!=='undefined'&&fcEl&&!fcEl.paused)&&!BG.paused&&!OT)off(1300);tn()}catch(e){}},700);
 var PV=0;function prev(){if(ON&&!PV)return play(1);PV=1;play(1);clearTimeout(W.pv86);W.pv86=setTimeout(function(){PV=0;var a=hfOn();if(!(a&&!a.a.paused||typeof fcEl!=='undefined'&&fcEl&&!fcEl.paused))play(0)},9000)}
 function sg(a,L,v,c){return '<div class="sg68 '+(c||'')+'">'+L.map(function(x){return '<button data-m86="'+a+':'+x[0]+'" aria-pressed="'+(String(v)===String(x[0]))+'">'+x[1]+'</button>'}).join('')+'</div>'}
 function sndB(){var b=bg();return '<h3>'+T('Which sound','ఏ శబ్దం','कौन सी ध्वनि')+'</h3><div class="sn86">'+SN.map(function(x){return '<button data-m86="bs:'+x[0]+'" aria-pressed="'+(b.s===x[0])+'">'+(b.s===x[0]?'✓ ':'')+L3(x[1])+'</button>'}).join('')+'</div>'
   +(b.s==='0'?'':'<h3>'+T('How loud','ఎంత గట్టిగా','कितनी तेज़')+'</h3>'+sg('bl',[[1,T('Soft','మెల్లగా','धीमी')],[2,T('Medium','మధ్యస్థం','मध्यम')],[3,T('Stronger','కొంచెం గట్టిగా','थोड़ी तेज़')]],b.l)+'<h3>'+T('Pace','వేగం','गति')+'</h3>'+sg('bp',[['0.7',T('Very slow','చాలా నెమ్మది','बहुत धीमी')],['0.85',T('Slow','నెమ్మది','धीमी')],['1',T('Normal','మామూలు','सामान्य')],['1.2',T('Quick','వేగం','तेज़')]],b.p))
   +'<h3>'+T('Where','ఎక్కడ','कहाँ')+'</h3>'+[['pa',T('In Parayanam','పారాయణంలో','पारायण में')],['hf',T('In hands-free','ఫోన్ పక్కన పెట్టి వినేటప్పుడు','फ़ोन रखकर सुनते समय')]].map(function(x){return '<button class="sr75" role="switch" aria-checked="'+!!b[x[0]]+'" data-m86="bw:'+x[0]+'"><b>'+x[1]+'</b><i></i></button>'}).join('')}
 function sndS(){H.sheet('<div class="b hs75 snd86"><h2>🎵 '+T('Sound behind the chant','పఠనం వెనుక శబ్దం','पाठ के पीछे की ध्वनि')+'</h2><p>'+T('It stays under the voice. Tap one to hear it.','ఇది గొంతు కింద మెల్లగా ఉంటుంది. వినడానికి నొక్కండి.','यह आवाज़ के नीचे रहती है। सुनने के लिए दबाएँ।')+'</p>'+sndB()+'<button class="go66" data-m56="x">'+T('Done','సరే','हो गया')+'</button></div>')}
 W.b686.snd=sndS;W.b686.bg=bg;W.b686.play=play;W.b686.el=function(){return BG};
 /* the button in the Parayanam window, to the right of the player */
 function tn(){var f=$('#app .fnd'),b=$('.tn86',f||D);if(!f||!$('.fnd-c',f)){if(b)b.remove();return}var c=$('[data-act="fcwhole"],[data-act=fcpz],.fnd-pp',f),h=T('Tanpura','తంబూరా','तानपूरा'),b9=bg(),o=b9.pa&&b9.s!=='0';if(!b){b=D.createElement('button');b.className='tn86 notr';b.setAttribute('data-m86','snd');f.appendChild(b)}var z='<i>♫</i><span>'+(o?L3(SN.filter(function(x){return x[0]===b9.s})[0][1]).split(' ')[0]:h)+'</span>';if(b.__h!==z+o){b.__h=z+o;b.innerHTML=z;b.setAttribute('aria-pressed',!!o);b.setAttribute('aria-label',T('Sound behind the chant','పఠనం వెనుక శబ్దం','पाठ के पीछे की ध्वनि'))}
  var s=$('.fcst-b,[data-act=fcrst],[data-act=fcrestart]',f)||all('button',f).filter(function(x){return /^\W*Start\W*$/i.test(x.textContent.trim())||x.textContent.trim()==='↺Start'})[0];if(s){var r=s.getBoundingClientRect();b.style.top=Math.round(r.top)+'px';b.style.height=Math.round(r.height)+'px';b.style.right=Math.round(r.left)+'px';b.style.display=''}else b.style.display='none'}

 /* ================= texts of the stotras, page by page ================= */
 var TX={},ID={nk:'nk',hc:'hc',tp:'tp',lk:'lk'};
 function te1(l){return /[\u0900-\u097f]/.test(l)?toTe(l):l}
 function de1(l){return /[\u0c00-\u0c7f]/.test(l)?W.b10Sc.d(l):l}
 function cl(l){return l.replace(/\s*[|।॥‖]+[\s\d०-९౦-౯|।॥]*$/,'').trim()}
 function pg1(te,sa,lb,m,sp){return {te:te.map(cl),sa:sa.map(cl),lb:lb,m:m,sp:sp||''}}
 function parts(L){var o=[],s='';L.forEach(function(l){if(l==='~')return;if(l.charAt(0)==='@')s=l.slice(1);else o.push(l)});return {l:o,s:s}}
 function lbl(p,i){var t=S.lang==='te'?p.te:S.lang==='hi'?p.hi:'';if(t)return t;var n=/^\d+$/.test(p.chip||'')?p.chip:'',b=/^Taniyan/.test(p.lb)?T('Taniyan ','తనియన్ ','तनियन ')+p.lb.replace(/\D/g,''):/^Doh/.test(p.lb)?T('Dohā ','దోహా ','दोहा ')+p.lb.replace(/\D/g,''):/^Dhy/.test(p.lb)?T('Dhyānam','ధ్యానం','ध्यानम्'):'';return b||(n?(/suram/.test(p.lb)?T('Pāśuram ','పాశురం ','पाशुरम '):/Chaup/.test(p.lb)?T('Chaupāī ','చౌపాయి ','चौपाई '):T('Verse ','శ్లోకం ','श्लोक '))+n:p.lb||String(i+1))}
 function load(id){if(TX[id])return Promise.resolve(TX[id]);
  if(ID[id])return new Promise(function(ok,no){var done=0;st31Load(id,function(){if(done)return;done=1;var d=ST31D[id],m=d.mean&&d.mean.m||{};TX[id]=d.text.parts.map(function(p,i){var a=parts(p.l),mk=p.mk!=null?p.mk:i+1,q=m[mk];return pg1(p.t&&p.t.length?p.t:a.l.map(te1),a.l.map(de1),p,q&&(id!=='tp'||mk)?[q.c||q.en,q.ct||q.te,q.ch||q.hi]:null,a.s)});ok(TX[id])});setTimeout(function(){if(!done)no()},9000)});
  return fetch('content/stotras/par-'+id+'.json').then(function(r){return r.json()}).then(function(j){var o=[];j.p.forEach(function(q){q.v.forEach(function(v,i){var a=parts(v);o.push(pg1(a.l.map(te1),a.l.map(de1),{lb:q.t?L3(q.t)+' '+(i+1):T('Verse ','శ్లోకం ','श्लोक ')+(i+1)},null,a.s))})});return TX[id]=o})}
 function pages(k){var id=k==='tpu'||k==='tpd'?'tp':k;return load(id).then(function(L){if(k==='tpu'||k==='tpd'){var m=H.mgN()||0;if(!m&&k==='tpu')return [];m=m||(new Date().getDate()-1)%30+1;return k==='tpd'?L.filter(function(p){return p.lb&&+p.lb.chip===m}):L.filter(function(p){return p.lb&&(!/^\d+$/.test(p.lb.chip)||+p.lb.chip<=m)})}return L})}
 function wps(){return +K9.hf().sp||1}
 function secs(p,id){var n=0;p.te.forEach(function(l){n+=W.sy77(l)});return Math.min(56,Math.max(5,n*(id==='hc'?.29:id==='tp'?.3:.34)+1.4+p.te.length*.35))}
 W.b686.pages=pages;

 /* ================= the list, one for each part of the day ================= */
 var ST=['nk','hc','tp','tpu','tpd','lk','sr','gi','la'];
 function sls(){return K9.two()?W.sls74():['']}
 function sl0(){return K9.two()?K9.slot():''}
 var HS=null;function hs(){var L=sls();return HS!==null&&L.indexOf(HS)>=0?HS:sl0()}
 function own(){return typeof OWN!=='undefined'&&!!OWN}
 function fromPlan(sl){var o=[];K9.view69(sl).forEach(function(x){var id=x.id;if(id==='l'){if(K9.vn().length)o.push({k:'v',n:3})}else if(id==='v')o.push({k:'f',n:1});else if(id==='j'||id==='q')o.push({k:id,n:1});else if(id==='c')W.x62.DQ().l.forEach(function(k){if(ST.indexOf(k)>=0)o.push({k:'c_'+k,n:1});else if(k==='vsn')o.push({k:'f',n:1})});else if(/^c_/.test(id))o.push({k:id,n:1})});return o}
 function def(sl){if(own()&&sl!=='a'){var a=sl==='e'?['c_tpu']:['j','c_nk','c_hc','f','c_tp','q'],o=a.map(function(k){return {k:k,n:1}});fromPlan(sl).forEach(function(x){if(!o.some(function(y){return y.k===x.k})&&(sl!=='e'||x.k!=='f'))o.push(x)});return o}var p=fromPlan(sl);return p.length?p:[{k:'d',n:1},{k:'v',n:3},{k:'j',n:1}]}
 function lst(sl){if(sl===undefined)sl=hs();var a=S.hl86||(S.hl86={}),k=sl||'x';if(!a[k])a[k]=def(sl);return a[k]}
 function setL(L,sl){S.hl86[(sl===undefined?hs():sl)||'x']=L}
 function shelf(){return (S.sh67||[]).filter(function(x){return x.k==='au'})}
 function inf(it){var k=it.k,j;
  if(k==='q')return [SY+'pad.webp',T('Nārāyaṇa time','నారాయణ సమయం','नारायण समय'),T('Bell, soft sound, bell','గంట, మెల్లని శబ్దం, గంట','घंटी, धीमी ध्वनि, घंटी')];
  if(k==='d')return [SY+'lot.webp',T('Dhyānam','ధ్యానం','ध्यानम्'),T('8 verses, guide’s voice','8 శ్లోకాలు, గైడ్ గొంతు','8 श्लोक, गाइड की आवाज़')];
  if(k==='v'){j=K9.vn();return [SY+'cak.webp',T('Today’s verses','నేటి శ్లోకాలు','आज के श्लोक'),j.length?j.join(', '):T('None today','ఈరోజు ఏవీ లేవు','आज कोई नहीं')]}
  if(k==='vr')return [SY+'cak.webp',T('Verses ','శ్లోకాలు ','श्लोक ')+it.a+'–'+it.b,T('To practise','సాధన కోసం','अभ्यास के लिए')];
  if(k==='f')return ['img/story/nar-s.webp',T('Sahasranamam, whole','సహస్రనామం, మొత్తం','सहस्रनाम, पूरा'),T('Guide’s voice','గైడ్ గొంతు','गाइड की आवाज़')];
  if(k==='j'){j=K9.goal();return [SY+'jmal.webp',T('Japam','జపం','जप')+' · '+plain(K9.nama().n).slice(0,26),j.k==='m'?j.n+' '+T(j.n>1?'malas':'mala','మాల','माला'):mm(j.n)]}
  if(/^x_/.test(k)){j=shelf().filter(function(z){return 'x_'+z.id===k})[0];return [SY+'flu.webp',j?esc(j.n):'?',T('My audio','నా ఆడియో','मेरा ऑडियो')]}
  j=k.slice(2);var t=j==='tpu'?T('Tiruppāvai up to today','తిరుప్పావై, నేటి వరకు','तिरुप्पावै, आज तक'):W.x62.nm(j),m=H.mgN()||0;return [j==='tpu'?W.x62.pic('tp'):W.x62.pic(j),t,(j==='tpu'?m?T('Songs 1 to '+m,'1 నుండి '+m+' వరకు','1 से '+m+' तक')+' · ':T('In Dhanurmāsam only','ధనుర్మాసంలో మాత్రమే','केवल धनुर्मास में')+' · ':'')+(rec(j)?T('My recording','నా రికార్డింగ్','मेरी रिकॉर्डिंग'):T('You chant, words on screen','మీరు పఠిస్తారు, తెరపై పదాలు','आप बोलें, शब्द स्क्रीन पर'))]}
 function rec(j){var a=(S.au86||{})[j==='tpu'||j==='tpd'?'':j];return a&&shelf().some(function(x){return x.id===a})?a:''}
 var CM={};ST.forEach(function(j){CM[j]=null});
 function cmin(j){if(CM[j]&&CM[j][1]===tdy())return CM[j][0]/wps();if(CM[j]===null){CM[j]=0;pages(j).then(function(L){var s=0;L.forEach(function(p){s+=secs(p,j==='tpu'||j==='tpd'?'tp':j)});CM[j]=[s/60,tdy()];if(Q.sec()==='hf'||HT==='today'){clearTimeout(W.cm86);W.cm86=setTimeout(function(){if(!$('#sh56'))R()},400)}}).catch(function(){CM[j]=null})}return j==='tpu'?(H.mgN()||0)*.55:W.x62.mn(j)||5}
 function jun(){var r=(K9.J().r||{})[(S.jp65||{}).m||'ra'],L=(W.nl77?W.nl77().L:1.2);return r?Math.max(1.2,L*(1+[0,.5,1][S.hg86||0])+.35):Math.max(1.6,L*1.25+.5)}
 function dfl(k,a,b){var s=0,n;for(n=a;n<=b;n++)s+=FULL&&FULL['v108:'+n]?FULL['v108:'+n][1]:13;return s}
 function min1(it){var k=it.k;if(k==='q')return (S.q73||{}).m||5;if(k==='d')return 3;if(k==='v'||k==='vr'){var L=k==='v'?K9.vn():rng(it),s=0;L.forEach(function(n){s+=dfl('',n,n)});return s*(S.rp86?2.1:1)/60/wps()}if(k==='f')return 40/wps();if(k==='j'){var g=K9.goal();return g.k==='t'?g.n:g.n*108*jun()/60}if(/^x_/.test(k))return W.hm71(k);return cmin(k.slice(2))}
 function rng(it){var o=[],i;for(i=Math.max(1,+it.a||1);i<=Math.min(108,+it.b||1);i++)o.push(i);return o}
 function min(it){return min1(it)*(it.n||1)}
 function tot(L){return L.reduce(function(s,x){return s+min(x)},0)}
 /* done today? the tick is the same as in My sadhana */
 function dn(it,sl){var k=it.k,a=((S.hd86||{})[tdy()]||{})[sl||'x']||{};if(a[key(it)])return 1;if(/^c_/.test(k)&&!/tpu|tpd/.test(k))return S.cd73&&S.cd73.d===tdy()&&S.cd73.k[k.slice(2)]?1:0;var x=K9.items().filter(function(z){return z.id===(k==='f'?'v':k)})[0];return (k==='q'||k==='j'||k==='f')&&x&&K9.dn(x,sl)?1:0}
 function key(it){return it.k==='vr'?'vr'+it.a+'-'+it.b:it.k}
 function mark(it,sl){var a=S.hd86||(S.hd86={}),t=tdy();Object.keys(a).forEach(function(d){if(d!==t)delete a[d]});a[t]=a[t]||{};(a[t][sl||'x']=a[t][sl||'x']||{})[key(it)]=1;sv()}

 /* ---- the list becomes sounds, one after another ---- */
 var RN=null; /* {sl, L: the list as it plays, un} */
 function qs(it,x){var k=it.k,o=[],n=it.n||1,i,j;
  if(k==='q'){var u=W.qs76(1),m=Math.max(1,Math.round(((S.q73||{}).m||5)*60/96)),t=T('Nārāyaṇa time','నారాయణ సమయం','नारायण समय');for(j=0;j<n;j++){o.push({k:'q',t:t,u:'audio/bell/temple.m4a'});for(i=0;i<m;i++)o.push({k:'q',t:t,u:u});o.push({k:'q',t:t,u:'audio/bell/temple.m4a'})}}
  else if(k==='d')for(j=0;j<n;j++)for(i=1;i<9;i++)o.push({k:'d',t:T('Dhyānam ','ధ్యానం ','ध्यानम् ')+i+' / 8',u:'audio/dhy/d'+i+'.m4a',p:i-1});
  else if(k==='v'||k==='vr')(k==='v'?K9.vn():rng(it)).forEach(function(v){for(i=0;i<n;i++){o.push({k:'v',n:v,t:T('Verse ','శ్లోకం ','श्लोक ')+v+(n>1?' · '+(i+1)+' / '+n:''),u:'audio/v'+('00'+v).slice(-3)+'.m4a'});if(S.rp86)o.push({k:'v',n:v,yt:1,t:T('Your turn · verse ','మీ వంతు · శ్లోకం ','आपकी बारी · श्लोक ')+v,u:'audio/bell/quiet.m4a',d:dfl('',v,v)*1.08+.8})}});
  else if(k==='f')for(j=0;j<n;j++)o.push({k:'f',t:T('The whole Sahasranamam','మొత్తం సహస్రనామం','पूरा सहस्रनाम'),u:'audio/full3.m4a',n:0});
  else if(k==='j')return RN.un?Promise.resolve([].concat.apply([],Array.apply(null,{length:n}).map(function(){for(var a=[],g=K9.goal(),c=(g.k==='m'?g.n:Math.max(1,Math.round(g.n*60/(108*RN.un.un))))*108/W.hq74().uc,z=0;z<c;z++)a.push({k:'j',t:T('Japam','జపం','जप')+' · '+K9.nama().n,u:RN.un.u});return a}))):trk().then(function(t){RN.un=t;return qs(it,x)});
  else if(/^x_/.test(k)){var f={};f[k]=1;return W.hq71(f).then(function(A){for(j=0;j<n;j++)A.forEach(function(q){o.push(Object.assign({},q))});return o})}
  else{var id=k.slice(2),r=rec(id),b=id==='tpu'||id==='tpd'?'tp':id;return pages(id).then(function(L){if(!L.length)return o;var nm=plain(inf(it)[1]);if(r){var f2={};f2['x_'+r]=1;return W.hq71(f2).then(function(A){if(!A[0])return o;for(j=0;j<n;j++)o.push({k:k,t:nm,u:A[0].u,pp:L,rc:1});return o})}for(j=0;j<n;j++)L.forEach(function(p,z){o.push({k:k,t:nm,u:'audio/bell/quiet.m4a',d:secs(p,b)/wps(),pg:p,p:z,pn:L.length})});return o})}
  return Promise.resolve(o)}
 function trk(){W.gp86=[0,.5,1][S.hg86||0];return K9.track().then(function(t){W.gp86=null;W.hfu86(t.un);return t},function(e){W.gp86=null;throw e})}
 function build(L,x0){var A=[],p=Promise.resolve();L.forEach(function(it,x){p=p.then(function(){return qs(it,x)}).then(function(o){o.forEach(function(q){q.x=x0+x;A.push(q)})}).catch(function(e){console.log('b686',it.k,e)})});return p.then(function(){return A})}
 function start(from,sl){if(sl===undefined)sl=hs();var L=lst(sl).slice(),r=null;if(from==='res'&&(r=res(sl)))L=r.L;else{if(from!=='all'){var U=L.filter(function(x){return !dn(x,sl)});if(U.length)L=U}if(typeof from==='number')L=lst(sl).slice(from)}L=L.map(function(x){return Object.assign({},x)});if(!L.length)return;W.hfs86();try{H.shut()}catch(e){}K9.hf().z=S.hz86||0;RN={sl:sl,L:L,t0:Date.now(),un:null};H.say(T('One moment…','ఒక్క క్షణం…','एक क्षण…'));
  if(bg().hf&&url()){OK=1;play(1)}
  build(L,0).then(function(A){if(!A.length){play(0);RN=null;W.hfx86();H.say(T('Nothing to play in this list. Add something.','ఈ జాబితాలో వినడానికి ఏమీ లేదు. ఏదైనా చేర్చండి.','इस सूची में चलाने को कुछ नहीं। कुछ जोड़ें।'));return}var i=0,t=0;if(r){i=A.findIndex(function(q){return q.x===r.x});var j=A.filter(function(q){return q.x===r.x});i=Math.max(0,i)+Math.min(r.s,Math.max(0,j.length-1));t=r.t}W.hfr86(A,i,t>4?t-3:0);open86()})}
 W.b686.start=start;W.b686.lst=lst;
 /* a change while it plays: what was heard and what is playing now stay, the rest is made again */
 function retail(){var a=hfOn();if(!a||!RN)return;var cx=a.q[a.i].x,N=lst(RN.sl),cur=RN.L[cx],i=N.findIndex(function(x){return key(x)===key(cur)}),tail=(i<0?N.filter(function(x){return !RN.L.slice(0,cx+1).some(function(y){return key(y)===key(x)})}):N.slice(i+1)).map(function(x){return Object.assign({},x)});var e=a.i;while(e<a.q.length&&a.q[e].x===cx)e++;var head=a.q.slice(0,e),hL=RN.L.slice(0,cx+1);build(tail,cx+1).then(function(A){if(!RN)return;RN.L=hL.concat(tail);var b=hfOn();if(!b)return;W.hfq86(head.concat(A));up(1)})}
 /* where it stopped */
 var LS=0;setInterval(function(){var a=hfOn();if(!a||!RN||!a.a||a.a.paused||Date.now()-LS<5000)return;LS=Date.now();var q=a.q[a.i],f=a.q.findIndex(function(z){return z.x===q.x});S.hr86={T:LS,d:tdy(),sl:RN.sl,L:RN.L,x:q.x,s:a.i-f,t:Math.round(a.a.currentTime||0)};sv()},2000);
 function res(sl){var r=S.hr86;return r&&r.d===tdy()&&r.sl===sl&&r.L&&r.L[r.x]&&(r.x||r.s||r.t>20)?r:null}

 /* ---- one piece finished: count it where it belongs ---- */
 var en=W.en74;W.en74=function(q,i){en(q,i);if(!RN)return;var F=W.hq74().q,n=F[i+1];if(n&&n.x===q.x)return;var it=RN.L[q.x];if(!it)return;mark(it,RN.sl);if(/^c_/.test(it.k)){var id=it.k.slice(2);if(id==='tpu')id='tpd';if(!(S.cd73&&S.cd73.d===tdy()&&S.cd73.k[id]))W.one74(id,1);W.s874&&W.s874(id);if(X.day)addDay()}};
 var he=W.he73;W.he73=function(ok,h,v){var r=RN;play(0);RN=null;var x=$('#pl86');if(x)x.remove();D.documentElement.classList.remove('mc56o');wl(0);if(ok)delete S.hr86;he.apply(this,arguments)};
 var nm0=W.st74;

 /* ================= hands-free page ================= */
 var N3=[1,2,3,4,5,11];
 function row(it,i,L,sl){var f=inf(it),d=dn(it,sl),z=min(it),ov=RN&&RN.sl===sl&&hfOn()&&RN.L[hfOn().q[hfOn().i].x],on=ov&&key(ov)===key(it);
  return '<li class="'+(d?'d':'')+(on?' on':'')+'"><button class="nm" data-m86="io:'+i+'"><img class="'+(/sym\//.test(f[0])?'sy':'')+'" src="'+f[0]+'" alt=""><span><b>'+(d?'<i>✓</i> ':'')+f[1]+'</b><small>'+(z?mm(z)+' · ':'')+f[2]+'</small></span></button>'
   +(it.k==='j'||it.k==='q'?'<button class="n x" data-m86="io:'+i+'" aria-label="'+T('Change','మార్చు','बदलें')+'">✎</button>':'<button class="n'+(it.n>1?' m':'')+'" data-m86="in:'+i+'" aria-label="'+T('How many times: ','ఎన్నిసార్లు: ','कितनी बार: ')+(it.n||1)+'">'+(it.n||1)+'×</button>')
   +'<span class="ud"><button data-m86="iu:'+i+'"'+(i?'':' disabled')+' aria-label="'+T('Move up','పైకి','ऊपर')+'">▲</button><button data-m86="id:'+i+'"'+(i<L.length-1?'':' disabled')+' aria-label="'+T('Move down','కిందకు','नीचे')+'">▼</button></span><button class="rm" data-m86="ix:'+i+'" aria-label="'+T('Remove','తీసేయి','हटाएँ')+'">✕</button></li>'}
 function editor(sl){var L=lst(sl);return '<ol class="hl86">'+L.map(function(x,i){return row(x,i,L,sl)}).join('')+'</ol>'+(L.length?'':'<p class="em67">'+T('The list is empty.','జాబితా ఖాళీగా ఉంది.','सूची खाली है।')+'</p>')+'<button class="ad86" data-m86="add">＋ '+T('Add anything to this list','ఈ జాబితాలో ఏదైనా చేర్చండి','इस सूची में कुछ भी जोड़ें')+'</button>'}
 function clk(s){return new Date(Date.now()+s*1000).toLocaleTimeString('en-AU',{hour:'numeric',minute:'2-digit'})}
 function cho(t,h){return '<div class="co86"><span>'+t+'</span>'+h+'</div>'}
 function opts(){var b=bg(),n=SN.filter(function(x){return x[0]===b.s})[0]||SN[0];return '<details class="fd68 op86"'+(S.oo86?' open':'')+'><summary data-m86="oo">'+T('Sound, screen, pace, gaps','శబ్దం, తెర, వేగం, విరామం','ध्वनि, स्क्रीन, गति, अंतराल')+'</summary><div>'
   +'<button class="ln68" data-m86="snd"><i>♫</i><span><b>'+T('Sound behind','వెనుక శబ్దం','पीछे की ध्वनि')+'</b><small>'+(b.hf?L3(n[1]):T('Off','ఆఫ్','बंद'))+'</small></span><u>›</u></button>'
   +cho(T('Gap between names in japam','జపంలో నామాల మధ్య విరామం','जप में नामों के बीच अंतराल'),sg('hg',[[0,T('None','వద్దు','नहीं')],[1,T('A breath','ఒక శ్వాస','एक साँस')],[2,T('Time to repeat','తిరిగి చెప్పేంత','दोहराने जितना')]],S.hg86||0))
   +cho(T('Verses I practise','సాధన శ్లోకాలు','अभ्यास के श्लोक'),sg('rp',[[0,T('Listen','వినడం','सुनना')],[1,T('Listen, then my turn','విని, నేను చెప్తాను','सुनकर मैं बोलूँ')]],S.rp86||0))
   +cho(T('Pace','వేగం','गति'),sg('sp',[['0.8',T('Slow','నెమ్మది','धीमी')],['1',T('Normal','మామూలు','सामान्य')],['1.15',T('Quick','వేగం','तेज़')]],wps()))
   +cho(T('Stop by itself','తనంతట ఆగాలి','अपने आप रुके'),sg('hz',[[0,T('At the end','చివర','अंत में')],[15,'15 '+T('min','ని.','मि.')],[30,'30'],[45,'45']],S.hz86||0))
   +cho(T('Colour of the screen','తెర రంగు','स्क्रीन का रंग'),thm())+'</div></details>'}
 Z.pg('hf',function(g){if(!st())return g;var a=hfOn(),sl=hs(),L=lst(sl),U=L.filter(function(x){return !dn(x,sl)}),r=res(sl),all9=L.length&&!U.length,tm=tot(all9?L:U),K=sls();
  g.h=(a?'<button class="np86" data-m86="pl"><img src="'+P+'nar-s.webp" alt=""><span><small>'+T('Playing now','ఇప్పుడు వస్తోంది','अभी चल रहा है')+'</small><b>'+plain(a.q[a.i].t)+'</b></span><u>'+T('Open','తెరవండి','खोलें')+' ›</u></button>':'')
   +(K.length>1?'<div class="sl86" role="tablist">'+K.map(function(k){return '<button role="tab" class="'+k+'" data-m86="hs:'+k+'" aria-selected="'+(k===sl)+'">'+{m:'🌅',a:'☀️',e:'🌙'}[k]+' '+W.sln74(k)+'</button>'}).join('')+'</div>':'')
   +(a?'':'<div class="st86">'+(r?'<button class="go66" data-m86="go:res">▶ '+T('Go on: ','కొనసాగించు: ','जारी रखें: ')+inf(r.L[r.x])[1]+'</button><button class="mr66" data-m86="go">'+T('From the start','మొదటి నుండి','शुरू से')+' · '+mm(tm)+'</button>':'<button class="go66" data-m86="go'+(all9?':all':'')+'"'+(L.length?'':' disabled')+'>▶ '+(all9?T('Play once more','మళ్ళీ ఒకసారి','एक बार फिर'):T('Start','మొదలు','शुरू'))+(L.length?' · '+mm(tm):'')+'</button>')
    +(L.length?'<p>'+T('Ends about ','సుమారు పూర్తి: ','लगभग समाप्त: ')+clk((S.hz86?Math.min(S.hz86,tm):tm)*60)+(U.length&&U.length<L.length?' · '+T('what is done today is skipped','ఈరోజు అయినవి దాటుతుంది','आज जो हो गया वह छूटेगा')+' <button data-m86="go:all">'+T('Play all','అన్నీ','सब चलाएँ')+'</button>':'')+'</p>':'')+'</div>')
   +H.h3(T('My list, in this order','నా జాబితా, ఈ వరుసలో','मेरी सूची, इसी क्रम में'))+editor(sl)
   +'<div class="rd86"><button data-m86="ld:p">'+T('Fill from My sadhana','నా సాధన నుండి నింపు','मेरी साधना से भरें')+'</button><button data-m86="ld:w">'+T('Only today’s verses','నేటి శ్లోకాలు మాత్రమే','केवल आज के श्लोक')+'</button>'+(S.mx75||[]).map(function(x){return '<button data-m86="ld:'+x.id+'">'+esc(x.n)+'</button>'}).join('')+'</div>'+opts()
   +'<details class="fd68"><summary>'+T('How it works, and what is counted','ఇది ఎలా పనిచేస్తుంది, ఏవి లెక్కిస్తుంది','यह कैसे चलता है, क्या गिनता है')+'</summary><p class="nt67">'+T('“Start all” on Home plays this same list. You can lock the phone. A stotra without a recording shows its words at an even pace and you chant; a recording from My shelf can be joined to it. Japam and Nārāyaṇa time are counted when they are heard, a stotra when it reaches its end. For the Sahasranamam and the verses you are asked once if you chanted along. Learning a new verse and Swadhyayam need the phone, so they stay in My sadhana.','హోమ్‌లోని “అన్నీ వరుసగా” ఇదే జాబితాను వినిపిస్తుంది. ఫోన్ లాక్ చేయవచ్చు. రికార్డింగ్ లేని స్తోత్రం పదాలను సమాన వేగంతో చూపుతుంది, మీరు పఠిస్తారు; నా అరలోని రికార్డింగ్‌ను దానికి జోడించవచ్చు. జపం, నారాయణ సమయం విన్నప్పుడు, స్తోత్రం చివరికి చేరినప్పుడు లెక్కిస్తుంది. సహస్రనామం, శ్లోకాలకు మీరు కలిసి పఠించారా అని ఒకసారి అడుగుతుంది. కొత్త శ్లోకం నేర్చుకోవడం, స్వాధ్యాయం ఫోన్‌తోనే, కాబట్టి అవి నా సాధనలో ఉంటాయి.','होम का “सब क्रम से” यही सूची चलाता है। फ़ोन लॉक कर सकते हैं। जिस स्तोत्र की रिकॉर्डिंग नहीं, उसके शब्द समान गति से दिखते हैं और आप पाठ करते हैं; मेरी शेल्फ़ की रिकॉर्डिंग उससे जोड़ सकते हैं। जप और नारायण समय सुनने पर, स्तोत्र अंत तक पहुँचने पर गिना जाता है। सहस्रनाम और श्लोकों के लिए एक बार पूछा जाता है कि साथ बोले या नहीं। नया श्लोक सीखना और स्वाध्याय फ़ोन के साथ होते हैं, इसलिए वे मेरी साधना में रहते हैं।')+'</p></details>';return g});
 function addS(){var y=($('#sh56 .p')||{}).scrollTop||0,L=lst(),has=function(k){return L.some(function(x){return x.k===k})},ln=function(k){var f=inf({k:k,n:1}),o=has(k);return '<button data-m86="at:'+k+'" role="checkbox" aria-checked="'+o+'"><img class="'+(/sym\//.test(f[0])?'sy':'')+'" src="'+f[0]+'" alt=""><span><b>'+f[1]+'</b><small>'+f[2]+'</small></span><i>'+(o?'✓':'＋')+'</i></button>'},sh=shelf();
  H.sheet('<div class="b as74"><h2>'+T('Add to the list','జాబితాలో చేర్చండి','सूची में जोड़ें')+'</h2><p>'+T('Tap to add. Tap again to take away.','చేర్చడానికి నొక్కండి. మళ్ళీ నొక్కితే తీసేస్తుంది.','जोड़ने के लिए दबाएँ। फिर दबाने पर हटेगा।')+'</p><h3>'+T('Stotras','స్తోత్రాలు','स्तोत्र')+'</h3>'+ln('f')+ST.map(function(j){return ln('c_'+j)}).join('')+'<h3>'+T('Practice','సాధన','साधना')+'</h3>'+['j','q','d','v'].map(ln).join('')
   +'<button data-m86="vrs"><img class="sy" src="'+SY+'cak.webp" alt=""><span><b>'+T('Verses I choose, from … to …','నేను ఎంచుకున్న శ్లోకాలు','मेरे चुने श्लोक')+'</b><small>'+T('For practice without the screen','తెర లేకుండా సాధనకు','बिना स्क्रीन अभ्यास के लिए')+'</small></span><i>›</i></button><h3>'+T('My audio','నా ఆడియో','मेरा ऑडियो')+'</h3>'+sh.map(function(x){return ln('x_'+x.id)}).join('')+'<button data-m67="addS"><img class="sy" src="'+SY+'flu.webp" alt=""><span><b>'+T('Add a file or a link','ఫైల్ లేదా లింక్ చేర్చండి','फ़ाइल या लिंक जोड़ें')+'</b><small>'+T('Your own voice, Swamy’s talk','మీ గొంతు, స్వామి ప్రసంగం','आपकी आवाज़, स्वामी जी का प्रवचन')+'</small></span><i>＋</i></button><button class="go66" data-m56="x">'+T('Done','సరే','हो गया')+'</button></div>');$('#sh56 .p').scrollTop=y}
 function vrS(i){var it=i!==undefined?lst()[i]:{a:1,b:10},v=function(id,n){return '<input id="'+id+'" type="number" inputmode="numeric" min="1" max="108" value="'+n+'">'};H.sheet('<div class="b hs75 vr86"><h2>'+T('Verses I choose','నేను ఎంచుకున్న శ్లోకాలు','मेरे चुने श्लोक')+'</h2><div class="fr">'+v('vra',it.a)+' <span>'+T('to','నుండి','से')+'</span> '+v('vrb',it.b)+'</div>'+cho(T('How to practise','ఎలా సాధన','कैसे अभ्यास'),sg('rp',[[0,T('Listen','వినడం','सुनना')],[1,T('Listen, then my turn','విని, నేను చెప్తాను','सुनकर मैं बोलूँ')]],S.rp86||0))+'<p>'+T('No screen needed: you hear the verse, then there is time for you to say it.','తెర అవసరం లేదు: శ్లోకం వింటారు, తర్వాత మీరు చెప్పడానికి సమయం ఉంటుంది.','स्क्रीन की ज़रूरत नहीं: श्लोक सुनें, फिर आपके बोलने का समय मिलता है।')+'</p><button class="go66" data-m86="vrg:'+(i===undefined?'':i)+'">'+T('Save','సేవ్','सहेजें')+'</button></div>')}
 function ioS(i){var it=lst()[i];if(!it)return;var f=inf(it),k=it.k,j=k.slice(2),h='';if(k==='j')h='<button class="mr66" data-m54="s:jp" data-c67="1">'+T('Name, malas, recording','నామం, మాలలు, రికార్డింగ్','नाम, माला, रिकॉर्डिंग')+' ›</button>'+cho(T('Gap between names','నామాల మధ్య విరామం','नामों के बीच अंतराल'),sg('hg',[[0,T('None','వద్దు','नहीं')],[1,T('A breath','ఒక శ్వాస','एक साँस')],[2,T('Time to repeat','తిరిగి చెప్పేంత','दोहराने जितना')]],S.hg86||0));else if(k==='q')h=cho(T('Minutes','నిమిషాలు','मिनट'),sg('qm',[3,5,10,15,20].map(function(m){return [m,m]}),(S.q73||{}).m||5))+'<button class="mr66" data-m54="s:qt" data-c67="1">'+T('Sound and words','శబ్దం, మాటలు','ध्वनि और शब्द')+' ›</button>';else if(k==='vr')return vrS(i);
   else h=cho(T('How many times?','ఎన్నిసార్లు?','कितनी बार?'),sg('is:'+i,N3.map(function(n){return [n,n+'×']}),it.n||1));
  if(/^c_/.test(k)&&!/tpu|tpd/.test(k))h+='<h3>'+T('Recording','రికార్డింగ్','रिकॉर्डिंग')+'</h3><p>'+T('Without a recording the words come one after another and you chant. Join your own voice to it from My shelf.','రికార్డింగ్ లేకపోతే పదాలు ఒకదాని తర్వాత ఒకటి వస్తాయి, మీరు పఠిస్తారు. నా అర నుండి మీ గొంతును జోడించవచ్చు.','रिकॉर्डिंग न हो तो शब्द एक-एक कर आते हैं और आप पाठ करते हैं। मेरी शेल्फ़ से अपनी आवाज़ जोड़ें।')+'</p><div class="sn86">'+[['',T('Words only','పదాలు మాత్రమే','केवल शब्द')]].concat(shelf().map(function(x){return [x.id,esc(x.n)]})).map(function(x){return '<button data-m86="au:'+j+':'+x[0]+'" aria-pressed="'+(rec(j)===x[0])+'">'+x[1]+'</button>'}).join('')+'<button data-m67="addS">＋ '+T('Add audio','ఆడియో చేర్చండి','ऑडियो जोड़ें')+'</button></div>';
  H.sheet('<div class="b hs75 io86"><h2>'+f[1]+'</h2>'+h+'<button class="mr66" data-m86="ix:'+i+':1">✕ '+T('Take out of the list','జాబితా నుండి తీసేయి','सूची से हटाएँ')+'</button><button class="go66" data-m56="x">'+T('Done','సరే','हो गया')+'</button></div>')}

 /* ================= the player: words of what is playing, on a calm sky ================= */
 var TH=[['sky',['Galaxy','పాలపుంత','आकाशगंगा'],'#1b1f5e','#070a24'],['sea',['Milk ocean','పాల సముద్రం','क्षीर सागर'],'#2d6f9e','#0d3357'],['dusk',['Lotus dusk','సంధ్య పద్మం','संध्या कमल'],'#8a4a7d','#33204f'],['tul',['Tulasi','తులసి','तुलसी'],'#2f6b52','#0f3329'],['dawn',['Dawn','ఉషస్సు','भोर'],'#ffe2b8','#f6c9a4'],['ivo',['Ivory','దంతం','हाथीदाँत'],'#fffaf0','#f3e8d2'],['blk',['Black','నలుపు','काला'],'#000','#000']];
 function thm(){return '<div class="th86">'+TH.map(function(x){return '<button data-m86="th:'+x[0]+'" aria-pressed="'+((S.pc86||'sky')===x[0])+'"><i style="background:linear-gradient('+x[2]+','+x[3]+')"></i>'+L3(x[1])+'</button>'}).join('')+'</div>'}
 var WL=null;function wl(on){try{if(on&&navigator.wakeLock&&!WL)navigator.wakeLock.request('screen').then(function(w){if($('#pl86')){WL=w;w.addEventListener('release',function(){WL=null})}else w.release()}).catch(function(){});else if(!on&&WL){WL.release();WL=null}}catch(e){}}
 var IC={pv:'<path d="M18 6l-9 6 9 6zM6 6v12"/>',nx:'<path d="M6 6l9 6-9 6zM18 6v12"/>',bk:'<path d="M4 12a8 8 0 108-8M12 1L8.500 4 12 7"/>',fw:'<path d="M20 12a8 8 0 11-8-8M12 1l3.500 3L12 7"/>'},PA='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 5h3.500v14H7zM13.500 5H17v14h-3.500z"/></svg>',PY='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>';
 var FT=0;
 function open86(){var o=$('#pl86');if(!o){o=D.createElement('div');o.id='pl86';o.className='notr';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label',T('Hands-free player','ఫోన్ పక్కన పెట్టి వినే ప్లేయర్','फ़ोन रखकर सुनने का प्लेयर'));o.innerHTML='<div class="bg"><img class="sk" src="img/home/sky-night.webp" alt=""><i class="gx"><img src="img/home/gal-wheel.webp" alt=""></i><img class="nr" src="img/home/nar-deep-wheel.webp" alt=""><i class="gl"></i></div><div class="tp"><button data-m86="plx" aria-label="'+T('Make it small','చిన్నది చేయి','छोटा करें')+'">⌄</button><span></span><button data-m86="snd" aria-label="'+T('Sound behind','వెనుక శబ్దం','पीछे की ध्वनि')+'">♫</button><button data-m86="ths" aria-label="'+T('Colour of the screen','తెర రంగు','स्क्रीन का रंग')+'">◐</button><button data-m67="lang" aria-label="'+T('Language and letters','భాష, లిపి','भाषा और लिपि')+'">'+{en:'EN',te:'తె',hi:'हि'}[S.lang||'en']+'</button></div><div class="wd"><div class="in"></div></div><div class="ct"><div class="sk86" role="slider" aria-label="'+T('Move in the sound','శబ్దంలో కదలండి','ध्वनि में आगे-पीछे')+'" tabindex="0"><i></i></div><p><span class="a"></span><em></em><span class="z"></span></p><div class="bs"><button data-m86="pj:-1" aria-label="'+T('Previous in the list','జాబితాలో ముందుది','सूची में पिछला')+'">'+I(IC.pv)+'</button><button class="s" data-m86="ps:-15" aria-label="'+T('Back 15 seconds','15 సెకన్లు వెనక్కి','15 सेकंड पीछे')+'">'+I(IC.bk)+'<small>15</small></button><button class="pp" data-m86="pp"></button><button class="s" data-m86="ps:15" aria-label="'+T('Forward 15 seconds','15 సెకన్లు ముందుకు','15 सेकंड आगे')+'">'+I(IC.fw)+'<small>15</small></button><button data-m86="pj:1" aria-label="'+T('Next in the list','జాబితాలో తర్వాతిది','सूची में अगला')+'">'+I(IC.nx)+'</button></div><div class="xs"><button data-m86="pls">☰ '+T('My list','నా జాబితా','मेरी सूची')+'</button><button data-m86="stop">■ '+T('Stop here','ఇక్కడ ఆపు','यहीं रोकें')+'</button></div></div>';D.body.appendChild(o);D.documentElement.classList.add('mc56o');wl(1);
   o.addEventListener('pointerdown',function(e){var q=o.classList.contains('q');wake();if(q&&!e.target.closest('.tp,.ct')){e.preventDefault()}});seek(o)}
  up(1);wake()}
 W.b686.open=open86;
 function wake(){var o=$('#pl86');if(!o)return;o.classList.remove('q');clearTimeout(FT);FT=setTimeout(function(){var a=hfOn();if(a&&a.a&&!a.a.paused&&!$('#sh56'))o.classList.add('q')},9000)}
 /* the piece of the list that plays now: its sounds a..b, and how long each is */
 function grp(a){var q=a.q[a.i],s=a.i,e=a.i;if(q.x===undefined)return {s:s,e:e+1};if(q.k==='v'){while(s>0&&a.q[s-1].x===q.x&&a.q[s-1].n===q.n)s--;while(e+1<a.q.length&&a.q[e+1].x===q.x&&a.q[e+1].n===q.n)e++}else{while(s>0&&a.q[s-1].x===q.x)s--;while(e+1<a.q.length&&a.q[e+1].x===q.x)e++}return {s:s,e:e+1}}
 var DU={};function dur(q){if(q.d)return q.d;if(DU[q.u])return DU[q.u];if(q.k==='v')return dfl('',q.n,q.n)+.6;if(q.k==='d')return 22;if(q.k==='f')return 2384;if(q.k==='j')return W.hq74().un*W.hq74().uc;if(q.k==='q')return /temple/.test(q.u)?8:96;return 60}
 function now(){var a=hfOn();if(!a)return null;var g=grp(a),e=a.a,i,p=0,t=0;if(e&&!a.q[a.i].d&&isFinite(e.duration)&&e.duration>1)DU[a.q[a.i].u]=e.duration;for(i=g.s;i<g.e;i++){if(i<a.i)p+=dur(a.q[i]);t+=dur(a.q[i])}p+=Math.min(e?e.currentTime||0:0,dur(a.q[a.i]));return {a:a,g:g,p:p,t:t,q:a.q[a.i]}}
 function to(sec){var n=now();if(!n)return;sec=Math.max(0,Math.min(n.t-.4,sec));var i=n.g.s,s=sec;while(i<n.g.e-1&&s>=dur(n.a.q[i])){s-=dur(n.a.q[i]);i++}if(n.q.k==='j'){var u=n.a.un;s=Math.floor(s/u)*u+.02;if(i!==n.a.i)n.a.go(i);W.hfj86(Math.floor(s/u))}else if(i!==n.a.i)n.a.go(i);if(i!==n.a.i)W.sk73(W.hq74().a,s);else try{n.a.a.currentTime=s}catch(e){}setTimeout(function(){up()},120)}
 function step(d){var n=now();if(!n)return;var t=n.p+d;if(t<0&&n.g.s>0){n.a.go(n.g.s-1);return setTimeout(up,150)}if(t>=n.t){if(n.g.e<n.a.q.length)n.a.go(n.g.e);else n.a.end(1);return setTimeout(up,150)}to(t)}
 function jump(d){var a=hfOn();if(!a)return;var n=now(),x=a.q[a.i].x,i;if(d<0){if(n.p>4&&n.g.s!==undefined){a.go(n.g.s);return setTimeout(up,150)}i=n.g.s-1;if(i<0)i=0;var y=a.q[i];while(i>0&&a.q[i-1].x===y.x&&(y.k!=='v'||a.q[i-1].n===y.n))i--;a.go(i)}else if(n.g.e<a.q.length)a.go(n.g.e);else a.end(1);setTimeout(up,150)}
 var MV=null;function seek(o){var b=$('.sk86',o),f=function(e){var r=b.getBoundingClientRect();return Math.max(0,Math.min(1,(e.clientX-r.left)/r.width))};b.addEventListener('pointerdown',function(e){MV=f(e);try{b.setPointerCapture(e.pointerId)}catch(x){}up();e.preventDefault()});b.addEventListener('pointermove',function(e){if(MV!==null){MV=f(e);wake();up()}});b.addEventListener('pointerup',function(){var n=now();if(MV!==null&&n)to(MV*n.t);MV=null});b.addEventListener('pointercancel',function(){MV=null});b.addEventListener('keydown',function(e){if(e.key==='ArrowRight')step(10);else if(e.key==='ArrowLeft')step(-10)})}

 /* ---- the words ---- */
 function scr(te,sa){var m=S.main||'sa';return m==='te'?te:m==='en'?te.map(function(l){return cap(W.b10Sc.l(l))}):sa}
 function cap(s){return s.charAt(0).toUpperCase()+s.slice(1)}
 function loud(te){if(S.prshow==='scr')return null;var k=dashL(),m=S.main||'sa';return te.map(function(l){return W.b20Ez(l,k==='te'?'t':k==='hi'?'d':'l')})}
 function vw(n){var v=V108(n),m=(n&&MM(n)||{}).v||[];return {l:scr(v.te.map(cl),v.sa.map(cl)),r:S.prshow==='scr'?null:dashL()==='en'?v.pr:(dashL()==='te'?DASH.te:DASH.sa)[n]||v.pr,m:first(m[li()]||m[0])}}
 function first(t){if(!t)return '';var a=String(t).split(/(?<=[.।!?])\s+/),o=a[0];if(o.length<45&&a[1])o+=' '+a[1];return o}
 var TV=null,TM=null;function V108(n){if(TRK==='vsn'){var i=vIdx(n);if(i>=0){if(!TV)TV={};TV[n]=V[i]}return V[i]}return TV&&TV[n]||W.vv86(n)}
 function MM(n){return W.mv86(n)}
 function fk(t){if(!FULL)return null;var K=W.fk86||(W.fk86=Object.keys(FULL).map(function(k){return [k,FULL[k][0],FULL[k][1],FULL[k][2]]}).sort(function(a,b){return a[1]-b[1]})),i=0;while(i<K.length-1&&K[i+1][1]<=t+.15)i++;return K[i]}
 function fcw(k){var a=k.split(':'),x,m;if(a[0]==='v108')return vw(+a[1]);if(a[0]==='dhy')return dw(+a[1]-1);x=FC.filter(function(z){return z.s===a[0]&&String(z.k||z.n||'om')===a[1]})[0];if(!x)return {l:[''],r:null,m:''};m=(TMEAN[k]||{}).v||[];var sa=x.sa.map(cl),k9=dashL();return {l:scr(sa.map(toTe),sa),r:S.prshow==='scr'?null:(k9==='en'?x.de:k9==='te'?(x.d||[]).map(toTe):x.d||[]).map(cl),m:first(m[li()]||m[0])}}
 function dw(i){var x=DHY[i],h=FCDH[i],k9=dashL(),sa=x.sa.map(cl);return {l:scr(sa.map(toTe),sa),r:S.prshow==='scr'?null:(k9==='en'?h.de:k9==='te'?h.d.map(toTe):h.d).map(cl),m:first(x.m[S.lang||'en']||x.m.en)}}
 var SEC={open:['Opening prayers','ప్రారంభ ప్రార్థనలు','आरंभिक प्रार्थना'],dial:['The question','ప్రశ్న','प्रश्न'],nyasa:['Nyāsa','న్యాసం','न्यास'],dhy:['Dhyānam','ధ్యానం','ध्यानम्'],v108:['Verse','శ్లోకం','श्लोक'],phala:['Phala śruti','ఫలశ్రుతి','फलश्रुति'],end:['Closing','ముగింపు','समापन']};
 /* what is on the screen now: {id, small line on top, lines, which line is on, read aloud, meaning} */
 function words(n){var q=n.q,e=n.a.a,t=e?e.currentTime||0:0,o,w,k,d=dur(q);
  if(q.k==='v'){w=vw(q.n);k=FULL&&FULL['v108:'+q.n];return {id:'v'+q.n+(q.yt||''),t:q.yt?T('Now you · verse ','ఇప్పుడు మీరు · శ్లోకం ','अब आप · श्लोक ')+q.n:T('Verse ','శ్లోకం ','श्लोक ')+q.n,w:w,on:k&&k[2]?t<(q.yt?d*.5:k[2]+.3)?0:1:t<d/2?0:1}}
  if(q.k==='f'){k=fk(t);if(!k)return {id:'f',t:'',w:{l:[plain(q.t)],m:''}};o=k[0].split(':');return {id:'f'+k[0],t:L3(SEC[o[0]]||['','',''])+(o[1]&&o[1]!=='om'?' '+o[1]:''),w:fcw(k[0]),on:k[3]?t-k[1]<k[3]?0:1:0}}
  if(q.k==='d'){w=dw(q.p);return {id:'d'+q.p,t:T('Dhyānam ','ధ్యానం ','ध्यानम् ')+(q.p+1)+' / 8',w:w,on:Math.min(w.l.length-1,Math.floor(t/d*w.l.length))}}
  if(/^c_/.test(q.k)){var p=q.pg,pi=q.p,pn=q.pn;if(q.rc){var L=q.pp,sm=0,ac=0,i;L.forEach(function(z){sm+=secs(z)});for(i=0;i<L.length-1;i++){ac+=secs(L[i]);if(ac/sm*d>t)break}p=L[i];pi=i;pn=L.length;d=1;t=0}w={l:scr(p.te,p.sa),r:loud(p.te),m:p.m?p.m[li()]||p.m[0]:''};return {id:q.k+pi,t:q.t+' · '+lbl(p.lb,pi),w:w,on:Math.min(w.l.length-1,Math.floor(Math.max(0,t-.5)/Math.max(.1,d-1.2)*w.l.length))}}
  if(q.k==='j'){var c=((S.jp65||{d:{}}).d[tdy()]||0),nm=K9.nama();return {id:'j',big:1,t:T('Japam','జపం','जप'),w:{l:String(plain(nm.tx||nm.n)).split(/\n/),m:''},c:c?c%108||108:0,on:-1}}
  if(q.k==='q'){var y=W.WY74[W.b686.way?W.b686.way():'f']||W.WY74.f,A=(W.tx86?W.tx86(y[3]):y[3]).filter(function(z){return z[0]}),z=A[Math.floor(n.p/15)%A.length];return {id:'q'+Math.floor(n.p/15),him:1,t:z[2]?L3(z[2]):T('Nārāyaṇa time','నారాయణ సమయం','नारायण समय'),w:{l:[L3(z[0])],m:''},on:-1,say:1}}
  return {id:'x',big:1,t:T('My audio','నా ఆడియో','मेरा ऑडियो'),w:{l:[plain(q.t)],m:''},on:-1}}
 function fit(o){var b=$('.wd',o),x=$('.in',b),f=1;x.style.setProperty('--f',1);var ov=function(){return x.scrollHeight>b.clientHeight-6||x.scrollWidth>b.clientWidth+1};while(ov()&&f>.5){f-=.04;x.style.setProperty('--f',f.toFixed(2))}}
 var LI='';
 function up(force){var o=$('#pl86');if(!o)return;var n=now();if(!n){return}var a=n.a,e=a.a,ps=!e||e.paused,th=S.pc86||'sky',f=MV!==null?MV:n.t?n.p/n.t:0,s=MV!==null?MV*n.t:n.p,it=RN&&RN.L[n.q.x],w;
  o.setAttribute('data-t',th);try{w=words(n)}catch(x){console.log('b686 words',x);w={id:'?',t:'',w:{l:[plain(n.q.t)],m:''},on:-1}}
  o.classList.toggle('him',!!w.him);
  $('.tp span',o).textContent=(it?plain(inf(it)[1]):plain(n.q.t))+(RN&&RN.L.length>1?' · '+T((n.q.x+1)+' of '+RN.L.length,RN.L.length+' లో '+(n.q.x+1),RN.L.length+' में '+(n.q.x+1)):'');
  $('.sk86 i',o).style.width=(f*100).toFixed(1)+'%';$('.ct .a',o).textContent=ms(s);$('.ct .z',o).textContent='−'+ms(n.t-s);var rest=0;for(var i=n.g.e;i<a.q.length;i++)rest+=dur(a.q[i]);$('.ct em',o).textContent=RN&&RN.L.length>1?T('all ends about ','అన్నీ పూర్తి: ','सब समाप्त: ')+clk(rest+n.t-n.p):'';
  var pp=$('.pp',o),h=ps?PY:PA;if(pp.__h!==h){pp.__h=h;pp.innerHTML=h;pp.setAttribute('aria-label',ps?T('Play','ప్లే','चलाएँ'):T('Pause','ఆపు','रोकें'))}
  var id=w.id+S.lang+S.main+dashL()+(S.prshow||'')+(S.tx86||{}).f,x=$('.wd .in',o);
  if(force&&force!==2||id!==LI){LI=id;var g=w.w;x.className='in'+(w.big?' big':'')+(w.say?' say':'')+' '+(S.main||'sa');x.innerHTML='<small>'+esc(w.t)+'</small><div class="ls">'+g.l.map(function(l){return '<p>'+esc(l)+'</p>'}).join('')+'</div>'+(w.big&&w.c!==undefined?'<div class="cn"><b></b><i>/ 108</i></div>':'')+(g.r&&g.r.length&&!w.big?'<div class="rd">'+g.r.map(function(l){return '<p>'+l.split(' ').map(function(z){return '<span>'+esc(z)+'</span>'}).join(' ')+'</p>'}).join('')+'</div>':'')+(g.m?'<em class="mn">'+esc(g.m)+'</em>':'');fit(o)}
  all('.ls p',x).forEach(function(p,j){p.classList.toggle('on',w.on<0||j===w.on)});all('.rd p',x).forEach(function(p,j,L){p.classList.toggle('on',L.length===all('.ls p',x).length?j===w.on:w.on<=0?j===0:j>0)});if(w.c!==undefined){var c=$('.cn b',x);if(c&&c.textContent!==String(w.c))c.textContent=w.c}}
 setInterval(function(){if(!D.hidden&&$('#pl86')){if(!hfOn()&&!RN){$('#pl86').remove();D.documentElement.classList.remove('mc56o');return}up()}},300);
 D.addEventListener('visibilitychange',function(){if(!D.hidden&&$('#pl86')){WL=null;wl(1);up(1);wake()}});
 addEventListener('resize',function(){var o=$('#pl86');if(o)fit(o)});
 function plS(){H.sheet('<div class="b hs75 pls86"><h2>☰ '+T('My list','నా జాబితా','मेरी सूची')+'</h2><p>'+T('Tap ▶ to go there. Changes work at once.','అక్కడికి వెళ్ళడానికి ▶ నొక్కండి. మార్పులు వెంటనే వస్తాయి.','वहाँ जाने के लिए ▶ दबाएँ। बदलाव तुरंत लागू होते हैं।')+'</p><div class="gl86">'+(RN?RN.L.map(function(x,i){var a=hfOn(),c=a&&a.q[a.i].x;return '<button data-m86="pg:'+i+'" class="'+(i===c?'on':i<c?'d':'')+'"><i>'+(i===c?'♪':i<c?'✓':'▶')+'</i><b>'+inf(x)[1]+(x.n>1?' · '+x.n+'×':'')+'</b><small>'+mm(min(x))+'</small></button>'}).join(''):'')+'</div><h3>'+T('Change the list','జాబితా మార్చు','सूची बदलें')+'</h3>'+editor(RN?RN.sl:hs())+'<button class="go66" data-m56="x">'+T('Done','సరే','हो गया')+'</button></div>')}
 function ths(){H.sheet('<div class="b hs75"><h2>◐ '+T('Colour of the screen','తెర రంగు','स्क्रीन का रंग')+'</h2>'+thm()+'<h3>'+T('What to show','ఏం చూపాలి','क्या दिखे')+'</h3>'+(W.ra86?W.ra86():'')+'<button class="mr66" data-m86="blk">🌑 '+T('Black, nothing on it','పూర్తిగా నలుపు, ఏమీ లేకుండా','पूरा काला, कुछ नहीं')+'</button><button class="go66" data-m56="x">'+T('Done','సరే','हो गया')+'</button></div>')}

 /* ================= taps ================= */
 function redo(){sv();var y=scrollY;render();scrollTo(0,y);if(RN)retail()}
 function inPl(){return !!$('#sh56 .pls86')}
 W.act86={};
 function ed(sl){return inPl()&&RN?RN.sl:sl===undefined?hs():sl}
 W.addEventListener('click',function(e){var t=e.target;if(!t.closest)return;var x=t.closest('[data-m86]');if(!x||x.disabled)return;var a=x.getAttribute('data-m86').split(':'),v=a[1]===undefined?'':a[1],sl=ed(),L,i=+v,z;
  switch(a[0]){
   case 'ra':if(v==='off'){S.prshow='scr';S.fcshow='scr'}else{if(S.prshow==='scr'||!S.prshow)S.prshow='both';if((S.fcshow||'both')==='scr')S.fcshow='both';if(v==='en')S.rde=1;else delete S.rde}sv();render(1);if($('#pl86')){up(1);H.shut()}else W.u76.tap('data-m67','lang');break;
   case 'snd':sndS();break;
   case 'bs':bg().s=v;sv();sndS();tn();if(v==='0')play(0);else prev();if(Q.sec()==='hf')redo2();break;case 'bl':bg().l=+v;sv();sndS();prev();break;case 'bp':bg().p=+v;sv();sndS();prev();break;
   case 'bw':bg()[v]=bg()[v]?0:1;sv();sndS();tn();if(!bg()[v]&&(v==='hf'&&hfOn()||v==='pa'&&!hfOn()))play(0);else if(v==='pa'&&bg().pa&&typeof fcEl!=='undefined'&&fcEl&&!fcEl.paused||v==='hf'&&bg().hf&&wantH())play(1);if(Q.sec()==='hf')redo2();break;
   case 'hs':HS=v;redo2();break;case 'go':start(v||'',a[2]);break;case 'gos':start('',v);break;
   case 'pl':if(hfOn())open86();else H.sec('hf');break;case 'plx':$('#pl86').remove();D.documentElement.classList.remove('mc56o');wl(0);render();break;
   case 'pp':L=hfOn();if(L){if(L.a.paused){z=L.a.play();if(z&&z.catch)z.catch(function(){})}else L.a.pause();setTimeout(function(){up()},80)}break;
   case 'ps':step(i);break;case 'pj':jump(i);break;case 'pls':plS();break;case 'pg':L=hfOn();if(L){z=L.q.findIndex(function(q){return q.x===i});if(z>=0)L.go(z);H.shut();setTimeout(up,150)}break;
   case 'stop':L=hfOn();if(L)L.end(0);break;case 'ths':ths();break;case 'th':S.pc86=v;sv();if($('#pl86'))up(1);if($('#sh56 .th86'))all('#sh56 .th86 button').forEach(function(b){b.setAttribute('aria-pressed',b===x)});else redo2();break;
   case 'blk':H.shut();W.u76.tap('data-m69','fd');z=$('#bl69 p');if(z)z.textContent='';break;
   case 'oo':S.oo86=S.oo86?0:1;sv();return;
   case 'hg':S.hg86=i;sv();if(RN)RN.un=null;again(x);break;case 'rp':S.rp86=i;sv();again(x);break;case 'sp':K9.hf().sp=+v;sv();L=hfOn();if(L&&L.q[L.i].k!=='j'&&!L.q[L.i].d)L.a.defaultPlaybackRate=L.a.playbackRate=+v;again(x);break;case 'hz':S.hz86=i;K9.hf().z=i;sv();redo2();break;
   case 'qm':(S.q73||(S.q73={})).m=i;sv();again(x);break;
   case 'in':L=lst(sl);z=N3.indexOf(L[i].n||1);L[i].n=N3[(z+1)%N3.length];chg(sl);break;case 'is':L=lst(sl);L[+a[1]].n=+a[2];sv();redo();ioS(+a[1]);break;
   case 'iu':L=lst(sl);L.splice(i-1,0,L.splice(i,1)[0]);chg(sl);break;case 'id':L=lst(sl);L.splice(i+1,0,L.splice(i,1)[0]);chg(sl);break;
   case 'ix':L=lst(sl);L.splice(i,1);if(a[2]){H.shut();redo()}else chg(sl);break;case 'io':ioS(i);break;
   case 'add':addS();break;case 'at':L=lst(sl);z=L.findIndex(function(q){return q.k===v});if(z>=0)L.splice(z,1);else L.push({k:v,n:v==='v'?3:1});redo();addS();break;
   case 'vrs':vrS();break;case 'vrg':L=lst(sl);z={k:'vr',a:Math.max(1,Math.min(108,+$('#vra').value||1)),b:Math.max(1,Math.min(108,+$('#vrb').value||1)),n:1};if(z.b<z.a){var q=z.a;z.a=z.b;z.b=q}if(v!==''){z.n=L[i].n;L[i]=z}else L.push(z);H.shut();redo();break;
   case 'au':z=S.au86||(S.au86={});if(a[2])z[v]=a[2];else delete z[v];redo();ioS(lst(sl).findIndex(function(q){return q.k==='c_'+v}));break;
   case 'ld':if(v==='p')setL(fromPlan(sl),sl);else if(v==='w')setL([{k:'v',n:3}],sl);else{z=(S.mx75||[]).filter(function(m){return m.id===v})[0];if(z){L=[];(z.or||['q','d','v','f','j']).concat(Object.keys(z.f)).forEach(function(k){if(z.f[k]&&!L.some(function(q){return q.k===k}))L.push({k:k,n:k==='v'?K9.hf().r||3:1})});setL(L,sl)}}redo();break;
   default:if(!W.act86[a[0]]||W.act86[a[0]](v,a,x,e)===false)return}
  e.preventDefault();e.stopPropagation()},true);
 function redo2(){sv();var y=scrollY;render();scrollTo(0,y)}
 function chg(sl){redo();if(inPl())plS()}
 function again(x){var s=x.closest('#sh56');if(s)all('button',x.parentNode).forEach(function(b){b.setAttribute('aria-pressed',b===x)});redo()}
 /* the small bar on other pages opens the player */
 W.addEventListener('click',function(e){var x=e.target.closest&&e.target.closest('#mb69 .tt,#mb69 .pc');if(x&&hfOn()&&RN&&!S.dk76){e.preventDefault();e.stopPropagation();open86()}},true);
 W.b686.min=function(sl){var L=lst(sl),U=L.filter(function(x){return !dn(x,sl)});return {n:U.length,a:L.length,m:tot(U.length?U:L),L:U.length?U:L}};W.b686.inf=inf;W.b686.res=res;W.b686.hs=function(k){HS=k};W.b686.sg=sg;W.b686.cho=cho;W.b686.RN=function(){return RN};
})();
