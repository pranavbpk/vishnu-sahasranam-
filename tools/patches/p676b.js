(function(){
 var W=window,H=W.x56,Y=W.x51,Q=W.x54,Z=W.x67,K9=W.b669,D=document,h7=W.h674;if(!W.u76)return;var T=t34,st=Z.st,s6=Z.s6,esc=Y.esc,L3=Z.L3,dt=Z.dt,$=h7.$,all=h7.all,el=h7.el,R=h7.R,X=Y.X,I=W.u76.I;

 /* ================= a colour for each part of the app ================= */
 var CO={b:'st sk rm sf',p:'pa ch dc v pt',g:'jp',s:'dp mn sn md pl ac ts',t:'sw hf',r:'sa',o:'ka mh ds',k:'dd gp',y:'bk jo rh',i:'qt fv'},PG={};Object.keys(CO).forEach(function(c){CO[c].split(' ').forEach(function(k){PG[k]=c})});
 function off(k){return !!(S.hd75||{})[k]}
 function sec76(){var s=Q.sec();return s?PG[s]||'i':HT==='prac'?'b':HT==='me'?'i':''}
 function pre(){var de=D.documentElement,k=st()&&!off('col')?sec76():'';if(k)de.setAttribute('data-pg76',k);else de.removeAttribute('data-pg76')}
 var rn=render;render=function(){try{pre()}catch(e){}return rn.apply(this,arguments)};

 /* ================= what was done, in a few words, inside the same box ================= */
 function dv(){var d=(S.dayv||{})[tdy()]||{},u=function(a){return (a||[]).filter(function(x,i,A){return A.indexOf(x)===i}).sort(function(p,q){return p-q})},l=u(d.l),r=u((d.r||[]).concat(d.k||[])).filter(function(n){return l.indexOf(n)<0});return {l:l,r:r}}
 var MN=function(n){return n+' '+T('min','నిమి.','मिनट')};
 W.did76=function(id){var d,n;if(id==='l'){d=dv();var few=function(a){return a.length>3?a.length+' '+T('verses','శ్లోకాలు','श्लोक'):a.join(', ')};return [d.l.length?T('Learned ','నేర్చినవి ','सीखे ')+few(d.l):'',d.r.length?T('Revised ','రివిజన్ ','दोहराए ')+few(d.r):''].filter(Boolean).join(' · ')}
  if(id==='j'){n=(S.jp65||{d:{}}).d[tdy()]||0;return n>=108?Math.floor(n/108)+' '+T(n<216?'mala':'malas','మాల','माला'):n?n+' '+T('names','నామాలు','नाम'):''}
  if(id==='q'){n=((S.q73||{}).d||{})[tdy()];return n?MN(n):''}if(id==='s'&&typeof swMin==='function'){n=swMin(tdy());return n?MN(n):''}
  if(id==='c'){try{n=W.dq62().l.length;return n?n+' '+T(n>1?'stotras':'stotra','స్తోత్రాలు','स्तोत्र'):''}catch(e){}}return ''};
 function nxN(){try{var a=mkList().filter(function(x){return !x.r}).map(function(x){return V[x.i].n});return a[0]||0}catch(e){return 0}}
 W.nx76=function(){var n=nxN();return n?T('Learn one more: verse ','ఇంకొకటి నేర్చుకోండి: శ్లోకం ','एक और सीखें: श्लोक ')+n:T('Open practice','సాధన తెరవండి','अभ्यास खोलें')};
 W.dl76=function(){var d=dv(),c=function(a,k){return a.map(function(n){return '<button class="'+k+'" data-act="mvopen" data-v="'+n+'">'+n+'</button>'}).join('')};return d.l.length||d.r.length?'<div class="vd76">'+(d.l.length?'<span>'+T('Learned','నేర్చినవి','सीखे')+'</span>'+c(d.l,'l'):'')+(d.r.length?'<span>'+T('Revised','రివిజన్','दोहराए')+'</span>'+c(d.r,'r'):'')+'</div>':''};

 /* ================= My sadhana: the chosen part of the day is plain to see ================= */
 var BL=[['Today’s flowers are at His feet.','నేటి పూలు ఆయన పాదాల వద్ద ఉన్నాయి.','आज के फूल उनके चरणों में हैं।'],['A small service, done with love. He keeps it.','ప్రేమతో చేసిన చిన్న సేవ. ఆయన దాచుకుంటారు.','प्रेम से की छोटी सेवा। वे इसे सँजोते हैं।'],['Your guru would smile today.','ఈరోజు మీ గురువు చిరునవ్వు నవ్వుతారు.','आज आपके गुरु मुस्कुराएँगे।'],['All of it is His. Rest now.','అంతా ఆయనదే. ఇక విశ్రాంతి తీసుకోండి.','सब उनका है। अब विश्राम करें।']];
 var sa=W.sa69;W.sa69=function(h){var o=sa(h);if(!st())return o;var b=el(o),s=$('.ms69',b),L=$('.dy75',b);if(!s)return o;var sl='';if(L){var x=$('[aria-selected=true]',L);if(x){sl=x.getAttribute('data-m69').slice(3);$('b',x).insertAdjacentHTML('afterbegin','<i class="sl76"></i>')}all('[role=tab],button',L).forEach(function(z){z.classList.add('k76')})}
  var A=K9.view69(sl);if(A.length&&A.every(function(y){return K9.dn(y,sl)})){var g=$('.gd75',s),dd=pd(tdy());if(g)g.insertAdjacentHTML('beforebegin','<p class="bl76"><img src="art/sty/sym/lot.webp" alt="">'+L3(BL[(dd.getDate()+(sl==='e'?1:0))%BL.length])+'</p>')}return b.innerHTML};

 /* ================= petals over the picture on top ================= */
 function petal(){var h=$('#h36 .h55'),p=$('.fs76',h||D);if(!h||off('fl')||h7.still()){if(p)p.remove();return}if(p)return;var t=-(Date.now()/1000%60),o='',i,K=['pt','pt','lot','pt','tul','pt','bud','pt','pt','lot','pt','pt','pt','tul'];for(i=0;i<K.length;i++)o+='<i class="'+K[i]+'" style="left:'+((i*37+6)%96)+'%;--d:'+(11+i*5%8)+'s;--l:'+(t-i*2.3).toFixed(1)+'s;--w:'+((i%2?1:-1)*(14+i*7%30))+'px;--z:'+(.62+i%4*.16).toFixed(2)+'">'+(K[i]==='pt'?'':'<img src="art/sty/sym/'+K[i]+'.webp" alt="">')+'</i>';h.insertAdjacentHTML('beforeend','<div class="fs76" aria-hidden="true">'+o+'</div>')}

 /* ================= words of praise, the way our acharyas speak. Drafts for Swamy ================= */
 var PR={
  d:[[['Today is complete','ఈరోజు పూర్తయింది','आज पूरा हुआ'],['Periyāḻvār made one garland a day for the Lord. Today you gave Him yours.','పెరియాళ్వారు రోజూ భగవంతునికి ఒక మాల కట్టారు. ఈరోజు మీ మాల ఇచ్చారు.','पेरियाळ्वार रोज़ भगवान के लिए एक माला बनाते थे। आज आपने अपनी माला दी।']],
     [['Today is complete','ఈరోజు పూర్తయింది','आज पूरा हुआ'],['Our teachers say: He does not count how much. He sees with what love.','మన ఆచార్యులు అంటారు: ఎంత అని ఆయన లెక్కించరు. ఎంత ప్రేమతో అని చూస్తారు.','हमारे आचार्य कहते हैं: वे कितना नहीं गिनते। कितने प्रेम से, यह देखते हैं।']],
     [['Today is complete','ఈరోజు పూర్తయింది','आज पूरा हुआ'],['He gave the time, the voice and the wish to chant. Offer it back to Him.','సమయం, గొంతు, పఠించాలనే కోరిక ఆయనే ఇచ్చారు. తిరిగి ఆయనకే సమర్పించండి.','समय, स्वर और पाठ की इच्छा उन्होंने ही दी। उन्हीं को अर्पित करें।']]],
  3:[['Three days together','వరుసగా మూడు రోజులు','लगातार तीन दिन'],['A lamp is lit. Shelter it with your hands, a little each day.','దీపం వెలిగింది. రోజూ కొంచెం, చేతులతో కాపాడుకోండి.','दीप जल गया। रोज़ थोड़ा, हाथों से सँभालें।']],
  7:[['Seven days together','వరుసగా ఏడు రోజులు','लगातार सात दिन'],['Seven days, like the seven walls of Śrīraṅgam. You have come closer to Him.','ఏడు రోజులు, శ్రీరంగం ఏడు ప్రాకారాల్లా. మీరు ఆయనకు దగ్గరయ్యారు.','सात दिन, श्रीरंगम के सात प्राकारों जैसे। आप उनके निकट आए हैं।']],
  18:[['Eighteen days together','వరుసగా 18 రోజులు','लगातार 18 दिन'],['Rāmānuja walked eighteen times to his teacher for one teaching. You too keep coming.','ఒక ఉపదేశం కోసం రామానుజులు పద్దెనిమిది సార్లు గురువు వద్దకు నడిచారు. మీరూ వస్తూనే ఉన్నారు.','एक उपदेश के लिए रामानुज अठारह बार गुरु के पास गए। आप भी आते रहते हैं।']],
  30:[['Thirty days together','వరుసగా 30 రోజులు','लगातार 30 दिन'],['Āṇḍāḷ sang for thirty days, and He came. You have given Him a whole month.','ఆండాళ్ ముప్పై రోజులు పాడింది, ఆయన వచ్చారు. మీరు ఆయనకు ఒక నెల ఇచ్చారు.','आण्डाळ ने तीस दिन गाया, और वे आए। आपने उन्हें पूरा महीना दिया।']],
  48:[['A maṇḍala: 48 days','ఒక మండలం: 48 రోజులు','एक मंडल: 48 दिन'],['What is kept for a maṇḍala stays in us. Bow to your guru today.','మండలం పాటు చేసినది మనలో నిలుస్తుంది. ఈరోజు గురువుకు నమస్కరించండి.','जो एक मंडल निभाया, वह हममें बस जाता है। आज गुरु को प्रणाम करें।']],
  108:[['108 days','108 రోజులు','108 दिन'],['A full mālā, each bead a day. Place it around His neck.','పూర్తి మాల, ఒక్కో పూస ఒక్కో రోజు. ఆయన మెడలో వేయండి.','पूरी माला, हर मनका एक दिन। उनके गले में पहनाएँ।']],
  365:[['One year','ఒక సంవత్సరం','एक वर्ष'],['A year at His feet. Few things in life are as good as this.','ఆయన పాదాల వద్ద ఒక సంవత్సరం. జీవితంలో ఇంతకంటే మంచిది కొద్దే.','उनके चरणों में एक वर्ष। जीवन में इससे अच्छा कम ही है।']],
  wk:[['The week is complete','వారం పూర్తయింది','सप्ताह पूरा हुआ'],['Every day of this week had a place for Him. The next one begins in His hands.','ఈ వారంలో ప్రతి రోజూ ఆయనకు చోటు ఉంది. వచ్చే వారం ఆయన చేతుల్లో మొదలవుతుంది.','इस सप्ताह हर दिन में उनके लिए स्थान था। अगला उनके हाथों में शुरू होता है।']],
  bk:[['You came back','మీరు తిరిగి వచ్చారు','आप लौट आए'],['He does not ask where you were. He is only glad that you came.','ఎక్కడికి వెళ్ళారని ఆయన అడగరు. వచ్చినందుకు సంతోషిస్తారు.','वे नहीं पूछते कि कहाँ थे। आप आए, इसी से प्रसन्न हैं।']]};
 function praise(){if(!st()||off('pr76')||view!=='home'||Q.sec()||HT!=='today'||$('#sh56,#b20tp,#q74,#dj69,#ms76,#rd57,#wm69,#mc56'))return;var a=S.ms76||(S.ms76={}),k=tdy(),n=streak(),x=null,DD=(S.days||[]),on=DD.indexOf(k)>=0;
  if(on&&PR[n]&&a.s!==n+k&&n>2){a.s=n+k;x=PR[n]}
  else if(on&&H.wk()===7&&a.w!==k){a.w=k;x=PR.wk}
  else if(a.d!==k){var A=K9.view69('');if(A.length&&A.every(function(y){return K9.dn(y,'')})){a.d=k;x=PR.d[Math.floor(pd(k)/864e5)%3]}}
  if(!x&&on&&DD.length>4&&a.b!==k){var P=DD.filter(function(z){return z!==k}).map(function(z){return +pd(z)}).sort(function(p,q){return q-p})[0],gp=(pd(k)-P)/864e5;if(gp>=4){a.b=k;x=PR.bk}}
  if(!x)return;sv();show(x,n)}
 function show(x,n){var o=D.createElement('div'),h='',i;o.id='ms76';o.className='notr';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');for(i=0;i<22;i++)h+='<i style="left:'+(i*41%98)+'%;--d:'+(5+i%5)+'s;--l:'+(i*.33)+'s;--w:'+((i%2?1:-1)*(10+i*3))+'px"></i>';
  o.innerHTML='<div class="fs">'+(h7.still()?'':h)+'</div><div class="w76"><img src="img/story/nar-s.webp" alt=""><h2>'+L3(x[0])+'</h2><p>'+L3(x[1])+'</p>'+(n>1?'<small>🔥 '+T(n+' days in a row','వరుసగా '+n+' రోజులు','लगातार '+n+' दिन')+'</small>':'')+'<button data-m76="px">🙏 '+T('Adiyēn','అడియేన్','अडियेन')+'</button></div>';D.body.appendChild(o);$('button',o).focus({preventScroll:true})}
 W.pr76={PR:PR,show:show,praise:praise};
 var PT=0,lt=W.late73;W.late73=function(){lt.apply(this,arguments);if(!st()){return}try{petal();jhd()}catch(e){console.log('b676',e)}clearTimeout(PT);PT=setTimeout(function(){try{praise()}catch(e){console.log('b676',e)}},1500)};
 /* Japam had no language and ? in its band */
 function jhd(){if(Q.sec()!=='jp')return;var b=all('#app .hd54,#app>.fth').filter(function(x){return x.getClientRects().length})[0];if(!b||$('.hb75',b))return;var f=$('.hh70',b);[['lang',{en:'EN',te:'తె',hi:'हि'}[S.lang||'en'],T('Language','భాష','भाषा')],['how:jp','?',T('How to do japam','జపం ఎలా చేయాలి','जप कैसे करें')]].forEach(function(z){var e=D.createElement('button');e.className='hb75';e.setAttribute('data-m67',z[0]);e.setAttribute('aria-label',z[2]);e.textContent=z[1];b.insertBefore(e,f)})}

 /* ================= the line under the title: what is special today and what comes ================= */
 function news(A){var N=[],m=H.mgN&&H.mgN(),w=pd(tdy()).getDay(),D0=[],n=streak();try{D0=W.b668.days()}catch(e){}
  A=A.filter(function(z){return z[1]&&!/^(✋|🌼|🪔|🌸)$/.test(z[0])});
  D0.filter(function(x){return x.in_<=7}).slice(0,2).forEach(function(x){N.push(['🪔',(x.in_===0?T('Today is ','ఈరోజు ','आज '):x.in_===1?T('Tomorrow is ','రేపు ','कल '):'')+esc(x.n)+(x.in_>1?T(' in '+x.in_+' days · ',' · ఇంకా '+x.in_+' రోజులు · ',' · '+x.in_+' दिन बाद · ')+dt(x.d,{weekday:'long'}):''),'data-m70="hd"'])});
  if(m){N.push(['🌸',T('Today is Mārgaḻi, day '+m+' of 30','ఈరోజు ధనుర్మాసం '+m+'వ రోజు','आज धनुर्मास, दिन '+m+' / 30'),'data-m57="mq"']);N.push(['📖',T('Read today’s pāśuram, number '+m,'నేటి పాశురం చదవండి: '+m+'వది','आज का पाशुरम पढ़ें: '+m),'data-m57="mq"'])}
  var WD={4:['Thursday: remember your guru first','గురువారం: ముందు గురువును తలచుకోండి','गुरुवार: पहले गुरु को याद करें','data-m54="s:gp"'],5:['Friday: Śrī Lakṣmī’s day','శుక్రవారం: శ్రీలక్ష్మి రోజు','शुक्रवार: श्री लक्ष्मी का दिन','data-m54="s:st"'],6:['Saturday: Śrī Veṅkaṭeśa’s day','శనివారం: శ్రీ వేంకటేశుని రోజు','शनिवार: श्री वेंकटेश का दिन','data-m54="s:mh"']}[w];if(WD)N.push(['🪷',L3(WD),WD[3]]);
  if(w===0&&X.sw())N.push(['🎧',T('Sunday: Swamy’s class','ఆదివారం: స్వామి క్లాసు','रविवार: स्वामी जी की कक्षा'),'data-act="ownp" data-v="sw"']);
  if(n>1)N.push(['🔥',T(n+' days in a row','వరుసగా '+n+' రోజులు','लगातार '+n+' दिन'),'data-m54="s:rh"']);
  return N.slice(0,1).concat(A,N.slice(1)).slice(0,8)}
 W.nw76=news;var g7=W.gl74;W.gl74=function(mv,gl){return g7(mv,function(){return news(gl())})};

 /* ================= Satsang: six small coloured boxes ================= */
 var SO='';
 Z.pg('sa',function(g){var b=el(g.h||''),f=$('.fg75',b);if(!f)return g;var up=$('.up68',f),ac=$('.ac68',f),ord=$('.sc-ord',f),L=[],why=all('details',f).filter(function(x){return !$('.up68,.ac68,.sc-ord',x)})[0],box=function(k,c,sy,t,s,a,tg){if(off(k))return;tg=tg||'button';L.push('<'+tg+' class="'+c+(SO===k?' on':'')+'" '+(a||'data-m76="so:'+k+'" aria-expanded="'+(SO===k)+'"')+'><i>'+sy+'</i><b>'+t+'</b><small>'+s+'</small></'+tg+'>')};
  if(up)box('stup','b',s6('cak'),T('Coming up','రాబోయేవి','आने वाले'),T(all('button',up).length+' more',all('button',up).length+' ఉన్నాయి',all('button',up).length+' और'));
  if(ac){var iv=$('[data-m67=inv]',ac),og=$('[data-m57=org]',ac),wa=$('a',ac);if(iv)box('stin','r',s6('sha'),T('Invite','ఆహ్వానం','बुलाएँ'),T('Bring a friend','స్నేహితుని పిలవండి','मित्र को लाएँ'),'data-m67="inv"');if(og)box('stor','g',s6('kum'),T('Organise','నిర్వహించండి','आयोजन'),T('At your home','మీ ఇంట్లో','अपने घर'),'data-m57="org"');if(wa)box('stgr','t',$('i',wa).innerHTML,T('Our group','మన గ్రూప్','हमारा समूह'),'WhatsApp','href="'+esc(wa.getAttribute('href'))+'" target="_blank" rel="noopener"','a')}
  if(ord)box('stod','s',s6('mal'),T('Order','క్రమం','क्रम'),T('What we chant, and when','ఏం, ఎప్పుడు','क्या, कब'));if(why)box('stwh','p',s6('lot'),T('What is it?','ఇది ఏమిటి?','यह क्या है?'),T('Satsang or parayanam','సత్సంగం, పారాయణం','सत्संग या पारायण'));
  var P={stup:up,stod:ord,stwh:why&&$('p',why)}[SO],w=D.createElement('section');w.className='sg76';w.innerHTML='<div class="gr">'+L.join('')+'</div>';if(P){var d=D.createElement('div');d.className='pn';d.appendChild(P);w.appendChild(d)}f.replaceWith(w);g.h=b.innerHTML;return g});
 if(W.HP75){W.HP75.push(['sat',['In Satsang','సత్సంగంలో','सत्संग में'],[['stup',['Coming up','రాబోయేవి','आने वाले']],['stin',['Invite','ఆహ్వానం','बुलाएँ']],['stor',['Organise','నిర్వహించండి','आयोजन']],['stgr',['Our group','మన గ్రూప్','हमारा समूह']],['stod',['Order','క్రమం','क्रम']],['stwh',['What is it?','ఇది ఏమిటి?','यह क्या है?']]]],['lk',['Look','రూపం','रूप'],[['fl',['Falling flowers on Home','హోమ్‌లో పూల వాన','होम पर पुष्पवर्षा']],['pr76',['Words of praise','మెచ్చుకునే మాటలు','प्रोत्साहन के शब्द']],['col',['A colour for each section','ప్రతి విభాగానికి ఒక రంగు','हर भाग का अपना रंग']]]])}

 var ac=W.ac76;W.ac76=function(a,v,x){if(a==='so'){SO=SO===v?'':v;R();return 1}if(a==='px'){var o=$('#ms76');if(o)o.remove();return 1}return ac(a,v,x)};
})();
