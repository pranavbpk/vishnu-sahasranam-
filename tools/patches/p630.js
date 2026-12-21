
/* ===== b630 ===== */
/* b630 (21 Dec 2026). Owner: could not close a stotra after choosing a layout (the layout covered the ✕); did not like A–D;
   wants picture, verse and meaning on one screen with no scrolling. Also: Learn tiles and "Continue" put away (old Learn back),
   offline for Guru Dev (texts of all stotras saved on the phone, pictures saved when seen).
   One screen (default): the picture takes whatever room is left, the verse is as big as fits, the meaning shows 2 lines
   (tap = whole meaning in a sheet), How to read is a chip that opens a sheet. Aa › Layout: One screen ★ / Long page (as before). */
(function(){
 var W=window;
 function T(e,t,h){return S.lang==='te'&&t?t:S.lang==='hi'&&h?h:e}
 function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
 W.lay28=function(n,p,g,v,h,mn,m,l){var src=(/src="([^"]+)"/.exec(p||'')||[])[1]||'',
   gt=(/<p class="g26">([\s\S]*?)<\/p>/.exec(g||'')||[])[1]||'',mt=m?esc(m[l]||m.en):'';
  var hw=h?'<button class="l3-hw" data-l30="how">🗣 '+T('How to read','ఎలా చదవాలి','कैसे पढ़ें')+'</button>':'';
  v=v.replace('<div class="t20-n">','<div class="t20-n">'+hw);
  return '<div class="ly30">'+(src?'<div class="l3-p"><img class="t20-i" src="'+src+'" alt=""></div>':'')+v
   +((gt||mt)?'<button class="l3-m" data-l30="mean"><b>📖 '+(gt||T('Meaning','భావము','अर्थ'))+'</b>'+(mt?'<span>'+mt+'</span>':'')+'</button>':'')
   +'<div hidden>'+(h||'')+(mn||'')+'</div></div>'};
 W.fit28=function(O){if(!O)return;var ly=O.querySelector('.ly30');if(!ly)return;var v=ly.querySelector('.t20-v'),pp=ly.querySelector('.l3-p');
  var lo0=150,hi0=O.clientHeight,ok=function(H){ly.style.height=H+'px';return O.scrollHeight<=O.clientHeight+1};if(!ok(lo0)){ly.style.height=lo0+'px'}else{for(var j=0;j<12;j++){var mid=Math.floor((lo0+hi0)/2);if(ok(mid))lo0=mid;else hi0=mid}ly.style.height=lo0+'px'}var avail=lo0;if(!v)return;
  if(pp)pp.style.display='';var mins=[Math.min(150,avail*.24),90,0],fits=function(f){v.style.setProperty('--f30',f+'px');return ly.scrollHeight<=ly.clientHeight+1};
  for(var k=0;k<mins.length;k++){if(pp){pp.style.minHeight=mins[k]+'px';if(!mins[k])pp.style.display='none'}var lo=14,hi=30;if(!fits(lo))continue;if(fits(hi))return;
   for(var i=0;i<7;i++){var md=(lo+hi)/2;if(fits(md))lo=md;else hi=md}v.style.setProperty('--f30',Math.floor(lo)+'px');return}
  if(pp)pp.style.minHeight='0px';v.style.setProperty('--f30','14px')};
 W.aa29=function(){var o=S.ly28==='old',b=function(k,t,on){return '<button data-a28p="ly:'+k+'"'+(on?' aria-pressed="true"':'')+'>'+t+'</button>'};
  return '<div class="aa-s"><small>'+T('Layout','అమరిక','रूप')+'</small><div class="aa-g">'+b('1',T('One screen ★','ఒకే స్క్రీన్ ★','एक स्क्रीन ★'),!o)+b('old',T('Long page (as before)','పొడవు పేజీ (ముందులా)','लंबा पेज (पहले जैसा)'),o)+'</div></div>'};
 /* sheets for the meaning and How to read */
 function sheet(t,h){var o=document.getElementById('sh30');if(o)o.remove();o=document.createElement('div');o.id='sh30';o.className='notr';
  o.innerHTML='<div class="s3-w"><div class="s3-t"><b>'+t+'</b><button data-s30="x" aria-label="Close">✕</button></div><div class="s3-b">'+h+'</div></div>';document.body.appendChild(o);
  o.addEventListener('click',function(e){if(e.target===o||e.target.closest('[data-s30="x"]')){o.remove();return}var b=e.target.closest('[data-s30ml]');if(b){var x=document.querySelector('#b20tp [data-t20="ml"][data-v="'+b.getAttribute('data-s30ml')+'"]');if(x)x.click();setTimeout(function(){var m=document.querySelector('#b20tp .l3-m');if(m)m.click()},80)}})}
 document.addEventListener('click',function(ev){var b=ev.target.closest&&ev.target.closest('[data-l30]');if(!b)return;ev.preventDefault();ev.stopPropagation();var R=document.getElementById('b20tp');if(!R)return;
  if(b.getAttribute('data-l30')==='how'){var d=R.querySelector('.ly30 [hidden] .t23-h');if(!d)return;var c=d.cloneNode(true);var sm=c.querySelector('summary');if(sm)sm.remove();sheet('🗣 '+T('How to read','ఎలా చదవాలి','कैसे पढ़ें'),c.innerHTML);return}
  var md=R.querySelector('.ly30 [hidden] details.t20-m:not(.t23-h)');if(!md)return;var c2=md.cloneNode(true);var s2=c2.querySelector('summary');if(s2)s2.remove();
  var cur=(R.querySelector('[data-t20="ml"][aria-pressed="true"]')||{}).getAttribute;var cv=cur?R.querySelector('[data-t20="ml"][aria-pressed="true"]').getAttribute('data-v'):'en';
  sheet('📖 '+T('Meaning','భావము','अर्थ'),'<div class="s3-l">'+[['en','English'],['te','తెలుగు'],['hi','हिन्दी']].map(function(x){return '<button data-s30ml="'+x[0]+'"'+(cv===x[0]?' aria-pressed="true"':'')+'>'+x[1]+'</button>'}).join('')+'</div>'+c2.innerHTML)},true);
 setInterval(function(){var o=document.getElementById('sh30');if(o&&!document.getElementById('b20tp'))o.remove()},700);

 /* offline: keep the text of every stotra on the phone (about 0.6 MB) */
 try{if('serviceWorker' in navigator)navigator.serviceWorker.ready.then(function(reg){var ts=0;try{ts=+localStorage.getItem('gt_pre30')||0}catch(x){}
  if(reg.active&&Date.now()-ts>6*36e5){reg.active.postMessage({t:'pre',urls:W.PRE30||[]});try{localStorage.setItem('gt_pre30',Date.now())}catch(x){}}}).catch(function(){})}catch(e){}

 var c=document.createElement('style');c.id='b630css';c.textContent=
  '#b20tp .t20-h{position:sticky;top:0;z-index:20}#b20tp .t20-2:has(.ly30){display:block!important}'
  +'#b20tp .ly30{display:flex;flex-direction:column;gap:8px;width:100%;min-width:0;box-sizing:border-box;overflow:hidden;position:relative;z-index:1}#b20tp .ly30>*{flex:none}'
  +'#b20tp .l3-p{flex:1 1 0!important;min-height:56px;border-radius:16px;overflow:hidden;background:#f3e6c8;border:1.5px solid #ecdcb8}#b20tp .l3-p img{display:block;width:100%;height:100%;object-fit:cover;object-position:50% 22%;aspect-ratio:auto!important;max-height:none!important;border:0!important;border-radius:0!important;cursor:zoom-in}'
  +'#b20tp .ly30 .t20-v{margin:0!important;padding:10px 14px!important}#b20tp .ly30 .t20-v .t20-l{font-size:var(--f30,22px)!important;line-height:1.42!important;margin:0!important;padding:1px 0!important}#b20tp .ly30 .t20-v .n26,#b20tp .ly30 .t20-v .t22-n{display:none!important}'
  +'#b20tp .ly30 .t20-n{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px}#b20tp .l3-hw{order:9;margin-left:auto;min-height:34px;padding:0 12px;border-radius:99px;border:1.5px solid #e8b04a;background:#fff3d6;color:#7a4a08;font:700 .8rem system-ui,sans-serif}'
  +'#b20tp .l3-m{display:block;width:100%;text-align:left;padding:9px 14px;border-radius:16px;background:#fff3d6;border:1.5px solid #ecc98a;color:#2e2220;font:inherit}#b20tp .l3-m b{display:block;color:#6d1a27;font-size:.95rem;line-height:1.3}#b20tp .l3-m span{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font-size:.92rem;line-height:1.4;margin-top:2px}'
  +'#b20tp:has(.ly30) .t20-f,body:has(#b20tp .ly30) #as27{display:none!important}#b20tp:has(.ly30) .g26{display:none}'
  +'#sh30{position:fixed;inset:0;z-index:100160;background:rgba(30,20,10,.45);display:flex;align-items:flex-end;justify-content:center}#sh30 .s3-w{width:100%;max-width:560px;max-height:82vh;display:flex;flex-direction:column;background:#fbf6ec;border-radius:24px 24px 0 0;padding:12px 18px calc(16px + env(safe-area-inset-bottom,0px));box-sizing:border-box;font:16px/1.55 system-ui,-apple-system,sans-serif;color:#2e2220}'
  +'#sh30 .s3-t{display:flex;align-items:center;gap:10px;margin-bottom:8px}#sh30 .s3-t b{flex:1;font:700 1.2rem Georgia,serif;color:#7a1f2b}#sh30 .s3-t button{width:44px;height:44px;border-radius:50%;border:1.5px solid #d9b56a;background:#fff;font-size:17px}#sh30 .s3-b{overflow-y:auto}#sh30 .s3-b p{margin:0 0 10px}'
  +'#sh30 .s3-l{display:flex;border:1.5px solid #d9b56a;border-radius:99px;overflow:hidden;background:#fff;margin-bottom:12px}#sh30 .s3-l button{flex:1;min-height:42px;border:0;background:transparent;font:600 14px system-ui;color:#5a3a12}#sh30 .s3-l button[aria-pressed="true"]{background:#0f6b6b;color:#fff}';
 document.head.appendChild(c);
})();
