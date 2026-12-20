
/* ===== b626 ===== */
/* b626 (20 Dec 2026). Owner's list:
   1 Special days: one strip, one sheet with at most three short cards (festival, then Ekādaśī, then the month); message on opening; phone reminder.
   2 Group chanting on your turn: words light up; the second time can no longer be lost (clsPlay).
   3 Parayanam › Book / All verses: the whole verse is always on screen; repeated verses show "🔁 3 times · now 1".
   4 Stotra readers: "Before you begin" card, full screen, one line of meaning first, half-lines, speaker ribbons, Hindi, Hanuman Chalisa (b620 + here).
   5 A refresh keeps you on the page you were on. Home designs unchanged. */
(function(){
var W=window;
function T(e,t,h){return S.lang==='te'&&t?t:S.lang==='hi'&&h?h:e}
function pad(d){var m=/^(\d+)-(\d+)-(\d+)$/.exec(d||'');return m?m[1]+'-'+('0'+m[2]).slice(-2)+'-'+('0'+m[3]).slice(-2):''}
function css(id,t){var c=document.createElement('style');c.id=id;c.textContent=t;document.head.appendChild(c)}

/* ---------- 1 special days ---------- */
/* rank: festival 1, Ekādaśī 2, star 3, month 4, Dvādaśī 5. Texts are drafts for Swamy. go: c = chant, g = one Gītā śloka, p = today's pāśuram */
var D26={
 vek:{r:1,n:['Vaikuṇṭha Ekādaśī','వైకుంఠ ఏకాదశి','वैकुण्ठ एकादशी'],s:['Viṣṇu temples open the north gate, Vaikuṇṭha Dvāram. People fast or eat lightly, go to the temple before dawn and chant His names.','విష్ణు ఆలయాల్లో ఉత్తర ద్వారం (వైకుంఠ ద్వారం) తెరుస్తారు. ఉపవాసం ఉండి, తెల్లవారకముందే గుడికి వెళ్లి, ఆయన నామాలు పఠిస్తారు.','विष्णु मंदिरों में उत्तर द्वार (वैकुण्ठ द्वार) खुलता है। लोग व्रत रखते हैं, भोर से पहले मंदिर जाते हैं और उनके नाम जपते हैं।'],go:'c'},
 git:{r:1.5,n:['Gītā Jayantī','గీతా జయంతి','गीता जयंती'],s:['The day Śrī Kṛṣṇa gave the Bhagavad Gītā to Arjuna. People read the Gītā today, even one śloka.','శ్రీకృష్ణుడు అర్జునునికి భగవద్గీత చెప్పిన రోజు. ఈరోజు గీత చదువుతారు, ఒక్క శ్లోకమైనా సరే.','इस दिन श्रीकृष्ण ने अर्जुन को भगवद्गीता सुनाई। आज लोग गीता पढ़ते हैं, एक श्लोक ही सही।'],go:'g'},
 bhg:{r:1,n:['Bhogi · Godā kalyāṇam','భోగి · గోదా కల్యాణం','भोगी · गोदा कल्याणम्'],s:['The last day of Mārgaḻi. Temples celebrate Āṇḍāḷ’s wedding to Śrī Raṅganātha.','ధనుర్మాసం చివరి రోజు. ఆలయాల్లో శ్రీ రంగనాథునితో ఆండాళ్ కల్యాణం జరుపుతారు.','धनुर्मास का अंतिम दिन। मंदिरों में श्री रंगनाथ से आण्डाळ् का विवाह मनाते हैं।'],go:'p'},
 ram:{r:1,n:['Śrī Rāma Navamī','శ్రీరామ నవమి','श्री राम नवमी'],s:['Śrī Rāma’s birthday. People chant Rāma’s name and offer pānakam.','శ్రీరాముని పుట్టినరోజు. రామనామం జపించి, పానకం నైవేద్యం పెడతారు.','श्रीराम का जन्मदिन। लोग राम-नाम जपते हैं और पानकम चढ़ाते हैं।'],go:'c'},
 jan:{r:1,n:['Śrī Kṛṣṇa Jayantī','శ్రీకృష్ణ జయంతి','श्री कृष्ण जयंती'],s:['Śrī Kṛṣṇa’s birthday. People fast, sing and offer butter and sweets.','శ్రీకృష్ణుని పుట్టినరోజు. ఉపవాసం, భజన, వెన్న నైవేద్యం.','श्रीकृष्ण का जन्मदिन। लोग व्रत रखते हैं, गाते हैं और माखन चढ़ाते हैं।'],go:'c'},
 nar:{r:1,n:['Nṛsiṁha Jayantī','నృసింహ జయంతి','नृसिंह जयंती'],s:['The evening Lord Nṛsiṁha came to protect Prahlāda. People pray at dusk.','ప్రహ్లాదుని కాపాడడానికి నృసింహస్వామి అవతరించిన సాయంత్రం. సంధ్యవేళ ప్రార్థిస్తారు.','प्रह्लाद की रक्षा के लिए नृसिंह भगवान इसी संध्या प्रकट हुए। लोग शाम को प्रार्थना करते हैं।'],go:'c'},
 eka:{r:2,n:['Ekādaśī','ఏకాదశి','एकादशी'],s:['The 11th lunar day, dear to Lord Viṣṇu. Many fast or eat lightly and chant His names.','విష్ణువుకు ప్రియమైన 11వ తిథి. చాలామంది ఉపవాసం ఉండి ఆయన నామాలు పఠిస్తారు.','ग्यारहवीं तिथि, भगवान विष्णु को प्रिय। कई लोग व्रत रखते हैं और उनके नाम जपते हैं।'],go:'c'},
 shr:{r:3,n:['Śravaṇam','శ్రవణం','श्रवण'],s:['Lord Viṣṇu’s star. A good day to chant the Sahasranāmam.','విష్ణువు నక్షత్రం. సహస్రనామం పఠించడానికి మంచి రోజు.','भगवान विष्णु का नक्षत्र। सहस्रनाम पढ़ने का अच्छा दिन।'],go:'c'},
 dhm:{r:4,n:['Tiruppāvai','తిరుప్పావై','तिरुप्पावै'],s:['Āṇḍāḷ’s month, Mārgaḻi (Dhanurmāsam). One pāśuram is sung each morning.','ఆండాళ్ మాసం, ధనుర్మాసం. ప్రతి ఉదయం ఒక పాశురం పాడతారు.','आण्डाळ् का मास, धनुर्मास। हर सुबह एक पाशुरम गाया जाता है।'],go:'p'},
 dva:{r:5,n:['Dvādaśī','ద్వాదశి','द्वादशी'],s:['The day after Ekādaśī. Those who fasted eat in the morning, after prayer.','ఏకాదశి మరుసటి రోజు. ఉపవాసం ఉన్నవారు ఉదయం పూజ తర్వాత భోజనం చేస్తారు.','एकादशी के अगले दिन। व्रत रखने वाले सुबह पूजा के बाद भोजन करते हैं।'],go:'c'}};
var GIT=['अनन्याश्चिन्तयन्तो मां ये जनाः पर्युपासते ।','तेषां नित्याभियुक्तानां योगक्षेमं वहाम्यहम् ॥'];
B91CAL.push(['2026-12-20','2026-12-20','git']);
B83SK.git={t:'Gītā Jayantī',l:'Today is Gītā Jayantī',s:'Read one śloka of the Bhagavad Gītā.'};
var _f=b91Fill;b91Fill=function(){_f();/* most important last: the old card and strip take the last one */B83SP.sort(function(a,b){return (D26[b.k]||{r:9}).r-(D26[a.k]||{r:9}).r})};b91Fill();
/* tdy() has no leading zeros (2027-1-3), the calendar has (2027-01-03): from 1 to 9 January no special day was found */
var _t=b83Today;b83Today=function(){var r=_t.apply(this,arguments);if(r&&!B83PV){var L=days(0);r.sp=L[0]||null;B91K=r.sp;if(r.sp&&r.sp.k==='dhm'){var n=r.sp.n;B83SK.dhm.t='Mārgaḻi · day '+n;B83SK.dhm.l='Mārgaḻi · day '+n+' of 30'}}return r};
function days(off){if(!off&&B83PV)return [{k:B83PV}];var d=new Date();d.setDate(d.getDate()+(off||0));var t=pad(dstr(d));return B83SP.filter(function(x){return x.d===t&&D26[x.k]}).sort(function(a,b){return D26[a.k].r-D26[b.k].r})}
W.b26Days=days;W.b26Mg=function(){var x=days(0).filter(function(q){return q.k==='dhm'})[0];return x?x.n:0};
function li(){var l=S.mgl||S.lang;return l==='te'?1:l==='hi'?2:0}
function nm(x,i){if(i==null)i=li();return D26[x.k].n[i]+(x.k==='dhm'?' '+x.n:'')}
/* strip on Today: the main day as the title, the others in the small line; the day before a festival it says so */
var _i=b89Info;b89Info=function(){var x=_i.apply(this,arguments),d=document.getElementById('b83day');if(!x||!d||!d.classList.contains('sp'))return x;var L=days(0);if(!L.length)return x;var i=li(),o=L.slice(1).filter(function(q){return q.k!=='dva'}),tm=days(1).filter(function(q){return D26[q.k].r<=2})[0];
 if(L[0].k!=='dhm')x.lab='🪔 '+nm(L[0],i);
 if(o.length)x.sub=['Also ','ఇంకా ','साथ में '][i]+o.map(function(q){return nm(q,i)}).join(' · ');
 else if(tm)x.sub=(L[0].k==='dhm'?['Pāśuram ','పాశురం ','पाशुरम '][i]+L[0].n+' · ':'')+['Tomorrow: ','రేపు: ','कल: '][i]+nm(tm,i);
 return x};
/* the sheet: at most 3 short cards, each with one thing to do */
function card(x){var d=D26[x.k],i=li(),b='';
 if(d.go==='c')b='<button class="s26-b" data-b85="chant">📿 '+['Chant the Sahasranāmam','సహస్రనామం పఠించండి','सहस्रनाम पढ़ें'][i]+'</button>';
 else if(d.go==='p'){var n=x.k==='bhg'?30:x.n;b='<button class="s26-b" data-b26="ps" data-v="'+n+'">📖 '+['Read pāśuram ','పాశురం చదవండి · ','पाशुरम पढ़ें · '][i]+n+'</button>'}
 else if(d.go==='g')b='<details class="s26-g"><summary class="s26-b">📖 '+['Read one Gītā śloka','ఒక గీతా శ్లోకం చదవండి','गीता का एक श्लोक पढ़ें'][i]+'</summary><p class="s26-v">'+GIT.map(function(l){return i===1?l.replace(/[\u0900-\u0963]/g,function(c){return String.fromCharCode(c.charCodeAt(0)+0x300)}):l}).join('<br>')+'</p>'+(i?'':'<p class="s26-r">Ananyāś cintayanto māṁ ye janāḥ paryupāsate<br>teṣāṁ nityābhiyuktānāṁ yoga-kṣemaṁ vahāmy aham</p>')+'<p>'+['“Those who think of Me and no one else, always with Me: I Myself look after what they need.” (9.22)','“నన్నే తలుస్తూ, ఎప్పుడూ నాతోనే ఉండేవారి యోగక్షేమాలను నేనే చూసుకుంటాను.” (9.22)','“जो अनन्य भाव से मेरा चिंतन करते हुए सदा मुझमें लगे रहते हैं, उनका योगक्षेम मैं स्वयं सँभालता हूँ।” (9.22)'][i]+'</p></details>';
 return '<div class="s26-c"><b>'+nm(x,i)+'</b><p>'+d.s[i]+'</p>'+b+'</div>'}
var _ds=b85DaySheet;b85DaySheet=function(){var L=days(0);if(!L.length)return _ds.apply(this,arguments);var i=li(),m=L.slice(0,3),tm=days(1).filter(function(q){return D26[q.k].r<=2})[0];
 return '<div class="s26 notr"><small class="b85k">🪔 '+['Today','ఈరోజు','आज'][i]+' · '+new Date().toLocaleDateString(['en-GB','te-IN','hi-IN'][i],{weekday:'long',day:'numeric',month:'long'})+'</small>'+m.map(card).join('')
 +(tm?'<p class="s26-t">'+['Tomorrow: ','రేపు: ','कल: '][i]+'<b>'+nm(tm,i)+'</b></p>':'')+'<em class="b85dr">'+['Dates and texts: draft, for Swamy','తేదీలు, వివరాలు: స్వామి పరిశీలన కోసం','तिथियाँ और विवरण: स्वामी की समीक्षा हेतु'][i]+'</em></div>'};
/* one fading message when the app opens, once on that day; only on festival days and Ekādaśī */
function big(off){return days(off).filter(function(q){return D26[q.k].r<=2})}
var _tp=tmPick;tmPick=function(){var L=big(0);if(L.length&&!tmSeen('d26'))return {k:'d26',t:'🪔 '+['Today is ','ఈరోజు ','आज '][li()]+L.map(function(q){return nm(q)}).join(' · ')+(li()===2?' है':''),go:1,f:function(){b85Open(b85DaySheet(),'Today')}};return _tp.apply(this,arguments)};
/* phone reminder (morning), for the next 7 days, sent with the rest */
var _ps=pshState;pshState=function(){var st=_ps.apply(this,arguments),o=[];for(var k=0;k<7;k++){var L=big(k);if(L.length){var d=new Date();d.setDate(d.getDate()+k);var i=li(),g=days(k).filter(function(q){return q.k==='dhm'})[0];
 o.push({d:pad(dstr(d)),t:'🪔 '+L.map(function(q){return nm(q,i)}).join(' · '),b:['Good today: ','ఈరోజు మంచిది: ','आज करें: '][i]+[L[0].k==='git'?'':['chant the Sahasranāmam','సహస్రనామ పారాయణం','सहस्रनाम पाठ'][i],L.some(function(q){return q.k==='git'})?['read one Gītā śloka','ఒక గీతా శ్లోకం','गीता का एक श्लोक'][i]:'',g?['Tiruppāvai pāśuram ','తిరుప్పావై పాశురం ','तिरुप्पावै पाशुरम '][i]+g.n:''].filter(Boolean).join(' · ')})}}st.fes=o;return st};
var _pc=pshCard;pshCard=function(){var h=_pc.apply(this,arguments),p=pshP();if(!(p.on&&PSH.sub))return h;return h.replace('<div class="psh-b">',pshTgl('fes',T('Special days','ప్రత్యేక దినాలు','विशेष दिन'),T('Morning of Ekādaśī and festivals: what the day is and what to chant','ఏకాదశి, పండుగ రోజు ఉదయం: ఈరోజు ఏమిటి, ఏమి పఠించాలి','एकादशी और त्योहार की सुबह: आज क्या है, क्या पढ़ें'))+'<div class="psh-b">')};

/* ---------- 2 words light up while the class chants on your turn ---------- */
W.b26Cls=function(t){var R=RP;if(!R||!R.on||R.phase!=='turn'||!R.cact||!isFinite(rpA.duration)||(LST[vi]&&hideNow(LST[vi])))return;
 if(!R.TC||R.TCr!==R.round){var o=R.T,p=R.pcf;R.pcf=false;try{hlBuild(rpA.duration-.5);R.TC=R.T;R.TCr=R.round}catch(e){R.TC=[]}R.T=o;R.pcf=p}
 t-=.12;var cur=-1,lh=-1;R.TC.forEach(function(x){var e=document.querySelector('.rpsheet .wd[data-l="'+x.l+'"][data-w="'+x.j+'"]'),c=t>=x.b?'heard':t>=x.a?'now':'';if(c==='now')cur=x.l;if(t>=x.a)lh=x.l;if(!e)return;var nc='wd'+(e.classList.contains('pf')?' pf':'')+(c?' '+c:'');if(e.className!==nc)e.className=nc});if(cur<0)cur=lh;
 document.querySelectorAll('.rpsheet .rpverse .ln').forEach(function(e){var on=cur>=0&&e.classList.contains('l'+(cur+1));if(e.classList.contains('lcur')!==on)e.classList.toggle('lcur',on)})};

/* ---------- 3 Parayanam: the whole verse stays on screen in Book and All verses ---------- */
var _fit=fcFitCur;fcFitCur=function(){_fit();var sc=document.querySelector('.fnd-bk.fco,.fnd-ls.fco'),it=sc&&(sc.querySelector('.fnd-li.cur')||sc.querySelector('.fnd-bv.cur'));if(!it)return;try{b90Book()}catch(e){}
 var z=parseFloat(it.style.getPropertyValue('--fzc'))||1,av=sc.clientHeight-(it.getBoundingClientRect().top-sc.getBoundingClientRect().top+sc.scrollTop)-6;
 while(it.offsetHeight>av&&z>.4){z-=.03;it.style.setProperty('--fzc',z.toFixed(2))}if(it.offsetHeight<=av)sc.scrollTop=0};
/* verses chanted 2 or 3 times: one gold line under the verse name, with a dot for each time */
W.b26Rp=function(k){var n=(typeof FCRPT!=='undefined'&&FCRPT[k])||1;if(n<2||S.fcrpt==='0')return '';var on=FCA.one&&FCA.k===k&&!FCA.pz,c=on?Math.min(n,(FCA.rp||0)+1):0,d='';for(var i=1;i<=n;i++)d+='<i class="'+(c&&i<=c?'d':'')+'"></i>';
 return '<div class="rp26 notr"><span>🔁 '+T('Chant '+n+' times',n+' సార్లు పఠించండి',n+' बार पढ़ें')+d+(c?'<b>'+c+'/'+n+'</b>':'')+'</span></div>'};

/* ---------- 4 "Before you begin" card for every stotra ---------- */
var IN=null,AB=null;
function inLoad(cb){if(IN)return cb();fetch('content/stotras/intro.json').then(function(r){return r.json()}).then(function(j){IN=j;cb()}).catch(function(){})}
var NM={tp:['Tiruppāvai','తిరుప్పావై','तिरुप्पावै','img/ico/andal.webp'],nk:['Nārāyaṇa Kavacham','నారాయణ కవచం','नारायण कवचम्','img/ico/narayana.webp'],lk:['Śrī Lakṣmī Aṣṭottaram','శ్రీ లక్ష్మీ అష్టోత్తరం','श्री लक्ष्मी अष्टोत्तरम्','img/ico/lakshmi.webp'],hc:['Hanumān Cālīsā','హనుమాన్ చాలీసా','हनुमान चालीसा','img/deity/hanuman.jpg']};
function abDraw(){var l=S.mn20||S.lang,i=l==='te'?1:l==='hi'?2:0,n=NM[AB.id];
 AB.o.innerHTML='<div class="a26"><div class="a26-h"><img src="'+n[3]+'" alt=""><div><small>'+['Before you begin','చదవడానికి ముందు','शुरू करने से पहले'][i]+'</small><b>'+n[i]+'</b></div><span class="a26-l">'+[['en','EN'],['te','తె'],['hi','हि']].map(function(x,j){return '<button data-b26="al" data-v="'+x[0]+'" aria-pressed="'+(i===j)+'">'+x[1]+'</button>'}).join('')+'</span></div>'
 +IN[AB.id].map(function(r){return '<div class="a26-r"><i>'+r[0]+'</i><p><b>'+IN.lb[r[1]][i]+'</b>'+r[2+i]+'</p></div>'}).join('')
 +'<button class="a26-go" data-b26="ax">'+['Start reading','చదవడం మొదలుపెట్టండి','पढ़ना शुरू करें'][i]+' ›</button><small class="a26-f">'+['Draft for guru review. Open it again any time with ⓘ.','గురువు పరిశీలన కోసం ముసాయిదా. ⓘ నొక్కితే మళ్లీ చూడవచ్చు.','गुरु की समीक्षा के लिए प्रारूप। ⓘ से फिर खोलें।'][i]+'</small></div>'}
W.b26About=function(id,first){if(!NM[id]||(first&&(S.ab26||{})[id]))return;inLoad(function(){if(AB)AB.o.remove();var o=document.createElement('div');o.id='b26ab';o.className='notr';document.body.appendChild(o);AB={o:o,id:id};abDraw()})};
function abClose(){if(!AB)return;S.ab26=S.ab26||{};S.ab26[AB.id]=1;sv();AB.o.remove();AB=null}
/* full screen (the readers): hides the bars; Android and computer also hide the browser */
W.b26Full=function(on){document.documentElement.toggleAttribute('data-f26',!!on);var b=document.getElementById('b26x');if(on&&!b){b=document.createElement('button');b.id='b26x';b.setAttribute('data-b26','full');b.setAttribute('aria-label',T('Leave full screen','పూర్తి స్క్రీన్ నుండి బయటకు','पूर्ण स्क्रीन से बाहर'));b.textContent='⤡';document.body.appendChild(b)}if(!on&&b)b.remove();
 try{var d=document.documentElement;if(on&&d.requestFullscreen&&!document.fullscreenElement){var p=d.requestFullscreen();if(p&&p.catch)p.catch(function(){})}else if(!on&&document.fullscreenElement&&W._f26)document.exitFullscreen();W._f26=on}catch(e){}};
var fsWas=false;document.addEventListener('fullscreenchange',function(){if(document.fullscreenElement)fsWas=true;else if(fsWas){fsWas=false;if(W._f26)b26Full(0)}});
/* leaving a reader also leaves full screen */
setInterval(function(){if(document.documentElement.hasAttribute('data-f26')&&!document.getElementById('b20tp')&&!document.getElementById('b10rd'))b26Full(0)},400);
W.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-b26]');if(!b)return;var a=b.getAttribute('data-b26'),v=b.getAttribute('data-v');e.preventDefault();e.stopPropagation();
 if(a==='full')b26Full(!document.documentElement.hasAttribute('data-f26'));else if(a==='ax')abClose();else if(a==='al'){S.mn20=v;sv();abDraw();if(W.b20Re)b20Re()}else if(a==='ab')b26About(v);
 else if(a==='ps'){try{b85Close()}catch(x){}b20Go('tp','read',+v)}},true);
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&AB){e.stopImmediatePropagation();abClose()}},true);
/* old one-page reader: Hindi titles */
W.b26Ti=function(d){return S.lang==='te'?d.te:S.lang==='hi'?(NM[d.id]?NM[d.id][2]:b10Sc.d(d.te)):d.name};
W.b26Lb=function(p){return S.lang==='te'?p.te:S.lang==='hi'?b10Sc.d(p.te):p.lb};
/* Learn: Hanuman Chalisa with the other stotras */
var _r=render;render=function(){var r=_r.apply(this,arguments);try{var q=document.querySelector('#app .b10-lr [data-b10="rdo"][data-v="lk"]');if(q&&!document.querySelector('#app .b10-lr [data-v="hc"]')){var c=q.cloneNode(true);c.setAttribute('data-v','hc');c.querySelector('img').src='img/deity/hanuman.jpg';c.querySelector('b').textContent=T(NM.hc[0],NM.hc[1],NM.hc[2]);c.querySelector('small').textContent=T('Tulasīdās · 40 verses and 3 dohās','తులసీదాసు · 40 చౌపాయీలు, 3 దోహాలు','तुलसीदास · 40 चौपाइयाँ, 3 दोहे');q.insertAdjacentElement('afterend',c)}}catch(e){}save();return r};

