/* b583 (owner, 12 Dec 2026): Dec 12 ideas behind ONE switch (S.nf83: '0' = off, anything else = on).
   Off = the app works exactly like build 582 (benchmark-3-build582). Nothing here changes saved progress;
   it only reads S.days / S.pace / S.learned, and writes S.pace (same as the old Verses a day chips),
   S.b83cel (day the lamp was shown) and S.nf83 (the switch).
   1 Verses-a-day picker (replaces the old popen sheet while on)
   2 Today's circle fills with today's steps (week strip on Today, layout D)
   3 Streak lamp, once a day after the day's practice, closes by itself
   4 Day card under Today's practice: a Vishnu form for each weekday; Śrī Vaiṣṇava special days take over
   5 Hidden tradition labels (TRAD): everything now is 'sv' (Śrī Vaiṣṇava, Rāmānuja); room for others later */
function nf83(){return S.nf83!=='0'}

/* ---- 5: tradition labels (hidden) ---- */
var TRAD={sv:'Śrī Vaiṣṇava (Rāmānuja)',adv:'Śaṅkara (Advaita)',mad:'Mādhva'};
var MTRAD='sv'; /* all current meanings in M are Śrī Vaiṣṇava drafts for Swamy's review */
function tradOf(x){return (x&&x.tr)||'sv'}

/* ---- 4: day card ---- */
/* Weekday Vishnu forms: DRAFT for Swamy to confirm. Index = getDay() (0 = Sunday). */
var B83WD=[
 {f:'Śrī Raṅganātha',dv:'श्री रङ्गनाथ',te:'శ్రీ రంగనాథ',nm:'Om Śrī Raṅganāthāya namaḥ',img:'art/sty/lord/ana.webp',tr:'sv'},
 {f:'Śrī Rāma',dv:'श्री राम',te:'శ్రీ రామ',nm:'Om Śrī Rāmāya namaḥ',img:'art/sty/lord/vai.webp',tr:'sv'},
 {f:'Śrī Lakṣmī Nṛsiṁha',dv:'श्री लक्ष्मीनृसिंह',te:'శ్రీ లక్ష్మీనృసింహ',nm:'Om Śrī Lakṣmī Nṛsiṁhāya namaḥ',img:'art/sty/lord/vai.webp',tr:'sv'},
 {f:'Śrī Kṛṣṇa',dv:'श्री कृष्ण',te:'శ్రీ కృష్ణ',nm:'Om Śrī Kṛṣṇāya namaḥ',img:'art/sty/lord/vai.webp',tr:'sv'},
 {f:'Śrī Hayagrīva',dv:'श्री हयग्रीव',te:'శ్రీ హయగ్రీవ',nm:'Om Śrī Hayagrīvāya namaḥ',img:'art/sty/lord/vai.webp',tr:'sv'},
 {f:'Śrī Mahālakṣmī (Tāyār)',dv:'श्री महालक्ष्मी',te:'శ్రీ మహాలక్ష్మి',nm:'Om Śrī Mahālakṣmyai namaḥ',img:'art/sty/lord/lak.webp',tr:'sv'},
 {f:'Śrī Veṅkaṭeśa',dv:'श्री वेङ्कटेश',te:'శ్రీ వేంకటేశ',nm:'Om Śrī Veṅkaṭeśāya namaḥ',img:'art/sty/lord/vai.webp',tr:'sv'}];
/* Special days take over the card. Dates come from Swamy's calendar (empty until he gives it). */
var B83SK={
 eka:{t:'Ekādaśī',l:'Today is Ekādaśī',s:'A day for Lord Vishnu. Chant the full Sahasranāmam.'},
 dva:{t:'Dvādaśī',l:'Today is Dvādaśī',s:'The day after Ekādaśī. Chant with a calm mind.'},
 shr:{t:'Śravaṇam',l:'Today is Śravaṇam',s:'Lord Vishnu’s star. A good day to chant the full Sahasranāmam.'},
 vek:{t:'Vaikuṇṭha Ekādaśī',l:'Today is Vaikuṇṭha Ekādaśī',s:'The gates of Vaikuṇṭha open. Chant the full Sahasranāmam.'},
 ram:{t:'Śrī Rāma Navamī',l:'Today is Śrī Rāma Navamī',s:'Śrī Rāma’s birthday. Chant “Śrī Rāma Rāma Rāmeti” three times.'},
 jan:{t:'Śrī Jayantī',l:'Today is Śrī Jayantī',s:'Śrī Kṛṣṇa’s birthday. Chant the full Sahasranāmam.'},
 nar:{t:'Nṛsiṁha Jayantī',l:'Today is Nṛsiṁha Jayantī',s:'Lord Nṛsiṁha appeared to protect Prahlāda.'}};
