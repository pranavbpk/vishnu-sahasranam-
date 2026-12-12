/* b581 (owner, 11 Dec 2026 evening) — see tools/patches/p581.py for the list */
/* ---------- Satsang: no "online" wording ---------- */
function satWh(w){return String(w||'').replace(/^\s*online\s*[·:\-]?\s*/i,'')}
sOnl=function(){return ''};
/* ---------- Swadhyayam icon: Gemini pictures (owner chose to keep all six in settings) ---------- */
['lamp','leaf','stand','feather','om','mala'].forEach(function(k){SWIC80['g'+k]='<img class="swimg" src="img/swi/g-'+k+'.webp" alt="">'});
SWIC80.lamp0=SWIC80.lamp;
SWICN=[['glamp','Lamp & book ★'],['gleaf','Palm-leaf book'],['gstand','Book on a stand'],['gfeather','Peacock feather & book'],['gom','Om & lotus'],['gmala','Mala & book'],['lamp0','Simple drawn lamp']];
swIc=function(){var k=S.swi||'glamp';if(k==='lamp')k='glamp';if(k==='leaf'||k==='stand'||k==='om')k='g'+k;if(k==='mala')k='gmala';return SWIC80[k]||SWIC80.glamp};
/* ---------- mini player: a clear handle to tuck it to the side ---------- */
function mpHandle(){['npbar','fcbar'].forEach(function(id){var d=document.getElementById(id);if(!d||d.className.indexOf('on')<0)return;
 if(!d.querySelector('.mp-tk'))d.insertAdjacentHTML('beforeend','<button class="mp-tk" data-b81="mptk" aria-label="Tuck to the side"><i></i><i></i></button>')})}
var _np581=npSync;npSync=function(){var r=_np581.apply(this,arguments);try{mpHandle()}catch(e){}return r};
var _fb581=fcBarSync;fcBarSync=function(){var r=_fb581.apply(this,arguments);try{mpHandle()}catch(e){}return r};
/* ---------- Today's name: bigger arrow, smaller sheet, the verse meaning right there ---------- */
var _tdnT581=tdnT;tdnT=function(){var h=_tdnT581.apply(this,arguments);return h.replace('<i>▾</i>','<i class="tdnT-ar" aria-hidden="true"><svg viewBox="0 0 20 20"><path d="M5 7.5l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></i>')};
var TDNLG=null,TDNMORE=false;
function tdnSh81(){if(!window.TDNS)return '';var x=tdnPick();if(!x)return '';var n=x[0],w=x[1],lg=TDNLG===null?tdnLg():TDNLG,src=S.tdnSrc==='all'?'all':'my',cnt=Object.keys(S.tdnH||{}).length;
 var nm=lg===1?(w[3]||w[2]):lg===2?(w[4]||w[2]):w[2],m=M[n],vm=m&&m.v?(m.v[lg]||m.v[0]):'',ben=BEN[n]&&BEN[n].t?(BEN[n].t[['en','te','hi'][lg]]||BEN[n].t.en):'';
 var scr=lg===1?'<b class="te">'+tdnTe(w[0])+'</b>':'<b class="sa">'+w[0]+'</b>';
 return '<div class="dmsh-bg" data-act="tdnsh"></div><div class="l1sh tdnsh tdn81'+(S.tdnSty==='t'?' tdtop':'')+' notr">'
  +'<div class="t81-h"><small>🪷 Today’s name</small><span class="t81-lg">'+[['EN',0],['తె',1],['हि',2]].map(function(z){return '<button data-b81="tdnl" data-v="'+z[1]+'" aria-pressed="'+(lg===z[1])+'">'+z[0]+'</button>'}).join('')+'</span><button class="t81-x" data-act="tdnsh" aria-label="Close">✕</button></div>'
  +'<div class="t81-n">'+scr+'<span>'+w[1]+'</span><em>'+iastOf(w[0])+'</em></div>'
  +'<p class="t81-m">'+nm+'</p>'
  +(vm?'<div class="t81-v"><div class="t81-vh"><b>Verse '+n+' · what it means</b><button data-b81="tdnplay" data-v="'+n+'">▶ Listen</button></div><p class="t81-vm'+(TDNMORE?' open':'')+'">'+vm+'</p>'
   +(TDNMORE&&ben?'<p class="t81-bn">'+(BEN[n].ic||'✨')+' '+ben+'</p>':'')
   +'<button class="t81-more" data-b81="tdnmore">'+(TDNMORE?'Show less ▴':'Read the whole meaning ▾')+'</button></div>':'')
  +'<div class="t81-row"><button data-b81="tdnfull" data-v="'+n+'">📖 Each name ›</button><button data-b80="mn">📜 My names'+(cnt?' ('+cnt+')':'')+'</button></div>'
  +'<details class="t81-o"><summary>⚙ Options</summary><div class="l1l">NAMES FROM</div><div class="l1seg"><button data-act="tdnsrc" data-v="my" aria-pressed="'+(src==='my')+'">My verses</button><button data-act="tdnsrc" data-v="all" aria-pressed="'+(src==='all')+'">All 1000 names</button></div>'
  +'<button class="tdns-x" data-act="tdnoff">Hide Today’s name</button><div class="l1n">You can turn it back on in You › Language &amp; display.</div></details></div>'}
