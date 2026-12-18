/* b614 (18 Dec 2026). Owner's list:
   1 Settings stay where you were: choosing an option no longer jumps to the top; coming back to You opens the same page at the same option.
   2 Chips made by b91Ch (Meaning step, Special days calendar, Common words…) now show which one is chosen (aria-pressed).
   3 Revision: which of the 3 revisions this is and how many are left (practice screen, Today, Revise).
   4 Read aloud and verse fill the box, centred, like Parayanam. Setting: Fill the box / As before.
   5 "Listen for" tip: Off (default) / Show only / Show and speak. The verse always starts by itself (watchdog).
   6 Parayanam: a sound at the start and after each verse, choice of sounds (audio/bell, made by tools/make-bells.py).
   7 Home designs (not "As now"): clear progress strip with readable numbers, name plate, Learning now level with Today's practice,
     arrow inside the Today's name card (F, G); J and K redrawn from the owner's full-size picture; new M, N, O.
   8 Nārāyaṇa Kavacham and Lakṣmī Aṣṭottaram: one card per verse, numbered, lines balanced.
   9 Books open inside the app (lib/pdfjs) with Close; a missing page shows a way back (404.html).
   10 Computer: same practice style as the phone by default; 🪷 replaced where the computer has no such picture. */
(function(){
var de=document.documentElement,I='img/gem2/';
function T(en,te,hi){return S.lang==='te'&&te?te:S.lang==='hi'&&hi?hi:en}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function css(id,t){var st=document.createElement('style');st.id=id;st.textContent=t;document.head.appendChild(st)}
function chips(k,cur,o){return '<div class="chips">'+o.map(function(x){return '<button class="chip" data-b14="'+k+'" data-v="'+x[0]+'" aria-pressed="'+(cur===x[0])+'">'+x[1]+'</button>'}).join('')+'</div>'}

/* ================= 10. computer ================= */
/* never chosen a practice style on this device: the Pārāyaṇam style (was "Old") */
if(!S.gsty){S.gsty='par';S.gstyD=1}
/* only the practice screens take that style; the rest of the app keeps its colours until the style is chosen in Settings */
document.addEventListener('click',function(e){if(S.gstyD&&e.target.closest&&e.target.closest('[data-act="gsty"]')){delete S.gstyD}},true);
function styD(){if(S.gstyD&&S.gsty!=='par')delete S.gstyD;if(S.gstyD&&view==='home'&&de.getAttribute('data-sty'))de.setAttribute('data-sty','')}
/* a computer without the newer emoji (Windows 10) shows an empty box: use a near one that it has */
var EM=(function(){var miss={};try{var c=document.createElement('canvas');c.width=c.height=24;var x=c.getContext('2d',{willReadFrequently:true});x.textBaseline='top';x.font='18px sans-serif';
 var px=function(ch){x.clearRect(0,0,24,24);x.fillStyle='#000';x.fillText(ch,0,2);return Array.prototype.join.call(x.getImageData(0,0,24,24).data,',')};var no=px('\u{1FBFF}'),no2=px('\u{10FFFD}');
 [['🪷','🌸'],['🪔','🕯️'],['🪜','📶'],['🛕','🏛️'],['🪈','🎵']].forEach(function(e){var p=px(e[0]);if(p===no||p===no2)miss[e[0]]=e[1]})}catch(e){}return miss})();
var EMK=Object.keys(EM);window.B14EM=EM;
function emFix(h){EMK.forEach(function(k){h=h.split(k).join(EM[k])});return h}
if(EMK.length){var _as=appSet;appSet=function(h,t){return _as(emFix(h),t)};}
/* the "swipe down for Do Not Disturb" tip is for phones */
if(!('ontouchstart' in window)&&!(navigator.maxTouchPoints>0)){try{QTSH=true}catch(e){}}

/* ================= 1. settings keep their place ================= */
function setKey(){return view==='home'&&HT==='me'&&HMS&&!OWNP?HMS+'|'+SETSUB+'|'+SETB:''}
var LASTK='',SP=null;
try{SP=JSON.parse(localStorage.getItem('sg_setpos')||'null')}catch(e){}
function spSave(x){SP=x;try{if(x)localStorage.setItem('sg_setpos',JSON.stringify(x));else localStorage.removeItem('sg_setpos')}catch(e){}}
function selOf(b){var s='';[].forEach.call(b.attributes,function(a){if(/^data-/.test(a.name)&&a.name!=='data-df')s+='['+a.name+'="'+String(a.value).replace(/["\\]/g,'\\$&')+'"]'});return s}
function spGo(){var p=SP;if(!p||Date.now()-p.t>12*36e5)return false;view='home';HT='me';OWNP=null;HMS=p.HMS;panel=p.panel;SETSUB=p.SETSUB;SETB=p.SETB;
 if(p.SGO){try{for(var k in p.SGO)SGO[k]=p.SGO[k]}catch(e){}}
 render(1);var place=function(gl){var b=null;try{b=p.sel&&document.querySelector('#app '+p.sel)}catch(e){}if(b){var r=b.getBoundingClientRect();scrollTo(0,Math.max(0,scrollY+r.top-innerHeight*.4));if(gl){b.classList.add('b14gl');setTimeout(function(){b.classList.remove('b14gl')},2200)}}else scrollTo(0,p.y||0)};
 place();setTimeout(function(){place(1)},120);return true}
window.addEventListener('click',function(e){if(PVW)return;var b=e.target.closest&&e.target.closest('button,[data-act],[data-b14],a,select,input');if(!b)return;var a=b.getAttribute('data-act')||'',v=b.getAttribute('data-v');
 if((a==='meopen'||(a==='ht'&&v==='me'))&&!(view==='home'&&HT==='me')&&SP){setTimeout(spGo,0);return}
 if(a==='mesub'||(a==='ht'&&v==='me')){setTimeout(function(){if(!HMS)spSave(null);else if(setKey())spSave({HMS:HMS,panel:panel,SETSUB:SETSUB,SETB:SETB,y:0,t:Date.now()})},0);return}
 if(setKey()&&b.closest('#app')&&a!=='ht'&&a!=='setpeek')spSave({HMS:HMS,panel:panel,SETSUB:a==='setsub'?v:SETSUB,SETB:SETB,SGO:Object.assign({},SGO),y:a==='setsub'?0:scrollY,sel:a==='setsub'?'':selOf(b),t:Date.now()})},true);

/* ================= 2. chosen chip visible ================= */
b91Ch=function(k,cur,opts){return '<div class="chips">'+opts.map(function(o){return '<button class="chip'+(cur===o[0]?' on':'')+'" data-b91="'+k+'" data-v="'+o[0]+'" aria-pressed="'+(cur===o[0])+'">'+o[1]+'</button>'}).join('')+'</div>'};

/* ================= 3. revisions left ================= */
function rvInfo(n){var r=S.rev&&S.rev[n];if(!r)return null;var k=Math.min(3,(r.stage||0)+1);return {k:k,left:3-k}}
function rvDots(k){var h='';for(var i=1;i<=3;i++)h+='<i class="'+(i<k?'d':i===k?'c':'')+'"></i>';return '<span class="b14dt">'+h+'</span>'}
function rvTxt(q){return q.left===0?T('Last revision · then known by heart 🌿','చివరి రివిజన్ · తర్వాత కంఠస్థం 🌿','आख़िरी रिवीज़न · फिर कंठस्थ 🌿')
 :T('Revision '+q.k+' of 3 · '+q.left+(q.left>1?' more times':' more time')+' after this','రివిజన్ '+q.k+'/3 · దీని తర్వాత ఇంకా '+q.left+(q.left>1?'సార్లు':'సారి'),'रिवीज़न '+q.k+'/3 · इसके बाद '+q.left+' बार और')}
function rvShow(){document.querySelectorAll('#app .b14rv').forEach(function(x){x.remove()});
 if(view!=='home'&&RP&&RP.on){var it=LST[vi];if(it&&it.r&&it.rt!=='recap'&&it.rt!=='free'){var q=rvInfo(RP.n);if(q){var h='<div class="b14rv notr">'+rvDots(q.k)+'<span>'+rvTxt(q)+'</span></div>',sh=document.querySelector('#app .rpsheet');
   if(sh){var pa=sh.querySelector('.g3-path'),vs=sh.querySelector('.rpverse');if(pa)pa.insertAdjacentHTML('beforeend',h);else if(vs)vs.insertAdjacentHTML('beforebegin',h)}}}}
 if(view==='home'&&!OWNP){document.querySelectorAll('#app .rvxc [data-act="mvpick"],#app .tcard .b14q').forEach(function(b){b.classList.remove('b14q')});
  var mk=function(b,n){var q=rvInfo(n);if(!q||b.querySelector('.b14dt'))return;b.classList.add('b14n');b.insertAdjacentHTML('beforeend',rvDots(q.k));b.setAttribute('aria-label',T('Verse ','శ్లోకం ','श्लोक ')+n+'. '+rvTxt(q))};
  if(HT==='prac'){var bx=document.querySelector('#app .rvxc');if(bx){bx.querySelectorAll('[data-act="mvpick"]').forEach(function(b){mk(b,+b.getAttribute('data-v'))});
   var row=bx.closest('.rvxr')||bx;row.insertAdjacentHTML('afterend','<div class="b14rv lg notr"><span class="b14dt"><i class="d"></i><i class="c"></i><i></i></span><span>'+T('Each verse has 3 revisions. Orange dot = today’s. All 3 done = known by heart 🌿','ప్రతి శ్లోకానికి 3 రివిజన్లు. నారింజ చుక్క = ఈరోజుది. మూడూ అయితే కంఠస్థం 🌿','हर श्लोक के 3 रिवीज़न। नारंगी बिंदु = आज का। तीनों हुए तो कंठस्थ 🌿')+'</span></div>')}}}}

/* ================= 4. verse + read aloud fill the box ================= */
function raOld(){return S.b14ra==='o'}
var RAC={};
function raFill(){de.toggleAttribute('data-b14ra',!raOld());if(raOld())return;
 document.querySelectorAll('#app .rpsheet .rpverse').forEach(function(rv){if(rv.closest('.recg,.dvsh,.dmsh,.vcomp,.peek'))return;var pb=rv.querySelector('.prb'),sc=rv.querySelector(':scope>.te,:scope>.sa,:scope>.enb');
  if((!pb||!pb.offsetHeight)&&(!sc||!sc.offsetHeight))return;
  var sh=rv.closest('.rpsheet'),dk=sh.querySelector('.g2-dock');rv.style.zoom='';
  var old=!sh.classList.contains('g3'),r0=rv.getBoundingClientRect(),top=r0.top+(sh.scrollTop||0)+(getComputedStyle(sh).position==='fixed'?0:scrollY);
  var lim=innerHeight;if(dk&&getComputedStyle(dk).position==='fixed'){var t=1e9;dk.querySelectorAll('button').forEach(function(b){var r=b.getBoundingClientRect();if(r.height)t=Math.min(t,r.top)});if(!sh.classList.contains('g3-par'))t=Math.min(t,dk.getBoundingClientRect().top+6);if(t<1e9)lim=t-12}else lim=innerHeight-(dk?dk.offsetHeight+12:14);
  var H=Math.max(230,lim-top),cs=getComputedStyle(rv),padV=parseFloat(cs.paddingTop)+parseFloat(cs.paddingBottom)+4;
  var key=[(RP&&RP.n)||vi,S.main,S.rd,S.rde,S.prshow,S.gsty,S.enst,S.vsz,innerWidth,innerHeight,Math.round(H),rv.className.replace(/s\d|lcur/g,''),(pb?pb.textContent.length:0)].join('|');
  var W=rv.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight)-8,big=innerWidth>=700;rv.classList.toggle('b14big',W>=560);
  var P=pb?[].slice.call(pb.querySelectorAll('.pd')):[],Q=sc?[].slice.call(sc.querySelectorAll('.pd')):[];
  var set=function(a,f){a.forEach(function(e){e.style.setProperty('font-size',f.toFixed(1)+'px','important')})};
  if(pb)pb.querySelectorAll('.wd').forEach(function(x){x.style.removeProperty('font-size')});P.forEach(function(e){e.classList.remove('b85w')});if(pb)pb.classList.remove('b99t');if(pb)pb.querySelectorAll('.b596i').forEach(function(l){l.classList.remove('b596i')});
  var wOf=function(e){var g=document.createRange();g.selectNodeContents(e);return g.getBoundingClientRect().width};
  var c=RAC[key];rv.style.setProperty('min-height',Math.floor(H)+'px','important');
  var pct=function(k){var v=parseFloat(de.style.getPropertyValue(k));return v>0&&v<1?v:1};
  if(!c){var F=0,G=0,wrap=false;
   /* read aloud: the biggest size at which every half-line keeps to one row */
   if(P.length&&pb.offsetHeight){var cap=(big?44:33)*pct('--b90r');set(P,20);var U=W>=560?[].slice.call(pb.querySelectorAll('.ln')):P,mw=Math.max.apply(null,U.map(wOf))||1;F=Math.min(cap,20*W/mw*.985);if(F<17){F=Math.min(19,cap);wrap=true}}
   /* verse: each line on one row when it can be, always smaller than Read aloud */
   if(Q.length&&sc.offsetHeight){set(Q,20);var mq=Math.max.apply(null,Q.map(wOf))||1,ind=/[\u0900-\u097F\u0C00-\u0C7F]/.test(sc.textContent);G=Math.min((big?38:28)*pct('--b90v'),20*W/mq*.98);if(G<16)G=17;if(F)G=Math.min(G,F*(ind?.98:.86));else G=Math.min(big?46:34,20*W/mq*.98<20?24:20*W/mq*.98)}
   c={F:F,G:G,wrap:wrap}}
  rv.classList.toggle('b14t',!!c.t);if(P.length&&c.F){set(P,c.F);if(c.wrap)P.forEach(function(e){e.classList.add('b14w')});else P.forEach(function(e){e.classList.remove('b14w')})}
  if(Q.length&&c.G)set(Q,c.G);
  /* too tall for the screen: both a little smaller, together */
  if(!RAC[key]){var full=function(){var b=0,t0=rv.getBoundingClientRect().top;[].forEach.call(rv.children,function(x){if(getComputedStyle(x).position==='absolute')return;var r=x.getBoundingClientRect();if(r.height)b=Math.max(b,r.bottom-t0)});return b+parseFloat(cs.paddingBottom)};
   rv.style.setProperty('min-height','0','important');rv.classList.add('b14m');var n=0;while(full()>H+1&&n++<26&&(c.F||c.G)>15.5){c.F*=.97;c.G=Math.max(15,c.G*.975);if(c.F)set(P,c.F);if(c.G)set(Q,c.G)}if(full()>H+1){rv.classList.add('b14t');c.t=1}rv.classList.remove('b14m');rv.style.setProperty('min-height',Math.floor(H)+'px','important');
   RAC[key]=c;if(document.fonts&&document.fonts.status!=='loaded')document.fonts.ready.then(function(){delete RAC[key];raFill()})}})}
/* big screens: bigger letters in Parayanam and the verse player too */
var _bt=b86T;b86T=function(){return innerWidth<700?_bt():Math.max(24,Math.min(36,innerWidth/34,innerHeight/21))};
var _bv=b86Vs;b86Vs=function(){var r=_bv.apply(this,arguments);try{raFill()}catch(e){console.log(e)}return r};
window.addEventListener('resize',function(){RAC={};setTimeout(function(){try{raFill()}catch(e){}},260)});
var R=' body .rpsheet.rpsheet.rpsheet.rpsheet.rpsheet .rpverse.rpverse',Z='html[data-b14ra]:not(#z1):not(#z2):not(#z3):not(#z4):not(#z5)';
css('b14ra',Z+R+'{display:flex!important;flex-direction:column!important;box-sizing:border-box!important;padding-left:10px!important;padding-right:10px!important;zoom:1!important}'+
 Z+R+'>*{flex:0 0 auto}'+
 Z+R+'>.te,'+Z+R+'>.sa,'+Z+R+'>.enb,'+Z+R+'>.prb{width:100%!important;text-align:center!important;display:flex!important;flex-direction:column!important;justify-content:space-evenly!important;align-items:center!important;box-sizing:border-box!important;padding-left:0!important;padding-right:0!important}'+
 Z+R+'>.hid{filter:none}'+
 Z+R+'>.te,'+Z+R+'>.sa,'+Z+R+'>.enb{flex:2 0 auto!important;max-height:34vh}'+Z+R+'>.prb{flex:5 0 auto!important}'+
 Z+R+'.shscr>.te,'+Z+R+'.shscr>.sa,'+Z+R+'.shscr>.enb{max-height:none;flex:1 0 auto!important}'+
 Z+R+'.b14m>*{flex:0 0 auto!important}'+
 Z+R+' .ln{width:100%!important;text-align:center!important;margin-left:0!important;margin-right:0!important;padding-left:0!important;padding-right:0!important;text-indent:0!important}'+
 Z+R+' .prb .ln{display:flex!important;flex-direction:column!important;justify-content:space-evenly!important;flex:1 1 auto!important}'+
 Z+R+' .ln .pd{display:block!important;width:100%!important;text-align:center!important;margin-left:0!important;margin-right:0!important;padding-left:0!important;padding-right:0!important;text-indent:0!important;white-space:nowrap!important;overflow:visible!important;line-height:1.5!important}'+
 Z+R+' .ln .pd.b14w{white-space:normal!important;text-wrap:balance!important}'+
 Z+R+'>:is(.te,.sa,.enb) .pd{line-height:1.45!important;white-space:normal!important;text-wrap:balance!important}'+
 Z+R+' .prb .lend{font-size:.8em!important;opacity:.8}'+
 Z+R+' .prb::before,'+Z+R+'>:is(.te,.sa,.enb)::before{align-self:center!important;margin-left:auto!important;margin-right:auto!important;text-align:center!important}'+
 Z+R+' .vacw{align-self:stretch}'+
 Z+R+'>:is(.te,.sa,.enb)::before{align-self:flex-start!important;margin-left:0!important}'+
 Z+R+'.b14big .prb .ln{display:block!important;white-space:nowrap!important;flex:0 0 auto!important}'+Z+R+'.b14big .prb .ln .pd{display:inline!important;width:auto!important}'+Z+R+'.b14big .prb .ln .pd+.pd::before{content:"\\00a0 "}'+
 Z+R+'.b14t .prb.prb{padding-top:6px!important;background-image:none!important}'+
 /* Pārāyaṇam style: the empty bands above the verse box go to the verse */
 ['par'].map(function(v){var B='html[data-b14ra]:not(#z1):not(#z2):not(#z3):not(#z4):not(#z5):not(#z6) body .rpsheet.rpsheet.rpsheet.rpsheet.rpsheet.g3-'+v;return B+' .g3-card{margin-top:8px!important}'+B+' .g3-st{margin-top:2px!important}'+B+' .rpverse.rpverse{margin-top:8px!important}'+B+':not(#z7):not(#z8) .rpverse.rpverse .g7-lbl.g7-lbl{display:none!important}'+B+' .g3-path{flex-wrap:wrap;justify-content:center;row-gap:4px}'+B+' .g3-path .b14rv{margin:0 2px;padding:3px 10px;font-size:.78rem}'+B+' .rpverse .prb{padding-top:44px!important;margin-top:4px!important;background-size:auto 34px!important}'}).join('')+
 '@media(min-width:700px){html body .rpsheet.rpsheet.rpsheet.rpsheet{max-width:860px!important}html body .rpsheet.rpsheet.rpsheet.rpsheet .g2-dock{max-width:860px!important}}');

/* ================= 5. Listen for ================= */
function tipm(){return S.tipm==='say'||S.tipm==='show'?S.tipm:'off'}
var _tw=tipWant;tipWant=function(){if(tipm()==='off')return false;return _tw.apply(this,arguments)};
var _ts=tipSay;tipSay=function(){RP.b14s=Date.now();return _ts.apply(this,arguments)};
var _tg=tipGo;tipGo=function(){if(tipm()==='show'){RP.phase='tip';RP.tipMin=1;RP.tipst=2;RP.tipOpen=true;TIPK++;render();tipEnd(8000);return}return _tg.apply(this,arguments)};
/* watchdog: whatever the phone voice does, the verse starts */
setInterval(function(){try{if(!RP||!RP.on||document.hidden)return;var now=Date.now();
 if(RP.phase==='tip'){if(RP.tipAt&&now>RP.tipAt+900){tipGoOn();return}
  /* iPhone sometimes never says the voice has finished: allow a generous reading time, then count down */
  if(!RP.tipAt&&(RP.tipst===1||!RP.tipst)&&RP.b14s&&now-RP.b14s>6000+tipTxt(RP.n).length*105){TIPK++;clearInterval(window.TIPW);try{speechSynthesis.cancel()}catch(e){}RP.tipst=2;RP.tipMin=1;tipEnd(3000)}RP.b14g=0;return}
 if(RP.phase==='tipgap'){if(!RP.b14g)RP.b14g=now;else if(now-RP.b14g>2600){RP.b14g=0;rpListen()}return}RP.b14g=0;
 if(RP.phase==='listen'&&!RP.paused&&!RP.blocked&&!RP.err&&TIPDONE[RP.n]&&RP.round===1&&rpA.paused&&!rpA.ended&&now-(RP.lt||now)>2200&&(RP.b14r||0)<3){RP.b14r=(RP.b14r||0)+1;RP.lt=now;var q=rpA.play();if(q&&q.catch)q.catch(function(e){if(e&&e.name==='NotAllowedError'&&RP.on){RP.blocked=true;render()}})}}catch(e){}},400);

/* ================= 6. Parayanam: sound between verses ================= */
var BL=[['ghanta','🔔',['Hand bell','చేతి గంట','हाथ की घंटी'],1.7],['temple','🛕',['Temple bell','గుడి గంట','मंदिर का घंटा'],2.4],['talam','✨',['Tāḷam (small cymbals)','తాళాలు','ताल / मंजीरा'],1.3],['shankh','🐚',['Conch (soft)','శంఖం','शंख'],2.3],['veena','🎶',['Vīṇā note','వీణ','वीणा'],1.6],['chime','🌸',['Soft chime','మృదువైన నాదం','मधुर ध्वनि'],1.4]];
function vb(){return BL.filter(function(x){return x[0]===S.vbell})[0]||null}
var BA=null,BAok=0,BAt=0;
function ba(){if(!BA){BA=new Audio();BA.preload='auto'}return BA}
function ringV(k,gap){if(document.hidden||Date.now()-BAt<(gap||900))return;BAt=Date.now();try{var a=ba(),u='audio/bell/'+k+'.m4a';a.pause();if(a.getAttribute('src')!==u)a.src=u;else a.currentTime=0;var q=a.play();if(q&&q.catch)q.catch(function(){})}catch(e){}}
window.b14Ring=function(){var b=vb();if(b&&!fcMu())ringV(b[0])};
/* iPhone lets a sound start by itself only after that player was used inside a tap */
document.addEventListener('click',function(){if(BAok||!vb())return;try{var a=ba();if(!a.paused)return;a.src='audio/bell/silence.m4a';var q=a.play();if(q&&q.then)q.then(function(){BAok=1}).catch(function(){})}catch(e){}},true);
var _fg=fcGap;fcGap=function(){var g=_fg.apply(this,arguments),b=vb();return b&&!document.hidden&&!fcMu()?Math.max(g,b[3]*fcSp()):g};
var _f1=fcOnePlay;fcOnePlay=function(){var r=_f1.apply(this,arguments);if(vb()&&Date.now()-BAt>2500)b14Ring();return r};
function vbHtml(){var b=vb();return '<div class="b14vb">'+chips('vbell',b?b[0]:'',[['',T('Off','వద్దు','बंद')]].concat(BL.map(function(x){return [x[0],x[1]+' '+T.apply(null,x[2])]})))
 +'<div class="mute" style="font-size:.8rem;margin-top:4px">'+T('Tap a sound to hear it. It plays when the chant starts and after every verse; the chant waits for it. When the phone is locked the chant carries on without it.','నొక్కితే వినిపిస్తుంది. పారాయణం మొదట్లో, ప్రతి శ్లోకం తర్వాత మోగుతుంది. ఫోన్ లాక్ అయితే మోగదు.','दबाकर सुनें। पाठ की शुरुआत में और हर श्लोक के बाद बजती है। फ़ोन लॉक होने पर नहीं बजती।')+'</div></div>'}
window.b14VbSheet=function(){return '<div class="fnd-l">🔔 '+T('Sound after each verse','ప్రతి శ్లోకం తర్వాత నాదం','हर श्लोक के बाद ध्वनि')+'</div>'+vbHtml()};

/* ---------- settings rows ---------- */
var _si=stnItems;stnItems=function(){var A=_si.apply(this,arguments),at=-1;A.forEach(function(x,i){if(x&&x[0]==='b94mean')at=i});
 A.splice(at<0?4:at+1,0,
 ['b14tip','👂',T('“Listen for” tip before a new verse','కొత్త శ్లోకం ముందు సూచన','नए श्लोक से पहले संकेत'),chips('tipm',tipm(),[['off',T('Off ★','వద్దు ★','बंद ★')],['show',T('Show, no voice','చూపించు, వాయిస్ లేదు','दिखाएँ, आवाज़ नहीं')],['say',T('Show and speak','చూపించి చదువు','दिखाएँ और बोलें')]])+'<div class="mute" style="font-size:.8rem;margin-top:4px">'+T('Off: the guru starts chanting straight away. The same tips are always under 💡 Tips.','వద్దు: గురువు వెంటనే మొదలుపెడతారు. సూచనలు 💡 Tips లో ఉంటాయి.','बंद: गुरु तुरंत शुरू करते हैं। संकेत 💡 Tips में रहते हैं।')+'</div>'],
 ['b14ra','🅰️',T('Verse box in practice','సాధనలో శ్లోకం పెట్టె','अभ्यास में श्लोक बॉक्स'),chips('b14ra',raOld()?'o':'',[['',T('Fill the box ★','పెట్టె నిండా ★','पूरा बॉक्स ★')],['o',T('As before','ముందులాగే','पहले जैसा')]])],
 ['b14vb','🔔',T('Parayanam: sound after each verse','పారాయణం: ప్రతి శ్లోకం తర్వాత నాదం','पारायण: हर श्लोक के बाद ध्वनि'),vbHtml()]);return A};

/* ================= 7. home designs ================= */
var SC={ /* picture w,h · text box in Gemini's card (x0,y0,x1,y1) · icons row centre y · strip colours */
 J:{f:'k14',w:1333,h:1331,c:[190,212,1160,418],row:530,p:'ruby'},K:{f:'k14',w:1333,h:1331,c:[190,212,1160,418],row:530,p:'cream'},
 M:{f:'m14',w:588,h:608,c:[140,27,450,132],row:171,p:'ruby'},N:{f:'n14',w:588,h:608,c:[139,27,446,132],row:171,p:'teal'},O:{f:'o14',w:588,h:608,c:[140,27,450,132],row:171,p:'amber'}};
var PCOL={D:'teal',E:'teal',F:'cream',G:'ruby',H:'teal',I:'teal',L:'ruby',pk:'teal',ck:'teal',lt:'teal',pk2:'teal',ck2:'cream',lt2:'teal',sun:'amber',mala:'ruby',arch:'ruby'};
function prog(){var L=S.learned.length,N=TOTAL,pc=Math.round(L/N*100);try{if(nf83()){var F=b84Fc();L=F.L;N=F.T;pc=F.pc}}catch(e){}return {L:L,T:N,pc:pc}}
function strip(col){var P=prog(),w=Math.max(2,Math.min(100,P.pc)),n=S.pace||1;
 return '<span class="gx-x hds-x p14 p14-'+col+'" data-act="sdo" role="button" aria-label="My progress: '+P.pc+'%, '+P.L+' of '+P.T+'"><span class="p14-m"><b>'+P.pc+'<i>%</i></b></span><span class="p14-b"><span class="p14-t"><span><b>'+P.L+'</b> '+T('of','/','/')+' '+P.T+' '+T('learned','నేర్చుకున్నవి','सीखे')+'</span><em>'+T(n+' a day','రోజుకు '+n,'रोज़ '+n)+'</em></span><span class="p14-r"><i style="width:'+w+'%"></i><img src="'+I+'lotus14.webp" alt="" style="left:'+w+'%"></span></span></span>'}
function homeX(){var hv=S.hds||'',v=/^gx[D-O]$/.test(hv)?hv.slice(2):'',dh=document.querySelector('#app .dh.dh-circ'),cd=document.querySelector('#app .tdnT');
 de.removeAttribute('data-s14');de.removeAttribute('data-p14');
 if(cd)cd.querySelectorAll('.n14').forEach(function(x){x.remove()});
 if(!dh||!hv||!(v?de.hasAttribute('data-gx'):de.hasAttribute('data-hds')))return;
 if(S.gxm==='given'&&v&&!SC[v])return;
 var app=document.querySelector('#app'),col=v?(SC[v]?SC[v].p:PCOL[v]):PCOL[hv],old=S.pb14==='o'&&!SC[v];
 dh.querySelectorAll('.p14,.pl14').forEach(function(x){x.remove()});
 de.setAttribute('data-p14',old?'o':'1');
 if(!old){var at=dh.querySelector('.gx5')||dh.querySelector('.dh-c'),pl='<span class="gx-x hds-x pl14"><img src="'+I+'plaque-e.webp" alt="Sloka Guru"></span>';
  if(dh.querySelector('.gx5'))at.insertAdjacentHTML('afterend',strip(col)+pl);else{var tt=dh.querySelector('.dh-t');(tt||at).insertAdjacentHTML(tt?'beforebegin':'afterend',strip(col))}}
 /* same left and right edges as Today's practice */
 var tc=app.querySelector('.tcard'),lev=function(){if(!tc)return;var w=tc.getBoundingClientRect().width;if(w<200)return;[dh.querySelector('.p14'),dh.querySelector('.dh-slk3')].forEach(function(e){if(!e)return;e.style.setProperty('width',w.toFixed(1)+'px','important');e.style.setProperty('max-width','none','important');var g='calc((100% - '+w.toFixed(1)+'px)/2)';e.style.setProperty('margin-left',g,'important');e.style.setProperty('margin-right',g,'important')})};
 var s=SC[v];if(!s){lev();return}de.setAttribute('data-s14',v);
 if(getComputedStyle(app).position==='static')app.style.position='relative';
 var ar=app.getBoundingClientRect(),fw=Math.min(ar.width,470),W=fw<ar.width||innerHeight<900?fw*.925:fw,k=W/s.w,off=(ar.width-W)/2,hp=s.h*k,UP=s.f==='k14'?0:8,px=function(x){return (x*k).toFixed(1)+'px'};
 var set=function(e,o){for(var q in o){e.style.setProperty(q,o[q],'important');var l=(e.getAttribute('data-gxp')||'').split(',');if(l.indexOf(q)<0){l.push(q);e.setAttribute('data-gxp',l.join(','))}}};
 var r=dh.getBoundingClientRect();
 var lf=dh.getBoundingClientRect().left-ar.left;dh.insertAdjacentHTML('afterbegin','<span class="gx-x fr14'+(W<ar.width-2?' in':'')+'" style="left:'+(off-lf).toFixed(1)+'px;width:'+W.toFixed(1)+'px;height:'+(hp-UP-2).toFixed(1)+'px;background:url('+I+'hero-'+s.f+'.webp) center -'+UP+'px/'+W.toFixed(1)+'px auto no-repeat"></span>');
 set(dh,{'background':'#f7f1e3','padding-top':(hp-40-UP).toFixed(1)+'px','border-radius':'0','box-shadow':'none'});
 var tp=dh.querySelector('.dh-top');if(tp)set(tp,{'position':'absolute','left':(off+10).toFixed(1)+'px','width':(W-20).toFixed(1)+'px','top':'calc('+px(s.row)+' - '+(18+UP)+'px)','height':'36px','padding':'0','margin':'0','display':'flex','align-items':'center','justify-content':'space-between'});
 if(cd){var c=s.c;set(cd,{'position':'absolute','left':(off+c[0]*k).toFixed(1)+'px','top':'calc('+px(c[1])+' - '+UP+'px)','width':px(c[2]-c[0]),'height':px(c[3]-c[1]),'margin':'0','max-width':'none'});
  var b=cd.querySelector('.tdnG-tx b'),sm=cd.querySelector('.tdnG-tx small'),ro=(cd.getAttribute('aria-label')||'').split(':').slice(1).join(':').trim().replace(/-/g,'');
  cd.insertAdjacentHTML('beforeend','<span class="n14"><img src="'+I+'lotus-pink.webp" alt=""><span class="n14-t"><small>'+(sm?sm.textContent:'')+'</small><b class="'+(b?b.className:'')+'">'+(b?b.innerHTML:'')+'</b>'+(ro&&b&&/[\u0900-\u0C7F]/.test(b.textContent)?'<em>'+esc(ro)+'</em>':'')+'</span><i class="n14-a"><svg viewBox="0 0 24 24"><path d="M6.5 9.5 L12 15 L17.5 9.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></i></span>');
  b14Nm()}
 /* the picture starts at the very top, whatever the card did to the flow */
 var d=dh.getBoundingClientRect().top-app.getBoundingClientRect().top,m=parseFloat(getComputedStyle(dh).marginTop)||0;if(Math.abs(d)>.6)set(dh,{'margin-top':(m-d).toFixed(1)+'px'});lev()}
/* the name always fits between the lotus and the arrow */
window.b14Nm=function(){try{arFit()}catch(e){}var n=document.querySelector('#app .n14');if(!n)return;var t=n.querySelector('.n14-t'),b=t.querySelector('b'),e=t.querySelector('em'),im=n.querySelector('img');im.style.display='';
 [b,e].forEach(function(x){if(!x)return;x.style.fontSize='';var f=parseFloat(getComputedStyle(x).fontSize);
  if(x===b&&x.scrollWidth>t.clientWidth*1.25)im.style.display='none';
  var g=0;while(x.scrollWidth>t.clientWidth+.5&&f>9&&g++<40){f-=.6;x.style.fontSize=f+'px'}});
 var g=0,f=parseFloat(getComputedStyle(b).fontSize);while(t.scrollHeight>n.clientHeight+1&&f>13&&g++<20){f-=.8;b.style.fontSize=f+'px'}};
/* one-line card: long names get smaller until the arrow is inside the card */
function arFit(){var cd=document.querySelector('#app .tdnT.tdnG');if(!cd||!de.hasAttribute('data-tn8')||de.hasAttribute('data-s14'))return;var a=cd.querySelector('.tdnG-ar'),t=cd.querySelector('.tdnG-tx');if(!a||!t||!a.getBoundingClientRect().width)return;
 var f=parseFloat(t.style.fontSize)||1,g=0;while(a.getBoundingClientRect().right>cd.getBoundingClientRect().right-5&&f>.4&&g++<24){f-=.04;t.style.setProperty('font-size',f.toFixed(2)+'em')}}
/* Parayanam tab over the Change button */
/* the side tab rests beside the picture, not on the progress strip (until it is dragged) */
function tabUp(){var d=document.getElementById('partab'),p=document.querySelector('#app .p14');if(!d)return;if(d.dataset.u14){d.style.removeProperty('top');d.style.removeProperty('bottom');delete d.dataset.u14}
 if(!p||!S.hds||S.pty||view!=='home'||HT!=='today')return;var a=p.getBoundingClientRect(),t=d.getBoundingClientRect();if(!t.height||scrollY>40)return;if(t.bottom>a.top-4&&t.top<a.bottom+90){d.style.setProperty('top',Math.max(120,a.top-t.height-8).toFixed(0)+'px','important');d.style.setProperty('bottom','auto','important');d.dataset.u14=1}}
function chg(){try{tabUp()}catch(e){}var c=document.querySelector('#app .dh-slk3 .slk3-c'),p=document.querySelector('#partab .pt-tab');if(!c)return;c.style.marginRight='';if(!S.hds||!p)return;var a=c.getBoundingClientRect(),b=p.getBoundingClientRect();if(b.width&&a.right>b.left-4&&b.right>a.right-4&&a.bottom>b.top&&a.top<b.bottom)c.style.setProperty('margin-right',(a.right-b.left+8).toFixed(0)+'px','important')}

var A='html[data-p14]:not(#z1):not(#z2):not(#z3) body #app ',Q='html[data-p14="1"]:not(#z1):not(#z2):not(#z3) body #app ',M='html[data-s14]:not(#z1):not(#z2):not(#z3):not(#z4) body #app ';
css('b14home',
 Q+'.gx5,'+Q+'.hds-rib,'+Q+'.hds-pill{display:none!important}'+
 Q+'.p14{display:flex!important;align-items:center;position:relative;z-index:3;width:calc(100% - 40px);max-width:430px;margin:-8px auto 0;box-sizing:border-box;cursor:pointer;font-family:system-ui,-apple-system,sans-serif}'+
 '.p14-m{position:relative;z-index:2;flex:none;width:62px;height:62px;margin-right:-22px;background:url('+I+'med14-j.webp) center/100% 100% no-repeat;display:flex;align-items:center;justify-content:center;filter:drop-shadow(0 2px 4px rgba(50,30,10,.35))}'+
 '.p14-m::before{content:"";position:absolute;z-index:-1;inset:6px;border-radius:50%;background:radial-gradient(circle at 50% 35%,var(--a),var(--b))}.p14-m{isolation:isolate}'+
 '.p14-m b{font-weight:800;font-size:17px;line-height:1;color:var(--t);letter-spacing:-.02em}.p14-m b i{font-style:normal;font-size:.72em;margin-left:1px}'+
 '.p14-b{flex:1;min-width:0;height:50px;box-sizing:border-box;padding:5px 14px 8px 32px;display:flex;flex-direction:column;justify-content:space-between;border-radius:12px;border:2px solid #d9ad55;background:linear-gradient(180deg,var(--a),var(--b));box-shadow:0 3px 9px rgba(60,40,10,.28),inset 0 1px 0 rgba(255,255,255,.28)}'+
 '.p14-t{display:flex;justify-content:space-between;align-items:baseline;gap:8px;font-size:13.5px;line-height:1.15;font-weight:600;color:var(--t);white-space:nowrap}.p14-t b{font-weight:800;font-size:16px}.p14-t em{font-style:normal;font-weight:700}'+
 '.p14-r{position:relative;height:10px;border-radius:9px;background:var(--r);box-shadow:inset 0 1px 2px rgba(0,0,0,.35),0 0 0 1px rgba(217,173,85,.75)}.p14-r i{position:absolute;left:0;top:0;bottom:0;border-radius:9px;background:linear-gradient(180deg,#fff0b8,#f0c552 45%,#c98f24)}.p14-r img{position:absolute;top:50%;width:21px;height:auto;transform:translate(-50%,-50%);filter:drop-shadow(0 1px 1px rgba(60,30,0,.5))}'+
 '.p14-teal{--a:#178282;--b:#0b5557;--t:#fff6dc;--r:rgba(0,40,42,.55)}.p14-ruby{--a:#a8203a;--b:#741024;--t:#fff3da;--r:rgba(60,0,14,.5)}.p14-amber{--a:#d9742a;--b:#a3420f;--t:#fff6e2;--r:rgba(90,25,0,.45)}.p14-cream{--a:#fffaf0;--b:#f7ead0;--t:#6b3f10;--r:#e6d3ac}'+
 Q+'.pl14{display:block;position:relative;z-index:2;width:min(58%,232px);margin:2px auto 0}.pl14 img{display:block;width:100%;height:auto}'+
 'html[data-p14="1"][data-hds]:not([data-gx]):not(#z1):not(#z2):not(#z3) body #app .p14{margin-top:-6px;margin-bottom:4px}'+['pk','ck','lt','pk2','ck2','lt2'].map(function(v){return 'html[data-p14="1"][data-hds="'+v+'"]:not(#z1):not(#z2):not(#z3) body #app .p14{margin-top:'+(/^lt/.test(v)?-62:-38)+'px;margin-bottom:8px}'}).join('')+
 /* Learning now: same edges as Today's practice */
 A+'.dh-slk3{width:calc(100% - 40px)!important;max-width:none!important;margin-left:auto!important;margin-right:auto!important;box-sizing:border-box!important}'+
 
 /* F, G: the arrow sat on the edge of the Today's name card */
 ['F','G'].map(function(v){return 'html[data-gn][data-tn8][data-gx="'+v+'"]:not(#z1):not(#z2) body #app .tdnT.tdnG .tdnG-ar{position:static!important;right:auto!important;left:auto!important;top:auto!important;transform:none!important;flex:none!important;margin:0!important}html[data-gn][data-tn8][data-gx="'+v+'"]:not(#z1):not(#z2) body #app .tdnT.tdnG .tdnG-tx{position:static!important;inset:auto!important}'}).join('')+
 /* J K M N O: Gemini's own card, live words on it */
 M+'.tdnT.tdnG{background:none!important;border:0!important;box-shadow:none!important;padding:0!important;filter:none!important;display:block!important;translate:none!important;z-index:6!important;overflow:visible!important}'+
 M+'.tdnT.tdnG::before,'+M+'.tdnT.tdnG::after,'+M+'.tdnG-tx,'+M+'.tdnG-ar,'+M+'.tdnG-rib{display:none!important}'+
 M+'.dh .dh-top{translate:none!important;z-index:5}'+M+'.dh .dh-c{display:none!important}'+M+'.p14{margin-top:0}'+'html[data-p14="1"][data-gx="G"]:not(#z1):not(#z2):not(#z3) body #app .p14{margin-top:8px}'+'.fr14{position:absolute;top:0;z-index:0}.fr14.in{border-radius:0 0 22px 22px;box-shadow:0 3px 10px rgba(60,40,10,.3)}.fr14.in::after{content:"";position:absolute;inset:-2px 0 0;border:2px solid #d9ad55;border-radius:0 0 22px 22px;pointer-events:none}'+M+'.pl14{width:min(52%,206px);margin-top:-3px}'+M+'.dh-slk3{margin-top:-2px!important}'+
 '.n14{position:absolute;inset:0;display:flex;align-items:center;gap:6px;padding:0 4px}.n14>img{width:30px;height:auto;flex:none}.n14-t{flex:1;min-width:0;text-align:center;white-space:nowrap;display:flex;flex-direction:column;align-items:center}.n14-t small{font:800 10.5px/1.2 system-ui,sans-serif;letter-spacing:.07em;text-transform:uppercase;color:#8a5a1c}.n14-t b{font-size:23px;line-height:1.22;font-weight:800;color:#7c4610;max-width:none}.n14-t em{font:600 12.5px/1.2 system-ui,sans-serif;color:#7a5a2a}'+
 '.n14-a{flex:none;width:30px;height:30px;border-radius:50%;background:radial-gradient(circle at 50% 35%,#a8283c,#6d1222);color:#ffe7ae;box-shadow:0 0 0 2px #dcb05a,0 2px 5px rgba(60,20,0,.35);display:flex;align-items:center;justify-content:center}.n14-a svg{width:19px;height:19px}'+
 /* revisions left */
 '.b14rv{display:flex;align-items:center;justify-content:center;gap:8px;margin:4px auto 2px;padding:4px 12px;width:max-content;max-width:94%;box-sizing:border-box;border-radius:999px;background:#fff7e2;border:1px solid #e5c987;color:#7a3f08;font:700 .84rem/1.25 system-ui,sans-serif}.b14rv.lg{font-weight:600;font-size:.78rem;border-radius:12px;margin:8px auto 2px;width:auto;max-width:100%;background:none;border:0;padding:0}'+
 '#app .b14rv.b14rv span{background:none!important;padding:0!important;border:0!important;color:inherit!important;font:inherit}'+
 '.b14dt{display:inline-flex;gap:3px;flex:none}.b14dt i{width:7px;height:7px;border-radius:50%;box-sizing:border-box;border:1.5px solid #b98432;background:#fff}.b14dt i.d{background:#2f8a57;border-color:#2f8a57}.b14dt i.c{background:#e58a1b;border-color:#b5600a}'+
 '#app .b14n{display:inline-flex!important;flex-direction:column;align-items:center;justify-content:center;gap:2px;line-height:1.05!important}#app .b14n .b14dt i{width:6px;height:6px;border-width:1px}'+
 /* narrow phones: the level and the count ran into each other */
 '@media(max-width:374px){html:not(#z1):not(#z2):not(#z3):not(#z4) body #app .tcard .thead .thl2{font-size:13.5px!important;white-space:nowrap}html:not(#z1):not(#z2):not(#z3):not(#z4) body #app .tcard .thead .lvch{font-size:11px!important;padding-left:4px!important;padding-right:0!important}html:not(#z1):not(#z2):not(#z3):not(#z4) body #app .tcard .thead .tck-n{font-size:11px!important}}'+
 '@keyframes b14gl{0%,100%{box-shadow:0 0 0 0 rgba(224,150,20,0)}30%,70%{box-shadow:0 0 0 5px rgba(224,150,20,.5)}}.b14gl{animation:b14gl 1.1s ease-in-out 2!important}');
/* settings: the new pictures and the strip */
GX4.forEach(function(x){if(x[0]==='gxJ')x[1]='J · Sunrise, ruby bar';if(x[0]==='gxK')x[1]='K · Sunrise, lotus bar'});
GX4.push(['gxM','M · Garuḍa in front ✨ new'],['gxN','N · Seated on the lotus ✨ new'],['gxO','O · Vaikuṇṭha arch ✨ new']);
var _hp=hdsSet;hdsSet=function(){return _hp.apply(this,arguments)+(S.hds?'<div class="mute" style="font-size:.78rem;margin:8px 0 4px;font-weight:700">'+T('Progress bar on these designs','ఈ డిజైన్లలో ప్రగతి పట్టీ','इन डिज़ाइनों में प्रगति पट्टी')+'</div>'+chips('pb14',S.pb14==='o'?'o':'',[['',T('Clear, big numbers ★','స్పష్టంగా, పెద్ద అంకెలు ★','साफ़, बड़े अंक ★')],['o',T('Small line (as before)','చిన్న గీత (ముందులాగే)','छोटी रेखा (पहले जैसी)')]]):'')};

/* ================= 8. stotras: one card per verse ================= */
function stv(d){return d.id==='nk'||d.id==='lk'}
/* [{n, sp:[speaker], l:[lines]}] — a verse ends at ॥ ; a speaker line belongs to the verse it introduces */
function groups(p){var G=[],g={sp:'',l:[]},push=function(){if(g.l.length||g.sp){G.push(g)}g={sp:'',l:[]}};
 p.l.forEach(function(l){if(l==='~'){if(g.l.length)push();return}if(l.charAt(0)==='@'){if(g.l.length)push();g.sp=(g.sp?g.sp+' ':'')+l.slice(1);return}
  var m=/\s*॥\s*(\d+)\s*॥\s*$/.exec(l),e=/॥\s*$/.test(l);if(m){g.n=m[1];l=l.slice(0,m.index)}else l=l.replace(/\s*॥\s*$/,'');var h=/\s*।\s*$/.test(l);l=l.replace(/\s*।\s*$/,'');g.l.push([l,m||e?2:h?1:0]);if(m||e)push()});push();return G}
window.b14Tx=function(d,p,i,scr){if(!stv(d))return '';var G=groups(p),own=G.some(function(g){return g.n}),c=0,mk=function(k){return k===2?'<i class="v14-d2">॥</i>':k===1?'<i class="v14-d1">।</i>':''};
 return '<div class="b10-tx v14">'+G.map(function(g){var h='';if(g.sp)h+='<div class="b10-sp">'+esc(scr(g.sp))+'</div>';if(!g.l.length)return h;var n=own?g.n:(G.length>1&&g.l.length>1?++c:'');
  return h+'<div class="v14-c"><span class="v14-n"><b>'+(n||'❖')+'</b></span>'+g.l.map(function(x){return '<div class="v14-l"><span>'+esc(scr(x[0]))+(x[1]?' '+mk(x[1]):'')+'</span></div>'}).join('')+'</div>'}).join('')+'</div>'};
/* one letter size for the whole stotra: the longest line just fits the row; very long lines break evenly into two */
function stFit(){var o=document.getElementById('b10rd');if(!o)return;var L=[].slice.call(o.querySelectorAll('.v14-l'));if(!L.length)return;var bx=o.querySelector('.v14'),a=(+S.rdfs||0),W=L[0].clientWidth-2,wd;
 bx=o.querySelectorAll('.v14');bx.forEach(function(x){x.style.setProperty('--v14','20px')});L.forEach(function(l){l.classList.add('nw')});
 wd=L.map(function(l){return l.firstChild.getBoundingClientRect().width}).sort(function(x,y){return x-y});
 var cut=wd[Math.floor((wd.length-1)*.94)]||1,f=Math.max(16,Math.min(innerWidth>700?30:23,20*W/cut*.985))*(1+a*.1);
 bx.forEach(function(x){x.style.setProperty('--v14',f.toFixed(1)+'px')});L.forEach(function(l){if(l.firstChild.getBoundingClientRect().width>W)l.classList.remove('nw')})}
window.b14StFit=stFit;
new MutationObserver(function(){var o=document.getElementById('b10rd');if(o&&!o.dataset.f14){o.dataset.f14=1;new MutationObserver(function(){stFit()}).observe(o,{childList:true})}if(o)stFit()}).observe(document.body,{childList:true});
window.addEventListener('resize',function(){setTimeout(stFit,80)});
css('b14st','#b10rd .b10-pt:has(.v14){padding-left:7px!important;padding-right:7px!important}#b10rd .v14{display:flex;flex-direction:column;gap:12px;font-size:var(--v14,20px)!important;padding-top:8px}#b10rd .v14-c{position:relative;border:1px solid #ecd7a6;border-radius:14px;background:linear-gradient(180deg,#fffef9,#fff8e8);padding:20px 4px 10px;text-align:center}'+
 '#b10rd .v14-n{position:absolute;left:50%;top:-13px;transform:translateX(-50%);min-width:30px;height:26px;padding:0 7px;box-sizing:border-box;border-radius:999px;background:linear-gradient(180deg,#8c2334,#641425);border:1.5px solid #dcb05a;display:flex;align-items:center;justify-content:center}#b10rd .v14-n b{font:800 14px/1 system-ui,sans-serif;color:#ffe9b8}'+
 '#b10rd .v14-l{line-height:1.62;color:#3b1d10}#b10rd .v14-l.nw{white-space:nowrap}#b10rd .v14-l:not(.nw){text-wrap:balance}#b10rd .v14-l+.v14-l{border-top:1px dashed #f0dfb8}#b10rd .v14-l i{font-style:normal;font-weight:700}#b10rd .v14-d1{color:#c88a12}#b10rd .v14-d2{color:#8c2334}#b10rd .v14 .b10-sp{align-self:center;margin:0 0 4px}#b10rd .v14 .v14-c:first-child{margin-top:6px}'+
 '@media(min-width:700px){#b10rd .b10-rd{max-width:760px;margin-left:auto;margin-right:auto}}');

/* ================= 9. books inside the app ================= */
var PD={};
function pdClose(){var o=document.getElementById('b14pd');if(PD.io)PD.io.disconnect();if(PD.task)try{PD.task.destroy()}catch(e){}if(o)o.remove();PD={};document.body.style.overflow=PDO;try{if(history.state&&history.state.b14pd)history.back()}catch(e){}}
var PDO='';
function pdMsg(h){var m=document.querySelector('#b14pd .pd-m');if(m){m.innerHTML=h;m.style.display=h?'':'none'}}
function pdLib(cb){if(window.pdfjsLib)return cb();var s=document.createElement('script');s.src='lib/pdfjs/pdf.min.js';s.onload=function(){pdfjsLib.GlobalWorkerOptions.workerSrc='lib/pdfjs/pdf.worker.min.js';cb()};s.onerror=function(){cb(1)};document.head.appendChild(s)}
window.b14Pdf=function(url,title){if(document.getElementById('b14pd'))return;PDO=document.body.style.overflow;document.body.style.overflow='hidden';var key='p:'+url.split('/').pop(),sv0=(S.bkpg||{})[key]||1;
 var o=document.createElement('div');o.id='b14pd';o.className='notr';o.innerHTML='<div class="pd-h"><button data-b14="pdx" aria-label="Close">✕ '+T('Close','మూసివేయండి','बंद')+'</button><b>'+esc(title)+'</b><span><button data-b14="pdz" data-v="-1" aria-label="Smaller">A−</button><button data-b14="pdz" data-v="1" aria-label="Bigger">A+</button></span></div><div class="pd-s"></div><div class="pd-f"><button data-b14="pdg" data-v="-1">‹</button><label>'+T('Page','పేజీ','पृष्ठ')+' <input inputmode="numeric" value="'+sv0+'"> <span>/ …</span></label><button data-b14="pdg" data-v="1">›</button></div><div class="pd-m"></div>';
 document.body.appendChild(o);try{history.pushState({b14pd:1},'')}catch(e){}
 var bad=function(){pdMsg('<b>'+T('This book could not be opened.','పుస్తకం తెరుచుకోలేదు.','पुस्तक नहीं खुली।')+'</b><br>'+T('Check the internet and try again.','ఇంటర్నెట్ చూసి మళ్ళీ ప్రయత్నించండి.','इंटरनेट देखकर फिर कोशिश करें।')+'<br><button data-b14="pdx">‹ '+T('Back to the app','యాప్‌కు తిరిగి','ऐप पर वापस')+'</button>')};
 pdMsg(T('Opening the book…','పుస్తకం తెరుస్తోంది…','पुस्तक खुल रही है…'));
 pdLib(function(er){if(er||!document.getElementById('b14pd'))return er&&bad();var t=pdfjsLib.getDocument({url:url,disableAutoFetch:true,rangeChunkSize:262144});PD.task=t;PD.key=key;PD.z=1;
  t.onProgress=function(p){if(!PD.doc&&p.total)pdMsg(T('Opening the book…','పుస్తకం తెరుస్తోంది…','पुस्तक खुल रही है…')+' '+Math.min(99,Math.round(100*p.loaded/p.total))+'%')};
  t.promise.then(function(d){PD.doc=d;return d.getPage(1)}).then(function(pg){var vp=pg.getViewport({scale:1});PD.r=vp.height/vp.width;o.querySelector('.pd-f span').textContent='/ '+PD.doc.numPages;pdMsg('');pdBuild(sv0)}).catch(function(){if(PD.task===t)bad()})})};
function pdBuild(n){var s=document.querySelector('#b14pd .pd-s');if(!s)return;if(PD.io)PD.io.disconnect();var W=Math.min(s.clientWidth-12,820)*PD.z,h='';PD.W=W;PD.q={};for(var i=1;i<=PD.doc.numPages;i++)h+='<div class="pd-p" data-n="'+i+'" style="width:'+W.toFixed(0)+'px;height:'+(W*PD.r).toFixed(0)+'px"><em>'+i+'</em></div>';s.innerHTML=h;
 PD.io=new IntersectionObserver(function(es){es.forEach(function(e){var k=+e.target.dataset.n;if(e.isIntersecting)pdDraw(e.target,k);else{var c=e.target.querySelector('canvas');if(c){c.width=0;c.remove()}delete PD.q[k]}})},{root:s,rootMargin:'90% 0px'});
 s.querySelectorAll('.pd-p').forEach(function(x){PD.io.observe(x)});pdTo(n);s.onscroll=function(){var m=s.scrollTop+s.clientHeight*.4,k=Math.max(1,Math.min(PD.doc.numPages,Math.floor((m-6)/(PD.W*PD.r+8))+1));if(k!==PD.n){PD.n=k;var i=document.querySelector('#b14pd input');if(i&&document.activeElement!==i)i.value=k;clearTimeout(PD.sv);PD.sv=setTimeout(function(){S.bkpg=S.bkpg||{};S.bkpg[PD.key]=k;sv()},600)}}}
function pdTo(n){var s=document.querySelector('#b14pd .pd-s');if(!s||!PD.doc)return;n=Math.max(1,Math.min(PD.doc.numPages,n||1));PD.n=n;s.scrollTop=(n-1)*(Math.round(PD.W*PD.r)+8);var i=document.querySelector('#b14pd input');if(i)i.value=n}
function pdDraw(el,k){if(PD.q[k])return;PD.q[k]=1;var D=PD.doc;D.getPage(k).then(function(pg){if(PD.doc!==D||!PD.q[k])return;var v0=pg.getViewport({scale:1}),dpr=Math.min(2.5,window.devicePixelRatio||1),vp=pg.getViewport({scale:PD.W/v0.width*dpr}),c=document.createElement('canvas');c.width=vp.width;c.height=vp.height;return pg.render({canvasContext:c.getContext('2d'),viewport:vp}).promise.then(function(){if(PD.q&&PD.q[k]){var o=el.querySelector('canvas');if(o)o.remove();el.appendChild(c)}})}).catch(function(){})}
window.addEventListener('popstate',function(){if(document.getElementById('b14pd')){var o=document.getElementById('b14pd');if(PD.io)PD.io.disconnect();if(PD.task)try{PD.task.destroy()}catch(e){}o.remove();PD={};document.body.style.overflow=PDO}});
document.addEventListener('change',function(e){if(e.target.matches&&e.target.matches('#b14pd input'))pdTo(parseInt(e.target.value,10))});
css('b14pdcss','#b14pd{position:fixed;inset:0;z-index:100000;background:#efe6d2;display:flex;flex-direction:column;font-family:system-ui,-apple-system,sans-serif;color:#4a1a14}#b14pd .pd-h,#b14pd .pd-f{flex:none;display:flex;align-items:center;gap:8px;justify-content:space-between;padding:8px 10px;background:#fffaf0;border-bottom:1.5px solid #dcb05a}#b14pd .pd-h{padding-top:calc(8px + env(safe-area-inset-top))}#b14pd .pd-f{border:0;border-top:1.5px solid #dcb05a;padding-bottom:calc(8px + env(safe-area-inset-bottom));justify-content:center;gap:16px}#b14pd .pd-h b{flex:1;text-align:center;font-size:1rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'+
 '#b14pd button{min-height:42px;min-width:44px;padding:0 12px;border-radius:12px;border:1.5px solid #dcb05a;background:#7a1f2b;color:#fff3d6;font:700 15px system-ui,sans-serif;cursor:pointer}#b14pd .pd-h span{display:flex;gap:6px}#b14pd .pd-h span button,#b14pd .pd-f button{background:#fff;color:#7a1f2b}#b14pd .pd-f button{font-size:22px}#b14pd input{width:56px;height:38px;text-align:center;font:700 16px system-ui;border:1.5px solid #dcb05a;border-radius:10px;background:#fff;color:#4a1a14}'+
 '#b14pd .pd-s{flex:1;overflow:auto;-webkit-overflow-scrolling:touch;padding:6px}#b14pd .pd-p{position:relative;margin:0 auto 8px;background:#fff;box-shadow:0 1px 5px rgba(60,40,10,.25)}#b14pd .pd-p canvas{position:absolute;inset:0;width:100%;height:100%}#b14pd .pd-p em{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:600 15px system-ui;color:#c9b48a}'+
 '#b14pd .pd-m{position:absolute;left:24px;right:24px;top:36%;margin:auto;max-width:420px;text-align:center;background:#fffaf0;border:1.5px solid #dcb05a;border-radius:16px;padding:18px;line-height:1.6}#b14pd .pd-m button{margin-top:10px}');
/* where to come back to, for 404.html */
try{if(!PVW)localStorage.setItem('sg_page',location.pathname)}catch(e){}

/* ================= clicks ================= */
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-b14]');if(!b)return;e.preventDefault();e.stopPropagation();var a=b.getAttribute('data-b14'),v=b.getAttribute('data-v');
 if(a==='pdx'){pdClose();return}if(a==='pdg'){pdTo(PD.n+(+v));return}if(a==='pdz'){if(PD.doc){PD.z=Math.max(1,Math.min(2.4,PD.z+(+v)*.35));pdBuild(PD.n)}return}
 if(a==='vbell'){S.vbell=v;sv();if(v){BAok=1;BAt=0;ringV(v)}render();return}
 if(a==='tipm'||a==='b14ra'||a==='pb14'){S[a]=v;sv();RAC={};render(a==='pb14'?1:0);return}},true);

/* ================= render ================= */
function run(){try{styD()}catch(e){}try{homeX()}catch(e){console.log(e)}try{b14Nm()}catch(e){}try{rvShow()}catch(e){console.log(e)}try{chg()}catch(e){}}
var _r=render;render=function(t){var k0=LASTK,y=scrollY;de.removeAttribute('data-s14');de.removeAttribute('data-p14');var r=_r.apply(this,arguments),k=setKey();LASTK=k;if(t&&k&&k===k0)scrollTo(0,y);run();setTimeout(run2,120);setTimeout(run2,520);return r};
function run2(){try{b14Nm()}catch(e){}try{chg()}catch(e){}try{if(view!=='home')raFill()}catch(e){}}
window.addEventListener('resize',function(){setTimeout(run,90)});
render(1);
})();
