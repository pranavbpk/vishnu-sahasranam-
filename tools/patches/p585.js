/* b585 (owner, 12 Dec 2026 evening). See tools/patches/p585.py for the list.
   1 Home: the owner-only "Look A/B" switches (Slim rows / Tiles, Circles / Lamps) leave the screens; they live in You › Language & display.
   2 Day card: "More about Him ›" opens a short sheet: who He is, did you know, His name in the Sahasranāmam, prayer for the day. DRAFT for Swamy.
   3 Learn: Daśāvatāra (10 cards) + Great devotees & teachers (6 cards); Today: one "Did you know" line. Each can be hidden (Hide on the section, or You › Language & display).
   5 My progress side window fits (was cut on the right).
   6 Read aloud: one half-line per row (2 words or more), one size for the whole verse. Old flow in settings.
   7 Small pieces play from their own short files (audio/v2/pc/), so a piece can never run on into the next word. */

/* ---- 1: no Look A/B switch on the screens ---- */
uiAB=function(){return ''};

/* ---- 2: day card details (DRAFT for Swamy) ---- */
var B85WD=[
 {who:'Lord Vishnu resting on Ādiśeṣa at Śrīraṅgam, the first of the 108 Divya Deśams.',dk:'Śrīraṅgam is called “Vaikuṇṭha on earth”. Śrī Rāmānuja lived and taught there.',v:38,nm:'Padmanābhaḥ',nmm:'A lotus grows from His navel'},
 {who:'Lord Vishnu as Śrī Rāma, the king who always kept dharma.',dk:'Lord Śiva tells Pārvatī that saying “Śrī Rāma Rāma Rāmeti” is equal to all 1000 names.',v:43,nm:'Rāmaḥ',nmm:'Gives joy; came as Rāma'},
 {who:'Lord Vishnu as Nṛsiṁha, half man and half lion, who came to protect the child Prahlāda. Lakṣmī sits with Him and makes Him calm.',dk:'He came out of a pillar, to show that the Lord is everywhere.',v:3,nm:'Nārasiṁhavapuḥ',nmm:'Took the form of Narasiṁha'},
 {who:'Lord Vishnu as Śrī Kṛṣṇa, who taught the Bhagavad Gītā to Arjuna.',dk:'Kṛṣṇa was there when Bhīṣma taught the Sahasranāmam to Yudhiṣṭhira.',v:7,nm:'Kṛṣṇaḥ',nmm:'Dark and beautiful; full of bliss'},
 {who:'Lord Vishnu with a horse’s face, the Lord of knowledge, who brought the Vedas back.',dk:'Children pray to Hayagrīva before they study. Śrī Vedānta Deśika was His great devotee.',v:14,nm:'Vedaḥ',nmm:'Is the Veda itself'},
 {who:'Śrī Mahālakṣmī, the Divine Mother, always with Lord Vishnu. We go to the Lord through Her.',dk:'She lives on His chest, at the Śrīvatsa mark.',v:39,nm:'Lakṣmīvān',nmm:'Lakṣmī is always with Him'},
 {who:'Lord Vishnu on the seven hills of Tirumala, who came to help people in this age.',dk:'Annamācārya sang thousands of songs for Him.',v:20,nm:'Śrīnivāsaḥ',nmm:'Lakṣmī lives in His heart'}];
