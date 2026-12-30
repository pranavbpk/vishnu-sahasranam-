(function(){
 var W=window,H=W.x56,Y=W.x51,Q=W.x54,Z=W.x67,D=document,h7=W.h674;if(!W.u76)return;var T=t34,st=Z.st,s6=Z.s6,esc=Y.esc,L3=Z.L3,$=h7.$,R=h7.R,X=Y.X;

 /* ================= Learn: which boxes, and who sees them ================= */
 var BX={},LV=[['all',['Everyone','అందరికీ','सबको']],['guru',['Students','శిష్యులకు','शिष्यों को']],['me',['Only me','నాకే','केवल मुझे']],['off',['No one','ఎవరికీ కాదు','किसी को नहीं']]],VA='me',ALL=[];
 function own(){return typeof OWN!=='undefined'&&!!OWN}
 function id(a){var q=a[6].split(':');return q.length>2?q[2]:q[1]||q[0]}
 function lv(k){return own()&&S.lv76&&S.lv76[k]||BX[k]||(k==='sw'?'guru':k==='md'?'me':'all')}
 function may(k){var l=lv(k);if(own()&&VA!=='me')return l==='all'||VA==='guru'&&l==='guru';return l==='all'||l==='guru'&&X.sw()||l==='me'&&own()}
 function hid(){return S.lh76||(S.lh76={})}
 function mine(){return (S.lx76||[]).map(function(o){if(o.k){var n=Z.NP[o.k];return n?[o.k,s6(n[0]),n[1]+','+n[2],'#ece2fa',n[3](),T('Added by me','నేను చేర్చినది','मैंने जोड़ा'),'s:'+o.k,'img/story/nar-s.webp']:null}return [o.i,s6('lot'),'#8a5a14,#5f3a0a','#fdeec8',esc(o.n),T('My link','నా లింక్','मेरा लिंक'),'act:u76:'+o.i,'img/home/b-bk.webp']}).filter(Boolean)}
 var ap=W.ap67;W.ap67=function(L,M){var r=ap(L,M);if(!st())return r;var A=r[0].concat(r[1]),me=mine(),ok=function(a){var k=id(a);return may(k)&&!hid()[k]};ALL=A.concat(me);A=A.filter(ok);me=me.filter(ok);W.nm76=A.length<=9;return [A.slice(0,9).concat(me),A.slice(9)]};
 W.lb76=function(){if(!st())return '';return '<button class="lb76" data-m76="lb">✎ '+T('Choose boxes','బాక్సులు ఎంచుకోండి','बॉक्स चुनें')+'</button>'+(W.nm76?'<i class="nm76"></i>':'')};
 function sw(k,t,o,sy,x){return '<div class="lr76"><button class="sr75" role="switch" aria-checked="'+o+'" data-m76="lh:'+k+'">'+sy+'<b>'+t+'</b><i></i></button>'+(x||'')+'</div>'}
 function lbS(){var y=($('#sh56 .p')||{}).scrollTop||0;R();var me=own(),A=ALL.filter(function(a){return me||may(id(a))}),pick=Object.keys(Z.NP).filter(function(k){return k!=='md'&&k!=='so'&&typeof Z.NP[k][3]==='function'&&!ALL.some(function(a){return id(a)===k})});
  H.sheet('<div class="b hs75 lb6"><h2>'+T('Boxes in Learn','నేర్చుకోండిలో బాక్సులు','सीखें के बॉक्स')+'</h2><p>'+T('Switch off what you do not use. Nothing is lost; switch it on again any time.','వాడనివి ఆఫ్ చేయండి. ఏదీ పోదు; ఎప్పుడైనా మళ్ళీ ఆన్ చేయవచ్చు.','जो काम में नहीं, उसे बंद करें। कुछ नहीं खोता; कभी भी चालू करें।')+'</p>'
   +A.map(function(a){var k=id(a),m=(S.lx76||[]).some(function(o){return (o.k||o.i)===k});return sw(k,a[4].replace('🔒 ',''),!hid()[k],'<span class="q">'+a[1]+'</span>',m?'<button class="rm" data-m76="lr:'+k+'">✕ '+T('Remove','తొలగించు','हटाएँ')+'</button>':'')}).join('')
   +'<h3>＋ '+T('Add a box','బాక్స్ చేర్చండి','बॉक्स जोड़ें')+'</h3><div class="ad76">'+pick.map(function(k){return '<button data-m76="la:'+k+'">'+s6(Z.NP[k][0])+Z.NP[k][3]()+'</button>'}).join('')+'</div><div class="ln76"><input id="lb1" maxlength="26" placeholder="'+T('Name','పేరు','नाम')+'" aria-label="'+T('Name','పేరు','नाम')+'"><input id="lb2" inputmode="url" placeholder="https://" aria-label="'+T('Link','లింక్','लिंक')+'"><button data-m76="ll">'+T('Add link','లింక్ చేర్చు','लिंक जोड़ें')+'</button></div>'
   +(me?'<details class="fd68 ow76"'+(S.lo76?' open':'')+'><summary data-m76="lo">🔑 '+T('Who sees each box (only you see this part)','ఏ బాక్స్ ఎవరికి (ఇది మీకు మాత్రమే)','कौन सा बॉक्स किसे (यह केवल आपको)')+'</summary><p>'+T('Try it here first. Then Copy, and paste it to Claude to set it for all phones. It hides the box; it does not lock the page.','ముందు ఇక్కడ చూడండి. తర్వాత కాపీ చేసి Claude కు పేస్ట్ చేస్తే అందరి ఫోన్లకు వస్తుంది. ఇది బాక్స్‌ను దాస్తుంది; పేజీని లాక్ చేయదు.','पहले यहाँ देखें। फिर कॉपी करके Claude को दें, सब फ़ोनों पर लगेगा। यह बॉक्स छिपाता है, पृष्ठ लॉक नहीं करता।')+'</p><div class="sg68 va">'+[['me',T('As me','నాలా','मेरी तरह')],['guru',T('As a student','శిష్యునిలా','शिष्य की तरह')],['new',T('As a new user','కొత్తవారిలా','नए की तरह')]].map(function(z){return '<button data-m76="lv:'+z[0]+'" aria-pressed="'+(VA===z[0])+'">'+z[1]+'</button>'}).join('')+'</div>'
    +ALL.filter(function(a){return !(S.lx76||[]).some(function(o){return (o.k||o.i)===id(a)})}).map(function(a){var k=id(a);return '<div class="wh76"><b>'+a[4].replace('🔒 ','')+'</b><div>'+LV.map(function(z){return '<button data-m76="lw:'+k+':'+z[0]+'" aria-pressed="'+(lv(k)===z[0])+'">'+L3(z[1])+'</button>'}).join('')+'</div></div>'}).join('')+'<button class="mr66" data-m76="lc">⧉ '+T('Copy for all phones','అందరి ఫోన్లకు కాపీ','सब फ़ोनों के लिए कॉपी')+'</button></details>':'')
   +'<button class="mr66" data-m75="hs">'+T('Show or hide on Home','హోమ్‌లో చూపు, దాచు','होम पर दिखाएँ, छिपाएँ')+' ›</button><button class="go66" data-m56="x">'+T('Done','సరే','हो गया')+'</button></div>');$('#sh56 .p').scrollTop=y}
 fetch('content/boxes.json').then(function(r){return r.json()}).then(function(j){BX=j.who||{};if(Object.keys(BX).length&&st())render()}).catch(function(){});

 W.addEventListener('click',function(e){var t=e.target;if(!t.closest||!st())return;var u=t.closest('[data-act="u76"]');if(u){var o=(S.lx76||[]).filter(function(z){return z.i===u.getAttribute('data-v')})[0];e.preventDefault();e.stopPropagation();if(o)W.open(o.u,'_blank','noopener');return}
  /* buttons inside the "done" sheet: close it first, then go */
  var y=t.closest('.wy75 :is(.go66,.vd76 button)');if(y&&!y.b76&&!y.matches('[data-m56]')){e.preventDefault();e.stopPropagation();var A=y.getAttribute('data-act'),B9=y.getAttribute('data-v');if(A){H.shut();X.act(A,B9)}else{var c9=y.cloneNode(true);c9.b76=1;c9.className='';c9.style.display='none';D.body.appendChild(c9);H.shut();c9.click();c9.remove()}return}
  var x=t.closest('[data-m76]');if(!x||x.disabled)return;var a=x.getAttribute('data-m76').split(':'),v=a[1],b;
  switch(a[0]){
   case 'lb':lbS();break;
   case 'lh':if(hid()[v])delete hid()[v];else hid()[v]=1;sv();lbS();break;
   case 'la':(S.lx76||(S.lx76=[])).push({k:v});delete hid()[v];sv();lbS();break;
   case 'lr':S.lx76=(S.lx76||[]).filter(function(z){return (z.k||z.i)!==v});sv();lbS();break;
   case 'll':b=[($('#lb1').value||'').trim(),($('#lb2').value||'').trim()];if(b[1]&&!/^https?:\/\//i.test(b[1]))b[1]='https://'+b[1];try{new URL(b[1])}catch(z){b[1]=''}if(!b[0]||!b[1]||!/\./.test(b[1])){H.say(T('Give a name and a link','పేరు, లింక్ ఇవ్వండి','नाम और लिंक दें'));break}(S.lx76||(S.lx76=[])).push({i:'u'+Date.now().toString(36),n:b[0],u:b[1]});sv();lbS();break;
   case 'lo':S.lo76=S.lo76?0:1;sv();lbS();break;
   case 'lv':VA=v;lbS();break;
   case 'lw':b=S.lv76||(S.lv76={});b[v]=a[2];sv();lbS();break;
   case 'lc':b={};ALL.forEach(function(z){var k=id(z);if(!(S.lx76||[]).some(function(o){return (o.k||o.i)===k}))b[k]=lv(k)});b='Learn boxes, who sees them: '+JSON.stringify(b);if(navigator.clipboard)navigator.clipboard.writeText(b).then(function(){H.say('✓ '+T('Copied. Paste it to Claude.','కాపీ అయింది. Claude కు పేస్ట్ చేయండి.','कॉपी हुआ। Claude को दें।'))},function(){});break;
   default:if(!W.ac76(a[0],v,x))return}
  e.preventDefault();e.stopPropagation()},true);
 var ix=W.ix73;W.ix73=function(add){ix(add);if(st())add(T('Boxes in Learn','నేర్చుకోండిలో బాక్సులు','सीखें के बॉक्स'),T('Setting','సెట్టింగ్','सेटिंग'),'data-m76="lb"','art/sty/sym/fea.webp','hide show boxes learn remove add divya desham')};
 var c=W.c76=D.createElement('style');c.id='b676css';c.textContent=__CSS__;D.head.appendChild(c);
 W.b676={lv:lv,may:may};
 try{render(1)}catch(e){console.log('b676',e)}
})();
