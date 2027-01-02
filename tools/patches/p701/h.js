/* b701 c: Home: choose a verse or a thing first, then Begin. Calm colours (S.v88.bx), Today, first screen. Reading pages go on scrolling.
   S.pk101 = {d day, n verse, t stotra}: the verse chosen for today. S.bf101 = {d day, id}: what goes first. */
(function(){
 var W=window,D=document,A8=W.act86,H=W.x56,Z=W.x67,K9=W.b669;if(!A8||!H||!Z||!K9)return;
 var T=t34,st=Z.st,$=function(q,o){return (o||D).querySelector(q)},all=function(q,o){return [].slice.call((o||D).querySelectorAll(q))};
 function RR(){var y=scrollY;render();scrollTo(0,y);var b=$('#h36 .go90 .b');if(b){b.classList.add('pu1');setTimeout(function(){b.classList.remove('pu1')},900);var r=b.getBoundingClientRect();if(r.top<90||r.bottom>innerHeight-90)scrollTo({top:y+r.top-180,behavior:'smooth'})}}
 function pick(){var p=S.pk101;return p&&p.d===tdy()&&p.t===fam34()?+p.n:0}
 W.pk101=pick;
 var vn=K9.vn;K9.vn=function(){var n=pick();return n&&fam34()==='vsn'?[n]:vn.apply(this,arguments)};
 /* one touch chooses, Begin begins */
 A8.gv99=function(n){S.pk101={d:tdy(),n:+n,t:fam34()};sv();H.shut();if(!$('#h36 .g89'))return A8.go101();RR();return false};
 A8.go101=function(){var n=pick();if(!n)return false;if((S.learned||[]).map(Number).indexOf(n)>=0)delete S.pk101;else S.pk101.s=1;sv();var b=D.createElement('button');b.hidden=true;b.setAttribute('data-act','gov');b.setAttribute('data-v',n);($('#app')||D.body).appendChild(b);b.click();return false};
 A8.un101=function(){delete S.pk101;sv();RR();return false};
 setInterval(function(){var p=S.pk101;if(p&&p.s&&view==='home'&&(S.learned||[]).map(Number).indexOf(+p.n)>=0){delete S.pk101;sv();render()}},1500);
 var av=A8.av99;A8.av99=function(){var r=av.apply(this,arguments),p=$('#sh56 .av99 p'),n=pick();if(p)p.textContent=W.x62.nm(fam34())+'. '+T('Touch one to choose it. Green: you have learned it.','ఎంచుకోవడానికి ఒకటి తాకండి. ఆకుపచ్చ: మీరు నేర్చుకున్నవి.','चुनने के लिए एक छुएँ। हरा: आप सीख चुके हैं।');if(n){var b=$('#sh56 [data-m86="gv99:'+n+'"]');if(b)b.classList.add('pk1');var g=$('#sh56 .gr99');if(g)g.insertAdjacentHTML('beforebegin','<button class="mr66" data-m86="ut101">↩ '+T('Back to today’s verse','నేటి శ్లోకానికి తిరిగి','आज के श्लोक पर वापस')+'</button>')}return r};
 A8.ut101=function(){H.shut();return A8.un101()};
 /* b688 asks here what comes next */
 W.nx101=function(L,dn){var n=pick(),l=n&&L.filter(function(y){return y.id==='l'})[0],b=S.bf101,o=L.filter(function(y){return !dn(y)});
  if(l){l.g='data-m86="go101"';l.s=T('Verse ','శ్లోకం ','श्लोक ')+n;l.p1=n}
  if(b&&b.d===tdy()){var x=o.filter(function(y){return String(y.id)===b.id})[0]||(l&&b.id==='l'?l:null);if(x)return x}
  return l&&(!o.length||o[0]===l||S.pk101&&!b)?l:o[0]};
 W.nm101=function(y,t){if(y.p1)return T('Learn · verse ','నేర్చుకో · శ్లోకం ','सीखें · श्लोक ')+y.p1;if(S.fq94&&y.id==='v')return T('Chant along','కలిసి పఠించండి','साथ में पाठ');if(S.fq94&&y.id==='l')return T('Learn by heart','కంఠస్థం','कंठस्थ');return t};
 var rw=W.rw99;W.rw99=function(one,sl,nx){var h=rw.apply(this,arguments),n=pick();if(nx&&nx.id==='l'){var b='<button data-m86="av99">'+(n?T('Verse ','శ్లోకం ','श्लोक ')+n+' · '+T('change','మార్చు','बदलें'):T('Choose verses','శ్లోకాలు ఎంచుకో','श्लोक चुनें'))+'</button>';if(/data-m86="av99"/.test(h))h=h.replace(/<button data-m86="av99">[^<]*<\/button>/,b);else if(n)h='<div class="tw99">'+b+'</div>'}return h};
 /* a touch on a picture makes it the next one; a touch on the next one opens it */
 var i8=A8.i8;A8.i8=function(id,p){var L=all('#h36 .g89 [data-m86^="i8:"]'),n=$('#h36 .g89 .n[data-m86^="i8:"]'),me=n&&n.getAttribute('data-m86').split(':')[1]===String(id);if(L.length>1&&n&&!me){S.bf101={d:tdy(),id:String(id)};if(id!=='l'&&S.pk101)S.bf101.k=1;sv();RR();return false}return i8.apply(this,arguments)};

 /* ---- palettes of the Daily sadhana box ---- */
 W.sw101=function(k){var c={sand:['#fffaf0','#f6e3c0','#a5512b'],lotus:['#fffafb','#f8dce2','#a63b62'],tul:['#fafdf7','#dcebd6','#3f7a4a'],sky:['#f9fcff','#d8e8f5','#356a9a'],lav:['#fcfaff','#e4dcf3','#6a4c9c'],pearl:['#ffffff','#f1eee7','#7d1030'],old:['#3b2b78','#a8597a','#ffd98a']}[k];return '<rect x="8" y="5" width="56" height="38" rx="10" fill="'+c[1]+'"/><rect x="8" y="5" width="56" height="21" rx="10" fill="'+c[0]+'"/><circle cx="24" cy="24" r="6" fill="'+c[2]+'"/><rect x="36" y="21" width="20" height="6" rx="3" fill="'+c[2]+'"/>'};

 /* ---- reading pages: a touch does not stop the scrolling; only a pull holds it, and it goes on ---- */
 var TY=0,TH=0;W.sh101=function(){return Date.now()<TH||!!(SCRO||SCRJ)};
 W.addEventListener('touchstart',function(e){TY=e.touches[0]?e.touches[0].clientY:0},{passive:true,capture:true});
 W.addEventListener('touchmove',function(e){if(Math.abs((e.touches[0]||{}).clientY-TY)>9)TH=Date.now()+60000},{passive:true,capture:true});
 ['touchend','touchcancel'].forEach(function(n){W.addEventListener(n,function(){if(TH>Date.now())TH=Date.now()+900},{passive:true,capture:true})});
 W.addEventListener('wheel',function(){TH=Date.now()+900},{passive:true,capture:true});

 W.addEventListener('click',function(e){if(SCRA.on&&LP==='scr'&&e.target.closest&&e.target.closest('.scr-v')&&!e.target.closest('button')){e.preventDefault();e.stopPropagation()}},true);

 /* ---- Learn and Today: the leela card ---- */
 function put(){if(!st()||!W.li101)return;var x=$('#app .tp67.ex');if(x&&!$('.lb101',x))x.insertAdjacentHTML('afterbegin',W.li101.card())}
 var l0=W.late73;W.late73=function(){l0.apply(this,arguments);try{put()}catch(e){console.log('b701h',e)}};
 try{render()}catch(e){console.log('b701h',e)}
})();
