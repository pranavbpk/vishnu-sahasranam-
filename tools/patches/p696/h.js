/* b696 (2 Jan 2027): language button on Daily sadhana and Today; the small player is a thin strip that sits on the tabs (--nv96 = height of the tabs). The rest of 696 is in f.js and h.css. */
(function(){
 var W=window,D=document,A8=W.act86,Z=W.x67,R=D.documentElement;if(!A8||!Z)return;var T=t34,$=function(q){return D.querySelector(q)},Q=0;
 function lab(){return S.lang==='te'?'తె':S.lang==='hi'?'हि':'EN'}
 function btn(){return '<button class="ln96 notr" data-m67="lang" aria-label="'+T('Language','భాష','भाषा')+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18"/></svg>'+lab()+'</button>'}
 function fix(){Q=0;if(!Z.st())return;
  var g=$('#app .g89 .dt89'),t=$('#app .th95 .gr95');[g,t].forEach(function(x){if(!x)return;var b=x.parentNode.querySelector('.ln96');if(b&&b.textContent===lab())return;if(b)b.remove();x.insertAdjacentHTML('beforebegin',btn())});
  var p=$('#fcbar.on:not(.tk),#npbar.on:not(.tk)');R.toggleAttribute('data-mb96',!!p);
  if(p){var n=[].slice.call(D.querySelectorAll('nav.htabs,.nv50,.htabs')).filter(function(x){return x.getClientRects().length&&getComputedStyle(x).position==='fixed'})[0],h=n?Math.max(0,Math.round(innerHeight-n.getBoundingClientRect().top)):0,v=n?h+'px':'env(safe-area-inset-bottom)';if(R.style.getPropertyValue('--nv96')!==v)R.style.setProperty('--nv96',v)}}
 function go(){if(!Q){Q=1;requestAnimationFrame(fix)}}
 new MutationObserver(go).observe(D.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});addEventListener('resize',go);fix();
 W.b696={fix:fix};
})();
