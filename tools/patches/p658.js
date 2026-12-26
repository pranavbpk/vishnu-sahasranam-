/* ===== b658 ===== */
/* b658 (26 Dec 2026, night). Homes 9+, 23+, 26+ only. A tighter Home and four colours (S.ly55.home.c8: maroon, saffron, peacock, night), after the owner's three reference pictures.
   Palette button under the streak opens "Look": colours, progress (rings or sliding cards), practice card, then Arrange my boxes. Night darkens Home and the tab bar only; the pages stay light. */
(function(){
 var W=window,H=W.x56,Y=W.x51,Q=W.x54;if(!H||!Q)return;var T=t34,on=H.on,X=Y.X;
 function hm(){var a=S.ly55||(S.ly55={});return a.home||(a.home={})}
 function get(k,d){var v=hm()[k];return v===undefined?d:v}
 function col(){return get('c8',S.nh36==='d27'?'maroon':'peacock')}
 function atHome(){return on()&&view==='home'&&HT==='today'&&!LP&&!HMS&&!OWNP&&!Q.sec()&&!Q.prc()}
 var PAL='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a9 9 0 100 18c1.500 0 2-1 1.600-2.200-.5-1.500.4-2.800 2-2.800H18a3 3 0 003-3c0-5.500-4-10-9-10z"/><circle cx="7.500" cy="11" r="1"/><circle cx="11" cy="7.500" r="1"/><circle cx="15.500" cy="8.500" r="1"/></svg>';
 var tp=W.tp56;W.tp56=function(t){var c=col();if(c==='night')t='galaxy';var h=tp(t);if(t==='galaxy'&&c!=='peacock')h=h.replace('img/home/nar-galaxy.webp','img/home/nar-galaxy-'+c+'.webp');return h.replace('<button class="fv56"','<button class="lk58" data-m58="look" aria-label="'+T('Look and colours','రూపం, రంగులు','रूप और रंग')+'">'+PAL+'</button><button class="fv56"')};
 /* the count moves up beside Change; no separate bar */
 var sp=W.sp57;W.sp57=function(h,w){return sp(h,w).replace(/<div class="pg57">[\s\S]*?<em>([\s\S]*?)<\/em><\/div>/,function(m,e){W._e58=e;return ''}).replace('<button data-h43="my">',function(b){return '<em class="dn58">'+(/🙏/.test(W._e58||'')?'✓ '+T('All','అన్నీ','सब'):'✓ '+((W._e58||'').match(/\d+ \/ \d+/)||[''])[0])+'</em>'+b})};
 var sx=W.sx55;W.sx55=function(A){A=sx(A);if(on())A.forEach(function(b){if(b.k==='pm'){b.c='var(--c1)';b.d='var(--c2)'}});return A};
 function paint(){var d=document.documentElement;if(on())d.setAttribute('data-c58',col());else d.removeAttribute('data-c58');if(atHome()&&col()==='night')d.setAttribute('data-n58','');else d.removeAttribute('data-n58')}
 var af=W.af43;W.af43=function(){paint();var r=af.apply(this,arguments);paint();return r};
 var C=[['maroon',['Maroon','మెరూన్','मरून'],'#7a1a2b','#4a0d1a'],['saffron',['Saffron','కాషాయం','केसरिया'],'#c8701f','#8a2a14'],['peacock',['Peacock','నెమలి','मोरपंखी'],'#1a7d79','#063c45'],['night',['Night','రాత్రి','रात'],'#2f2860','#0d0f2b']];
 function look(){var c=col(),r=get('r','ring'),p=get('p',S.nh36==='d27'?'card':'line'),opt=function(k,v,cur,pic,t){return '<button data-m58="'+k+':'+v+'" aria-pressed="'+(cur===v)+'">'+pic+'<b>'+t+'</b></button>'};
  H.sheet('<div class="b lo58"><h2>'+T('Look','రూపం','रूप')+'</h2><h4>'+T('Colours','రంగులు','रंग')+'</h4><div class="g4">'+C.map(function(x){return opt('c8',x[0],c,'<i style="background:linear-gradient(135deg,'+x[2]+' 48%,'+x[3]+' 52%)"></i>',T.apply(null,x[1]))}).join('')+'</div>'
   +'<h4>'+T('My progress','నా ప్రగతి','मेरी प्रगति')+'</h4><div class="g2">'+opt('r','ring',r,'<svg viewBox="0 0 90 44"><circle cx="17" cy="22" r="11"/><path d="M45 8c-6 0-8 8-5 13l-3 15h16l-3-15c3-5 1-13-5-13z" class="s"/><circle cx="73" cy="22" r="11"/></svg>',T('Two rings','రెండు వలయాలు','दो वलय'))+opt('r','slide',r,'<svg viewBox="0 0 90 44"><rect x="5" y="9" width="60" height="26" rx="7"/><circle cx="19" cy="22" r="6.500"/><path d="M32 18h22M32 26h14"/><path d="M88 9H78a6 6 0 00-6 6v14a6 6 0 006 6h10"/></svg>',T('Sliding cards','జరిపే కార్డులు','सरकते कार्ड'))+'</div>'
   +'<h4>'+T('Learning card','అభ్యాస కార్డు','अभ्यास कार्ड')+'</h4><div class="g2">'+opt('p','card',p,'',T('Full card','పూర్తి కార్డు','पूरा कार्ड'))+opt('p','line',p,'',T('Small, one line','చిన్నది, ఒక వరుస','छोटा, एक पंक्ति'))+'</div><button class="lk56" data-m58="arr">✎ '+T('Arrange my boxes, picture and more','పెట్టెలు, చిత్రం, ఇంకా అమర్చండి','डिब्बे, चित्र और बाकी सजाएँ')+' ›</button></div>')}
 W.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-m58]');if(!b||!on())return;e.preventDefault();e.stopPropagation();var a=b.getAttribute('data-m58').split(':');
  if(a[0]==='look')return look();
  if(a[0]==='arr'){H.shut();var x=document.querySelector('.ar55');if(x)x.click();scrollTo(0,0);return}
  hm()[a[0]]=a[1];sv();var y=scrollY;render();scrollTo(0,y);look();var p=document.querySelector('#sh56 .p');if(p)p.classList.add('no58')},true);
 var c=document.createElement('style');c.id='b658css';c.textContent=__CSS__;document.head.appendChild(c);
 if(on())try{render(1)}catch(e){}
})();
