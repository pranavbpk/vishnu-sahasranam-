
<script>
/* ===== b678 (31 Dec 2026). Owner's thirteenth list. Only the four new styles.
   Today: Dhanurmasam and Our acharyas with a big heading and smaller text; the offered act opens on a tap and folds by itself; the name question is small and folds to one line once answered.
   My sadhana: smaller boxes and ticks; morning and evening show a thin bar and 6/7. Round pictures of the avataras are cut on the face (img/story/r-*.webp).
   No new data: what is open is kept only while the app is open. ===== */
(function(){
 var W=window,Z=W.x67,D=document,h7=W.h674;if(!W.b676||!W.hid77)return;var T=t34,st=Z.st,$=h7.$,all=h7.all,el=h7.el,R=h7.R,plain=W.u76.plain,OF=0,QO=0,tf=0,tq=0;
 function later(w){var go=function(){if(w==='of'){tf=0;OF=0}else{tq=0;QO=0}if(view==='home'&&HT==='today')R()};if(w==='of'){clearTimeout(tf);tf=setTimeout(go,9000)}else{clearTimeout(tq);tq=setTimeout(go,8000)}}

 var t0=W.td74;W.td74=function(){var h=t0.apply(this,arguments);if(!st())return h;var b=el(h),s=$('.t77',b);if(!s)return h;
  var of=$('.of.d',s),q=$('.qz',s);
  if(of){var d=$('div',of);d.setAttribute('data-m78','of');d.setAttribute('role','button');d.setAttribute('tabindex','0');d.setAttribute('aria-expanded',!!OF);if(OF)of.classList.add('o78');d.insertAdjacentHTML('beforeend','<u class="cv78">'+(OF?'⌃':'⌄')+'</u>')}
  if(q){var h4=$('h4',q),y=$('button.y',q);if(y){var nm=y.textContent.replace('✓','').trim(),mn=plain(h4.innerHTML).replace(/[“”?]/g,'').trim(),ln='<button class="ql78" data-m78="qo" aria-expanded="'+!!QO+'"><i>✓</i><span><b>'+nm+'</b> <em>'+mn+'</em></span><u class="cv78">'+(QO?'⌃':'⌄')+'</u></button>';if(QO){q.insertAdjacentHTML('beforeend','<button class="cl78" data-m78="qo" aria-label="'+T('Fold','మడవండి','समेटें')+'">⌃</button>')}else{q.classList.add('f78');q.innerHTML=ln}}}
  return b.innerHTML};

 var hm=W.hm67;W.hm67=function(){var h=hm.apply(this,arguments);if(!st()||h.indexOf('dm77')<0)return h;var b=el(h),x=$('.dm77 span',b),s=x&&$('small',x);if(!s)return h;var p=s.textContent.split(' · ');if(p.length===2){var n=p[1].match(/\d+\s*\/\s*\d+/);s.innerHTML='<strong>'+p[0]+'</strong><i>'+(n?p[1].replace(n[0],n[0].replace(/\s/g,'')):p[1])+'</i>'}var y=$('b',x);if(y)y.insertAdjacentHTML('beforeend',' ›');return b.innerHTML};

 var sa=W.sa69;W.sa69=function(h){var o=sa(h);if(!st()||o.indexOf('ds77')<0)return o;var b=el(o);all('.ds77:not(.one) .k76',b).forEach(function(z){var p=all('.pg75 i',z),n=p.filter(function(i){return i.classList.contains('d')}).length,m=$('small',z);if(m&&p.length){m.setAttribute('aria-label',m.textContent);m.textContent=n+'/'+p.length;if(n===p.length)z.classList.add('al78')}});return b.innerHTML};

 function tap(x){if(x.getAttribute('data-m78')==='of'){OF=OF?0:1;clearTimeout(tf);if(OF)later('of')}else{QO=QO?0:1;clearTimeout(tq)}R()}
 W.addEventListener('click',function(e){var t=e.target;if(!t.closest||!st())return;if(t.closest('[data-m74^="qz:"]')){QO=1;later('qz');setTimeout(R,0)}if(t.closest('.of .bl')){OF=0;clearTimeout(tf)}var x=t.closest('[data-m78]');if(!x)return;e.preventDefault();e.stopPropagation();tap(x)},true);
 W.addEventListener('keydown',function(e){var x=e.target.closest&&e.target.closest('.of [data-m78]');if(x&&(e.key==='Enter'||e.key===' ')){e.preventDefault();tap(x)}});
 var c=W.c78=D.createElement('style');c.id='b678css';c.textContent=__CSS__;D.head.appendChild(c);
 try{render(1)}catch(e){console.log('b678',e)}
})();
</script>
