
<script>
/* ===== b681 (31 Dec 2026). Books = longer texts to read. Stotras = what we chant; Read and PDF are on each stotra's own page. Only the four new styles. No new data. ===== */
(function(){
 var W=window,H=W.x56,Q=W.x54,Z=W.x67,D=document,h7=W.h674;if(!W.b676||!W.hid77)return;var T=t34,st=Z.st,$=h7.$,all=h7.all,el=h7.el;
 Z.pg('bk',function(g){if(!st()||!g.L)return g;var keep=g.L.filter(function(x){return /shelf|lpopen/.test(x[0])}),P='img/story/',o=W.pt57;
  g.L=[['data-m57="rd:sr"','img/hc/c27.webp','50% 22%',o.sr.nm,T('The Ramayana in 100 verses','100 శ్లోకాల రామాయణం','100 श्लोकों की रामायण')],
   ['data-m57="rd:gi"',P+'govinda.jpg','58% 50%',o.gi.nm,T('5 minutes','5 నిమిషాలు','5 मिनट')],
   ['data-m69="wm:vsn"','img/home/b-vs.webp','50% 25%',T('Sahasranamam meaning','సహస్రనామ భావం','सहस्रनाम का अर्थ'),T('One line for each verse','ఒక్కో శ్లోకానికి ఒక వాక్యం','हर श्लोक की एक पंक्ति')],
   ['data-m66="pdf:vsn"','img/swi/g-leaf.webp','50% 50%',T('Sahasranamam PDFs','సహస్రనామం PDFలు','सहस्रनाम PDF'),T('To print or send','ప్రింట్, పంపడానికి','प्रिंट या भेजने के लिए')],keep[0],
   ['data-m54="s:sf"','img/home/b-bk.webp','50% 50%',T('My shelf','నా అర','मेरी शेल्फ़'),T('Your own books and links','మీ పుస్తకాలు, లింకులు','आपकी पुस्तकें, लिंक')],keep[1]].filter(Boolean);
  g.h=(g.h||'')+'<button class="to81" data-m54="s:st"><img src="art/sty/sym/lot.webp" alt=""><span><b>'+T('Looking for a stotra?','స్తోత్రం కావాలా?','स्तोत्र चाहिए?')+'</b><small>'+T('Open Stotras, choose one, tap Read','స్తోత్రాలు తెరిచి, ఒకటి ఎంచుకుని, “చదవండి” నొక్కండి','स्तोत्र खोलें, एक चुनें, “पढ़ें” दबाएँ')+'</small></span><u>›</u></button>';return g});
 /* a stotra's own page: Read first, then Chant and Meaning */
 Z.pg('sk',function(g){if(!st())return g;var b=el(g.h||''),G=$('.g66',b);if(!G)return g;var k=H.sk(),f=function(q){return $(q,G)},ch=f('[data-m57^="hc:"]'),me=f('[data-m56^="m:"]'),tl=function(a,i,c,t,s){return '<button class="t66 t67" style="--b:linear-gradient(150deg,'+c+')" '+a+'><i><img src="art/sty/sym/'+i+'.webp" alt=""></i><span><b>'+t+'</b><small>'+s+'</small></span></button>'};
  if(f('[data-m56^="y:"]'))return g;if(ch){$('small',ch).textContent=T('Voice or lit words','గొంతుతో, లేదా వెలిగే పదాలతో','आवाज़ या चमकते शब्द')}
  [me,ch].forEach(function(z){if(z)G.insertBefore(z,G.firstChild)});G.insertAdjacentHTML('afterbegin',tl('data-m56="y:'+k+'"','gra','#b3273f,#6d1023',T('Read','చదవండి','पढ़ें'),T('It moves by itself','దానంతట కదులుతుంది','अपने आप चलता है')));
  G.insertAdjacentHTML('beforeend',tl('data-m66="pdf:'+k+'"','bud','#4a5a8c,#23356b','PDF',T('Print or send','ప్రింట్, పంపండి','प्रिंट या भेजें')));g.h=b.innerHTML;return g});
 var c=D.createElement('style');c.id='x681css';c.textContent="#app .to81{display:flex;align-items:center;gap:12px;box-sizing:border-box;width:100%;min-height:60px;margin:0 0 14px;padding:8px 15px 8px 12px;border:0;border-radius:19px;background:linear-gradient(120deg,#ffe3ee,#fff6fa);box-shadow:inset 0 0 0 1.3px #eab1c8;text-align:left}#app .to81 img{width:36px;height:36px;object-fit:contain}#app .to81 span{flex:1;min-width:0}#app .to81 b{display:block;font-size:15.6px;color:#8a1540!important}#app .to81 small{display:block;font-size:13.2px;line-height:1.35;color:#6d4a58!important}#app .to81 u{font-size:21px;text-decoration:none;color:#b0507a}";D.head.appendChild(c);
 try{render(1)}catch(e){console.log('b681',e)}
})();
</script>
