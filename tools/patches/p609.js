/* b609 (17 Dec 2026). Owner's list after his mother's Android test:
   - Android (phone in dark mode): app turned navy and titles on cream cards went faint. The app now keeps its own
     light colours on every phone (head script). Setting: Colours › Always light ★ / Follow phone (dark at night).
   - Parayanam side tab: shorter ("Short" ★: 🪔, day, time) and can be dragged anywhere up/down and to either side.
   - Today's name: name bigger and bolder (one-line card and the As now banner).
   - Home top design: the "Neat" look of the 16 Dec Gemini designs now also on A–C, A2–C2, Sunrise, Japa mala,
     Temple doorway (one-line Today's name, Sloka Guru plate with live line, smaller picture, no badge).
     Setting "Other designs: Neat ★ / As before".
   - Icons (streak, read, settings, bell) no longer sit on the Lord's picture: the picture starts below them.
   - Today's practice a little higher on every design. */
(function(){
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var de=document.documentElement;
function sp(e,k,v){e.style.setProperty(k,v,'important');var l=(e.getAttribute('data-gxp')||'').split(',');if(l.indexOf(k)<0){l.push(k);e.setAttribute('data-gxp',l.join(','))}}

/* ---------- colours: always light (default) / follow phone ---------- */
function dkOn(){try{return localStorage.getItem('sg_dark')==='1'}catch(e){return false}}
function dkSet(on){try{localStorage.setItem('sg_dark',on?'1':'0')}catch(e){}location.reload()}

/* ---------- other designs (A–C, A2–C2, own ideas): Neat ★ / As before ---------- */
function h9on(){var v=hdsV();return !!v&&!de.getAttribute('data-gx')&&!/^gx/.test(v)&&S.h9!=='o'}
function paceTx(){var n=S.pace||1,l=S.lang;return l==='te'?'రోజుకు '+n:l==='hi'?'रोज़ '+n:n+' a day'}
function prog(){var L=S.learned.length,T=TOTAL,pc=Math.round(L/T*100);try{if(nf83()){var F=b84Fc();L=F.L;T=F.T;pc=F.pc}}catch(e){}return {L:L,T:T,pc:pc}}
function plate(P){var w=Math.max(3,Math.min(100,P.pc)),I='img/gem2/';
 return '<span class="gx-x gx5 b9-pl" data-act="sdo" role="button" aria-label="My progress: '+P.pc+'%, '+P.L+' of '+P.T+'"><img src="'+I+'barplaque-d.webp" alt="Sloka Guru">'
  +'<span class="gx5-b"><b>'+P.pc+'%</b><span class="gx5-tr"><i style="width:'+w+'%"></i><img src="'+I+'lotus-gold.webp" alt="" style="left:'+w+'%"></span><small><b>'+P.L+'</b>/'+P.T+'</small><em class="g8-pc">'+esc(paceTx())+'</em></span></span>'}
function h9(){var on=h9on();document.querySelectorAll('#app .b9-pl').forEach(function(x){x.remove()});
 if(!on){de.removeAttribute('data-h9');return}
 de.setAttribute('data-h9',hdsV());de.setAttribute('data-gn','1');if(S.tn8!=='o')de.setAttribute('data-tn8','c');else de.removeAttribute('data-tn8');
 var dh=document.querySelector('#app .dh.dh-circ');if(!dh)return;var c=dh.querySelector('.dh-c'),pill=dh.querySelector('.hds-pill');
 var h=plate(prog());if(pill)pill.insertAdjacentHTML('afterend',h);else if(c)c.insertAdjacentHTML('afterend',h)}

/* ---------- icons clear of the Lord's picture ---------- */
var SC={H:[764,862,45,25,720,246,.74],I:[824,800,110,48,715,272,.855],J:[824,800,100,40,725,272,.855],K:[824,800,100,22,725,272,.855],L:[664,720,60,38,604,244,.79]};
function icClear(){var v=de.getAttribute('data-gx'),dh=document.querySelector('#app .dh.dh-circ');if(!v||!dh||!de.hasAttribute('data-gn'))return;
 if(!SC[v]||!de.hasAttribute('data-tn8'))return;
 /* scene pictures (H–L): the soft band grows to hold the icons; the picture starts under them */
 var top=dh.querySelector('.dh-top'),bb=dh.querySelector('.g7-bb');if(!top||!bb)return;
 var f=SC[v],W=document.querySelector('#app').getBoundingClientRect().width,k=W/f[0],hi=f[1];
 var cdE=document.querySelector('#app .tdnT'),ch=cdE?Math.max(40,cdE.getBoundingClientRect().height):40,ct=10+Math.max(0,-(dh.getBoundingClientRect().top+scrollY)),bandH=ct+ch+6,ih=top.getBoundingClientRect().height||28,B=bandH+ih+8,X=B-bandH,delta=B-f[5]*k,bot=f[6]*hi*k+delta;
 var src='url(img/gem2/hero-'+v.toLowerCase()+'.webp)';
 sp(dh,'padding-top',bot.toFixed(1)+'px');
 sp(dh,'background','linear-gradient(180deg,rgba(247,241,227,0) '+(bot-46).toFixed(0)+'px,#f7f1e3 '+bot.toFixed(0)+'px),'+src+' center '+delta.toFixed(1)+'px/100% auto no-repeat,#f7f1e3');
 bb.style.height=B.toFixed(1)+'px';var bi=bb.querySelector('i');if(bi)bi.style.backgroundSize='100% '+(hi*k*B/(f[5]*k+X)).toFixed(1)+'px';
 sp(top,'top',bandH.toFixed(1)+'px')}

/* ---------- Parayanam tab: Short ★ (new) / Neat / Big; drag to move ---------- */
function pts(){return S.ptsz==='b'?'b':S.ptsz==='n'?'n':'s'}
var _ps=ptSync;ptSync=function(){var o=S.ptsz;if(pts()==='s')S.ptsz='';_ps.apply(this,arguments);S.ptsz=o;var d=document.getElementById('partab');if(!d)return;
 d.setAttribute('data-sz',pts()==='b'?'b':'n');if(pts()==='s')d.setAttribute('data-s9','1');else d.removeAttribute('data-s9');ptPlace(d);ptDrag(d)};
function ptPlace(d){if(d.dataset.pos==='b'||DRG)return;var y=parseFloat(S.pty);if(isNaN(y))return;y=Math.max(.06,Math.min(.86,y));d.style.setProperty('top',(y*100).toFixed(1)+'%','important')}
var DRG=null;
var B9D=false;function ptDrag(d0){if(d0.dataset.b9d)return;d0.dataset.b9d='1';var d=d0;
 d0.addEventListener('pointerdown',function(e){var t=e.target.closest('.pt-tab');if(!t||d0.dataset.pos==='b')return;d=d0;
  DRG={x:e.clientX,y:e.clientY,t0:d0.getBoundingClientRect().top,mv:false,id:e.pointerId}},{passive:true});
 if(B9D)return;B9D=true;
 document.addEventListener('pointermove',function(e){if(!DRG||e.pointerId!==DRG.id)return;d=document.getElementById('partab')||d;var dx=e.clientX-DRG.x,dy=e.clientY-DRG.y;
  if(!DRG.mv&&Math.abs(dx)+Math.abs(dy)<9)return;
  if(!DRG.mv){DRG.mv=true;try{d.setPointerCapture(e.pointerId)}catch(x){}d.classList.add('b9-drg');PTO=false;d.classList.remove('open')}
  e.preventDefault();var H=innerHeight,ny=Math.max(H*.06,Math.min(H*.86,DRG.t0+dy));d.style.setProperty('top',ny+'px','important');
  var side=e.clientX<innerWidth/2?'l':'r';if(d.dataset.pos!==side){d.dataset.pos=side}});
 function up(e){if(!DRG)return;d=document.getElementById('partab')||d;var was=DRG.mv;DRG=null;d.classList.remove('b9-drg');if(!was)return;
  var r=d.getBoundingClientRect();S.pty=(r.top/innerHeight).toFixed(3);S.ptpos=d.dataset.pos==='l'?'l':'r';S.partab='1';sv();
  d.dataset.k='';d.dataset.b9x=String(Date.now())}
 document.addEventListener('pointerup',up);document.addEventListener('pointercancel',up);
 document.addEventListener('touchmove',function(e){if(DRG&&DRG.mv)e.preventDefault()},{passive:false})}
/* a drag must not also open the tab */
document.addEventListener('click',function(e){var d=document.getElementById('partab');if(!d||!d.dataset.b9x)return;if(Date.now()-(+d.dataset.b9x)<450&&e.target.closest&&e.target.closest('#partab')){e.preventDefault();e.stopPropagation()}d.dataset.b9x=''},true);

/* ---------- render hook ---------- */
var _r=render;render=function(){var r=_r.apply(this,arguments);try{h9()}catch(e){console.log(e)}try{icClear()}catch(e){console.log(e)}return r};

/* ---------- settings (You › Language & display › Look & more, top) ---------- */
function chip(a,v,on,tx){return '<button class="chip" data-b609="'+a+'" data-v="'+v+'" aria-pressed="'+on+'">'+tx+'</button>'}
var _hs=hdsSet;hdsSet=function(){
 return '<h2>🎨 Colours</h2><div class="mute" style="margin:-4px 0 6px">Some phones turn apps dark at night. “Always light” keeps the app looking the same on every phone.</div><div class="chips">'+chip('dk','0',!dkOn(),'Always light ★')+chip('dk','1',dkOn(),'Follow my phone (dark at night)')+'</div>'
  +'<h2>🪔 Parayanam tab: size</h2><div class="mute" style="margin:-4px 0 6px">Drag the tab up or down, or across to the other side. It stays where you leave it.</div><div class="chips">'+chip('pts','s',pts()==='s','Short ★')+chip('pts','n',pts()==='n','Neat')+chip('pts','b',pts()==='b','Big (as before)')+chip('ptr','',false,'↺ Put it back in its place')+'</div>'
  +'<h2>🖼 Other designs (A–C, Sunrise, Japa mala, Temple)</h2><div class="chips">'+chip('h9','',S.h9!=='o','Neat, like the 16 Dec designs ★')+chip('h9','o',S.h9==='o','As before')+'</div>'
  +String(_hs.apply(this,arguments)).replace(/<h2>🪔 Parayanam tab on the side<\/h2>([\s\S]*?)<div class="chips">[\s\S]*?<\/div>/,'$1')};
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-b609]');if(!b)return;e.preventDefault();e.stopPropagation();var a=b.getAttribute('data-b609'),v=b.getAttribute('data-v');
 if(a==='dk'){dkSet(v==='1');return}
 if(a==='pts'){S.ptsz=v==='s'?'':v;S.satx=''}
 if(a==='ptr'){delete S.pty;S.ptpos='r';S.satx='';try{toast('🪔 Parayanam tab is back on the right')}catch(x){}}
 if(a==='h9')S.h9=v;
 sv();var d=document.getElementById('partab');if(d){d.dataset.k='';d.style.removeProperty('top')}render();try{ptSync()}catch(x){}},true);
