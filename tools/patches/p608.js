/* b608 (17 Dec 2026, morning) replaces b607. Owner:
   - Gemini designs: "2 a day" next to the progress line; Today's name card in ONE line (label + name), not wide,
     words in their own colours and bold, the ▾ a bright saffron button; Learning now box narrower and smaller;
     less space above Today's practice so Start today's practice is on the first screen.
   - Bug: Parayanam tab hidden from Home could not be brought back from Settings (the tab chips there did not undo
     "Hide for today"). Now every Parayanam tab chip shows it again, and there is a clear "Show it again" button.
   b607 (16 Dec 2026, evening) replaced b606. Owner:
   - Gemini designs keep their own look (no framed picture). Only: Today's name card narrower, "Sloka Guru" plate
     narrower and smaller (same plate design), no extra badge. "As given this morning" still selectable.
   - Parayanam tab on the side: new neat tab (short), the window that slides out is the same height as the tab.
   - Today's practice: compact (level on the title line, rows one line each) so the page is not pushed down.
   - Find a section list (no labels on screen), whole-chant bar Full/Short, progress badge Off: kept. */
(function(){
var I='img/gem2/';
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function prog(){var L=S.learned.length,T=TOTAL,pc=Math.round(L/T*100);try{if(nf83()){var F=b84Fc();L=F.L;T=F.T;pc=F.pc}}catch(e){}return {L:L,T:T,pc:pc}}
function sp(e,k,v){e.style.setProperty(k,v,'important');var l=(e.getAttribute('data-gxp')||'').split(',');if(l.indexOf(k)<0){l.push(k);e.setAttribute('data-gxp',l.join(','))}}
function px(e,k){var v=parseFloat(e.style.getPropertyValue(k));return isNaN(v)?null:v}

/* ---------- progress badge: Off ---------- */
try{if(!RIBST.some(function(x){return x[0]==='off'}))RIBST.push(['off','🚫 Off (no badge)'])}catch(e){}
var _dr=dhRib;dhRib=function(){if(S.ribst==='off')return '';return _dr.apply(this,arguments)};

/* ---------- Gemini designs: Neat (default) / As given this morning ---------- */
function gxm(){return S.gxm==='given'?'given':'neat'}
var CS=.78; /* Today's name card size in the scene pictures */
/* scene pictures: image w,h; frame box x0,y0,x1,y1 (image px); bottom cut (share of height, just above Gemini's own bar) */
var FR={H:[764,862,45,25,720,246,.74],I:[824,800,110,48,715,272,.855],J:[824,800,100,40,725,272,.855],K:[824,800,100,22,725,272,.855],L:[664,720,60,38,604,244,.79]};
function plate(P,cls){var w=Math.max(3,Math.min(100,P.pc));
 return '<span class="gx-x gx5 '+(cls||'')+'" data-act="sdo" role="button" aria-label="My progress: '+P.pc+'%, '+P.L+' of '+P.T+'"><img src="'+I+'barplaque-d.webp" alt="Sloka Guru">'
  +'<span class="gx5-b"><b>'+P.pc+'%</b><span class="gx5-tr"><i style="width:'+w+'%"></i><img src="'+I+'lotus-gold.webp" alt="" style="left:'+w+'%"></span><small><b>'+P.L+'</b>/'+P.T+'</small><em class="g8-pc">'+paceTx()+'</em></span></span>'}
function paceTx(){var n=S.pace||1,l=S.lang;return l==='te'?'రోజుకు '+n:l==='hi'?'रोज़ '+n:n+' a day'}
function tn8(){return S.tn8==='o'?'o':'1'}
function unsp(e){if(!e)return;(e.getAttribute('data-gxp')||'').split(',').forEach(function(k){if(k)e.style.removeProperty(k)});e.removeAttribute('data-gxp')}
function tn8Fit(){var cd=document.querySelector('#app .tdnT.tdnG'),de=document.documentElement;if(!cd||!de.hasAttribute('data-tn8'))return;var b=cd.querySelector('.tdnG-tx b'),t=cd.querySelector('.tdnG-tx');if(!b||!t)return;
 b.style.fontSize='';t.style.fontSize='';var mx=Math.min(document.querySelector('#app').getBoundingClientRect().width*.84,330),f=1;
 while(cd.getBoundingClientRect().width>mx+.5&&f>.62){f-=.04;t.style.fontSize=f+'em'}}
function g7(){var de=document.documentElement,v=de.getAttribute('data-gx');if(!v||gxm()==='given'){de.removeAttribute('data-gn');de.removeAttribute('data-tn8');return}
 de.setAttribute('data-gn','1');var one=tn8()==='1';if(one)de.setAttribute('data-tn8',FR[v]?'s':'c');else de.removeAttribute('data-tn8');
 var dh=document.querySelector('#app .dh.dh-circ');if(!dh)return;
 var P=prog(),app=document.querySelector('#app'),W=app.getBoundingClientRect().width,cd=document.querySelector('#app .tdnT');
 dh.querySelectorAll('.gx-bp,.gx-b9,.gx-pl,.gx-fb,.gx-jb,.gx-splq,.gx-sp,.gx-sn').forEach(function(x){x.remove()});
 var slk=dh.querySelector('.dh-slk3');
 if(FR[v]){var f=FR[v],wi=f[0],hi=f[1],x0=f[2],y0=f[3],x1=f[4],y1=f[5],k=W/wi,src='url('+I+'hero-'+v.toLowerCase()+'.webp)';
  var ch=one?40:CS*(y1-y0)*k,cw=CS*(x1-x0)*k,cl=(W-cw)/2,ct=one?10+Math.max(0,-(dh.getBoundingClientRect().top+scrollY)):6,bandH=ct+ch+(one?8:6),delta=bandH-y1*k,bot=f[6]*hi*k+delta;
  /* the picture below the card starts where Gemini's frame ended */
  sp(dh,'padding-top',bot.toFixed(1)+'px');
  sp(dh,'background','linear-gradient(180deg,rgba(247,241,227,0) '+(bot-46).toFixed(0)+'px,#f7f1e3 '+bot.toFixed(0)+'px),'+src+' center '+delta.toFixed(1)+'px/100% auto no-repeat,#f7f1e3');
  /* soft band behind the smaller card: the same picture, blurred */
  dh.insertAdjacentHTML('afterbegin','<span class="gx-x g7-bb" style="height:'+bandH.toFixed(1)+'px"><i style="background-image:'+src+';background-size:100% '+(hi*k*bandH/(y1*k)).toFixed(1)+'px"></i></span>'
   +(one?'':'<span class="gx-x g7-cd" style="left:'+cl.toFixed(1)+'px;top:'+ct+'px;width:'+cw.toFixed(1)+'px;height:'+ch.toFixed(1)+'px;background-image:'+src+';background-size:'+(CS*wi*k).toFixed(1)+'px auto;background-position:'+(-CS*x0*k).toFixed(1)+'px '+(-CS*y0*k).toFixed(1)+'px"></span>'));
  /* Today's name words move onto the smaller card */
  if(cd&&one){unsp(cd);unsp(cd.querySelector('.tdnG-rib'));sp(cd,'top',ct.toFixed(1)+'px')}
  else if(cd){var l=px(cd,'left'),t=px(cd,'top'),w=px(cd,'width'),h=px(cd,'height');
   if(l!==null&&t!==null){sp(cd,'left',(cl+(l/k-x0)*CS*k).toFixed(1)+'px');sp(cd,'top',(ct+(t/k-y0)*CS*k).toFixed(1)+'px');sp(cd,'width',(w*CS).toFixed(1)+'px');sp(cd,'height',(h*CS).toFixed(1)+'px');sp(cd,'z-index','6');sp(cd,'font-size',(CS*100).toFixed(0)+'%')}
   var rb=cd.querySelector('.tdnG-rib');if(rb){['left','top','width','height','line-height'].forEach(function(q){var a=px(rb,q);if(a!==null)sp(rb,q,(a*CS).toFixed(1)+'px')});}}
  ['.dh-top','.dh-c'].forEach(function(s){var e=dh.querySelector(s);if(!e)return;var t=px(e,'top');if(t===null)return;var nt=t+delta;if(s==='.dh-top')nt=Math.max(nt,bandH+4);sp(e,'top',nt.toFixed(1)+'px')});
  var h=plate(P,'gx5-s');if(slk)slk.insertAdjacentHTML('beforebegin',h);else dh.insertAdjacentHTML('beforeend',h);
  return}
 /* D–G: card narrower, plate after the picture */
 if(cd&&one){unsp(cd);unsp(cd.querySelector('.tdnG-rib'))}else if(cd){sp(cd,'width','80%');sp(cd,'margin-left','auto');sp(cd,'margin-right','auto')}
 var c2=dh.querySelector('.dh-c'),h2=plate(P,'gx5-'+v.toLowerCase());
 if(c2)c2.insertAdjacentHTML('afterend',h2);else if(slk)slk.insertAdjacentHTML('beforebegin',h2)}

/* ---------- Parayanam tab: Neat (default) / Big (as before) ---------- */
function ptsz(){return S.ptsz==='b'?'b':'n'}
var _pt=ptSync;ptSync=function(){_pt.apply(this,arguments);var d=document.getElementById('partab');if(!d)return;d.setAttribute('data-sz',ptsz());
 var t=d.querySelector('.pt-tab');if(!t||t.dataset.b607===ptsz())return;t.dataset.b607=ptsz();var sm=t.querySelector('small');if(!sm)return;
 if(!sm.dataset.o)sm.dataset.o=sm.textContent;var tx=sm.dataset.o;
 if(ptsz()==='b'){sm.textContent=tx;return}
 var m=/^(Today|Tomorrow|In 2 days)\s+(.*)$/.exec(tx)||[],day={'Today':'Today','Tomorrow':'Tmrw','In 2 days':'2 days'}[m[1]]||tx,tm=(m[2]||'').replace(/\s?(AM|PM|am|pm)$/,function(x){return ' '+x.trim().toLowerCase()});
 sm.innerHTML='<em>'+esc(day)+'</em><em>'+esc(tm)+'</em>'};

/* ---------- whole-chant bar: Full / Short ---------- */
function fcsz(){return S.fcsz==='s'?'s':'b'}
function fc6(){var d=document.getElementById('fcbar');if(!d)return;d.setAttribute('data-sz',fcsz());var x=d.querySelector('.fb-x');if(!x)return;
 var s=x.querySelector('small'),b=x.querySelector('b');if(!s||!b)return;if(!b.dataset.o)b.dataset.o=b.textContent;
 if(fcsz()==='b'){if(b.textContent!==b.dataset.o)b.textContent=b.dataset.o;return}
 var m=/Part (\d+)(?: · verse (\d+))?/.exec(s.textContent||'');if(!m)return;var lab='Part '+m[1]+(m[2]?' · v'+m[2]:'');if(b.textContent!==lab)b.textContent=lab}
var _fb=fcBarSync;fcBarSync=function(){var r=_fb.apply(this,arguments);try{fc6()}catch(e){}return r};

/* ---------- Today's practice: Compact (default) / As before ---------- */
function tpc(){return S.tpc==='o'?'o':'c'}

/* ---------- Find a section ---------- */
var SEC=[
 ['T1','Today’s name card','today','.tdnT'],['T2','Home top picture','today','.dh-c'],['T3','Progress (badge or line)','today','.gx5,.rb2,.scb.l,.gx-bp,.gx-b9,.gx-fb,.gx-jb,.gx-sp'],
 ['T4','Streak + icons row','today','.dh-top'],['T5','Sloka Guru name','today','.gx5,.dh-t'],['T6','Learning now','today','.dh-slk3'],['T7','Listen · Chant · Meaning','today','.dh-ess'],
 ['T8','Today’s practice','today','.tcard'],['T9','Start today’s practice','today','.hgo'],['T10','This week','today','.wkrs'],['T11','Day strip (special day)','today','.b89st'],
 ['T12','Swadhyayam card','today','.swc'],['T13','New here? guide','today','.hv1'],
 ['B1','Parayanam tab (side)','today','#partab'],['B2','Whole-chant player bar','today','#fcbar.on'],['B3','Class player bar','today','#npbar.on'],['B4','Bottom tabs','today','.htabs'],
 ['R1','Revise: top buttons','prac','.rvh'],['R2','Today’s revision','prac','.rvx1'],['R3','Revision status','prac','.vsst'],['R4','Practise any verse','prac','.dcard'],
 ['S1','Next satsang','sat','.sc-hero'],['S2','Coming up','sat','.sc-ev'],['S3','Order · Get ready · Reminders · Holy days','sat','.sc-seg'],['S4','More (invite, group)','sat','.sc-more'],
 ['L1','Find a name','lib','.libq'],['L2','Today’s verse meaning','lib','.ltoday'],['L3','Learn by heart','lib','.rlist'],['L4','Parayanam (listen & read)','lib','.lpar']];
function secShow(code){var z=SEC.filter(function(x){return x[0]===code})[0];if(!z)return;
 view='home';HT=z[2];OWNP=null;HMS=null;try{SGO={}}catch(e){}render();window.scrollTo(0,0);
 setTimeout(function(){var el=null;z[3].split(',').some(function(s){var e=document.querySelector(s.charAt(0)==='#'||s==='.htabs'?s:'#app '+s);if(e&&e.getBoundingClientRect().height>4){el=e;return true}});
  if(!el){try{toast('Not on screen right now')}catch(e){}return}
  try{el.scrollIntoView({block:'center',behavior:'smooth'})}catch(e){}
  setTimeout(function(){var r=el.getBoundingClientRect(),g=document.createElement('div');g.className='g6-glow';
   var fx=getComputedStyle(el).position==='fixed';g.style.cssText='position:'+(fx?'fixed':'absolute')+';left:'+(r.left-4)+'px;top:'+((fx?0:scrollY)+r.top-4)+'px;width:'+(r.width+8)+'px;height:'+(r.height+8)+'px';
   g.innerHTML='<span>'+z[0]+' · '+esc(z[1])+'</span>';document.body.appendChild(g);setTimeout(function(){g.classList.add('out')},2600);setTimeout(function(){g.remove()},3300)},450)},250)}
function secList(){var tabs={today:'Today',prac:'Revise',sat:'Satsang',lib:'Learn'},h='',last='';
 SEC.forEach(function(z){var tb=z[0].charAt(0)==='B'?'Bars on Today':tabs[z[2]];if(tb!==last){h+='<div class="g6-sh">'+tb+'</div>';last=tb}
  h+='<button class="g6-sr" data-b607="sec" data-v="'+z[0]+'"><b>'+z[0]+'</b><span>'+esc(z[1])+'</span><i>Show ›</i></button>'});return h}
var SECO=false;
function ptBack(){try{var x=satEv().filter(function(x){return !x.past})[0];if(!x||!ptHidden(x))return ''}catch(e){return ''}
 return '<button class="g8-back" data-b607="ptback">🪔 You hid it for today · <b>Show it again</b></button>'}
/* any Parayanam-tab choice in Settings also undoes "Hide for today" (b81 chips: Right / Left / Bottom / Strip) */
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-b81="ptpos"],[data-b80="partab"]');if(b&&S.satx){S.satx='';try{sv()}catch(x){}}},true);

/* ---------- settings (You › Language & display › Look & more, top) ---------- */
function chip(a,v,on,tx){return '<button class="chip" data-b607="'+a+'" data-v="'+v+'" aria-pressed="'+on+'">'+tx+'</button>'}
var _hs=hdsSet;hdsSet=function(){
 return '<h2>🏷 Find a section</h2><div class="mute" style="margin:-4px 0 6px">Every part has a short code (T6 Learning now, B1 Parayanam tab…). Tap Show to see where it is, then ask for a change by its code.</div>'
  +'<button class="g6-open" data-b607="seco">'+(SECO?'Hide the list ▴':'Show the list ▾')+'</button>'+(SECO?'<div class="g6-sl">'+secList()+'</div>':'')
  +'<h2>🪔 Parayanam tab on the side</h2>'+ptBack()+'<div class="chips">'+chip('ptsz','n',ptsz()==='n','Neat ★')+chip('ptsz','b',ptsz()==='b','Big (as before)')+'</div>'
  +'<h2>🪷 Whole-chant player bar</h2><div class="chips">'+chip('fcsz','b',fcsz()==='b','Full (as before)')+chip('fcsz','s',fcsz()==='s','Short')+'</div>'
  +'<h2>📋 Today’s practice box</h2><div class="chips">'+chip('tpc','c',tpc()==='c','Compact ★')+chip('tpc','o',tpc()==='o','As before')+'</div>'
  +_hs.apply(this,arguments)
  +'<h2>🪷 Today’s name card (Gemini designs)</h2><div class="chips">'+chip('tn8','1',tn8()==='1','One line ★')+chip('tn8','o',tn8()==='o','As before (two lines)')+'</div>'
  +'<h2>Gemini designs (D–L)</h2><div class="chips">'+chip('gxm','neat',gxm()==='neat','Neat: smaller name card and Sloka Guru ★')+chip('gxm','given',gxm()==='given','As given this morning')+'</div>'
  +'<div class="mute" style="margin-top:6px">To go back to the Home you had before the designs: choose “As now” above.</div>'};
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-b607]');if(!b)return;var a=b.getAttribute('data-b607'),v=b.getAttribute('data-v');
 if(a==='sec'){secShow(v);return}
 if(a==='seco'){SECO=!SECO;render();return}
 if(a==='ptsz'){S.ptsz=v==='b'?'b':'';S.satx='';var d=document.getElementById('partab');if(d)d.dataset.k=''}
 if(a==='ptback'){S.satx='';if(S.partab==='0')S.partab='1';sv();var d3=document.getElementById('partab');if(d3)d3.dataset.k='';try{toast('🪔 The Parayanam tab is back on Today')}catch(x){}render();return}
 if(a==='tn8')S.tn8=v==='o'?'o':'';
 if(a==='fcsz')S.fcsz=v==='s'?'s':'';
 if(a==='tpc')S.tpc=v==='o'?'o':'';
 if(a==='gxm')S.gxm=v==='given'?'given':'';
 sv();render();try{fcBarSync()}catch(e){}});

