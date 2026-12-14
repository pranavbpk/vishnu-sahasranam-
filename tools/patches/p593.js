/* b593 (owner 15 Dec, morning): Today's name back to the top tab; Swadhyayam mini player slides and drags properly;
   Daśāvatāra & devotees page; simple "Why we chant"; Verses for life's needs A (now) / B (verses to pray with);
   sign in with Microsoft to back up; Today's name reminder (nāma smaraṇam) with a test. */

/* ---- (1) Today's name: back to the teal top tab (the calm cream card stays in Today's name › Options) ---- */
if(!S.b593){S.b593=1;if(!S.tdnSty||S.tdnSty==='c')S.tdnSty='t';try{sv()}catch(e){}}

/* ---- (2) Mini player (Swadhyayam / whole chant) ---- */
/* Bug: after the tucked tab was opened again, its free position (left/top) stayed on the full bar, so the bar sat half off
   the right edge. Now the position is cleared as soon as it is not tucked. */
b87Pos=function(){['npbar','fcbar'].forEach(function(id){var d=document.getElementById(id);if(!d)return;var p=S.mpXY;
 if(d.classList.contains('tk')&&d.classList.contains('on')&&p){var w=d.offsetWidth||66,h=d.offsetHeight||50,x=Math.max(4,Math.min(innerWidth-w-4,p.x*innerWidth)),y=Math.max(40,Math.min(innerHeight-h-70,p.y*innerHeight));
  if(!d.classList.contains('b87fr'))d.classList.add('b87fr');d.style.setProperty('left',x+'px','important');d.style.setProperty('top',y+'px','important');d.style.setProperty('right','auto','important');d.style.setProperty('bottom','auto','important')}
 else{if(d.classList.contains('b87fr'))d.classList.remove('b87fr');['left','top','right'].forEach(function(k){if(d.style.getPropertyValue(k))d.style.removeProperty(k)});if(d.style.bottom==='auto'){d.style.removeProperty('bottom');setTimeout(function(){try{id==='npbar'?npSync():fcBarSync()}catch(e){}},0)}}})};
new MutationObserver(function(L){L.forEach(function(m){var t=m.target;if(t.id==='npbar'||t.id==='fcbar'){try{b87Pos()}catch(e){}}})}).observe(document.body,{attributes:true,subtree:true,attributeFilter:['class']});
/* Swipe the open bar sideways: it follows the finger and slides away to that side as a small tab (no vertical move, no opening) */
(function(){var X=null,SUP=0;
 window.addEventListener('pointerdown',function(e){var b=e.target.closest&&e.target.closest('#npbar.on:not(.tk),#fcbar.on:not(.tk)');if(!b)return;X={x:e.clientX,y:e.clientY,b:b,h:0}},true);
 window.addEventListener('pointermove',function(e){if(!X)return;var dx=e.clientX-X.x,dy=e.clientY-X.y;
  if(!X.h){if(Math.abs(dx)<10||Math.abs(dx)<Math.abs(dy)*1.2)return;X.h=1;X.b.classList.add('b93sw')}
  e.stopPropagation();if(e.cancelable)e.preventDefault();X.dx=dx;X.b.style.transform='translateX('+dx+'px)';X.b.style.opacity=String(Math.max(.35,1-Math.abs(dx)/innerWidth))},{capture:true,passive:false});
 function end(e){if(!X)return;var x=X;X=null;if(!x.h)return;if(e)e.stopPropagation();SUP=Date.now();var b=x.b,dx=x.dx||0;b.classList.remove('b93sw');
  if(Math.abs(dx)>60){var r=b.getBoundingClientRect();b.style.transition='transform .22s ease-in,opacity .22s';b.style.transform='translateX('+(dx>0?innerWidth:-innerWidth)+'px)';b.style.opacity='0';
   setTimeout(function(){b.style.transition='';b.style.transform='';b.style.opacity='';S.mpTk=1;S.mpXY={x:dx>0?1:0,y:Math.max(.08,Math.min(.85,r.top/innerHeight))};sv();
    ['npbar','fcbar'].forEach(function(id){var d=document.getElementById(id);if(d&&d.classList.contains('on'))d.classList.add('tk','b93in')});try{b87Pos()}catch(x){}
    setTimeout(function(){['npbar','fcbar'].forEach(function(id){var d=document.getElementById(id);if(d)d.classList.remove('b93in')})},400)},230)}
  else{b.style.transition='transform .2s,opacity .2s';b.style.transform='';b.style.opacity='';setTimeout(function(){b.style.transition=''},220)}}
 window.addEventListener('pointerup',end,true);window.addEventListener('pointercancel',end,true);
 /* a finished drag never leaves the bar in its lifted "drag" look */
 function undrag(){setTimeout(function(){['npbar','fcbar'].forEach(function(id){var d=document.getElementById(id);if(d&&d.classList.contains('drag'))d.classList.remove('drag')})},60)}
 window.addEventListener('pointerup',undrag,true);window.addEventListener('pointercancel',undrag,true);
 window.addEventListener('click',function(e){if(Date.now()-SUP<450&&e.target.closest&&e.target.closest('#npbar,#fcbar')){e.stopPropagation();e.preventDefault()}},true)})();

