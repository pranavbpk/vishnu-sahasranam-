/* b611 (17 Dec 2026, owner's list after his iPhone screenshot):
   1 Design G: no plain teal strip above the picture. The strip (picture moved down 34 px in b609 to keep the
     icons off the Lord) is filled with a mirror of the picture's own top edge, so it runs to the top with no line.
   2 Today's name (one-line card): name less bold (700, lighter shadow). Same size and colour.
   3 Parayanam All verses + Book: the current line is softly highlighted again AND the chanted word lights up
     (b610 had removed the line band everywhere). One verse unchanged.
   4 Mārgaḻi: tapping the day strip on Today opens Tiruppāvai at today's pāśuram; the Special day sheet also
     gets a "Read today's pāśuram" button.
   5 Śrī Lakṣmī Aṣṭottaram added to Stotras & books (p611.py adds it to STX, the shelf and the Learn rows).
   6 Copy my look no longer copies the Home design (p611.py adds hds to LKNO).
   7 Learn: fewer ways to the full chant. "Chant along with the book" row and "The full chant" row removed;
     Parayanam card gets "Verses & times" (same sheet). Revise › Listen to all: the Chant-along option hidden.
   8 Mini players (Swadhyayam class, whole chant, also when tucked): maroon with a gold edge, like the
     Parayanam tab, so they stand out on every design. */
(function(){
function T(en,te,hi){return S.lang==='te'?te:S.lang==='hi'?hi:en}
var Z='html body:not(#z1) ';
var css=
/* 1 design G: mirror of the picture's top edge fills the 34 px strip (and the status-bar area) */
'html[data-gn][data-gx="G"] body #app .dh.dh-circ{isolation:isolate}'+
'html[data-gn][data-gx="G"] body:not(#z1) #app .dh.dh-circ::before{content:""!important;display:block!important;position:absolute!important;left:0!important;right:0!important;width:auto!important;top:calc(-1 * env(safe-area-inset-top, 0px))!important;height:calc(34px + env(safe-area-inset-top, 0px))!important;background:url(img/gem2/band-g.webp) center top/100% auto no-repeat!important;transform:scaleY(-1)!important;z-index:-1!important;pointer-events:none!important;border-radius:0!important;opacity:1!important;margin:0!important;inset:auto 0 auto 0}'+
/* 2 Today's name: a little less bold */
'html[data-gn][data-tn8] body #app .tdnT.tdnG .tdnG-tx b{font-weight:700!important;text-shadow:0 1px 0 #ffe7a6!important}'+
/* 3 Parayanam: line band + word in All verses and Book */
'.fnp.v-book:not(#z1) .fc2t>div.lnon,.fnp.v-list:not(#z1) .fc2t>div.lnon{background:color-mix(in srgb,var(--hl) 26%,transparent)!important;border-radius:8px;box-shadow:0 0 0 3px color-mix(in srgb,var(--hl) 26%,transparent)!important;transition:background .2s}'+
'.fnp.v-book:not(#z1) .fc2dl:has(.fwon),.fnp.v-list:not(#z1) .fc2dl:has(.fwon){background:color-mix(in srgb,var(--hl) 14%,transparent);border-radius:8px;box-shadow:0 0 0 3px color-mix(in srgb,var(--hl) 14%,transparent)}'+
/* 4 Mārgaḻi button in the Special day sheet */
'.b11-tp{display:block;width:100%;margin:4px 0 12px;padding:12px 14px;border-radius:14px;border:1.5px solid #d9a62e;background:linear-gradient(135deg,#7a1f2b,#5a1520);color:#fff;font:700 1rem/1.25 inherit;text-align:center}'+
/* 7 Revise › Listen to all: no Chant-along option (it lives in Parayanam now) */
'#b10ch [data-b10="cab"]{display:none!important}'+
'.lpar .lpx-l button{white-space:nowrap}'+
/* 8 mini players: maroon + gold */
Z+'#npbar.on,'+Z+'#fcbar.on{background:linear-gradient(135deg,#7a1f2b,#5a1520)!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;border:1.5px solid #d9a62e!important;color:#fff!important;box-shadow:0 6px 18px rgba(60,10,10,.32)!important}'+
Z+'#npbar.on.tk,'+Z+'#fcbar.on.tk{border-right:0!important}'+
Z+'#npbar .np-t,'+Z+'#fcbar .fb-t,'+Z+'#npbar .np-x b,'+Z+'#fcbar .fb-x b{color:#fff!important}'+
Z+'#npbar .np-x small,'+Z+'#fcbar .fb-x small,'+Z+'#npbar .np-c,'+Z+'#fcbar .fb-c{color:#f6dfa6!important}'+
Z+'#npbar .np-p,'+Z+'#fcbar .fb-p{background:#f2c14e!important;color:#5a1520!important}'+
Z+'#npbar .np-bar,'+Z+'#fcbar .np-bar{background:rgba(255,255,255,.22)!important}'+
Z+'#npbar .np-bar u,'+Z+'#fcbar .np-bar u{background:#f2c14e!important}'+
Z+'#npbar.on::before,'+Z+'#fcbar.on::before{background:rgba(255,255,255,.4)!important}'+
Z+'#npbar.on button,'+Z+'#fcbar.on button{color:#fff}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

/* 4 Mārgaḻi → Tiruppāvai */
function mg(){try{var t=b83Today();return t.sp&&t.sp.k==='dhm'?(t.sp.n||1):0}catch(e){return 0}}
function openTp(){var x=document.createElement('button');x.setAttribute('data-b10','rdo');x.setAttribute('data-v','tp');x.style.display='none';document.body.appendChild(x);x.click();x.remove()}
window.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('#b89st,[data-b11="tp"]');if(!t)return;
 if(t.id==='b89st'&&!mg())return;e.stopPropagation();e.preventDefault();try{b85Close()}catch(x){}openTp()},true);