var _r=render;render=function(){var r=_r.apply(this,arguments);try{g7()}catch(e){console.log(e)}try{tn8Fit();setTimeout(tn8Fit,80);setTimeout(tn8Fit,450)}catch(e){}document.documentElement.setAttribute('data-tpc',tpc());return r};
addEventListener('resize',function(){try{render()}catch(e){}});

/* ---------- styles ---------- */
var N='html[data-gn] body #app ',st=document.createElement('style');st.id='b608';st.textContent=
/* no second progress where a design shows it */
N+'.rb2,'+N+'.ribh,'+N+'.kr-bd,'+N+'.kr-ln,'+N+'.scb,'+
'html[data-hds] body #app .rb2,html[data-hds] body #app .ribh,html[data-hds] body #app .kr-bd,html[data-hds] body #app .kr-ln,html[data-hds] body #app .scb{display:none!important}'+
/* smaller card on the scene pictures */
N+'.g7-bb{position:absolute;left:0;right:0;top:0;overflow:hidden;z-index:0;pointer-events:none}'+
N+'.g7-bb i{position:absolute;inset:-24px;background-repeat:no-repeat;background-position:center top;filter:blur(14px) saturate(1.05);opacity:.95}'+
N+'.g7-cd{position:absolute;z-index:1;background-repeat:no-repeat;pointer-events:none;'+
 '-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 7%,#000 93%,transparent 100%),linear-gradient(180deg,transparent 0,#000 8%,#000 92%,transparent 100%);-webkit-mask-composite:source-in;'+
 'mask-image:linear-gradient(90deg,transparent 0,#000 7%,#000 93%,transparent 100%),linear-gradient(180deg,transparent 0,#000 8%,#000 92%,transparent 100%);mask-composite:intersect}'+
