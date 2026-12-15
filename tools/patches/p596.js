/* b596 (1): Read aloud — 2 names or more on every row, one half-line per row when it can (a verse = 4 rows).
   b86Vs now lets the read-aloud size come down as far as 16 px (lo = b596Lo) instead of only 6%, so a half-line stays on one row.
   The size set in Verse text size is the biggest it will be. A half-line too long even at 16 px: its line's two halves share rows (class b596i on .ln), names fill each row; if that is still more than 4 rows, down to 15 px. Then the verse script is kept a little smaller than Read aloud (b596Vc), so Read aloud always reads bigger.
   S.b596ra='big' = keep my size (old rule: only 6% smaller, then one name per row). */
function b596Lo(rv,T){return S.b596ra==='big'?T*0.94:Math.min(T,16)}
function b596Vc(){if(S.b596ra==='big')return;var ind=/[\u0900-\u097F\u0C00-\u0C7F]/;
 document.querySelectorAll('.rpsheet .rpverse').forEach(function(rv){var w=rv.querySelector('.prb .pd');if(!w||!w.offsetHeight)return;
  /* a half-line still too long at 16 px: let the two halves of that line share rows (names fill the row), so the verse stays at about 4 rows */
  [].forEach.call(rv.querySelectorAll('.prb .ln'),function(l){l.classList.remove('b596i');if(l.querySelector('.pd.b85w'))l.classList.add('b596i')});
  var pr=rv.querySelector('.prb'),rows=function(){var t=[];[].forEach.call(pr.querySelectorAll('.wd'),function(x){var r=x.getBoundingClientRect();if(!r.width)return;var k=r.top+r.height/2;if(!t.some(function(y){return Math.abs(y-k)<r.height*0.45}))t.push(k)});return t.length},
   ps=pr.querySelectorAll('.pd');
  /* still more than 4 rows: a little smaller, down to 15 px */
  if(pr.querySelector('.ln.b596i')){var g=parseFloat(getComputedStyle(ps[0]).fontSize)||16;for(var i=0;i<4&&rows()>4&&g>15;i++){g=Math.max(15,g-0.5);[].forEach.call(ps,function(e){e.style.setProperty('font-size',g.toFixed(1)+'px','important')})}w=ps[0]}var f=parseFloat(getComputedStyle(w).fontSize)||0;if(!f)return;
  /* Telugu/Devanagari letters look smaller than English ones at the same px: allow them 1.12x; English-letter verse 0.92x */
  rv.querySelectorAll('.pd').forEach(function(p){if(p.closest('.prb')||!p.offsetHeight)return;var mx=ind.test(p.textContent)?Math.max(16,f*1.12):Math.max(15,f*0.92),cur=parseFloat(getComputedStyle(p).fontSize)||0;
   if(cur>mx+0.3)p.style.setProperty('font-size',mx.toFixed(1)+'px','important')})})}
var _b596vs=b86Vs;b86Vs=function(){var r=_b596vs.apply(this,arguments);try{b596Vc()}catch(e){}return r};
function b596Opt(){var v=S.b596ra==='big'?'big':'fit';
 return '<div class="b596o"><span class="b90n">Read aloud rows</span><div class="chips"><button class="chip" data-b596="fit" aria-pressed="'+(v==='fit')+'">2 names a row ★</button><button class="chip" data-b596="big" aria-pressed="'+(v==='big')+'">Keep my size</button></div>'
 +'<div class="mute" style="font-size:.8rem;margin-top:2px">2 names a row: Read aloud gets just small enough (not below 16 px) to keep each half-line on one row, so a verse takes 4 rows. The verse text stays a little smaller. Keep my size: one name a row when it doesn’t fit.</div></div>'}
var _b596row=b90Row;b90Row=function(){var h=_b596row.apply(this,arguments);var i=h.lastIndexOf('</div>');return i>0?h.slice(0,i)+b596Opt()+h.slice(i):h+b596Opt()};
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-b596]');if(!b)return;e.preventDefault();e.stopPropagation();
 S.b596ra=b.dataset.b596==='big'?'big':'fit';sv();render();setTimeout(function(){try{b86Vs()}catch(x){}},60)},true);

/* b596 (2): Home pills (Listen · Chant · Know the meaning) stay on one row. If they don't fit, they get a little smaller
   (down to 78%); only if still too wide (very big text) do they go onto two rows. */
function b596Ess(){document.querySelectorAll('.dh-ess').forEach(function(el){if(!el.offsetWidth)return;var sp=[].filter.call(el.children,function(c){return c.offsetWidth});if(sp.length<2)return;
 el.style.flexWrap='nowrap';sp.forEach(function(c){c.style.removeProperty('font-size');c.style.removeProperty('padding-left');c.style.removeProperty('padding-right')});
 var gap=parseFloat(getComputedStyle(el).columnGap)||6,need=function(){return sp.reduce(function(a,c){return a+c.getBoundingClientRect().width},0)+gap*(sp.length-1)},W=el.clientWidth-2;
 if(need()<=W)return;var f0=parseFloat(getComputedStyle(sp[0]).fontSize)||14,k=1;
 while(k>0.78&&need()>W){k-=0.03;sp.forEach(function(c){c.style.setProperty('font-size',(f0*k).toFixed(1)+'px','important');c.style.setProperty('padding-left',(10*k).toFixed(1)+'px','important');c.style.setProperty('padding-right',(10*k).toFixed(1)+'px','important')})}
 if(need()>W)el.style.flexWrap='wrap'})}
var B596RF=0;new MutationObserver(function(){if(B596RF)return;B596RF=requestAnimationFrame(function(){B596RF=0;try{b596Ess()}catch(e){}})}).observe(document.getElementById('app'),{childList:true,subtree:true});
window.addEventListener('resize',function(){setTimeout(function(){try{b596Ess()}catch(e){}},100)});
(function(){var st=document.createElement('style');st.id='b596';st.textContent='.b596o{margin-top:10px}.b596o .chips{margin-top:4px}'+
 'html:not(#z1):not(#z2):not(#z3):not(#z4) body .rpsheet.rpsheet.rpsheet.rpsheet.rpsheet .rpverse.rpverse .prb .ln.b596i .pd.pd{display:inline!important;white-space:normal!important;text-wrap:wrap!important}html:not(#z1):not(#z2):not(#z3):not(#z4) body .rpsheet.rpsheet.rpsheet.rpsheet.rpsheet .rpverse.rpverse .prb .ln.b596i .pd+.pd::before{content:" "}'+
 /* names a little closer together in Read aloud (was 5px each side since b591), so 2 long names fit on a row */
 'html:not([data-b91ul]):not(#z1):not(#z2):not(#z3):not(#z4) body .rpsheet.rpsheet.rpsheet.rpsheet.rpsheet .rpverse.rpverse .prb .wd,html:not([data-b91ul]):not(#z1):not(#z2):not(#z3):not(#z4) body .rpsheet.rpsheet.rpsheet.rpsheet.rpsheet .rpverse.rpverse .prb .wd.now{padding-left:3px!important;padding-right:3px!important}';document.head.appendChild(st)})();
