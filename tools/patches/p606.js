/* b606 (16 Dec 2026, afternoon) replaces b605. Owner:
   - Section labels on screen were disturbing → "Find a section" list in Settings: tap Show → goes there and glows it for a moment.
   - Parayanam tab on the side: Big (as before, default) / Small — setting. Its opened window made smaller.
   - Whole-chant player bar: Full (as before, default) / Short — setting.
   - Gemini designs, new "Clean" way (default): Home stays like "As now" (Today's name card, icons, Sloka Guru same size),
     only the picture changes, framed under the icons; slim progress line under the name; no badge.
     "As given" brings back exactly this morning's Gemini designs. "As now" = Home before the designs.
   - Progress badge: Off choice. */
(function(){
var I='img/gem2/';
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function prog(){var L=S.learned.length,T=TOTAL,pc=Math.round(L/T*100);try{if(nf83()){var F=b84Fc();L=F.L;T=F.T;pc=F.pc}}catch(e){}return {L:L,T:T,pc:pc,day:S.pace+' a day'}}

/* ---------- progress badge: Off ---------- */
try{if(!RIBST.some(function(x){return x[0]==='off'}))RIBST.push(['off','🚫 Off (no badge)'])}catch(e){}
var _dr=dhRib;dhRib=function(){if(S.ribst==='off')return '';return _dr.apply(this,arguments)};

/* ---------- Gemini designs: Clean (default) / As given ---------- */
function unsp(e){(e.getAttribute('data-gxp')||'').split(',').forEach(function(k){if(k)e.style.removeProperty(k)});e.removeAttribute('data-gxp');['marginTop','paddingTop','marginLeft','marginRight'].forEach(function(k){e.style[k]=''})}
function gxm(){return S.gxm==='given'?'given':'clean'}
/* picture shown in the frame: [image, background-size, background-position] */
var PIC={
 D:['url(img/gem/peacock-bg.webp) center/cover no-repeat'],E:['url(img/gem/peacock-bg.webp) center/cover no-repeat'],
 F:['url('+I+'band-f.webp) center 62%/cover no-repeat'],G:['url('+I+'band-g.webp) center 62%/cover no-repeat'],
 H:['url('+I+'hero-h.webp) center 47%/cover no-repeat'],I:['url('+I+'hero-i.webp) center 66%/112% auto no-repeat,#f7f1e3'],
 J:['url('+I+'hero-j.webp) center 66%/112% auto no-repeat,#f7f1e3'],K:['url('+I+'hero-k.webp) center 66%/112% auto no-repeat,#f7f1e3'],
 L:['url('+I+'hero-l.webp) center 60%/118% auto no-repeat,#f7f1e3']};
function g6(){var de=document.documentElement,v=de.getAttribute('data-gx');
 document.querySelectorAll('#app .g6-x').forEach(function(x){x.remove()});
 var old=document.querySelector('#app [data-g6]');if(old){old.removeAttribute('data-g6');old.style.removeProperty('background')}
 if(!v){de.removeAttribute('data-gc');return}
 if(gxm()==='given'){de.removeAttribute('data-gc');return}
 /* undo this morning's layout, keep "As now" */
 document.querySelectorAll('#app [data-gxp]').forEach(unsp);document.querySelectorAll('#app .gx-x').forEach(function(x){x.remove()});
 de.removeAttribute('data-gx');de.removeAttribute('data-gxs');de.setAttribute('data-gc',v);
 var dh=document.querySelector('#app .dh.dh-circ');if(!dh)return;
 var c=dh.querySelector('.dh-c'),t=dh.querySelector('.dh-t'),P=prog(),w=Math.max(3,Math.min(100,P.pc));
 if(c){c.setAttribute('data-g6','1');c.style.setProperty('background',PIC[v][0],'important');
  if(v==='D'||v==='E')c.insertAdjacentHTML('afterbegin','<img class="g6-x g6-art" src="'+I+'art-'+v.toLowerCase()+'.webp" alt="">')}
 if(t)t.insertAdjacentHTML('afterend','<button class="g6-x g6-pl" data-act="sdo" aria-label="My progress: '+P.pc+'%, '+P.L+' of '+P.T+'"><b>'+P.pc+'%</b><span class="g6-tr"><i style="width:'+w+'%"></i><img src="'+I+'lotus-gold.webp" alt="" style="left:'+w+'%"></span><small><b>'+P.L+'</b> / '+P.T+' · '+esc(P.day)+'</small></button>')}

/* ---------- Parayanam tab: Big / Small; opened window smaller ---------- */
function ptsz(){return S.ptsz==='s'?'s':'b'}
var _pt=ptSync;ptSync=function(){_pt.apply(this,arguments);var d=document.getElementById('partab');if(!d)return;d.setAttribute('data-sz',ptsz());
 var t=d.querySelector('.pt-tab');if(!t||t.dataset.b606===ptsz())return;t.dataset.b606=ptsz();var sm=t.querySelector('small');if(!sm)return;
 if(!sm.dataset.o)sm.dataset.o=sm.textContent;var tx=sm.dataset.o;
 if(ptsz()==='b'){sm.textContent=tx;return}
 var m=/^(Today|Tomorrow|In 2 days)\s+(.*)$/.exec(tx)||[],day={'Today':'Today','Tomorrow':'Tmrw','In 2 days':'2 days'}[m[1]]||tx,tm=(m[2]||'').replace(/\s?(AM|PM|am|pm)$/,function(x){return x.trim().toLowerCase()});
 sm.innerHTML='<em>'+esc(day)+'</em><em>'+esc(tm)+'</em>'};

/* ---------- whole-chant bar: Full / Short ---------- */
function fcsz(){return S.fcsz==='s'?'s':'b'}
function fc6(){var d=document.getElementById('fcbar');if(!d)return;d.setAttribute('data-sz',fcsz());var x=d.querySelector('.fb-x');if(!x)return;
 var s=x.querySelector('small'),b=x.querySelector('b');if(!s||!b)return;if(!b.dataset.o)b.dataset.o=b.textContent;
 if(fcsz()==='b'){if(b.textContent!==b.dataset.o)b.textContent=b.dataset.o;return}
 var m=/Part (\d+)(?: · verse (\d+))?/.exec(s.textContent||'');if(!m)return;var lab='Part '+m[1]+(m[2]?' · v'+m[2]:'');if(b.textContent!==lab)b.textContent=lab}
var _fb=fcBarSync;fcBarSync=function(){var r=_fb.apply(this,arguments);try{fc6()}catch(e){}return r};

/* ---------- Find a section ---------- */
/* [code, name, tab, selector]; codes stay fixed so a change can be asked by code */
var SEC=[
 ['T1','Today’s name card','today','.tdnT'],['T2','Home top picture','today','.dh-c'],['T3','Progress (badge or line)','today','.g6-pl,.rb2,.scb.l,.gx-bp,.gx-b9,.gx-fb,.gx-jb,.gx-sp'],
 ['T4','Streak + icons row','today','.dh-top'],['T5','Sloka Guru name','today','.dh-t'],['T6','Learning now','today','.dh-slk3'],['T7','Listen · Chant · Meaning','today','.dh-ess'],
 ['T8','Today’s practice','today','.tcard'],['T9','Start today’s practice','today','.hgo'],['T10','This week','today','.wkrs'],['T11','Day strip (special day)','today','.b89st'],
 ['T12','Swadhyayam card','today','.swc'],['T13','New here? guide','today','.hv1'],
 ['B1','Parayanam tab (side)','today','#partab'],['B2','Whole-chant player bar','today','#fcbar.on'],['B3','Class player bar','today','#npbar.on'],['B4','Bottom tabs','today','.htabs'],
 ['R1','Revise: top buttons','prac','.rvh'],['R2','Today’s revision','prac','.rvx1'],['R3','Revision status','prac','.vsst'],['R4','Practise any verse','prac','.dcard'],
 ['S1','Next satsang','sat','.sc-hero'],['S2','Coming up','sat','.sc-ev'],['S3','Order · Get ready · Reminders · Holy days','sat','.sc-seg'],['S4','More (invite, group)','sat','.sc-more'],
 ['L1','Find a name','lib','.libq'],['L2','Today’s verse meaning','lib','.ltoday'],['L3','Learn by heart','lib','.rlist'],['L4','Parayanam (listen & read)','lib','.lpar']];
function secShow(code){var z=SEC.filter(function(x){return x[0]===code})[0];if(!z)return;
 view='home';HT=z[2];OWNP=null;HMS=null;try{SGO={}}catch(e){}render();window.scrollTo(0,0);
 setTimeout(function(){var el=null;z[3].split(',').some(function(s){var e=document.querySelector(s.charAt(0)==='#'||s==='.htabs'?s:'#app '+s);if(e&&e.getBoundingClientRect().height>4){el=e;return true}});
  if(!el){toast&&toast('Not on screen right now');return}
  try{el.scrollIntoView({block:'center',behavior:'smooth'})}catch(e){}
  setTimeout(function(){var r=el.getBoundingClientRect(),g=document.createElement('div');g.className='g6-glow';
   var fx=getComputedStyle(el).position==='fixed';g.style.cssText='position:'+(fx?'fixed':'absolute')+';left:'+(r.left-4)+'px;top:'+((fx?0:scrollY)+r.top-4)+'px;width:'+(r.width+8)+'px;height:'+(r.height+8)+'px';
   g.innerHTML='<span>'+z[0]+' · '+esc(z[1])+'</span>';document.body.appendChild(g);setTimeout(function(){g.classList.add('out')},2600);setTimeout(function(){g.remove()},3300)},450)},250)}
function secList(){var tabs={today:'Today',prac:'Revise',sat:'Satsang',lib:'Learn'},h='',last='';
 SEC.forEach(function(z){var tb=z[0].charAt(0)==='B'?'Bars on Today':tabs[z[2]];if(tb!==last){h+='<div class="g6-sh">'+tb+'</div>';last=tb}
  h+='<button class="g6-sr" data-b606="sec" data-v="'+z[0]+'"><b>'+z[0]+'</b><span>'+esc(z[1])+'</span><i>Show ›</i></button>'});return h}
var SECO=false;

/* ---------- settings (You › Language & display › Look & more, top) ---------- */
function chip(a,v,on,tx){return '<button class="chip" data-b606="'+a+'" data-v="'+v+'" aria-pressed="'+on+'">'+tx+'</button>'}
var _hs=hdsSet;hdsSet=function(){
 return '<h2>🏷 Find a section</h2><div class="mute" style="margin:-4px 0 6px">Every part of the app has a short code (T6 Learning now, B1 Parayanam tab…). Tap Show to see where it is, then ask for a change by its code.</div>'
  +'<button class="g6-open" data-b606="seco">'+(SECO?'Hide the list ▴':'Show the list ▾')+'</button>'+(SECO?'<div class="g6-sl">'+secList()+'</div>':'')
  +'<h2>🪔 Parayanam tab on the side</h2><div class="chips">'+chip('ptsz','b',ptsz()==='b','Big (as before)')+chip('ptsz','s',ptsz()==='s','Small')+'</div>'
  +'<h2>🪷 Whole-chant player bar</h2><div class="chips">'+chip('fcsz','b',fcsz()==='b','Full (as before)')+chip('fcsz','s',fcsz()==='s','Short')+'</div>'
  +_hs.apply(this,arguments)
  +'<h2>Gemini designs (D–L)</h2><div class="chips">'+chip('gxm','clean',gxm()==='clean','Clean: Home as now, Gemini picture ★')+chip('gxm','given',gxm()==='given','As given this morning')+'</div>'
  +'<div class="mute" style="margin-top:6px">To go back to the Home you had before the designs: choose “As now” above.</div>'};
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-b606]');if(!b)return;var a=b.getAttribute('data-b606'),v=b.getAttribute('data-v');
 if(a==='sec'){secShow(v);return}
 if(a==='seco'){SECO=!SECO;render();return}
 if(a==='ptsz'){S.ptsz=v==='s'?'s':'';var d=document.getElementById('partab');if(d)d.dataset.k=''}
 if(a==='fcsz')S.fcsz=v==='s'?'s':'';
 if(a==='gxm')S.gxm=v==='given'?'given':'';
 sv();render();try{fcBarSync()}catch(e){}});

