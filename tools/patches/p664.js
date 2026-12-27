
/* ===== b664 ===== */
/* b664 (27 Dec 2026). Simple Home only: the Practice tab is the earlier Revise page again, unchanged, and is called Revise (dot = a revision is due today).
   The learning card and stotra pages say "Start today's practice", then "Practice done today" with tomorrow's verse to learn early, as before. */
(function(){
 var W=window,H=W.x56;if(!H)return;var T=t34,Y=W.x51,X=Y.X;
 function me(){return S.nh36==='d30'&&H.on()}
 /* what the main button says: [words, class] */
 function lbl(){var n=Y.pv().n,m=' · '+Y.mins()+' '+T('min','నిమి.','मिनट');
  if(!X.done())return ['▶ '+T('Start today’s practice','ఈరోజు సాధన మొదలు','आज का अभ्यास शुरू करें')+m,''];
  if(!n.length)return ['▶ '+T('Practise again','మళ్ళీ సాధన','फिर अभ्यास करें'),' e64'];
  if(S.extraOpen===tdy())return ['▶ '+T('Continue','కొనసాగించండి','जारी रखें')+' <b>'+H.few(n,2)+'</b>',' e64'];
  return ['▶ '+(n.length>1?T('Tomorrow’s verses','రేపటి శ్లోకాలు','कल के श्लोक'):T('Tomorrow’s verse','రేపటి శ్లోకం','कल का श्लोक'))+' <b>'+H.few(n,2)+'</b><small>'+T('learn early','ముందే నేర్చుకోండి','पहले सीखें')+'</small>',' e64']}
 W.lbl64=lbl;
 var pr=W.pr56;W.pr56=function(m){var h=pr(m);if(!h||!me())return h;var L=lbl();
  if(m!=='line')h=h.replace(/<button class="go" data-act="start">[\s\S]*?<\/button>/,function(){return '<button class="go'+L[1]+'" data-act="start">'+L[0]+'</button>'});
  if(X.done())h=h.replace(/<div class="nl57">[\s\S]*?<\/div>/,function(){return '<div class="nl57"><span>✅ '+T('Practice done today','ఈరోజు సాధన అయింది','आज का अभ्यास हो गया')+'</span></div>'});return h};
 /* Practice tab, and every "go to practice" */
 var pm=W.pm57;W.pm57=function(){if(!me())return pm.apply(this,arguments);var e=W.event,t=e&&e.target,p=t&&t.closest&&t.closest('[data-m54="pr"]');
  if(!p){H.sk(fam34());view='home';HT='today';LP='';HMS='';OWNP=null;H.sec('sk',1);return true}
  H.sec('');X.act('ht','prac');scrollTo(0,0);return true};
 var tb=hsTabs;hsTabs=function(){var h=tb();if(!me())return h;var d=document.createElement('div');d.innerHTML=h;var r=d.querySelector('.htabs [data-m54="pr"]');if(!r)return h;
  r.lastChild.nodeValue=T('Revise','రివిజన్','दोहराएँ');r.querySelector('svg').innerHTML='<path d="M4 11a8 8 0 0 1 14-4l2 2M20 4v5h-5M20 13a8 8 0 0 1-14 4l-2-2M4 20v-5h5"/>';
  var due=0;try{due=H.dueN(fam34())}catch(e){}r.classList.toggle('dot54',due>0&&r.getAttribute('aria-pressed')!=='true');return d.innerHTML};
 var c=document.createElement('style');c.id='b664css';c.textContent=__CSS__;document.head.appendChild(c);
 if(H.on())try{render(1)}catch(e){}
})();
