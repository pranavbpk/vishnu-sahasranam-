/* b605 (16 Dec 2026, owner):
   1. Gemini home designs: no extra progress badge (the design already shows progress);
      one name plate "Sloka Guru" (bigger) with a slim live progress line inside it;
      scene pictures cropped above Gemini's own (fake) bar; Today's practice back on the first screen.
   2. Progress badge on Home: new choice "Off".
   3. Parayanam tab (satsang countdown on the edge): short tab, words read straight (not sideways).
   4. Whole-chant bar on Home: short pill (Part · verse, ⏸, ✕), sits at the right.
   5. "🏷 Show section names": small labels on each part of the screen, to ask for changes by name. */
(function(){
var I='img/gem2/';
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function prog(){var L=S.learned.length,T=TOTAL,pc=Math.round(L/T*100);try{if(nf83()){var F=b84Fc();L=F.L;T=F.T;pc=F.pc}}catch(e){}
 var day=S.pace+' a day';return {L:L,T:T,pc:pc,day:day}}
function sp(e,k,v){e.style.setProperty(k,v,'important');var l=(e.getAttribute('data-gxp')||'').split(',');if(l.indexOf(k)<0){l.push(k);e.setAttribute('data-gxp',l.join(','))}}

/* ---------- 2. progress badge: Off ---------- */
try{if(!RIBST.some(function(x){return x[0]==='off'}))RIBST.push(['off','🚫 Off (no badge)'])}catch(e){}
var _dr605=dhRib;dhRib=function(){if(S.ribst==='off')return '';return _dr605.apply(this,arguments)};

/* ---------- 1. Gemini designs ---------- */
/* crop: [top, bottom] as a share of the picture height. Bottom cut sits just above Gemini's drawn bar. */
var CROP={H:[.02,.74],I:[.05,.855],J:[.05,.855],K:[.05,.855],L:[.04,.79]};
function plate(P,cls){var w=Math.max(3,Math.min(100,P.pc));
 return '<span class="gx-x gx5 '+(cls||'')+'" data-act="sdo" role="button" aria-label="My progress: '+P.pc+'%, '+P.L+' of '+P.T+'"><img src="'+I+'barplaque-d.webp" alt="Sloka Guru">'
  +'<span class="gx5-b"><img class="gx5-lp" src="'+I+'lotus-pink.webp" alt=""><b>'+P.pc+'%</b><span class="gx5-tr"><i style="width:'+w+'%"></i><img src="'+I+'lotus-gold.webp" alt="" style="left:'+w+'%"></span><small><b>'+P.L+'</b> / '+P.T+' · '+esc(P.day)+'</small></span></span>'}
function gx5(){var v=document.documentElement.getAttribute('data-gx');if(!v)return;
 var dh=document.querySelector('#app .dh.dh-circ');if(!dh)return;
 var P=prog(),app=document.querySelector('#app'),W=app.getBoundingClientRect().width;
 /* old pieces out: Gemini's small plaques, separate bars */
 dh.querySelectorAll('.gx-bp,.gx-b9,.gx-pl,.gx-fb,.gx-jb,.gx-splq,.gx-sp,.gx-sn').forEach(function(x){x.remove()});
 var slk=dh.querySelector('.dh-slk3');
 if(CROP[v]){var c=CROP[v],img=document.createElement('img');
  var ar={H:[764,862],I:[824,800],J:[824,800],K:[824,800],L:[664,720]}[v],HH=W*ar[1]/ar[0],top=HH*c[0],bot=HH*c[1];
  /* move everything placed on the picture up by the top crop */
  ['.tdnT','.dh-top','.dh-c'].forEach(function(s){var e=document.querySelector('#app '+s);if(!e)return;var t=parseFloat(e.style.getPropertyValue('top'));if(!isNaN(t)&&!e.dataset.gx5)sp(e,'top',(t-top).toFixed(1)+'px')});
  sp(dh,'padding-top',(bot-top).toFixed(1)+'px');
  sp(dh,'background','linear-gradient(180deg,rgba(247,241,227,0) '+(bot-top-46).toFixed(0)+'px,#f7f1e3 '+(bot-top).toFixed(0)+'px),url('+I+'hero-'+v.toLowerCase()+'.webp) center '+(-top).toFixed(1)+'px/100% auto no-repeat,#f7f1e3');
  var h=plate(P,'gx5-s');if(slk)slk.insertAdjacentHTML('beforebegin',h);else dh.insertAdjacentHTML('beforeend',h);
  /* the card and its ribbon were placed for the uncropped picture */
  var cd=document.querySelector('#app .tdnT');if(cd){var t2=parseFloat(cd.style.getPropertyValue('top'));if(!isNaN(t2)&&t2<2)sp(cd,'top','2px');var rb=cd.querySelector('.tdnG-rib');if(rb&&v==='K')sp(rb,'top','-13px')}
  return}
 var c2=dh.querySelector('.dh-c'),h2=plate(P,'gx5-'+v.toLowerCase());
 if(c2)c2.insertAdjacentHTML('afterend',h2);else if(slk)slk.insertAdjacentHTML('beforebegin',h2)}
var _r605=render;render=function(){var r=_r605.apply(this,arguments);try{gx5()}catch(e){console.log(e)}try{lblSync()}catch(e){}return r};
addEventListener('resize',function(){try{render()}catch(e){}});

/* ---------- 3. Parayanam tab: short ---------- */
var _pt605=ptSync;ptSync=function(){_pt605.apply(this,arguments);var d=document.getElementById('partab');if(!d)return;var t=d.querySelector('.pt-tab');if(!t||t.dataset.b605)return;t.dataset.b605=1;
 var sm=t.querySelector('small'),b=t.querySelector('b'),tx=sm?sm.textContent:'';var m=/^(Today|Tomorrow|In 2 days)\s+(.*)$/.exec(tx)||[];
 var day={'Today':'Today','Tomorrow':'Tmrw','In 2 days':'2 days'}[m[1]]||tx,tm=(m[2]||'').replace(/\s?(AM|PM|am|pm)$/,function(x){return x.trim().toLowerCase()});
 if(b)b.textContent='Parayanam';if(sm)sm.innerHTML='<em>'+esc(day)+'</em><em>'+esc(tm)+'</em>';t.setAttribute('aria-label','Parayanam '+tx)};

/* ---------- 4. whole-chant bar: short pill ---------- */
function fc5(){var d=document.getElementById('fcbar');if(!d||d.className.indexOf('on')<0)return;var x=d.querySelector('.fb-x');if(!x)return;
 var s=x.querySelector('small'),b=x.querySelector('b');if(!s||!b)return;var m=/Part (\d+)(?: · verse (\d+))?/.exec(s.textContent||'');if(!m)return;
 var lab='Part '+m[1]+(m[2]?' · v'+m[2]:'')+(/🔇/.test(b.textContent)?' · 🔇':'');if(b.textContent!==lab)b.textContent=lab}
var _fb605=fcBarSync;fcBarSync=function(){var r=_fb605.apply(this,arguments);try{fc5()}catch(e){}return r};

/* ---------- 5. section names ---------- */
/* [code, name, selector]; codes stay the same so they can be used when asking for a change */
var SEC={
 today:[['T1','Today’s name','.tdnT'],['T2','Home top (picture)','.dh-c'],['T3','Progress badge','.rb2,.scb.l'],['T3','Progress (name plate)','.gx5,.hds-pill,.hds-rib'],['T4','Streak + icons','.dh-top'],['T5','Learning now','.dh-slk3'],['T6','Listen · Chant · Meaning','.dh-ess'],['T7','Today’s practice','.tcard .thead'],['T8','Practice list','.tck'],['T9','Start button','.hgo'],['T10','This week','.wkrs'],['T11','Day strip (special day)','.b89st'],['T12','Swadhyayam','.swc'],['T13','New here? guide','.hv1'],['T14','Satsang banner','.satb,.sbn']],
 prac:[['R1','Revise header','.rvh'],['R2','Today’s revision','.rvx1 .rvxh'],['R3','Revision numbers','.rvx1 .rvxr'],['R4','Revision status','.vsst'],['R5','Practise any verse','.dcard']],
 sat:[['S1','Satsang look chooser','.ab-sw'],['S2','Next satsang','.sc-hero'],['S3','Coming up','.sc-ev'],['S4','Order · Get ready · Reminders · Holy days','.sc-seg'],['S5','Order / tab content','.sc-segb'],['S6','More (invite, group, organise)','.sc-more']],
 lib:[['L1','Find a name','.libq'],['L2','Today’s verse meaning','.ltoday'],['L3','Learn by heart','.rlist'],['L4','Parayanam (listen & read)','.lpar'],['L5','Coming later','.lsoon']],
 me:[]};
var FIX=[['B1','Parayanam tab','#partab'],['B2','Whole-chant bar','#fcbar.on'],['B3','Class player (Swadhyayam)','#npbar.on'],['B4','Bottom tabs','.htabs']];
var SH=[['P1','Practice: top','.rpsheet .g4-t,.rpsheet .rph,.rpsheet header'],['P2','Practice: verse','.rpsheet .rpverse'],['P3','Practice: buttons','.rpsheet .g2-dock']];
function lblOn(){return S.secLbl==='1'}
function lblSync(){var L=document.getElementById('seclbl');if(!lblOn()){if(L)L.remove();return}
 if(!L){L=document.createElement('div');L.id='seclbl';document.body.appendChild(L)}
 var out='',seen={},sy=window.scrollY,add=function(code,name,el,fixed){if(!el||seen[code+name])return;var r=el.getBoundingClientRect();if(r.width<10||r.height<8)return;seen[code+name]=1;
  out+='<span class="sl5'+(fixed?' fx':'')+'" style="left:'+Math.max(2,Math.min(innerWidth-60,r.left+4)).toFixed(0)+'px;top:'+((fixed?r.top:r.top+sy)+2).toFixed(0)+'px"><b>'+code+'</b> '+esc(name)+'</span>'};
 var sheet=document.querySelector('.rpsheet');
 if(sheet)SH.forEach(function(z){add(z[0],z[1],document.querySelector(z[2]),true)});
 else if(view==='home'&&!OWNP){(SEC[HT]||[]).forEach(function(z){add(z[0],z[1],document.querySelector('#app '+z[2].split(',').join(',#app ')))});
  /* anything else on this tab gets a number from its heading */
  var n=0,pre={today:'T',prac:'R',sat:'S',lib:'L',me:'Y'}[HT]||'X';
  [].forEach.call(document.querySelectorAll('#app > div, #app > .card, #app > button, #app .sgx'),function(e){var hd=e.querySelector('h2,h3,b,.sgx-h b');if(!hd)return;n++;var nm=(hd.textContent||'').trim().slice(0,30);if(!nm)return;
   var hit=false;(SEC[HT]||[]).forEach(function(z){if(e.matches(z[2])||e.querySelector(z[2]))hit=true});if(!hit)add(pre+'·'+n,nm,e)})}
 FIX.forEach(function(z){add(z[0],z[1],document.querySelector(z[2]),true)});
 L.innerHTML=out+'<button class="sl5x" data-b605="lbl">🏷 Hide names</button>'}
addEventListener('scroll',function(){if(lblOn()){clearTimeout(window._sl5);window._sl5=setTimeout(lblSync,120)}},{passive:true});
setInterval(function(){try{if(lblOn())lblSync()}catch(e){}},1500);
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-b605]');if(!b)return;var a=b.getAttribute('data-b605');
 if(a==='lbl'){S.secLbl=lblOn()?'':'1';sv();render();lblSync()}});
