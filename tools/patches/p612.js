/* b612 (17 Dec 2026, owner's list 3:50 pm):
   1 Home top: Gemini designs (D–L) back to this morning's look (build 608): b609's "icons clear of the Lord"
     (smaller D/E/F pictures, G picture moved down = the strip, H–L soft band) and b610's card nudge undone
     (p612.py). Other picture designs default back to their morning look ("As this morning ★"; Neat is a choice).
     "As now" untouched.
   2 Today's name card (picture designs): pink lotus; ▾ is maroon with a gold ring and gold arrow.
   3 Language & display: the Preview starts folded as a small "👁 Preview" button. When you change something it
     opens for about 7 seconds, then folds again. Tap the button to keep it open.
   4 Mārgaḻi: the day strip opens the Special day sheet again (it says what Mārgaḻi is), now with today's
     pāśuram picture and a "Read today's pāśuram" button after the explanation.
   5 Tiruppāvai pictures from the owner's booklet: img/tp/p1–p30.webp beside each pāśuram, Āṇḍāḷ (cover) for the taniyans.
   6 Reader (Tiruppāvai, Nārāyaṇa Kavacham, Lakṣmī Aṣṭottaram): "… uvāca" lines as a maroon ribbon; verse numbers
     as a gold-ringed badge; । gold and ॥ maroon at the line ends; top bar stays on screen; big clear Close at the
     bottom; ▶ Auto-scroll with Slow / Normal / Fast (tap the page to pause).
   7 Learn: "Chant along with the book" and "The full chant" rows are back (b611's merge undone in p612.py). */