var B83SP=[/* {d:'2026-12-20',k:'eka',tr:'sv'} — to be filled from Swamy's calendar */];
var B83PV=''; /* owner preview of a special day (this session only) */
function b83Today(){var t=tdy(),sp=null;if(B83PV)sp={k:B83PV};else B83SP.forEach(function(x){if(x.d===t&&tradOf(x)==='sv')sp=x});
 var d=new Date(),w=B83WD[d.getDay()];return {sp:sp,w:w,wd:d.toLocaleDateString('en',{weekday:'long'})}}
function b83Card(){var T=b83Today(),w=T.w,sc=(S.lang==='te'||S.scr==='te')?w.te:w.dv,go='<button class="b83b" data-act="lpopen" data-v="fc">📿 Chant Sahasranāmam</button>';
 if(T.sp&&B83SK[T.sp.k]){var k=B83SK[T.sp.k];return '<div class="b83day sp" id="b83day"><span class="b83im" style="background-image:url(\'art/sty/lord/vai.webp\')"></span><small>🪔 '+k.t+'</small><b>'+k.l+'</b><p>'+k.s+'</p><div class="b83act">'+go+'</div>'+(B83PV?'<em class="b83dr">Preview only</em>':'')+'</div>'}
 return '<div class="b83day" id="b83day"><span class="b83im" style="background-image:url(\''+w.img+'\')"></span><small>'+T.wd+' · '+w.f+'</small><b>'+w.f+'</b><span class="b83sc">'+sc+'</span><p class="b83nm">'+w.nm+'</p><div class="b83act">'+go+'</div><em class="b83dr">Draft · for Swamy</em></div>'}
/* place the card straight after Today's practice card */
function b83After(h,cls,add){var i=h.indexOf('<div class="'+cls);if(i<0)return h;var re=/<\/?div\b[^>]*>/g,dep=0,m;re.lastIndex=i;
 while((m=re.exec(h))){if(m[0].charAt(1)==='/'){dep--;if(dep===0){var e=m.index+m[0].length;return h.slice(0,e)+add+h.slice(e)}}else if(!/\/>$/.test(m[0]))dep++}return h}
var _hm583=home;home=function(){var h=_hm583.apply(this,arguments);try{if(nf83()&&view==='home'&&HT==='today'&&!HMS&&!LP&&!OWNP&&h.indexOf('id="b83day"')<0)h=b83After(h,'tcard',b83Card())}catch(e){}return h};

/* ---- 1: verses-a-day picker ---- */
var B83N=[1,2,3,5],B83P=0;
function b83Est(n){var left=Math.max(0,TOTAL-S.learned.length);if(!left)return 'All '+TOTAL+' verses are learned. 🙏';var d=Math.ceil(left/n),f=new Date();f.setDate(f.getDate()+d-1);
 return 'At <b>'+n+' a day</b> your last '+left+' verse'+(left>1?'s':'')+' take about <b>'+d+' day'+(d>1?'s':'')+'</b>, finishing around '+f.toLocaleDateString('en-GB',{day:'numeric',month:'long'})+'.'}
