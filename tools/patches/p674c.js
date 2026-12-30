
/* ===== b674 c: hands-free as a real player. S.hl74 {d,m:[time,done],e:[…]}: when it was played today ===== */
(function(){
 var W=window,H=W.x56,Y=W.x51,Q=W.x54,Z=W.x67,K9=W.b669,D=document,h7=W.h674;if(!H||!Z||!h7||!W.hq74)return;var T=t34,st=Z.st,s6=Z.s6,mm=h7.mm,$=h7.$,all=h7.all,el=h7.el,R=h7.R,G=[],REF=null,OK={},AT=0;
 function I(p,f){return '<svg viewBox="0 0 24 24" fill="'+(f?'currentColor':'none')+'" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>'}
 var IC={pv:I('<path d="M18 6l-9 6 9 6zM6 6v12"/>',1),nx:I('<path d="M6 6l9 6-9 6zM18 6v12"/>',1),pa:I('<path d="M8 5v14M16 5v14"/>'),pl:I('<path d="M8 5l11 7-11 7z"/>',1),st:I('<path d="M7 7h10v10H7z"/>',1)};
 function key(q){return q.k==='v'?'v'+q.n:q.k==='x'?'x'+q.id:q.k}
 function est(q){var u;if(q.k==='v')return 14;if(q.k==='d')return 22;if(q.k==='f')return 1980;if(q.k==='j'){u=W.hq74().un;return u?u*W.hq74().uc:300}try{return Math.max(20,W.hm71(q.id)*60)}catch(e){return 240}}
 function name(q){return q.k==='v'?T('Verse ','శ్లోకం ','श्लोक ')+q.n:q.k==='d'?T('Dhyānam','ధ్యానం','ध्यानम्'):q.t}
 function pic(q){return q.k==='j'?K9.nama().p:q.k==='v'&&W.vp74?W.vp74(q.n):'img/story/nar.webp'}
 /* a new list has started: put the same things together (verse 90, three times = one line) */
 W.st74=function(F,i){if(REF!==F){REF=F;G=[];OK={};AT=Date.now();F.forEach(function(q,j){var k=key(q),g=G[G.length-1];if(!g||g.k!==k){g={k:k,q:q,a:j,n:0};G.push(g)}g.n++})}};
 W.en74=function(q,i){OK[i]=1};
 function gi(i){for(var j=0;j<G.length;j++)if(i>=G[j].a&&i<G[j].a+G[j].n)return j;return 0}
 function gd(g){for(var c=0,j=g.a;j<g.a+g.n;j++)if(OK[j])c++;return c}
 function rate(q){return q.k==='j'?1:+K9.hf().sp||1}
 function cur(){var a=W.hq74(),q=a.q[a.i],e=a.a,d=e&&isFinite(e.duration)&&e.duration>1?e.duration:q?est(q):0,t=e?e.currentTime||0:0,l=q?(d-t)/rate(q):0,j;for(j=a.i+1;j<a.q.length;j++)l+=est(a.q[j])/rate(a.q[j]);var z=K9.hf().z;if(z)l=Math.min(l,Math.max(0,z*60-a.t));return {d:d,t:t,l:l,p:e&&e.paused}}
 function ms(s){s=Math.max(0,Math.round(s));return Math.floor(s/60)+':'+('0'+s%60).slice(-2)}
 function clock(s){return new Date(Date.now()+s*1000).toLocaleTimeString('en-AU',{hour:'numeric',minute:'2-digit'})}
 function left(l){var m=Math.max(1,Math.round(l/60));return T(m+' min left · ends about '+clock(l),m+' నిమి. మిగిలింది · సుమారు '+clock(l)+' కి పూర్తి',m+' मिनट बाकी · लगभग '+clock(l)+' तक')}

 function player(np){var a=W.hq74(),q=a.q[a.i],c=cur(),n=gi(a.i),g=G[n],r=a.i-g.a+1;
  return '<section class="hp74"><div class="now"><img src="'+pic(q)+'" alt=""><div><small>'+(c.p?T('Paused','ఆపారు','रुका है'):T('Playing now','ఇప్పుడు వస్తోంది','अभी चल रहा है'))+' · '+T('part '+(n+1)+' of '+G.length,G.length+' లో '+(n+1),G.length+' में '+(n+1))+'</small><b>'+name(q)+'</b><em>'+(g.n>1?(q.k==='d'?T('Verse '+r+' of '+g.n,g.n+' లో '+r+'వ శ్లోకం',g.n+' में श्लोक '+r):q.k==='j'?T('Mala part '+r+' of '+g.n,g.n+' లో '+r,g.n+' में '+r):T('Time '+r+' of '+g.n,g.n+' లో '+r+'వ సారి',g.n+' में '+r+' बार')):'')+'</em></div></div>'
   +'<div class="br"><i style="width:'+(c.d?Math.min(100,c.t/c.d*100):0).toFixed(1)+'%"></i></div><p class="tm"><span class="t0">'+ms(c.t)+'</span><span class="t1">− '+ms(c.d-c.t)+'</span></p>'
   +'<div class="ct"><button data-m74="hb"'+(n||r>1||c.t>4?'':' disabled')+'>'+IC.pv+'<span>'+T('Previous','ముందుది','पिछला')+'</span></button><button class="pp" data-m69="fp">'+(c.p?IC.pl:IC.pa)+'<span>'+(c.p?T('Play','ప్లే','चलाएँ'):T('Pause','ఆపు','रोकें'))+'</span></button><button data-m74="hj:'+(n+1)+'">'+IC.nx+'<span>'+(n<G.length-1?T('Next','తర్వాత','आगे'):T('Finish','పూర్తి','समाप्त'))+'</span></button></div>'
   +'<p class="lf">'+left(c.l)+'</p><div class="xt">'+np+'<button data-m69="fd">🌑 '+T('Black screen','నల్ల తెర','काली स्क्रीन')+'</button><button data-m69="fs">'+IC.st+T('Stop here','ఇక్కడ ఆపు','यहीं रोकें')+'</button></div></section>'
   +'<section class="hq7"><h3>'+T('The list. Tap to go there','జాబితా. నొక్కితే అక్కడికి వెళ్తుంది','सूची। वहाँ जाने के लिए दबाएँ')+'</h3>'+G.map(function(x,j){var d=gd(x),s=0,k;for(k=x.a;k<x.a+x.n;k++)s+=est(x.q);return '<button data-m74="hj:'+j+'" class="'+(j===n?'on':d===x.n?'d':j<n?'s':'')+'"'+(j===n?' aria-current="true"':'')+'><i>'+(d===x.n?'✓':j===n?'♪':j+1)+'</i><b>'+name(x.q)+(x.n>1&&x.q.k==='v'?' · '+x.n+'×':'')+'</b><small>'+(j===n?T('now','ఇప్పుడు','अभी'):d===x.n?T('heard','విన్నారు','सुना'):j<n?T('skipped','దాటారు','छोड़ा'):s<60?'1 '+T('min','నిమి.','मिनट'):mm(Math.round(s/60)))+'</small></button>'}).join('')+'</section><p class="nt67">'+T('You can lock the phone now. Play, pause and next also work on the lock screen.','ఇప్పుడు ఫోన్ లాక్ చేయవచ్చు. లాక్ స్క్రీన్‌పై కూడా ప్లే, పాజ్, తర్వాత పని చేస్తాయి.','अब फ़ोन लॉक कर सकते हैं। लॉक स्क्रीन पर भी चलाना, रोकना, आगे चलता है।')+'</p>'}

 /* three ready ways; the one for this time of the day comes first */
 var PS={m:[{d:1,v:1,j:1,f:0},['Morning','ఉదయం','सुबह'],['While you get ready','తయారవుతూ','तैयार होते समय'],['Dhyānam, today’s verses, japam','ధ్యానం, నేటి శ్లోకాలు, జపం','ध्यानम्, आज के श्लोक, जप'],'dip'],e:[{d:1,v:0,j:0,f:1},['Evening','సాయంత్రం','शाम'],['Sit and chant along','కూర్చుని కలిసి పఠించండి','बैठकर साथ पढ़ें'],['Dhyānam, the whole Sahasranamam','ధ్యానం, మొత్తం సహస్రనామం','ध्यानम्, पूरा सहस्रनाम'],'sha'],w:[{d:0,v:1,j:0,f:0},['Walk or drive','నడక, ప్రయాణం','सैर या यात्रा'],['Only listen','వినండి చాలు','केवल सुनें'],['Today’s verses, a few times','నేటి శ్లోకాలు, కొన్నిసార్లు','आज के श्लोक, कुछ बार'],'fea']};
 function on(p){var a=K9.hf();return ['d','v','j','f'].every(function(k){return !!a[k]===!!p[k]})}
 function pMin(p){var s=0;['d','v','j','f'].forEach(function(k){if(p[k]&&(k!=='v'||K9.vn().length))s+=K9.hfMin(k)});return s}
 function log(){var a=S.hl74;return a&&a.d===tdy()?a:S.hl74={d:tdy()}}
 Z.pg('hf',function(g){var a=W.hq74(),b=el(g.h||''),l3=Z.L3;if(a.i>=0&&a.q[a.i]){if(REF!==a.q)W.st74(a.q,a.i);var w=all('.np69 .w:not([data-m69="fd"])',b).map(function(x){x.className='';return x.outerHTML}).join('');g.h=player(w);return g}
  var sl=K9.slot(),O=sl==='m'?['m','w','e']:['e','w','m'],go=all('.go66,.mr66',b).filter(function(x){return $('[data-m69="ds"]',x)||/^(fg)$/.test(x.getAttribute('data-m69')||'')||x.getAttribute('data-m73')==='hr'}),gh=go.map(function(x){var s=x.outerHTML;x.remove();return s}).join(''),L=log(),z=K9.hf();
  var tot=0;['d','v','f','j'].forEach(function(k){if(z[k]&&(k!=='v'||K9.vn().length))tot+=K9.hfMin(k)});if(z.z&&z.z<tot)tot=z.z;
  g.h='<div class="pr74">'+O.map(function(k,i){var p=PS[k],t=L[k];return '<button data-m74="hp:'+k+'" aria-pressed="'+on(p[0])+'" class="'+(i?'':'rc')+'"><i>'+s6(p[4])+'</i><span><b>'+l3(p[1])+(i?'':' <u>'+T('Good for now','ఇప్పుడు మంచిది','अभी के लिए')+'</u>')+'</b><small>'+l3(p[2])+' · '+mm(pMin(p[0]))+'</small><em>'+(t?'✓ '+T('Played at ','విన్నది ','चलाया ')+t:l3(p[3]))+'</em></span></button>'}).join('')+'</div>'
   +'<div class="sg7">'+gh+(tot?'<p>'+T('Ends about ','సుమారు పూర్తి: ','लगभग समाप्त: ')+clock(tot*60)+'. '+T('Then put the phone down.','తర్వాత ఫోన్ పక్కన పెట్టండి.','फिर फ़ोन रख दें।')+'</p>':'')+'</div>'+H.h3(T('What will play, in this order','ఇవి, ఈ వరుసలో వస్తాయి','यह बजेगा, इसी क्रम में'))+b.innerHTML;return g});

 /* the end: what was heard, what was counted, what is left */
 var he=W.he73;W.he73=function(ok,h,v){var B=G.slice(),dn=B.filter(function(x){return gd(x)===x.n}),sk=B.filter(function(x){return gd(x)<x.n}),mins=Math.max(1,Math.round((Date.now()-AT)/6e4)),any=dn.length>0;if(any){var k=on(PS.m[0])?'m':on(PS.e[0])?'e':on(PS.w[0])?'w':K9.slot();log()[k]=new Date().toLocaleTimeString('en-AU',{hour:'numeric',minute:'2-digit'})}REF=null;G=[];
  var sy=H.say;H.say=function(){};try{he(ok,h,v)}finally{H.say=sy}render();var s=$('#sh56 .fh73'),nw=dn.filter(function(x){return x.q.k==='v'&&S.learned.indexOf(+x.q.n)<0}).map(function(x){return x.q.n});if(!any&&!s)return;
  var sm='<div class="su74">'+B.map(function(x){var d=gd2(dn,x);return '<p class="'+(d?'d':'')+'"><i>'+(d?'✓':'–')+'</i><b>'+name(x.q)+'</b><small>'+(d?x.q.k==='j'?T('counted','లెక్కించాం','गिना'):T('heard','విన్నారు','सुना'):T('not finished','పూర్తి కాలేదు','पूरा नहीं'))+'</small></p>'}).join('')+'</div>';
  if(s){s.querySelector('h2').insertAdjacentHTML('beforebegin','<h3 class="ed7">'+(ok?T('Finished','పూర్తయింది','पूरा हुआ'):T('Stopped here','ఇక్కడ ఆపారు','यहाँ रोका'))+' · '+mm(mins)+'</h3>'+sm);return}
  var li=W.b671.left();H.sheet('<div class="b fi69"><h2>🙏 '+(ok?T('Finished','పూర్తయింది','पूरा हुआ'):T('Stopped here','ఇక్కడ ఆపారు','यहाँ रोका'))+'</h2>'+sm+(nw.length?'<button class="go66" data-act="start" data-c67="1">▶ '+T('Practise verse ','సాధన: శ్లోకం ','अभ्यास: श्लोक ')+nw.join(', ')+'</button>':'')+'<p class="nt67">'+(li.n?T(li.n+' still open in My sadhana','నా సాధనలో ఇంకా '+li.n+' ఉన్నాయి','मेरी साधना में '+li.n+' बाकी'):T('Nothing left in My sadhana','నా సాధనలో ఏమీ మిగల్లేదు','मेरी साधना में कुछ बाकी नहीं'))+'</p><button class="mr66" data-m56="x">'+T('Close','మూసివేయండి','बंद करें')+'</button></div>')};
 function gd2(A,x){return A.indexOf(x)>=0}

 /* Home card and the small bar on other pages: what is on, pause, next */
 function ctl(){var c=cur();return '<button class="k7" data-m69="fp" aria-label="'+(c.p?T('Play','ప్లే','चलाएँ'):T('Pause','ఆపు','रोकें'))+'">'+(c.p?IC.pl:IC.pa)+'</button><button class="k7" data-m74="hj:'+(gi(W.hq74().i)+1)+'" aria-label="'+T('Next','తర్వాత','आगे')+'">'+IC.nx+'</button>'}
 var hc=W.hc70;W.hc70=function(){var a=W.hq74();if(!st()||a.i<0||!a.q[a.i])return hc();var c=cur(),q=a.q[a.i];return '<div class="hc70 on hc74"><button class="t" data-m54="s:hf"><b>'+name(q)+'</b><small>'+T('part '+(gi(a.i)+1)+' of '+G.length,G.length+' లో '+(gi(a.i)+1),G.length+' में '+(gi(a.i)+1))+' · '+T(Math.max(1,Math.round(c.l/60))+' min left',Math.max(1,Math.round(c.l/60))+' నిమి. మిగిలింది',Math.max(1,Math.round(c.l/60))+' मिनट बाकी')+'</small></button>'+ctl()+'</div>'};
 function bar(){var x=$('#mb69'),a=W.hq74();if(!x||a.i<0||!a.q[a.i])return;var home=$('.hc74');if(home){x.style.display='none';return}x.style.display='';var h='<button data-m54="s:hf">🎧 '+name(a.q[a.i])+'</button>'+ctl()+'<button data-m69="fs" aria-label="'+T('Stop','ఆపు','रोकें')+'">⏹</button>';if(x.__h!==h){x.__h=h;x.innerHTML=h}}
 var rn=render;render=function(){var r=rn.apply(this,arguments);try{if(st())bar()}catch(e){console.log('b674c',e)}return r};
 setInterval(function(){var a=W.hq74();if(a.i<0||D.hidden)return;var p=$('.hp74');if(!p)return;var c=cur();$('.br i',p).style.width=(c.d?Math.min(100,c.t/c.d*100):0).toFixed(1)+'%';$('.t0',p).textContent=ms(c.t);$('.t1',p).textContent='− '+ms(c.d-c.t);$('.lf',p).textContent=left(c.l)},500);

 var ac=W.act74;W.act74=function(a,v,x,e){var q=W.hq74(),k,n;
  switch(a[0]){
   case 'hj':k=+v;if(q.i<0)break;if(k>=G.length)q.end(1);else q.go(G[k].a);break;
   case 'hb':if(q.i<0)break;n=gi(q.i);if(q.a&&q.a.currentTime>4||q.i>G[n].a){q.go(G[n].a)}else q.go(G[Math.max(0,n-1)].a);break;
   case 'hp':k=PS[v][0];n=K9.hf();['d','v','j','f'].forEach(function(z){n[z]=k[z]});if(v==='w')n.z=0;delete S.hr73;R();break;
   default:return ac?ac(a,v,x,e):false}return true};
 try{render(1)}catch(e){console.log('b674c',e)}
})();