/* ---- (3) Daśāvatāra & devotees: one row in GO DEEPER → a page with two tabs, Stories look ---- */
var B93DX=[{p:'',st:'',w:'He keeps the Vedas, the true knowledge, safe for us.'},{p:'',st:'',w:'He carries the weight when good work is hard.'},
 {p:'varaha',st:'varaha',w:'However deep we fall, He comes down and lifts us up.'},{p:'narasimha',st:'narasimha',w:'The Lord is everywhere, and He always comes for His devotee.'},
 {p:'vamana',st:'vamana',w:'He comes humbly, asking, so that we can give ourselves to Him.'},{p:'parashurama',st:'parashurama',w:'He stops those who misuse their power.'},
 {p:'shabari',st:'shabari',w:'He keeps His word: whoever comes to Him is protected.'},{p:'',st:'',w:'Serving the Lord, like Ādiśeṣa, is the greatest joy.'},
 {p:'govardhana',st:'govardhana',w:'He shelters everyone who comes to Him, like the cowherds under the hill.'},{p:'',st:'',w:'Dharma always comes back.'}];
var B93AX=['Love for the Lord can be sung in our own language.','Even a child can reach Him with pure love.','The Lord’s grace is for everyone.',
 'Every name is a quality of the Lord to think about.','All learning is an offering to the Lord.','Sing for Him every day.'];
var B93T='dv';
function b93On(){return b85On('dv')||b85On('ac')}
b85Lib=function(h){if(!b93On())return h;var row='<button class="rli b93row" data-b93="dvpage"><span class="rlic b93ric"><img src="img/story/varaha-s.jpg" alt=""></span><span class="rlt"><b>Daśāvatāra & devotees</b><small>10 avatāras · Āḻvārs and ācāryas</small></span><span class="rla">›</span></button>';
 var k=h.indexOf('data-v="sto"');if(k<0)return h;var e=h.indexOf('</button>',k);if(e<0)return h;e+=9;return h.slice(0,e)+row+h.slice(e)};
function b93Thumb(c,i,key){var p=key==='dv'&&B93DX[i]&&B93DX[i].p;return p?'<span class="b93th"><img src="img/story/'+p+'-s.jpg" alt="" loading="lazy"></span>':'<span class="b93th b93em">'+c.i+'</span>'}
function b93List(){var key=B93T,L=key==='dv'?B85DV:B85AC;
 var h='<div class="fth"><b>🪷 Daśāvatāra & devotees</b><button class="chip" data-act="lpclose">Close ✕</button></div>'
  +'<div class="b93tabs">'+(b85On('dv')?'<button data-b93="tab" data-v="dv" aria-pressed="'+(key==='dv')+'">10 avatāras</button>':'')+(b85On('ac')?'<button data-b93="tab" data-v="ac" aria-pressed="'+(key==='ac')+'">Devotees & teachers</button>':'')+'</div>'
  +'<div class="mute" style="margin:0 2px 8px">'+(key==='dv'?'Vishnu came ten times to help. Tap one.':'Saints and teachers of our tradition.')+'</div><div class="rlist">';
 h+=L.map(function(c,i){var sub=c.v?'His name '+c.nm+' · verse '+c.v:c.e;return '<button class="rli b93li" data-b93="card" data-v="'+key+':'+i+'">'+b93Thumb(c,i,key)+'<span class="rlt"><b>'+(key==='dv'?(i+1)+' · ':'')+c.t+'</b><small>'+(key==='dv'?c.e+(c.v?' · verse '+c.v:''):c.e)+'</small></span><span class="rla">›</span></button>'}).join('');
 return h+'</div><div class="b85drl" style="text-align:center">Draft · for Swamy</div>'}
var B93C=null;
function b93Card(){var p=B93C.split(':'),key=p[0],i=+p[1],L=key==='dv'?B85DV:B85AC,c=L[i];if(!c)return b93List();var x=key==='dv'?B93DX[i]:{},pv=i>0?i-1:L.length-1,nx=(i+1)%L.length,w=key==='dv'?x.w:B93AX[i];
 var pic=x.p?'<div class="b93big"><img src="img/story/'+x.p+'.jpg" alt="" onerror="this.parentNode.className=\'b93big b93bigem\';this.outerHTML=\''+c.i+'\'"></div>':'<div class="b93big b93bigem">'+c.i+'</div>';
 return '<div class="fth"><b>'+c.i+' '+c.t+'</b><button class="chip" data-b93="back">‹ Back</button></div>'+pic
  +'<div class="card b93cd"><small class="b85k">'+(key==='dv'?'Daśāvatāra · '+(i+1)+' of 10 · '+c.e:'Devotees & teachers · '+c.e)+'</small><p class="b93p">'+c.s+'</p>'+(w?'<div class="b93why"><b>Why it matters:</b> '+w+'</div>':'')
  +(c.v?'<button class="b93nm" data-b85="verse" data-v="'+c.v+'"><i>▶</i><span><b>'+c.nm+' · verse '+c.v+'</b><small>Hear His name in the Sahasranāmam</small></span></button>':'')
  +'<div class="b93nav"><button data-b93="card" data-v="'+key+':'+pv+'">‹ '+L[pv].t+'</button><button data-b93="card" data-v="'+key+':'+nx+'">'+L[nx].t+' ›</button></div></div>'
  +(x.st&&typeof STO!=='undefined'&&STO[x.st]?'<div class="rlist">'+stBtn(x.st).replace('<small>Story · verse','<small>Full story · verse')+'</div>':'')
  +'<div class="b85drl" style="text-align:center">Draft · for Swamy</div>'}
var _lp593=lpPage;lpPage=function(){if(LP==='b93dv')return B93C?b93Card():b93List();return _lp593.apply(this,arguments)};
/* Back from a full story returns to the card */
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-b93]');if(!b)return;var a=b.dataset.b93,v=b.dataset.v;
 if(a==='dvpage'){e.preventDefault();e.stopPropagation();B93C=null;LP='b93dv';render(1);scrollTo(0,0);return}
 if(a==='tab'){e.preventDefault();B93T=v;render();return}
 if(a==='card'){e.preventDefault();e.stopPropagation();B93C=v;LP='b93dv';render(1);scrollTo(0,0);return}
 if(a==='back'){e.preventDefault();B93C=null;render();scrollTo(0,0);return}},true);