N+'.dh .dh-top{z-index:4!important}'+
/* Sloka Guru plate: same design, narrower and smaller */
N+'.gx5{display:block;position:relative;width:min(64%,252px);margin:0 auto 2px;cursor:pointer;z-index:2;filter:drop-shadow(0 2px 5px rgba(60,40,10,.2))}'+
N+'.gx5>img{display:block;width:100%;height:auto}'+
N+'.gx5-b{position:absolute;left:16%;right:15%;top:14%;height:18%;display:flex;align-items:center;gap:3px;font:600 9.5px/1 system-ui,-apple-system,sans-serif;color:#5c3d14;white-space:nowrap}'+
N+'.gx5-b>b{font-weight:800}'+N+'.gx5-b .g8-pc{font-style:normal;font-weight:800;color:#0f5c5c;margin-left:4px;padding-left:5px;border-left:1px solid rgba(92,61,20,.35)}'+N+'.gx5-b small{font-size:9px;font-weight:500}'+N+'.gx5-b small b{font-weight:800}'+
N+'.gx5-tr{position:relative;flex:1;height:4px;border-radius:9px;background:#eadfc6;box-shadow:inset 0 1px 1px rgba(0,0,0,.12);margin:0 4px}'+
N+'.gx5-tr i{position:absolute;left:0;top:0;bottom:0;border-radius:9px;background:linear-gradient(180deg,#f6dc8a,#d6a640 55%,#b98626)}'+
N+'.gx5-tr img{position:absolute;top:50%;width:12px;transform:translate(-50%,-56%)}'+
'html[data-gn][data-gx="D"] body #app .dh .dh-c,html[data-gn][data-gx="E"] body #app .dh .dh-c{width:min(35vw,138px)!important;margin:-10px auto 0!important}'+
'html[data-gn][data-gx="D"] body #app .gx5,html[data-gn][data-gx="E"] body #app .gx5{margin-top:-10px}'+
'html[data-gn][data-gx="F"] body #app .dh .dh-c{width:88%!important;margin:-34px auto 0!important}'+
'html[data-gn][data-gx="F"] body #app .gx5{margin-top:-14px}'+
'html[data-gn][data-gx="G"] body #app .dh .dh-c{aspect-ratio:684/262!important}'+
'html[data-gn][data-gx="G"] body #app .gx5{margin-top:-8px}'+
N+'.gx5.gx5-s{margin-top:-26px}'+
N+'.dh-slk3{margin-top:2px!important}'+
/* b608: Today's name card in one line (Gemini designs) */
(function(){var T='html[data-gn][data-tn8] body #app .tdnT.tdnG';return T+'{box-sizing:border-box!important;position:relative!important;display:flex!important;align-items:center!important;gap:8px!important;width:max-content!important;max-width:86%!important;height:40px!important;aspect-ratio:auto!important;margin:8px auto 2px!important;left:auto!important;top:auto!important;transform:none!important;padding:0 5px 0 12px!important;border:1.5px solid #d4a637!important;border-image:none!important;border-radius:999px!important;background:linear-gradient(180deg,#fffcf3,#f7ebcd)!important;box-shadow:0 2px 8px rgba(60,40,10,.25),inset 0 1px 0 #fff!important;filter:none!important;font-size:16px!important;z-index:6!important}'+
 T+':active{transform:scale(.98)!important}'+
 'html[data-gn][data-tn8=s] body #app .tdnT.tdnG{position:absolute!important;left:50%!important;top:8px!important;margin:0!important;transform:translateX(-50%)!important}'+
 'html[data-gn][data-tn8=s] body #app .tdnT.tdnG:active{transform:translateX(-50%) scale(.98)!important}'+
 T+' .tdnG-tx{position:static!important;display:flex!important;flex-direction:row!important;align-items:baseline!important;gap:8px!important;white-space:nowrap!important;overflow:visible!important;left:auto!important;right:auto!important;top:auto!important;bottom:auto!important;font-size:1em}'+
 T+' .tdnG-tx small,'+T+' .tdnG-tx b{background:none!important;-webkit-text-fill-color:currentColor!important;filter:none!important;text-shadow:none!important}'+
 T+' .tdnG-tx small{font:800 .72em/1 system-ui,-apple-system,sans-serif!important;letter-spacing:.05em!important;text-transform:uppercase;color:#0f5c5c!important}'+
 T+' .tdnG-tx b{font-weight:800!important;font-size:1.4em!important;line-height:1.1!important;color:#a3201c!important;text-shadow:0 1px 0 rgba(255,214,120,.9)!important}'+
 T+' .tdnG-rib{position:absolute!important;left:50%!important;top:-9px!important;width:auto!important;height:auto!important;line-height:1!important;transform:translateX(-50%)!important;padding:2px 7px!important;border-radius:6px!important;background:#b3261e!important;box-shadow:none!important;font:800 8.5px/1 system-ui,sans-serif!important;color:#fff!important;text-shadow:none!important}'+
 T+' .tdnG-rib:empty{display:none!important}'+
 T+' .tdnG-ar{display:grid!important;place-items:center!important;position:relative!important;left:auto!important;top:auto!important;transform:none!important;flex:none;width:30px!important;height:30px!important;margin-left:2px;border:0!important;color:#fff!important;background:radial-gradient(circle at 40% 30%,#ffd27a 0%,#f59e1b 55%,#d0670a 100%)!important;box-shadow:0 0 0 2px #fff4d6,0 0 10px 3px rgba(245,158,27,.65),0 2px 3px rgba(0,0,0,.3)!important}'+
 T+' .tdnG-ar svg{width:20px!important;height:20px!important}'+
 T+' .tdnG-ar::after{border-color:rgba(245,158,27,.9)!important}'+
 T+'::before{content:""!important;display:block!important;position:static!important;flex:none;width:22px;height:22px;background:url(img/gem2/lotus-gold.webp) center/contain no-repeat!important;border:0!important;inset:auto!important}'+
 'html[data-gn][data-tn8] body #app .g7-cd{display:none!important}'+
 /* Learning now: narrower and smaller */
 'html[data-gn] body #app .dh-slk3{width:min(84%,330px)!important;margin:2px auto 4px!important;padding:6px 12px 6px 8px!important;gap:9px!important;border-radius:16px!important}'+
 'html[data-gn] body #app .dh-slk3 .slk3-i{width:34px!important;height:34px!important;font-size:1.15rem!important}'+
 'html[data-gn] body #app .dh-slk3 .slk3-t b{font-size:1.08rem!important;line-height:1.2!important}'+
 'html[data-gn] body #app .dh-slk3 .slk3-t em{font-size:.74rem!important}'+
 'html[data-gn] body #app .dh-slk3 .slk3-t small{font-size:.66rem!important}'+
 'html[data-gn] body #app .dh-slk3 .slk3-c{font-size:.72rem!important;padding:2px 8px!important}'+
 'html[data-gn] body #app .dh-ess{margin-top:4px!important}'+
 /* little space between Listen · Chant · Meaning and Today's practice (all designs) */
 'html body #app>.dh+.dh-panel{margin-top:-10px!important;padding-top:0!important}'+
 '.g8-back{display:block;width:100%;margin:0 0 8px;padding:10px 12px;border-radius:12px;border:1.5px solid #e0a52c;background:linear-gradient(180deg,#fff8e1,#ffeeba);font:600 14px/1.25 system-ui,-apple-system,sans-serif;color:#6b4a1a;text-align:left}.g8-back b{color:#0f5c5c}'})()+
