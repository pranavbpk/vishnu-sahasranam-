/* b580 (owner, 11 Dec 2026 afternoon) — see tools/patches/p580.py for the list */
function b80K(k,d){return S[k]||d}
/* ---------- read-aloud size and colour ---------- */
function raK(){return {s:.76,m:.86,l:1}[S.rasz||'m']||.86}
var RACOL=[['a','Saffron badge','#0f6b6b','#e8641a'],['b','Peacock teal','#0f6b6b','#0f5f5a'],['c','Lotus pink','#b0215a','#b0215a'],['d','Royal blue','#2a4790','#2a4790'],['e','Tulasi green','#2e6e46','#2e6e46'],['f','Maroon','#7a1f2b','#7a1f2b']];
function racSync(){var R=document.documentElement,v=S.rac||'b';if(R.dataset.rac!==v)R.dataset.rac=v}
/* ---------- Swadhyayam icon (owner: something other than the mala) ---------- */
var SWIC80={
 lamp:'<svg viewBox="0 0 40 40"><path d="M5 27c5-2 10-2 15 1 5-3 10-3 15-1v6c-5-2-10-2-15 1-5-3-10-3-15-1z" fill="#fff6dc" stroke="#a86e10" stroke-width="1.4" stroke-linejoin="round"/><path d="M20 28v6" stroke="#a86e10" stroke-width="1.2"/><path d="M13 20h14c0 3-3 5-7 5s-7-2-7-5z" fill="#c98a12"/><path d="M20 8c2.6 3 3 6 0 9-3-3-2.6-6 0-9z" fill="#f28c1a"/><path d="M20 11c1.2 1.6 1.3 3.2 0 4.6-1.3-1.4-1.2-3 0-4.6z" fill="#ffe08a"/></svg>',
 leaf:'<svg viewBox="0 0 40 40"><g stroke="#8a5a12" stroke-width="1.2"><rect x="5" y="13" width="30" height="5" rx="2.5" fill="#f3d58a"/><rect x="4" y="18.5" width="32" height="5" rx="2.5" fill="#e9c36a"/><rect x="5" y="24" width="30" height="5" rx="2.5" fill="#f3d58a"/></g><path d="M12 11v20M28 11v20" stroke="#7a1f2b" stroke-width="1.6"/><circle cx="12" cy="21" r="1.6" fill="#7a1f2b"/><circle cx="28" cy="21" r="1.6" fill="#7a1f2b"/><path d="M28 31c0 3 2 4 4 5" stroke="#7a1f2b" stroke-width="1.4" fill="none"/></svg>',
 stand:'<svg viewBox="0 0 40 40"><path d="M7 17c4-2 9-2 13 1 4-3 9-3 13-1v8c-4-2-9-2-13 1-4-3-9-3-13-1z" fill="#fff6dc" stroke="#7a1f2b" stroke-width="1.4" stroke-linejoin="round"/><path d="M20 18v8M10 20h6M10 22.5h6M24 20h6M24 22.5h6" stroke="#c98a12" stroke-width="1"/><path d="M9 26l20 10M31 26L11 36" stroke="#8a5a12" stroke-width="2.6" stroke-linecap="round"/><circle cx="20" cy="9" r="2.4" fill="#f28c1a"/></svg>',
 om:'<svg viewBox="0 0 40 40"><text x="20" y="20" text-anchor="middle" font-size="15" font-family="serif" fill="#7a1f2b">ॐ</text><path d="M5 26c5-2 10-2 15 1 5-3 10-3 15-1v6c-5-2-10-2-15 1-5-3-10-3-15-1z" fill="#fff6dc" stroke="#a86e10" stroke-width="1.4" stroke-linejoin="round"/><path d="M20 27v6" stroke="#a86e10" stroke-width="1.2"/></svg>',
 mala:'<span style="font-size:22px">📿</span>'};
