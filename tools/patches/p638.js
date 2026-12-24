/* ===== b638 ===== */
/* b638 (24 Dec 2026, night). Owner: picture, one line and the whole verse together, even, no bright colours, each line 1 or 2 rows.
   fit38: 1 letters: the biggest size (18 to 14.5 px, moved by Aa) at which every line takes at most 2 rows. A line made of two halves
   (Kavacham) gives one half to each row when they fit, else the line flows over 2 even rows (class fl38);
   a line too long for that is shown as its two halves, each with its own bar (pd38).
   2 picture: takes the space that is left above the verse, never more. */
(function(){
 var W=window;
 W.fit38=function(O,k){var v=O.querySelector('.ly31 .t20-v,.k33'),b=O.querySelector('.t20-b'),p=O.querySelector('.f35');if(!v||!b)return;
  var X=[].slice.call(v.querySelectorAll('.x33')),lat=O.classList.contains('lat'),lh=lat?1.42:1.55,two=!!v.querySelector('.p26'),k2=Math.max(-1,Math.min(3,k)),hi=18+2*k2,lo=14.5+(k2>0?2*k2:k2<0?-.5:0),
   set=function(f,fl){v.style.setProperty('--f38',f+'px');v.style.setProperty('--l38',Math.round(f*lh)+'px');v.classList.toggle('fl38',!!fl)},
   rows=function(f,q){var m=0;q.forEach(function(x){m=Math.max(m,Math.round(x.getBoundingClientRect().height/Math.round(f*lh)))});return m},f,ok=0,H=[].slice.call(v.querySelectorAll('.p26'));
  if(two)for(f=hi;f>=Math.max(lo,15);f-=.5){set(f,0);if(rows(f,H)<=1){ok=1;break}}
  if(!ok)for(f=hi;f>=lo;f-=.5){set(f,1);if(rows(f,X)<=2){ok=1;break}}
  /* long lines: each half becomes a line of its own, with its own bar (class pd38), 1 or 2 rows each */
  v.classList.remove('pd38','ti38');if(!ok&&two){v.classList.add('pd38');var Q=H.concat(X.filter(function(x){return !x.querySelector('.p26')}));for(f=Math.min(hi,17);f>=lo-(k2<=0?1:0);f-=.5){set(f,0);if(rows(f,Q)<=2){ok=1;break}}}
  if(!ok)set(Math.max(lo,15),0);f=parseFloat(v.style.getPropertyValue('--f38'));
  if(!p)return;var y=O.scrollTop,Z=O.getBoundingClientRect().bottom-b.offsetHeight-(v.classList.contains('k33')?34:12);
  p.style.setProperty('--ph','100px');var P=p.querySelector('.f35-b'),left=Z-(v.getBoundingClientRect().bottom+y)+P.getBoundingClientRect().height,mx=Math.min(innerHeight*.34,300),ph;
  /* eight-line pāśurams on a small phone: smaller gaps, then smaller letters, then a smaller picture */
  if(left<104&&k2<=0){v.classList.add('ti38');lh=lat?1.34:1.46;var fl=v.classList.contains('fl38'),lf=function(){return Z-(v.getBoundingClientRect().bottom+y)+P.getBoundingClientRect().height};for(;f>=lo;f-=.5){set(f,fl);left=lf();if(left>=104)break}}
  ph=Math.max(v.classList.contains('k33')?64:84,Math.min(mx,left));
  p.style.setProperty('--ph',Math.floor(ph)+'px');p.classList.toggle('sm38',ph<205);p.classList.toggle('xs38',ph<185)};
 /* the label of a picture, under the opened picture */
 W.cap38=function(o){var im=document.querySelector('#b20tp .f35[data-cap]:not([data-cap=""])'),t=im&&im.getAttribute('data-cap');if(!t)return;var d=document.createElement('div');d.className='cap38';d.textContent=t;o.appendChild(d)};
 var T0;W.addEventListener('resize',function(){clearTimeout(T0);T0=setTimeout(function(){var O=document.getElementById('b20tp');if(O&&O.querySelector('.f35')&&!O.classList.contains('all')){W.fit38(O,+S.rdfs||0)}},150)});
 var c=document.createElement('style');c.id='b638css';c.textContent=
  /* verse */
  '#b20tp .ly31 .t20-v,#b20tp .k33{padding:9px 8px!important;margin:0 0 12px!important;border:1px solid #eadfc6!important;border-radius:16px!important;background:#fffefa!important;box-shadow:none!important}'
  +'#b20tp :is(.ly31 .t20-v,.k33) .r33{display:flex;align-items:stretch;gap:11px!important;margin:0!important;padding:7px 4px!important;border:0!important;border-radius:10px}#b20tp :is(.ly31 .t20-v,.k33) .x33{display:block;flex:1;min-width:0;font-size:var(--f38,17px)!important;line-height:var(--l38,25px)!important;text-wrap:balance;color:#33241a}#b20tp :is(.ly31 .t20-v,.k33) .x33 :is(span,i){font-size:inherit!important;line-height:inherit!important}'
  +'#b20tp :is(.ly31 .t20-v,.k33) .p26{display:block;padding:0!important;margin:0!important;text-indent:0!important;text-wrap:balance}#b20tp :is(.ly31 .t20-v,.k33).fl38 .r33 .p26{display:inline!important}#b20tp :is(.ly31 .t20-v,.k33).fl38 .r33 .p26:not(:last-child)::after{content:" "}#b20tp :is(.ly31 .t20-v,.k33).pd38 .r33:has(.p26) .n33{visibility:hidden;width:0!important;margin-right:-11px!important}#b20tp :is(.ly31 .t20-v,.k33).pd38 .p26{border-left:3px solid #dccba2;padding-left:11px!important}#b20tp :is(.ly31 .t20-v,.k33).pd38 .p26+.p26{margin-top:7px!important}#b20tp .k33.pd38 .on .p26{border-color:#2f7d78}#b20tp .k33.pd38 .od .p26{border-color:#a9c7c2}#b20tp :is(.ly31 .t20-v,.k33).ti38 .r33{padding:3px 4px!important}#b20tp .ly31{display:block!important}#b20tp :is(.ly31 .t20-v,.k33) .t22-w{margin:0!important;padding:0!important}'
  +'#b20tp :is(.ly31 .t20-v,.k33) .n33{width:3px!important;margin:4px 0!important;background:#dccba2!important}#b20tp .r33 .e33{color:#a48a5c!important;font-weight:500!important}#b20tp :is(.ly31,.k33) .t24-s{margin:2px 0 4px!important;font-size:14.5px!important}'
  +'#b20tp .k33 .l33.on{background:#eef4f1!important}#b20tp .k33 .l33.on .n33{background:#2f7d78!important}#b20tp .k33 .l33.on .x33{color:#1d2b28}#b20tp .k33 .l33.od .n33{background:#a9c7c2!important}#b20tp .k33 .l33.od .x33{color:#6d6156;opacity:1}'
  /* picture */
  +'#b20tp .f35{border:0!important;background:none!important;border-radius:16px}#b20tp .f35-b{border-radius:16px}#b20tp .f35.sq .f35-b{aspect-ratio:auto!important;height:var(--ph,256px)}#b20tp .f35.sq .f35-b::before{filter:blur(18px) saturate(.75) brightness(1.02);opacity:.55}#b20tp .o31-im .f35.sq .f35-b{height:auto;aspect-ratio:1.42!important}'
  +'#b20tp .f35-n{background:none!important;color:#4d3a2c!important;padding-top:3px}#b20tp .f35-n span{border-left:1px solid #eadfc6!important;padding:2px 1px!important}#b20tp .f35-n span:first-child{border-left:0!important}#b20tp :is(.f35-n,.f35-t) b{color:#5a2a26!important}#b20tp :is(.f35-n,.f35-t) small{color:#5d4c3e!important}#b20tp :is(.f35-n,.f35-t) u{color:#5d4c3e!important}'
  +'#b20tp .f35-t{background:rgba(255,252,244,.9)!important;box-shadow:none!important}#b20tp .sm38 .f35-t small{display:none}#b20tp .sm38 .f35-t{padding:0 6px 1px}#b20tp .xs38 .f35-t{display:none}#b20tp .l31-p,#b20tp .c33p{margin:0 0 8px!important;max-height:none!important}'
  /* name, one line */
  +'#b20tp .l31-h,#b20tp .c33h{margin:0!important;padding:0 2px!important;min-height:28px;border:0!important;background:none!important;display:flex;align-items:center}#b20tp .c33h b{flex:1}#b20tp .c33n{background:none!important;border:0!important;color:#2f7d78!important;font-weight:600!important;padding:0!important}'
  +'#b20tp .l31-g.l36,#b20tp .g26,#b20tp.chant .g26{background:none!important;border:0!important;box-shadow:none!important;border-radius:0!important;padding:0 2px!important;margin:0 0 9px!important;min-height:26px!important;color:#5d4c3e!important}#b20tp .l36>span,#b20tp .g26,#b20tp.chant .g26{font-weight:500!important}#b20tp .l31-g.l36::before,#b20tp .g26::before{display:none!important}'
  +'#b20tp .ld36{color:#4d3a2c!important}.cap38{position:absolute;left:0;right:0;bottom:calc(46px + env(safe-area-inset-bottom,0px));text-align:center;color:#fff6df;font:600 16px/1.4 system-ui,sans-serif;padding:0 20px;pointer-events:none;text-shadow:0 1px 4px #000}';
 document.head.appendChild(c);
 var O=document.getElementById('b20tp');if(O&&W.b20Re)b20Re();
})();
