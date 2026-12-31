
<script>
/* ===== b684 (31 Dec 2026). Owner's list of 31 Dec, evening. Only the four new styles, except: one sound at a time, lock screen picture, full screen verse size.
   Narayana time: seva (tirtham, alankaram, garland, tulasi, lamp, naivedyam), the avataras and why He came, three new sounds. Home: painted doors, colours for morning and evening, done = one line, one button for the whole plan.
   Data: S.tb84 'p' paintings | 'a' arches; S.mc84 sun | lotus | tulasi | mayur | koil. ===== */
(function(){
 var W=window,H=W.x56,Q=W.x54,Z=W.x67,K9=W.b669,D=document,h7=W.h674;if(!W.b676||!W.hid77||!W.WY74)return;var T=t34,st=Z.st,L3=Z.L3,s6=Z.s6,$=h7.$,all=h7.all,el=h7.el,R=h7.R,plain=W.u76.plain,SY='art/sty/sym/';
 function mm(n){return n+' '+T('min','నిమి.','मिनट')}

 /* ================= one sound at a time ================= */
 var P=HTMLMediaElement.prototype,op=P.play;P.play=function(){try{var e=this,u=e.currentSrc||e.src||'',q=W.hq74(),a=q.a;
   if(!e.muted&&u&&!/^data:|audio\/bell\//.test(u)||e===a&&q.i>=0){
    if(a&&e!==a&&q.i>=0&&!a.paused){a.pause();setTimeout(function(){H.say(T('Hands-free is paused. Only one sound at a time.','ఫోన్ పక్కన పెట్టి వినడం ఆగింది. ఒకసారి ఒకే శబ్దం.','फ़ोन रखकर सुनना रुका है। एक बार में एक ही ध्वनि।'));try{render()}catch(z){}},60)}
    else if(e===a&&q.i>=0&&!/silence/.test(u))[typeof fcEl!=='undefined'&&fcEl,typeof rpA!=='undefined'&&rpA,typeof SWA!=='undefined'&&SWA,typeof PL!=='undefined'&&PL.a,LASTMED].forEach(function(z){if(z&&z!==a&&z.pause&&!z.paused)z.pause()})}}catch(x){}return op.apply(this,arguments)};

 /* ================= lock screen: an orange picture in the morning, a blue one in the evening ================= */
 W.aw84=function(){var h=new Date().getHours(),m=h>=3&&h<15;return [{src:new URL('img/lock/'+(m?'morning':'evening')+'.jpg',location.href).href,sizes:'800x800',type:'image/jpeg'}]};
 if(W.MediaMetadata){var MM=W.MediaMetadata;try{W.MediaMetadata=function(o){o=Object.assign({},o||{});if(!o.artwork||!o.artwork.length)o.artwork=W.aw84();return new MM(o)};W.MediaMetadata.prototype=MM.prototype}catch(e){}}
 /* the line on the lock screen can be moved too */
 var s4=W.st74;W.st74=function(){var r=s4&&s4.apply(this,arguments);try{var m=navigator.mediaSession;if(m)m.setActionHandler('seekto',function(d){var a=W.hq74(),q=a.q[a.i];if(a.a&&q&&q.k!=='j'&&d.seekTime!=null)a.a.currentTime=d.seekTime})}catch(e){}return r};

 /* ================= hands-free: move the bar by hand. Not in japam: a name is counted only when it was heard ================= */
 function can(){var a=W.hq74(),q=a.q[a.i];return a.i>=0&&q&&q.k!=='j'&&a.a&&isFinite(a.a.duration)&&a.a.duration>1}
 function brs(){all('.hp74 .br').forEach(function(b){b.classList.toggle('sk84',can())})}
 var MV=null;function mv(e){if(!MV||!can())return;var a=W.hq74().a,r=MV.b.getBoundingClientRect(),f=Math.max(0,Math.min(.995,(e.clientX-r.left)/r.width));MV.f=f;$('i',MV.b).style.width=(f*100).toFixed(1)+'%';var t=$('.hp74 .t0'),s=Math.round(f*a.duration);if(t)t.textContent=Math.floor(s/60)+':'+('0'+s%60).slice(-2)}
 D.addEventListener('pointerdown',function(e){var b=e.target.closest&&e.target.closest('.hp74 .br.sk84');if(!b||!can())return;MV={b:b};b.classList.add('mv');try{b.setPointerCapture(e.pointerId)}catch(x){}mv(e);e.preventDefault()});
 D.addEventListener('pointermove',mv);
 ['pointerup','pointercancel'].forEach(function(k){D.addEventListener(k,function(e){if(!MV)return;var m=MV;MV=null;m.b.classList.remove('mv');if(k==='pointerup'&&can()&&m.f!=null){var a=W.hq74().a;try{a.currentTime=m.f*a.duration}catch(x){}}})});
 setInterval(function(){if(!D.hidden&&W.hq74().i>=0){brs();if(MV&&MV.f!=null)$('i',MV.b).style.width=(MV.f*100).toFixed(1)+'%'}},250);

 /* ================= full screen practice: every verse as big as the others. A long half-line takes a second row ================= */
 var bf=W.b17Fill;if(bf)W.b17Fill=function(){var r=bf.apply(this,arguments);try{fs()}catch(e){console.log('b684',e)}return r};
 function fs(){if(!D.documentElement.hasAttribute('data-rpfs')||innerWidth>=700)return;all('#app .rpsheet:not(.g2d):not(.g5rec):not(.plsh) .rpverse').forEach(function(rv){if(rv.closest('.recg,.dvsh,.dmsh,.vcomp,.peek'))return;
   var ind=/[\u0900-\u097F\u0C00-\u0C7F]/,k=Math.max(.92,Math.min(1.1,innerWidth/393)),px=function(e){return parseFloat(getComputedStyle(e).fontSize)||0},set=function(A,f){A.forEach(function(e){e.style.setProperty('font-size',f.toFixed(1)+'px','important');e.classList.add('b14w')})};
   var pb=all('.prb .pd',rv).filter(function(e){return e.offsetHeight}),sc=all(':scope>:is(.te,.sa,.enb) .pd',rv).filter(function(e){return e.offsetHeight}),pc=function(n){var v=parseFloat(D.documentElement.style.getPropertyValue(n));return v>0?v:1};
   if(pb.length){var f=(ind.test(pb[0].textContent)?24:21.5)*k*pc('--b90r');if(px(pb[0])<f){set(pb,f);all('.prb .wd',rv).forEach(function(w){w.style.removeProperty('font-size');var B=w.closest('.prb'),z=getComputedStyle(B),b=Math.min(w.closest('.pd').clientWidth,B.clientWidth-parseFloat(z.paddingLeft)-parseFloat(z.paddingRight),rv.getBoundingClientRect().right-10-w.closest('.pd').getBoundingClientRect().left),g=D.createRange(),x;g.selectNodeContents(w);x=Math.max(w.getBoundingClientRect().width,w.scrollWidth,g.getBoundingClientRect().width);if(x>b-2)w.style.setProperty('font-size',(f*(b-4)/x*.98).toFixed(1)+'px','important')})}}
   if(sc.length){var g=(pb.length?ind.test(sc[0].textContent)?21:18.5:26)*k*pc('--b90v');if(px(sc[0])<g){set(sc,g);sc.forEach(function(e){e.style.setProperty('white-space','normal','important')})}}})}

 /* ================= reading on the whole screen: "Aa" calls the choices for a while ================= */
 var CT=0;function ctl(on){D.documentElement.toggleAttribute('data-f84',!!on);clearTimeout(CT);if(on)CT=setTimeout(function(){ctl(0)},9000)}
 setInterval(function(){var x=$('#fx62');if(!x){if(D.documentElement.hasAttribute('data-f84')&&!D.documentElement.hasAttribute('data-f26'))ctl(0);return}if($('.c84',x))return;x.classList.add('h84');x.insertAdjacentHTML('beforeend','<button class="c84" data-m84="ct" aria-label="'+T('Show the choices: read, chant, letters, size','ఎంపికలు చూపు: చదవండి, పాడండి, అక్షరాలు, సైజు','विकल्प दिखाएँ: पढ़ें, पाठ, लिपि, आकार')+'">Aa</button>')},300);
 D.addEventListener('pointerdown',function(e){if(!D.documentElement.hasAttribute('data-f84')||!e.target.closest)return;if(e.target.closest('.t20-h'))ctl(1);else setTimeout(function(){ctl(0)},0)},true);

 /* ================= Home ================= */
 var DO=0,KY=['sun','lotus','tulasi','mayur','koil'],NM={sun:['Sunrise and moon','సూర్యోదయం, చంద్రుడు','सूर्योदय और चंद्र','#ff9130','#2b45a8'],lotus:['Lotus','తామర','कमल','#ff93b4','#76287a'],tulasi:['Tulasi','తులసి','तुलसी','#a3d560','#14604f'],mayur:['Peacock','నెమలి','मयूर','#4cc6c2','#134a86'],koil:['Temple','ఆలయం','मंदिर','#ffcd45','#86142e']};
 /* called by build 679 before it cuts the boxes to two rows: the done ones become one line */
 W.dl84=function(s,G){var g2=$('.gd75.s',s),dn=all('.it75.d',s),n=dn.length;if(!n)return;var h=all('.it75:not(.d),.rd69',s).length,nm=dn.map(function(x){return $('b',x).textContent}).join(', '),b=D.createElement('button');b.className='dl84';b.setAttribute('data-m84','dn');b.setAttribute('aria-expanded',!!DO);b.innerHTML='<i>✓</i><span><b>'+(h?T(n+' done',n+' అయ్యాయి',n+' पूरे'):T('All '+n+' done','అన్నీ అయ్యాయి','सब '+n+' पूरे'))+'</b> · '+nm+'</span><u>'+(DO?'⌃':'⌄')+'</u>';
   var hd=g2&&g2.previousElementSibling,box=D.createElement('div');box.className='gd75 s gd84';dn.forEach(function(x){box.appendChild(x)});var at=g2||G;at.after(b);if(DO)b.after(box);if(g2){if(hd&&/✓/.test(hd.textContent)&&!hd.matches('.rs69,.gd75,.dy75'))hd.remove();g2.remove()}else if(!$('.it75',G))G.remove()};
 function left(){var sl=K9.two()?K9.slot():'';return K9.view69(sl).filter(function(x){return !K9.dn(x,sl)})}
 var sa=W.sa69;W.sa69=function(h){var o=sa(h);if(!st()||W.hid77('al84'))return o;var b=el(o),s=$('.ms69',b),L=s&&$('.dy75',s),A=left(),sel=L&&$('[aria-selected=true]',L);if(!s||!L||A.length<2||W.hq74().i>=0||sel&&K9.two()&&!sel.classList.contains(K9.slot()))return o;
   var F=W.b675.planF().f,m=W.b675.mn(F);A.forEach(function(x){if(x.id==='c')m+=W.x62.tot();else if(/^c_/.test(x.id))m+=W.x62.mn(x.id.slice(2))});
   L.insertAdjacentHTML('afterend','<button class="al84" data-m84="all"><i>▶</i><span><b>'+T('Start all, in order','అన్నీ వరుసగా మొదలు','सब क्रम से शुरू')+' · '+mm(Math.round(m))+'</b><small>'+A.map(function(x){return plain(x.t).split(' · ')[0]}).join(' → ')+'</small></span></button>');return b.innerHTML};
 if(W.HP75)W.HP75.forEach(function(g){if(g[0]==='sad')g[2].unshift(['al84',['Start all (one button)','అన్నీ వరుసగా (ఒకే బటన్)','सब शुरू (एक बटन)']])});

 /* ---- one button: first all that has sound (the phone can be locked), then the rest, each opened by itself ---- */
 var RN=null,CD=0;
 function stop(){RN=null;clearInterval(CD);var x=$('#rn84');if(x)x.remove()}
 function go(x){RN.t[x.id]=1;clearInterval(CD);var c=$('#rn84');if(c)c.remove();RN.at=Date.now();if(Q.sec())H.sec('');view='home';HT='today';render(1);var b=el('<button '+x.g+'></button>').firstChild;b.style.display='none';D.getElementById('app').appendChild(b);b.click();b.remove()}
 function card(x){var au=/^c(_|$)/.test(x.id),n=8,e=D.createElement('div'),t=plain(x.t).split(' · ')[0];e.id='rn84';e.className='notr';e.setAttribute('role','dialog');e.innerHTML='<div><small>'+T('Next in my sadhana','నా సాధనలో తర్వాత','मेरी साधना में आगे')+'</small><img src="'+x.im+'" alt=""><h2>'+t+'</h2><p>'+(au?T('The words light up by themselves. You chant.','పదాలు వాటంతట అవే వెలుగుతాయి. మీరు పఠించండి.','शब्द अपने आप चमकेंगे। आप पाठ करें।'):x.id==='l'?T('A new verse needs you: listen, say it back, record.','కొత్త శ్లోకానికి మీరు కావాలి: వినండి, చెప్పండి, రికార్డ్.','नए श्लोक में आप चाहिए: सुनें, दोहराएँ, रिकॉर्ड करें।'):T('Tap when you are ready.','సిద్ధమైనప్పుడు నొక్కండి.','तैयार हों तब दबाएँ।'))+'</p><button class="g" data-m84="nx">▶ '+T('Start','మొదలు','शुरू')+(au?' <span>('+n+')</span>':'')+'</button><button data-m84="sk">'+T('Skip this one','ఇది వదిలేయి','इसे छोड़ें')+'</button><button data-m84="st">'+T('Stop here for now','ఇప్పటికి ఇక్కడ ఆపు','अभी यहीं रुकें')+'</button></div>';D.body.appendChild(e);RN.x=x;
   clearInterval(CD);if(au)CD=setInterval(function(){if(D.hidden)return;n--;var z=$('#rn84 .g span');if(!RN||!z)return clearInterval(CD);z.textContent='('+n+')';if(n<=0)go(x)},1000)}
 function busy(){return D.hidden||W.hq74().i>=0||K9.run()[0]||$('#po67,#b20tp,#rd57,#dc62,#sh56,#sh30,#q74,#rn84,#wm69,#v67,.rpsheet,.plsh,.fnp')||view!=='home'||typeof RP!=='undefined'&&RP.on||typeof SWA!=='undefined'&&SWA&&!SWA.paused||W.x62.on()}
 setInterval(function(){if(!RN||Date.now()-RN.at<2500)return;if(busy()){RN.i=0;return}if(++RN.i<2)return;if(!(HT==='today'&&(!Q.sec()||Q.sec()==='hf')))return stop();
   var A=left().filter(function(x){return !RN.t[x.id]&&x.g}).sort(function(a,b){var o=function(x){return /^c/.test(x.id)?0:x.id==='l'?1:2};return o(a)-o(b)})[0];if(A)return card(A);var ok=!left().length;stop();if(Q.sec())H.sec('');render(1);H.say('🙏 '+(ok?T('All of it is done','అన్నీ పూర్తయ్యాయి','सब पूरा हुआ'):T('That is all for now','ఇప్పటికి ఇంతే','अभी के लिए बस')))},700);
 function start(){var F=W.b675.planF().f,k=Object.keys(F);RN={t:{},at:Date.now(),i:0};if(!k.length)return;['j','q','v'].forEach(function(z){if(F[z==='v'?'f':z])RN.t[z]=1});W.b675.use('p');sv();W.u76.tap('data-m69','fg');H.say('🔒 '+T('You can lock the phone. Stotras come after this.','ఫోన్ లాక్ చేయవచ్చు. తర్వాత స్తోత్రాలు వస్తాయి.','फ़ोन लॉक कर सकते हैं। इसके बाद स्तोत्र आएँगे।'))}

 /* ================= You: tiles, and the new choices ================= */
 var HN={sad:['Order, japam, hands-free','క్రమం, జపం','क्रम, जप'],lg:['Language, letters, size','భాష, అక్షరాలు, సైజు','भाषा, लिपि, आकार'],hm:['Doors, morning, evening','తలుపులు, ఉదయం, సాయంత్రం','द्वार, सुबह, शाम'],lk:['Colours, app style','రంగులు, శైలి','रंग, शैली'],prac:['Verses a day, reminders','రోజుకు శ్లోకాలు, గుర్తుచేత','रोज़ के श्लोक, रिमाइंडर'],safe:['Back up, new phone','బ్యాకప్, కొత్త ఫోన్','बैकअप, नया फ़ोन'],help:['How to use, privacy','ఎలా వాడాలి, గోప్యత','कैसे करें, गोपनीयता'],own:['Only you see this','మీకు మాత్రమే','केवल आपको']};
 function pick(){return '<div class="rw68 w"><span>'+T('Morning and evening colours','ఉదయం, సాయంత్రం రంగులు','सुबह और शाम के रंग')+'</span><div class="sg68 sw84">'+KY.map(function(k){return '<button data-m84="mc:'+k+'" aria-pressed="'+((S.mc84||'sun')===k)+'" aria-label="'+L3(NM[k])+'"><i style="background:linear-gradient(135deg,'+NM[k][3]+' 50%,'+NM[k][4]+' 50%)"></i></button>'}).join('')+'</div></div><div class="rw68"><span>'+T('Three doors on Home','హోమ్‌లో మూడు తలుపులు','होम के तीन द्वार')+'</span><div class="sg68">'+[['p',T('Paintings','చిత్రాలు','चित्र')],['a',T('Plain','సాదా','सादा')]].map(function(x){return '<button data-m84="tb:'+x[0]+'" aria-pressed="'+((S.tb84||'p')===x[0])+'">'+x[1]+'</button>'}).join('')+'</div></div>'}
 function you(){var b=$('#app .yo68');if(!b)return;var G=all('.gp68',b);if(G.length<4)return;var y=$('.yg84',b);if(!y){y=D.createElement('div');y.className='yg84';G[0].before(y)}G.forEach(function(g){var z=$('.gh',g),k=z&&(z.getAttribute('data-m68')||'').split(':')[1],n=HN[k];if(!z)return;if(g.parentNode!==y)y.appendChild(g);if(n&&!$('small',z))$('b',z).insertAdjacentHTML('afterend','<small>'+L3(n)+'</small>');if(k==='hm'&&g.classList.contains('o')&&!$('[data-m84]',g)){var f=$('.rw68',g);if(f)f.insertAdjacentHTML('beforebegin',pick())}
    if(k==='own')all('small',g).forEach(function(s){var p=s.previousElementSibling;if(p&&p.tagName==='SMALL'&&p.textContent===s.textContent)s.remove()})})}
 var hx=W.hx77;W.hx77=function(){return pick()+hx()};

 /* ================= Narayana time: seva with one's own hands. Drafts for Swamy ================= */
 var WY=W.WY74,FC=W.FC74,d7=new Date().getDay();
 var FL=[[['lotus','తామర','कमल'],'#ff9fc0','#d94f86','#ffe08a'],[['jasmine','మల్లె','चमेली'],'#ffffff','#dfe6d6','#ffe9a0'],[['marigold','బంతి','गेंदा'],'#ffa01c','#d96a00','#ffd34d'],[['tulasī','తులసి','तुलसी'],'#5fae3c','#2f6e1c','#a9dc7a'],[['yellow chrysanthemum','పచ్చ చామంతి','पीली सेवंती'],'#ffdf3d','#d79c00','#fff3a8'],[['rose','గులాబి','गुलाब'],'#e63b58','#94122c','#ff93a6'],[['tulasī and marigold','తులసి, బంతి','तुलसी और गेंदा'],'#ffa01c','#3d8a26','#ffd34d']];
 var NV=[['sweet pongal','చక్కెర పొంగలి','चक्करै पोंगल','#d08a2c'],['curd rice','దధ్యోదనం','दध्योदन','#fbf7ea'],['bananas and coconut','అరటిపండ్లు, కొబ్బరికాయ','केले और नारियल','#ffd84a'],['butter and sugar','వెన్న, పటికబెల్లం','मक्खन और मिश्री','#fff6c9'],['puḷihōra','పులిహోర','पुळिहोरा','#f2bf2c'],['pāyasam','పాయసం','पायसम','#f7e6c2'],['laḍḍu','లడ్డు','लड्डू','#eda324']];
 function dy(){return new Date().getDay()}
 var SV=['','t','a','g','u','d','n','k',''],OF={t:['kum',['Offer water','తీర్థం సమర్పించు','जल अर्पित करें']],a:['cak',['Adorn Him','అలంకరించు','शृंगार करें']],g:['mal',['Offer the garland','మాల వేయండి','माला पहनाएँ']],u:['tul',['Offer tulasī','తులసి సమర్పించు','तुलसी अर्पित करें']],d:['dip',['Show the lamp','దీపం చూపించు','दीप दिखाएँ']],n:['kum',['Offer the food','నైవేద్యం పెట్టండి','भोग लगाएँ']],k:['lot',['Bow to Him','నమస్కరించు','प्रणाम करें']]};
 WY.a=[['Serve Him','స్వామికి సేవ','प्रभु की सेवा'],['Garland, lamp, naivedyam','మాల, దీపం, నైవేద్యం','माला, दीप, नैवेद्य'],'mal',null];
 Object.defineProperty(WY.a,3,{enumerable:true,get:function(){var f=FL[dy()][0],n=NV[dy()];return [
  [['Nārāyaṇa has come to your home. Serve Him with your own hands.','నారాయణుడు మీ ఇంటికి వచ్చారు. మీ చేతులతో సేవ చేయండి.','नारायण आपके घर आए हैं। अपने हाथों से सेवा करें।'],'w'],
  [['Cool water for His feet. He has walked far to come to you.','ఆయన పాదాలకు చల్లని నీరు. మీ కోసం ఎంతో దూరం నడిచి వచ్చారు.','उनके चरणों के लिए शीतल जल। वे आपके लिए दूर से चलकर आए हैं।'],'f',['Tīrtham','తీర్థం','तीर्थ']],
  [['Sandal, silk and jewels. Dress Him slowly, as a mother dresses her child.','చందనం, పట్టు, ఆభరణాలు. తల్లి బిడ్డను అలంకరించినట్లు నెమ్మదిగా.','चंदन, रेशम, आभूषण। जैसे माँ बच्चे को सजाती है, धीरे-धीरे।'],'n',['Alaṅkāram','అలంకారం','शृंगार']],
  [['Today’s garland is of '+f[0]+'. Āṇḍāḷ gave Him hers with love.','ఈరోజు మాల: '+f[1]+'. ఆండాళ్ తన మాలను ప్రేమతో ఇచ్చింది.','आज की माला: '+f[2]+'। आण्डाळ ने अपनी माला प्रेम से दी।'],'c',['Garland','పూలమాల','माला']],
  [['One tulasī leaf at His feet. It is enough for Him.','ఆయన పాదాల వద్ద ఒక తులసి దళం. ఆయనకు అది చాలు.','उनके चरणों में एक तुलसी दल। उनके लिए इतना ही बहुत है।'],'f',['Tulasī','తులసి','तुलसी']],
  [['Raise the lamp. See Him from His feet to His smile.','దీపం ఎత్తండి. పాదాల నుండి చిరునవ్వు వరకు చూడండి.','दीप उठाएँ। चरणों से मुस्कान तक उन्हें देखें।'],'w',['Dīpam','దీపం','दीप']],
  [['Today: '+n[0]+'. “A leaf, a flower, a fruit, water: I accept it when it is given with love.”','ఈరోజు: '+n[1]+'. “ఆకు, పువ్వు, పండు, నీరు: ప్రేమతో ఇస్తే స్వీకరిస్తాను.”','आज: '+n[2]+'। “पत्र, पुष्प, फल, जल: प्रेम से दिया हुआ मैं स्वीकार करता हूँ।”'],'w',['Naivedyam · Gita 9.26','నైవేద్యం · గీత 9.26','नैवेद्य · गीता 9.26']],
  [['He has accepted it all. Bow, and ask for nothing but this seva again tomorrow.','ఆయన అంతా స్వీకరించారు. నమస్కరించండి. రేపు కూడా ఈ సేవ చాలు అని కోరండి.','उन्होंने सब स्वीकार किया। प्रणाम करें। कल भी यही सेवा मिले, बस इतना माँगें।'],'f',['Namaskāram','నమస్కారం','नमस्कार']],
  [['He is looking at you. Stay.','ఆయన మిమ్మల్నే చూస్తున్నారు. ఉండండి.','वे आपको देख रहे हैं। ठहरें।'],'s']]}});
 var I='img/story/';
 WY.v=[['Why He came','ఆయన ఎందుకు వచ్చారు','वे क्यों आए'],['Ten avatāras, one love','పది అవతారాలు, ఒకే ప్రేమ','दस अवतार, एक प्रेम'],'cak',[
  [['He needs nothing. He came down only because He loves us.','ఆయనకు ఏ లోటూ లేదు. మనపై ప్రేమతోనే దిగి వచ్చారు.','उन्हें कुछ नहीं चाहिए। वे केवल हमसे प्रेम के कारण उतरे।'],'w'],
  [['The flood came. He became a fish and saved the Vedas and the good people.','ప్రళయం వచ్చింది. చేపగా మారి వేదాలను, సజ్జనులను కాపాడారు.','प्रलय आया। मछली बनकर उन्होंने वेदों और सज्जनों को बचाया।'],'w',['Matsya','మత్స్య','मत्स्य']],
  [['The mountain was sinking. He carried it on His back, and no one saw His effort.','పర్వతం మునిగిపోతోంది. ఆయన వీపుపై మోశారు. ఆ శ్రమ ఎవరికీ కనిపించలేదు.','पर्वत डूब रहा था। उन्होंने पीठ पर उठाया, और किसी ने उनका श्रम नहीं देखा।'],'w',['Kūrma','కూర్మ','कूर्म']],
  [['Mother Earth was lost in deep water. He went down Himself and lifted her.','భూదేవి లోతైన నీటిలో మునిగింది. ఆయనే దిగి పైకి ఎత్తారు.','भूदेवी गहरे जल में डूबी थीं। वे स्वयं उतरे और उन्हें उठाया।'],I+'varaha.jpg',['Varāha','వరాహ','वराह']],
  [['A child said “He is here”. He came out of a pillar, so that the child’s word would be true.','ఒక బాలుడు “ఇక్కడే ఉన్నారు” అన్నాడు. ఆ మాట నిజం చేయడానికి స్తంభం నుండి వచ్చారు.','एक बालक ने कहा “वे यहीं हैं”। उसकी बात सच करने वे खंभे से प्रकट हुए।'],I+'narasimha.jpg',['Narasiṁha','నరసింహ','नरसिंह']],
  [['The owner of all the worlds came as a small boy and asked for three steps of land.','లోకాలన్నిటి యజమాని చిన్న బాలుడిగా వచ్చి మూడు అడుగుల నేల అడిగారు.','सब लोकों के स्वामी छोटे बालक बनकर आए और तीन पग भूमि माँगी।'],I+'vamana.jpg',['Vāmana','వామన','वामन']],
  [['Kings had become cruel. He came to protect the weak.','రాజులు క్రూరులయ్యారు. బలహీనులను కాపాడటానికి వచ్చారు.','राजा क्रूर हो गए थे। वे दुर्बलों की रक्षा के लिए आए।'],I+'parashurama.jpg',['Paraśurāma','పరశురామ','परशुराम']],
  [['He walked in the forest as one of us, to show how to live. “Whoever says once: I am Yours, I protect.”','ఎలా జీవించాలో చూపడానికి మనలా అడవిలో నడిచారు. “ఒక్కసారి నీవాడను అంటే చాలు, రక్షిస్తాను.”','जीना सिखाने के लिए हम जैसे बनकर वन में चले। “जो एक बार कहे: मैं आपका हूँ, मैं उसकी रक्षा करता हूँ।”'],'img/hc/c27.webp',['Śrī Rāma','శ్రీరామ','श्रीराम']],
  [['He held the plough and served as the elder brother of Kṛṣṇa.','నాగలి పట్టి, కృష్ణునికి అన్నగా తోడు ఉన్నారు.','हल धारण किया, और कृष्ण के बड़े भाई बनकर साथ रहे।'],'w',['Balarāma','బలరామ','बलराम']],
  [['He became a cowherd, a friend, a charioteer. “Do not grieve. I will take care of you.”','గోపాలుడు, స్నేహితుడు, సారథి అయ్యారు. “దుఃఖించకు. నేను చూసుకుంటాను.”','वे ग्वाले, मित्र, सारथी बने। “शोक मत करो। मैं तुम्हें सँभालूँगा।”'],I+'govinda.jpg',['Śrī Kṛṣṇa','శ్రీకృష్ణ','श्रीकृष्ण']],
  [['He will come again. He has never left us alone.','ఆయన మళ్ళీ వస్తారు. మనల్ని ఎప్పుడూ ఒంటరిగా వదలలేదు.','वे फिर आएँगे। उन्होंने हमें कभी अकेला नहीं छोड़ा।'],'w',['Kalki','కల్కి','कल्कि']],
  [['Each time the reason was the same: you.','ప్రతిసారీ కారణం ఒక్కటే: మీరు.','हर बार कारण एक ही था: आप।'],'s']]];
 W.WK74.push('a','v');
 Z.pg('qt',function(g){if(!st())return g;var b=el(g.h||''),w=$('.wy',b),q=function(k){return w&&$('[data-m74="qw:'+k+'"]',w)},f=q('f'),a=q('a'),c=q('c'),v=q('v');if(a&&f){f.before(a);$('small',a).textContent=T('Today: ','ఈరోజు: ','आज: ')+L3(FL[dy()][0])+', '+L3(NV[dy()])}if(c&&v)c.after(v);g.h=b.innerHTML;return g});

 /* what is offered, drawn over Him. Same size as the picture (1200 x 1070), moves with it */
 function bloom(x,y,r,c){var o='',i;for(i=0;i<8;i++){var a=i*Math.PI/4;o+='<ellipse cx="'+(x+Math.cos(a)*r*.62).toFixed(1)+'" cy="'+(y+Math.sin(a)*r*.62).toFixed(1)+'" rx="'+(r*.5).toFixed(1)+'" ry="'+(r*.34).toFixed(1)+'" transform="rotate('+i*45+' '+(x+Math.cos(a)*r*.62).toFixed(1)+' '+(y+Math.sin(a)*r*.62).toFixed(1)+')" fill="'+(i%2?c[1]:c[2])+'"/>'}return o+'<circle cx="'+x+'" cy="'+y+'" r="'+(r*.36).toFixed(1)+'" fill="'+c[3]+'"/>'}
 function leaf(x,y,r,s){return '<path transform="translate('+x+' '+y+') rotate('+r+') scale('+(s||1)+')" d="M0 0C9-9 9-22 0-32C-9-22-9-9 0 0Z" fill="#4f9d30" stroke="#28611a" stroke-width="1.500"/>'}
 function art(){var c=FL[dy()],o='',i,t,x,y,n=NV[dy()][3];
  /* garland: from the shoulders down to the knees */
  var g='';for(i=0;i<=34;i++){t=i/34;x=600+Math.cos(Math.PI*(1-t))*(58+22*Math.sin(Math.PI*t));y=418+Math.pow(Math.sin(Math.PI*t),.62)*352;if(i%3===1)g+=leaf(x.toFixed(1),y.toFixed(1),t<.5?-70:70,.7);g+=bloom(+x.toFixed(1),+y.toFixed(1),14,dy()===6&&i%2?['',"#5fae3c","#2f6e1c","#a9dc7a"]:c)}g+=bloom(600,790,22,FL[0])+leaf(588,806,200,.8)+leaf(612,806,160,.8);
  o+='<g data-s="g" class="gr">'+g+'</g>';
  o+='<g data-s="t">';for(i=0;i<14;i++)o+='<path class="dr" transform="" d="M'+(520+i*12.4).toFixed(0)+' '+(876+i*7%26)+'q-5 9 0 13q5-4 0-13z" fill="#bfe6ff"/>';o+='</g>';
  o+='<g data-s="a"><ellipse cx="600" cy="520" rx="105" ry="190" fill="#ffd76a" opacity=".13"/><path d="M597 300q3-13 6 0l-3 13z" fill="#d1121f"/>';[[600,205],[560,262],[640,262],[600,398],[572,440],[628,440],[600,482],[545,560],[655,560],[600,640],[520,690],[680,690]].forEach(function(p){o+='<path class="tw" d="M'+p[0]+' '+(p[1]-15)+'l4 11 11 4-11 4-4 11-4-11-11-4 11-4z" fill="#fff6c8"/>'});o+='</g>';
  o+='<g data-s="u">';[[548,932,-60],[566,940,-25],[584,936,10],[600,944,-10],[618,936,30],[636,941,55],[654,932,75],[575,950,80],[626,951,-80]].forEach(function(p){o+=leaf(p[0],p[1],p[2],.95)});o+='</g>';
  o+='<g data-s="n"><g transform="translate(186 262) scale(.69)"><ellipse cx="600" cy="1032" rx="150" ry="24" fill="#0006"/><ellipse cx="600" cy="1020" rx="146" ry="26" fill="#d9a441"/><ellipse cx="600" cy="1015" rx="132" ry="20" fill="#f8dc8c"/>';
  if(dy()===6)[[555,1003],[600,1003],[645,1003],[578,980],[622,980],[600,958]].forEach(function(p){o+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="23" fill="'+n+'" stroke="#b86f0c" stroke-width="2"/><circle cx="'+(p[0]-7)+'" cy="'+(p[1]-7)+'" r="3" fill="#ffe7a0"/>'});
  else if(dy()===2)o+='<g fill="'+n+'" stroke="#b98a12" stroke-width="2.500"><path d="M520 1008q10-52 62-60q-26 26-22 62z"/><path d="M545 1012q14-50 66-52q-28 22-28 54z"/></g><circle cx="650" cy="980" r="34" fill="#7a4a22" stroke="#4f2c10" stroke-width="3"/><path d="M618 972q32-22 64 0z" fill="#fffdf5"/>';
  else o+='<path d="M522 984h156q-6 40-78 40t-78-40z" fill="#c98a22" stroke="#7d4f0c" stroke-width="2.500"/><path d="M528 984q14-46 72-46t72 46z" fill="'+n+'" stroke="#0002" stroke-width="2"/><ellipse cx="600" cy="984" rx="78" ry="9" fill="'+n+'" stroke="#7d4f0c66"/><circle cx="582" cy="962" r="5" fill="#a65a1c"/><circle cx="612" cy="954" r="5" fill="#a65a1c"/><circle cx="630" cy="970" r="5" fill="#a65a1c"/>'+leaf(600,944,0,.7);
  o+='<g stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".6"><path class="st" d="M575 930q-10-14 0-26t0-26"/><path class="st" d="M622 926q-10-14 0-26t0-26"/></g></g></g>';
  o+='<g data-s="d"><g class="lp"><circle cx="600" cy="800" r="86" fill="#ffd76a" opacity=".22"/><image href="'+SY+'dip.webp" x="545" y="748" width="110" height="110"/></g></g>';
  return '<svg viewBox="0 0 1200 1070" aria-hidden="true">'+o+'</svg>'}
 var CUR=null;
 function offer(k,by){if(!CUR||CUR.dn[k])return;CUR.dn[k]=1;all('[data-s="'+k+'"]',CUR.o).forEach(function(z){z.classList.add('on')});if(by&&(S.q73||{}).s!==0&&(k==='d'||k==='n')){var a=CUR.b||(CUR.b=new Audio());a.src='audio/bell/ghanta.m4a';a.volume=.6;var p=a.play();if(p&&p.catch)p.catch(function(){})}btn()}
 function btn(){if(!CUR)return;var s=CUR.s,k=SV[s.i]||'',b=$('.of84',s.x),d=CUR.dn[k];if(!k){if(b)b.remove();return}if(!b){b=D.createElement('button');b.className='of84';b.setAttribute('data-m84','of');s.x.appendChild(b)}b.classList.toggle('d',!!d);var h='<img src="'+SY+OF[k][0]+'.webp" alt="">'+(d?'✓ '+T('Offered','సమర్పించారు','अर्पित'):L3(OF[k][1]));if(b.__h!==h){b.__h=h;b.innerHTML=h}}
 var q4=W.q74;W.q74=function(){if(!W.jw76){var h=W.hq74();if(h.i>=0&&h.a&&!h.a.paused)h.a.pause()}q4.apply(this,arguments);CUR=null;var s=W.b674.q();if(!s||W.jw76||!(S.q73&&S.q73.w==='a'||W.b674.way()==='a')||s.L.length!==SV.length)return;var o=D.createElement('div');o.className='sv84';o.innerHTML=art();s.im.after(o);CUR={s:s,o:o,dn:{},i:-1};s.x.classList.add('sv84x');
  var cp=function(){['left','top','width','height','transform'].forEach(function(k){o.style[k]=s.im.style[k]})};cp();new MutationObserver(cp).observe(s.im,{attributes:true,attributeFilter:['style']});
  var C=CUR,t=setInterval(function(){if(!D.body.contains(s.x)){clearInterval(t);if(CUR===C)CUR=null;return}if(s.i!==C.i){if(SV[C.i])offer(SV[C.i],0);C.i=s.i;C.at=Date.now();if(SV[s.i]!=='d')all('[data-s=d],[data-s=t]'+(SV[s.i]!=='n'?',[data-s=n]':''),o).forEach(function(z){if(C.dn[z.getAttribute('data-s')])z.classList.remove('on')});btn()}if(Date.now()-C.at>s.dl*650&&SV[s.i])offer(SV[s.i],0)},300);
  s.x.addEventListener('pointerdown',function(e){if(e.target.closest('button')&&!e.target.closest('.of84'))return;offer(SV[s.i],1)})};

 var lt=W.late73;W.late73=function(){lt.apply(this,arguments);var de=D.documentElement;if(st())try{you()}catch(e){console.log('b684',e)}if(!st()){de.removeAttribute('data-tb84');de.removeAttribute('data-mc84');return}de.setAttribute('data-tb84',S.tb84||'p');de.setAttribute('data-mc84',S.mc84||'sun');var z=$('#h36 .ds77 [aria-selected=true]');de.setAttribute('data-sl84',z?/\be\b/.test(z.className)?'e':/\ba\b/.test(z.className)?'a':'m':'m');
  /* one name under the medal; the heading of Learn in one line */
  var n=$('#h36 .nt77 span');if(n)n.textContent=T('Nārāyaṇa','నారాయణ','नारायण');
  var w=W.gr67&&W.gr67(),h=w&&all('#h36 h2,#h36 h3').filter(function(x){return x.textContent.trim()===w&&x.getClientRects().length})[0];if(h){h.style.whiteSpace='nowrap';var f=parseFloat(getComputedStyle(h).fontSize),g=D.createRange();g.selectNodeContents(h);var sib=h.nextElementSibling,pr=h.parentNode.getBoundingClientRect(),mx=Math.min(pr.right,innerWidth-16)-h.getBoundingClientRect().left-(sib?sib.offsetWidth+10:0);while(g.getBoundingClientRect().width>mx&&f>13){f-=.5;h.style.setProperty('font-size',f+'px','important')}}brs()};

 W.addEventListener('click',function(e){var x=e.target.closest&&e.target.closest('[data-m84]');if(!x)return;var a=x.getAttribute('data-m84').split(':');e.preventDefault();e.stopPropagation();
  switch(a[0]){
   case 'dn':DO=DO?0:1;R();break;case 'mc':S.mc84=a[1];sv();if($('#sh56 .hs75')){render();W.hs76()}else R();break;case 'tb':S.tb84=a[1];sv();if($('#sh56 .hs75')){render();W.hs76()}else R();break;
   case 'ct':ctl(1);break;case 'of':if(CUR)offer(SV[CUR.s.i],1);break;case 'all':start();break;case 'nx':if(RN&&RN.x)go(RN.x);break;case 'sk':if(RN&&RN.x){RN.t[RN.x.id]=1;clearInterval(CD);$('#rn84').remove();RN.i=1}break;case 'st':stop();break}},true);
 var c=W.c84=D.createElement('style');c.id='b684css';c.textContent=__CSS__;D.head.appendChild(c);
 try{render(1)}catch(e){console.log('b684',e)}
})();
</script>