/* ---- (4) Why we chant: simple page first (3 picture cards, one line each, Hear it, children's version), full page behind Read more ---- */
var B93W={en:{t:'Why we chant',lead:'<b>In one line:</b> we chant His names to think of Him, with love.',ad:'For grown-ups',kd:'For children',hear:'🔊 Hear it',stop:'⏸ Stop',more:'Read more ›',less:'Show less ⌃',
  a:[['To remember Him','Each name shows one beautiful quality of the Lord. When we say it, our mind rests on Him.'],['With love, for His joy','We chant for Him, not to get things. Like Śabari’s berries: a small offering, made with love.'],['A calm mind, no fear','Bhīṣma said: one who chants these names has no fear anywhere. The mind becomes calm and steady.']],
  k:[['Say His name, think of Him','Every name tells us something lovely about God, like “the One who is everywhere”.'],['A gift of love','Chanting is like giving flowers to someone we love. He is happy when we say His names.'],['Brave and calm','When you feel scared, say His name. He is always with you.']]},
 te:{t:'ఎందుకు పఠిస్తాం',lead:'<b>ఒక్క మాటలో:</b> ప్రేమతో ఆయనను తలచుకోవడానికి ఆయన నామాలు పఠిస్తాం.',ad:'పెద్దలకు',kd:'పిల్లలకు',hear:'🔊 వినండి',stop:'⏸ ఆపండి',more:'మరింత చదవండి ›',less:'తక్కువ చూపించు ⌃',
  a:[['ఆయనను స్మరించడానికి','ప్రతి నామం స్వామి యొక్క ఒక మంచి గుణాన్ని చెబుతుంది. నామం పలికినప్పుడు మనసు ఆయనపై నిలుస్తుంది.'],['ప్రేమతో, ఆయన సంతోషం కోసం','ఏదో పొందడానికి కాదు, ఆయన కోసమే పఠిస్తాం. శబరి పండ్లలాగా, ప్రేమతో చేసే చిన్న సమర్పణ.'],['ప్రశాంత మనస్సు, భయం లేదు','ఈ నామాలు పఠించేవారికి ఎక్కడా భయం ఉండదని భీష్ముడు చెప్పాడు. మనసు ప్రశాంతంగా, స్థిరంగా ఉంటుంది.']],
  k:[['నామం పలుకు, ఆయనను తలచుకో','ప్రతి నామం దేవుని గురించి ఒక మంచి మాట చెబుతుంది, ఉదాహరణకు “అంతటా ఉండేవాడు”.'],['ప్రేమ కానుక','మనకు ఇష్టమైనవారికి పూలు ఇచ్చినట్లే పఠనం. మనం ఆయన నామాలు పలికితే ఆయన సంతోషిస్తాడు.'],['ధైర్యంగా, ప్రశాంతంగా','భయం వేసినప్పుడు ఆయన నామం పలుకు. ఆయన ఎప్పుడూ నీతోనే ఉంటాడు.']]},
 hi:{t:'हम क्यों जपते हैं',lead:'<b>एक पंक्ति में:</b> प्रेम से उन्हें याद करने के लिए हम उनके नाम जपते हैं।',ad:'बड़ों के लिए',kd:'बच्चों के लिए',hear:'🔊 सुनें',stop:'⏸ रोकें',more:'और पढ़ें ›',less:'कम दिखाएँ ⌃',
  a:[['उन्हें याद करने के लिए','हर नाम प्रभु का एक सुंदर गुण बताता है। नाम बोलते ही मन उन पर टिकता है।'],['प्रेम से, उनकी प्रसन्नता के लिए','कुछ पाने के लिए नहीं, उन्हीं के लिए जपते हैं। शबरी के बेरों जैसी, प्रेम से की गई छोटी भेंट।'],['शांत मन, कोई भय नहीं','भीष्म ने कहा: इन नामों का पाठ करने वाले को कहीं भय नहीं होता। मन शांत और स्थिर होता है।']],
  k:[['नाम बोलो, उन्हें याद करो','हर नाम भगवान के बारे में एक प्यारी बात बताता है, जैसे “जो हर जगह हैं”।'],['प्रेम का उपहार','पाठ करना वैसा है जैसे किसी प्रिय को फूल देना। हम उनका नाम लेते हैं तो वे खुश होते हैं।'],['निडर और शांत','डर लगे तो उनका नाम लो। वे हमेशा तुम्हारे साथ हैं।']]}};
var B93WP=['dhyanam','shabari','gajendra'],B93WM=false,B93SAY=false;
function b93Why(){var l=cL()||'en',W=B93W[l]||B93W.en,kid=S.b93kid==='1',L=kid?W.k:W.a;
 var h=chipsLang()+'<div class="b93seg"><button data-b93w="kid" data-v="0" aria-pressed="'+!kid+'">'+W.ad+'</button><button data-b93w="kid" data-v="1" aria-pressed="'+kid+'">🧒 '+W.kd+'</button></div>'
  +'<div class="wlead">🪷 '+W.lead+'</div><button class="b93hear" data-b93w="say">'+(B93SAY?W.stop:W.hear)+'</button>'
  +L.map(function(x,i){return '<div class="b93wc"><span class="b93wp"><img src="img/story/'+B93WP[i]+'-s.jpg" alt="" loading="lazy"></span><span><b>'+x[0]+'</b><small>'+x[1]+'</small></span></div>'}).join('');
 if(!B93WM)return h+'<button class="rli b93more" data-b93w="more"><span class="rlt"><b>'+W.more+'</b></span></button><div class="b85drl" style="text-align:center">Draft · for Swamy</div>';
 return h+'<button class="rli b93more" data-b93w="more"><span class="rlt"><b>'+W.less+'</b></span></button>'+_wf593()}