var SWICN=[['lamp','Lamp & book'],['leaf','Palm-leaf book'],['stand','Book on a stand'],['om','Om & book'],['mala','Mala (old)']];
function swIc(){return SWIC80[S.swi||'lamp']||SWIC80.lamp}
/* ---------- mini players: one at a time, calm colour, swipe sideways to tuck away ---------- */
var MPL=null;
function mpTrack(){try{if(SWA&&SWA.src&&!SWA.paused)MPL='sw';else if(FCA&&FCA.k&&!FCA.pz)MPL='fc'}catch(e){}}
function fcWant(){try{return FCA.one&&!!FCA.k&&!(LP==='fc'&&view==='home'&&!FT)&&view!=='verse'&&!(typeof PL!=='undefined'&&PL.on)}catch(e){return false}}
var _np580=npSync;npSync=function(){mpTrack();_np580.apply(this,arguments);var d=document.getElementById('npbar');if(!d||d.className!=='on')return;
 /* the whole chant was used last: this paused class bar steps aside (closed, like ✕) */
 if(fcWant()&&MPL==='fc'&&SWA&&SWA.paused){d.className='';d.innerHTML='';d.dataset.on='';d.dataset.k='';NPX=1;return}
 var i=d.querySelector('.np-i');if(i&&!i.dataset.ic){i.dataset.ic=1;i.innerHTML=swIc()}
 if(S.mpTk)d.classList.add('tk')};
var _fb580=fcBarSync;fcBarSync=function(){mpTrack();_fb580.apply(this,arguments);var d=document.getElementById('fcbar');if(!d||d.className!=='on')return;
 var np=document.getElementById('npbar');if(np&&np.classList.contains('on')&&MPL!=='fc'){d.className='';d.innerHTML='';d.dataset.k='';return}
 if(S.mpTk)d.classList.add('tk')};
(function(){var X=null,SUP=0;
 document.addEventListener('pointerdown',function(e){var b=e.target.closest&&e.target.closest('#npbar.on,#fcbar.on');if(!b)return;X={x:e.clientX,y:e.clientY,b:b,done:false}},true);
 document.addEventListener('pointermove',function(e){if(!X||X.done)return;var dx=e.clientX-X.x,dy=e.clientY-X.y;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.5){X.done=true;SUP=Date.now();S.mpTk=dx>0?1:0;sv();try{npSync()}catch(x){}try{fcBarSync()}catch(x){};['npbar','fcbar'].forEach(function(id){var d=document.getElementById(id);if(d)d.classList.toggle('tk',!!S.mpTk)})}},true);
 function end(){X=null}document.addEventListener('pointerup',end,true);document.addEventListener('pointercancel',end,true);
 /* a tucked bar: one tap opens it again */
 document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('#npbar.tk,#fcbar.tk');if(Date.now()-SUP<450&&e.target.closest&&e.target.closest('#npbar,#fcbar')){e.stopPropagation();e.preventDefault();return}
  if(b){e.stopPropagation();e.preventDefault();S.mpTk=0;sv();['npbar','fcbar'].forEach(function(id){var d=document.getElementById(id);if(d)d.classList.remove('tk')})}},true)})();
/* ---------- Today's name: top tab (picture A) + My names ---------- */
function tdnRec(){try{if(!S.setupDone||S.tdnOff)return;var x=tdnPick();if(!x)return;S.tdnH=S.tdnH||{};var d=tdy();if(!S.tdnH[d]){S.tdnH[d]=[x[0],x[1][0]];sv()}}catch(e){}}
function tdnT(){try{if(S.tdnSty!=='t'||!S.setupDone||S.tdnOff)return '';var x=tdnPick();if(!x)return '';var w=x[1],lg=tdnLg(),nm=lg===1?tdnTe(w[0]):w[0];
 return '<button class="tdnT notr" data-act="tdnsh" aria-label="Today’s name: '+w[1]+'"><span class="tdnT-i">🪷</span><small>Today’s name</small><b class="'+(lg===1?'te':'sa')+'">'+nm+'</b><i>▾</i></button>'}catch(e){return ''}}