if(typeof b85DaySheet==='function'){var _ds=b85DaySheet;b85DaySheet=function(){var h=_ds.apply(this,arguments),n=mg();
 if(n&&h.indexOf('b11-tp')<0)h=h.replace('<div class="b85dk">','<button class="b11-tp" data-b11="tp">📖 '+T('Read today’s pāśuram '+n+' ›','ఈరోజు పాశురము '+n+' చదవండి ›','आज का पाशुरम '+n+' पढ़ें ›')+'</button><div class="b85dk">');return h}}

/* 7 Learn: one Parayanam card, Read on my own */
function learn611(){if(view!=='home'||HT!=='lib'||OWNP||LP)return;var app=document.getElementById('app');if(!app)return;
 app.querySelectorAll('.lrow[data-b10="cab"],.lrow[data-act="fcread2"]').forEach(function(r){var p=r.parentElement;r.remove();if(p&&p.classList.contains('rlist')&&!p.children.length)p.remove()});
 var l=app.querySelector('.lpar .lpx-l');if(l&&!l.querySelector('[data-b10="cab"]'))l.insertAdjacentHTML('afterbegin','<button data-b10="cab">🔢 '+T('Verses & times','శ్లోకాలు & సార్లు','श्लोक और बार')+'</button>');
 var bk=app.querySelector('.lpar .lpx-l [data-act="parbook"]');if(bk&&!bk.getAttribute('data-b11')){bk.setAttribute('data-b11','1');bk.textContent='📖 '+T('Book','పుస్తకం','पुस्तक')}
 var s=app.querySelector('.lpar .lpx-tx small');if(s&&!s.getAttribute('data-b11')){s.setAttribute('data-b11','1');s.textContent=T('Guru chants · each word lights up','గురువు పఠిస్తారు · ప్రతి పదం వెలుగుతుంది','गुरु पढ़ते हैं · हर शब्द चमकता है')}}
var _r=render;render=function(){var r=_r.apply(this,arguments);try{learn611()}catch(e){console.log(e)}return r};
try{learn611()}catch(e){}
})();