var _wf593=whyFull;whyFull=function(){if(S.b93why==='0')return _wf593();return b93Why()};
function b93Say(){var l=cL()||'en',W=B93W[l]||B93W.en,L=S.b93kid==='1'?W.k:W.a;try{speechSynthesis.cancel()}catch(e){}
 if(B93SAY){B93SAY=false;render();return}var t=W.lead.replace(/<[^>]+>/g,'')+' '+L.map(function(x){return x[0]+'. '+x[1]}).join(' ');
 try{var u=new SpeechSynthesisUtterance(t);u.lang=l==='te'?'te-IN':l==='hi'?'hi-IN':'en-IN';u.rate=.92;u.onend=u.onerror=function(){B93SAY=false;render()};B93SAY=true;speechSynthesis.speak(u)}catch(e){B93SAY=false}render()}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-b93w]');if(!b)return;e.preventDefault();e.stopPropagation();var a=b.dataset.b93w;
 if(a==='kid'){S.b93kid=b.dataset.v;sv();render()}else if(a==='more'){B93WM=!B93WM;render()}else if(a==='say')b93Say()},true);

/* ---- (5) Verses for life's needs: A (as now) and B (verses to pray with + my prayer verse on Today) ---- */
var B93N={en:{a:'A · By need (now)',b:'B · Verses to pray with',fr:'🙏 We chant for His sake. If something weighs on your heart, tell Him, then chant a verse with that prayer.',sw:'Swamy will choose the final list.',
  my:'My prayer verse',none:'Not chosen yet. Pick a verse below: it shows on Today as a 1-minute step.',mk:'🙏 Make verse N my prayer verse',is:'✓ This is my prayer verse',cnt:'chanted N times',days:'Show on Today',rm:'Remove',t1:'1 min',pl:'▶ Chant once'},
 te:{a:'A · అవసరం బట్టి (ఇప్పుడు)',b:'B · ప్రార్థనతో శ్లోకాలు',fr:'🙏 మనం ఆయన కోసమే పఠిస్తాం. మనసులో ఏదైనా భారం ఉంటే ఆయనకు చెప్పి, ఆ ప్రార్థనతో ఒక శ్లోకం పఠించండి.',sw:'చివరి జాబితాను స్వామి నిర్ణయిస్తారు.',
  my:'నా ప్రార్థన శ్లోకం',none:'ఇంకా ఎంచుకోలేదు. కింద ఒక శ్లోకం ఎంచుకోండి: అది ఈ రోజు పేజీలో 1 నిమిషం దశగా కనిపిస్తుంది.',mk:'🙏 శ్లోకం N నా ప్రార్థన శ్లోకం',is:'✓ ఇది నా ప్రార్థన శ్లోకం',cnt:'N సార్లు పఠించారు',days:'ఈ రోజు పేజీలో చూపించు',rm:'తీసివేయండి',t1:'1 నిమి',pl:'▶ ఒకసారి పఠించండి'},
 hi:{a:'A · ज़रूरत के अनुसार (अभी)',b:'B · प्रार्थना के श्लोक',fr:'🙏 हम उन्हीं के लिए जपते हैं। मन पर कोई बोझ हो तो उन्हें बताएँ, फिर उस प्रार्थना के साथ एक श्लोक पढ़ें।',sw:'अंतिम सूची स्वामी तय करेंगे।',
  my:'मेरा प्रार्थना श्लोक',none:'अभी नहीं चुना। नीचे एक श्लोक चुनें: वह आज के पेज पर 1 मिनट के चरण के रूप में दिखेगा।',mk:'🙏 श्लोक N मेरा प्रार्थना श्लोक',is:'✓ यह मेरा प्रार्थना श्लोक है',cnt:'N बार पढ़ा',days:'आज के पेज पर दिखाएँ',rm:'हटाएँ',t1:'1 मिनट',pl:'▶ एक बार पढ़ें'}};
var B93DN=['S','M','T','W','T','F','S'];
function b93NT(){return B93N[cL()]||B93N.en}
function b93PvDays(){var d=S.b93pd;return Array.isArray(d)?d:[0,1,2,3,4,5,6]}
function b93PvCard(){var T=b93NT(),n=+S.b93pv||0;if(!n)return '<div class="card b93pv"><b>🙏 '+T.my+'</b><small>'+T.none+'</small></div>';var D=b93PvDays();
 return '<div class="card b93pv"><b>🙏 '+T.my+' · '+NG.verse[cL()]+' '+n+'</b><small>'+T.cnt.replace('N',S.b93pc||0)+'</small><div class="mute" style="margin:8px 0 4px;font-size:.82rem">'+T.days+'</div><div class="b93days">'
  +B93DN.map(function(x,i){return '<button data-b93n="day" data-v="'+i+'" aria-pressed="'+(D.indexOf(i)>=0)+'">'+x+'</button>'}).join('')+'</div><div class="chips" style="margin-top:8px"><button class="chip" data-b93n="play" data-v="'+n+'">'+T.pl+'</button><button class="chip" data-b93n="rm">'+T.rm+'</button></div></div>'}