function mnAll(){var L=tdNameList(),my=S.learned||[];return L.filter(function(x){return my.indexOf(x[0])>=0})}
function mnPage(){var mode=window.MNM||'day',lg=tdnLg(),H=S.tdnH||{},ds=Object.keys(H).sort(),L=tdNameList();
 var row=function(lab,n,sa,on){var w=null;L.forEach(function(x){if(!w&&x[0]===n&&x[1][0]===sa)w=x[1]});if(!w)return '';var mn=lg===1?(w[3]||w[2]):lg===2?(w[4]||w[2]):w[2];
  return '<button class="mn-r'+(on?' on':'')+'" data-b80="vcard" data-v="'+n+'">'+lab+'<span class="mn-x"><b class="'+(lg===1?'te':'sa')+'">'+(lg===1?tdnTe(w[0]):w[0])+'</b> <em>'+iastOf(w[0])+'</em><small>'+mn+'</small></span><i>v '+n+'</i></button>'};
 var h='<div class="mn-top"><b>📜 My names</b><button data-b80="mnx">‹ Back</button></div><div class="mn-sub">'+(mode==='day'?'One name each day. '+ds.length+(ds.length===1?' name':' names')+' so far.':'Every name in the verses you learned · '+mnAll().length+' names.')+'</div>'
  +'<div class="mn-seg"><button data-b80="mnm" data-v="day" aria-pressed="'+(mode==='day')+'">By day</button><button data-b80="mnm" data-v="verse" aria-pressed="'+(mode==='verse')+'">By verse</button></div><div class="mn-l">';
 if(mode==='day'){h+=ds.slice().reverse().map(function(d){var k=ds.indexOf(d)+1,x=H[d];return row('<span class="mn-d"><small>Day</small>'+k+'</span>',x[0],x[1],d===tdy())}).join('');
  if(ds.length<3)h+='<div class="mn-n">Each day’s name is kept here from today on.</div>'}
 else{var last=0;h+=mnAll().map(function(x){var hd=x[0]!==last?'<div class="mn-v">Verse '+x[0]+'</div>':'';last=x[0];return hd+row('',x[0],x[1][0],false)}).join('')}
 return h+'</div>'}
function mnOpen(on){var d=document.getElementById('mnpg');if(!on){if(d)d.remove();return}if(!d){d=document.createElement('div');d.id='mnpg';d.className='notr';document.body.appendChild(d)}d.innerHTML=mnPage();d.scrollTop=0}
/* ---------- Parayanam: a tab on the right edge instead of the strip on top (picture A) ---------- */
var PTO=false;
function ptEv(){try{if(S.partab==='0')return null;var x=satEv().filter(function(x){return !x.past})[0];if(!x||x.live)return null;var dd=parDays(x);if(dd<0||dd>2||S.satx===tdy()+'|'+x.e.id)return null;return x}catch(e){return null}}
var _sb580=satBanner;satBanner=function(){if(ptEv())return '';return _sb580.apply(this,arguments)};
function ptSync(){var x=(view==='home'&&HT==='today'&&!OWNP&&!HMS)?ptEv():null,d=document.getElementById('partab');
 if(!x){if(d)d.remove();PTO=false;return}
 if(!d){d=document.createElement('div');d.id='partab';d.className='notr';document.body.appendChild(d)}
 var dd=parDays(x),tm=new Date(x.st).toLocaleTimeString([],{hour:'numeric',minute:'2-digit'}),bk=(S.bk||{})[x.e.id],when=(dd===0?'Today':dd===1?'Tomorrow':'In 2 days')+' '+tm,k=when+'|'+PTO+'|'+!!bk;
 if(d.dataset.k===k)return;d.dataset.k=k;
 var ms=x.st-Date.now(),hh=Math.max(0,Math.floor(ms/36e5)),mm=Math.max(0,Math.floor(ms/6e4)%60);
 d.className='notr'+(PTO?' open':'');
 d.innerHTML='<button class="pt-tab" data-b80="pt"><span>🪔</span><b>Parayanam</b><small>'+when+'</small></button>'
  +'<div class="pt-pn"><small>SATSANG · '+(dd===0?'TODAY':dd===1?'TOMORROW':'IN 2 DAYS')+'</small><b>'+oEsc(x.e.title||'Parayanam')+'</b><span>'+tm+(x.e.where?' · '+oEsc(x.e.where):'')+' · ~'+(x.e.minutes||60)+' min</span>'
  +(dd===0?'<div class="pt-cd"><i><b>'+hh+'</b>hours</i><i><b>'+mm+'</b>min</i></div>':'')+(bk?'<div class="pt-bk">✅ Booked</div>':'')
  +'<button class="pt-go" data-b80="ptgo">Details ›</button><button class="pt-x" data-b80="ptx" data-v="'+x.e.id+'">Hide for today</button></div>'}