tdnSh=tdnSh81;
/* ---------- Parayanam tab: bigger arrow, right / left / bottom, hide-for-today really hides ---------- */
function ptHidden(x){return !!x&&S.satx===tdy()+'|'+x.e.id}
var _sb581=satBanner;satBanner=function(){try{var x=satEv().filter(function(x){return !x.past})[0];if(x&&!x.live&&ptHidden(x))return ''}catch(e){}return _sb581.apply(this,arguments)};
function ptPos(){return S.ptpos||'r'}
var _pt581=ptSync;ptSync=function(){_pt581.apply(this,arguments);var d=document.getElementById('partab');if(!d)return;var p=ptPos();if(d.dataset.pos!==p)d.dataset.pos=p;
 var t=d.querySelector('.pt-tab');if(t&&!t.querySelector('.pt-ar'))t.insertAdjacentHTML('afterbegin','<i class="pt-ar" aria-hidden="true"><svg viewBox="0 0 20 20"><path d="M12.5 4.5L7 10l5.5 5.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></i>');
 var g=t&&t.querySelector('.pt-ar svg');if(g){var o=d.classList.contains('open'),deg=p==='l'?(o?0:180):p==='b'?(o?-90:90):(o?180:0);if(p==='r')deg+=180;var tf='rotate('+deg+'deg)';if(g.style.transform!==tf)g.style.transform=tf}
 var s=d.querySelector('.pt-pn>span');if(s&&/online/i.test(s.textContent))s.textContent=s.textContent.replace(/online\s*[·:\-]?\s*/i,'')};
/* ---------- Saṅkalpa: one screen, six looks from the owner's Gemini pictures ---------- */
var SKLK=[['pal','Palm-leaf & mandala ★','#f3e6c8','#8a3a1a'],['tul','Tulasi & sage','#5f8a5c','#f4efe0'],['vai','Vaikuṇṭha blue & gold','#1f3566','#e6b84a'],['ter','Terracotta & temple arch','#f6dcc8','#c0532a'],['pea','Peacock & flute','#0f5454','#d9a62e'],['mar','Evening marigold','#e8a08a','#f2b53a'],['cls','Classic (as before)','#fffaf0','#c98a12']];
function sklk(){return S.sklk||'pal'}
var SKW=null;
var SKFOR={lord:'for the Lord',loka:'for everyone',self:'for myself',family:'for my family',health:'for good health',studies:'for my studies & work',peace:'for peace of mind',thanks:'in gratitude'};
function skQuote(){var f=S.fcskf||'family',nm=(document.getElementById('fcskn')||{}).value;if(nm===undefined)nm=S.fcskn||'';nm=String(nm||'').trim();return '“I chant this Sahasranāmam '+(SKFOR[f]||'')+(nm?' · '+oEsc(nm):'')+'.”'}
var _fcSk581=fcSankalpa;fcSankalpa=function(){if(fcLampOn()||sklk()==='cls')return _fcSk581.apply(this,arguments);
 var r=S.fcres&&S.fcres.k,L=sklk(),cur=S.fcskf||'family',w=SKW||(r?'res':'start');if(w==='res'&&!r)w='start';
 var P=[['lord','🪷','For the Lord'],['loka','🌏','For everyone'],['self','🙂','Myself'],['family','👨‍👩‍👧','My family'],['health','🌿','Good health'],['studies','📚','Studies &amp; work'],['peace','🕊','Peace of mind'],['thanks','🙏','Gratitude']];
 var d=new Date(),dt=d.toLocaleDateString(undefined,{weekday:'long',day:'numeric',month:'long'}),pc=S.parc||0;
 var sym={pal:'dip',tul:'dip',vai:'sha',ter:'dip',pea:'dip',mar:'dip'}[L]||'dip';
 return '<div class="fnp fnd skg skg-'+L+'" role="dialog" aria-label="Sankalpa">'
  +'<div class="skg-top"><div class="skg-hd"><button class="skg-ib" data-act="fcskx" aria-label="Close">✕</button><span class="skg-tt"><small>PARAYANAM</small><b>Vishnu Sahasranamam</b></span><button class="skg-ib" data-act="fcds" data-v="set" aria-label="Settings">⚙︎</button></div>'
  +'<div class="skg-ti"><img class="skg-lamp" src="art/sty/sym/'+sym+'.webp" alt=""><span><b>Saṅkalpa</b><small>'+dt+'</small></span>'+(pc?'<span class="skg-dn"><b>'+pc+'</b><small>DONE</small></span>':'')+'</div></div>'
  +'<div class="skg-card"><div class="skg-l">I chant for</div><div class="skg-g">'+P.map(function(p){return '<button data-act="fcskf" data-v="'+p[0]+'" aria-pressed="'+(cur===p[0])+'"><i>'+p[1]+'</i><span>'+p[2]+'</span></button>'}).join('')+'</div>'
  +'<input class="skg-in" id="fcskn" type="text" placeholder="For whom? (optional) e.g. Amma" value="'+oEsc(S.fcskn||'')+'"><div class="skg-q" id="skgq">'+skQuote()+'</div></div>'
  +'<div class="skg-sp"></div>'
  +'<div class="skg-dock"><div class="skg-seg">'+(r?'<button data-b81="skw" data-v="res" aria-pressed="'+(w==='res')+'">Carry on</button>':'')+'<button data-b81="skw" data-v="start" aria-pressed="'+(w==='start')+'">From the start</button><button data-act="fcskmap">Choose a part</button></div>'
  +'<button class="skg-go" data-act="fcbegin" data-v="'+(w==='res'?'res':'')+'"><b>🙏 '+(w==='res'?'Carry on':'Begin the parayanam')+'</b>'+(w==='res'?'<small>'+fcResLbl()+'</small>':'')+'</button></div>'
  +fcDSheet({k:'open:1',sec:'open',vn:'1',pn:1,pnm:'Opening prayers',pk:[],pi:0,T:'Verse 1'})+'</div>'};
