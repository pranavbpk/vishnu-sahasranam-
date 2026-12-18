/* b620 (18 Dec 2026, night). Tiruppāvai reader: one pāśuram at a time, with the owner's pictures (img/tp2), all 30 meanings,
   Chant along and the 30-picture page. Opens from everywhere the old reader did; the old one-page reader stays under "Read all on one page".
   Sound: audio/tp/pNN.m4a + one line in content/stotras/tiruppavai-audio.json: {"3":[start of line 1 .. line 8, in seconds]}.
   Home is NOT changed. Picture card for Mārgaḻi = setting S.mg20 'p' (off by default). */
(function(){
var W=window,O=null,D=null,ME={},AU={},st={v:'read',n:1,k:-1,on:false},tm=0,A=null,TMP={4:1,24:1}; /* 4 and 24: booklet picture until the owner's new ones come */
function T(e,t,h){return S.lang==='te'&&t?t:S.lang==='hi'&&h?h:e}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function mg(){try{var t=b83Today();return t.sp&&t.sp.k==='dhm'?(t.sp.n||1):0}catch(e){return 0}}
function sc(){return S.rdsc||(S.lang==='hi'?'d':S.lang==='te'||S.main==='te'?'t':'l')}
function tx(l){var s=sc();return esc(s==='d'?W.b10Sc.d(l):s==='l'?W.b10Sc.l(l):l)}
function P(n){return D.parts[n]} /* 0 = taniyan */
function ln(n){return P(n).l.filter(function(l){return l!=='~'})}
function pic(n,lz){return n&&!TMP[n]?'<img class="t20-i" src="img/tp2/p'+n+'.webp" width="762" height="303" alt=""'+(lz?' loading="lazy"':'')+'>':'<span class="t20-i bk"><img src="img/tp/'+(n?'p'+n:'taniyan')+'.webp" alt=""'+(lz?' loading="lazy"':'')+'></span>'}
function nm(n){return n?T('Pāśuram ','పాశురము ','पाशुरम ')+n:T('Taniyan','తనియన్','तनियन्')}
function get(u,d){return fetch(u).then(function(r){return r.ok?r.json():d}).catch(function(){return d})}
function load(cb){if(D)return cb();Promise.all([get('content/stotras/tiruppavai.json',null),get('content/stotras/tiruppavai-meanings.json',{}),get('content/stotras/tiruppavai-audio.json',{})]).then(function(r){
 if(!r[0]){old();return}D=r[0];ME=r[1].m||{};AU=r[2]||{};cb()})}
function old(){var x=document.createElement('button');x.setAttribute('data-b10','rdo');x.setAttribute('data-v','tp');x.setAttribute('data-old','1');x.style.display='none';document.body.appendChild(x);x.click();x.remove()}
function stop(){clearTimeout(tm);tm=0;st.on=false;if(A){try{A.pause()}catch(e){}}}
function shut(){stop();A=null;if(O){O.remove();O=null}document.body.classList.remove('b10-lock')}
function open(v){load(function(){if(O)O.remove();O=document.createElement('div');O.id='b20tp';document.body.appendChild(O);document.body.classList.add('b10-lock');st.v=v||'read';st.n=mg()||st.n||1;st.k=-1;stop();draw(1)})}
function head(){var s=sc(),m=mg(),h='<div class="t20-h"><div class="t20-r"><button class="t20-x" data-t20="x" aria-label="Close">✕</button><b>'+T('Tiruppāvai','తిరుప్పావై','तिरुप्पावै')+'</b><button class="t20-a" data-t20="fs" data-v="-1">A−</button><button class="t20-a" data-t20="fs" data-v="1">A+</button></div>'
 +'<div class="t20-r"><span class="t20-sg">'+[['read',T('Read','చదవండి','पढ़ें')],['chant',T('Chant along','పాడండి','साथ गाएँ')],['all',T('All 30','అన్నీ 30','सभी 30')]].map(function(x){return '<button data-t20="v" data-v="'+x[0]+'" aria-pressed="'+(st.v===x[0])+'">'+x[1]+'</button>'}).join('')+'</span><span class="t20-sg s">'+[['t','తె'],['d','हि'],['l','En']].map(function(x){return '<button data-t20="sc" data-v="'+x[0]+'" aria-pressed="'+(s===x[0])+'">'+x[1]+'</button>'}).join('')+'</span></div>';
 if(st.v!=='all'){h+='<div class="t20-p">';for(var i=0;i<=30;i++)h+='<button data-t20="n" data-v="'+i+'" aria-pressed="'+(i===st.n)+'"'+(i===m&&m?' class="t"':'')+(i?'':' aria-label="Taniyan"')+'>'+(i||'🙏')+'</button>';h+='</div>'}
 return h+'</div>'}
function bar(){var a=AU[st.n],go=st.on?'❚❚ '+T('Pause','ఆపండి','रोकें'):'▶ '+(a?T('Listen','వినండి','सुनें'):T('Start','మొదలు','शुरू')),b=function(d,t,x){return '<button class="n" data-t20="s" data-v="'+d+'"'+(x?' disabled':'')+'>'+t+'</button>'};
 return '<div class="t20-b"><div>'+b(-1,'‹ '+T('Back','వెనుక','पीछे'),st.n<1)+(a||st.v==='chant'?'<button class="go" data-t20="play">'+go+'</button>':'<span class="so">🎧 '+T('Sound coming soon','ఆడియో త్వరలో','ध्वनि जल्द')+'</span>')+b(1,T('Next','తర్వాత','आगे')+' ›',st.n>29)+'</div>'
 +(st.v==='chant'&&!a?'<p>'+T('No recording yet. The lines move by themselves.','ఆడియో ఇంకా లేదు. వరుసలు వాటంతట అవే కదులుతాయి.','रिकॉर्डिंग अभी नहीं। पंक्तियाँ अपने आप चलती हैं।')+' <button data-t20="sp">'+({s:T('Slow','నెమ్మది','धीमा'),f:T('Fast','వేగం','तेज़')}[S.sp20]||T('Normal','మామూలు','सामान्य'))+' ▾</button></p>':'')+'</div>'}
function mean(){var m=ME[st.n];if(!m)return '';var l=S.mn20||(S.lang==='te'?'te':'en');return '<details class="t20-c t20-m"'+(S.mo20==='0'?'':' open')+'><summary>📖 '+T('Meaning','భావము','अर्थ')+'<span class="t20-sg s">'+[['en','EN'],['te','తె']].map(function(x){return '<button data-t20="ml" data-v="'+x[0]+'" aria-pressed="'+(l===x[0])+'">'+x[1]+'</button>'}).join('')+'</span></summary><p>'+esc(m[l])+'</p></details>'}
function body(){var n=st.n,m=mg(),L,h;
 if(st.v==='all'){h='<div class="t20-g">';for(var i=1;i<=30;i++)h+='<button data-t20="o" data-v="'+i+'"'+(i===m?' class="t"':'')+'>'+pic(i,1)+'<span><b>'+i+(i===m?' · '+T('Today','ఈరోజు','आज'):'')+'</b>'+tx(P(i).l[0].split(' ').slice(0,2).join(' ').replace(/[,!]$/,''))+'</span></button>';return h+'</div><button class="t20-o" data-t20="old">📜 '+T('Read all on one page','అన్నీ ఒకే పేజీలో చదవండి','सब एक पृष्ठ पर पढ़ें')+'</button>'}
 if(st.v==='chant'){L=ln(n);var c=Math.max(0,st.k);return '<div class="t20-c">'+pic(n)+'<div class="t20-k" data-t20="nx"><p>'+(c?tx(L[c-1]):'&nbsp;')+'</p><p class="c">'+tx(L[c])+'</p><p>'+(L[c+1]?tx(L[c+1]):'&nbsp;')+'</p></div><div class="t20-s">'+L.map(function(x,i){return '<i'+(i<=st.k?' class="d"':'')+'></i>'}).join('')+'</div></div><p class="t20-t">'+T('Tap the words for the next line','తర్వాతి వరుసకు పదాలపై నొక్కండి','अगली पंक्ति के लिए शब्दों पर दबाएँ')+'</p>'}
 var k=-1;L=P(n).l.map(function(l){if(l==='~')return '<i class="g"></i>';k++;return '<div class="t20-l'+(k===st.k?' on':'')+'" data-k="'+k+'">'+tx(l)+'</div>'}).join('');
 return '<div class="t20-2"><div class="t20-c">'+pic(n)+'</div><div><div class="t20-c t20-v"><div class="t20-n">'+nm(n)+(n&&n===m?' <small>'+T('Today · Mārgaḻi day ','ఈరోజు · మార్గళి ','आज · मार्गऴि ')+m+'</small>':'')+'</div>'+L+'</div>'+mean()+'</div></div>'}
function draw(top){if(!O)return;var pp=O.querySelector('.t20-p'),x=pp?pp.scrollLeft:0,y=O.scrollTop;O.className='fs'+Math.max(-1,Math.min(3,+S.rdfs||0))+' '+st.v+(sc()==='l'?' lat':'');
 O.innerHTML=head()+'<div class="t20-w">'+body()+'<p class="t20-f">'+T('Text and meanings are drafts for guru review.','పాఠం, భావం గురువు పరిశీలన కోసం ఉన్న ముసాయిదా.','पाठ और अर्थ गुरु की समीक्षा के लिए प्रारूप हैं।')+'</p></div>'+(st.v==='all'?'':bar());
 pp=O.querySelector('.t20-p');if(pp){pp.scrollLeft=x;if(top){var o=pp.querySelector('[aria-pressed=true]');pp.scrollLeft=o.offsetLeft-pp.offsetLeft-pp.clientWidth/2+22}}
 O.scrollTop=top?0:y}
function mark(k){if(k===st.k||!O)return;st.k=k;if(st.v==='chant')draw();else O.querySelectorAll('.t20-l').forEach(function(e){e.classList.toggle('on',+e.getAttribute('data-k')===k)})}
function step(){if(!st.on)return;var L=ln(st.n);if(st.k>=L.length-1){stop();st.k=-1;draw();return}st.k++;draw();tm=setTimeout(step,{s:7500,f:3800}[S.sp20]||5500)}
function play(){if(st.on){stop();draw();return}var a=AU[st.n];st.on=true;
 if(!a){if(st.k>=ln(st.n).length-1)st.k=-1;step();return}
 var u='audio/tp/p'+('0'+st.n).slice(-2)+'.m4a';if(!A||A.t20!==u){A=new Audio(u);A.t20=u;(function(me){
  me.addEventListener('timeupdate',function(){if(me!==A||!st.on)return;var k=0,c=me.currentTime,g=AU[st.n]||[];while(k+1<g.length&&c>=g[k+1]-.1)k++;mark(k)});
  me.addEventListener('ended',function(){if(me!==A)return;st.on=false;st.k=-1;draw()});
  me.addEventListener('pause',function(){if(me===A&&st.on&&!me.ended){st.on=false;draw()}})})(A)}
 var p=A.play();if(p&&p.catch)p.catch(function(){if(st.on){st.on=false;draw()}});draw()}
function go(n){stop();A=null;st.n=Math.max(0,Math.min(30,n));st.k=-1;draw(1)}
W.addEventListener('click',function(e){var q=e.target.closest;if(!q)return;
 var o=e.target.closest('[data-b10="rdo"][data-v="tp"]');if(o&&!o.hasAttribute('data-old')){e.stopPropagation();e.preventDefault();var sh=document.getElementById('b10rd');if(sh)sh.remove();open(o.getAttribute('data-go19')||'read');return}
 var b=e.target.closest('[data-t20]');if(!b)return;var a=b.getAttribute('data-t20'),v=b.getAttribute('data-v');
 if(a==='home'){e.stopPropagation();e.preventDefault();open(v);return}
 if(a==='set'){S.mg20=v;sv();render();return}
 e.preventDefault();
 if(a==='x')shut();else if(a==='v'){stop();st.v=v;st.k=-1;draw(1)}else if(a==='n')go(+v);else if(a==='s')go(st.n+ +v);else if(a==='o'){st.v='read';go(+v)}
 else if(a==='sc'){S.rdsc=v;sv();draw()}else if(a==='fs'){S.rdfs=Math.max(-1,Math.min(3,(+S.rdfs||0)+ +v));sv();draw()}else if(a==='ml'){S.mn20=v;sv();draw()}
 else if(a==='play')play();else if(a==='sp'){S.sp20=S.sp20==='s'?'':S.sp20==='f'?'s':'f';sv();draw()}else if(a==='nx'){if(AU[st.n]&&st.on)return;var r=st.on;clearTimeout(tm);st.k=(Math.max(0,st.k)+1)%ln(st.n).length;draw();if(r)tm=setTimeout(step,5500)}
 else if(a==='old'){shut();old()}},true);
document.addEventListener('toggle',function(e){if(O&&e.target.classList&&e.target.classList.contains('t20-m')){S.mo20=e.target.open?'':'0';sv()}},true);
var sx=null,sy=0;document.addEventListener('touchstart',function(e){sx=O&&st.v!=='all'&&e.touches.length===1&&O.contains(e.target)&&!e.target.closest('.t20-p')?e.touches[0].clientX:null;sy=e.touches[0].clientY},{passive:true});
document.addEventListener('touchend',function(e){if(sx===null||!O)return;var t=e.changedTouches[0],d=t.clientX-sx;sx=null;if(Math.abs(d)>70&&Math.abs(t.clientY-sy)<50)go(st.n+(d<0?1:-1))},{passive:true});
document.addEventListener('keydown',function(e){if(!O)return;if(e.key==='Escape')shut();else if(st.v!=='all'&&e.key==='ArrowRight')go(st.n+1);else if(st.v!=='all'&&e.key==='ArrowLeft')go(st.n-1)});
document.addEventListener('visibilitychange',function(){if(document.hidden&&tm){stop();draw()}});
/* Home: picture card in place of the small Mārgaḻi row, only when chosen in Settings */
W.b20Set=function(){return '<h2>🪔 '+T('Mārgaḻi on Home','హోమ్‌లో మార్గళి','होम पर मार्गऴि')+'</h2><div class="chips">'+[['',T('Small row (as now) ★','చిన్న వరుస ★','छोटी पंक्ति ★')],['p',T('Picture card','చిత్రం కార్డు','चित्र कार्ड')]].map(function(x){return '<button class="chip" data-t20="set" data-v="'+x[0]+'" aria-pressed="'+((S.mg20||'')===x[0])+'">'+x[1]+'</button>'}).join('')+'</div>'};
function home(){var s=document.getElementById('b89st'),c=document.getElementById('b20hm'),n=S.mg20==='p'&&s?mg():0;document.documentElement.toggleAttribute('data-mg20',!!n);if(!n){if(c)c.remove();return}if(c)return;
 load(function(){var s=document.getElementById('b89st');if(!s||document.getElementById('b20hm')||S.mg20!=='p')return;s.insertAdjacentHTML('afterend','<div id="b20hm" class="notr">'+pic(n)+'<div><b>🪔 '+T('Mārgaḻi · day ','మార్గళి · రోజు ','मार्गऴि · दिन ')+n+'</b><small>'+nm(n)+'</small><p>'+tx(P(n).l[0])+'</p><span><button data-t20="home" data-v="read">'+T('Read','చదవండి','पढ़ें')+'</button><button data-t20="home" data-v="chant">'+T('Chant along','కలిసి పాడండి','साथ गाएँ')+'</button></span></div></div>')})}
var _r=render;render=function(){var r=_r.apply(this,arguments);if(S.mg20==='p'||document.getElementById('b20hm'))[0,80,600].forEach(function(t){t?setTimeout(home,t):home()});return r};
var F='"Noto Serif Telugu","Tiro Devanagari Sanskrit",system-ui,serif',c=document.createElement('style');c.id='b20css';c.textContent=
'html[data-mg20] #b89st{display:none!important}'+
'#b20tp{position:fixed;inset:0;z-index:100000;overflow-y:auto;-webkit-overflow-scrolling:touch;background:#fbf6ec;color:#2e2220;font:16px/1.5 system-ui,-apple-system,sans-serif;text-align:left;--f:clamp(17px,4.4vw,20px)}'+
'#b20tp.fs-1{--f:15px}#b20tp.fs1{--f:22px}#b20tp.fs2{--f:25px}#b20tp.fs3{--f:29px}'+
'#b20tp *{box-sizing:border-box}#b20tp button{font:600 14px/1.2 system-ui,-apple-system,sans-serif;color:#5a3a12;background:none;border:0;margin:0;padding:0;min-height:44px;width:auto;box-shadow:none;cursor:pointer}'+
'#b20tp .t20-h{position:sticky;top:0;z-index:3;background:#fbf6ec;padding:calc(6px + env(safe-area-inset-top,0px)) 14px 4px;border-bottom:1px solid #ecdcb8}'+
'#b20tp .t20-r,#b20tp .t20-p{max-width:1000px;margin:0 auto 5px}#b20tp .t20-r{display:flex;align-items:center;gap:8px;justify-content:space-between}#b20tp .t20-r>b{flex:1;font-size:1.25rem;color:#7a1f2b}'+
'#b20tp .t20-x,#b20tp .t20-a{width:44px;border:1.5px solid #d9b56a;border-radius:50%;background:#fff}#b20tp .t20-a{border-radius:12px}'+
'#b20tp .t20-sg{display:inline-flex;border:1.5px solid #d9b56a;border-radius:99px;overflow:hidden;background:#fff}#b20tp .t20-sg button{padding:0 11px;min-height:40px;white-space:nowrap}#b20tp .t20-sg button[aria-pressed=true]{background:#0f6b6b;color:#fff}#b20tp .t20-sg.s button{padding:0 9px}'+
'#b20tp .t20-p{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none}#b20tp .t20-p::-webkit-scrollbar{display:none}#b20tp .t20-p button{flex:0 0 44px;height:44px;border-radius:50%;border:1.5px solid #e0c48a;background:#fff}#b20tp .t20-p .t{border:2.5px solid #e8890c}#b20tp .t20-p [aria-pressed=true]{background:#7a1f2b;color:#fff}'+
'#b20tp .t20-w{max-width:520px;margin:0 auto;padding:10px 14px calc(120px + env(safe-area-inset-bottom,0px))}#b20tp .t20-c{background:#fffdf8;border:1.5px solid #ecdcb8;border-radius:18px;overflow:hidden;margin-bottom:12px}'+
'.t20-i{display:block;width:100%;height:auto;aspect-ratio:762/303;object-fit:cover;margin:0}.t20-i.bk{position:relative;background:#fff6df}.t20-i.bk img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain}'+
'#b20tp .t20-v{padding:11px 14px}#b20tp .t20-n{font-weight:700;font-size:1.08rem;color:#7a1f2b;margin-bottom:4px}#b20tp .t20-n small{display:inline-block;margin-left:4px;padding:2px 9px;border-radius:99px;background:#ffedbd;color:#7a5200;font-size:13px}'+
'#b20tp .t20-l{font:600 var(--f)/1.5 '+F+';color:#3b1d12;padding:3px 4px 3px 24px;text-indent:-18px;margin:0 -6px;border-radius:10px}#b20tp .t20-l.on{background:#ffe9a8;color:#7a1f2b}#b20tp .g{display:block;height:10px}#b20tp.lat .t20-l{font-family:system-ui,-apple-system,sans-serif;font-weight:500}'+
'#b20tp summary{display:flex;align-items:center;justify-content:space-between;padding:8px 14px;font-weight:700;color:#0f5c5c;cursor:pointer;list-style:none}#b20tp summary::-webkit-details-marker{display:none}#b20tp .t20-m p{margin:0;padding:2px 14px 14px;font-size:calc(var(--f) - 1px);line-height:1.6}'+
'#b20tp .t20-k{min-height:230px;padding:18px 12px;display:flex;flex-direction:column;justify-content:center;gap:12px;text-align:center;cursor:pointer}#b20tp .t20-k p{margin:0;font:500 var(--f)/1.5 '+F+';color:#80694f}#b20tp .t20-k .c{font-size:calc(var(--f)*1.5);font-weight:700;color:#7a1f2b}#b20tp .t20-s{display:flex;gap:4px;padding:0 14px 14px}#b20tp .t20-s i{flex:1;height:5px;border-radius:3px;background:#ecdcb8}#b20tp .t20-s .d{background:#c9973a}'+
'#b20tp .t20-t,#b20tp .t20-f{text-align:center;font-size:13px;color:#6b5443;margin:4px 0 10px}'+
'#b20tp .t20-g{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}#b20tp .t20-g button{display:flex;flex-direction:column;overflow:hidden;border:1.5px solid #ecdcb8;border-radius:14px;background:#fffdf8;text-align:left}#b20tp .t20-g .t{border:2.5px solid #e8890c}#b20tp .t20-g span:not(.t20-i){padding:7px 10px;font:600 14px/1.4 '+F+';color:#3b1d12}#b20tp .t20-g b{display:block;color:#7a1f2b}'+
'#b20tp .t20-o{display:block;width:100%;margin:14px 0;border:1.5px solid #d9b56a;border-radius:14px;background:#fff;min-height:50px}'+
'#b20tp .t20-b{position:fixed;left:0;right:0;bottom:0;z-index:4;background:#fffdf8;border-top:1px solid #ecdcb8;padding:7px 14px calc(7px + env(safe-area-inset-bottom,0px))}#b20tp .t20-b>div{max-width:492px;margin:auto;display:flex;align-items:center;justify-content:space-between;gap:8px}#b20tp .t20-b .n{border:1.5px solid #d9b56a;border-radius:99px;padding:0 13px;background:#fff!important}#b20tp .t20-b .n:disabled{opacity:.35}#b20tp .t20-b .go{min-height:50px;padding:0 24px;border-radius:99px;background:#0f6b6b;color:#fff;font-size:16px}#b20tp .so{font-size:14px;color:#6b5443;text-align:center}#b20tp .t20-b p{margin:0;text-align:center;font-size:13px;color:#6b5443}#b20tp .t20-b p button{color:#0f5c5c;padding:0 4px;min-height:36px}'+
'@media(min-width:800px){#b20tp.read .t20-w,#b20tp.all .t20-w{max-width:1028px}#b20tp .t20-2{display:grid;grid-template-columns:46fr 54fr;gap:18px;align-items:start}#b20tp .t20-2>.t20-c{position:sticky;top:165px}#b20tp .t20-g{grid-template-columns:repeat(4,minmax(0,1fr))}}'+
'#b20hm{margin:0 0 12px;background:#fffdf8;border:1.5px solid #d9b56a;border-radius:18px;overflow:hidden;text-align:left;color:#3b1d12}#b20hm>div{padding:10px 14px 13px}#b20hm b{font-size:1.08rem;color:#7a1f2b}#b20hm small{margin-left:8px;padding:2px 9px;border-radius:99px;background:#ffedbd;color:#7a5200;font-size:13px;font-weight:600}#b20hm p{margin:5px 0 10px;font:600 18px/1.5 '+F+'}#b20hm div>span{display:flex;gap:8px}#b20hm button{flex:1;min-height:46px;border-radius:99px;border:1.5px solid #0f6b6b;background:#0f6b6b;color:#fff;font:700 15px system-ui,sans-serif}#b20hm button+button{background:#fff;color:#0f5c5c}';
document.head.appendChild(c);if(S.mg20==='p')render();
})();