var _np593=needsPage;needsPage=function(){var h=_np593.apply(this,arguments),T=b93NT(),b=S.b93nd==='b';
 var seg='<div class="b93seg"><button data-b93n="way" data-v="a" aria-pressed="'+!b+'">'+T.a+'</button><button data-b93n="way" data-v="b" aria-pressed="'+b+'">'+T.b+'</button></div>';
 var i=h.indexOf('</div>',h.indexOf('class="fth"'))+6;h=h.slice(0,i)+seg+h.slice(i);if(!b)return h;
 h=h.replace(/<div class="nsub">[\s\S]*?<\/div><div class="nnote">[\s\S]*?<\/div>/,'<div class="card b93fr">'+T.fr+'<small>'+T.sw+'</small></div>'+b93PvCard());return h};
var _nd593=nDet;nDet=function(bi){var h=_nd593.apply(this,arguments);if(S.b93nd!=='b')return h;var T=b93NT(),bv=BENG[bi]&&BENG[bi].v||[];
 var add=bv.map(function(n){return +S.b93pv===n?'<button class="chip b93mk on" disabled>'+T.is+' ('+n+')</button>':'<button class="chip b93mk" data-b93n="pick" data-v="'+n+'">'+T.mk.replace('N',n)+'</button>'}).join('');
 return h.replace(/<\/div><\/div>$/,'</div><div class="b93mks">'+add+'</div></div>')};
var B93PA=null;
function b93PvPlay(n){if(!B93PA){B93PA=new Audio();B93PA.addEventListener('ended',function(){S.b93pc=(+S.b93pc||0)+1;S.b93pl=tdy();B93PA.n=0;sv();render()})}
 if(B93PA.n===n&&!B93PA.paused){B93PA.pause();B93PA.n=0;render();return}B93PA.n=n;B93PA.src=gSrc(n)+'.m4a';var p=B93PA.play();if(p&&p.catch)p.catch(function(){B93PA.n=0;render()});render()}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-b93n]');if(!b)return;e.preventDefault();e.stopPropagation();var a=b.dataset.b93n,v=b.dataset.v;
 if(a==='way'){S.b93nd=v;sv();render()}else if(a==='pick'){S.b93pv=+v;S.b93pc=0;sv();render()}else if(a==='rm'){delete S.b93pv;sv();render()}
 else if(a==='day'){var D=b93PvDays().slice(),k=D.indexOf(+v);if(k>=0)D.splice(k,1);else D.push(+v);S.b93pd=D.sort();sv();render()}
 else if(a==='play')b93PvPlay(+v);else if(a==='open'){var t=document.createElement('button');t.dataset.act='mvopen';t.dataset.v=v;t.style.display='none';(document.getElementById('app')||document.body).appendChild(t);t.click();t.remove()}},true);
function b93Strip(){var old=document.getElementById('b93ps');var n=+S.b93pv||0,ok=n&&view==='home'&&HT==='today'&&!LP&&!OWNP&&!HMS&&S.b93nd==='b'&&b93PvDays().indexOf(new Date().getDay())>=0;
 if(!ok){if(old)old.remove();return}var T=b93NT(),pl=B93PA&&B93PA.n===n&&!B93PA.paused,dn=S.b93pl===tdy();
 var h='<button class="b93pt" data-b93n="open" data-v="'+n+'"><span class="b93pi">🙏</span><span><b>'+T.my+' · '+NG.verse[cL()]+' '+n+'</b><small>'+(dn?'✓ ':'')+T.t1+' · '+T.cnt.replace('N',S.b93pc||0)+'</small></span></button><button class="b93pp" data-b93n="play" data-v="'+n+'" aria-label="Chant once">'+(pl?'❚❚':'▶')+'</button>';
 if(!old){old=document.createElement('div');old.id='b93ps';old.className='b93ps notr'}old.innerHTML=h;
 var a=document.getElementById('b89st')||document.querySelector('#app .tcard');if(a&&a.nextElementSibling!==old)a.insertAdjacentElement('afterend',old)}

/* ---- (6) Sign in with Microsoft to back up (OneDrive, the app's own folder) ---- */
var B93SC='openid profile offline_access User.Read Files.ReadWrite.AppFolder',B93F='sloka-guru-progress.json',BK93={msg:'',busy:false,last:null};
function b93T(){try{return JSON.parse(localStorage.getItem('sg_msbk')||'null')}catch(e){return null}}
function b93TS(t){try{if(t)localStorage.setItem('sg_msbk',JSON.stringify(t));else localStorage.removeItem('sg_msbk')}catch(e){}}
function b93Login(after){try{localStorage.setItem('sg_bk',after||'save');var p=localStorage.getItem('sg_ms');localStorage.setItem('sg_ms_prev',p===null?'':p)}catch(e){}MSSC=B93SC;msLogin()}
function b93Tok(){var t=b93T();if(!t)return Promise.reject(new Error('signin'));if(t.at&&t.exp>Date.now())return Promise.resolve(t.at);if(!t.rt)return Promise.reject(new Error('signin'));
 return fetch(MSAUTH+'token',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:'client_id='+MSC+'&grant_type=refresh_token&refresh_token='+encodeURIComponent(t.rt)+'&scope='+encodeURIComponent(B93SC)})
  .then(function(r){return r.json()}).then(function(j){if(!j.access_token)throw new Error('signin');t.at=j.access_token;t.exp=Date.now()+(j.expires_in-120)*1000;if(j.refresh_token)t.rt=j.refresh_token;b93TS(t);return t.at})}
