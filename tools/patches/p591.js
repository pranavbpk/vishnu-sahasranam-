/* b591 (owner 14 Dec, night): day strip follows the Śrī Vaiṣṇava calendar (Mārgaḻi / Tiruppāvai, Ekādaśī, Dvādaśī,
   Vaikuṇṭha Ekādaśī, Bhogi, Rāma Navamī) with India and Melbourne dates; no underline under read-aloud names;
   Telugu uses short words (సాధన, మననం) and keeps a few app words in English; app name stays "Sloka Guru";
   Telugu/Hindi titles use a proper Telugu/Hindi font; smaller gap under Today's name. All dates are DRAFTS for Swamy. */

/* ---- (1) Calendar. Each row: [India date, Melbourne date, kind]. Sources checked 14 Dec 2026 (public panchangs);
   Swamy to confirm. Dvādaśī is added automatically on the day after each Ekādaśī. ---- */
var B91CAL=[
 ['2026-12-20','2026-12-20','vek'],
 ['2027-01-03','2027-01-03','eka'],['2027-01-19','2027-01-19','eka'],['2027-02-02','2027-02-02','eka'],['2027-02-17','2027-02-17','eka'],
 ['2027-03-04','2027-03-04','eka'],['2027-03-19','2027-03-19','eka'],['2027-04-03','2027-04-02','eka'],['2027-04-17','2027-04-17','eka'],
 ['2027-05-02','2027-05-02','eka'],['2027-05-16','2027-05-16','eka'],['2027-06-01','2027-06-01','eka'],['2027-06-14','2027-06-14','eka'],
 ['2027-06-30','2027-06-30','eka'],
 ['2027-01-14','2027-01-14','bhg'],
 ['2027-04-15','2027-04-15','ram']];