document.addEventListener('input',function(e){if(e.target&&e.target.id==='fcskn'){var q=document.getElementById('skgq');if(q)q.innerHTML=skQuote()}},true);
/* ---------- settings rows ---------- */
var _st581=stnItems;stnItems=function(){var I=_st581.apply(this,arguments);
 I.push(['sklk','🪔','Saṅkalpa look','<div class="mute" style="font-size:.82rem;margin:0 0 6px">The screen before the parayanam starts.</div><div class="chips">'+SKLK.map(function(x){return '<button class="chip" data-b81="sklk" data-v="'+x[0]+'" aria-pressed="'+(sklk()===x[0])+'"><span class="sd" style="background:linear-gradient(135deg,'+x[2]+' 50%,'+x[3]+' 50%)"></span>'+x[1]+'</button>'}).join('')+'</div>']);
 return I};
var _tdnSet581=tdnSet;tdnSet=function(){var h=_tdnSet581.apply(this,arguments),cur=S.partab==='0'?'0':ptPos();
 var i=h.indexOf('<h2>Parayanam tab</h2>');if(i>=0)h=h.slice(0,i);
 var hid='';try{var x=satEv().filter(function(x){return !x.past})[0];if(x&&ptHidden(x))hid='<button class="chip pt-back" data-b81="ptshow">🪔 Show it again today</button>'}catch(e){}
 return h+'<h2>Parayanam tab</h2><div class="mute" style="margin:-4px 0 6px">When a parayanam is 2 days away or less, a small tab on Today. “Hide for today” brings it back tomorrow, or here.</div><div class="chips">'+[['r','Right edge'],['l','Left edge'],['b','Bottom'],['0','Strip at the top']].map(function(z){return '<button class="chip" data-b81="ptpos" data-v="'+z[0]+'" aria-pressed="'+(cur===z[0])+'">'+z[1]+'</button>'}).join('')+'</div>'+hid};
/* ---------- actions ---------- */
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-b81]');if(!b)return;e.preventDefault();e.stopPropagation();var a=b.dataset.b81,v=b.dataset.v;
 if(a==='mptk'){S.mpTk=1;sv();['npbar','fcbar'].forEach(function(id){var d=document.getElementById(id);if(d)d.classList.add('tk')})}
 else if(a==='tdnl'){TDNLG=+v;render()}
 else if(a==='tdnmore'){TDNMORE=!TDNMORE;render()}
 else if(a==='tdnplay'){window.TDNS=false;JVV=+v;JSR=false;render();try{jumpPlay()}catch(x){}}
 else if(a==='tdnfull'){window.TDNS=false;render();var t=document.createElement('button');t.dataset.act='mvopen';t.dataset.v=v;t.style.display='none';document.getElementById('app').appendChild(t);t.click();t.remove()}
 else if(a==='ptpos'){if(v==='0')S.partab='0';else{S.partab='1';S.ptpos=v}sv();var d=document.getElementById('partab');if(d)d.dataset.k='';render()}
 else if(a==='ptshow'){S.satx='';sv();var d2=document.getElementById('partab');if(d2)d2.dataset.k='';render()}
 else if(a==='sklk'){S.sklk=v;sv();render()}
 else if(a==='skw'){SKW=v;render()}
},true);
/* one-time: Gemini lamp & book is the new default icon */
if(!S.b581){S.b581=1;if(!S.swi||S.swi==='lamp')S.swi='glamp';try{sv()}catch(e){}}