function b83PkEl(){var d=document.getElementById('b83pk');if(!d){d=document.createElement('div');d.id='b83pk';document.body.appendChild(d);
 d.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-pk]');if(!b)return;e.preventDefault();e.stopPropagation();var a=b.dataset.pk;
  if(a==='x'){b83PkClose();return}
  if(a==='n'){b83PkSet(+b.dataset.v,1);return}
  if(a==='ok'){var n=B83P;b83PkClose();if(n&&n!==S.pace){S.pace=n;notice='Pace set to '+n+' a day. Today\'s list has been updated.';sv();render()}}});
 var sx=0;d.addEventListener('touchstart',function(e){if(e.target.closest('.b83nums'))sx=e.touches[0].clientX},{passive:true});
 d.addEventListener('touchend',function(e){if(!sx)return;var dx=e.changedTouches[0].clientX-sx;sx=0;if(Math.abs(dx)<30)return;var i=B83N.indexOf(B83P);i=Math.max(0,Math.min(B83N.length-1,i+(dx<0?1:-1)));b83PkSet(B83N[i],1)},{passive:true})}return d}
function b83PkSet(n,anim){B83P=n;var d=b83PkEl();d.querySelectorAll('.b83nums button').forEach(function(b){b.classList.toggle('on',+b.dataset.v===n)});var e=d.querySelector('.b83est');if(e)e.innerHTML=b83Est(n)}
function b83PkOpen(){var d=b83PkEl();B83P=B83N.indexOf(S.pace)>=0?S.pace:1;
 d.innerHTML='<div class="b83bg" data-pk="x"></div><div class="b83sh" role="dialog" aria-label="New verses a day"><div class="b83hd"></div><img src="art/sty/sym/lot.webp" alt="" class="b83lo"><h3>New verses a day</h3><p class="b83sub">Slide or tap to choose. You can change it any day.</p><div class="b83nums">'+B83N.map(function(n){return '<button data-pk="n" data-v="'+n+'" aria-label="'+n+' a day">'+n+'</button>'}).join('')+'</div><div class="b83tick"></div><div class="b83est"></div><button class="b83ok" data-pk="ok">Done</button></div>';
 b83PkSet(B83P);d.classList.add('on')}
function b83PkClose(){var d=document.getElementById('b83pk');if(d)d.classList.remove('on')}
document.addEventListener('click',function(e){if(!nf83())return;var b=e.target.closest&&e.target.closest('[data-act="popen"]');if(!b||b.closest('#b83pk'))return;e.preventDefault();e.stopPropagation();var rr=false;try{if(POPEN){POPEN=false;rr=true}if(SDO){SDO=false;rr=true}}catch(x){}if(rr)render();b83PkOpen()},true);

/* ---- 2: today's circle ---- */
function b83Steps(){try{var L=mkList(),R=tckRows(L.filter(function(x){return x.r}),L.filter(function(x){return !x.r}));return {d:R.filter(function(r){return r.k===2}).length,n:R.length}}catch(e){return {d:0,n:0}}}
function b83Ring(){var w=document.querySelector('#app .wk6');if(!w)return;var td=w.querySelector('.wkr.td .rg');var st=b83Steps(),done=S.doneDay===tdy();
 var h=w.querySelector('.wk6h');if(h&&st.n&&!done){var t=h.textContent.replace(/^Today:[^·]*·\s*/,'');var nt='Today: '+st.d+' of '+st.n+' step'+(st.n>1?'s':'')+' · '+t;if(h.textContent!==nt)h.textContent=nt}
 if(!td||done||!st.n)return;var f=st.d/st.n;if(f<=0||f>=1)return;if(td.querySelector('.b83arc'))return;var C=2*Math.PI*11;
 td.insertAdjacentHTML('beforeend','<svg class="b83arc" viewBox="0 0 30 30" aria-hidden="true"><circle cx="15" cy="15" r="11" fill="none" stroke="#d9822a" stroke-width="4.2" stroke-linecap="round" stroke-dasharray="'+(f*C).toFixed(1)+' '+C.toFixed(1)+'" transform="rotate(-90 15 15)"/></svg>');td.classList.add('b83p')}

