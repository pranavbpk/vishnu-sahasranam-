/* b599: the 15 verses that took 5 Read aloud rows at 16 px (8, 15, 17, 19, 24, 27, 30, 36, 47, 62, 63, 67, 90, 91, 105 on a
   393-px iPhone). Only for those: Read aloud may go a little smaller (to 15 px, a quarter-pixel at a time) and, if still
   needed, names sit slightly closer (b99t: 1 px side padding, letters 0.2 px tighter). The verse script is NOT shrunk with
   it (stays 18.5 px or more), so these verses look like the others. All other verses are unchanged. 17, 19, 36, 67, 105 still need 5 rows at 15 px, so they keep 16 px and 5 rows. */
b596Vc=function(){if(S.b596ra==='big')return;var ind=/[ऀ-ॿఀ-౿]/;
 document.querySelectorAll('.rpsheet .rpverse').forEach(function(rv){var w=rv.querySelector('.prb .pd');if(!w||!w.offsetHeight)return;
  [].forEach.call(rv.querySelectorAll('.prb .ln'),function(l){l.classList.remove('b596i');if(l.querySelector('.pd.b85w'))l.classList.add('b596i')});
  var pr=rv.querySelector('.prb'),ps=pr.querySelectorAll('.pd'),
   rows=function(){var t=[];[].forEach.call(pr.querySelectorAll('.wd'),function(x){var r=x.getBoundingClientRect();if(!r.width)return;var k=r.top+r.height/2;if(!t.some(function(y){return Math.abs(y-k)<r.height*0.45}))t.push(k)});return t.length},
   setF=function(g){[].forEach.call(ps,function(e){e.style.setProperty('font-size',g.toFixed(2)+'px','important')})};
  pr.classList.remove('b99t');
  if(pr.querySelector('.ln.b596i')&&rows()>4){var g0=parseFloat(getComputedStyle(ps[0]).fontSize)||16,g=g0;
   while(rows()>4&&g>15){g=Math.max(15,g-0.25);setF(g)}
   if(rows()>4){pr.classList.add('b99t');g=g0;setF(g);while(rows()>4&&g>15){g=Math.max(15,g-0.25);setF(g)}}
   /* still 5 rows even then (5 verses with very long names): smaller would not help, so keep the normal size */
   if(rows()>4){pr.classList.remove('b99t');setF(g0)}
   w=ps[0]}
  var f=parseFloat(getComputedStyle(w).fontSize)||0;if(!f)return;
  rv.querySelectorAll('.pd').forEach(function(p){if(p.closest('.prb')||!p.offsetHeight)return;var mx=ind.test(p.textContent)?Math.max(18.5,f*1.12):Math.max(15,f*0.92),cur=parseFloat(getComputedStyle(p).fontSize)||0;
   if(cur>mx+0.3)p.style.setProperty('font-size',mx.toFixed(1)+'px','important')})})};
(function(){var st=document.createElement('style');st.id='b599';
 var sel='html:not([data-b91ul]):not(#z1):not(#z2):not(#z3):not(#z4):not(#z5) body .rpsheet.rpsheet.rpsheet.rpsheet.rpsheet .rpverse.rpverse .prb.b99t';
 st.textContent=sel+' .wd,'+sel+' .wd.now{padding-left:1px!important;padding-right:1px!important;letter-spacing:-.2px}';document.head.appendChild(st)})();