function b93Data(){return JSON.stringify({app:'sahasranama-guru',kind:'progress',date:new Date().toDateString(),at:Date.now(),S:S,lec:(typeof LEC!=='undefined'&&LEC.length)?LEC:undefined,slk:(typeof SLK!=='undefined'&&SLK.length)?SLK.map(function(x){return myClean(x,1)}):undefined})}
function b93Url(x){return 'https://graph.microsoft.com/v1.0/me/drive/special/approot:/'+B93F+x}
function b93Save(quiet){if(BK93.busy)return;BK93.busy=true;if(!quiet){BK93.msg='Backing up…';render()}
 b93Tok().then(function(at){return fetch(b93Url(':/content'),{method:'PUT',headers:{Authorization:'Bearer '+at,'Content-Type':'application/json'},body:b93Data()})})
  .then(function(r){if(!r.ok)throw new Error('OneDrive said '+r.status);S.b93bk=Date.now();sv();BK93.busy=false;if(!quiet){BK93.msg='✓ Backed up to your OneDrive.';render()}})
  .catch(function(e){BK93.busy=false;if(quiet)return;if(String(e.message)==='signin'){BK93.msg='Microsoft asks you to sign in again (once a day). Tap the button below.';var t=b93T();if(t){t.at='';t.rt='';b93TS(t)}}else BK93.msg='Could not back up: '+String(e.message||e);render()})}
function b93Load(){BK93.busy=true;BK93.msg='Looking for your copy…';render();
 b93Tok().then(function(at){return fetch(b93Url('?select=id,lastModifiedDateTime,size,@microsoft.graph.downloadUrl'),{headers:{Authorization:'Bearer '+at}})})
  .then(function(r){if(r.status===404)throw new Error('none');if(!r.ok)throw new Error('OneDrive said '+r.status);return r.json()}).then(function(j){return fetch(j['@microsoft.graph.downloadUrl']).then(function(r){return r.json()})})
  .then(function(d){BK93.busy=false;if(d&&d.S&&Array.isArray(d.S.learned)){BKP=d;BKL=d.lec||null;BKS=d.slk||null;BK93.msg='';BKMSG=''}else BK93.msg='The copy in OneDrive could not be read.';render()})
  .catch(function(e){BK93.busy=false;var m=String(e.message||e);BK93.msg=m==='none'?'No backup in your OneDrive yet. Tap Back up now first.':m==='signin'?'Microsoft asks you to sign in again (once a day). Tap the button below.':'Could not restore: '+m;render()})}
function b93Ago(t){if(!t)return 'never';var m=Math.round((Date.now()-t)/6e4);return m<2?'just now':m<60?m+' min ago':m<1440?Math.round(m/60)+' h ago':new Date(t).toDateString()}
function b93BkCard(){var t=b93T(),live=t&&(t.rt||(t.at&&t.exp>Date.now()));
 var h='<div class="card b93bk"><h2 style="margin-top:0">☁️ Back up with your Microsoft account</h2>';
 if(!t)h+='<div class="mute">Optional. Sign in once and your progress is copied to your own OneDrive (a private app folder). On a new phone, sign in and restore.</div><button class="btn b93ms" data-b93b="in"'+(BK93.busy?' disabled':'')+'>Sign in with Microsoft to back up</button>';
 else h+='<div class="b93who">Signed in as <b>'+oEsc(t.name||t.mail||'Microsoft account')+'</b>'+(t.mail&&t.name?'<small>'+oEsc(t.mail)+'</small>':'')+'</div><div class="mute" style="font-size:.86rem">Last backup: '+b93Ago(S.b93bk)+(S.b93auto!=='0'?' · backs up by itself each day you practise':'')+'</div>'
  +'<div class="chips" style="margin-top:10px">'+(live?'<button class="chip" data-b93b="save">☁️ Back up now</button><button class="chip" data-b93b="load">⤓ Restore from OneDrive</button>':'<button class="chip" data-b93b="in">Sign in again to back up</button><button class="chip" data-b93b="inload">Sign in and restore</button>')+'</div>'
  +'<div class="chips" style="margin-top:6px"><button class="chip" data-b93b="auto" aria-pressed="'+(S.b93auto!=='0')+'">Back up by itself</button><button class="chip" data-b93b="out">Sign out</button></div>';
 if(BK93.msg)h+='<div class="psh-m" style="margin-top:8px">'+oEsc(BK93.msg)+'</div>';
 return h+'<div class="mute" style="font-size:.78rem;margin-top:8px">Only this app can see its folder. Microsoft asks for a fresh sign-in about once a day.</div></div>'}
var _bk593=bkCard;bkCard=function(){var h=_bk593.apply(this,arguments);if(BKP)return h;return b93BkCard()+h.replace('💾 Keep your progress safe','💾 Or save a file')};
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-b93b]');if(!b)return;e.preventDefault();e.stopPropagation();var a=b.dataset.b93b;
 if(a==='in')b93Login('save');else if(a==='inload')b93Login('load');else if(a==='save')b93Save();else if(a==='load')b93Load();
 else if(a==='auto'){S.b93auto=S.b93auto==='0'?'1':'0';sv();render()}else if(a==='out'){b93TS(null);BK93.msg='Signed out. Your OneDrive copy stays.';render()}},true);
/* coming back from Microsoft: keep the Swamy's-classes sign-in as it was, go to Back up, do what was asked */
var _stu593=stuAfterSignIn;stuAfterSignIn=function(){var f=null;try{f=localStorage.getItem('sg_bk')}catch(e){}if(!f)return _stu593.apply(this,arguments);
 try{localStorage.removeItem('sg_bk');var t=msTok()||{};b93TS({at:t.at,exp:t.exp,rt:t.rt,name:t.name,mail:t.mail});var p=localStorage.getItem('sg_ms_prev');localStorage.removeItem('sg_ms_prev');if(p)localStorage.setItem('sg_ms',p);else localStorage.removeItem('sg_ms')}catch(e){}
 MSSC='openid profile offline_access User.Read Files.Read.All';OWNP=null;HT='me';HMS='bk';view='home';BK93.msg='';render(1);if(f==='load')b93Load();else b93Save()};
