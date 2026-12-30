
/* ===== b674 d: the plan. Anything in the morning, afternoon, evening, or in several of them.
   S.sp69.af 1 = three parts; it[id].w = 'm' 'a' 'e', 'b' (= m+e), or several letters ('ma','ae','mae'); a stotra of its own is the line 'c_'+key. ===== */
(function(){
 var W=window,H=W.x56,Y=W.x51,Q=W.x54,Z=W.x67,K9=W.b669,D=document,h7=W.h674;if(!H||!Z||!h7)return;var T=t34,X=Y.X,st=Z.st,s6=Z.s6,esc=Y.esc,mm=h7.mm,$=h7.$,all=h7.all,el=h7.el,R=h7.R,SY='art/sty/sym/',O3='mae',ST=['nk','hc','tp','tpd','lk','sr','gi','la'];
 function sp(){return K9.sp()}
 function wS(w){return w==='b'?'me':w||'m'}
 function norm(a){var s=O3.split('').filter(function(k){return a.indexOf(k)>=0}).join('');return s==='me'?'b':s}
 W.hs74=function(w,sl){return wS(w).indexOf(sl)>=0};
 W.sls74=function(){return !K9.two()?['']:sp().af?['m','a','e']:['m','e']};
 W.sln74=function(k){return k==='m'?T('Morning','ఉదయం','सुबह'):k==='a'?T('Afternoon','మధ్యాహ్నం','दोपहर'):k==='e'?T('Evening','సాయంత్రం','शाम'):T('Every day','ప్రతిరోజూ','हर दिन')};
 function wOf(x){return x.own?x.w||'m':K9.cf(x.id).w}
 function isOn(x){return x.own||K9.cf(x.id).on}
 /* done in this part of the day? A line for one part may be done late, never early. A line for several parts is asked in each. */
 W.dn74=function(x,sl){if(!K9.two()||!st())return x.d(K9.two()&&x.w==='b'?sl:'');var w=wS(x.w);if(x.id==='l'&&X.done()){if(w.length<2)return true;var h=new Date(S.doneAt||0).getHours(),k=W.slh74(h);return k===sl||!!got('l',sl)}if(x.id==='s'&&w.length>1&&sl){var g=swGoal(),i=w.indexOf(sl)+1;return swMin(tdy())>=g*i/w.length||got('s',sl)}if(w.length>1)return sl?x.d(sl):w.split('').every(function(k){return W.dn74(x,k)});return w==='m'?x.d(''):w==='a'?x.d('a')||x.d('e'):x.d('e')};
 function got(id,sl){return (((S.sd69||{})[tdy()]||{})[id]||{})[sl]}
 W.slh74=function(h){return sp().af?h>=3&&h<12?'m':h>=12&&h<17?'a':'e':h<3||h>=15?'e':'m'};
 /* what was missed waits in the part of the day we are in now */
 W.co73=function(x,sl){if(!st()||!sl||sl==='m'||wS(x.w).length>1||K9.slot()!==sl&&!((S.ca73||{})[sl]||[]).length)return 0;if(O3.indexOf(x.w)>=O3.indexOf(sl))return 0;var a=S.ca73;if(!a||a.d!==tdy()||a.ids)a=S.ca73={d:tdy()};var L=a[sl]=a[sl]||[],d=W.dn74(x,x.w);if(L.indexOf(x.id)<0){if(d||K9.slot()!==sl)return 0;L.push(x.id)}if(!d)x.s=(x.w==='m'?'🌅 '+T('From the morning','ఉదయం నుండి','सुबह का'):'☀️ '+T('From the afternoon','మధ్యాహ్నం నుండి','दोपहर का'))+' · '+x.s;return 1};

 /* every stotra can be a line of its own */
 function sl9(k){var id='c_'+k;return {id:id,im:W.x62.pic(k),t:W.x62.nm(k),s:mm(W.x62.mn(k)),d:function(sl){var x=((S.sd69||{})[tdy()]||{})[id]||{};return sl?!!x[sl]:!!(x.m||x.a||x.e)},p:0,c:/^(nk|hc|tp|lk)$/.test(k)?'data-m56="o:'+k+'"':k==='tpd'?'data-m57="mq"':'data-m57="rd:'+k+'"',g:/^(nk|hc|tp|lk)$/.test(k)?'data-m66="play:'+k+'"':k==='tpd'?'data-m57="mq"':'data-m57="rd:'+k+'"'}}
 var nm=W.nm73;W.nm73=function(A){if(st())ST.forEach(function(k){var c=sp().it['c_'+k];if(c&&c.on)A.push(sl9(k))});A=nm(A);if(st()&&K9.two())A.forEach(function(x){if(x.id==='l'&&X.done()&&wS(K9.cf('l').w).length>1){x.g='data-m74="ag"';x.s=T('Say today’s verses once more','ఈరోజు శ్లోకాలు మళ్ళీ ఒకసారి','आज के श्लोक एक बार और')}});return A};
 W.s874=function(k){var c=sp().it['c_'+k];if(!st()||!c||!c.on)return;if(!got('c_'+k,K9.slot()))W.lg69('c_'+k)};
 var one=W.one74;W.one74=function(k,on){var r=one(k,on);if(r){var d=((S.cd73||{}).k||{})[k];if(d)W.s874(k);else{var a=(S.sd69||{})[tdy()];if(a)delete a['c_'+k]}sv()}return r};

 /* ---- the page ---- */
 function mins(id){return id.indexOf('c_')===0?W.x62.mn(id.slice(2)):W.min74(id)}
 function put(id,z){var o=sp().own.filter(function(x){return x.id===id})[0];if(o){if(z.on===0)sp().own=sp().own.filter(function(x){return x!==o});else o.w=z.w}else{if(id==='c_tpd'&&z.on&&!sp().it[id])sp().it[id]={};sp().it[id]=z}}
 function flip(id,k){var x=K9.items().filter(function(y){return y.id===id})[0],on=x&&isOn(x),w=on?wS(wOf(x)):'';if(!k){put(id,on?{on:0,w:wOf(x)}:{on:1,w:'m'});return}w=w.indexOf(k)>=0?w.replace(k,''):w+k;put(id,w?{on:1,w:norm(w)}:{on:0,w:k})}
 function ordr(){var A=K9.items().filter(isOn).map(function(x){return x.id});return A}
 function part(k){var A=K9.items().filter(function(x){return isOn(x)&&(!k||W.hs74(wOf(x),k))}),s=0;A.forEach(function(x){s+=mins(x.id)/(x.id==='s'&&k?wS(wOf(x)).length:1)});
  return '<section class="pn74 '+(k||'m')+'"><h3>'+W.sln74(k)+'<small>'+(s?T('about ','సుమారు ','लगभग ')+mm(Math.round(s)):'')+'</small></h3>'+(A.length?'<ol>'+A.map(function(x,i){var n=mins(x.id)/(x.id==='s'&&k?wS(wOf(x)).length:1);return '<li><button class="nm" data-m74="pi:'+x.id+'"><img class="'+(/sym\//.test(x.im)?'sy':'')+'" src="'+x.im+'" alt=""><span><b>'+(x.id==='c'?T('My stotras, one after another','నా స్తోత్రాలు, వరుసగా','मेरे स्तोत्र, एक के बाद एक'):x.t.split(' · ')[0])+'</b><small>'+(n?mm(Math.round(n)):'')+'</small></span></button><button class="up" data-m74="pu:'+x.id+':'+k+'"'+(i?'':' disabled')+' aria-label="'+T('Move up','పైకి','ऊपर')+'">↑</button><button class="rm" data-m74="pt:'+x.id+':'+k+'" aria-label="'+T('Remove from here: ','ఇక్కడి నుండి తీసేయి: ','यहाँ से हटाएँ: ')+x.t+'">✕</button></li>'}).join('')+'</ol>':'<p>'+T('Nothing here yet','ఇక్కడ ఇంకా ఏమీ లేదు','यहाँ अभी कुछ नहीं')+'</p>')+'<button class="ad" data-m74="pa:'+k+'">＋ '+T('Add a stotra or anything','స్తోత్రం లేదా ఏదైనా చేర్చు','स्तोत्र या कुछ भी जोड़ें')+'</button></section>'}
 W.pt74=function(){var t=K9.two(),v=!t?0:sp().af?3:2;return '<div class="pw74"><small>'+T('My day has','నా రోజు','मेरा दिन')+'</small>'+h7.sg('ps',[[0,T('One list','ఒకే జాబితా','एक सूची')],[2,T('2 parts','2 భాగాలు','2 भाग')],[3,T('3 parts','3 భాగాలు','3 भाग')]],v)+'</div>'+W.sls74().map(part).join('')};
 /* add: everything there is, for this part of the day */
 var AK='';function addS(k){AK=k;var y=($('#sh56 .p')||{}).scrollTop||0,I=K9.items(),has=function(id){var x=I.filter(function(z){return z.id===id})[0];return !!x&&isOn(x)&&(!k||W.hs74(wOf(x),k))},ln=function(id,im,t,s){var o=has(id);return '<button data-m74="pt:'+id+':'+k+':1" role="checkbox" aria-checked="'+o+'"><img class="'+(/sym\//.test(im)?'sy':'')+'" src="'+im+'" alt=""><span><b>'+t+'</b><small>'+s+'</small></span><i>'+(o?'✓':'＋')+'</i></button>'};
  H.sheet('<div class="b as74"><h2>'+W.sln74(k)+'</h2><p>'+T('Tap to add. Tap again to take away.','చేర్చడానికి నొక్కండి. మళ్ళీ నొక్కితే తీసేస్తుంది.','जोड़ने के लिए दबाएँ। फिर दबाने पर हटेगा।')+'</p><h3>'+T('Stotras','స్తోత్రాలు','स्तोत्र')+'</h3>'+ln('v','img/story/nar-s.webp',T('Vishnu Sahasranamam, whole','విష్ణు సహస్రనామం, మొత్తం','विष्णु सहस्रनाम, पूरा'),mm(35))+ST.map(function(q){return ln('c_'+q,W.x62.pic(q),W.x62.nm(q),mm(W.x62.mn(q)))}).join('')+ln('c',SY+'sha.webp',T('My stotras, one after another','నా స్తోత్రాలు, వరుసగా','मेरे स्तोत्र, एक के बाद एक'),W.x62.DQ().l.map(function(q){return W.x62.nm(q)}).join(', '))
   +'<h3>'+T('Practice','సాధన','साधना')+'</h3>'+I.filter(function(x){return /^[ljqs]$/.test(x.id)}).map(function(x){return ln(x.id,x.im,x.t.split(' · ')[0],mm(mins(x.id)))}).join('')
   +'<h3>'+T('Your own','మీ సొంతం','आपका अपना')+'</h3>'+I.filter(function(x){return x.own}).map(function(x){return ln(x.id,x.im,x.t,'')}).join('')+'<div class="ad"><input id="pn74i" maxlength="60" placeholder="'+T('Walk, sandhya, reading…','నడక, సంధ్య, పఠనం…','सैर, संध्या, पढ़ना…')+'" aria-label="'+T('Your own','మీ సొంతం','आपका अपना')+'"><button data-m74="po">'+T('Add','చేర్చు','जोड़ें')+'</button></div><button class="go66" data-m56="x">'+T('Done','సరే','हो गया')+'</button></div>');$('#sh56 .p').scrollTop=y}
 /* one line: its name and its times */
 function itS(id){var x=K9.items().filter(function(y){return y.id===id})[0];if(!x)return;var on=isOn(x),w=on?wS(wOf(x)):'';H.sheet('<div class="b is74"><h2>'+x.t.split(' · ')[0]+'</h2>'+(K9.two()?'<h3>'+T('When?','ఎప్పుడు?','कब?')+'</h3><div class="wn">'+W.sls74().map(function(k){return '<button data-m74="pt:'+id+':'+k+':2" aria-pressed="'+(w.indexOf(k)>=0)+'">'+(w.indexOf(k)>=0?'✓ ':'')+W.sln74(k)+'</button>'}).join('')+'</div><p class="nt67">'+T('Choose one or several.','ఒకటి లేదా ఎక్కువ ఎంచుకోండి.','एक या कई चुनें।')+(id==='s'&&w.length>1?' '+T('The minutes are shared between them.','నిమిషాలు వాటి మధ్య పంచబడతాయి.','मिनट उनमें बँट जाते हैं।'):'')+(id==='l'&&w.length>1?' '+T('The second time is a repeat of the same verses.','రెండోసారి అదే శ్లోకాల పునరావృతం.','दूसरी बार वही श्लोक दोहराना है।'):'')+'</p>':'')
   +'<h3>'+T('Name','పేరు','नाम')+'</h3><div class="ad"><input id="pi74i" maxlength="40" value="'+x.t.split(' · ')[0].replace(/"/g,'&quot;')+'" aria-label="'+T('Name','పేరు','नाम')+'"><button data-m74="pr:'+id+'">'+T('Save','సేవ్','सहेजें')+'</button></div>'+(id==='c'?'<button class="mr66" data-m54="s:dc" data-c67="1">'+T('Choose these stotras','ఈ స్తోత్రాలు ఎంచుకోండి','ये स्तोत्र चुनें')+' ›</button>':id==='l'?'<button class="mr66" data-m56="chg">'+T('Stotra, verses a day','స్తోత్రం, రోజుకు శ్లోకాలు','स्तोत्र, रोज़ के श्लोक')+' ›</button>':id==='j'?'<button class="mr66" data-m54="s:jp" data-c67="1">'+T('Name and malas','నామం, మాలలు','नाम और माला')+' ›</button>':'')+'<button class="mr66" data-m74="px:'+id+'">'+T('Take out of my plan','నా ప్రణాళిక నుండి తీసేయి','मेरी योजना से हटाएँ')+'</button><button class="go66" data-m56="x">'+T('Done','సరే','हो गया')+'</button></div>')}

 W.addEventListener('click',function(e){var x=e.target.closest&&e.target.closest('[data-m73="ed"]');if(!x||!st())return;e.preventDefault();e.stopImmediatePropagation();H.shut();H.sec('pl');scrollTo(0,0)},true);
 var ac=W.act74;W.act74=function(a,v,x,e){var b=sp(),i,A,w;
  switch(a[0]){
   case 'ps':b.two=v==='0'?0:1;b.af=v==='3'?1:0;if(!b.af)K9.items().forEach(function(z){var w=wOf(z);if(isOn(z)&&w.indexOf('a')>=0){w=wS(w).replace('a','');put(z.id,{on:1,w:norm(w||'e')})}});delete S.ca73;R();break;
   case 'pa':addS(v);break;case 'pi':itS(v);break;
   case 'pt':flip(a[1],a[2]);R();if(a[3]==='1')addS(a[2]);else if(a[3]==='2'){if(isOn(K9.items().filter(function(z){return z.id===a[1]})[0]||{id:a[1]}))itS(a[1]);else H.shut()}break;
   case 'px':put(v,{on:0,w:'m'});H.shut();R();break;
   case 'pu':A=ordr();i=A.indexOf(a[1]);for(w=i-1;w>=0;w--){var z=K9.items().filter(function(y){return y.id===A[w]})[0];if(!a[2]||W.hs74(wOf(z),a[2]))break}if(w>=0){A.splice(i,1);A.splice(w,0,a[1]);b.or=A}R();break;
   case 'pr':w=($('#pi74i').value||'').trim();A=b.own.filter(function(z){return z.id===v})[0];if(A){if(w)A.n=w}else{b.nm=b.nm||{};if(w)b.nm[v]=w;else delete b.nm[v]}R();itS(v);H.say(T('Saved','సేవ్ అయింది','सहेजा'));break;
   case 'po':w=($('#pn74i').value||'').trim();if(!w)break;b.own.push({id:'w'+Date.now().toString(36),n:w,w:AK||'m'});R();addS(AK);break;
   case 'ag':A=((S.dayv||{})[tdy()]||{});w=(A.r||[]).concat(A.l||[]).map(Number).filter(function(n,j,q){return q.indexOf(n)===j&&vIdx(n)>=0});if(!w.length){X.act('ht','prac');break}W.AG74=1;W.pg674(w);break;
   default:return ac?ac(a,v,x,e):false}return true};
 try{render(1)}catch(e){console.log('b674d',e)}
})();
