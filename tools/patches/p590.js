/* ===== b590 (owner 14 Dec, late) ===== */

/* (1) Phone held sideways: the app is made for portrait. iPhone Home Screen apps can't be locked from the web,
   so on a phone in landscape we show a calm "turn your phone upright" screen. Not on iPad/computer, and not while
   a class video is open big (#swfl.full) so videos can still be watched sideways. */
(function(){var d=document.createElement('div');d.id='b90rot';d.innerHTML='<div class="b90rb"><div class="b90ph">📱</div><b>Please turn your phone upright</b><small>The app is made for holding the phone this way.</small></div>';document.body.appendChild(d)})();

/* (2) Text size for the verse and for Read aloud, one setting for the whole app (practice, revision, verse player,
   Parayanam, Read on my own). S.b90v / S.b90r = 0.8 … 1.5 (1 = as now). Replaces the old Small/Medium/Large read-aloud row. */
function b90K(k){var v=+S[k];return v>=0.75&&v<=1.6?v:1}
function b90Var(){var R=document.documentElement;R.style.setProperty('--b90v',b90K('b90v'));R.style.setProperty('--b90r',b90K('b90r'));R.toggleAttribute('data-b90',b90K('b90v')!==1||b90K('b90r')!==1)}
var B90T0=b86T;b86T=function(){return B90T0()*b90K('b90r')};
b87Vs=function(){var T=B90T0(),V=b90K('b90v'),ind=/[ऀ-ॿఀ-౿]/;document.querySelectorAll('.rpsheet .rpverse').forEach(function(rv){if(rv.closest('.recg,.dvsh,.dmsh'))return;
 rv.querySelectorAll('.pd').forEach(function(p){if(p.closest('.prb')||!p.offsetWidth)return;var I=ind.test(p.textContent),f=T*(I?0.88:0.8)*V,lo=16*Math.min(V,1.25);
  p.style.removeProperty('text-wrap');var rows=function(){var lh=parseFloat(getComputedStyle(p).lineHeight)||f*1.45;return Math.round(p.offsetHeight/lh)};
  for(;;){p.style.setProperty('font-size',f.toFixed(1)+'px','important');if(rows()<=1||f<=lo)break;f=Math.max(lo,f-0.5)}
  if(rows()>1)p.style.setProperty('text-wrap','balance')});
 var pb=rv.querySelector('.prb');if(!pb)return;var cs=getComputedStyle(pb),av=pb.getBoundingClientRect().width-(parseFloat(cs.paddingLeft)||0)-(parseFloat(cs.paddingRight)||0)-4;
 if(av>50)[].forEach.call(pb.querySelectorAll('.wd'),function(x){var w=x.getBoundingClientRect().width;if(w>av){var f=parseFloat(getComputedStyle(x).fontSize)||20;x.style.setProperty('font-size',(f*av/w*0.97).toFixed(1)+'px','important')}})})};
/* Parayanam: Read aloud follows b86T (scaled above); the verse gets the verse factor on top, then shrinks back only if the card would overflow. */
var B90FF=fcFitD;fcFitD=function(){var r=B90FF.apply(this,arguments);try{var V=b90K('b90v');if(V!==1){var c=document.querySelector('.fnd-c.big'),f=c&&c.querySelector('.fnd-fit'),sc=f&&f.querySelector('.fc2t:not(.fnd-help)');
 if(sc){var b=parseFloat(sc.style.fontSize||getComputedStyle(sc).fontSize)||18,t=b*V,AV=c.clientHeight;sc.style.fontSize=t+'px';for(var i=0;i<10&&V>1&&f.scrollHeight>AV&&t>b;i++){t=Math.max(b,t-1);sc.style.fontSize=t+'px'}}}}catch(e){}return r};