/* ---------- 5 a refresh keeps you where you were (this tab / this opening of the app only) ---------- */
var K='sg_at',GV={HT:1,LP:1,LPBACK:1,HMS:1,panel:1,SETSUB:1,SETB:1,MV:1,STV:1,STB:1,NBK:1,MEFROM:1,FCFROM:1,FCRD:1,FCSEC:1,FCPDF:1,SSEG:1,FT:1,OWNP:1},ready=false,tm=0;
function gv(k,v){try{switch(k){
 case 'HT':if(v!==undefined)HT=v;return HT;case 'LP':if(v!==undefined)LP=v;return LP;case 'LPBACK':if(v!==undefined)LPBACK=v;return LPBACK;case 'HMS':if(v!==undefined)HMS=v;return HMS;case 'panel':if(v!==undefined)panel=v;return panel;
 case 'SETSUB':if(v!==undefined)SETSUB=v;return SETSUB;case 'SETB':if(v!==undefined)SETB=v;return SETB;case 'MV':if(v!==undefined)MV=v;return MV;case 'STV':if(v!==undefined)STV=v;return STV;case 'STB':if(v!==undefined)STB=v;return STB;
 case 'NBK':if(v!==undefined)NBK=v;return NBK;case 'MEFROM':if(v!==undefined)MEFROM=v;return MEFROM;case 'FCFROM':if(v!==undefined)FCFROM=v;return FCFROM;case 'FCRD':if(v!==undefined)FCRD=v;return FCRD;case 'FCSEC':if(v!==undefined)FCSEC=v;return FCSEC;
 case 'FCPDF':if(v!==undefined)FCPDF=v;return FCPDF;case 'SSEG':if(v!==undefined)SSEG=v;return SSEG;case 'FT':if(v!==undefined)FT=v;return FT;case 'OWNP':if(v!==undefined)OWNP=v;return OWNP}}catch(e){}}
