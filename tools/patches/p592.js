/* b592 (owner 14 Dec, late night): Today's name back to the calm cream card (owner's picture), with a soft shine and a
   small EN / తె / हि pill. Verse meaning page laid out clearly: ‹ › verse at the top, labelled Verse and Read aloud
   boxes (names never split across lines), "The heart of this verse" instead of "In one line", and its
   "Hear the meaning" now reads the meaning only (it played the guru's chanting first). */

/* ---- (1) Today's name card ---- */
if(!S.b592){S.b592=1;if(S.tdnSty==='t'||!S.tdnSty)S.tdnSty='c';try{sv()}catch(e){}}
var _tl592=tdnLg;tdnLg=function(){var v=S.b92tl;if(v===0||v===1||v===2)return v;return _tl592.apply(this,arguments)};
function b92Tdn(){var c=document.querySelector('#app .tdn2');if(!c)return;c.classList.add('b92sh');var i=c.querySelector('.tdn2-l1 i');
 if(i){i.setAttribute('data-b92','tl');i.setAttribute('role','button');i.setAttribute('aria-label','Change language of the name');i.textContent=['EN','తె','हि'][tdnLg()]||'EN';i.className='b92tl'}}
var _r592=render;render=function(){var r=_r592.apply(this,arguments);try{b92Tdn()}catch(e){}return r};
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-b92="tl"]');if(!b)return;e.preventDefault();e.stopPropagation();
 var c=tdnLg();S.b92tl=(c+1)%3;sv();render()},true);

/* ---- (2) Verse meaning page ---- */
function b92Words(html){/* keep each name on one line: wrap space-separated words (not inside tags) */
 return String(html).split(/ (?![^<]*>)/).map(function(w){return w?'<span class="b92w">'+w+'</span>':''}).join(' ')}
var B92A=null;
function b92PlayVerse(n){try{olHush();olStop()}catch(e){}if(!B92A){B92A=new Audio();B92A.addEventListener('ended',function(){B92A.n=0;render()})}
 if(B92A.n===n&&!B92A.paused){B92A.pause();B92A.n=0;render();return}B92A.n=n;B92A.src=gSrc(n)+'.m4a';var p=B92A.play();if(p&&p.catch)p.catch(function(){B92A.n=0;render()});render()}
function b92Stop(){try{if(B92A){B92A.pause();B92A.n=0}}catch(e){}}
meanVerse=function(){var n=MV,m=M[n],k=LI[mL()]||0,l=mL(),i=vIdx(n),t='';
 var nav='<div class="b92top"><button class="b92nv" data-act="mvopen" data-v="'+(n-1)+'"'+(n>1?'':' disabled')+' aria-label="Verse '+(n-1)+'">‹ '+(n>1?n-1:'')+'</button>'
  +'<b class="b92ttl">Verse '+n+'</b>'
  +'<button class="b92nv" data-act="mvopen" data-v="'+(n+1)+'"'+(n<TOTAL?'':' disabled')+' aria-label="Verse '+(n+1)+'">'+(n<TOTAL?n+1:'')+' ›</button>'
  +'<button class="b92bk" data-act="lpclose" aria-label="Back">✕</button></div>';
 if(i>=0){var x=V[i],sc=S.main==='te'&&x.te?x.te:x.sa;if(l==='te'&&x.te)sc=x.te;var cls=sc===x.te?'te':'sk',pl=B92A&&B92A.n===n&&!B92A.paused;
  t='<div class="card b92v"><div class="b92lb"><span>📜 Verse</span><button class="b92pl" data-b92="pv" data-v="'+n+'">'+(pl?'❚❚ Pause':'▶ Guru chants')+'</button></div>'
   +'<div class="'+cls+' b92sl">'+sc[0]+'</div><div class="'+cls+' b92sl">'+sc[1]+'</div>'
   +'<div class="b92lb b92lb2"><span>🗣 Read aloud</span></div>'
   +'<div class="b92ra">'+b92Words(echoLn(dP(x)[0]))+'</div><div class="b92ra">'+b92Words(echoLn(dP(x)[1]))+'</div></div>'}
 var one=olOne(n).replace('<b class="olt">IN ONE LINE</b>','<b class="olt b92ht">🪷 The heart of this verse</b>').replace('verse, then the line','');
 var mv=m&&m.v?'<div class="card b92fm">'+mPic(n)+'<div class="b92lb"><span>📖 Full meaning</span></div><p style="margin:0">'+m.v[k]+'</p></div>':'';
 var ben=BEN[n]?'<div class="card"><b>'+BEN[n].ic+' Special benefit</b><p style="margin:4px 0 0">'+BEN[n].t[l]+'</p></div>':'';
 var w=m&&m.w?'<div class="card b92en"><div class="b92lb"><span>🌸 Each name</span></div>'+m.w.map(function(x){return '<div class="mwr">'+nmS(x,l)+(l==='en'?'':'<small>'+x[1]+'</small>')+'<span>'+x[2+k]+'</span></div>'}).join('')+'</div>':'';
 return nav+chipsLang(1)+t+one+mv+w+gxBlock(n)+ben
  +'<div class="mvnav">'+(n>1?'<button class="chip" data-act="mvopen" data-v="'+(n-1)+'">‹ Verse '+(n-1)+'</button>':'<span></span>')+(n<TOTAL?'<button class="chip" data-act="mvopen" data-v="'+(n+1)+'">Verse '+(n+1)+' ›</button>':'')+'</div>'};
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-b92="pv"]');if(!b)return;e.preventDefault();e.stopPropagation();b92PlayVerse(+b.dataset.v)},true);
/* leaving the verse, or opening another one, stops the guru's chanting */
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-act="mvopen"],[data-act="lpclose"],[data-act="olhear"]');if(b)b92Stop()},true);