setInterval(function(){try{ptSync()}catch(e){}},1000);
/* ---------- Swadhyayam card on Today: Now (row) / A / B / C ---------- */
var SWCD=null;
function swcK(){return S.swc||'b'}
(function(){try{var src=TODAY_SRC.filter(function(x){return x.id==='swa'})[0];if(!src)return;var o=src.rows;src.rows=function(){var r=o.apply(this,arguments);SWCD=r&&r[0]?r[0]:null;if(swcK()!=='n'&&SWCD)return [];return r}}catch(e){}})();
function swcHtml(){var m=swMin(tdy()),g=swGoal(),p=Math.min(1,m/g),nm='';try{var tmp=document.createElement('div');tmp.innerHTML=(SWCD&&SWCD.s)||'';var c=tmp.querySelector('.swcls');nm=c?c.textContent.replace(/^🎧\s*/,''):''}catch(e){}
 var k=swcK(),dd=new Date(),wk='';for(var i=6;i>=0;i--){var x=new Date(dd);x.setDate(dd.getDate()-i);var mm=swMin(dstr(x));wk+='<i class="'+(mm>=g?'f':mm>0?'p':'')+'"></i>'}
 var ic='<span class="swc-ic">'+swIc()+'</span>',pl='<button class="swc-pl" data-act="swhplay" aria-label="Play">▶</button>',open='data-act="ownp" data-v="sw"';
 if(k==='a')return '<div class="swc swcA notr"><div class="swc-o" role="button" '+open+'><small>SWADHYAYAM · TODAY</small><b>'+(nm?oEsc(nm):'Swamy’s classes')+'</b></div><div class="swc-row"><span class="swc-ring" style="--p:'+(p*100).toFixed(0)+'"><b>'+m+'</b><small>min</small></span><span class="swc-t" role="button" '+open+'>of '+g+' min today<span class="swc-wk">'+wk+'</span></span>'+pl+'</div></div>';
 if(k==='c')return '<div class="swc swcC notr"><div class="swc-p">'+ic+'<span class="swc-t" role="button" '+open+'><b>Swadhyayam</b><small>'+(nm?oEsc(nm)+' · ':'')+m+' of '+g+' min</small></span>'+pl+'</div><div class="swc-wk">'+wk+'</div></div>';
 return '<div class="swc swcB notr">'+ic+'<span class="swc-t" role="button" '+open+'><small>SWADHYAYAM</small><b>'+(nm?oEsc(nm):'Swamy’s classes')+'</b><span class="swc-bar"><u style="width:'+(p*100).toFixed(0)+'%"></u></span><em>'+m+' of '+g+' min today'+(m<g?' · '+(g-m)+' min left':' · done 🙏')+'</em></span>'+pl+'</div>'}
function swcSync(){if(view!=='home'||HT!=='today'||OWNP||HMS||swcK()==='n'||!SWCD){var o=document.querySelector('#app .swc');if(o&&(swcK()==='n'||!SWCD))o.remove();return}
 var t=document.querySelector('#app .tcard');if(!t)return;var n=t.nextElementSibling;var h=swcHtml();if(n&&n.classList.contains('swc')){if(n.dataset.h!==h){n.outerHTML=h;var z=t.nextElementSibling;if(z)z.dataset.h=h}return}
 t.insertAdjacentHTML('afterend',h);t.nextElementSibling.dataset.h=h}
/* ---------- settings search (You) ---------- */
var SSX=[
 ['Reminders and phone notifications','reminder notification alarm time evening','rem'],
 ['Back up and restore my progress','backup save restore copy export','bk'],
 ['Start point & restore','start again verse begin restart','again'],
 ['My recordings','recordings takes record delete','recs'],
 ['My journey · calendar and verses','journey calendar history streak days','jr']];
function ssIndex(){var o=[],seen={};function add(t,k,sub,b){t=t.replace(/<[^>]+>/g,'').replace(/&amp;/g,'&').trim();if(!t||seen[t+sub])return;seen[t+sub]=1;o.push([t,k||'',sub,b||''])}
 try{stnItems().forEach(function(x){add(x[2],x[0]+' '+String(x[3]).replace(/<[^>]+>/g,' ').slice(0,300),'',x[0]);var m=String(x[3]).match(/<h2>[\s\S]*?<\/h2>/g)||[];m.forEach(function(h){add(h,x[2],'',x[0])})})}catch(e){}
 ['1','2'].forEach(function(k){try{var h=stnSub(k),m=h.match(/<h2[^>]*>[\s\S]*?<\/h2>|<div class="sgl">[\s\S]*?<\/div>/g)||[];m.forEach(function(x){add(x,k==='1'?'look':'practice parayanam sound','s'+k)})}catch(e){}});
 SSX.forEach(function(x){o.push([x[0],x[1],'h'+x[2],''])});return o}
