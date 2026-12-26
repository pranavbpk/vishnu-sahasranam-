/* ===== b659 ===== */
/* b659 (26 Dec 2026, late). Homes 9+, 23+, 26+: six light Vedic colours (haldi, chandan, kesari, padma, tulasi, neela; html[data-l59]) before the four deep ones;
   thin side tabs on the picture (sd59: Parayanam left, verses learned right; tap or swipe opens, drag up or down moves; S.ly55.home.yl / yr);
   memory help (page rm: the guru's way + a verse that hides its words step by step); reader pages fit the screen (fit59).
   Every style: Chant along always goes on to the next verse when it is opened. The old on/off button had stayed off for good (S.co32). */
(function(){
 var W=window,H=W.x56,Y=W.x51,Q=W.x54;if(!H||!Q)return;var T=t34,esc=Y.esc,on=H.on,li=H.li,X=Y.X,PG=Q.PG,K=H.K;
 var LT={haldi:1,chandan:1,kesari:1,padma:1,tulasi:1,neela:1};
 function hm(){var a=S.ly55||(S.ly55={});return a.home||(a.home={})}
 if(!S.c59){S.c59=1;delete hm().c8}
 function paint(){var d=document.documentElement,c=W.col58();if(on()&&LT[c])d.setAttribute('data-l59','');else d.removeAttribute('data-l59')}
 var af=W.af43;W.af43=function(){paint();var r=af.apply(this,arguments);paint();return r};

 /* ---- side tabs ---- */
 var OP='';
 function side(){var s=H.san(),k=fam34(),n=X.pg(k),c=H.o(k).c,d=H.dueN(k),pc=Math.round(n/c*100),pn=s?s.d.length+'/'+s.t:(S.parc||0),y=function(z,v){var q=hm()[z];return q===undefined?v:q},t=function(z,im,a,b,p,h){return '<div class="sd59 '+z+(OP===z?' o':'')+'" style="top:'+y('y'+z,z==='l'?41:41)+'%"><button class="t" data-s59="'+z+'" aria-expanded="'+(OP===z)+'"><img src="'+im+'" alt=""><b>'+a+'</b><small>'+b+'</small><s><q style="height:'+Math.max(4,Math.min(100,p))+'%"></q></s></button><div class="p">'+h+'</div></div>'};
  return '<div class="sw59">'+t('l','art/sty/shankha.webp',pn,T('Par.','పారా.','पारा.'),s?s.d.length/s.t*100:Math.min(100,(S.parc||0)/108*100),'<small>'+T('Parayanam','పారాయణం','पारायण')+'</small><b>'+(S.parc||0)+' '+T('offered','సమర్పించారు','अर्पित')+'</b><em>'+(s?H.nm(s.k)+' · '+s.d.length+' / '+s.t+' '+T('days','రోజులు','दिन'):T('Next goal: 108','తదుపరి లక్ష్యం: 108','अगला लक्ष्य: 108'))+'</em><button data-m54="s:pa">'+T('Begin','మొదలు','शुरू करें')+' ›</button>')
   +t('r','art/sty/chakra.webp',pc+'%',n+'/'+c,pc,'<small>'+T('Verses learned','నేర్చుకున్న శ్లోకాలు','सीखे श्लोक')+'</small><b>'+n+' / '+c+'</b><em>'+(d?d+' '+T('to revise today','ఈరోజు రివిజన్','आज दोहराने हैं'):H.nm(k))+'</em><button data-m54="s:jo">'+T('My journey','నా ప్రయాణం','मेरी यात्रा')+' ›</button>')+'</div>'}
 var tp=W.tp56;W.tp56=function(t){var h=tp(t);if((hm().r||'tabs')!=='tabs')return h;return h.replace(/<\/div>(<div class="ns54)/,side()+'</div>$1')};
 var DG=null,NOC=0;
 function setO(z){OP=z;[].forEach.call(document.querySelectorAll('.sd59'),function(e){var o=e.classList.contains(z||'-');e.classList.toggle('o',o);e.querySelector('.t').setAttribute('aria-expanded',o)})}
 document.addEventListener('pointerdown',function(e){var b=e.target.closest&&e.target.closest('.sd59 .t');NOC=0;if(!b){if(OP&&e.target.closest&&!e.target.closest('.sd59'))setO('');return}var p=b.parentNode;DG={e:p,x:e.clientX,y:e.clientY,t:p.offsetTop,z:b.getAttribute('data-s59'),m:''}});
 document.addEventListener('pointermove',function(e){if(!DG)return;var dx=e.clientX-DG.x,dy=e.clientY-DG.y;if(!DG.m)DG.m=Math.abs(dy)>9&&Math.abs(dy)>Math.abs(dx)?'y':Math.abs(dx)>14?'x':'';if(DG.m==='y'){var h=DG.e.parentNode.clientHeight,v=Math.max(34,Math.min(100-DG.e.offsetHeight/h*100,(DG.t+dy)/h*100));DG.e.style.top=v+'%';DG.v=v}});
 function up(e){if(!DG)return;var d=DG,dx=e.clientX-d.x;DG=null;if(d.m)NOC=1;if(d.m==='y'&&d.v!==undefined){hm()['y'+d.z]=Math.round(d.v*10)/10;sv()}else if(d.m==='x')setO((d.z==='l')===(dx>0)?d.z:'')}
 document.addEventListener('pointerup',up);document.addEventListener('pointercancel',up);

 /* ---- memory help ---- */
 var R={i:-1,l:0,p:{}};
 Q.IC.rm=K.mean;var sx=W.sx55;W.sx55=function(A){A=sx(A);if(on()&&Q.sec()==='rm')A.push({k:'rm',c:'#8a4a9e',d:'#643275',t:T('Remember it','గుర్తుంచుకోండి','याद रखें')});return A};
 function ak(w,en){if(en)return w.slice(0,2);var m=w.match(/^[\u0900-\u0D7F](?:[\u0901-\u0903\u093E-\u094C\u0C01-\u0C03\u0C3E-\u0C4C]|[\u094D\u0C4D][\u0900-\u0D7F])*/);return m?m[0]:w.slice(0,1)}
 function hide(l,j){var en=S.main==='en',pk=R.p[j],W1=l.replace(/[\s|।॥\d०-९౦-౯]+$/,'').split(/\s+/),v=R.l;if(!v||pk)return esc(W1.join(' '));var dt='<u>•••</u>';
  if(v===1){if(W1.length<2){var h=Math.ceil(W1[0].length/2);while(/[\u093C-\u094D\u0900-\u0903\u0C3E-\u0C4D\u0C00-\u0C03]/.test(W1[0].charAt(h)))h++;return esc(W1[0].slice(0,h))+dt}return W1.map(function(w,i){return i%2?dt:esc(w)}).join(' ')}
  if(v===2)return W1.map(function(w){return esc(ak(w,en))+'<u>••</u>'}).join(' ');return j?'<u>•••••••</u>':esc(ak(W1[0],en))+'<u>••••••</u>'}
 PG.rm=function(){var p=Y.pv();if(R.i<0||!V[R.i]){R.i=Math.max(0,vIdx(p.n[0]||p.r[0]||todayV()||V[0].n));R.l=0;R.p={}}var v=V[R.i],L=v[S.main]||v.sa,N=Y.vsn()?T('Verse ','శ్లోకం ','श्लोक ')+v.n:esc(st31Nm(v.n)),nx=V[R.i+1],lw=function(l){var a=l.replace(/[\s|।॥\d०-९౦-౯]+$/,'').trim().split(/\s+/);return a[a.length-1]},fw=function(l){return l.trim().split(/\s+/)[0]},
   LV=[T('Read it all','మొత్తం చదవండి','पूरा पढ़ें'),T('Some words hidden','కొన్ని పదాలు దాచినవి','कुछ शब्द छिपे'),T('Only first letters','మొదటి అక్షరాలు మాత్రమే','केवल पहले अक्षर'),T('From memory','జ్ఞాపకం నుండి','याद से')],
   ST=[[T('Hear it 3 times','మూడు సార్లు వినండి','तीन बार सुनें'),T('Only listen. Let the tune settle first; the words will sit on it.','వినండి చాలు. ముందు రాగం మనసులో నిలవాలి; పదాలు దానిపై కూర్చుంటాయి.','बस सुनें। पहले धुन मन में बैठे; शब्द उस पर टिक जाते हैं।')],
    [T('Guru once, you twice','గురువు ఒకసారి, మీరు రెండు సార్లు','गुरु एक बार, आप दो बार'),T('Take one small piece, not the whole verse. This is how it was always taught.','ఒక చిన్న భాగమే తీసుకోండి, మొత్తం శ్లోకం కాదు. ఎప్పటి నుంచో నేర్పే పద్ధతి ఇదే.','एक छोटा टुकड़ा लें, पूरा श्लोक नहीं। सदा ऐसे ही सिखाया गया है।')],
    [T('Join the pieces','భాగాలు కలపండి','टुकड़े जोड़ें'),T('Piece 1. Piece 2. Then 1 and 2 together. Then line 1 and line 2.','1వ భాగం. 2వ భాగం. తర్వాత రెండూ కలిపి. తర్వాత రెండు వరుసలు.','टुकड़ा 1। टुकड़ा 2। फिर दोनों साथ। फिर दोनों पंक्तियाँ।')],
    [T('Close your eyes and say it','కళ్ళు మూసుకుని చెప్పండి','आँखें बंद करके बोलें'),T('Trying to recall is what makes it stay. A mistake is fine: look, and try again.','గుర్తు చేసుకునే ప్రయత్నమే నిలబెడుతుంది. తప్పు పోయినా పర్వాలేదు: చూసి మళ్ళీ చెప్పండి.','याद करने की कोशिश से ही टिकता है। भूल हो तो ठीक: देखें, फिर बोलें।')],
    [T('Tie it to the next verse','తర్వాతి శ్లోకంతో ముడి వేయండి','अगले श्लोक से बाँधें'),T('Say the last word, then the first word of the next verse. This stops you getting stuck.','చివరి పదం, వెంటనే తర్వాతి శ్లోకం మొదటి పదం చెప్పండి. మధ్యలో ఆగిపోరు.','अंतिम शब्द, फिर अगले श्लोक का पहला शब्द बोलें। बीच में अटकेंगे नहीं।')],
    [T('Before sleep, and on waking','నిద్రకు ముందు, లేవగానే','सोने से पहले, जागने पर'),T('Say today’s verse once each time. Then after 1, 3 and 7 days: the app reminds you.','నేటి శ్లోకం ఒక్కోసారి చెప్పండి. తర్వాత 1, 3, 7 రోజులకు: యాప్ గుర్తు చేస్తుంది.','आज का श्लोक एक-एक बार बोलें। फिर 1, 3 और 7 दिन बाद: ऐप याद दिलाता है।')],
    [T('Chant it with someone','ఇంకొకరితో పఠించండి','किसी के साथ बोलें'),T('Teach a child or chant in a group. What we give to others stays with us.','ఒక పిల్లవాడికి నేర్పండి, లేదా అందరితో పఠించండి. ఇతరులకు ఇచ్చింది మనతో ఉంటుంది.','किसी बच्चे को सिखाएँ या समूह में बोलें। जो दूसरों को देते हैं, वह हमारे साथ रहता है।')]];
  return {nt:1,L:[],h:H.hp(T('One verse, four steps. Each step hides a little more. Tap a line to peek.','ఒక శ్లోకం, నాలుగు మెట్లు. ప్రతి మెట్టులో కొంచెం ఎక్కువ దాగుతుంది. చూడాలంటే వరుస నొక్కండి.','एक श्लोक, चार कदम। हर कदम पर थोड़ा और छिपता है। देखने के लिए पंक्ति दबाएँ।'))
   +'<div class="rm59"><div class="h"><button data-m59="rv:-1"'+(R.i?'':' disabled')+' aria-label="'+T('Verse before','ముందు శ్లోకం','पिछला श्लोक')+'">‹</button><b>'+N+'<small>'+(R.l+1)+' / 4 · '+LV[R.l]+'</small></b><button data-m59="rv:1"'+(nx?'':' disabled')+' aria-label="'+T('Next verse','తర్వాతి శ్లోకం','अगला श्लोक')+'">›</button></div><div class="v" lang="'+(S.main==='te'?'te':S.main==='en'?'en':'sa')+'">'+L.map(function(l,j){return '<button data-m59="pk:'+j+'">'+hide(l,j)+'</button>'}).join('')+'</div><div class="d">'+[0,1,2,3].map(function(i){return '<i class="'+(i<=R.l?'f':'')+'"></i>'}).join('')+'</div><div class="g">'+(R.l?'<button data-m59="rl:-1">‹ '+T('Easier','సులభం','आसान')+'</button>':'')+'<button class="B43" data-m59="'+(R.l<3?'rl:1':'rv:1')+'">'+(R.l<3?T('I said it. Hide more','చెప్పాను. ఇంకా దాచు','बोल लिया। और छिपाएँ'):T('By heart! Next verse','కంఠస్థం! తర్వాతి శ్లోకం','कंठस्थ! अगला श्लोक'))+' ›</button></div>'
   +(nx?'<p>🔗 '+T('Tie them: ','ముడి: ','जोड़: ')+'<b>'+esc(lw(L[L.length-1]))+'</b> → <b>'+esc(fw((nx[S.main]||nx.sa)[0]))+'</b></p>':'')+'</div>'
   +H.h3(T('The guru’s way to remember','గుర్తుంచుకునే గురువు పద్ధతి','याद रखने की गुरु-रीति'))+'<ol class="ol57 o59">'+ST.map(function(x){return '<li><b>'+x[0]+'</b><span>'+x[1]+'</span></li>'}).join('')+'</ol>'
   +H.h3(T('Small tricks','చిన్న చిట్కాలు','छोटे उपाय'))+'<div class="tr59">'+[['👏',T('Tap 8 beats for each quarter. Most of our verses have 8 syllables in it.','ప్రతి పాదానికి 8 తాళాలు వేయండి. ఎక్కువ శ్లోకాలలో పాదానికి 8 అక్షరాలు.','हर पाद पर 8 ताल दें। अधिकतर श्लोकों में पाद के 8 अक्षर होते हैं।')],['🖼',T('See one picture for one name.','ఒక నామానికి ఒక చిత్రం ఊహించండి.','एक नाम के लिए एक चित्र सोचें।')],['✍️',T('Write it once by hand.','ఒకసారి చేతితో రాయండి.','एक बार हाथ से लिखें।')],['🕰',T('Same place, same time, same tune.','అదే చోటు, అదే సమయం, అదే రాగం.','वही जगह, वही समय, वही धुन।')]].filter(function(x,i){return i||Y.vsn()||fam34()==='lk'}).map(function(x){return '<div><i>'+x[0]+'</i><span>'+x[1]+'</span></div>'}).join('')+'</div>'}};
 var link=function(){return H.row('data-m54="s:rm"',K.mean,T('Remember it easily','సులభంగా గుర్తుంచుకోండి','आसानी से याद रखें'),T('Hide the words little by little, the guru’s way.','గురు పద్ధతిలో పదాలు కొద్దికొద్దిగా దాచండి.','गुरु-रीति से शब्द धीरे-धीरे छिपाएँ।'),'','a')};
 var pm=PG.pm;PG.pm=function(){var g=pm(),h=H.h3(T('Practise more','ఇంకా సాధన','और अभ्यास'));g.h=g.h.replace(h,h+link());return g};
 var sk=PG.sk;PG.sk=function(){var g=sk();if(H.sk()===fam34())g.h+=link();return g};

 /* ---- reader: picture, one line and verse on one screen ---- */
 function f59(O){var v=O.querySelector('.ly31 .t20-v,.k33'),b=O.querySelector('.t20-b'),p=O.querySelector('.f35');if(!v||!b)return;O.classList.add('f59');var g=O.querySelector('.g26'),y=O.scrollTop,a=W.b20At(),P=p&&p.querySelector('.f35-b');
  if(!P)return;v.classList.remove('gp59');var lat=O.classList.contains('lat'),f=parseFloat(v.style.getPropertyValue('--f38'))||16,lo=lat?14.5:15.5,k=+S.rdfs||0,set=function(z,lh){v.style.setProperty('--f38',z+'px');v.style.setProperty('--l38',Math.round(z*lh)+'px')},Z=O.getBoundingClientRect().bottom-b.offsetHeight-9,left=function(){return Z-(v.getBoundingClientRect().bottom+y)+P.getBoundingClientRect().height};
  p.style.setProperty('--ph','100px');var r=parseFloat(p.style.getPropertyValue('--r'))||1.4,fr=parseFloat(p.style.getPropertyValue('--fr'))||r,w=p.parentNode.clientWidth-8,full=p.classList.contains('ws52')?P.getBoundingClientRect().height:w/(p.classList.contains('fl41')?fr:r),want=Math.min(full,r>=2?96:150),L=left();
  if(L<want){v.classList.add('gp59');L=left()}
  if(k<=0)for(;L<want&&f>lo;){f=Math.max(lo,f-.5);set(f,lat?1.32:1.44);L=left()}
  var ph=Math.min(full,Math.max(L,r>=2?74:104),innerHeight*.5);if(a&&a.c==='tp'&&!a.n)ph=Math.min(full,Math.max(110,innerHeight*.2));
  if(!p.classList.contains('ws52'))p.style.setProperty('--ph',Math.floor(ph)+'px');p.classList.toggle('sm38',ph<205);p.classList.toggle('xs38',ph<185);p.classList.toggle('nl59',ph<230);if(L>=ph-2)O.scrollTop=0}
 var fit=W.fit38;W.fit38=function(O,k){fit(O,k);if(on())f59(O);else O.classList.remove('f59')};
 W.addEventListener('click',function(e){var c=e.target.closest;if(!c)return;var g=on()&&e.target.closest('#b20tp.f59 .g26'),d=g&&document.querySelector('#b20tp details.m35');if(d){e.stopPropagation();e.preventDefault();d.open=true;var pb=document.querySelector('#b20tp [data-t20=play]');if(W.b20At().v==='chant'&&pb&&/❚/.test(pb.textContent))pb.click();d=document.querySelector('#b20tp details.m35');d.open=true;d.scrollIntoView({behavior:'smooth',block:'center'});return}
  var s=on()&&e.target.closest('.sd59 .t');if(s){e.preventDefault();e.stopPropagation();if(NOC){NOC=0;return}var z=s.getAttribute('data-s59');setO(OP===z?'':z);return}
  if(e.target.closest('[data-m54^="s:"]')){OP='';if(!e.target.closest('[data-m59]')){R.i=-1}}
  var b=on()&&e.target.closest('[data-m59]');if(!b)return;e.preventDefault();e.stopPropagation();var a=b.getAttribute('data-m59').split(':');
  if(a[0]==='rl'){R.l=Math.max(0,Math.min(3,R.l+ +a[1]));R.p={}}else if(a[0]==='rv'){if(V[R.i+ +a[1]]){R.i+= +a[1];R.l=0;R.p={}}}else if(a[0]==='pk')R.p[a[1]]=R.p[a[1]]?0:1;H.re()},true);
 var c=document.createElement('style');c.id='b659css';c.textContent=__CSS__;document.head.appendChild(c);
 if(on())try{render(1)}catch(e){}
})();
