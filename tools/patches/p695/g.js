/* b695: settings that open where they are seen, a simple You (Mine | Settings), a new "where am I, where to go" for the chant, a light pranam.
   A8.st('home') opens the settings of one part: the page itself stays in view above and changes at once. Rows are taken from the old You (yo68), so nothing is lost or written twice. */
(function(){
 var W=window,H=W.x56,Z=W.x67,K9=W.b669,A8=W.act86,O=W.b88,D=document;if(!H||!Z||!A8||!O||!W.yo68)return;
 var T=t34,st=Z.st,root=D.documentElement,$=function(q,o){return (o||D).querySelector(q)},all=function(q,o){return [].slice.call((o||D).querySelectorAll(q))},SY='art/sty/sym/';
 var G=[['home','dip',['Home','హోమ్','होम'],['Picture, title, colours','చిత్రం, శీర్షిక, రంగులు','चित्र, शीर्षक, रंग']],
  ['sad','lot',['Daily sadhana','నిత్య సాధన','नित्य साधना'],['What is in it, how it looks','ఏవి, ఎలా కనిపించాలి','क्या हो, कैसा दिखे']],
  ['today','fea',['Today','ఈరోజు','आज'],['Big or small boxes, light','పెద్ద, చిన్న పెట్టెలు, వెలుగు','बड़े, छोटे खाने, रोशनी']],
  ['chant','sha',['Chanting','పఠనం','पाठ'],['Words, meaning, picture','మాటలు, అర్థం, చిత్రం','शब्द, अर्थ, चित्र']],
  ['learn','gra',['Learning','నేర్చుకోవడం','सीखना'],['Verses a day, reminders','రోజుకు శ్లోకాలు, గుర్తుచేత','रोज़ के श्लोक, रिमाइंडर']],
  ['lang','om',['Language and size','భాష, సైజు','भाषा और आकार'],['Language, letters, text size','భాష, అక్షరాలు, సైజు','भाषा, लिपि, आकार']],
  ['col','fea',['Colours','రంగులు','रंग'],['Colours of the whole app','యాప్ అంతటి రంగులు','पूरे ऐप के रंग']],
  ['safe','kum',['Keep it safe','భద్రంగా ఉంచు','सुरक्षित रखें'],['Back up, new phone, offline','బ్యాకప్, కొత్త ఫోన్','बैकअप, नया फ़ोन']]];
 var G2=[['help','pad',['Help and privacy','సహాయం, గోప్యత','सहायता और गोपनीयता']],['own','cak',['For me · only you see this','నా కోసం · మీకు మాత్రమే','मेरे लिए · केवल आप']]];
 function L(a){return T(a[0],a[1],a[2])}
 function G1(k){return G.concat(G2).filter(function(x){return x[0]===k})[0]||['page','lot',['This page','ఈ పేజీ','यह पेज']]}
 /* every row of the old You, sorted by what it changes */
 var RX=[['lang',/m68="(ln|sc):|data-act="fs"|m71="tr:/],['chant',/m69="(mp|ae):|m71="hm:/],['sad',/m86="od"|m69="p2:|m54="s:(pl|jp|hf|mn)"|m70="cs:|m66="ms:/],['today',/m68="po:/],['col',/m67="hs:|m70="pearl|m71="sty:/],['home',/m75="hs"|m84="mc:|m67="lay:|m68="tt:|m70="tc:|m73="(mv|go):/],['learn',/data-act="(pace|level)"/]];
 function rows(k){var F=S.fd68,o,d=D.createElement('div'),R=[];S.fd68={sad:1,prac:1,safe:1,help:1,own:1,look:1,o75:''};try{d.innerHTML=W.yo68()}catch(e){console.log('b695',e)}S.fd68=F;
  all('.gp68',d).forEach(function(s){var g=$('.gh',s),n=g?g.getAttribute('data-m68').slice(3):'',b=g&&g.nextElementSibling;if(!b)return;[].slice.call(b.children).forEach(function(r){if(r.matches('h3,h4,.as71 h3'))return;var h=r.outerHTML,c='';RX.some(function(x){if(x[1].test(h)){c=x[0];return true}});if(!c)c={prac:'learn',safe:'safe',help:'help',own:'own',look:'col',sad:'sad'}[n]||'col';if(c==='sad'&&O.v('ds')!=='old'&&/m70="cs:|m66="ms:/.test(h))return;if(c===k)R.push([h.replace(/data-m73="go:/g,'data-m86="g95:').replace(/data-act="(pace|level|fs)" data-v="([^"]*)"/g,'data-m86="a95:$1:$2"'),r])})});return R}
 var NC=[['1','Pearl','ముత్యం','मोती'],['2','Moonlight','వెన్నెల','चाँदनी'],['3','Lotus','తామర','कमल'],['4','Srirangam night','శ్రీరంగం రాత్రి','श्रीरंगम रात']];
 function htm(k){var R=rows(k).map(function(x){return x[0]}),q=function(re){return R.filter(function(h){return re.test(h)}).join('')},nq=function(re){return R.filter(function(h){return !re.test(h)}).join('')};
  if(k==='home')return O.opt('top')+q(/m84|m68="tt|m70="tc/)+nq(/m84|m68="tt|m70="tc/);
  if(k==='sad')return q(/m54="s:pl"/)+(O.v('ds')==='old'?'':O.opt('ds')+O.opt('sh'))+q(/m86="od"/)+nq(/m54="s:pl"|m86="od"/);
  if(k==='today')return O.opt('tv')+O.opt('lt')+R.join('');
  if(k==='chant')return sample()+O.opt('cw')+O.opt('wd')+O.opt('mn')+R.join('');
  if(k==='col')return '<div class="c95">'+NC.map(function(x){return '<button data-m67="hs:'+x[0]+'" aria-pressed="'+(String(st())===x[0])+'" class="n'+x[0]+'"><i></i><b>'+T(x[1],x[2],x[3])+'</b></button>'}).join('')+'</div>'+nq(/m67="hs:/);
  if(k==='page')return rows('lang').slice(0,3).map(function(x){return x[0]}).join('')+($('#app .hd54 .vb67')?'<button class="ln68" data-m67="vw"><i>▦</i><span><b>'+T('Tiles, pictures or list','పెట్టెలు, చిత్రాలు, జాబితా','टाइल, चित्र या सूची')+'</b><small>'+T('Touch to see the next one','తదుపరిది చూడటానికి తాకండి','अगला देखने के लिए छुएँ')+'</small></span><u>↻</u></button>':'');
  return R.join('')}
 function sample(){var w=O.v('wd'),c=O.v('cw'),m=O.v('mn')!=='0',te=(S.main||'sa')==='te',hi=te?['విశ్వం విష్ణుర్వషట్కారో','భూతభవ్యభవత్ప్రభుః']:(S.main==='en'?['Vishvam Vishnur Vashatkaro','Bhutabhavyabhavatprabhuh']:['विश्वं विष्णुर्वषट्कारो','भूतभव्यभवत्प्रभुः']),lo=te?['విశ్-వం విష్-ణుర్ వ-షట్-కా-రో','భూ-త-భవ్-య-భ-వత్-ప్ర-భుః']:(S.main==='en'?['Vish-vam Vish-nur Va-shat-ka-ro','Bhu-ta-bhav-ya-bha-vat-pra-bhuh']:['विश्-वं विष्-णुर् व-षट्-का-रो','भू-त-भव्-य-भ-वत्-प्र-भुः']);
  return '<div class="sm95 notr"><small>'+T('This is how it will look','ఇలా కనిపిస్తుంది','ऐसा दिखेगा')+'</small>'+(c==='only'?'<img src="img/home/nar-ivory.webp" alt="">':hi.map(function(x,i){return c==='line'&&i?'':'<p>'+(w!=='r'?'<b>'+x+'</b>':'')+(w!=='v'?'<span>'+lo[i]+'</span>':'')+'</p>'}).join('')+(m?'<em>'+T('The whole universe is He.','విశ్వమంతా ఆయనే.','पूरा विश्व वही हैं।')+'</em>':''))+'</div>'}
 var CUR='',FR='',LV=0,PG={home:1,sad:1,today:1,col:1},BK=null,TOP=0;
 function aim(k){if(!PG[k])return;var e=k==='sad'?$('#app .g89,#app .ms69'):k==='today'?$('#app .t88,#app .tp67'):null,y=e?e.getBoundingClientRect().top+scrollY-14:0;scrollTo(0,Math.max(0,y))}
 function goPage(k){if(W.x54&&W.x54.sec&&W.x54.sec())H.sec('');OWNP=null;HMS='';panel='';view='home';HT='today';LP='';render(1);W.u76.tap('data-m67',k==='today'?'tb:to':'tb:me')}
 function draw(k,keep){var x=G1(k),y=0,p=$('#sh56 .p');if(keep&&p)y=p.scrollTop;CUR=k;
  H.sheet('<div class="b hs75 v88s s95" data-k="'+k+'"><div class="hd95">'+(FR==='me'?'<button class="bk" data-m86="st:-back">‹ '+T('Settings','సెట్టింగ్‌లు','सेटिंग')+'</button>':'')+'<h2>'+L(x[2])+'</h2></div>'+(PG[k]?'<p>'+T('Every touch shows above at once.','ప్రతి మార్పు పైన వెంటనే కనిపిస్తుంది.','हर बदलाव ऊपर तुरंत दिखता है।')+'</p>':'')+htm(k)+(FR==='me'?'':'<button class="mr66" data-m86="st:-all">⚙ '+T('All settings','అన్ని సెట్టింగ్‌లు','सभी सेटिंग')+' ›</button>')+'<button class="go66" data-m86="st:-done">✓ '+T('Done','సరే','हो गया')+'</button></div>');
  $('#sh56').classList.toggle('lv95',!!PG[k]);root.classList.toggle('lv95on',!!PG[k]);p=$('#sh56 .p');if(p)p.scrollTop=y;root.toggleAttribute('data-tc86',false)}
 function close(){LV=1;H.shut();root.classList.remove('lv95on');CUR='';LV=0}
 function back(){close();OWNP=null;HMS='';panel='';if(W.x54&&W.x54.sec&&W.x54.sec())H.sec('');view='home';HT='me';LP='';YT='s';render(1);scrollTo(0,TOP)}
 A8.st=function(k){pill(0);
  if(k==='-back'||k==='-done'){if(FR==='me')back();else close();return false}
  if(k==='-all'){close();FR='me';TOP=0;back();return false}
  var me=view==='home'&&HT==='me'&&!OWNP&&!HMS;FR=me?'me':'';if(me)TOP=scrollY;
  if(PG[k]){if(me||!$('#h36'))goPage(k);else if(k==='today'&&!$('#app .t88')||k==='sad'&&!$('#app .g89,#app .ms69'))goPage(k)}
  draw(k);aim(k);setTimeout(function(){if(CUR===k)aim(k)},140);return false};
 A8.g95=function(v){S.gl73=+v;sv();render();return false};
 A8.a95=function(a,p){p=p||[];var v=String(a).split(':');if(v.length<2)v=[a,p[2]];W.x51.X.act(v[0],v[1]);return false};
 A8.s8=(function(o){return function(k){var m={sv:'sad',tv:'today',top:'home'}[k];if(m&&st())return A8.st(m);return o.apply(this,arguments)}})(A8.s8);
 var f75=W.fd75;W.fd75=function(k){if(!st())return f75(k);var m={hm:'home',lg:'lang',lk:'col',prac:'learn',sad:'sad',safe:'safe',help:'help',own:'own'}[k];if(!m)return f75(k);FR='me';YT='s';setTimeout(function(){A8.st(m)},30);return 1};
 /* after a touch in a sheet: show it again with the new state, at the same place */
 W.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('#sh56 .s95 button');if(!b){if(e.target.closest&&e.target.closest('nav.htabs,.nv50'))pill(0);return}
  if(/^st:/.test(b.getAttribute('data-m86')||''))return;if(b.matches('.x')){return}
  var k=CUR,y=$('#sh56 .p')?$('#sh56 .p').scrollTop:0,row=b.matches('.ln68')&&b.getAttribute('data-m67')!=='vw'&&b.getAttribute('data-m70')!=='pearl'||b.getAttribute('data-m86')==='tc1';
  if(row){BK=k;var f=FR;LV=1;setTimeout(function(){if($('#sh56 .s95')){H.shut()}root.classList.remove('lv95on');CUR='';LV=0;BK=[k,f];pill(1)},90);return}
  LV=1;setTimeout(function(){LV=0;if(!CUR||CUR!==k)return;var p=$('#sh56 .s95');if(!p&&$('#sh56')&&!/^go:/.test(b.getAttribute('data-m73')||''))return;if(PG[k]&&HT!=='today'&&FR==='me')goPage(k);draw(k,1);var q=$('#sh56 .p');if(q)q.scrollTop=y;aim(k)},70)},true);
 W.addEventListener('click',function(e){if(CUR&&e.target.closest&&(e.target.closest('#sh56 .x')||e.target.id==='sh56')){e.preventDefault();e.stopImmediatePropagation();A8.st('-done')}},true);
 function pill(on){var o=$('#bk95');if(o)o.remove();if(!on||!BK)return;o=D.createElement('button');o.id='bk95';o.className='notr';o.innerHTML='‹ '+T('Back to settings','సెట్టింగ్‌లకు','सेटिंग पर वापस');o.onclick=function(){var b=BK;BK=null;pill(0);H.shut();if(b[1]==='me'){FR='me';YT='s';OWNP=null;HMS='';panel='';LP='';if(W.x54.sec())H.sec('');view='home';HT='me';render(1)}A8.st(b[0])};D.body.appendChild(o)}
 /* ---- You: two halves ---- */
 var YT='m';A8.yt=function(v){YT=v;render();scrollTo(0,0);return false};
 var y0=W.yo68,BUSY=0;W.yo68=function(){var h=y0();if(!st()||S.fd68&&S.fd68.look===1&&S.fd68.own===1&&S.fd68.safe===1)return h;var d=D.createElement('div');d.innerHTML=h;var y=$('.yo68',d);if(!y)return h;
  var seg='<div class="sg95" role="tablist"><button role="tab" data-m86="yt:m" aria-selected="'+(YT==='m')+'"><img src="'+SY+'lot.webp" alt="">'+T('Mine','నావి','मेरा')+'</button><button role="tab" data-m86="yt:s" aria-selected="'+(YT==='s')+'"><i>⚙</i>'+T('Settings','సెట్టింగ్‌లు','सेटिंग')+'</button></div>';
  all('.gp68,.yz86',y).forEach(function(x){x.remove()});
  if(YT==='s'){y.innerHTML=seg+'<p class="in95">'+T('Touch what you want to change. You see it at once.','ఏది మార్చాలో తాకండి. వెంటనే కనిపిస్తుంది.','जो बदलना है उसे छुएँ। तुरंत दिखेगा।')+'</p><div class="gd95">'+G.map(function(x){return '<button data-m86="st:'+x[0]+'" class="k-'+x[0]+'"><img src="'+SY+x[1]+'.webp" alt=""><b>'+L(x[2])+'</b><small>'+L(x[3])+'</small></button>'}).join('')+'</div><div class="ls95"><button data-m86="tc1"><i>👆</i><b>'+T('Touch Home to change it','హోమ్‌ను తాకి మార్చండి','होम को छूकर बदलें')+'</b><u>›</u></button><button data-m86="f9:again"><i>🪷</i><b>'+T('What opens first','మొదట ఏది తెరవాలి','पहले क्या खुले')+'</b><u>›</u></button><button data-m54="s:az"><i>☰</i><b>'+T('Every setting by name','పేరుతో అన్ని సెట్టింగ్‌లు','नाम से हर सेटिंग')+'</b><u>›</u></button>'+G2.filter(function(x){return x[0]!=='own'||OWN}).map(function(x){return '<button data-m86="st:'+x[0]+'"><i><img src="'+SY+x[1]+'.webp" alt=""></i><b>'+L(x[2])+'</b><u>›</u></button>'}).join('')+'</div>'}
  else y.insertAdjacentHTML('afterbegin',seg);
  return d.innerHTML};
 /* ---- one button for the settings of a page, in its header ---- */
 function gear(k){return '<button class="gr95" data-m86="st:'+k+'" aria-label="'+T('Change this page','ఈ పేజీని మార్చు','यह पेज बदलें')+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.3"/><circle cx="9" cy="17" r="2.3"/></svg></button>'}
 /* ---- where am I, where to go: the chant ---- */
 var MP='';
 var PN={open:['Opening','ప్రారంభం','आरंभ'],dial:['Question','ప్రశ్న','प्रश्न'],nyasa:['Nyāsa','న్యాసం','न्यास'],dhy:['Dhyānam','ధ్యానం','ध्यानम्'],v108:['1000 names','వేయి నామాలు','सहस्रनाम'],phala:['Phala śruti','ఫలశ్రుతి','फलश्रुति'],end:['Ending','ముగింపు','समापन']};
 function keys(s){return FULL?Object.keys(FULL).filter(function(x){return x.split(':')[0]===s}):[]}
 function map(){if(!FULL||!FCA)return '';var I=FCA.k?FCA.k.split(':'):['v108','1'],s=MP||I[0],K=keys(s),rp=!!FCA.rng&&FCA.rng.a===FCA.rng.b,pt=!rp&&(S.fcsc==='p');if(!K.length)K=keys(s=I[0]);
  return '<div class="mp95"><h3>'+T('Where to chant','ఎక్కడ పఠించాలి','कहाँ पाठ करें')+'<button class="x" data-act="fcds" data-v="" aria-label="'+T('Close','మూసివేయి','बंद करें')+'">✕</button></h3><div class="pt" role="group">'+Object.keys(PN).filter(function(z){return keys(z).length}).map(function(z){return '<button data-m86="mp:s.'+z+'" aria-pressed="'+(z===s)+'" class="'+(z===I[0]?'now':'')+'">'+L(PN[z])+'</button>'}).join('')+'</div><p>'+T('Touch a verse. The chant goes there.','శ్లోకం తాకండి. పఠనం అక్కడికి వెళ్తుంది.','श्लोक छुएँ। पाठ वहीं जाएगा।')+'</p><div class="vs" id="vs95">'+K.map(function(z,i){var n=z.split(':')[1];return '<button data-m86="mp:v.'+z.replace(':','_')+'" class="'+(z===FCA.k?'now':'')+'"'+(z===FCA.k?' aria-current="true"':'')+'>'+(n==='om'?'ॐ':n)+'</button>'}).join('')+'</div><h4>'+T('Then','తర్వాత','फिर')+'</h4><div class="md">'+[['w',T('Go on to the end','చివరి వరకు','अंत तक')],['p',T('Stop after this part','ఈ భాగం తర్వాత ఆపు','इस भाग के बाद रुकें')],['r',T('Repeat this verse','ఈ శ్లోకం మళ్ళీ మళ్ళీ','यही श्लोक दोहराएँ')]].map(function(z){var on=z[0]==='r'?rp:z[0]==='p'?pt:!rp&&!pt;return '<button data-m86="mp:m.'+z[0]+'" aria-pressed="'+on+'">'+z[1]+'</button>'}).join('')+'</div>'+(rp?'<h4>'+T('How many times','ఎన్ని సార్లు','कितनी बार')+'</h4><div class="md n">'+[3,5,11,99].map(function(n){return '<button data-m86="mp:n.'+n+'" aria-pressed="'+(FCA.rng.n===n)+'">'+(n===99?T('Until I stop','ఆపే వరకు','रोकने तक'):n+'×')+'</button>'}).join('')+'</div>':'')+'</div>'}
 A8.mp=function(v){var i=v.indexOf('.'),a=v.slice(0,i),b=v.slice(i+1).replace('_',':');
  if(a==='s'){MP=b;put(1);return false}
  if(a==='v'){var rp=FCA.rng&&FCA.rng.a===FCA.rng.b?FCA.rng.n:0,was=!!FCA.k;if(!was){S.fcsc=S.fcsc||'w';FCOV=true;FCA={k:'',all:true,whole:true,keys:fcWholeKeys(''),pz:false,part:''}}FCA.rng=rp?{a:b,b:b,n:rp,i:0}:null;FCA.part=b.split(':')[0];FCA.hold=false;if(!FCA.keys||!FCA.keys.length)FCA.keys=fcWholeKeys('');FCA.whole=true;if(!fcEl)fcPlay2(b,'init');fcOnePlay(b);MP='';FCDS='';render();return false}
  if(a==='m'){if(b==='r')FCA.rng={a:FCA.k,b:FCA.k,n:3,i:0};else{FCA.rng=null;S.fcsc=b;FCA.part=b==='p'&&FCA.k?FCA.k.split(':')[0]:''}sv();put(1);return false}
  if(a==='n'){if(FCA.rng){FCA.rng.n=+b;FCA.rng.i=0}put(1);return false}};
 function put(f){var s=$('.fnd-sh');if(!s||typeof FCDS==='undefined'||FCDS!=='map'){if(!f)MP='';return}if($('.mp95',s)&&!f)return;var h=map();if(!h)return;s.innerHTML=h;s.classList.add('sh95');var v=$('#vs95'),n=v&&($('.now',v));if(n)v.scrollTop=n.offsetTop-v.offsetTop-v.clientHeight/2+24}
 /* ---- small things put on the page after each drawing ---- */
 var M=$('meta[name=theme-color]'),WT=0;
 function fix(){WT=0;if(!st())return;
  var t=$('#app .t88');if(t&&!$('.th95',t)&&$('#app .tb68')&&S.lay67==='t'){var n=new Date();t.insertAdjacentHTML('afterbegin','<div class="th95"><span><h2>'+T('Today with Him','ఈరోజు ఆయనతో','आज उनके साथ')+'</h2><small>'+n.toLocaleDateString(S.lang==='te'?'te-IN':S.lang==='hi'?'hi-IN':'en-AU',{weekday:'long',day:'numeric',month:'long'})+'</small></span>'+gear('today')+'</div>')}
  var d=$('#app .g89 .dt89');if(d&&!d.dataset.g95){d.dataset.g95=1;d.setAttribute('data-m86','st:sad');d.innerHTML=gear('').replace(/<\/?button[^>]*>/g,'')}
  all('#app .hd54').forEach(function(h){if($('.gr95',h))return;var e=$('[data-m67="lang"]',h);if(!e||!e.getClientRects().length)return;e.insertAdjacentHTML('beforebegin',gear(/^(ch|hf)$/.test(W.x54.sec&&W.x54.sec()||'')?'chant':'page'))});
  var f=$('#app .fth');if(f&&f.getClientRects().length&&!$('.gr95',f)&&HT!=='me'){var hh=$('.hh70',f);if(hh)hh.insertAdjacentHTML('beforebegin',gear(HT==='prac'?'learn':'page'))}
  var b=$('#ssbox');if(b)b.toggleAttribute('data-h95',YT!=='s');var y=$('#app .yo68 .in95');if(y&&b&&b.nextElementSibling!==y&&!y.parentNode.contains(b)){}
  var pw=$('#app .prw');if(pw&&!$('.pg95',pw))pw.insertAdjacentHTML('afterbegin','<img class="pg95" src="img/story/ramanuja.jpg" alt="Śrī Rāmānuja">');
  put();
  if(M){var c=$('#f94')||$('#app .prw')?'#fbf3df':'';if(c){if(M.getAttribute('content')!==c){if(!M.dataset.o)M.dataset.o=M.getAttribute('content');M.setAttribute('content',c)}}else if(/^#(0f6b6b|fbf3df)$/i.test(M.getAttribute('content')))M.setAttribute('content','#13152f')}
  if(!$('#sh56')&&root.classList.contains('lv95on')&&!LV){root.classList.remove('lv95on');if(CUR){CUR='';if(FR==='me')back()}}}
 new MutationObserver(function(){if(!WT){WT=1;requestAnimationFrame(fix)}}).observe(D.body,{childList:true,subtree:true});fix();
 W.b695={draw:draw,rows:rows,G:G};
 try{render()}catch(e){console.log('b695',e)}
})();