var B85SK={eka:'Ekādaśī comes twice a month. Many people fast and chant the Sahasranāmam.',dva:'On Dvādaśī the Ekādaśī fast is gently ended after prayer.',shr:'Śravaṇam is the star of Lord Vishnu (Tiruvoṇam).',vek:'On this day the north gate (Vaikuṇṭha Dvāram) of Vishnu temples is opened.',ram:'Śrī Rāma was born on Navamī in the month of Caitra.',jan:'Śrī Kṛṣṇa was born at midnight on Aṣṭamī, in a prison in Mathurā.',nar:'Nṛsiṁha came at dusk, to protect Prahlāda.'};
function b85On(k){return S['b85'+k]!=='0'}
function b85DayCard(h){if(!b85On('dd'))return h;return h.replace(/(<div class="b83act">)/,'$1<button class="b83b b85more" data-b85="day">More about Him ›</button>')}
var _cd585=b83Card;b83Card=function(){return b85DayCard(_cd585.apply(this,arguments))};
function b85El(){var d=document.getElementById('b85sh');if(!d){d=document.createElement('div');d.id='b85sh';document.body.appendChild(d)}return d}
function b85Open(html,lbl){var d=b85El();d.innerHTML='<div class="b85bg" data-b85="x"></div><div class="b85s" role="dialog" aria-label="'+lbl+'"><div class="b85hd"></div><button class="b85x" data-b85="x" aria-label="Close">✕</button>'+html+'</div>';d.classList.add('on');var s=d.querySelector('.b85s');if(s)s.scrollTop=0}
function b85Close(){var d=document.getElementById('b85sh');if(d)d.classList.remove('on')}
function b85Name(v,nm,m){return '<div class="b85nm"><small>His name in the Sahasranāmam</small><b>'+nm+'</b><span>'+m+'</span><button data-b85="verse" data-v="'+v+'">▶ Verse '+v+'</button></div>'}
function b85DaySheet(){var T=b83Today(),w=T.w,i=new Date().getDay(),x=B85WD[i],sc=(S.lang==='te'||S.scr==='te')?w.te:w.dv;
 if(T.sp&&B83SK[T.sp.k]){var k=B83SK[T.sp.k];return '<span class="b85im" style="background-image:url(\'art/sty/lord/vai.webp\')"></span><small class="b85k">🪔 Special day</small><h3>'+k.t+'</h3><p class="b85p">'+k.s+'</p><div class="b85dk"><small>💡 Did you know?</small>'+(B85SK[T.sp.k]||'')+'</div><div class="b85pr"><small>🙏 Prayer for today</small><i>Swamy’s prayer will go here.</i></div><em class="b85dr">Draft · for Swamy</em>'}
 return '<span class="b85im" style="background-image:url(\''+w.img+'\')"></span><small class="b85k">'+T.wd+'’s form</small><h3>'+w.f+'</h3><div class="b85sc">'+sc+'</div><p class="b85p">'+x.who+'</p><div class="b85dk"><small>💡 Did you know?</small>'+x.dk+'</div>'+b85Name(x.v,x.nm,x.nmm)
  +'<div class="b85pr"><small>🙏 Prayer for today</small><b>'+w.nm+'</b><i>Swamy’s prayer for '+T.wd+' will go here.</i></div><button class="b85go" data-b85="chant">📿 Chant Sahasranāmam</button><em class="b85dr">Draft · for Swamy</em>'}

/* ---- 3: Daśāvatāra, devotees & teachers, Did you know ---- */
var B85DV=[
 {i:'🐟',t:'Matsya',e:'The fish',s:'He came as a big fish and saved the Vedas and good King Satyavrata from a great flood.',v:40,nm:'Rohitaḥ',m:'Took the form of the red fish'},
 {i:'🐢',t:'Kūrma',e:'The turtle',s:'He held the mountain on His back when the gods and demons churned the ocean of milk. Lakṣmī came out of that ocean.'},
 {i:'🐗',t:'Varāha',e:'The boar',s:'He dived into the deep waters and lifted Mother Earth back up on His tusks.',v:11,nm:'Vṛṣākapiḥ',m:'Lifted the earth as the Boar'},
 {i:'🦁',t:'Nṛsiṁha',e:'Half man, half lion',s:'He came out of a pillar to protect the child Prahlāda, who never stopped saying Nārāyaṇa.',v:3,nm:'Nārasiṁhavapuḥ',m:'Took the form of Narasiṁha'},
 {i:'☂️',t:'Vāmana',e:'The small boy',s:'He asked King Bali for three steps of land, then grew huge and covered the worlds in those steps.',v:17,nm:'Vāmanaḥ',m:'Came as the small boy Vāmana'},
 {i:'🪓',t:'Paraśurāma',e:'Rāma with the axe',s:'A sage-warrior who stopped kings who were hurting people.'},
 {i:'🏹',t:'Śrī Rāma',e:'The perfect king',s:'Son of Daśaratha, husband of Sītā. He always kept His word and protected everyone who came to Him.',v:43,nm:'Rāmaḥ',m:'Gives joy; came as Rāma'},
 {i:'🌾',t:'Balarāma',e:'Kṛṣṇa’s elder brother',s:'Very strong, he carried a plough. He was Ādiśeṣa come to serve the Lord.',v:60,nm:'Halāyudhaḥ',m:'Holds the plough (as Balarāma)'},
 {i:'🪈',t:'Śrī Kṛṣṇa',e:'The cowherd boy',s:'He played the flute, lifted the Govardhana hill and taught the Bhagavad Gītā.',v:59,nm:'Kṛṣṇaḥ',m:'Dark and beautiful; Kṛṣṇa'},
 {i:'🐎',t:'Kalki',e:'Still to come',s:'At the end of this age He will come on a white horse and bring back dharma.'}];