/* "Hear the meaning" on one verse: read the meaning straight away (no chanting first) */
var _ov592=olVerse;olVerse=function(){if(OLP.rng==='one'){OLP.ph='mean';olMean();return}return _ov592.apply(this,arguments)};

(function(){var A={
 'Verse':['శ్లోకం','श्लोक'],'📜 Verse':['📜 శ్లోకం','📜 श्लोक'],'🗣 Read aloud':['🗣 ఇలా పలకండి','🗣 ऐसे पढ़ें'],
 '▶ Guru chants':['▶ గురువు పఠనం','▶ गुरु का पाठ'],
 '🪷 The heart of this verse':['🪷 ఈ శ్లోక సారం','🪷 इस श्लोक का सार'],
 '📖 Full meaning':['📖 పూర్తి అర్థం','📖 पूरा अर्थ'],'🌸 Each name':['🌸 ఒక్కొక్క నామం','🌸 हर नाम']};
 for(var k in A)UIT[k]=A[k];UIP.push([/^Verse (\d+)$/,'శ్లోకం $1','श्लोक $1'])})();

(function(){var st=document.createElement('style');st.id='b592';st.textContent=
 /* Today's name: soft shine */
 '#app .tdn2.b92sh{position:relative;overflow:hidden;background:linear-gradient(135deg,#fffaf0 0%,#fdf1d6 55%,#fbe7bd 100%)!important;border:1.5px solid #e2bd6a!important;box-shadow:0 3px 12px rgba(160,110,20,.14),inset 0 1px 0 #fff!important}'+
 '#app .tdn2.b92sh::after{content:"";position:absolute;top:0;bottom:0;left:-60%;width:45%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.75),transparent);transform:skewX(-18deg);animation:b92shine 7s ease-in-out 1.2s infinite;pointer-events:none}'+
 '@keyframes b92shine{0%{left:-60%}18%{left:130%}100%{left:130%}}'+
 '@media (prefers-reduced-motion:reduce){#app .tdn2.b92sh::after{animation:none;display:none}}'+
 '#app .tdn2 .tdn2-l1 i.b92tl{display:inline-flex!important;align-items:center;justify-content:center;margin-left:auto;font:700 12px system-ui!important;color:#8a6a1e;border:1.5px solid #d9b45e;background:#fff8e6;border-radius:99px;padding:2px 9px;min-width:34px;min-height:24px;position:relative;z-index:2;cursor:pointer}'+
 /* meaning page */
 '#app .b92top{display:flex;align-items:center;gap:8px;margin:2px 0 12px}'+
 '#app .b92ttl{flex:1;text-align:center;font-size:1.35rem;color:#0f6b6b}'+
 '#app .b92nv{min-width:62px;height:42px;border-radius:99px;border:1.5px solid #e2c98c!important;background:#fffdf6!important;box-shadow:none!important;color:#0f6b6b;font:700 16px system-ui;padding:0 12px}'+
 '#app .b92nv[disabled]{opacity:.3}'+
 '#app .b92bk{width:42px;height:42px;border-radius:50%;border:1.5px solid #e2c98c;background:#fff;color:#7a5a20;font-size:17px;flex:none}'+
 '#app .b92lb{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:0 0 8px}'+
 '#app .b92lb span{display:inline-block;background:#fbefd3;color:#8a5a12;border:1px solid #ecd3a0;border-radius:99px;padding:3px 11px;font:700 13px system-ui;letter-spacing:.02em}'+
 '#app .b92lb2{margin-top:14px;padding-top:12px;border-top:1px dashed #ead7ad}'+
 '#app .b92pl{border:0;background:#0f6b6b;color:#fff;border-radius:99px;padding:7px 14px;font:700 14px system-ui;min-height:36px}'+
 '#app .b92sl{font-size:1.12rem;line-height:1.65;text-wrap:balance}'+
 '#app .b92ra{font-size:1.05rem;line-height:1.7;color:#0a5354;font-weight:600}'+
 '#app .b92ra+.b92ra{margin-top:4px}'+
 '#app .b92w{white-space:nowrap;display:inline-block}'+
 '#app .olone .b92ht{display:block;font-size:13px;letter-spacing:.02em;text-transform:none;margin-bottom:6px}'+
 '#app .olone .olsub2:empty{display:none}'+
 '#app .b92en .mwr{padding:10px 0}';
 document.head.appendChild(st)})();