var B91DHM=['2026-12-16','2026-12-16']; /* Dhanurmāsam day 1 (India, Melbourne); 30 days, ends with Bhogi */
function b91Where(){var c=S.b91cal;if(c==='ind'||c==='mel')return c;var z='';try{z=Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch(e){}return /^Australia\//.test(z)?'mel':'ind'}
function b91Add(d,n){var x=new Date(d+'T12:00:00');x.setDate(x.getDate()+n);return x.getFullYear()+'-'+('0'+(x.getMonth()+1)).slice(-2)+'-'+('0'+x.getDate()).slice(-2)}
function b91Fill(){var j=b91Where()==='mel'?1:0,L=[];
 for(var n=0;n<30;n++)L.push({d:b91Add(B91DHM[j],n),k:'dhm',n:n+1});           /* lowest first: later rows win */
 B91CAL.forEach(function(r){if(r[2]==='eka'||r[2]==='vek')L.push({d:b91Add(r[j],1),k:'dva'})});
 B91CAL.forEach(function(r){L.push({d:r[j],k:r[2]})});
 B83SP=L}
b91Fill();
B83SK.dhm={t:'Mārgaḻi',l:'Mārgaḻi month',s:'Āṇḍāḷ’s Tiruppāvai: one pāśuram each morning.'};
B83SK.bhg={t:'Bhogi · Godā kalyāṇam',l:'Today is Bhogi',s:'The last day of Mārgaḻi. Āṇḍāḷ’s wedding to Śrī Raṅganātha.'};
B83SK.vek.s='The gates of Vaikuṇṭha open. Also Gītā Jayantī. Chant the full Sahasranāmam.';
if(typeof B85SK!=='undefined'){B85SK.dhm='In Mārgaḻi, Āṇḍāḷ’s Tiruppāvai is sung early in the morning, one pāśuram a day, 30 in all.';
 B85SK.bhg='On Bhogi, many Vishnu temples celebrate Āṇḍāḷ’s wedding to Śrī Raṅganātha.'}
var B91K=null;
var _t591=b83Today;b83Today=function(){var r=_t591.apply(this,arguments);B91K=r&&r.sp?r.sp:null;
 if(B91K&&B91K.k==='dhm'){var n=B91K.n||1;B83SK.dhm.t='Mārgaḻi · day '+n;B83SK.dhm.l='Mārgaḻi · day '+n+' of 30';B83SK.dhm.s='Āṇḍāḷ’s Tiruppāvai · today pāśuram '+n+'.'}
 return r};

/* strip text: special days say what the day is; weekday darśan shows the Lord's name in the app's script */
var B91NM={'Padmanābhaḥ':['పద్మనాభః','पद्मनाभः'],'Rāmaḥ':['రామః','रामः'],'Nārasiṁhavapuḥ':['నారసింహవపుః','नारसिंहवपुः'],'Kṛṣṇaḥ':['కృష్ణః','कृष्णः'],
 'Vedaḥ':['వేదః','वेदः'],'Lakṣmīvān':['లక్ష్మీవాన్','लक्ष्मीवान्'],'Śrīnivāsaḥ':['శ్రీనివాసః','श्रीनिवासः']};
var _b91i=b89Info;b89Info=function(){var x=_b91i.apply(this,arguments);if(!x)return x;var L=S.lang==='te'?0:S.lang==='hi'?1:-1;
 var d=document.getElementById('b83day'),sp=d&&d.classList.contains('sp');
 if(sp&&B91K){if(B91K.k==='dhm')x.sub='Tiruppāvai · pāśuram '+(B91K.n||1);else if(B91K.k==='bhg')x.sub='Āṇḍāḷ’s wedding · tap to know more';if(L>=0){try{x.sub=trS(x.sub,S.lang)||x.sub}catch(e){}}}
 if(!sp&&L>=0){try{B83WD.forEach(function(w){if(x.lab===w.f||x.lab.indexOf(w.f)>=0)x.lab=L?w.dv:w.te})}catch(e){}
  for(var k in B91NM)if(x.sub.indexOf(k)>=0)x.sub=x.sub.replace(k,B91NM[k][L])}
 return x};

/* ---- (3) Words: Telugu uses short real words; a few app words stay in English (setting, on by default) ---- */
var B91EN={'Sloka Guru':1,'Settings':1,'⚙ Settings':1,'Record':1,'🎙 Record':1,'Play':1,'Tips':1,'💡 Tips':1,'· On':1,'· Off':1,'on':1,'off':1,'🙏 On':1,'Turn on':1,'Open player':1,'Player style':1};
var _trS591=trS;trS=function(t,l){
 if(B91EN[t]&&(t==='Sloka Guru'||S.b91en!=='0'))return t;
 var r=_trS591.apply(this,arguments);
 if(typeof r==='string'&&l==='te'&&S.b91w!=='0')r=r.replace(/రివిజన్‌?కు/g,'మననానికి').replace(/రివిజన్‌?లో/g,'మననంలో').replace(/రివిజన్/g,'మననం').replace(/ప్రాక్టీస్/g,'సాధన');
 return r};

/* ---- settings rows (You › Language & display) ---- */
function b91Ch(k,cur,opts){return '<div class="chips">'+opts.map(function(o){return '<button class="chip'+(cur===o[0]?' on':'')+'" data-b91="'+k+'" data-v="'+o[0]+'">'+o[1]+'</button>'}).join('')+'</div>'}
var _st591=stnItems;stnItems=function(){var I=_st591.apply(this,arguments);var at=-1;I.forEach(function(x,i){if(x&&x[0]==='b90sz')at=i});
 var cal=['b91cal','📅','Special days calendar',b91Ch('cal',b91Where(),[['mel','Melbourne dates'],['ind','India dates']])+'<div class="mute" style="font-size:.8rem;margin-top:4px">Ekādaśī, Mārgaḻi and festival days on the Today strip. Draft dates, for Swamy.</div>'];
 var wd=['b91en','🔤','Common words in English',b91Ch('en',S.b91en==='0'?'0':'1',[['1','On'],['0','Off']])+'<div class="mute" style="font-size:.8rem;margin-top:4px">With Telugu or Hindi: Settings, Record, Play, Tips stay in English.</div>'];
 I.splice(at>=0?at+1:4,0,cal,wd);return I};
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-b91]');if(!b)return;e.preventDefault();e.stopPropagation();var k=b.dataset.b91,v=b.dataset.v;
 if(k==='cal'){S.b91cal=v;b91Fill()}else if(k==='en')S.b91en=v;sv();render()},true);