var SSYN={color:'colour',colours:'colour',font:'size text',big:'size',small:'size',voice:'sound audio',speed:'pace speed',telugu:'language script',hindi:'language script',english:'language script',dark:'colour theme',theme:'colour',notification:'reminder',alarm:'reminder',name:'today’s name'};
function ssFind(q){q=(q||'').toLowerCase().trim();if(!q)return [];var ws=q.split(/\s+/).map(function(w){return w+(SSYN[w]?' '+SSYN[w]:'')});
 return ssIndex().filter(function(x){var t=(x[0]+' '+x[1]).toLowerCase();return ws.every(function(w){return w.split(' ').some(function(z){return z&&t.indexOf(z)>=0})})}).slice(0,8)}
function ssGo(i){var r=(window.SSR||[])[i];if(!r)return;var sub=r[2];view='home';HT='me';OWNP=null;panel='';
 if(sub.charAt(0)==='h'){HMS=sub.slice(1);panel=(['rem','again','guru'].indexOf(HMS)>=0)?HMS:'';render(1);scrollTo(0,0);return}
 HMS='set';panel='set';SETSUB=sub?sub.slice(1):'';SETB=(!SETSUB&&(S.setlk||'a')==='b')?r[3]:'';render(1);
 setTimeout(function(){var t=r[0].toLowerCase(),best=null;document.querySelectorAll('#app h2,#app .stn-h,#app .sgl,.stn-sh b').forEach(function(e){if(!best&&e.textContent.replace(/\s+/g,' ').trim().toLowerCase().indexOf(t.slice(0,24))>=0)best=e});
  if(best){best.scrollIntoView({block:'center'});best.classList.add('ssfl');setTimeout(function(){best.classList.remove('ssfl')},2600)}else scrollTo(0,0)},80)}
function ssSync(){if(view!=='home'||HT!=='me'||OWNP||HMS||panel)return;var a=document.querySelector('#app .tsub')||document.querySelector('#app>.fth');if(!a||document.getElementById('ssbox'))return;
 a.insertAdjacentHTML('afterend','<div id="ssbox" class="notr"><label><span>🔍</span><input id="ssq" type="search" placeholder="Search settings · e.g. colour, size, reminder" autocomplete="off"></label><div id="ssres"></div></div>');
 var q=document.getElementById('ssq');q.value=window.SSQ||'';q.addEventListener('input',function(){window.SSQ=q.value;ssShow()});ssShow()}
function ssShow(){var r=document.getElementById('ssres');if(!r)return;var q=window.SSQ||'',L=ssFind(q);window.SSR=L;
 r.innerHTML=!q.trim()?'':L.length?L.map(function(x,i){var w=x[2]===''?'Language & display':x[2]==='s1'?'Language & display › Look & more':x[2]==='s2'?'Language & display › Practice & Parayanam':'You';return '<button data-b80="ss" data-v="'+i+'"><b>'+oEsc(x[0])+'</b><small>'+w+'</small><i>›</i></button>'}).join(''):'<div class="ss-no">Nothing found. Try another word.</div>'}
/* ---------- extra rows in Language & display ---------- */
var _st580=stnItems;stnItems=function(){var I=_st580.apply(this,arguments),c=S.rac||'b',z=S.rasz||'m',sw=OWN||(S.swinv&&S.swok);
 var ch=function(act,cur,L){return '<div class="chips">'+L.map(function(x){return '<button class="chip" data-b80="'+act+'" data-v="'+x[0]+'" aria-pressed="'+(cur===x[0])+'">'+x[1]+'</button>'}).join('')+'</div>'};
 I.splice(5,0,['rasz','🔡','Read-aloud size',ch('rasz',z,[['s','Small'],['m','Medium'],['l','Large']])+'<div class="mute" style="font-size:.8rem;margin-top:2px">The dash words under the verse while you practise.</div>'],
  ['rac','🖍','Read-aloud colour',ch('rac',c,RACOL.map(function(x){return [x[0],'<span class="sd" style="background:linear-gradient(135deg,'+x[2]+' 50%,'+x[3]+' 50%)"></span>'+x[0].toUpperCase()+' · '+x[1]+(x[0]==='b'?' ★':'')]}))]);
 if(sw)I.push(['swc','📖','Swadhyayam on Today',ch('swc',swcK(),[['n','Now · row in the card'],['a','A · Temple lamp'],['b','B · Class card ★'],['c','C · Slim pill']])],
  ['swi','🪔','Swadhyayam icon','<div class="chips">'+SWICN.map(function(x){return '<button class="chip swich" data-b80="swi" data-v="'+x[0]+'" aria-pressed="'+((S.swi||'lamp')===x[0])+'"><span class="swic">'+SWIC80[x[0]]+'</span>'+x[1]+'</button>'}).join('')+'</div>']);
 I.push(['mp','▶️','Mini player','<div class="mute" style="font-size:.82rem;margin:0 0 6px">The small bar that plays the class or the whole chant on other screens. Only one shows at a time. Swipe it right to tuck it to the side; tap the tab to bring it back.</div>'+ch('mptk',S.mpTk?'1':'0',[['0','Open'],['1','Tucked to the side']])]);
 return I};