/* Today's practice: compact */
'html[data-tpc=c] body #app .tcard .thead{display:flex!important;align-items:center!important;flex-wrap:nowrap!important;gap:6px!important;margin-bottom:6px!important}'+
'html[data-tpc=c] body #app .tcard .thl2{display:flex!important;flex-direction:row!important;align-items:center!important;gap:8px!important;flex-wrap:nowrap!important;min-width:0;flex:1}'+
'html[data-tpc=c] body #app .tcard .thl2 h2{font-size:1.18rem!important;margin:0!important;white-space:nowrap}'+
'html[data-tpc=c] body #app .tcard .lvch{margin:0!important;padding:3px 8px!important;font-size:.8rem!important;white-space:nowrap}'+
'html[data-tpc=c] body #app .tcard .tck-n{font-size:.78rem!important;white-space:nowrap;margin:0!important}'+
'html[data-tpc=c] body #app .tck-r{padding-top:7px!important;padding-bottom:7px!important;min-height:0!important}'+
'html[data-tpc=c] body #app .tck-t{display:flex!important;flex-direction:row!important;align-items:center!important;flex-wrap:wrap!important;column-gap:8px!important;row-gap:1px!important}'+
'html[data-tpc=c] body #app .tck-t>b{margin:0!important}'+
'html[data-tpc=c] body #app .tck-t>small{display:flex!important;align-items:center!important;gap:6px!important;margin:0!important}'+
'html[data-tpc=c] body #app .tck-t .tck-m{flex-basis:100%;display:block;margin:0!important;font-size:.76rem!important}'+
'html[data-tpc=c] body #app .tck-t>small:has(.tck-m){display:contents!important}'+
'html[data-tpc=c] body #app .tcard .hgo{margin-top:10px!important}'+
/* Parayanam tab: Neat — short tab, the window is the same height */
'#partab[data-sz=n]:not([data-pos=b]){align-items:stretch!important;transform:translateX(calc(100% - 50px))}'+
'#partab[data-sz=n]:not([data-pos=b]).open{transform:none}'+
'#partab[data-sz=n][data-pos=l]{transform:translateX(calc(-100% + 50px))}#partab[data-sz=n][data-pos=l].open{transform:none}'+
'#partab[data-sz=n]:not([data-pos=b]) .pt-tab{writing-mode:horizontal-tb!important;transform:none!important;display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;gap:4px!important;width:50px!important;height:118px!important;padding:6px 3px!important;border-radius:14px 0 0 14px!important;box-sizing:border-box}'+
'#partab[data-sz=n][data-pos=l] .pt-tab{border-radius:0 14px 14px 0!important}'+
'#partab[data-sz=n]:not([data-pos=b]) .pt-tab b{display:none!important}'+
'#partab[data-sz=n]:not([data-pos=b]) .pt-tab span{transform:none!important;font-size:19px;line-height:1}'+
'#partab[data-sz=n]:not([data-pos=b]) .pt-tab small{display:flex;flex-direction:column;align-items:center;gap:2px;font-size:10.5px!important;line-height:1.1!important;opacity:1!important}'+
'#partab .pt-tab small em{font-style:normal;font-weight:800;white-space:nowrap}#partab .pt-tab small em+em{font-weight:600}'+
'#partab[data-sz=n]:not([data-pos=b]) .pt-ar{width:22px!important;height:22px!important;margin:0!important;flex:none}'+
'#partab[data-sz=n]:not([data-pos=b]) .pt-pn{box-sizing:border-box;height:118px!important;width:218px!important;max-width:62vw!important;padding:8px 26px 8px 11px!important;border-radius:0!important;border:1.5px solid #d9a62e!important;border-left:0!important;border-right:0!important;background:#fffaf0!important;box-shadow:0 4px 12px rgba(0,0,0,.18)!important;display:flex!important;flex-direction:column!important;justify-content:center!important;gap:2px!important;overflow:hidden;position:relative}'+
'#partab[data-sz=n]:not([data-pos=b]) .pt-pn>small{font-size:9.5px!important;letter-spacing:.06em;margin:0!important}'+
'#partab[data-sz=n]:not([data-pos=b]) .pt-pn>b{font-size:13.5px!important;line-height:1.2!important;margin:0!important;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}'+
'#partab[data-sz=n]:not([data-pos=b]) .pt-pn>span{font-size:11px!important;line-height:1.25!important;margin:0!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'+
'#partab[data-sz=n]:not([data-pos=b]) .pt-pn .pt-cd,#partab[data-sz=n]:not([data-pos=b]) .pt-pn .pt-bk{display:none!important}'+
'#partab[data-sz=n]:not([data-pos=b]) .pt-pn .pt-go{align-self:flex-start;padding:5px 14px!important;font-size:12.5px!important;margin:4px 0 0!important;min-height:0!important;width:auto!important;border-radius:999px!important}'+
'#partab[data-sz=n]:not([data-pos=b]) .pt-pn .pt-x{position:absolute!important;right:4px;top:4px;width:22px!important;height:22px!important;padding:0!important;margin:0!important;min-height:0!important;font-size:0!important;border-radius:50%!important;background:rgba(0,0,0,.06)!important;border:0!important}'+
'#partab[data-sz=n]:not([data-pos=b]) .pt-pn .pt-x::before{content:"✕";font-size:11px;line-height:22px;color:#7a5a2a}'+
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