function snap(){var o={t:Date.now(),y:Math.round(scrollY),g:{}};for(var k in GV)o.g[k]=gv(k);if(o.g.OWNP&&!/^(sw|my|plan)$/.test(o.g.OWNP))o.g.OWNP=null;
 if(view==='verse'){o.v=LST.length&&!LST.single&&!(LST[0]&&LST[0].rt)?'s':'r';/* GS.on is already off here: hiding the page pauses the practice */if(o.v==='r')o.g.HT='prac'}
 if(LP==='fc'&&FCA.one&&FCA.k&&FCA.whole)o.p={k:FCA.k,t:fcEl?fcEl.currentTime:0,dv:S.fcdv,c0:!!FCA.c0&&!FCA.wasP};
 if(W.b20At)o.b=b20At();var rd=document.getElementById('b10rd');if(rd&&W.b10At){o.r=b10At();o.ry=rd.scrollTop}if(document.getElementById('b14pd')&&W._pd26)o.d=W._pd26;return o}
function save(){if(!ready)return;clearTimeout(tm);tm=setTimeout(put,200)}
function put(){if(!ready)return;try{sessionStorage.setItem(K,JSON.stringify(snap()))}catch(e){}}
W.addEventListener('pagehide',put);document.addEventListener('visibilitychange',function(){if(document.hidden)put()});W.addEventListener('scroll',save,{passive:true,capture:true});document.addEventListener('click',function(){setTimeout(save,50)},true);
var _pd=W.b14Pdf;if(_pd)W.b14Pdf=function(u,t){W._pd26=[u,t];return _pd.apply(this,arguments)};
function back(){var o=null;try{o=JSON.parse(sessionStorage.getItem(K)||'null')}catch(e){}
 if(!o||!o.g||Date.now()-o.t>12*36e5||!S.setupDone||location.hash||/[?&](look|code|state)=/.test(location.search)){ready=true;return}
 try{for(var k in o.g)if(GV[k]&&o.g[k]!==undefined&&o.g[k]!==null)gv(k,o.g[k]);if(OWNP==='my')MYV={m:'list'};if((OWNP&&!(OWN||S.swinv)))OWNP=null;view='home';
  var pl=LP==='fc'&&o.p;if(LP==='fc'&&!pl&&!FCRD&&!FCPDF){/* the saṅkalpa screen: go back to where Parayanam was opened from */LP='';HT=FCFROM||'today'}
  if(pl){S.fcres={k:o.p.k,t:o.p.t,at:Date.now(),c0:o.p.c0};var sk=S.fcsk,bl=S.fcbell;S.fcsk='0';S.fcbell='0';LP='';HT=o.g.FCFROM||'today';render(1);var b=document.createElement('button');b.setAttribute('data-act','paray');b.style.display='none';app.appendChild(b);b.click();b.remove();S.fcsk=sk;S.fcbell=bl;sv();
   var n=0,iv=setInterval(function(){n++;if(FCA&&FCA.k&&fcEl){FCA.pz=true;try{fcEl.pause()}catch(e){}if(n>3){clearInterval(iv);render()}}else if(n>40)clearInterval(iv)},120)}
  else if(o.v==='s'&&S.doneDay!==tdy()){render(1);S.rpRes&&S.rpRes.d!==tdy()&&delete S.rpRes;beginSession()}
  else render(1);
  if(o.b)b20Go(o.b.c,o.b.v,o.b.n);if(o.r&&W.b10Go){b10Go(o.r);[150,500,1200].forEach(function(t){setTimeout(function(){var r=document.getElementById('b10rd');if(r&&Math.abs(r.scrollTop-o.ry)>4)r.scrollTop=o.ry},t)})}
  if(o.d&&W.b14Pdf)b14Pdf(o.d[0],o.d[1]);
  var moved=false,mv=function(){moved=true};W.addEventListener('touchstart',mv,{once:true,passive:true});W.addEventListener('wheel',mv,{once:true,passive:true});
  if(!o.v&&!pl)[0,80,300,800,1500].forEach(function(t){setTimeout(function(){if(!moved&&Math.abs(scrollY-o.y)>4)scrollTo(0,o.y)},t)})
 }catch(e){console.log(e)}ready=true}
