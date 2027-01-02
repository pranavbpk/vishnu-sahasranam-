/* b701 a: pictures of the Lord and skies, chosen apart for Home (h), Narayana time (q), hands-free (f).
   S.bg101 = {h:{p,s},q:{..},f:{..}}; p = key in BX or 'now', s = sky. Files img/bhag/<p>.webp (He alone), <p>-p.webp (whole painting), <p>-s.webp (small).
   BX = box of the figure inside the painting [x0,y0,x1,y1, width/height]; BH adds face, feet, Her feet (inside that box) and cosmic 1|0 (galaxies fit behind Him). */
(function(){
 var W=window,D=document,A8=W.act86,H=W.x56,Z=W.x67,B6=W.b686,K9=W.b669;if(!A8||!H||!Z||!B6||!K9)return;
 var T=t34,st=Z.st,$=function(q,o){return (o||D).querySelector(q)},all=function(q,o){return [].slice.call((o||D).querySelectorAll(q))};
 var BX=/*BX*/0;
 var BH=[['abhaya','Ananta, blessing hand','అనంతుడు, అభయ హస్తం','अनंत, अभय हस्त',[.5,.235],[.5,.86],0,1],
  ['grace','Giving His grace','అనుగ్రహిస్తున్న స్వామి','कृपा बरसाते भगवान',[.51,.2],[.5,.78],0,1],
  ['seat','Lakṣmī Nārāyaṇa','లక్ష్మీ నారాయణులు','लक्ष्मी नारायण',[.49,.28],[.39,.9],[.88,.86],0],
  ['shesha','Śeṣaśāyī, with Brahmā','శేషశాయి, బ్రహ్మతో','शेषशायी, ब्रह्मा सहित',[.31,.37],[.77,.78],[.92,.95],1],
  ['shesha2','Śeṣaśāyī and Lakṣmī','శేషశాయి, లక్ష్మీదేవి','शेषशायी और लक्ष्मी',[.33,.38],[.82,.86],[.95,.85],1],
  ['venk','Śrī Veṅkaṭeśa','శ్రీ వేంకటేశుడు','श्री वेंकटेश',[.5,.3],[.5,.88],0,0],
  ['stand','Ananta, standing','అనంతుడు, నిలుచుని','अनंत, खड़े हुए',[.49,.225],[.5,.86],0,1],
  ['rishi','Praised by the ṛṣis','ఋషులు స్తుతించే స్వామి','ऋषियों से स्तुत',[.49,.23],[.5,.865],0,1],
  ['vishva','Viśvarūpa','విశ్వరూపం','विश्वरूप',[.5,.21],[.5,.86],0,1],
  ['surya','Sūrya Nārāyaṇa','సూర్య నారాయణుడు','सूर्य नारायण',[.5,.2],[.5,.8],0,1],
  ['astra','With bow and sword','శార్ఙ్గం, నందకంతో','शार्ङ्ग और नंदक सहित',[.5,.235],[.5,.88],0,1],
  ['flute','Kṛṣṇa under the tree','చెట్టు కింద కృష్ణుడు','वृक्ष के नीचे कृष्ण',[.61,.13],[.62,.88],0,0],
  ['flute2','Kṛṣṇa by the river','నది ఒడ్డున కృష్ణుడు','नदी किनारे कृष्ण',[.6,.165],[.62,.86],0,0]];
 var SK=[['own','His own scene','చిత్రంలోని దృశ్యం','चित्र का अपना दृश्य'],['gal','Turning galaxies','తిరిగే పాలపుంతలు','घूमती आकाशगंगाएँ'],['mil','Milky way','పాలపుంత','आकाशगंगा'],['neb','Rose nebula','గులాబీ నీహారిక','गुलाबी निहारिका'],['sun','Golden rays','బంగారు కిరణాలు','स्वर्ण किरणें'],['sea','Milk ocean','పాల సముద్రం','क्षीर सागर'],['dusk','Lotus dusk','సంధ్య పద్మం','संध्या कमल'],['vai','Light of Vaikuṇṭha','వైకుంఠ కాంతి','वैकुंठ का प्रकाश']];
 var PL={h:['Home','హోమ్','होम'],q:['Nārāyaṇa time','నారాయణ సమయం','नारायण समय'],f:['Hands-free','హ్యాండ్స్-ఫ్రీ','हैंड्स-फ़्री']};
 function nm(x){return T(x[1],x[2],x[3])}
 function bh(k){return BH.filter(function(x){return x[0]===k})[0]}
 function cfg(w){var a=(S.bg101||{})[w]||{};return {p:bh(a.p)?a.p:'now',s:a.s||'own'}}
 function still(){try{return matchMedia('(prefers-reduced-motion:reduce)').matches}catch(e){return false}}
 function light(w){var c=cfg(w);return c.p!=='now'&&c.s==='vai'}

 /* ---- the scene ---- */
 function wheel(c,x,y,w,d,o){return '<i class="wh" style="left:'+x+'%;top:'+y+'%;width:'+w+';opacity:'+o+'"><img src="img/home/gal-wheel.webp" alt="" style="animation-duration:'+d+'s;animation-delay:-'+Math.round(Date.now()/1000%d)+'s'+(c?';animation-direction:reverse':'')+'"></i>'}
 function scene(o,p,s){var b=bh(p),own=s==='own',h='',im=function(f){return '<img class="sk" src="img/home/'+f+'.webp" alt="">'};
  if(own)h='<img class="bl" src="img/bhag/'+p+'-p.webp" alt="">';
  else if(s==='gal')h=im('sky-night')+wheel(0,50,38,'165vmin',300,.5)+wheel(1,10,12,'46vmin',190,.75)+wheel(0,92,70,'52vmin',230,.6);
  else if(s==='mil')h=im('sky-milky')+wheel(0,86,16,'50vmin',210,.7)+wheel(1,8,66,'44vmin',260,.55);
  else if(s==='neb')h=im('sky-nebula')+wheel(1,14,14,'44vmin',220,.6);
  else if(s==='sun')h=im('sky-aditya')+'<i class="ry"></i>';
  else if(s==='sea')h='<i class="se"></i><i class="wv a"></i><i class="wv b"></i><i class="wv c"></i>';
  else if(s==='vai')h='<i class="ry l"></i>';
  o.className=o.className.replace(/\s*(sc101|s1-\w+|lt)\b/g,'')+' sc101 s1-'+s+(s==='vai'?' lt':'');
  o.innerHTML=h+'<div class="st101">'+(own?'<img class="pt" src="img/bhag/'+p+'-p.webp" alt="">'+(b[7]?'<div class="wb">'+wheel(0,16,11,'40%',200,.55)+wheel(1,86,13,'32%',260,.5)+wheel(0,88,62,'30%',230,.42)+'</div>':''):'<i class="ha"></i>')+'<img class="fg" src="img/bhag/'+p+'.webp" alt=""></div><canvas></canvas>';
  o.b1=b;o.s1=s;lay(o);dust(o);return o}
 function lay(o){var w=o.clientWidth,h=o.clientHeight,b=o.b1;if(!w||!h||!b)return;var x=BX[b[0]],tall=h>w*1.2,bw=(x[2]-x[0]),bh1=(x[3]-x[1]),r=x[4],S1=$('.st101',o),f=$('.fg',o),p=$('.pt',o),own=!!p;
  /* ph = height of the painting when the figure is as big as the place allows */
  var mw=w*(own?1:.95),mh=h*(tall?.64:o.hm?.97:.95),ph=Math.min(mw/(bw*r),mh/bh1);if(own&&tall&&ph*r<w&&w/r*bh1<h*.74)ph=w/r;
  var pw=ph*r,fw=pw*bw,fh=ph*bh1,top=tall?Math.max(h*.055,(h*.66-fh)/2+h*.03):o.hm?h*.985-fh:(h-fh)/2,cx=w/2,fx=cx-fw/2,px=fx-x[0]*pw;
  if(own&&pw>=w){px=Math.min(0,Math.max(w-pw,px));fx=px+x[0]*pw}
  f.style.cssText='left:'+fx+'px;top:'+top+'px;width:'+fw+'px;height:'+fh+'px';o.r1=[fx,top,fw,fh];
  if(own){var py=top-x[1]*ph,c='left:'+px+'px;top:'+py+'px;width:'+pw+'px;height:'+ph+'px;',g=[];if(px>1)g.push('linear-gradient(90deg,#0000,#000 14%,#000 86%,#0000)');g.push('linear-gradient('+(py>2?'#0000,#000 9%':'#000,#000 9%')+',#000 78%,#0000)');c+='-webkit-mask-image:'+g.join()+';mask-image:'+g.join()+';-webkit-mask-composite:source-in;mask-composite:intersect';p.style.cssText=c;var q=$('.wb',o);if(q)q.style.cssText='left:'+px+'px;top:'+py+'px;width:'+pw+'px;height:'+ph+'px;-webkit-mask-image:linear-gradient(#000 70%,#0000 84%);mask-image:linear-gradient(#000 70%,#0000 84%)'}
  else{var a=$('.ha',o),z=Math.max(fw,fh*.8)*1.25;a.style.cssText='left:'+(fx+b[4][0]*fw-z/2)+'px;top:'+(top+b[4][1]*fh-z/2)+'px;width:'+z+'px;height:'+z+'px'}
  var cv=$('canvas',o);cv.width=w;cv.height=h}
 /* stars that breathe, petals or sparks that fall: one light canvas, 20 times a second */
 function dust(o){var c=$('canvas',o),g=c.getContext('2d'),k=o.s1,own=k==='own',b=o.b1,star=own?b[7]:!/vai|sea/.test(k),P=[],i,l=0,n=star?64:0,m=own&&!b[7]||/vai|dusk/.test(k)?12:own||k==='gal'?4:k==='sun'?16:0;
  for(i=0;i<n;i++)P.push({x:Math.random(),y:Math.random()*.96,r:.4+Math.random()*1.3,a:Math.random()*6.3,v:.5+Math.random()*1.3,t:0});
  for(i=0;i<m;i++)P.push({x:Math.random(),y:Math.random(),r:3+Math.random()*4,a:Math.random()*6.3,v:.012+Math.random()*.016,t:k==='sun'||own&&b[0]==='venk'?2:1});
  function f(ts){if(!o.isConnected||!c.isConnected)return;if(!still())requestAnimationFrame(f);if(D.hidden||ts-l<48)return;var dt=Math.min(.2,(ts-l)/1000);l=ts;var w=c.width,h=c.height;if(!w||o.offsetParent===null&&getComputedStyle(o).position!=='fixed'&&!o.getClientRects().length)return;g.clearRect(0,0,w,h);
   P.forEach(function(p){p.a+=dt*p.v*(p.t?30:1);if(!p.t){g.globalAlpha=.25+.7*Math.abs(Math.sin(p.a));g.fillStyle='#fff6df';g.beginPath();g.arc(p.x*w,p.y*h,p.r,0,7);g.fill();return}
    if(p.t===2){p.y-=dt*p.v;if(p.y<-.03){p.y=1.02;p.x=Math.random()}g.globalAlpha=.55*Math.min(1,p.y*2)*(.6+.4*Math.sin(p.a));g.fillStyle='#ffd98a';g.beginPath();g.arc((p.x+.02*Math.sin(p.a*.3))*w,p.y*h,p.r*.28,0,7);g.fill();return}
    p.y+=dt*p.v*1.7;if(p.y>1.04){p.y=-.04;p.x=Math.random()}var X=(p.x+.03*Math.sin(p.a*.5))*w,Y=p.y*h;g.save();g.globalAlpha=.75;g.translate(X,Y);g.rotate(p.a*.6);g.scale(1,.55+.4*Math.sin(p.a));g.fillStyle='#f7b3c4';g.beginPath();g.moveTo(0,-p.r);g.quadraticCurveTo(p.r,-p.r*.2,0,p.r);g.quadraticCurveTo(-p.r,-p.r*.2,0,-p.r);g.fill();g.restore()})}
  requestAnimationFrame(f)}
 var rz=0;addEventListener('resize',function(){clearTimeout(rz);rz=setTimeout(function(){all('.sc101').forEach(lay)},120)});

 /* ---- where it is used ---- */
 var HO=null,HK='';
 W.sc101={cfg:cfg,light:light,bh:bh,BH:BH,
  home:function(h){var c=cfg('h');if(!st()||!h||c.p==='now'){HO=null;return false}D.documentElement.setAttribute('data-hp86','');var k=c.p+c.s,o=$('.nv86',h);if(o&&o.k1===k)return true;if(o)o.remove();if(!HO||HK!==k){HO=D.createElement('div');HO.className='nv86';HO.setAttribute('aria-hidden','true');HO.hm=1;HO.k1=k;HK=k;h.insertBefore(HO,h.firstChild);scene(HO,c.p,c.s)}else{h.insertBefore(HO,h.firstChild);lay(HO);dust(HO)}return true},
  pl:function(o){var c=cfg('f'),b=$('.bg',o),x=$('.bg>.sc101',o);o.toggleAttribute('data-bh101',c.p!=='now');o.toggleAttribute('data-lt101',light('f'));if(c.p==='now'){if(x)x.remove();return}if(!x){x=D.createElement('div');b.appendChild(x)}scene(x,c.p,c.s)},
  th:function(){return cfg('f').p==='now'||(S.pc86==='blk')?S.pc86||'sky':light('f')?'ivo':'sky'},
  q:function(s,force){var c=cfg('q'),x=s.x,o=$('.sc101',x);if(force)c={p:force,s:c.p===force?c.s:'own'};x.toggleAttribute('data-bh101',c.p!=='now');x.toggleAttribute('data-lt101',c.p!=='now'&&c.s==='vai');if(c.p==='now'){if(o)o.remove();s.b1=null;return}if(!o){o=D.createElement('div');x.insertBefore(o,$('.nr',x))}scene(o,c.p,c.s);s.b1=o},
  /* the eye moves over Him: k as in FC (w whole, f feet, h hand, u upper, c chest, e eyes, s smile) */
  cam:function(s,k){var o=s.b1;if(!o||!o.r1)return false;var b=o.b1,r=o.r1,z={f:1.75,h:1.5,u:1.3,c:1.55,e:2,s:1.8}[k]||1,t={f:1,h:.34,u:.22,c:.34,e:0,s:.04}[k],L=$('.st101',o),vw=innerWidth,vh=innerHeight,fx=r[0]+(b[4][0]+(b[5][0]-b[4][0])*(t||0))*r[2],fy=r[1]+(b[4][1]+(b[5][1]-b[4][1])*(t||0))*r[3],tx=z===1?0:vw/2-z*fx,ty=z===1?0:vh*.35-z*fy;if(z>1){if(/shesha/.test(b[0]))z=1+(z-1)*.55,tx=vw/2-z*fx,ty=vh*.35-z*fy}
   L.style.transform='translate('+tx.toFixed(1)+'px,'+ty.toFixed(1)+'px) scale('+z+')';var F=function(p){return [Math.max(20,Math.min(vw-20,tx+z*(r[0]+p[0]*r[2]))),Math.min(vh*.72,ty+z*(r[1]+p[1]*r[3]))]};s.ft=F(b[5]);s.fl=b[6]?F(b[6]):null;if(s.fl)s.fl[0]=Math.min(s.fl[0],vw-52);s.k=k;return true}};

 /* ---- choosing ---- */
 var PW='h';
 function sheet(w){if(w)PW=w;var c=cfg(PW),y=0,p=$('#sh56 .pk101')&&$('#sh56 .p');if(p)y=p.scrollTop;
  H.sheet('<div class="b hs75 v88s pk101"><h2>'+T('Picture of the Lord','స్వామి చిత్రం','भगवान का चित्र')+'</h2><div class="sg68 w1">'+Object.keys(PL).map(function(k){return '<button data-m86="bw101:'+k+'" aria-pressed="'+(k===PW)+'">'+T.apply(null,PL[k])+'</button>'}).join('')+'</div>'
   +'<div class="pv1"><div class="in1"></div></div>'
   +(c.p==='now'?'':'<h3>'+T('Behind Him','వెనుక దృశ్యం','उनके पीछे')+'</h3><div class="sk1">'+SK.map(function(x){return '<button data-m86="bs101:'+x[0]+'" aria-pressed="'+(c.s===x[0])+'"><i class="t-'+x[0]+'"'+(x[0]==='own'?' style="background-image:url(img/bhag/'+c.p+'-s.webp)"':'')+'></i><b>'+nm(x)+'</b></button>'}).join('')+'</div>')
   +'<h3>'+T('Which form?','ఏ రూపం?','कौन सा रूप?')+'</h3><div class="fm1"><button data-m86="bp101:now" aria-pressed="'+(c.p==='now')+'"><img src="img/home/'+(PW==='h'?'th-night':'th-wheel')+'.webp" alt=""><b>'+T('As before','ఇంతకు ముందులా','पहले जैसा')+'</b></button>'+BH.map(function(x){return '<button data-m86="bp101:'+x[0]+'" aria-pressed="'+(c.p===x[0])+'"><img loading="lazy" src="img/bhag/'+x[0]+'-s.webp" alt=""><b>'+nm(x)+'</b></button>'}).join('')+'</div>'
   +'<button class="mr66" data-m86="ba101">'+T('Use this in all three places','మూడు చోట్లా ఇదే వాడు','तीनों जगह यही रखें')+'</button><button class="go66" data-m56="x">✓ '+T('Done','సరే','हो गया')+'</button></div>');
  var v=$('#sh56 .in1');if(v){if(c.p==='now')v.innerHTML='<img class="n1" src="img/home/nar-deep-'+(PW==='h'?'night':'wheel')+'.webp" alt="">';else scene(v,c.p,c.s)}p=$('#sh56 .p');if(p)p.scrollTop=y}
 function seen(){sv();var o=$('#pl86');if(o){W.sc101.pl(o);B6.up&&B6.up(1)}var s=W.b674&&W.b674.q&&W.b674.q();if(s&&$('#q74')&&!s.of1){W.sc101.q(s);if(W.b674.cam)W.b674.cam(s,s.k||'w')}if(!o&&!$('#q74')){var y=scrollY;render();scrollTo(0,y)}}
 function set(k,v){var a=S.bg101||(S.bg101={}),c=cfg(PW);c[k]=v;a[PW]=c;seen();sheet();return false}
 A8.bp101=function(v){return set('p',v)};A8.bs101=function(v){return set('s',v)};A8.bw101=function(v){sheet(v);return false};A8.bo101=function(v){sheet(v||'h');return false};
 A8.ba101=function(){var c=cfg(PW);S.bg101={h:c,q:{p:c.p,s:c.s},f:{p:c.p,s:c.s}};seen();sheet();H.say(T('Home, Nārāyaṇa time and hands-free now show this','హోమ్, నారాయణ సమయం, హ్యాండ్స్-ఫ్రీలో ఇదే కనిపిస్తుంది','होम, नारायण समय और हैंड्स-फ़्री में अब यही है'));return false};
 function door(w,t){return '<button class="td100 do101" data-m86="bo101:'+w+'"><i style="background:url(img/bhag/abhaya-s.webp) 50% 12%/cover"></i><span><b>'+T('Picture of the Lord','స్వామి చిత్రం','भगवान का चित्र')+'</b><small>'+T('13 more forms, 8 skies','మరో 13 రూపాలు, 8 నేపథ్యాలు','13 और रूप, 8 पृष्ठभूमि')+'</small></span><u>›</u></button>'}
 new MutationObserver(function(){
  var s=$('#sh56 .s95[data-k=home]'),h;if(s&&!$('.do101',s)&&(h=$('.hd95',s)))h.insertAdjacentHTML('afterend',door('h'));
  h=$('#sh56 [data-m86^="hp:"]');if(h&&!$('#sh56 .do101'))h.parentNode.insertAdjacentHTML('afterend',door('h'));
  s=$('#sh56 .v88s .rw88');if(s&&!$('#sh56 .do101')&&$('#sh56 [data-m86="snd"]'))s.insertAdjacentHTML('beforebegin',door('f'));
  s=$('#app .qp74 .wy');if(s&&!$('#app .do101'))s.insertAdjacentHTML('beforebegin',door('q'));
 }).observe(D.body,{childList:true,subtree:true});

 /* ---- pace: of whatever plays hands-free, and of the words in Narayana time ---- */
 var PC=[.75,.85,1,1.1,1.25,1.5];
 function pace(){return +K9.hf().sp||1}
 function rate(v){var o=pace();K9.hf().sp=v;sv();var a=W.hq74();if(a.i>=0&&a.a){a.q.forEach(function(q,i){if(q.d&&i>=a.i)q.d=q.d*o/v});if(!a.q[a.i].d)a.a.defaultPlaybackRate=a.a.playbackRate=v}}
 function lab(v){return String(v).replace(/^0/,'')+'×'}
 A8.pc101=function(v){var o=$('#pl86'),r=$('.pc101',o||D);if(!o)return false;if(v){rate(+v)}else if(r){r.remove();return false}var h=PC.map(function(x){return '<button data-m86="pc101:'+x+'" aria-pressed="'+(pace()===x)+'">'+lab(x)+'</button>'}).join('');if(!r){r=D.createElement('div');r.className='pc101';r.setAttribute('role','group');r.setAttribute('aria-label',T('Pace','వేగం','गति'));$('.ct .xs',o).before(r)}r.innerHTML=h;var b=$('[data-m86=pc101]',o);if(b)b.textContent=lab(pace());return false};
 var cw=W.cw88;W.cw88=function(o,on){var x=$('.ct .xs',o);if(x&&!$('[data-m86=pc101]',x))x.firstChild.insertAdjacentHTML('afterend','<button data-m86="pc101" aria-label="'+T('Pace','వేగం','गति')+'">'+lab(pace())+'</button>');var c=$('.ct',o);if(c)o.style.setProperty('--ct1',c.offsetHeight+'px');return cw.apply(this,arguments)};
 W.qp101=function(){return +((S.q73||{}).pc)||1};
 A8.qp101=function(v){(S.q73||(S.q73={})).pc=+v;sv();var p=$('#q74 .pp1');if(p)all('button',p).forEach(function(b){b.setAttribute('aria-pressed',b.getAttribute('data-m86')==='qp101:'+v)});else{var y=scrollY;render();scrollTo(0,y)}return false};
 function qp(){return '<div class="co86 pp1"><span>'+T('Pace of the lines','మాటల వేగం','पंक्तियों की गति')+'</span><div class="sg68">'+[[.6,T('Slow','నెమ్మది','धीमी')],[1,T('Normal','మామూలు','सामान्य')],[1.6,T('Quick','వేగం','तेज़')]].map(function(x){return '<button data-m86="qp101:'+x[0]+'" aria-pressed="'+(W.qp101()===x[0])+'">'+x[1]+'</button>'}).join('')+'</div></div>'}
 var aa=A8.aa;A8.aa=function(){var r=aa.apply(this,arguments),p=$('#q74 .tp86');if(p&&!p.hidden&&!$('.pp1',p))p.insertAdjacentHTML('afterbegin',qp());return r};
 Z.pg('qt',function(g){if(!st())return g;g.h=(g.h||'').replace(/(<div class="mn">[\s\S]*?<\/span><\/div>)/,'$1'+qp().replace(/\$/g,'$$$$'));return g});
 var bt=W.bt76;W.bt76=function(a){return bt(a).replace('<button data-m74="qx">','<button data-m86="bo101:q"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="4"/><path d="M5 17l5-5 3.500 3.500L16 13l4 4"/><circle cx="15.500" cy="8.500" r="1.300"/></svg><span>'+T('Picture','చిత్రం','चित्र')+'</span></button><button data-m74="qx">')};

 /* ---- one quiet button on Home: on, and off ---- */
 var IH='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 14v-2a8 8 0 0116 0v2"/><rect x="3" y="13.500" width="4.500" height="7" rx="2"/><rect x="16.500" y="13.500" width="4.500" height="7" rx="2"/></svg>',IS='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6.500" y="6.500" width="11" height="11" rx="2"/></svg>';
 function quick(){var h=$('#h36 .h55'),b=h&&$('.qk101',h);if(!h||!st()||S.qk101===0){if(b)b.remove();return}var on=W.hq74().i>=0;if(!b){b=D.createElement('button');b.className='qk101';b.setAttribute('data-m86','qk101');h.appendChild(b)}var k=on+S.lang;if(b.k1!==k){b.k1=k;b.innerHTML=on?IS:IH;b.classList.toggle('on',on);b.setAttribute('aria-label',on?T('Stop hands-free','హ్యాండ్స్-ఫ్రీ ఆపు','हैंड्स-फ़्री रोकें'):T('Hands-free and Nārāyaṇa time','హ్యాండ్స్-ఫ్రీ, నారాయణ సమయం','हैंड्स-फ़्री और नारायण समय'))}}
 A8.qk101=function(v){var a=W.hq74();if(v==='hide'){S.qk101=0;sv();H.shut();render();H.say(T('Hidden. Settings › Home brings it back.','దాచాం. సెట్టింగ్‌లు › హోమ్‌లో తిరిగి తెచ్చుకోవచ్చు.','छिपा दिया। सेटिंग › होम से वापस लाएँ।'));return false}
  if(v==='show'){S.qk101=1;sv();render();var w=$('#sh56 .qs101');if(w)w.remove();return false}
  if(a.i>=0){a.end(0);H.say(T('Stopped. “Go on” continues from here.','ఆపాం. “కొనసాగించు” ఇక్కడి నుండి మొదలవుతుంది.','रोक दिया। “जारी रखें” यहीं से शुरू होगा।'));return false}
  var r=B6.res(K9.two()?K9.slot():'');
  H.sheet('<div class="b hs75 v88s qk1"><h2>'+T('Begin with one touch','ఒక్క తాకుతో మొదలు','एक स्पर्श से शुरू')+'</h2><button class="bg1 a" data-m86="'+(r?'go:res':'go')+'">'+IH+'<span><b>'+T('Hands-free','హ్యాండ్స్-ఫ్రీ','हैंड्स-फ़्री')+'</b><small>'+(r?T('Go on from where it stopped','ఆగిన చోటి నుండి','जहाँ रुका था वहीं से'):T('My list, one after another','నా జాబితా, వరుసగా','मेरी सूची, क्रम से'))+'</small></span></button><button class="bg1 b" data-m73="qg"><img src="art/sty/sym/pad.webp" alt=""><span><b>'+T('Nārāyaṇa time','నారాయణ సమయం','नारायण समय')+'</b><small>'+((S.q73||{}).m||5)+' '+T('quiet minutes','ప్రశాంత నిమిషాలు','शांत मिनट')+'</small></span></button><p class="nt67">'+T('While it plays, the same button on Home stops it.','వస్తున్నప్పుడు, హోమ్‌లోని ఇదే బటన్ దాన్ని ఆపుతుంది.','चलते समय होम का यही बटन उसे रोकता है।')+'</p><button class="mr66" data-m86="qk101:hide">'+T('Hide this button','ఈ బటన్ దాచు','यह बटन छिपाएँ')+'</button></div>');return false};
 D.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('#sh56 .qk1 .b'))setTimeout(function(){if($('#q74')&&$('#sh56'))H.shut()},30)});
 new MutationObserver(function(){var s=$('#sh56 .s95[data-k=home]');if(s&&S.qk101===0&&!$('.qs101',s)){var h=$('.hd95',s);if(h)h.insertAdjacentHTML('afterend','<button class="mr66 qs101" data-m86="qk101:show">🎧 '+T('Show the hands-free button on Home','హోమ్‌లో హ్యాండ్స్-ఫ్రీ బటన్ చూపు','होम पर हैंड्स-फ़्री बटन दिखाएँ')+'</button>')}}).observe(D.body,{childList:true,subtree:true});
 var l0=W.late73;W.late73=function(){l0.apply(this,arguments);try{quick()}catch(e){console.log('b701',e)}};setInterval(function(){if(!D.hidden&&$('#h36 .h55'))quick()},900);
 try{render()}catch(e){console.log('b701',e)}
})();