/* translations for the new texts (drafts) */
(function(){var A={
 'Mārgaḻi':['మార్గళి','मार्गळि'],
 'Mārgaḻi month':['మార్గళి మాసం','मार्गळि मास'],
 'Āṇḍāḷ’s Tiruppāvai: one pāśuram each morning.':['ఆండాళ్ తిరుప్పావై: ప్రతి ఉదయం ఒక పాశురం.','आण्डाळ् की तिरुप्पावै: हर सुबह एक पाशुरम्।'],
 '🪔 Bhogi · Godā kalyāṇam':['🪔 భోగి · గోదా కల్యాణం','🪔 भोगी · गोदा कल्याणम्'],
 'Bhogi · Godā kalyāṇam':['భోగి · గోదా కల్యాణం','भोगी · गोदा कल्याणम्'],
 'Today is Bhogi':['ఈరోజు భోగి','आज भोगी है'],
 'The last day of Mārgaḻi. Āṇḍāḷ’s wedding to Śrī Raṅganātha.':['మార్గళి చివరి రోజు. శ్రీ రంగనాథునితో ఆండాళ్ కల్యాణం.','मार्गळि का अंतिम दिन। श्री रंगनाथ से आण्डाळ् का विवाह।'],
 'The gates of Vaikuṇṭha open. Also Gītā Jayantī. Chant the full Sahasranāmam.':['వైకుంఠ ద్వారాలు తెరుచుకుంటాయి. గీతా జయంతి కూడా. పూర్తి సహస్రనామం పఠించండి.','वैकुण्ठ के द्वार खुलते हैं। गीता जयंती भी। पूरा सहस्रनाम पढ़ें।'],
 'Āṇḍāḷ’s wedding · tap to know more':['ఆండాళ్ కల్యాణం · మరింత తెలుసుకోండి','आण्डाळ् का विवाह · और जानें'],
 'In Mārgaḻi, Āṇḍāḷ’s Tiruppāvai is sung early in the morning, one pāśuram a day, 30 in all.':['మార్గళిలో ఆండాళ్ తిరుప్పావైని తెల్లవారుజామున, రోజుకు ఒక పాశురం చొప్పున, మొత్తం 30 పాడతారు.','मार्गळि में आण्डाळ् की तिरुप्पावै भोर में गाई जाती है, रोज़ एक पाशुरम्, कुल 30।'],
 'On Bhogi, many Vishnu temples celebrate Āṇḍāḷ’s wedding to Śrī Raṅganātha.':['భోగి నాడు చాలా విష్ణు ఆలయాలలో శ్రీ రంగనాథునితో ఆండాళ్ కల్యాణం జరుపుతారు.','भोगी के दिन कई विष्णु मंदिरों में श्री रंगनाथ से आण्डाळ् का विवाह मनाया जाता है।'],
 '🪔 Ekādaśī':['🪔 ఏకాదశి','🪔 एकादशी'],'🪔 Dvādaśī':['🪔 ద్వాదశి','🪔 द्वादशी'],'🪔 Vaikuṇṭha Ekādaśī':['🪔 వైకుంఠ ఏకాదశి','🪔 वैकुण्ठ एकादशी'],'🪔 Śrī Rāma Navamī':['🪔 శ్రీ రామ నవమి','🪔 श्री राम नवमी'],
 'A special day · tap to know more':['ప్రత్యేక దినం · మరింత తెలుసుకోండి','विशेष दिन · और जानें'],
 'Special days calendar':['ప్రత్యేక దినాల క్యాలెండర్','विशेष दिनों का कैलेंडर'],
 'Melbourne dates':['మెల్‌బోర్న్ తేదీలు','मेलबर्न की तारीखें'],'India dates':['భారత తేదీలు','भारत की तारीखें'],
 'Ekādaśī, Mārgaḻi and festival days on the Today strip. Draft dates, for Swamy.':['ఈరోజు పట్టీలో ఏకాదశి, మార్గళి, పండుగ రోజులు. తేదీలు స్వామి చూడాలి.','आज की पट्टी में एकादशी, मार्गळि और त्योहार। तारीखें स्वामी देखेंगे।'],
 'Common words in English':['కొన్ని పదాలు ఇంగ్లీషులో','कुछ शब्द अंग्रेज़ी में'],
 'With Telugu or Hindi: Settings, Record, Play, Tips stay in English.':['తెలుగు/హిందీలో కూడా Settings, Record, Play, Tips ఇంగ్లీషులోనే.','तेलुगु/हिंदी में भी Settings, Record, Play, Tips अंग्रेज़ी में।']
 };for(var k in A)UIT[k]=A[k];
 UIP.push([/^Mārgaḻi · day (\d+)$/,'మార్గళి · $1వ రోజు','मार्गळि · दिन $1'],[/^🪔 Mārgaḻi · day (\d+)$/,'🪔 మార్గళి · $1వ రోజు','🪔 मार्गळि · दिन $1'],
  [/^Mārgaḻi · day (\d+) of 30$/,'మార్గళి · 30లో $1వ రోజు','मार्गळि · 30 में से दिन $1'],
  [/^Tiruppāvai · pāśuram (\d+)$/,'తిరుప్పావై · $1వ పాశురం','तिरुप्पावै · पाशुरम् $1'],
  [/^Āṇḍāḷ’s Tiruppāvai · today pāśuram (\d+)\.$/,'ఆండాళ్ తిరుప్పావై · ఈరోజు $1వ పాశురం.','आण्डाळ् की तिरुप्पावै · आज पाशुरम् $1।'])})();

/* ---- (2)(4)(5) looks ---- */
(function(){var st=document.createElement('style');st.id='b591';st.textContent=
 /* no underline under read-aloud names; a little more space between names instead */
 'html:not([data-b91ul]) .wd,html:not([data-b91ul]):not(#z1):not(#z2):not(#z3) body .rpsheet.rpsheet.rpsheet.rpsheet .rpverse.rpverse .prb .wd{text-decoration:none!important;padding-left:5px!important;padding-right:5px!important}'+
 /* Telugu / Hindi titles: a real Telugu / Hindi font, not the Sanskrit one */
 'html[data-b91l="te"] #app .slk3-t b{font-family:"Noto Serif Telugu",serif!important;font-weight:700;font-size:19px!important;white-space:nowrap;letter-spacing:0}'+
 'html[data-b91l="hi"] #app .slk3-t b{font-size:20px!important;white-space:nowrap}'+
 /* Today's name tab sits closer to the row below */
 '#app .tdnT{margin-bottom:-14px!important}';
 document.head.appendChild(st)})();
var _r591=render;render=function(){try{document.documentElement.setAttribute('data-b91l',S.lang||'en')}catch(e){}return _r591.apply(this,arguments)};
