/* ===== b660 ===== */
/* b660 (26 Dec 2026, late night). Homes 9+, 23+, 26+: three night skies (night, milky, nebula; html[data-n58] + data-g60) that run on behind the whole Home, with smoky glass cards;
   tall side tabs like build 609 (Parayanam maroon left, Learned green right); the phone's top strip (theme-color) takes the colour of the picture on Home. */
(function(){
 var W=window,H=W.x56;if(!H)return;var T=t34,on=H.on,M=document.querySelector('meta[name=theme-color]'),M0=M&&M.getAttribute('content');
 var B={haldi:'#f6c34b',chandan:'#deb37c',kesari:'#f5a154',padma:'#eea1b8',tulasi:'#9ec683',neela:'#88c3e7',peacock:'#191a38',maroon:'#38161f',saffron:'#4a2614',night:'#13152f',milky:'#23223a',nebula:'#22203a'};
 function paint(){var d=document.documentElement,c=W.col58(),n=d.hasAttribute('data-n58');if(on()&&(c==='milky'||c==='nebula'))d.setAttribute('data-g60',c);else d.removeAttribute('data-g60');
  if(M){var q=M0,i;if(on()&&(i=document.querySelector('#h36 .h55>img')))q=/nar-(ivory|sunrise|peacock)\./.test(i.src)?{ivory:'#fbeabe',sunrise:'#a8614f',peacock:'#5f806b'}[RegExp.$1]:B[c]||M0;if(M.getAttribute('content')!==q)M.setAttribute('content',q)}}
 var af=W.af43;W.af43=function(){var r=af.apply(this,arguments);paint();return r};
 var c=document.createElement('style');c.id='b660css';c.textContent=__CSS__;document.head.appendChild(c);
 if(on())try{render(1)}catch(e){}
})();