(function(){
function T(en,te,hi){return S.lang==='te'?te:S.lang==='hi'?hi:en}
var Z='html body:not(#z1) ';
var css=
/* 2 Today's name card on picture designs */
'html[data-gn] body:not(#z1) #app .tdnT.tdnG::before{background-image:url(img/gem2/lotus-pink.webp)!important}'+
'html[data-gn] body:not(#z1) #app .tdnT.tdnG .tdnG-ar{background:radial-gradient(circle at 40% 30%,#a8323f 0%,#7a1f2b 55%,#561019 100%)!important;color:#ffd86b!important;box-shadow:0 0 0 2px #f3d27a,0 0 10px 2px rgba(217,166,46,.55),0 2px 4px rgba(0,0,0,.3)!important;animation:b12glow 2.6s ease-in-out infinite!important}'+
'@keyframes b12glow{0%,100%{box-shadow:0 0 0 2px #f3d27a,0 0 8px 1px rgba(217,166,46,.45),0 2px 4px rgba(0,0,0,.3)}50%{box-shadow:0 0 0 2px #f3d27a,0 0 15px 4px rgba(217,166,46,.75),0 2px 4px rgba(0,0,0,.3)}}'+
'@media (prefers-reduced-motion:reduce){html[data-gn] body:not(#z1) #app .tdnT.tdnG .tdnG-ar{animation:none!important}}'+
/* 4 Mārgaḻi sheet */
'.b12-mg{display:flex;gap:12px;align-items:center;margin:2px 0 12px;padding:10px;border-radius:14px;background:#fff6e6;border:1px solid #ecd3a0}'+
'.b12-mg img{width:88px;height:88px;object-fit:contain;border-radius:10px;background:#fff;flex:none}'+
'.b12-mg p{margin:0;font-size:.92rem;line-height:1.4;color:#4a3420}'+
/* 5 pictures in the reader */
'.b12-pic{float:right;width:44%;max-width:190px;margin:2px 0 8px 10px;border-radius:12px;background:#fffdf8;shape-outside:margin-box}'+
'.b12-pic.tan{float:none;display:block;width:100%;max-width:none;margin:0 0 10px;border-radius:14px}'+
'.b10-pt::after{content:"";display:block;clear:both}'+
/* 6 reader look */
'#b10rd.b10-full>.b10-rd{align-self:flex-start;height:auto!important;min-height:100%}'+
'#b10rd .b10-rdt{position:sticky;top:0;z-index:5;background:#fbf6ec;padding-top:calc(8px + env(safe-area-inset-top,0px));padding-bottom:8px;box-shadow:0 6px 10px -8px rgba(60,40,10,.35)}'+
'#b10rd .b10-sp{display:inline-block;margin:10px 0 6px;padding:4px 14px;border-radius:999px;background:linear-gradient(135deg,#7a1f2b,#5a1520);color:#ffe08a;font-weight:700;letter-spacing:.02em;border:1px solid #d9a62e}'+
'#b10rd .b12-n{display:inline-block;min-width:1.5em;margin-left:4px;padding:0 5px;border-radius:999px;border:1.5px solid #d9a62e;background:#fff3d6;color:#7a1f2b;font-weight:800;font-size:.82em;text-align:center;line-height:1.5;vertical-align:.08em}'+
'#b10rd .b12-d1{color:#c8901a;font-weight:700}#b10rd .b12-d2{color:#7a1f2b;font-weight:800}'+
'html body:not(#z1) #b10rd .b10-rd .b10-go[data-b10=rdx]{display:block!important;width:100%!important;margin:18px 0 calc(90px + env(safe-area-inset-bottom,0px))!important;padding:14px!important;border-radius:16px!important;border:2px solid #d9a62e!important;background:linear-gradient(135deg,#7a1f2b,#5a1520)!important;color:#fff!important;font-weight:700!important;font-size:1.05rem!important;box-shadow:0 4px 12px rgba(90,21,32,.3)!important}'+
/* auto-scroll control */
'#b12as{position:fixed;z-index:320;right:12px;bottom:calc(14px + env(safe-area-inset-bottom,0px));display:flex;align-items:center;gap:6px;padding:6px;border-radius:999px;background:linear-gradient(135deg,#7a1f2b,#5a1520);border:1.5px solid #d9a62e;box-shadow:0 6px 16px rgba(60,10,10,.35);font:600 14px/1 system-ui,-apple-system,sans-serif}'+
'#b12as button{border:0;border-radius:999px;padding:9px 12px;background:transparent;color:#fff;font:inherit}'+
'#b12as .go{background:#f2c14e;color:#5a1520;font-weight:800}'+
'#b12as .sp[aria-pressed=true]{background:rgba(255,255,255,.22);color:#ffe08a}'+
'#b12as:not(.on) .sp{display:none}';
var st=document.createElement('style');st.id='b612';st.textContent=css;document.head.appendChild(st);

/* 5 pictures */
window.b12Pic=function(did,id,i){if(did!=='tp')return '';
 if(/^p\d+$/.test(id))return '<img class="b12-pic" src="img/tp/'+id+'.webp" alt="" loading="lazy" onerror="this.remove()">';
 if(i===0)return '<img class="b12-pic tan" src="img/tp/taniyan.webp" alt="Śrī Āṇḍāḷ" loading="lazy" onerror="this.remove()">';return ''};
/* 6 numbers and dandas */
window.b12Ln=function(h){
 h=h.replace(/(॥|\|\|)\s*(\d+)\s*(॥|\|\|)/g,'<b class="b12-n">$2</b>');
 h=h.replace(/॥|\|\|/g,'<i class="b12-d2">॥</i>').replace(/।|\|/g,function(m){return '<i class="b12-d1">'+m+'</i>'});
 return h};

/* 4 Mārgaḻi sheet: what it is, today's picture, then the link */
function mg(){try{var t=b83Today();return t.sp&&t.sp.k==='dhm'?(t.sp.n||1):0}catch(e){return 0}}
if(typeof b85DaySheet==='function'){var _ds=b85DaySheet;b85DaySheet=function(){var h=_ds.apply(this,arguments),n=mg();if(!n||h.indexOf('b12-mg')>=0)return h;
 var box='<div class="b12-mg"><img src="img/tp/p'+n+'.webp" alt="" onerror="this.remove()"><p>'+T('Mārgaḻi is the holiest month for Śrī Vaiṣṇavas. Each morning one pāśuram of Śrī Āṇḍāḷ’s Tiruppāvai is sung, 30 in all. Today is pāśuram '+n+'.','మార్గళి శ్రీవైష్ణవులకు అత్యంత పవిత్రమైన మాసం. ప్రతి ఉదయం శ్రీ ఆండాళ్ తిరుప్పావై నుండి ఒక పాశురం పాడతారు, మొత్తం 30. ఈరోజు పాశురం '+n+'.','मार्गऴि श्रीवैष्णवों का सबसे पवित्र मास है। हर सुबह श्री आण्डाळ् की तिरुप्पावै का एक पाशुरम गाया जाता है, कुल 30। आज पाशुरम '+n+'।')+'</p></div>';
 var i=h.indexOf('<div class="b85dk">');h=i>=0?h.slice(0,i)+box+h.slice(i):h;return h}}

/* 3 Preview: folded until something changes */
var pvWas=false,pvPin=false,pvTm=0,pvK='';
function pvFold(open){if(typeof PVO==='undefined')return;if(PVO===open)return;PVO=open;var bx=document.getElementById('pvbox');if(bx)bx.innerHTML='';try{PVK=''}catch(e){}try{pvTick()}catch(e){}}
if(typeof pvOn==='function'&&typeof PVW!=='undefined'&&!PVW){
 document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('#pvbox [data-pv]');if(!b)return;var v=b.getAttribute('data-pv');if(v==='open'){pvPin=true;clearTimeout(pvTm)}if(v==='close'){pvPin=false;clearTimeout(pvTm)}},true);
 setInterval(function(){var on=false;try{on=pvOn()}catch(e){}if(!on){pvWas=false;return}
  var k='';try{k=JSON.stringify(S)}catch(e){}
  if(!pvWas){pvWas=true;pvPin=false;pvK=k;pvFold(false);return}
  if(k!==pvK){pvK=k;if(!pvPin){pvFold(true);clearTimeout(pvTm);pvTm=setTimeout(function(){if(!pvPin)pvFold(false)},7000)}}},400)}