var _r=render;render=function(){var r=_r.apply(this,arguments);try{g6()}catch(e){console.log(e)}return r};

/* ---------- styles ---------- */
var C='html[data-gc] body #app ',st=document.createElement('style');st.id='b606';st.textContent=
/* no second progress anywhere a design shows it */
'html[data-gc] body #app .rb2,html[data-gc] body #app .ribh,html[data-gc] body #app .kr-bd,html[data-gc] body #app .kr-ln,html[data-gc] body #app .scb,'+
'html[data-hds] body #app .rb2,html[data-hds] body #app .ribh,html[data-hds] body #app .kr-bd,html[data-hds] body #app .kr-ln,html[data-hds] body #app .scb{display:none!important}'+
/* Clean: picture in a soft gold frame under the icons; Home otherwise "As now" */
C+'.dh .dh-c[data-g6]{width:100%!important;max-width:none!important;height:158px!important;aspect-ratio:auto!important;margin:0!important;border-radius:18px!important;border:1.5px solid #d9b25a!important;box-shadow:0 4px 12px rgba(80,55,15,.18),inset 0 0 0 3px rgba(255,250,235,.55)!important;overflow:hidden!important;position:relative;display:flex!important;align-items:flex-end;justify-content:center}'+
C+'.dh .dh-c[data-g6]>*:not(.g6-art){visibility:hidden!important}'+
C+'.dh .dh-c[data-g6]::before,'+C+'.dh .dh-c[data-g6]::after{display:none!important}'+
C+'.g6-art{display:block;height:94%;width:auto;margin-bottom:3%;filter:drop-shadow(0 6px 10px rgba(40,30,10,.35))}'+
C+'.dh .dh-t{margin-top:2px!important}'+
C+'.g6-pl{display:flex;align-items:center;gap:6px;width:min(88%,320px);margin:2px auto 0;padding:3px 10px;border:0;border-radius:999px;background:rgba(255,250,236,.9);box-shadow:inset 0 0 0 1px rgba(201,160,70,.55);font:600 11px/1 system-ui,-apple-system,sans-serif;color:#5c3d14;white-space:nowrap;cursor:pointer}'+
C+'.g6-pl>b{font-weight:800}'+C+'.g6-pl small{font-size:10.5px;font-weight:500}'+C+'.g6-pl small b{font-weight:800}'+
C+'.g6-tr{position:relative;flex:1;height:5px;border-radius:9px;background:#eadfc6;box-shadow:inset 0 1px 1px rgba(0,0,0,.12);margin:0 6px}'+
C+'.g6-tr i{position:absolute;left:0;top:0;bottom:0;border-radius:9px;background:linear-gradient(180deg,#f6dc8a,#d6a640 55%,#b98626)}'+
C+'.g6-tr img{position:absolute;top:50%;width:14px;transform:translate(-50%,-56%)}'+
C+'.dh-slk3{margin-top:6px!important}'+
/* Parayanam tab: Small */
'#partab[data-sz=s]:not([data-pos=b]) .pt-tab{writing-mode:horizontal-tb!important;transform:none!important;display:flex!important;flex-direction:column!important;align-items:center!important;gap:3px!important;width:46px!important;padding:7px 3px 8px!important;border-radius:14px 0 0 14px!important}'+
'#partab[data-sz=s][data-pos=l] .pt-tab{border-radius:0 14px 14px 0!important}'+
'#partab[data-sz=s]:not([data-pos=b]) .pt-tab b{display:none!important}'+
'#partab[data-sz=s]:not([data-pos=b]) .pt-tab span{transform:none!important;font-size:18px;line-height:1}'+
'#partab[data-sz=s]:not([data-pos=b]) .pt-tab small{display:flex;flex-direction:column;align-items:center;gap:1px;font-size:10.5px!important;line-height:1.15!important;opacity:1!important}'+
'#partab .pt-tab small em{font-style:normal;font-weight:800;white-space:nowrap}#partab .pt-tab small em+em{font-weight:600}'+
/* Parayanam tab: opened window smaller (both sizes) */
'#partab .pt-pn{width:min(236px,66vw)!important;max-width:236px!important;padding:11px 12px 9px!important;border-radius:16px!important;gap:3px!important}'+
'#partab .pt-pn>small{font-size:10px!important;letter-spacing:.06em}'+
'#partab .pt-pn>b{font-size:15px!important;line-height:1.25!important}'+
'#partab .pt-pn>span{font-size:11.5px!important;line-height:1.3!important}'+
'#partab .pt-pn .pt-go{padding:8px 10px!important;font-size:14px!important;margin-top:6px!important;min-height:0!important}'+
'#partab .pt-pn .pt-x{font-size:12px!important;padding:6px 0 2px!important;min-height:0!important}'+
'#partab .pt-pn .pt-cd b{font-size:18px!important}'+
/* whole-chant bar: Short */
'#fcbar[data-sz=s].on:not(.tk):not(.b87fr){left:auto!important;right:10px!important;width:auto!important;max-width:min(260px,80vw)!important;border-radius:999px!important;padding-right:4px!important;padding-top:6px!important;padding-bottom:7px!important}'+
'#fcbar[data-sz=s].on:not(.tk) .fb-o,#fcbar[data-sz=s].on:not(.tk) .fb-x small{display:none!important}'+
'#fcbar[data-sz=s].on:not(.tk) .fb-x b{font-size:.84rem!important;white-space:nowrap}'+
'#fcbar[data-sz=s].on:not(.tk) .fb-t{min-width:0!important;gap:6px!important}'+
'#fcbar[data-sz=s].on:not(.tk) .fb-i{width:34px!important;height:34px!important;font-size:17px!important}'+
'#fcbar[data-sz=s].on:not(.tk) .fb-p{width:36px!important;height:36px!important}'+
'#fcbar[data-sz=s].on:not(.tk) .np-bar{left:16px!important;right:16px!important}'+
/* Find a section */
'.g6-open{display:block;width:100%;text-align:left;padding:10px 12px;border-radius:12px;border:1px solid #e3d3ad;background:#fffaf0;font:600 14px/1.2 system-ui,-apple-system,sans-serif;color:#6b4a1a}'+
'.g6-sl{margin-top:6px;border:1px solid #eadcbc;border-radius:12px;overflow:hidden;background:#fffdf7}'+
'.g6-sh{padding:8px 12px 4px;font:800 11px/1 system-ui,sans-serif;letter-spacing:.07em;text-transform:uppercase;color:#9a7a3a;background:#fbf4e3}'+
'.g6-sr{display:flex;align-items:center;gap:10px;width:100%;padding:9px 12px;border:0;border-top:1px solid #f1e7cf;background:none;text-align:left;font:500 14px/1.25 system-ui,-apple-system,sans-serif;color:#3d2c12}'+
'.g6-sr b{min-width:30px;font-weight:800;color:#0f5c5c}.g6-sr span{flex:1}.g6-sr i{font-style:normal;font-size:12px;color:#9a7a3a;font-weight:700}'+
'.g6-glow{z-index:2147483000;pointer-events:none;border-radius:14px;border:2.5px solid #e6b53e;box-shadow:0 0 0 4px rgba(230,181,62,.25),0 0 18px rgba(230,181,62,.55);transition:opacity .6s;animation:g6p 1s ease-in-out 2}'+
'.g6-glow span{position:absolute;left:6px;top:-24px;background:#0f5c5c;color:#fff;font:700 12px/1 system-ui,sans-serif;padding:5px 9px;border-radius:999px;white-space:nowrap;box-shadow:0 2px 6px rgba(0,0,0,.25)}'+
'.g6-glow.out{opacity:0}@keyframes g6p{50%{box-shadow:0 0 0 7px rgba(230,181,62,.15),0 0 26px rgba(230,181,62,.7)}}'+
'@media (prefers-reduced-motion:reduce){.g6-glow{animation:none}}';
document.head.appendChild(st);
try{render()}catch(e){}
})();