/* back up by itself: once a day, after practice, when the app goes to the background */
document.addEventListener('visibilitychange',function(){try{if(document.visibilityState!=='hidden'||S.b93auto==='0'||!b93T())return;if(S.b93bk&&Date.now()-S.b93bk<20*36e5)return;var ds=S.days||[];if(ds.indexOf(tdy())<0)return;b93Save(1)}catch(e){}});

/* ---- (7) Today's name as a phone reminder (nāma smaraṇam) ---- */
function b93Tdn(off){try{var o=TDNOFF;TDNOFF=(o||0)+off;var x=tdnPick();TDNOFF=o;if(!x)return null;var w=x[1],lg=tdnLg(),m=lg===1?(w[3]||w[2]):lg===2?(w[4]||w[2]):w[2],d=new Date();d.setDate(d.getDate()+off);
 var nm=(typeof iastOf==='function'?iastOf(w[0]):'')||w[1];nm=nm.charAt(0).toUpperCase()+nm.slice(1);
 return {d:d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2),t:'🪷 Today’s name · '+nm,b:m+' · say it once with love 🙏 (verse '+x[0]+')'}}catch(e){return null}}
var _ps593=pshState;pshState=function(){var st=_ps593.apply(this,arguments);try{if(!S.tdnOff)st.tdn=[b93Tdn(0),b93Tdn(1)].filter(Boolean)}catch(e){}return st};
var _pp593=pshP;pshP=function(){var p=_pp593.apply(this,arguments);if(p.tdn===undefined)p.tdn=0;if(!p.tn)p.tn='12:00';return p};
var _pc593=pshCard;pshCard=function(){var h=_pc593.apply(this,arguments),p=pshP();if(!(p.on&&PSH.sub))return h;var on=p.tdn===1;
 var row='<button class="psh-r" data-b93r="tdn" aria-pressed="'+on+'"><span><b>🪷 Today’s name</b><small>Nāma smaraṇam: the day’s name and its meaning, once a day</small></span><i class="psh-sw'+(on?' on':'')+'"></i></button>'
  +(on?'<div class="psh-tm"><label>🪷 Today’s name at<input type="time" data-pshtm="tn" value="'+(p.tn||'12:00')+'"></label></div>':'');
 h=h.replace('<div class="psh-b">',row+'<div class="psh-b">');return h.replace('<button class="chip" data-act="pshtest">Send a test</button>','<button class="chip" data-act="pshtest">Send a test</button><button class="chip" data-b93r="test">🪷 Test Today’s name</button>')};
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-b93r]');if(!b)return;e.preventDefault();e.stopPropagation();var a=b.dataset.b93r,p=pshP();
 if(a==='tdn'){p.tdn=p.tdn===1?0:1;sv();render();pshSync(1)}
 else if(a==='test'){PSH.msg='Sending Today’s name…';render();pshPost('test',{kind:'tdn'}).then(function(){PSH.msg='✓ Sent. Today’s name should arrive in a few seconds.';render()}).catch(function(e){PSH.msg=String(e.message||e);render()})}},true);

/* ---- after each render ---- */
var _r593=render;render=function(){var r=_r593.apply(this,arguments);try{b93Strip()}catch(e){}return r};

(function(){var A={
 'Daśāvatāra & devotees':['దశావతారాలు, భక్తులు','दशावतार और भक्त'],'10 avatāras · Āḻvārs and ācāryas':['10 అవతారాలు · ఆళ్వార్లు, ఆచార్యులు','10 अवतार · आळ्वार और आचार्य'],
 '10 avatāras':['10 అవతారాలు','10 अवतार'],'Devotees & teachers':['భక్తులు, గురువులు','भक्त और गुरु'],'Why it matters:':['ఎందుకు ముఖ్యం:','क्यों महत्वपूर्ण:'],
 'Hear His name in the Sahasranāmam':['సహస్రనామంలో ఆయన నామం వినండి','सहस्रनाम में उनका नाम सुनें'],'Draft · for Swamy':['డ్రాఫ్ట్ · స్వామి కోసం','ड्राफ़्ट · स्वामी के लिए'],
 '☁️ Back up with your Microsoft account':['☁️ మీ Microsoft ఖాతాతో బ్యాకప్','☁️ अपने Microsoft खाते से बैकअप'],'☁️ Back up now':['☁️ ఇప్పుడు బ్యాకప్','☁️ अभी बैकअप'],
 '⤓ Restore from OneDrive':['⤓ OneDrive నుండి తిరిగి తెచ్చుకోండి','⤓ OneDrive से वापस लाएँ'],'Sign in with Microsoft to back up':['బ్యాకప్ కోసం Microsoft తో సైన్ ఇన్','बैकअप के लिए Microsoft से साइन इन'],
 '💾 Or save a file':['💾 లేదా ఫైల్‌గా సేవ్ చేయండి','💾 या फ़ाइल सेव करें'],'🪷 Today’s name':['🪷 నేటి నామం','🪷 आज का नाम'],'🪷 Test Today’s name':['🪷 నేటి నామం పరీక్ష','🪷 आज का नाम टेस्ट']};
 for(var k in A)if(!UIT.hasOwnProperty(k))UIT[k]=A[k]})();

