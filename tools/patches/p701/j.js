/* b701 b: japam: begin again, slide to where you are, complete. Flowers stay at the feet (.fh1), one for each name.
   108 flowers: A8.of101. S.of101 = {to s|l|b, f flower, a auto seconds, j count as japam, d {day: how many times 108}}.
   The words with each flower are only the two short salutations; a full nāmāvali needs the guru's text. */
(function(){
 var W=window,D=document,A8=W.act86,H=W.x56,Z=W.x67,K9=W.b669;if(!A8||!H||!Z||!K9)return;
 var T=t34,st=Z.st,$=function(q,o){return (o||D).querySelector(q)},all=function(q,o){return [].slice.call((o||D).querySelectorAll(q))};
 function R(){var y=scrollY;sv();render();scrollTo(0,y)}
 function jp(){return S.jp65||(S.jp65={m:'ra',d:{}})}
 function cnt(){return jp().d[tdy()]||0}
 function goal(){var g=K9.goal();return g.k==='m'?g.n*108:0}
 function put(n){var d=n-cnt();if(!d)return;if(K9.run()[0])W.u76.tap('data-m69','js');K9.cnt(d,1)}

 /* ---- flowers, drawn ---- */
 var FL=[['lotus','Lotus','తామర','कमल'],['tulasi','Tulasī','తులసి','तुलसी'],['malli','Jasmine','మల్లె','चमेली'],['banti','Marigold','బంతి','गेंदा'],['gulabi','Rose','గులాబి','गुलाब'],['parijata','Pārijāta','పారిజాతం','पारिजात']],FU={};
 function url(k){if(k==='lotus')return 'art/sty/sym/lot.webp';if(FU[k])return FU[k];var o='',i,p=function(n,r,w,c,s,a){for(i=0;i<n;i++)o+='<ellipse cx="50" cy="'+(50-r)+'" rx="'+w+'" ry="'+r+'" fill="'+c+'" stroke="'+s+'" stroke-width="1.2" transform="rotate('+(i*360/n+(a||0))+' 50 50)"/>'};
  if(k==='tulasi'){o='<path d="M50 92V20" stroke="#4f7f3a" stroke-width="3"/>';[[70,1],[52,.9],[34,.7]].forEach(function(z){[-1,1].forEach(function(m){o+='<path d="M50 '+z[0]+'c'+(m*10*z[1])+' '+(-18*z[1])+' '+(m*30*z[1])+' '+(-18*z[1])+' '+(m*36*z[1])+' '+(-8*z[1])+'c'+(-m*8*z[1])+' '+(14*z[1])+' '+(-m*26*z[1])+' '+(14*z[1])+' '+(-m*36*z[1])+' '+(8*z[1])+'z" fill="#4d9a4a" stroke="#2c6a30" stroke-width="1.5"/>'})});o+='<path d="M50 24q-7-8 0-18q7 10 0 18" fill="#8a5aa0"/>'}
  if(k==='malli'){p(6,21,10,'#fffef8','#d9d2b6');p(6,14,8,'#fff','#e3dcc4',30);o+='<circle cx="50" cy="50" r="6" fill="#f2e8a8"/>'}
  if(k==='banti'){p(16,23,7,'#f08a12','#c9650a');p(14,17,6,'#f9a51e','#d97a0c',11);p(10,11,5,'#ffc23c','#e5930f',5);o+='<circle cx="50" cy="50" r="5" fill="#e5820f"/>'}
  if(k==='gulabi'){p(6,22,16,'#d93a5c','#a31c3d');p(5,16,13,'#e85775','#b02647',30);p(4,10,9,'#f27c93','#c23a58',12);o+='<path d="M46 50a5 5 0 119 2 9 9 0 01-13-2" fill="none" stroke="#a31c3d" stroke-width="2"/>'}
  if(k==='parijata'){p(7,22,8,'#fffdf7','#ddd3c0');o+='<circle cx="50" cy="50" r="9" fill="#f2701d" stroke="#c94f0c" stroke-width="1.5"/><circle cx="50" cy="50" r="3.500" fill="#ffb25c"/>'}
  return FU[k]='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">'+o+'</svg>')}
 W.fu101=url;
 function of(){var a=S.of101||(S.of101={});a.to=a.to||'b';a.f=a.f||'lotus';a.d=a.d||{};return a}

 /* ---- the heap at the feet: grows from the middle outwards ---- */
 function heap(s,w){var k=w||'s',o=$('.fh1.'+k,s.x);if(!o){o=D.createElement('div');o.className='fh1 '+k;s.x.insertBefore(o,$('.tx',s.x))}var a=k==='l'&&s.fl||s.ft;if(a)o.style.transform='translate('+a[0].toFixed(0)+'px,'+a[1].toFixed(0)+'px) scale('+(/[fe]/.test(s.k)?1.25:1)+')';return o}
 function drop(s,w,i,f){var o=heap(s,w),n=i==null?o.childElementCount:i,g=n*2.39996,r=7.2*Math.sqrt(n)*(s.of1&&of().to==='b'?.72:1),e=D.createElement('img');e.src=url(f||(s.of1?of().f:'lotus'));e.alt='';var z=s.of1?23:20;e.style.cssText='width:'+z+'px;height:'+z+'px;left:'+(Math.cos(g)*r*1.45-z/2).toFixed(1)+'px;top:'+(Math.sin(g)*r*.42+6-z/2).toFixed(1)+'px;z-index:'+Math.round(100+Math.sin(g)*r)+';transform:rotate('+Math.round(Math.sin(n*7)*60)+'deg)';o.appendChild(e);if(o.childElementCount>108)o.firstChild.remove()}
 /* called when a flower has arrived */
 W.fl101=function(s,w){if(!s.x.isConnected)return;if(W.jw76){same(s);return}drop(s,w)};
 function same(s){var c=cnt(),n=c?c%108||108:0,o=heap(s);while(o.childElementCount>n)o.lastChild.remove();while(o.childElementCount<n)drop(s)}
 setInterval(function(){var s=W.b674&&W.b674.q();if(!s||!s.x.isConnected)return;low(s);all('.fh1',s.x).forEach(function(o){heap(s,o.classList.contains('l')?'l':'s')});if(W.jw76&&K9.J().md!=='t')same(s)},500);

 /* ---- 108 flowers for the Lord and for Her ---- */
 var TO=[['b','Both','ఇద్దరికీ','दोनों को'],['s','Śrīman Nārāyaṇa','శ్రీమన్నారాయణునికి','श्रीमन्नारायण को'],['l','Śrī Lakṣmī Devī','శ్రీ లక్ష్మీదేవికి','श्री लक्ष्मी देवी को']],AT=0;
 var MA={s:['శ్రీమతే నారాయణాయ నమః','श्रीमते नारायणाय नमः','Śrīmate Nārāyaṇāya namaḥ'],l:['శ్రియై నమః','श्रियै नमः','Śriyai namaḥ']};
 function ma(w){var i=S.main==='te'?0:S.main==='en'?2:1;return MA[w][i]}
 function sg(k,L,v){return '<div class="sg68">'+L.map(function(x){return '<button data-m86="os101:'+k+'.'+x[0]+'" aria-pressed="'+(String(v)===String(x[0]))+'">'+x[1]+'</button>'}).join('')+'</div>'}
 A8.of101=function(){var a=of(),y=0,p=$('#sh56 .of1')&&$('#sh56 .p');if(p)y=p.scrollTop;H.sheet('<div class="b hs75 v88s of1"><h2>'+T('Offer 108 flowers','108 పువ్వులు సమర్పించండి','108 फूल अर्पित करें')+'</h2><p>'+T('Each touch is one flower at the feet, with a small salutation.','ఒక్కో తాకుకు ఒక పువ్వు పాదాల వద్ద, ఒక చిన్న నమస్కారంతో.','हर स्पर्श पर चरणों में एक फूल, एक छोटे नमस्कार के साथ।')+'</p><h3>'+T('To whom?','ఎవరికి?','किसे?')+'</h3>'+sg('to',TO.map(function(x){return [x[0],T(x[1],x[2],x[3])]}),a.to)+'<h3>'+T('Which flower?','ఏ పువ్వు?','कौन सा फूल?')+'</h3><div class="ff1">'+FL.map(function(x){return '<button data-m86="os101:f.'+x[0]+'" aria-pressed="'+(a.f===x[0])+'"><img src="'+url(x[0])+'" alt=""><b>'+T(x[1],x[2],x[3])+'</b></button>'}).join('')+'</div><h3>'+T('How?','ఎలా?','कैसे?')+'</h3>'+sg('a',[[0,T('I touch','నేను తాకుతాను','मैं छूऊँ')],[4,T('By itself, slowly','తనంతట, మెల్లగా','अपने आप, धीरे')]],a.a||0)+'<button class="go66" data-m86="og101">🪷 '+T('Begin','మొదలు','शुरू करें')+'</button></div>');p=$('#sh56 .p');if(p)p.scrollTop=y;return false};
 A8.os101=function(v){var a=v.split('.'),o=of();o[a[0]]=a[0]==='a'?+a[1]:a[1];sv();return A8.of101()};
 A8.og101=function(){H.shut();if($('#q74'))W.u76.tap('data-m74','qx');var a=of(),c=W.sc101.cfg('q').p,b=W.sc101.bh(c),pic=a.to==='s'?(c==='now'?'abhaya':c):b&&b[6]?c:'seat';
  W.of101=[['108 flowers','108 పువ్వులు','108 फूल'],['',''],'',[[[ma(a.to==='l'?'l':'s'),ma(a.to==='l'?'l':'s'),ma(a.to==='l'?'l':'s')],'w']]];W.q74();var s=W.b674.q();W.of101=null;if(!s)return false;s.of1={n:0};s.m=600;s.x.classList.add('of1q');W.sc101.q(s,pic);W.sc101.cam(s,'w');
  $('.tx h2',s.x).outerHTML='<div class="ct76 oc1"><b>0</b><small> / 108</small></div>';$('.hn',s.x).textContent=a.a?T('Look at Them. The flowers go by themselves.','వారిని చూడండి. పువ్వులు తామే వెళ్తాయి.','उन्हें देखें। फूल अपने आप जाएँगे।'):a.to==='b'?T('Touch near the Lord or near the Mother','స్వామి దగ్గర లేదా అమ్మ దగ్గర తాకండి','भगवान या माता के पास छुएँ'):T('Touch anywhere: one flower','ఎక్కడైనా తాకండి: ఒక పువ్వు','कहीं भी छुएँ: एक फूल');
  clearInterval(AT);if(a.a)AT=setInterval(function(){var q=W.b674.q();if(q!==s||s.of1.n>=108){clearInterval(AT);return}if(!D.hidden&&!$('#sh56'))W.ft101(s,innerWidth*(.15+Math.random()*.7),innerHeight*(.72+Math.random()*.1))},a.a*1000);return false};
 /* which feet, and what is said; called by the touch before the flower flies */
 function low(s){if(s.x.classList.contains('pic'))s.ft=[innerWidth/2,innerHeight*.12+Math.min(innerWidth,innerHeight)*.86]}
 W.fw101=function(s,x){low(s);if(!s.of1)return 's';if(s.of1.n>=108)return null;var a=of(),w=a.to==='b'&&s.fl?(a.a?(s.of1.n%2?'l':'s'):Math.abs(x-s.fl[0])<Math.abs(x-s.ft[0])?'l':'s'):a.to==='l'&&s.fl?'l':'s',n=++s.of1.n,x1=s.x,p=$('.tx p',x1);if(p){p.textContent=ma(w);p.className=''}$('.oc1 b',x1).textContent=n;x1.style.setProperty('--j',n/108);
  if(n===108){clearInterval(AT);var d=a.d;d[tdy()]=(d[tdy()]||0)+1;sv();setTimeout(function(){if(!x1.isConnected)return;try{var b=new Audio('audio/bell/temple.m4a');b.play().catch(function(){})}catch(e){}x1.classList.add('end');$('.tx',x1).insertAdjacentHTML('beforeend','<div class="en"><p class="in">'+T('108 flowers are at the feet.','108 పువ్వులు పాదాల వద్ద ఉన్నాయి.','108 फूल चरणों में हैं।')+'</p><button data-m86="og101">'+T('Once more','మరోసారి','एक बार और')+'</button><button class="o" data-m74="qx">🙏 '+T('Finish','ముగించు','समाप्त')+'</button></div>')},4300)}
  return w};
 function tile(c){return '<button class="'+c+'" data-m86="of101"><img src="art/sty/sym/mal.webp" alt=""><b>'+T('Offer 108 flowers','108 పువ్వులు సమర్పించు','108 फूल अर्पित करें')+'</b><small>'+T('To the Lord and Lakṣmī Devī','స్వామికి, లక్ష్మీదేవికి','भगवान और लक्ष्मी देवी को')+'</small></button>'}
 Z.pg('qt',function(g){if(!st())return g;var b=D.createElement('div');b.innerHTML=g.h||'';var w=$('.qp74 [data-m76=jw]',b);if(w)w.insertAdjacentHTML('afterend',tile('jw ow1'));else if(w=$('.qp74 .wy',b))w.insertAdjacentHTML('beforeend',tile('jw ow1'));g.h=b.innerHTML;return g});

 /* ---- japam page: where am I, begin again, complete ---- */
 Z.pg('jp',function(g){if(!st())return g;var b=D.createElement('div');b.innerHTML=g.h||'';var q=$('.jm69',b),G=goal(),c=cnt();if(!q)return g;
  q.insertAdjacentHTML('afterend','<section class="jt1">'+(G?'<label><span>'+T('Slide to where you are','ఎంతవరకు అయిందో జరపండి','जहाँ तक हुआ, वहाँ सरकाएँ')+'</span><output>'+c+' / '+G+'</output><input id="js101" type="range" min="0" max="'+G+'" step="1" value="'+Math.min(c,G)+'" style="--v:'+(Math.min(1,c/G)*100).toFixed(1)+'%"></label>':'')+'<div><button data-m86="jr101">↺ '+T('Start again','మళ్ళీ మొదటి నుండి','फिर से शुरू')+'</button><button class="g" data-m86="jc101">✓ '+T('Complete','పూర్తి','पूरा')+'</button></div><button class="f" data-m86="of101"><img src="art/sty/sym/mal.webp" alt="">'+T('Offer 108 flowers','108 పువ్వులు సమర్పించు','108 फूल अर्पित करें')+' ›</button></section>');g.h=b.innerHTML;return g});
 D.addEventListener('input',function(e){if(e.target.id!=='js101')return;var t=e.target;t.style.setProperty('--v',(t.value/t.max*100).toFixed(1)+'%');t.parentNode.querySelector('output').textContent=t.value+' / '+t.max});
 D.addEventListener('change',function(e){if(e.target.id!=='js101')return;var v=+e.target.value,was=K9.dn(K9.items().filter(function(x){return x.id==='j'})[0]||{id:'j'},K9.slot());put(v);if(v>=goal()&&!was)W.lg69('j');R()});
 A8.jc101=function(){var G=goal();if(G&&cnt()<G)put(G);return A8.jd()};
 A8.jr101=function(v){var c=cnt(),m=c%108||(c?108:0),x=$('#q74.jw76');if(v==='m'||v==='d'){jp().b1={d:tdy(),n:c};put(v==='m'?c-m:0);if(v==='d')W.lg69('j',1);H.shut();R();var s=W.b674.q();if(s&&x)same(s);H.say(T('Begun again. 0 / 108','మళ్ళీ మొదలు. 0 / 108','फिर से शुरू। 0 / 108'));return false}
  if(v==='b'){put(jp().b1.n);delete jp().b1;H.shut();R();return false}
  var b=jp().b1;H.sheet('<div class="b hs75 v88s"><h2>'+T('Start japam again','జపం మళ్ళీ మొదటి నుండి','जप फिर से शुरू')+'</h2><p>'+T('Today so far: ','ఈరోజు ఇప్పటివరకు: ','आज अब तक: ')+c+'</p><button class="go66" data-m86="jr101:m">↺ '+T('Only this mala, from 0','ఈ మాల మాత్రమే, 0 నుండి','केवल यह माला, 0 से')+'</button>'+(c>108?'<button class="mr66" data-m86="jr101:d">'+T('The whole of today, from 0','ఈరోజు మొత్తం, 0 నుండి','पूरा आज, 0 से')+'</button>':'')+(b&&b.d===tdy()&&b.n>c?'<button class="mr66" data-m86="jr101:b">↩ '+T('Bring back ','తిరిగి తెప్పించు: ','वापस लाएँ: ')+b.n+'</button>':'')+'<button class="mr66" data-m56="x">'+T('Keep as it is','అలాగే ఉంచు','ऐसे ही रखें')+'</button></div>');return false};
 /* with Him: begin again is under the count */
 new MutationObserver(function(){var x=$('#q74.jw76 .ct76');if(x&&!$('.jr1',x.parentNode)){x.insertAdjacentHTML('afterend','<button class="jr1" data-m86="jr101">↺ '+T('Start again','మళ్ళీ మొదలు','फिर से शुरू')+'</button>');var s=W.b674.q();if(s)setTimeout(function(){if(W.jw76)same(s)},60)}}).observe(D.body,{childList:true,subtree:true});
})();
