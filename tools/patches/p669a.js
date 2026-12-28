
/* ===== b669 ===== */
/* b669 (28 Dec 2026). Owner's fifth list. Reader fixes work in every style; the new pages only in Pearl, Moonlight, Lotus, Srirangam night.
   Files: a (meaning on the picture, meaning of the whole text), b (Japam), d (my own sankalpams, private), c (my sadhana in the morning and evening, morning and night words, without the phone).
   Data (all on this phone): S.ezs {stotra:'1'|''} easy or as written; S.ae69 '1' scroll goes to the next page; S.mp69 '' sentence | 's' few words | '0' off;
   S.jp65 {m,d:{day:count}} as before, S.jm69 japam settings and {s:{day:{m,e,t}}}; recordings of names in IndexedDB sg_j69 (never leave the phone);
   S.sp69 the plan {two,it:{id:{on,w}},own:[{id,n,w}],tm:[morning,evening]}; S.sd69 {day:{id:{m,e}}}; S.gr69 {day:thankful line}; S.hf69 what plays without the phone.
   Pages: pl my sadhana plan, mn morning and night, hf without the phone. */
(function(){
 var W=window,H=W.x56,Y=W.x51,Q=W.x54,Z=W.x67,D=document;if(!H||!Z)return;var T=t34,X=Y.X,esc=Y.esc,PG=Q.PG,SY='art/sty/sym/',P='img/story/',pg=Z.pg,st=Z.st,li=Z.li,L3=Z.L3,s6=Z.s6,dt=Z.dt,c;
 function $(q,o){return (o||D).querySelector(q)}
 function b(a,t,k){return '<button data-m69="'+a+'"'+(k?' class="'+k+'"':'')+'>'+t+'</button>'}
 function sg(a,L,v,k){return '<div class="sg68 '+(k||'')+'">'+L.map(function(x){return '<button data-m69="'+a+':'+x[0]+'" aria-pressed="'+(String(v)===String(x[0]))+'">'+x[1]+'</button>'}).join('')+'</div>'}
 function rw(t,s,k){return '<div class="rw68'+(k?' '+k:'')+'"><span>'+t+'</span>'+s+'</div>'}
 function ml(){var l=S.mn20||S.lang;return l==='te'?1:l==='hi'?2:0}
 function mT(a){return a[ml()]||a[0]}

 /* ================= meaning on every picture ================= */
 var MJ={},WJ=null;
 function mj(k){return MJ[k]}
 function ld(k,cb){var F={tp:'tiruppavai',nk:'narayana-kavacham',hc:'hanuman-chalisa',lk:'lakshmi-verses'}[k],g=function(u){return fetch(u).then(function(r){return r.json()})};
  if(!F){if(k==='vsn'&&!MJ.vsn||!WJ)return Promise.all([g('content/whole.json'),g('content/oneline.json')]).then(function(r){WJ=r[0];MJ.vsn=r[1].v;cb()}).catch(nop);return cb()}
  if(MJ[k])return cb();Promise.all([g('content/stotras/'+F+'-meanings.json'),k==='lk'?g('content/stotras/lakshmi-verses.json'):null]).then(function(r){MJ[k]=r[0];if(r[1])MJ.lkc=r[1].parts.map(function(p){return p.chip});cb()}).catch(nop)}
 function nop(){H.say(T('Please open this once with internet.','ఒకసారి ఇంటర్నెట్‌తో తెరవండి.','एक बार इंटरनेट के साथ खोलें।'))}
 function sen(m){var l=ml();return m?(l===1?m.gt||m.ct:l===2?m.gh||m.ch||m.g||m.c:m.g||m.c)||'':''}
 function fewW(m){var l=ml();return m?(l===1?m.st||m.ct:l===2?m.sh||m.ch||m.s||m.c:m.s||m.c)||'':''}
 function plate(O){var a=W.b20At(),p=O.querySelector('.f35');if(!a||a.v==='all'||!p)return;var g=O.querySelector('.g26');if(S.mp69==='0'){if(g)g.style.display='none';return}
  var k=a.c;if(!MJ[k]){ld(k,function(){if($('#b20tp')===O)W.b20Re()});return}var m=MJ[k].m[a.n];if(!m)return;var s=sen(m),f=fewW(m);if(!s&&!f)return;
  if(!g){g=D.createElement('p');g.className='g26'}var h=p.parentNode;h.parentNode.insertBefore(g,h.nextSibling);
  g.className='g26 pl62 g69';O.classList.add('m69');var n9=function(t){return t.replace(/[^\p{L} ]/gu,'').toLowerCase().trim()},q9=n9(f).split(' ').slice(0,3).join(' ');if(S.mp69!=='s'&&s&&q9&&n9(s).indexOf(q9)===0)f=s;g.innerHTML=f&&s&&f!==s&&S.mp69!=='s'?'<span><b>'+esc(f)+'</b><small>'+esc(s)+'</small></span>':'<span><b>'+esc(f||s)+'</b></span>';h.classList.add('h69')}
 function last(O){var n=O.querySelector('.t20-b [data-t20="s"][data-v="1"]');return !!n&&n.disabled}
 function wmB(k,x){return '<button class="wb69 '+(x||'')+'" data-m69="wm:'+k+'"><i>📖</i><span><b>'+T('Meaning of the whole stotra','మొత్తం స్తోత్రం భావం','पूरे स्तोत्र का अर्थ')+'</b><small>'+T('One line for each verse. Read it in 3 minutes.','ఒక్కో శ్లోకానికి ఒక వాక్యం. 3 నిమిషాల్లో చదవండి.','हर श्लोक का एक वाक्य। 3 मिनट में पढ़ें।')+'</small></span><u>›</u></button>'}
 var ft=W.fit38;W.fit38=function(O,k){try{plate(O)}catch(e){console.log('b669',e)}ft(O,k);try{var g=O.querySelector('.g69');if(g){var P1=O.querySelector('.f35');g.style.setProperty('--w69',P1&&P1.getBoundingClientRect().width>innerWidth*.6?Math.round(P1.getBoundingClientRect().width)+'px':'auto')}
   if(last(O)){var a=W.b20At(),n=O.querySelector('.t20-b [data-t20="s"][data-v="1"]');if(!O.querySelector('.wb69')){var w=O.querySelector('.t20-w'),t=D.createElement('div');t.innerHTML=wmB(a.c);w.insertBefore(t.firstChild,w.querySelector('.t20-f'))}n.disabled=false;n.removeAttribute('data-t20');n.setAttribute('data-m69','wm:'+a.c);n.textContent='📖 '+T('Meaning','భావం','अर्थ')}}catch(e){console.log('b669',e)}};
 new MutationObserver(function(){var O=$('#b20tp.all');if(O&&!O.querySelector('.wb69')){var w=O.querySelector('.t20-w'),a=W.b20At();if(w&&a){var t=D.createElement('div');t.innerHTML=wmB(a.c,'t');w.insertBefore(t.firstChild,w.firstElementChild?w.firstElementChild.nextSibling:null)}}
  var R=$('#rd57 .fn');if(R&&!R.querySelector('.wb69')){var k=rdK();if(k)R.insertAdjacentHTML('beforeend',wmB(k))}
  var F=$('.fnd .fnd-skc');if(F&&!$('.fnd .wb69'))F.insertAdjacentHTML('afterend',wmB('vsn'));}).observe(D.body,{childList:true,subtree:true});
 function rdK(){var t=($('#rd57 h2')||{}).textContent,r='';Object.keys(W.pt57||{}).forEach(function(k){if(W.pt57[k].nm===t)r=k});return r}
 /* when chanting ends by itself, the meaning is offered once */
 var e62=W.end62;W.end62=function(C,n){var r=e62.apply(this,arguments);if(!r)setTimeout(function(){var O=$('#b20tp'),a=W.b20At();if(!O||!a||a.c!==C||!O.querySelector('.t20-b [data-m69^="wm:"]')||$('#wm69'))return;H.sheet('<div class="b fi69"><h2>🙏 '+T('You have chanted the whole stotra','మొత్తం స్తోత్రం పఠించారు','आपने पूरा स्तोत्र पढ़ा')+'</h2><p>'+(S.main==='te'||S.lang==='te'?'సర్వం శ్రీకృష్ణార్పణమస్తు':'सर्वं श्रीकृष्णार्पणमस्तु')+'</p>'+wmB(C)+'<button class="mr66" data-m69="x">'+T('Close','మూసివేయండి','बंद करें')+'</button></div>')},500);return r};

 /* ================= meaning of the whole text ================= */
 var WK='';
 var NM={mh:['Muthyala Harathi','ముత్యాల హారతి','मुत्याल हारती']};
 function wName(k){return NM[k]?L3(NM[k]):W.pt57&&W.pt57[k]?esc(W.pt57[k].nm):H.nm(k)}
 function lab(k,n){n=+n;if(k==='hc')return n<3?T('Dohā ','దోహా ','दोहा ')+n:n>42?T('Closing','ముగింపు','समापन'):n-2;if(k==='nk')return n===0?T('Dhyānam','ధ్యానం','ध्यान'):n===43?T('Opening','ఆరంభం','आरंभ'):n===44?T('Closing','ముగింపు','समापन'):n;if(k==='lk')return (MJ.lkc||[])[n-1]||n;return n===0?T('Taniyan','తనియన్','तनियन'):n}
 function wm(k){ld(k,function(){WK=k;var x=$('#wm69');if(!x){x=D.createElement('div');x.id='wm69';x.className='notr';x.setAttribute('role','dialog');x.setAttribute('aria-modal','true');D.body.appendChild(x)}draw69()})}
 function draw69(){var k=WK,x=$('#wm69');if(!x)return;var h='',l=ml(),j=mj(k),row=function(n,lb,t){return '<button class="wl69" data-m69="wv:'+k+':'+n+'"><em>'+lb+'</em><span>'+esc(t)+'</span></button>'};
  if(j&&j.m){var ab=j.about||{};h='<section class="wa69"><h3>'+T('In short','క్లుప్తంగా','संक्षेप में')+'</h3><p>'+esc([ab.en,ab.te,ab.hi||ab.en][l])+'</p></section>';var gs=(j.groups||[]).slice(),ks=Object.keys(j.m).map(Number).sort(function(a,b){return a-b});if(k==='nk')ks=ks.filter(function(n){return n!==43&&n!==44});
   ks.forEach(function(n){gs.forEach(function(g){if(g[0]===n)h+='<h3 class="wg69">'+esc([g[2],g[3],g[6]||g[2]][l])+'<small>'+esc([g[4],g[5],g[7]||g[4]][l]||'')+'</small></h3>'});h+=row(n,lab(k,n),sen(j.m[n]))})}
  else{var w=WJ[k];h='<section class="wa69"><h3>'+T('In short','క్లుప్తంగా','संक्षेप में')+'</h3><p>'+esc(mT(w.a))+'</p></section>';w.p.forEach(function(p,i){if(p[0]==='@v108'){h+='<h3 class="wg69">'+esc(mT(p[1]))+'</h3>';for(var n=1;n<=108;n++)h+=row(n,n,mT(MJ.vsn[n]))}else h+='<div class="wp69"><h4>'+esc(mT(p[0]))+'</h4><p>'+esc(mT(p[1]))+'</p></div>'})}
  var y=(x.querySelector('.bd')||{}).scrollTop||0;
  x.innerHTML='<div class="tp"><button data-m69="wx" aria-label="'+T('Close','మూసివేయండి','बंद करें')+'">✕</button><h2><small>'+T('Meaning of the whole','మొత్తం భావం','पूरा अर्थ')+'</small>'+wName(k)+'</h2>'+sg('wl',[['en','EN'],['te','తె'],['hi','हि']],['en','te','hi'][l])+'</div><div class="bd">'+h+'<p class="nt67">'+T('A short guide in our own words. Swamy will check it.','మా మాటల్లో చిన్న వివరణ. స్వామి పరిశీలిస్తారు.','हमारे शब्दों में छोटा परिचय। स्वामी जी जाँचेंगे।')+'</p><button class="go66" data-m69="wx">🙏 '+T('Close','మూసివేయండి','बंद करें')+'</button></div>';x.querySelector('.bd').scrollTop=y}
 /* one tap from the stotra's own page and from Parayanam */
 pg('sk',function(g){var k=H.sk();if(g.h&&k&&g.h.indexOf('wb69')<0)g.h+=wmB(k);return g});
 pg('pa',function(g){if(g.h)g.h+=wmB('vsn');return g});
 pg('mh',function(g){if(g.h&&g.h.indexOf('wb69')<0)g.h+=wmB('mh');return g});