var _tdnSet580=tdnSet;tdnSet=function(){var h=_tdnSet580.apply(this,arguments);
 h=h.replace("[['c','Calm card']","[['t','Top tab ★'],['c','Calm card']");
 return h+'<h2>Parayanam tab</h2><div class="mute" style="margin:-4px 0 6px">When a parayanam is 2 days away or less, a small tab on the right edge of Today.</div><div class="chips">'+[['1','Tab on the right'],['0','Strip at the top']].map(function(z){return '<button class="chip" data-b80="partab" data-v="'+z[0]+'" aria-pressed="'+((S.partab==='0'?'0':'1')===z[0])+'">'+z[1]+'</button>'}).join('')+'</div>'};
/* Today's name sheet: IAST under the name + All my names */
var _tdnSh580=tdnSh;tdnSh=function(){var h=_tdnSh580.apply(this,arguments);if(!h)return h;var x=tdnPick();if(!x)return h;var n=Object.keys(S.tdnH||{}).length;
 h=h.replace('<span>'+x[1][1]+'</span></div>','<span>'+x[1][1]+'</span><em class="tdns-ia">'+iastOf(x[1][0])+'</em></div>');
 h=h.replace('<div class="l1l">NAMES FROM</div>','<button class="tdns-all" data-b80="mn">📜 All my names'+(n?' ('+n+')':'')+' ›</button><div class="l1l">NAMES FROM</div>');if(S.tdnSty==='t')h=h.replace('<div class="l1sh tdnsh notr">','<div class="l1sh tdnsh tdtop notr">');return h};
/* ---------- tdName: the top tab ---------- */
var _tdName580=tdName;tdName=function(){if(S.tdnSty==='t')return tdnT();return _tdName580.apply(this,arguments)};
/* ---------- actions ---------- */
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-b80]');if(!b)return;e.preventDefault();e.stopPropagation();var a=b.dataset.b80,v=b.dataset.v;
 if(a==='rasz'){S.rasz=v;sv();render()}
 else if(a==='rac'){S.rac=v;sv();racSync();render()}
 else if(a==='swc'){S.swc=v;sv();render()}
 else if(a==='swi'){S.swi=v;sv();var i=document.querySelector('#npbar .np-i');if(i)i.dataset.ic='';render()}
 else if(a==='mptk'){S.mpTk=v==='1'?1:0;sv();render()}
 else if(a==='partab'){S.partab=v;sv();render()}
 else if(a==='pt'){PTO=!PTO;var d=document.getElementById('partab');if(d){d.dataset.k='';d.classList.toggle('open',PTO)}ptSync()}
 else if(a==='ptgo'){PTO=false;view='home';HT='sat';OWNP=null;HMS='';render(1);scrollTo(0,0)}
 else if(a==='ptx'){S.satx=tdy()+'|'+v;sv();PTO=false;ptSync();render()}
 else if(a==='mn'){window.TDNS=false;render();mnOpen(true)}
 else if(a==='mnx'){mnOpen(false)}
 else if(a==='mnm'){window.MNM=v;mnOpen(true)}
 else if(a==='vcard'){mnOpen(false);var t=document.createElement('button');t.dataset.act='vcard';t.dataset.v=v;t.style.display='none';document.getElementById('app').appendChild(t);t.click();t.remove()}
 else if(a==='ss'){ssGo(+v)}
},true);
/* one-time: owner said yes to picture A (top tab), recommended read-aloud colour B */
if(!S.b580){S.b580=1;S.tdnSty='t';if(!S.rac)S.rac='b';try{sv()}catch(e){}}
var _r580=render;render=function(){var r=_r580.apply(this,arguments);try{racSync();tdnRec();swcSync();ssSync();ptSync()}catch(e){}return r};