var B85AC=[
 {i:'🌳',t:'Nammāḻvār',e:'Chief of the Āḻvārs',s:'One of the 12 Āḻvārs, the saint-poets of Vishnu. His Tamil songs are called the Tamil Veda.'},
 {i:'🌸',t:'Āṇḍāḷ',e:'The Āḻvār who was a girl',s:'She sang the Tiruppāvai, 30 songs sung every morning in the month of Mārgaḻi.'},
 {i:'🪷',t:'Śrī Rāmānuja',e:'The great teacher',s:'He taught that everyone can reach the Lord through surrender, and shared the sacred mantra with all people.'},
 {i:'📜',t:'Parāśara Bhaṭṭar',e:'Explained the 1000 names',s:'A great teacher at Śrīraṅgam who explained every name of the Sahasranāmam.'},
 {i:'🐎',t:'Vedānta Deśika',e:'Poet and teacher',s:'A great poet and teacher, devoted to Lord Hayagrīva, the Lord of knowledge.'},
 {i:'🎶',t:'Annamācārya',e:'Singer of Tirumala',s:'He sang thousands of songs for Lord Veṅkaṭeśa of Tirumala.'}];
var B85DK=['The Sahasranāmam comes from the Mahābhārata. Bhīṣma taught it to Yudhiṣṭhira.',
 'The 1000 names are in 108 verses.','“Viṣṇu” means the One who is everywhere.','“Nārāyaṇa” means the One in whom all beings rest.',
 'Garuḍa carries Lord Vishnu, and Ādiśeṣa is His bed.','There are 108 Divya Deśams, the holy temples sung by the Āḻvārs.',
 'Ekādaśī comes twice a month and is dear to Lord Vishnu.','Āṇḍāḷ’s Tiruppāvai is sung every morning in the month of Mārgaḻi.',
 'Śrī Mahālakṣmī lives on Lord Vishnu’s chest, at the Śrīvatsa mark.','Children pray to Lord Hayagrīva for learning.',
 'Saying “Śrī Rāma Rāma Rāmeti” is said to equal all 1000 names.','Vishnu came ten times as the Daśāvatāra to protect dharma.'];
function b85Dk(){var d=new Date(),k=Math.floor((d-new Date(d.getFullYear(),0,0))/864e5);return B85DK[k%B85DK.length]}
function b85Row(L,key,title,sub){return '<div class="hh">'+title+'</div><div class="b85sec"><div class="b85sub"><span>'+sub+'</span><button class="b85hide" data-b85="hide" data-v="'+key+'">Hide</button></div><div class="b85cards">'
 +L.map(function(c,i){return '<button class="b85c" data-b85="card" data-v="'+key+':'+i+'"><span class="b85ci">'+c.i+'</span><b>'+(key==='dv'?(i+1)+' · ':'')+c.t+'</b><small>'+c.e+'</small></button>'}).join('')+'</div></div>'}