/* 6 auto-scroll in the reader */
var AS={on:false,t:0,acc:0,raf:0},SP={s:7,n:12,f:20};
function asSp(){return SP[S.b12sp]||SP.n}
function asBar(){var o=document.getElementById('b10rd'),c=document.getElementById('b12as');
 var want=o&&o.classList.contains('b10-full')&&o.querySelector('.b10-tx');
 if(!want){if(c)c.remove();if(AS.on)asStop();return}
 if(!c){c=document.createElement('div');c.id='b12as';document.body.appendChild(c);c.addEventListener('click',asClick)}
 var sp=S.b12sp||'n',h='<button class="go">'+(AS.on?'⏸':'▶ '+T('Auto-scroll','ఆటో స్క్రోల్','ऑटो स्क्रॉल'))+'</button>'
  +[['s',T('Slow','నెమ్మది','धीमा')],['n',T('Normal','మామూలు','सामान्य')],['f',T('Fast','వేగం','तेज़')]].map(function(x){return '<button class="sp" data-v="'+x[0]+'" aria-pressed="'+(sp===x[0])+'">'+x[1]+'</button>'}).join('');
 if(c.getAttribute('data-k')!==h+AS.on){c.setAttribute('data-k',h+AS.on);c.innerHTML=h}c.classList.toggle('on',AS.on)}
function asClick(e){var b=e.target.closest('button');if(!b)return;e.stopPropagation();
 if(b.classList.contains('go')){AS.on?asStop():asGo();return}
 S.b12sp=b.getAttribute('data-v');try{sv()}catch(x){}asBar()}
function asGo(){var o=document.getElementById('b10rd');if(!o)return;AS.on=true;AS.t=0;AS.acc=0;asBar();
 var step=function(ts){if(!AS.on)return;var o=document.getElementById('b10rd');if(!o){asStop();return}
  if(AS.t){AS.acc+=asSp()*(ts-AS.t)/1000;var px=Math.floor(AS.acc);if(px>=1){AS.acc-=px;o.scrollTop+=px}}AS.t=ts;
  if(o.scrollTop+o.clientHeight>=o.scrollHeight-2){asStop();return}AS.raf=requestAnimationFrame(step)};
 AS.raf=requestAnimationFrame(step)}
function asStop(){AS.on=false;cancelAnimationFrame(AS.raf);asBar()}
document.addEventListener('touchstart',function(e){if(AS.on&&e.target.closest&&e.target.closest('#b10rd'))asStop()},{passive:true,capture:true});
document.addEventListener('wheel',function(e){if(AS.on&&e.target.closest&&e.target.closest('#b10rd'))asStop()},{passive:true,capture:true});
setInterval(asBar,500);
})();
