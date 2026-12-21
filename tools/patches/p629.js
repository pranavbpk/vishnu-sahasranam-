
/* ===== b629 ===== */
/* b629 (21 Dec 2026). Stotra reader (Read view): picture, verse and meaning on one screen. Layouts from the 21 Dec canvas,
   chosen in Aa › Layout (S.ly28): A picture strip on top · B verse on the picture · C picture beside the meaning ·
   D picture and meaning as one card (default). 16: "Fit to screen" (S.fit28, on by default) makes the verse as big as the
   screen allows, so nothing needs scrolling. 17: "How to read" is a small chip at the top of the verse. The old meaning
   box stays in the page, hidden, so the Aa sheet can still change the meaning language. */
(function(){
 var W=window;
 function T(e,t,h){return S.lang==='te'&&t?t:S.lang==='hi'&&h?h:e}
 function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
 W.lay28=function(n,p,g,v,h,mn,m,l){var L=S.ly28||'d',src=(/src="([^"]+)"/.exec(p||'')||[])[1]||'',
   gt=(/<p class="g26">([\s\S]*?)<\/p>/.exec(g||'')||[])[1]||'',mt=m?esc(m[l]||m.en):'',
   ri=m&&m.i?'<details class="ly-ri"><summary>🪷 '+(l==='te'?'ఇందులోని అసలు మాట':l==='hi'?'इसका असली भाव':'What it is really saying')+'</summary><p>'+esc(l==='te'?m.it:l==='hi'?m.ih||m.i:m.i)+'</p></details>':'',
   ar=/--ar:([\d.]+)\/([\d.]+)/.exec(p||''),img=function(c){return src?'<img class="t20-i '+c+'" src="'+src+'" alt=""'+(ar?' style="aspect-ratio:'+ar[1]+'/'+ar[2]+'"':'')+'>':''},
   mc=function(c,pi){if(!(gt||mt))return pi?'<div class="ly-m '+c+' ly-po">'+pi+'</div>':'';return (gt||mt)?'<div class="ly-m '+c+'">'+(pi||'')+'<div class="ly-mt">'+(gt?'<b>📖 '+gt+'</b>':'<b>📖 '+T('Meaning','భావము','अर्थ')+'</b>')+(mt?'<p class="ly-mp" role="button" tabindex="0" title="'+T('Tap to read all','పూర్తిగా చదవడానికి నొక్కండి','पूरा पढ़ने के लिए दबाएँ')+'">'+mt+'</p>':'')+ri+'</div></div>':''},
   hid='<div hidden>'+(mn||'')+'</div>',o;
  if(L==='a')o=img('ly-pa')+h+v+mc('');
  else if(L==='b')o='<div class="ly-bp"'+(src?' style="background-image:url(\''+src+'\')"':'')+'>'+img('ly-pb')+'<div class="ly-bv">'+v+'</div></div>'+h+mc('');
  else if(L==='c')o=h+v+mc('ly-mc',img('ly-pc'));
  else o=mc('ly-md',img('ly-pd'))+h+v;
  var nl=(v.match(/class="t20-l/g)||[]).length;return '<div class="ly28 l'+L+(nl>4?' lg':'')+'">'+o+hid+'</div>'};
 document.addEventListener('click',function(ev){var p=ev.target.closest&&ev.target.closest('#b20tp .ly-mp');if(!p)return;p.classList.toggle('op');var O=document.getElementById('b20tp');if(O&&!p.classList.contains('op')&&W.fit28)fit28(O,{v:'read'})});
 /* 16: fit the verse to the screen */
 W.fit28=function(O,st){if(!O||st.v!=='read'&&st.v)return;var v=O.querySelector('.ly28 .t20-v');if(!v)return;v.style.removeProperty('--f28');if(S.fit28==='0')return;
  var l=v.querySelector('.t20-l');if(!l)return;O.querySelectorAll('.ly28 img').forEach(function(im){if(!im.complete&&!im.f28){im.f28=1;im.addEventListener('load',function(){fit28(O,st)},{once:true})}});var f0=parseFloat(getComputedStyle(l).fontSize)||22,lo=Math.max(16,f0*.85),hi=Math.min(40,f0*1.6),fits=function(f){v.style.setProperty('--f28',f+'px');return O.scrollHeight<=O.clientHeight+2};
  if(fits(hi))return;if(!fits(lo)){v.style.setProperty('--f28',Math.round(f0)+'px');return}
  for(var i=0;i<7;i++){var m=(lo+hi)/2;if(fits(m))lo=m;else hi=m}v.style.setProperty('--f28',Math.floor(lo)+'px')};
 var rz;W.addEventListener('resize',function(){clearTimeout(rz);rz=setTimeout(function(){var O=document.getElementById('b20tp');if(O&&W.b20Re)b20Re()},250)});
 /* Aa sheet: Layout + Fit to screen */
 W.aa29=function(){var L=S.ly28||'d',f=S.fit28!=='0',b=function(k,t){return '<button data-a28p="ly:'+k+'"'+(L===k?' aria-pressed="true"':'')+'>'+t+'</button>'};
  return '<div class="aa-s"><small>'+T('Layout','అమరిక','रूप')+'</small><div class="aa-g">'+b('a','A')+b('b','B')+b('c','C')+b('d','D ★')+'</div><p class="aa-ly">'+{a:T('Picture strip on top','పైన చిత్రం పట్టీ','ऊपर चित्र की पट्टी'),b:T('Verse on the picture','చిత్రంపై శ్లోకం','चित्र पर श्लोक'),c:T('Picture beside the meaning','భావం పక్కన చిత్రం','अर्थ के पास चित्र'),d:T('Picture and meaning as one card','చిత్రం, భావం ఒకే కార్డులో','चित्र और अर्थ एक कार्ड में')}[L]+'</p></div>'
  +'<div class="aa-s"><small>'+T('Verse size','శ్లోకం పరిమాణం','श्लोक का आकार')+'</small><div class="aa-g"><button data-a28p="fit:1"'+(f?' aria-pressed="true"':'')+'>'+T('Fit to screen ★','స్క్రీన్‌కు సరిపడా ★','स्क्रीन भर ★')+'</button><button data-a28p="fit:0"'+(f?'':' aria-pressed="true"')+'>'+T('Fixed size','స్థిర పరిమాణం','तय आकार')+'</button></div></div>'};
 var c=document.createElement('style');c.id='b629css';c.textContent=
  '#b20tp .t20-2:has(.ly28){display:block!important}#b20tp .ly28{display:flex;flex-direction:column;gap:10px;width:100%;min-width:0;grid-column:1/-1;box-sizing:border-box;height:auto!important;max-height:none!important;overflow:visible!important}#b20tp .ly28>*{flex:none!important;min-height:auto}'
  +'#b20tp .ly28 .t20-v .t20-l{font-size:var(--f28,inherit)!important;line-height:1.5}#b20tp .ly28 .t20-v{margin:0}'
  +'#b20tp .ly28 img.t20-i{display:block;width:100%;height:auto;border-radius:16px;object-fit:cover;background:#f3e6c8;border:1.5px solid #ecdcb8;cursor:zoom-in}'
  +'#b20tp .ly28 .ly-pa{max-height:24vh;object-position:50% 25%}#b20tp .ly28 .ly-pd{max-height:34vh;object-position:50% 25%;border:0!important;border-radius:0!important}'
  +'#b20tp .ly-m{border-radius:18px;background:#fff3d6;border:1.5px solid #ecc98a;padding:12px 14px;color:#2e2220}#b20tp .ly-mt b{display:block;color:#6d1a27;font-size:1rem;line-height:1.35}#b20tp .ly-mt p{margin:4px 0 0;font-size:1rem;line-height:1.5}#b20tp .ly-mp:not(.op){display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;cursor:pointer}#b20tp .ly-po{border:0;background:transparent}'
  +'#b20tp .ly-md{padding:0;overflow:hidden}#b20tp .ld.lg .ly-pd{max-height:20vh}#b20tp .la.lg .ly-pa{max-height:15vh}#b20tp .lb.lg .ly-bp{padding-top:min(26vh,200px)}#b20tp .lg .ly-mp:not(.op){-webkit-line-clamp:2}#b20tp .ly-md .ly-mt{padding:10px 14px 12px}'
  +'#b20tp .ly-mc{display:flex;gap:12px;align-items:flex-start}#b20tp .ly-mc .ly-pc{flex:none;width:38%!important;max-width:170px;height:auto;max-height:200px;object-position:50% 25%;border-radius:12px}'
  +'#b20tp .ly-bp{position:relative;border-radius:20px;overflow:hidden;background:#3a2a1a center 20%/cover no-repeat;padding-top:min(46vh,300px)}#b20tp .ly-bp .ly-pb{position:absolute;inset:0;height:100%!important;border:0!important;border-radius:0!important;opacity:0;cursor:zoom-in}'
  +'#b20tp .ly-bv{position:relative;background:linear-gradient(to top,rgba(28,16,8,.94),rgba(28,16,8,.82) 70%,rgba(28,16,8,0));padding:40px 0 0;pointer-events:none}#b20tp .ly-bv>*{pointer-events:auto}'
  +'#b20tp .ly-bv .t20-v{background:transparent!important;border:0!important;box-shadow:none!important;color:#fff}#b20tp .ly-bv .t20-v *{color:#fff!important}#b20tp .ly-bv .t20-v .t20-l.on{background:rgba(255,224,138,.18)}#b20tp .ly-bv .n26{background:rgba(255,255,255,.14)!important;border-color:rgba(255,255,255,.4)!important}'
  +'#b20tp .ly-ri{margin-top:6px}#b20tp .ly-ri summary{font-weight:700;font-size:.85rem;color:#7a4a08;cursor:pointer}#b20tp .ly-ri p{font-size:.95rem}'
  +'#b20tp .ly28 .t23-h:not([open]){align-self:flex-start;margin:0;padding:0;border:0;background:transparent;box-shadow:none}#b20tp .ly28 .t23-h:not([open])>summary{display:inline-flex;align-items:center;min-height:38px;padding:0 14px;border-radius:99px;border:1.5px solid #e8b04a;background:#fff3d6;color:#7a4a08;font:700 .85rem system-ui,sans-serif;list-style:none}#b20tp .ly28 .t23-h:not([open])>summary::-webkit-details-marker{display:none}'
  +'#b20tp .ly28 .g26{display:none}#aa28 .aa-ly{margin:6px 2px 0;font-size:.82rem;color:#6b5443;text-align:center}';
 document.head.appendChild(c);
})();