/* the old b607 Neat/Big chips: map Neat to 'n' now that Short is the default */
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-b607="ptsz"]');if(!b)return;setTimeout(function(){if(b.getAttribute('data-v')==='n'){S.ptsz='n';sv();try{ptSync()}catch(x){}}},0)});

/* ---------- styles ---------- */
var st=document.createElement('style');st.id='b609';
var O='html[data-h9] body #app ';
st.textContent=
/* Today's name: bigger, bolder name */
'html[data-gn][data-tn8] body #app .tdnT.tdnG{height:46px!important;padding:0 5px 0 12px!important}'+
'html[data-gn][data-tn8] body #app .tdnT.tdnG .tdnG-tx small{font-size:.66em!important;color:#0d5a57!important}'+
'html[data-gn][data-tn8] body #app .tdnT.tdnG .tdnG-tx b{font-size:1.68em!important;font-weight:900!important;color:#9c1414!important;letter-spacing:.01em;text-shadow:0 1px 0 #ffe7a6,0 0 1px rgba(120,10,10,.5)!important}'+
'html:not([data-gn]) body #app .tdnT.tdnG .tdnG-tx b{font-size:1.32em!important;font-weight:800!important;background:none!important;-webkit-background-clip:border-box!important;background-clip:border-box!important;-webkit-text-fill-color:#ffe08a!important;color:#ffe08a!important;text-shadow:0 1px 2px rgba(0,0,0,.55),0 0 8px rgba(255,200,80,.35)!important}'+
'html:not([data-gn]) body #app .tdnT.tdnG .tdnG-tx small{font-size:.86em!important}'+
/* other designs, Neat: smaller picture, plate instead of the big title, numbers only on the plate */
O+'.dh .dh-t,'+O+'.hds-fl,'+O+'.hds-fe,'+O+'.hds-rib,'+O+'.hds-pill,'+O+'.rb2,'+O+'.scb{display:none!important}'+
O+'.dh.dh-circ{padding-bottom:6px!important}'+
O+'.gx5.b9-pl{margin-top:-12px!important;position:relative;z-index:3}'+
'html[data-hdf=g][data-h9] body #app .dh .dh-c{width:min(36vw,140px)!important;margin:2px auto 0!important}'+
'html[data-h9=sun] body #app .dh .dh-c{width:124px!important;height:124px!important;margin:10px auto 8px!important}'+
'html[data-h9=mala] body #app .dh .dh-c{width:118px!important;height:118px!important;margin:18px auto 14px!important}'+
'html[data-h9=arch] body #app .dh .dh-c{width:110px!important;height:140px!important;margin:12px auto 4px!important;border-radius:55px 55px 8px 8px!important}'+
O+'.dh .dh-top{margin-top:2px}'+
/* Gemini D–G: picture starts below the icons */
'html[data-gn][data-gx="D"] body #app .dh .dh-c,html[data-gn][data-gx="E"] body #app .dh .dh-c{width:min(32vw,124px)!important;margin:6px auto 0!important}'+
'html[data-gn][data-gx="F"] body #app .dh .dh-c{width:76%!important;margin:2px auto 0!important}'+
'html[data-gn][data-gx="G"] body #app .dh.dh-circ{background-position:center 34px,0 0!important}'+
'html[data-gn][data-gx="G"] body #app .dh .dh-c{aspect-ratio:684/250!important}'+
/* Learning now a little slimmer so Today's practice comes up */
'html[data-gn] body #app .dh-slk3{padding:4px 12px 4px 8px!important}'+
'html[data-gn] body #app .dh-ess{margin-top:2px!important}'+
/* Parayanam tab: Short */
'#partab[data-s9]:not([data-pos=b]) .pt-tab{height:84px!important;width:46px!important;gap:3px!important;padding:5px 2px!important}'+
'#partab[data-s9]:not([data-pos=b]) .pt-ar{display:none!important}'+
'#partab[data-s9]:not([data-pos=b]){transform:translateX(calc(100% - 46px))}'+
'#partab[data-s9][data-pos=l]{transform:translateX(calc(-100% + 46px))}'+
'#partab[data-s9]:not([data-pos=b]).open{transform:none}'+
'#partab[data-s9]:not([data-pos=b]) .pt-pn{height:auto!important;min-height:84px!important;align-self:flex-start}'+
'#partab[data-s9]:not([data-pos=b]){align-items:flex-start!important}'+
'#partab .pt-tab{touch-action:none}'+
'#partab.b9-drg{transition:none!important}#partab.b9-drg .pt-tab{box-shadow:0 6px 18px rgba(0,0,0,.35)!important;filter:brightness(1.05)}';
document.head.appendChild(st);
try{render()}catch(e){}try{var d0=document.getElementById('partab');if(d0)d0.dataset.k='';ptSync()}catch(e){}
})();
