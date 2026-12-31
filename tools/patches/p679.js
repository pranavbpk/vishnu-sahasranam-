
<script>
/* ===== b679 (31 Dec 2026). Owner's fourteenth list. Only the four new styles.
   My sadhana: morning and evening are two cards of their own colour with one bar; at most two rows of boxes, the rest under "more"; the title in one line; the eye only for the owner; the closing line only when the whole day is done.
   One stotra (all stotras): done in one line, verses a day in one line, small tiles. The line under Nitya Sadhana looks like a button and opens a page of cards. My discipline in the blue of the app.
   No new data. ===== */
(function(){
 var W=window,H=W.x56,Q=W.x54,Z=W.x67,K9=W.b669,D=document,h7=W.h674;if(!W.b676||!W.hid77)return;var T=t34,st=Z.st,$=h7.$,all=h7.all,el=h7.el,R=h7.R,plain=W.u76.plain,s6=Z.s6,GO=0,GLF=null;
 function own(){return typeof OWN!=='undefined'&&!!OWN}

 var sa=W.sa69;W.sa69=function(h){var o=sa(h);if(!st())return o;var b=el(o),s=$('.ms69',b);if(!s)return o;
  var h3=$('.h65 h3',s);if(h3)h3.innerHTML=h3.innerHTML.replace(' is complete',' complete').replace('🙏 ','<em class="e79">🙏 </em>');
  all('.bl76',s).forEach(function(x){x.remove()});
  var L=$('.ds77',s),KS=W.sls74();
  if(KS.every(function(k){var A=K9.view69(k);return !A.length||A.every(function(x){return K9.dn(x,k)})})&&KS.some(function(k){return K9.view69(k).length})){var a=$('.dy75',s);if(a)a.insertAdjacentHTML('afterend','<p class="sm79">'+T('Nārāyaṇāyeti samarpayāmi · all is offered to Nārāyaṇa','నారాయణాయేతి సమర్పయామి','नारायणायेति समर्पयामि')+'</p>')}
  if(L&&!S.ds77)all('.k76,.pg75',L.classList.contains('one')?el(''):L).forEach(function(z){if(!z.classList.contains('pg75'))return;var n=all('i',z).length,d=all('i.d',z).length;z.classList.add('b79');z.innerHTML='<u style="width:'+(n?Math.round(d/n*100):0)+'%"></u>'});
  /* never more than two rows */
  var G=$('.gd75:not(.s)',s),last=null,hid=0,cut=function(g,A,m){if(!g||A.length<=m)return;last=g;if(A.length>m&&g===G)A.slice().sort(function(x,y){return x.classList.contains('d')-y.classList.contains('d')}).forEach(function(z){g.appendChild(z)});A=[].slice.call(g.children).filter(function(z){return A.indexOf(z)>=0});if(!GO)A.slice(m).forEach(function(z){hid++;z.remove()})};
  if(G){var A=all('.it75',G);cut(G,A,A.every(function(z){return z.classList.contains('d')})?3:6)}
  else{var rs=$('.rs69:not(.x)',s),RR=all('.rd69',rs||el(''));if(RR.length>5&&RR[0].parentNode===rs)cut(rs,RR,5);var g2=$('.gd75.s',s);if(g2)cut(g2,all('.it75',g2),4)}
  if(last)last.insertAdjacentHTML('afterend','<button class="mo79" data-m79="go" aria-expanded="'+!!GO+'">'+(GO?T('Show less','తక్కువ చూపు','कम दिखाएँ')+' ⌃':T(hid+' more',hid+' ఇంకా ఉన్నాయి','और '+hid)+' ⌄')+'</button>');
  var g=$('.xr74 .g i',s);if(g)g.innerHTML=s6('cak');
  return b.innerHTML};

 /* ================= one stotra: small and the same for all ================= */
 Z.pg('sk',function(g){if(!st())return g;var b=el(g.h||''),p=$('.pc74',b);if(p){var h=$('h4',p),d=$('div',p),n=$('p',p);p.classList.add('p79');all('button',d).forEach(function(z){z.setAttribute('aria-label',z.textContent);var m=$('small',z);if(m)m.remove()});if(n)n.insertAdjacentHTML('afterbegin','<b>'+(S.pace||1)*6+' '+T('min a day','ని. రోజుకు','मि. रोज़')+'</b> · ')}g.h=b.innerHTML;return g});

 /* ================= the line under the title: what it opens ================= */
 var g7=W.gl74;W.gl74=function(mv,f){GLF=f;return g7.apply(this,arguments)};
 var SB={'data-m57="mq"':[['The holiest month for Śrī Vaiṣṇavas. Each morning one pāśuram of Āṇḍāḷ’s Tiruppāvai.','శ్రీవైష్ణవులకు అతి పవిత్ర మాసం. ప్రతి ఉదయం ఆండాళ్ తిరుప్పావై ఒక పాశురం.','श्रीवैष्णवों का सबसे पवित्र मास। हर सुबह आण्डाळ की तिरुप्पावै का एक पाशुरम।'],['Read today’s pāśuram','నేటి పాశురం చదవండి','आज का पाशुरम पढ़ें']],'data-m70="hd"':[['What this day is, and what to do.','ఈ రోజు ఏమిటి, ఏం చేయాలి.','यह दिन क्या है, और क्या करें।'],['See the day','ఆ రోజు గురించి','इस दिन के बारे में']],'data-m54="s:sa"':[['The time, and how to join.','సమయం, ఎలా చేరాలి.','समय, और कैसे जुड़ें।'],['Open satsang','సత్సంగం తెరవండి','सत्संग खोलें']],'data-m67="tb:me"':[['See what is left.','ఏమి మిగిలాయో చూడండి.','क्या बाकी है देखें।'],['Open my sadhana','నా సాధన తెరవండి','मेरी साधना खोलें']],'data-m67="tb:to"':[['One small act for today.','ఈరోజు ఒక చిన్న పని.','आज का एक छोटा काम।'],['Open Today','ఈరోజు తెరవండి','आज खोलें']],'data-m54="s:gp"':[['The line of teachers, from Nārāyaṇa to us.','నారాయణుని నుండి మన వరకు గురువుల పరంపర.','नारायण से हम तक आचार्यों की परंपरा।'],['See our ācāryas','మన ఆచార్యులు','हमारे आचार्य']],'data-m54="s:rh"':[['Your days, week and month.','మీ రోజులు, వారం, నెల.','आपके दिन, सप्ताह, महीना।'],['See my days','నా రోజులు','मेरे दिन']]};
 var PC={'data-m57="mq"':'','data-m70="hd"':'img/story/dhyanam.jpg','data-m54="s:sa"':'img/story/govardhana.jpg','data-m54="s:gp"':'img/story/ramanuja.jpg','data-m67="tb:to"':'img/story/govinda.jpg'},DF=['img/story/nar.webp',[['',  '', ''],['Open','తెరవండి','खोलें']]];
 function sheet(){var L=[],seen={},x=$('#gl73 span'),now=x?plain(x.innerHTML):'';try{(W.nw76?W.nw76(GLF()):GLF()).forEach(function(z){if(seen[z[2]])return;seen[z[2]]=1;L.push(z)})}catch(e){return false}if(!L.length)return false;
  var i=0;L.forEach(function(z,j){if(plain(z[1])===now)i=j});if(/pāśuram, number|పాశురం చదవండి:|पाशुरम पढ़ें:/.test(now))L.forEach(function(z,j){if(z[2]==='data-m57="mq"')i=j});
  var f=L.splice(i,1)[0],sb=SB[f[2]]||DF[1],im=PC[f[2]];if(im===''){try{im=(W.mg57().match(/src="([^"]+)"/)||[])[1]}catch(e){}}
  H.sheet('<div class="b g79"><div class="hr79"><img src="'+(im||DF[0])+'" alt=""><h2>'+f[1]+'</h2></div>'+(L3(sb[0])?'<p>'+L3(sb[0])+'</p>':'')+'<button class="go66" '+f[2]+' data-c70="1">'+L3(sb[1])+' ›</button>'+(L.length?'<h3>'+T('Also today','ఈరోజు ఇంకా','आज और')+'</h3>'+L.map(function(z){var q=SB[z[2]];return '<button class="r79" '+z[2]+' data-c70="1"><i>'+z[0]+'</i><span><b>'+z[1]+'</b>'+(q?'<small>'+L3(q[0])+'</small>':'')+'</span><u>›</u></button>'}).join(''):'')+(own()?'<button class="of79" data-m73="go:0">'+T('Hide this line on Home','హోమ్‌లో ఈ వాక్యం దాచు','होम पर यह पंक्ति छिपाएँ')+'</button>':'')+'</div>');return true}
 function L3(a){return Z.L3(a)}

 var lt=W.late73;W.late73=function(){lt.apply(this,arguments);var de=D.documentElement;de.toggleAttribute('data-own79',own());de.toggleAttribute('data-hid79',Object.keys(S.hd75||{}).length>0);if(!st())return;
  var h=$('#h36 .ms69 .h65 h3');if(h&&h.getClientRects().length){var f=20;h.style.setProperty('font-size',f+'px','important');while(h.scrollWidth>h.clientWidth+1&&f>13.5){f-=.5;h.style.setProperty('font-size',f+'px','important')}}};
 var rn=render;render=function(){var r=rn.apply(this,arguments);try{var de=D.documentElement;if(st()&&Q.sec()==='md'&&de.getAttribute('data-pg76'))de.setAttribute('data-pg76','b')}catch(e){}return r};
 W.addEventListener('click',function(e){var t=e.target;if(!t.closest||!st())return;if(t.closest('[data-m69^="vs:"]'))GO=0;if(t.closest('#gl73')){if(sheet()){e.preventDefault();e.stopImmediatePropagation()}return}if(t.closest('[data-m79=go]')){GO=GO?0:1;e.preventDefault();e.stopPropagation();R()}},true);
 var c=W.c79=D.createElement('style');c.id='b679css';c.textContent=__CSS__;D.head.appendChild(c);
 try{render(1)}catch(e){console.log('b679',e)}
})();
</script>