setTimeout(back,0);

css('b26css',
/* day sheet */
'#b85sh .s26{text-align:left}#b85sh .s26 .b85k{display:block;text-align:center;margin:2px 44px 10px}.s26-c{background:#fff;border:1px solid #ecd7a6;border-left:5px solid #0f6b6b;border-radius:14px;padding:11px 14px 12px;margin:0 0 10px}.s26-c>b{font:700 1.14rem/1.35 Georgia,"Noto Serif Telugu","Tiro Devanagari Sanskrit",serif;color:#7a1f2b}.s26-c p{margin:3px 0 9px;font-size:.96rem;line-height:1.5;color:#3f2d1c}'+
'#b85sh .s26-b{display:block;width:100%;min-height:44px;box-sizing:border-box;padding:11px 14px;border:0;border-radius:12px;background:#0f6b6b;color:#fff;font:700 .97rem/1.3 inherit;font-family:inherit;text-align:center;cursor:pointer;list-style:none}.s26-b::-webkit-details-marker{display:none}.s26-g .s26-v{margin:12px 0 4px;font:600 1.1rem/1.7 "Tiro Devanagari Sanskrit","Noto Serif Telugu",serif;color:#7a1f2b;text-align:center}.s26-g .s26-r{text-align:center;font-style:italic}.s26-t{text-align:center;margin:2px 0 6px;color:#5d4837}'+
/* Parayanam */
'.fnd.sty .sty-cw .fnd-bk.fco,.fnd.sty .sty-cw .fnd-ls.fco{padding-bottom:4px!important;-webkit-mask:none!important;mask:none!important}.fnd .fnd-bk.fco,.fnd .fnd-ls.fco{padding-bottom:4px}'+
'.rp26{text-align:center;margin:4px 0 6px}.rp26 span{display:inline-flex;align-items:center;gap:6px;padding:3px 13px;border-radius:99px;background:linear-gradient(180deg,#fff3cf,#ffe2a0);border:1.5px solid #d9a62e;color:#6d1a27;font:700 13.5px/1.5 system-ui,-apple-system,sans-serif;letter-spacing:0;text-transform:none}.rp26 i{width:9px;height:9px;border-radius:50%;border:1.5px solid #b5781a;box-sizing:border-box}.rp26 i.d{background:#c2410c;border-color:#c2410c}.rp26 b{font-size:12.5px;color:#8a4a08}'+
/* before you begin */
'#b26ab{position:fixed;inset:0;z-index:100010;overflow-y:auto;background:#fbf6ec;color:#2e2220;font:16px/1.5 system-ui,-apple-system,sans-serif}.a26{max-width:520px;min-height:100%;box-sizing:border-box;margin:0 auto;padding:calc(16px + env(safe-area-inset-top,0px)) 16px calc(18px + env(safe-area-inset-bottom,0px));display:flex;flex-direction:column;justify-content:center}.a26-h{display:flex;align-items:center;gap:12px;margin-bottom:12px}.a26-h img{width:64px;height:64px;border-radius:50%;object-fit:cover;object-position:50% 15%;border:2px solid #d9a62e;flex:none}.a26-h div{flex:1;min-width:0}.a26-h small{color:#8a5a00;font-weight:700}.a26-h b{display:block;font:700 1.3rem/1.25 Georgia,"Noto Serif Telugu","Tiro Devanagari Sanskrit",serif;color:#7a1f2b}'+
'.a26-l{display:inline-flex;border:1.5px solid #d9b56a;border-radius:99px;overflow:hidden;background:#fff}#b26ab .a26-l button{border:0;background:none;margin:0;width:auto;padding:0 9px;min-height:40px;font:700 14px system-ui;color:#5a3a12}#b26ab .a26-l [aria-pressed=true]{background:#0f6b6b;color:#fff}.a26-r{display:flex;gap:11px;padding:10px 12px;margin-bottom:8px;background:#fffdf8;border:1px solid #ecdcb8;border-radius:14px}.a26-r i{font-style:normal;font-size:20px;line-height:1.3}.a26-r p{margin:0;font-size:1rem;line-height:1.5}.a26-r p b{display:block;font-size:.86rem;color:#0f5c5c}'+
'#b26ab .a26-go{display:block;width:100%;min-height:52px;margin:8px 0 8px;border:0;border-radius:14px;background:#0f6b6b;color:#fff;font:700 1.08rem system-ui,-apple-system,sans-serif}.a26-f{text-align:center;color:#6b5443;font-size:13px}'+
/* full screen */
'#b26x{position:fixed;right:10px;top:calc(8px + env(safe-area-inset-top,0px));z-index:100005;width:44px;height:44px;border-radius:50%;border:1.5px solid #d9b56a;background:rgba(255,253,248,.88);color:#7a1f2b;font:700 18px system-ui;margin:0;padding:0}html[data-f26] #b20tp .t20-h{display:none}html[data-f26] #b20tp.read .t20-b,html[data-f26] #b20tp.all .t20-b{display:none}html[data-f26] #b20tp .t20-w{padding-top:calc(12px + env(safe-area-inset-top,0px));padding-bottom:40px}html[data-f26] #b20tp.chant .t20-w{padding-bottom:120px}html[data-f26] #b20tp .t20-l{font-size:calc(var(--f)*1.14)}html[data-f26] #b10rd .b10-rdt,html[data-f26] #b10rd .b10-rds{display:none!important}html[data-f26] #b12as{opacity:.75}');
render(1)})();
