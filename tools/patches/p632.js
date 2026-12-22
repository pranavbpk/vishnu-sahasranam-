/* ===== b632 ===== */
/* b632 (22 Dec 2026, afternoon). Owner's list: one layout for all stotras (Reading page), even header, "In short" label with a
   button down to the full meaning, coloured Easy words, wide pictures, Chant along that goes on to the end, the stotra's own picture
   on top of Today while it is being learned. The frozen Standard styles are untouched: everything here needs a stotra (data-st31) or the reader. */
(function(){
 var W=window;
 /* tall pictures: the whole painting on a soft wide background, so every page has the same wide picture */
 W.pf32=function(p){var a=/--ar:([\d.]+)\/([\d.]+)/.exec(p),s=/src="([^"]+)"/.exec(p);return a&&s&&a[1]/a[2]<1.35?' data-t32="1" style="--p32:url(\''+s[1]+'\')"':''};
 /* once: every stotra opens in the common layout */
 if(!S.m632){S.m632=1;delete S.ly31;if(S.ez22==='')S.ez22=null;sv()}
 document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-m32]');if(!b)return;e.preventDefault();e.stopPropagation();
  var O=document.getElementById('b20tp'),d=O&&O.querySelector('.ly31>details.t20-m:not(.t23-h)');if(!d)return;d.open=true;var h=O.querySelector('.t20-h');
  O.scrollTo({top:d.getBoundingClientRect().top-O.getBoundingClientRect().top+O.scrollTop-(h?h.offsetHeight:0)-10,behavior:'smooth'});d.classList.add('gl32');setTimeout(function(){d.classList.remove('gl32')},1800)},true);
 /* Today: the picture of the stotra being learned */
 function hero(){if(typeof st31On!=='function')return;var dh=document.querySelector('#app .dh');if(!dh)return;var on=st31On(),o=on?trkO(TRK):null,x=dh.querySelector('.gx-x.fr16,.gx-x.fr14'),q=dh.querySelector('.h32h');
  if(!on){if(q)q.remove();return}
  var c=dh.querySelector('.dh-c');if(c&&c.getAttribute('data-h32')!==o.id){c.setAttribute('data-h32',o.id);c.style.setProperty('--h32','url('+o.im+')')}
  if(!x){if(q)q.remove();return}
  if(q&&q.previousElementSibling===x&&q.getAttribute('data-v')===o.id&&q.style.height===x.style.height)return;if(q)q.remove();
  q=document.createElement('span');q.className='h32h';q.setAttribute('data-v',o.id);q.style.cssText='left:'+x.style.left+';width:'+x.style.width+';height:'+x.style.height+';--h32:url('+o.im+')';q.innerHTML='<i></i><img src="'+o.im+'" alt="">';if(S.hds==='gxN')q.classList.add('n');x.after(q)}
 var _r=render;render=function(){var x=_r.apply(this,arguments);try{hero()}catch(e){}[60,250,900].forEach(function(t){setTimeout(function(){try{hero()}catch(e){}},t)});return x};
 /* long verses (3 to 8 text lines): the two halves are named by their real lines, and the script breaks where the text breaks */
 function lw(){try{return RP&&RP.on&&st31On()&&st31V(RP.n).lw||null}catch(e){return null}}
 W.ln32=function(h){var w=lw();document.documentElement.toggleAttribute('data-lw32',!!w);document.documentElement.toggleAttribute('data-lw8',!!w&&w[0].length+w[1].length>4);if(!w)return h;var a=w[0].length,b=w[1].length,N=function(x,y){return x===y?'Line '+x:'Lines '+x+'–'+y},A=a>>1,B=b>>1;
  var M={};if(A&&B){M['Line 1 · first half']=N(1,A);M['Line 1 · second half']=N(A+1,a);M['Line 2 · first half']=N(a+1,a+B);M['Line 2 · second half']=N(a+B+1,a+b)}M['Line 1']=N(1,a);M['Line 2']=N(a+1,a+b);
  return h.replace(/\bLine [12](?: · (?:first|second) half)?(?![\d–])/g,function(x){return M[x]||x})};
 var bf=W.b17Fill;W.b17Fill=function(){var w=lw();if(w)document.querySelectorAll('#app .rpverse>:is(.te,.sa,.enb) .ln').forEach(function(l){var L=l.classList.contains('l2')?1:0,q=l.querySelectorAll('.vw');if(l.querySelector('br'))return;w[L].forEach(function(i){if(i&&q[i])q[i].before(document.createElement('br'))})});return bf.apply(this,arguments)};
 for(var i1=1;i1<9;i1++)for(var i2=i1;i2<9;i2++){var k1=i1===i2?'Line '+i1:'Lines '+i1+'–'+i2,z=i1===i2?i1:i1+'–'+i2;if(!UIT[k1])UIT[k1]=['వరుస '+z,'पंक्ति '+z]}
 try{UIP.push([/^Listen · Lines? ([\d–]+)$/,'వినండి · వరుస $1','सुनें · पंक्ति $1'])}catch(e){}
 var c=document.createElement('style');c.id='b632css';c.textContent=
  /* header: three even rows, same height, edge to edge */
  '#b20tp .t20-h .t32-fs{display:inline-flex;align-items:center;justify-content:center;flex:none;margin-left:auto;width:44px;height:44px;border-radius:50%;border:1.5px solid #d9b56a;background:#fff;font-size:18px;color:#5a3a12}#b20tp .t20-h .t20-aa{margin-left:0}'
  +'#b20tp .t20-h .t20-r{gap:8px!important;margin-bottom:7px}#b20tp .t20-h .t20-r>b{flex:1;min-width:0}'
  +'#b20tp .t20-h .t20-r:nth-child(2)>.t20-sg:not(.s){display:flex;flex:1}#b20tp .t20-h .t20-sg:not(.s) button{flex:1;min-height:40px;padding:0 6px}'
  +'#b20tp .tb31{margin:0 auto 3px!important;padding:0!important}#b20tp .tb31>.t20-sg{flex:1.35;display:flex!important}#b20tp .tb31>.tb31-b{flex:1;min-height:43px}'
  +'#b20tp .tb31 .t20-sg button[aria-pressed="true"],#b20tp .tb31-b[aria-pressed="true"]{background:#e2f1ee!important;color:#0b5050!important;border-color:#0f6b6b!important}'
  /* in short + full meaning */
  +'.sh32{display:inline-block;margin-right:4px;padding:1px 9px;border-radius:99px;background:#7a1f2b;color:#fff;font:700 12.5px/1.6 system-ui,-apple-system,sans-serif;vertical-align:1px}'
  +'#b20tp .l31-g button{display:flex;align-items:center;justify-content:center;width:100%;min-height:40px;margin-top:8px;border:1.5px solid #d9b56a;border-radius:99px;background:#fffdf8;color:#0b5050;font:700 14.5px system-ui,-apple-system,sans-serif}'
  +'#b20tp details.gl32{box-shadow:0 0 0 3px #d9a62e;transition:box-shadow .3s}'
  /* wide frame for tall pictures */
  +'#b20tp .l31-p[data-t32]{position:relative;overflow:hidden;border-radius:14px;background:#f3e6c8}#b20tp .l31-p[data-t32]::before{content:"";position:absolute;inset:-24px;background:var(--p32) center/cover;filter:blur(16px) saturate(.9);opacity:.55}#b20tp .l31-p[data-t32] img.t20-i{position:relative;border-radius:0!important}'
  /* coloured Easy words */
  +'#b20tp.cw32 .t20-l .t22-w,#b20tp.cw32 .t20-k p.c .t22-w,#b20tp.cw32 .o31-a .t22-w{font-weight:650}'
  +[['4n+1','#0b5c5c'],['4n+2','#9a1f2e'],['4n+3','#3a3f8f'],['4n','#8a4a00']].map(function(x){return '#b20tp.cw32 .t20-l .t22-w:nth-of-type('+x[0]+'),#b20tp.cw32 .t20-k p.c .t22-w:nth-of-type('+x[0]+'),#b20tp.cw32 .o31-a .t22-w:nth-of-type('+x[0]+'){color:'+x[1]+'}'}).join('')
  /* chant along */
  +'#b20tp.chant .t20-k{min-height:150px;justify-content:flex-start}#b20tp .h32{margin-bottom:6px;min-height:30px}#b20tp .h32 i{font:700 14px system-ui,sans-serif;color:#6b5443}#b20tp .t20-b .c32{display:flex;justify-content:center!important;gap:10px;margin:8px auto 2px}#b20tp .c32 button{min-height:38px;padding:0 14px;border:1.5px solid #d9b56a;border-radius:99px;background:#fff}#b20tp .c32 button[aria-pressed="true"]{background:#e2f1ee;border-color:#0f6b6b;color:#0b5050}'
  /* practice */
  +'html[data-st31] body .rpverse.rpverse .prb .pd.b14w .wd{white-space:normal!important;overflow-wrap:anywhere;max-width:100%}html[data-lw32] #app .g3-path>span:not(.on):not(.on+em+span),html[data-lw32] #app .g3-path>em:not(.on+em){display:none!important}'
  /* 5 to 8 lines: one half at a time; the whole verse shows the Read aloud only, so nothing goes under the buttons */
  +'html[data-lw8] body .rpsheet .rpverse:has(.ln.lcur)>:is(.te,.sa,.enb) .ln:not(.lcur){display:none!important}html[data-lw8]'+[1,2,3,4,5,6,7,8,9,10,11].map(function(i){return ':not(#z'+i+')'}).join('')+' body .rpsheet .rpverse.shboth:not(:has(.ln.lcur))>:is(.te,.sa,.enb){display:none!important}'
  /* Today */
  +'html[data-st31] #app .dh .dh-c[data-h32]{background-image:var(--h32)!important;background-size:cover!important;background-position:50% 12%!important}'
  +'.h32h{position:absolute;top:0;overflow:hidden;pointer-events:none;-webkit-mask-image:linear-gradient(#000 82%,transparent);mask-image:linear-gradient(#000 82%,transparent)}.h32h i{position:absolute;inset:-30px;background:var(--h32) center/cover;filter:blur(18px) saturate(.95);opacity:.9}.h32h img{position:absolute;left:50%;transform:translateX(-50%);top:92px;height:calc(100% - 98px);width:auto;max-width:none;-webkit-mask-image:linear-gradient(90deg,transparent,#000 16%,#000 84%,transparent);mask-image:linear-gradient(90deg,transparent,#000 16%,#000 84%,transparent)}.h32h.n{clip-path:inset(82px 5.5% 0 5.5%)}';
 document.head.appendChild(c);
 render(1);
})();
