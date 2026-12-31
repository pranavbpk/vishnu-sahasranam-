
<script>
/* ===== b680 (31 Dec 2026). Owner's fifteenth note. 
   Every long reading page has the same Auto button (PDF reader, full chant page, Dhyanam read all, full text of 108; the others had it). One page of a stotra starts with the verses: the choices are folded.
   Sankalpam is a card of its own under My sadhana, only while one is running. My discipline is on You (owner only). The line under Nitya Sadhana has no box.
   No new data. ===== */
(function(){
 var W=window,H=W.x56,Q=W.x54,Z=W.x67,K9=W.b669,D=document,h7=W.h674;if(!W.b676||!W.hid77)return;var T=t34,st=Z.st,$=h7.$,all=h7.all,el=h7.el,R=h7.R,s6=Z.s6,esc=W.x51.esc;

 /* ================= Auto in the pages that scroll the window (every style) ================= */
 W.bx80=function(){try{if(view!=='home'||OWNP||!(LP==='fc'&&HT==='lib'&&!Q.sec()||$('#app [data-act=dhall]')||$('#app [data-act=ftclose]')))return null;var e=D.scrollingElement||D.documentElement;if(e.scrollHeight<innerHeight*1.7)return null;if(typeof fcEl!=='undefined'&&fcEl&&!fcEl.paused)return null;var x=D.elementFromPoint(innerWidth/2,innerHeight/2);for(;x&&x!==D.body;x=x.parentElement)if(getComputedStyle(x).position==='fixed')return null;return {e:e,k:'win'}}catch(z){return null}};

 /* ================= one page of a stotra: the verses first ================= */
 var OP=0;function fold(){var w=$('#b20tp.all .t20-w');if(!w)return;var g=$('.o31-g',w),s=$('.o31-s',w);if(!g||!s)return;var on=$('[data-o31="m:page"]',s);if(!on||on.getAttribute('aria-pressed')!=='true')return void w.classList.remove('f80','o80');w.classList.add('f80');w.classList.toggle('o80',!!OP);var b=$('.sh80',w),t=all('[aria-pressed=true]',g).map(function(z){return z.textContent.replace(/^[✓＋]\s*/,'')}).join(', ')+' '+(OP?'⌃':'⌄');if(!b){b=D.createElement('button');b.className='sh80';b.setAttribute('data-m80','op');s.after(b)}b.setAttribute('aria-expanded',!!OP);var h='<b>'+T('What to show','ఏమి చూపాలి','क्या दिखाएँ')+'</b><span>'+t+'</span>';if(b.__h!==h){b.__h=h;b.innerHTML=h}}

 /* ================= PDF: reading on the screen is easier than a page made for paper ================= */
 function rs(k){return '<button class="rs80" data-m80="rs:'+k+'"><i>📖</i><span><b>'+T('Read on the screen','తెరపై చదవండి','स्क्रीन पर पढ़ें')+'</b><small>'+T('Big letters, and it moves by itself','పెద్ద అక్షరాలు, దానంతట అదే కదులుతుంది','बड़े अक्षर, अपने आप चलता है')+'</small></span><u>›</u></button>'}
 function pdf(){var a=$('#sh56 .pd66');if(a&&!$('#sh56 .rs80'))a.insertAdjacentHTML('beforebegin',rs('vsn'));var b=$('#sh30 .pd36');if(b&&!$('#sh30 .rs80')&&W.b20At&&W.b20At())b.insertAdjacentHTML('beforebegin',rs(W.b20At().c))}
 setInterval(function(){if(D.hidden)return;try{fold();pdf()}catch(e){}},300);

 /* ================= My sadhana: only the lines of the day. Sankalpam is a card of its own ================= */
 function sank(){var s=H.san&&H.san();if(!s||W.hid77('sank'))return '';var n=s.d.length,d=s.d.indexOf(tdy())>=0,nm=W.pt57&&W.pt57[s.k]?esc(W.pt57[s.k].nm):H.nm(s.k);
  return '<button class="sk80" data-m54="s:sn"><i>'+s6('dip')+'</i><span><small>'+T('My sankalpam','నా సంకల్పం','मेरा संकल्प')+'</small><b>'+nm+'</b><u><u style="width:'+Math.min(100,n/s.t*100)+'%"></u></u></span><em class="'+(d?'d':'')+'"><b>'+n+' / '+s.t+'</b>'+(d?'✓ '+T('today','ఈరోజు','आज'):T('days','రోజులు','दिन'))+'</em></button>'}
 var sa=W.sa69;W.sa69=function(h){var o=sa(h);if(!st())return o;var b=el(o),s=$('.ms69',b);if(!s)return o;all('.xr74',s).forEach(function(x){x.remove()});var k=sank();if(k)s.insertAdjacentHTML('afterend',k);return b.innerHTML};
 if(W.HP75)W.HP75.forEach(function(g){g[2]=g[2].filter(function(x){return x[0]!=='disc'})});
 function you(){var g=$('#app [data-m54="s:sn"].c-o');if(!g||!Z.me()||$('.md80',g.parentNode))return;var t=(Z.mdStrip()||'').match(/<small>([\s\S]*?)<\/small>/);g.parentNode.insertAdjacentHTML('beforeend','<button class="md80" data-m54="s:md">'+s6('cak')+'<span><b>'+T('My discipline','నా నియమం','मेरा नियम')+'</b><small>🔒 '+T('Only you see this','మీకు మాత్రమే కనిపిస్తుంది','केवल आपको दिखता है')+(t?' · '+t[1]:'')+'</small></span><u>›</u></button>')}
 var lt=W.late73;W.late73=function(){lt.apply(this,arguments);if(st())try{you()}catch(e){console.log('b680',e)}};

 W.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('#b20tp'))setTimeout(fold,0);var x=e.target.closest&&e.target.closest('[data-m80]');if(!x)return;e.preventDefault();e.stopPropagation();var a=x.getAttribute('data-m80').split(':');
  if(a[0]==='op'){OP=OP?0:1;fold()}
  else if(a[0]==='fs'){var b=$('#b20tp [data-t20=fs][data-v="'+a[1]+'"]');if(b)b.click();fold()}
  else if(a[0]==='rs'){H.shut();var o=$('#sh30');if(o)o.remove();if(a[1]==='vsn'){var t=D.createElement('button');t.setAttribute('data-m56','y:vsn');t.style.display='none';D.getElementById('app').appendChild(t);t.click();t.remove()}else W.pg70(a[1],null,0)}},true);
 var c=W.c80=D.createElement('style');c.id='b680css';c.textContent=__CSS__;D.head.appendChild(c);
 try{render(1)}catch(e){console.log('b680',e)}
})();
</script>