/* ---- 3: streak lamp ---- */
var B83T=null;
function b83StEl(){var d=document.getElementById('b83st');if(!d){d=document.createElement('div');d.id='b83st';document.body.appendChild(d);d.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();b83StClose()})}return d}
function b83StClose(){clearTimeout(B83T);var d=document.getElementById('b83st');if(d)d.classList.remove('on')}
function b83StMsg(n){if(n>=108)return '108 days. Truly inspiring. Jai Śrīman Nārāyaṇa 🙏';if(n>=48)return 'A full maṇḍala of practice. Jai Śrīman Nārāyaṇa 🙏';if(n>=21)return 'Three weeks of steady practice. Jai Śrīman Nārāyaṇa 🙏';if(n>=7)return 'A full week. Your lamp is burning bright. 🙏';if(n>1)return 'Your lamp is burning bright. Jai Śrīman Nārāyaṇa 🙏';return 'Your lamp is lit for today. Jai Śrīman Nārāyaṇa 🙏'}
function b83StCheck(){if(!nf83()||S.doneDay!==tdy()||S.b83cel===tdy())return;if(view!=='home'||HT!=='today'||LP||HMS||OWNP)return;try{if(RP&&RP.on)return;if(PL&&PL.on)return}catch(e){}
 var n=streak();if(n<1)return;S.b83cel=tdy();sv();var d=b83StEl(),x=new Date(),wd=(x.getDay()+6)%7;x.setDate(x.getDate()-wd);var dots='';
 for(var i=0;i<7;i++){var ds=dstr(x),y=S.days.indexOf(ds)>=0;dots+='<div class="'+(y?'y':'')+'"><i>'+(y?'✓':'')+'</i>'+['Mo','Tu','We','Th','Fr','Sa','Su'][i]+'</div>';x.setDate(x.getDate()+1)}
 d.innerHTML='<div class="b83glow"><img src="art/sty/sym/dip.webp" alt=""></div><div class="b83big"><b>'+n+'</b><span>day'+(n>1?'s':'')+' in a row</span><p>'+b83StMsg(n)+'</p></div><div class="b83dots">'+dots+'</div><button class="b83go">Continue</button>';
 d.classList.add('on');clearTimeout(B83T);B83T=setTimeout(b83StClose,3500)}

/* ---- switch in You › Language & display ---- */
var _st583=stnItems;stnItems=function(){var I=_st583.apply(this,arguments);
 var ch=function(act,cur,L){return '<div class="chips">'+L.map(function(x){return '<button class="chip" data-b83="'+act+'" data-v="'+x[0]+'" aria-pressed="'+(cur===x[0])+'">'+x[1]+'</button>'}).join('')+'</div>'};
 I.push(['nf83','✨','New features (Dec 12)',ch('nf',nf83()?'1':'0',[['1','On ★'],['0','Off (as build 582)']])+'<div class="mute" style="font-size:.8rem;margin-top:2px">Verses-a-day picker, today’s circle, streak lamp and the day card on Today. Off brings the app back to how it was.</div>'
  +(nf83()?'<div class="mute" style="font-size:.8rem;margin:8px 0 2px">Preview a special day on the day card (only now, not saved):</div>'+ch('pv',B83PV,[['','Normal day'],['eka','Ekādaśī'],['shr','Śravaṇam'],['vek','Vaikuṇṭha Ekādaśī']])+'<div class="chips"><button class="chip" data-b83="lamp" data-v="1">🪔 Show the streak lamp now</button></div>':'')]);
 return I};
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-b83]');if(!b)return;e.preventDefault();e.stopPropagation();var a=b.dataset.b83,v=b.dataset.v;
 if(a==='nf'){S.nf83=v;if(v==='0'){b83PkClose();b83StClose()}sv();render()}else if(a==='pv'){B83PV=v;render()}
 else if(a==='lamp'){var k=S.b83cel,dd=S.doneDay,vw=view,ht=HT,hm=HMS,pn=panel;S.b83cel='';S.doneDay=tdy();view='home';HT='today';HMS='';var lp=LP,op=OWNP;LP='';OWNP=null;b83StCheck();S.b83cel=k;S.doneDay=dd;view=vw;HT=ht;HMS=hm;LP=lp;OWNP=op;panel=pn;sv()}},true);

/* keep the day card straight under Today's practice (other cards are moved after render) */
function b83Place(){var c=document.getElementById('b83day'),t=document.querySelector('#app .tcard');if(c&&t&&t.nextElementSibling!==c)t.insertAdjacentElement('afterend',c)}
var _r583=render;render=function(){var r=_r583.apply(this,arguments);try{if(nf83()){b83Place();b83Ring();b83StCheck()}}catch(e){}return r};