(function(){var st=document.createElement('style');st.id='b593';st.textContent=
 '#npbar.b93sw,#fcbar.b93sw{transition:none!important}'+
 '#npbar.b93in,#fcbar.b93in{animation:b93in .35s ease-out}@keyframes b93in{from{opacity:0;transform:scale(.6)}to{opacity:1;transform:none}}'+
 '#app .b93ric{overflow:hidden;padding:0}#app .b93ric img{width:100%;height:100%;object-fit:cover;border-radius:50%}'+
 '#app .b93tabs{display:flex;gap:8px;margin:2px 0 10px}#app .b93tabs button{flex:1;min-height:42px;border-radius:12px;border:1.5px solid #e2c98c;background:#fffdf6;font:700 14.5px system-ui;color:#5a4320}'+
 '#app .b93tabs button[aria-pressed=true]{background:#0f6b6b;border-color:#0f6b6b;color:#fff}'+
 '#app .b93li{gap:12px!important}#app .b93th{width:84px;height:60px;border-radius:12px;overflow:hidden;flex:none;background:#f3e3bd;display:grid;place-items:center}#app .b93th img{width:100%;height:100%;object-fit:cover}#app .b93th.b93em{font-size:30px}'+
 '#app .b93big{width:100%;aspect-ratio:16/9;border-radius:18px;overflow:hidden;margin:2px 0 12px;background:#f3e3bd}#app .b93big img{width:100%;height:100%;object-fit:cover;display:block}#app .b93bigem{display:grid;place-items:center;font-size:84px;aspect-ratio:2.4/1}'+
 '#app .b93cd .b85k{display:block;color:#8a6a2a;font-size:12.5px;margin-bottom:6px}#app .b93p{font-size:1.05rem;line-height:1.55;margin:0 0 10px}'+
 '#app .b93why{background:#fff4da;border-radius:12px;padding:10px 12px;font-size:.98rem;line-height:1.45}'+
 '#app .b93nm{display:flex;align-items:center;gap:10px;width:100%;margin-top:12px;background:#0f6b6b!important;color:#fff;border:0;border-radius:14px;padding:10px 12px;text-align:left}#app .b93nm i{font-style:normal;width:36px;height:36px;border-radius:50%;background:#f2c14e;color:#3a2410;display:grid;place-items:center;font-weight:700;flex:none}#app .b93nm b{display:block;font-size:15px}#app .b93nm small{color:#d9efe9!important;font-size:12.5px}#app .b93nm b{color:#fff!important}'+
 '#app .b93nav{display:flex;justify-content:space-between;margin-top:12px}#app .b93nav button{border:0!important;background:none!important;box-shadow:none!important;min-height:0;color:#0f6b6b;font:700 15px system-ui;padding:8px 2px}'+
 '#app .b93seg{display:flex;gap:6px;margin:4px 0 10px}#app .b93seg button{flex:1;min-height:40px;border-radius:12px;border:1.5px solid #e2c98c;background:#fffdf6;font:700 13.5px system-ui;color:#5a4320;padding:4px 6px}#app .b93seg button[aria-pressed=true]{background:#0f6b6b;border-color:#0f6b6b;color:#fff}'+
 '#app .b93hear{display:block;margin:0 auto 10px;border:0;background:#0f6b6b;color:#fff;border-radius:99px;padding:9px 18px;font:700 15px system-ui}'+
 '#app .b93wc{display:flex;gap:12px;align-items:center;background:#fffdf6;border:1.5px solid #ecd9ae;border-radius:16px;padding:10px;margin-bottom:10px}#app .b93wp{width:92px;height:92px;border-radius:14px;overflow:hidden;flex:none;background:#f3e3bd}#app .b93wp img{width:100%;height:100%;object-fit:cover}'+
 '#app .b93wc b{display:block;font-size:1.05rem;color:#7a2a14;margin-bottom:3px}#app .b93wc small{display:block;font-size:.95rem;line-height:1.4;color:#3d3020}'+
 '#app .b93more{justify-content:center;text-align:center}#app .b93more b{color:#0f6b6b}'+
 '#app .b93fr{background:#fff4da;line-height:1.5}#app .b93fr small{display:block;color:#8a6a2a;margin-top:6px}'+
 '#app .b93pv b{display:block}#app .b93pv small{color:#6f5d45}#app .b93days{display:flex;gap:5px}#app .b93days button{width:36px;height:36px;border-radius:50%;border:1.5px solid #e2c98c;background:#fff;font:700 13px system-ui;color:#7a5a20}#app .b93days button[aria-pressed=true]{background:#0f6b6b;color:#fff;border-color:#0f6b6b}'+
 '#app .b93mks{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}#app .b93mk{background:#7a1f2b!important;color:#ffe9a8!important;border-color:#7a1f2b!important}#app .b93mk.on{background:#e7f2ee!important;color:#0f6b6b!important;border-color:#bcd9cf!important}'+
 '#app .b93ps{display:flex;align-items:center;gap:8px;margin:10px 0;background:linear-gradient(135deg,#fff7e6,#fbe9c4);border:1.5px solid #e2bd6a;border-radius:18px;padding:8px 8px 8px 10px}'+
 '#app .b93pt{flex:1;display:flex;align-items:center;gap:10px;border:0;background:none;text-align:left;padding:0;min-width:0}#app .b93pi{width:42px;height:42px;border-radius:50%;background:#fff;border:1.5px solid #e2bd6a;display:grid;place-items:center;font-size:20px;flex:none}'+
 '#app .b93pt b{display:block;font-size:15px;color:#5a2a10}#app .b93pt small{color:#7b6a55;font-size:12.5px}#app .b93pp{width:46px;height:46px;border-radius:50%;border:0;background:#0f6b6b;color:#fff;font-size:17px;flex:none}'+
 '#app .b93bk .b93ms{width:100%;margin-top:10px;background:#2f2f2f!important;color:#fff!important}#app .b93who{margin:4px 0}#app .b93who small{display:block;color:#7b6a55}';
 document.head.appendChild(st)})();