function b90Row(){var p=function(k){return Math.round(b90K(k)*100)},btn=function(k,d,l){return '<button class="b90b notr" data-b90="'+k+'" data-v="'+d+'" aria-label="'+l+'">'+(d>0?'A+':'A−')+'</button>'};
 var line=function(k,lab,smp,cls){return '<div class="b90l"><span class="b90n">'+lab+'</span>'+btn(k,-1,'Smaller')+'<span class="b90p notr">'+p(k)+'%</span>'+btn(k,1,'Bigger')+'</div><div class="b90s '+cls+' notr" style="font-size:calc('+(k==='b90v'?'17.5px':'20px')+' * '+b90K(k)+')">'+smp+'</div>'};
 return '<div class="b90w">'+line('b90v','Verse','शुक्लाम्बरधरं विष्णुं','sa')+line('b90r','Read aloud','Shuk-laam-ba-ra-dha-ram','b90ra')+
  '<div class="b90f"><span class="mute">Applies everywhere: practice, revision, Parayanam and Read on my own.</span>'+((b90K('b90v')!==1||b90K('b90r')!==1)?'<button class="chip" data-b90="reset" data-v="0">Reset</button>':'')+'</div></div>'}
var _st590=stnItems;stnItems=function(){var I=_st590.apply(this,arguments);var at=-1;I.forEach(function(x,i){if(x&&x[0]==='rasz')at=i});
 var row=['b90sz','🔠','Verse text size',b90Row()];if(at>=0)I.splice(at,1,row);else I.splice(4,0,row);return I};
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-b90]');if(!b)return;e.preventDefault();e.stopPropagation();var k=b.dataset.b90,d=+b.dataset.v;
 if(k==='reset'){S.b90v=1;S.b90r=1}else{var L=[0.8,0.9,1,1.1,1.2,1.3,1.4,1.5],c=b90K(k),i=0;L.forEach(function(x,j){if(Math.abs(x-c)<Math.abs(L[i]-c))i=j});i=Math.max(0,Math.min(L.length-1,i+d));S[k]=L[i]}
 sv();b90Var();render();setTimeout(function(){try{b86Vs()}catch(x){}try{fcFitD()}catch(x){}},60)},true);
b90Var();

/* (3) Swadhyayam on Today showed this week's class even after another class or video was played. Now the card,
   the row and ▶ follow the class you listened to last (this week's class is still used if nothing newer was played). */
function b90SwPick(c,audioOnly){try{var r=(LEC||[]).filter(function(x){return x.last&&(!audioOnly||!x.yt)}).sort(function(a,b){return (b.last||0)-(a.last||0)})[0];if(r&&(!c||(r.last||0)>(c.last||0)))return r}catch(e){}return c}

/* (4) Day strip: no weekday name. "Śrī Rāma" + "Today's darśan · His name … · verse N". Special days keep their own name. */
var _b89i=b89Info;b89Info=function(){var x=_b89i.apply(this,arguments);if(!x)return x;var d=document.getElementById('b83day');
 if(d&&!d.classList.contains('sp')&&/·/.test(x.lab)){x.lab=x.lab.replace(/^[^·]*·\s*/,'');x.sub=/^His name/.test(x.sub)?'Today\'s darśan · '+x.sub:'Today\'s darśan'}
 if(S.lang==='te'||S.lang==='hi'){try{x.sub=trS(x.sub,S.lang)||x.sub}catch(e){}}return x};
/* Parayanam book / all-verses list (not the one-verse card): verse and read-aloud lines follow the same two sizes. */
function b90Book(){var V=b90K('b90v'),R=b90K('b90r');document.querySelectorAll('.fc2v .fc2t,.fc2v .fc2d').forEach(function(e){if(e.closest('.fnd-c.big'))return;var k=e.classList.contains('fc2d')?R:V;
 if(!e.dataset.b90b){if(k===1)return;e.style.removeProperty('font-size');e.dataset.b90b=parseFloat(getComputedStyle(e).fontSize)||16}
 if(k===1){e.style.removeProperty('font-size');delete e.dataset.b90b}else e.style.setProperty('font-size',(e.dataset.b90b*k).toFixed(1)+'px','important')})}
var B90RF=0;new MutationObserver(function(){if(B90RF)return;B90RF=requestAnimationFrame(function(){B90RF=0;try{b90Book()}catch(e){}})}).observe(document.getElementById('app'),{childList:true,subtree:true});