function b85Lib(h){var add='';if(b85On('dv'))add+=b85Row(B85DV,'dv','DAŚĀVATĀRA','Vishnu came ten times to help. Tap a card.');if(b85On('ac'))add+=b85Row(B85AC,'ac','DEVOTEES & TEACHERS','Saints and teachers of our tradition.');if(!add)return h;
 add+='<div class="b85drl">Draft · for Swamy</div>';var i=h.indexOf('<div class="hh">GO DEEPER');if(i<0)i=h.indexOf('<details class="lsoon');if(i<0)return h;return h.slice(0,i)+add+h.slice(i)}
function b85CardSheet(key,i){var c=(key==='dv'?B85DV:B85AC)[i];if(!c)return '';var L=key==='dv'?B85DV:B85AC,pv=i>0?i-1:L.length-1,nx=(i+1)%L.length;
 return '<div class="b85big">'+c.i+'</div><small class="b85k">'+(key==='dv'?'Daśāvatāra · '+(i+1)+' of 10':'Devotees & teachers')+'</small><h3>'+c.t+'</h3><div class="b85sc">'+c.e+'</div><p class="b85p">'+c.s+'</p>'+(c.v?b85Name(c.v,c.nm,c.m):'')
  +'<div class="b85nav"><button data-b85="card" data-v="'+key+':'+pv+'">‹ '+L[pv].t+'</button><button data-b85="card" data-v="'+key+':'+nx+'">'+L[nx].t+' ›</button></div><em class="b85dr">Draft · for Swamy</em>'}
var _hm585=home;home=function(){var h=_hm585.apply(this,arguments);try{if(nf83()&&view==='home'&&!HMS&&!LP&&!OWNP){if(HT==='lib')h=b85Lib(h);
 else if(HT==='today'&&b85On('dk')&&h.indexOf('id="b85dk"')<0){var dk='<div class="b85tdk" id="b85dk"><span>💡</span><p><b>Did you know?</b> '+b85Dk()+'</p><button data-b85="hide" data-v="dk" aria-label="Hide Did you know">✕</button></div>';h=h.indexOf('id="b83day"')>=0?b83After(h,'b83day',dk):b83After(h,'tcard',dk)}}}catch(e){}return h};
function b85Place(){var a=document.getElementById('b83day')||document.querySelector('#app .tcard'),d=document.getElementById('b85dk');if(a&&d&&a.nextElementSibling!==d)a.insertAdjacentElement('afterend',d)}
var B85NM={dv:'Daśāvatāra cards',ac:'Devotees & teachers cards',dk:'Did you know',dd:'More about Him'};
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-b85]');if(!b)return;e.preventDefault();e.stopPropagation();var a=b.dataset.b85,v=b.dataset.v;
 if(a==='x'){b85Close();return}
 if(a==='day'){b85Open(b85DaySheet(),'More about today’s form');return}
 if(a==='card'){var p=v.split(':');b85Open(b85CardSheet(p[0],+p[1]),'Card');return}
 if(a==='chant'){b85Close();var t=document.querySelector('#b83day [data-act="lpopen"]');if(t)t.click();return}
 if(a==='verse'){b85Close();JVV=+v;JSR=false;render();try{jumpPlay()}catch(x){}return}
 if(a==='hide'){S['b85'+v]='0';sv();render();try{b84Toast((B85NM[v]||'Section')+' hidden. Turn it on in You › Language &amp; display.',0);var t2=document.getElementById('b84t');if(t2){t2.querySelector('span').insertAdjacentHTML('afterend','<button data-b85="unhide" data-v="'+v+'">Undo</button>')}}catch(x){}return}
 if(a==='unhide'){S['b85'+v]='1';sv();render();try{b84TClose()}catch(x){}return}
 if(a==='set'){S['b85'+b.dataset.k]=v;sv();render();return}
 if(a==='ral'){S.ral=v;sv();render();try{pdFit()}catch(x){}return}},true);