/* setting: You › Language & display, at the top of "Look & more", above Home top design */
var _hs605=hdsSet;hdsSet=function(){return '<h2>🏷 Section names</h2><div class="mute" style="margin:-4px 0 6px">Small labels on each part of the screen (T5 Learning now, B1 Parayanam tab…). Use them to ask for a change.</div><div class="chips"><button class="chip" data-b605="lbl" aria-pressed="'+lblOn()+'">'+(lblOn()?'On':'Off')+'</button></div>'+_hs605.apply(this,arguments)+'<div class="mute" style="margin-top:8px">Gemini designs show progress in the name plate, so the progress badge is hidden with them. To go back: choose “As now”.</div>'};

/* ---------- styles ---------- */
var H='html[data-gx] body #app ',st=document.createElement('style');st.id='b605';st.textContent=
/* 1. no second progress on Gemini / picture designs */
'html[data-gx] body #app .rb2,html[data-gx] body #app .ribh,html[data-gx] body #app .kr-bd,html[data-gx] body #app .kr-ln,html[data-gx] body #app .scb,'+
'html[data-hds] body #app .rb2,html[data-hds] body #app .ribh,html[data-hds] body #app .kr-bd,html[data-hds] body #app .kr-ln,html[data-hds] body #app .scb{display:none!important}'+
/* name plate with the slim line inside */
H+'.gx5{display:block;position:relative;width:min(82%,330px);margin:0 auto 2px;cursor:pointer;z-index:2;filter:drop-shadow(0 3px 6px rgba(60,40,10,.22))}'+
H+'.gx5>img{display:block;width:100%;height:auto}'+
H+'.gx5-b{position:absolute;left:15%;right:14.5%;top:14.5%;height:17.5%;display:flex;align-items:center;gap:4px;font:600 10.5px/1 system-ui,-apple-system,sans-serif;color:#5c3d14;white-space:nowrap}'+
H+'.gx5-b>b{font-weight:800;font-size:11px}'+H+'.gx5-b small{font-size:10px;font-weight:500}'+H+'.gx5-b small b{font-weight:800}'+
H+'.gx5-lp{width:14px;height:auto}'+
H+'.gx5-tr{position:relative;flex:1;height:5px;border-radius:9px;background:#eadfc6;box-shadow:inset 0 1px 1px rgba(0,0,0,.12);margin:0 5px}'+
H+'.gx5-tr i{position:absolute;left:0;top:0;bottom:0;border-radius:9px;background:linear-gradient(180deg,#f6dc8a,#d6a640 55%,#b98626)}'+
H+'.gx5-tr img{position:absolute;top:50%;width:15px;transform:translate(-50%,-56%)}'+
/* D, E: smaller art, plate tucked under it */
'html[data-gx="D"] body #app .dh .dh-c,html[data-gx="E"] body #app .dh .dh-c{width:min(37vw,148px)!important;margin:-10px auto 0!important}'+
'html[data-gx="D"] body #app .gx5,html[data-gx="E"] body #app .gx5{margin-top:-14px}'+
/* F, G: picture band a little shorter, plate on its lower edge */
'html[data-gx="F"] body #app .dh .dh-c{width:88%!important;margin:-34px auto 0!important}'+
'html[data-gx="F"] body #app .gx5{margin-top:-18px}'+
'html[data-gx="G"] body #app .dh .dh-c{aspect-ratio:684/262!important}'+
'html[data-gx="G"] body #app .gx5{margin-top:-10px}'+
/* scenes: plate overlaps the faded bottom of the picture */
H+'.gx5.gx5-s{margin-top:-30px}'+
/* Learning now: a little tighter under the designs */
H+'.dh-slk3{margin-top:2px!important;padding-top:7px!important;padding-bottom:7px!important}'+
H+'.dh-ess{margin-top:5px!important}'+
/* 3. Parayanam tab: short, words straight */
'#partab:not([data-pos=b]) .pt-tab{writing-mode:horizontal-tb!important;transform:none!important;display:flex!important;flex-direction:column!important;align-items:center!important;gap:3px!important;width:46px!important;padding:7px 3px 8px!important;border-radius:14px 0 0 14px!important;border-left:1.5px solid #d9a62e!important;border-right:0!important}'+
'#partab[data-pos=l] .pt-tab{border-radius:0 14px 14px 0!important;border-right:1.5px solid #d9a62e!important;border-left:0!important}'+
'#partab:not([data-pos=b]){transform:translateX(calc(100% - 46px))}#partab:not([data-pos=b]).open{transform:none}'+
'#partab[data-pos=l]{transform:translateX(calc(-100% + 46px))}#partab[data-pos=l].open{transform:none}'+
'#partab:not([data-pos=b]) .pt-tab b{display:none!important}'+
'#partab:not([data-pos=b]) .pt-tab span{transform:none!important;font-size:18px;line-height:1}'+
'#partab:not([data-pos=b]) .pt-tab small{display:flex;flex-direction:column;align-items:center;gap:1px;font-size:10.5px!important;line-height:1.15!important;opacity:1!important}'+
'#partab .pt-tab small em{font-style:normal;font-weight:800;white-space:nowrap}#partab .pt-tab small em+em{font-weight:600}'+
'#partab:not([data-pos=b]) .pt-ar{width:24px!important;height:24px!important;margin:0!important}'+
/* 4. whole-chant bar: short pill at the right */
'#fcbar.on:not(.tk):not(.b87fr){left:auto!important;right:10px!important;width:auto!important;max-width:min(260px,80vw)!important;border-radius:999px!important;padding-right:4px!important}'+
'#fcbar.on:not(.tk) .fb-o,#fcbar.on:not(.tk) .fb-x small{display:none!important}'+
'#fcbar.on:not(.tk) .fb-x b{font-size:.84rem!important;white-space:nowrap}'+
'#fcbar.on:not(.tk) .fb-t{min-width:0!important;gap:6px!important}'+
'#fcbar.on:not(.tk) .np-bar{left:16px!important;right:16px!important}'+'#fcbar.on:not(.tk),#npbar.on:not(.tk){padding-top:6px!important;padding-bottom:7px!important}'+'#fcbar.on:not(.tk) .fb-i,#npbar.on:not(.tk) .np-i{width:34px!important;height:34px!important;font-size:17px!important}'+'#fcbar.on:not(.tk) .fb-p,#npbar.on:not(.tk) .np-p{width:36px!important;height:36px!important}'+'#npbar.on:not(.tk):not(.b87fr){left:auto!important;right:10px!important;width:auto!important;max-width:min(300px,84vw)!important;border-radius:999px!important}'+'#npbar.on:not(.tk) .np-o{display:none!important}#npbar.on:not(.tk) .np-x{min-width:0;max-width:170px}#npbar.on:not(.tk) .np-x b,#npbar.on:not(.tk) .np-x small{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'+'#npbar.on:not(.tk) .np-bar{left:16px!important;right:16px!important}'+
/* 5. section names */
'#seclbl{position:absolute;left:0;top:0;width:0;height:0;z-index:2147483000;pointer-events:none}'+
'#seclbl .sl5{position:absolute;max-width:62vw;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;background:rgba(20,20,30,.82);color:#fff;font:600 10.5px/1.25 system-ui,-apple-system,sans-serif;padding:2px 6px;border-radius:6px;box-shadow:0 1px 3px rgba(0,0,0,.3)}'+
'#seclbl .sl5 b{color:#ffd76a;font-weight:800}'+
'#seclbl .sl5.fx{position:fixed}'+
'#seclbl .sl5x{position:fixed;left:8px;bottom:calc(84px + env(safe-area-inset-bottom,0px));pointer-events:auto;background:#1f1f2a;color:#ffd76a;border:1px solid #ffd76a;border-radius:999px;font:700 12px/1 system-ui,sans-serif;padding:7px 11px}';
document.head.appendChild(st);
try{render()}catch(e){}
})();