/* ---- settings rows ---- */
var _st585=stnItems;stnItems=function(){var I=_st585.apply(this,arguments);
 var ch=function(k){var on=S['b85'+k]!=='0';return '<button class="b85tg" role="switch" data-b85="set" data-k="'+k+'" data-v="'+(on?'0':'1')+'" aria-checked="'+on+'"><i></i>'+(on?'On':'Off')+'</button>'};
 var oo=0;
 I.push(['b85x','🪔','Cards: Daśāvatāra & more','<div class="mute" style="font-size:.8rem;margin:0 0 4px">Drafts for Swamy. Hide any you don’t need.</div>'
  +'<div class="b85srow"><span>Daśāvatāra (Learn)</span>'+ch('dv')+'</div><div class="b85srow"><span>Devotees & teachers (Learn)</span>'+ch('ac')+'</div><div class="b85srow"><span>Did you know (Today)</span>'+ch('dk')+'</div><div class="b85srow"><span>More about Him (day card)</span>'+ch('dd')+'</div>']);
 var ab=function(key,la,lb){var v=S[key]||'a';return '<div class="chips"><button class="chip" data-act="uiab" data-v="'+key+':a" aria-pressed="'+(v==='a')+'">A · '+la+'</button><button class="chip" data-act="uiab" data-v="'+key+':b" aria-pressed="'+(v==='b')+'">B · '+lb+'</button></div>'};
 if(OWN)I.push(['b85ab','🎛️','Looks (owner only)','<div class="b85srow"><span>Today’s practice</span>'+ab('uiTd','Slim rows','Tiles')+'</div><div class="b85srow"><span>My journey</span>'+ab('uiJr','Circles','Lamps')+'</div>']);
 var r=S.ral==='f'?'f':'r';
 I.push(['ral','📏','Read aloud lines','<div class="chips"><button class="chip" data-b85="ral" data-v="r" aria-pressed="'+(r==='r')+'">Half a line per row ★</button><button class="chip" data-b85="ral" data-v="f" aria-pressed="'+(r==='f')+'">Fill each row (before)</button></div><div class="mute" style="font-size:.8rem;margin-top:2px">Half a line per row: 2 words or more on each row, the same size for the whole verse.</div>']);
 return I};

/* ---- 6: read aloud, half a line per row ---- */
function b85Ra(){if(S.ral==='f')return;document.querySelectorAll('.rpsheet .rpverse .prb').forEach(function(b){if(b.closest('.recg,.dvsh,.dmsh'))return;var rv=b.closest('.rpverse'),fd=rv.classList.contains('s0')?'l2':rv.classList.contains('s1')?'l1':'';
 [false,true].forEach(function(fa){var ps=[].filter.call(b.querySelectorAll('.ln .pd'),function(e){var l=e.closest('.ln');return !!(fd&&l&&l.classList.contains(fd))===fa});if(!ps.length)return;
  ps.forEach(function(e){e.classList.remove('b85w');e.classList.add('b85r')});
  var f0=parseFloat(getComputedStyle(ps[0]).fontSize)||22,r=1;ps.forEach(function(e){var w=e.clientWidth,sw=e.scrollWidth;if(w&&sw>w)r=Math.min(r,w/sw*0.98)});if(r>=1)return;
  var fmin=Math.max(15,f0*0.74),f=Math.max(fmin,f0*r);ps.forEach(function(e){e.style.setProperty('font-size',f.toFixed(1)+'px','important')});
  ps.forEach(function(e){if(e.scrollWidth>e.clientWidth+1)e.classList.add('b85w')})})})}
var _raf585=raFit;raFit=function(){var r=_raf585.apply(this,arguments);try{b85Ra()}catch(e){}return r};
function b85Cls(){document.documentElement.classList.toggle('b85ra',S.ral!=='f')}

/* ---- 7: small pieces from their own files ---- */
var B85PC=null;fetch('audio/v2/pc/pieces.json').then(function(r){return r.ok?r.json():null}).then(function(j){B85PC=j}).catch(function(){});
function b85PcUrl(n,sg){if(!B85PC||TRK!=='vsn'||+n>108||sg<5||sg>8||!B85PC[n])return '';return 'audio/v2/pc/v'+('00'+n).slice(-3)+'abcd'.charAt(sg-5)+'.m4a'}
function segBL(sg){return RP.pcf?[0,null]:segB(sg)}

var _r585=render;render=function(){try{b85Cls()}catch(e){}var r=_r585.apply(this,arguments);try{if(nf83())b85Place()}catch(e){}return r};
b85Cls();
