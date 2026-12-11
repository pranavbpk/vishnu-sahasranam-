/* b579 (owner 11 Dec): see tools/patches/p579.py for the list */
function npOff(){return Math.max(0,Math.min(+S.npOff||0,Math.max(0,innerHeight-260)))}
/* drag the Swadhyayam bar / Whole-chant bar up or down; a drag never counts as a tap */
(function(){var D=null,SUP=0;
 document.addEventListener('pointerdown',function(e){var b=e.target.closest&&e.target.closest('#npbar.on,#fcbar.on');if(!b)return;D={y:e.clientY,o:npOff(),bar:b,mv:false}},true);
 document.addEventListener('pointermove',function(e){if(!D)return;var dy=e.clientY-D.y;if(!D.mv&&Math.abs(dy)<7)return;if(!D.mv){D.mv=true;D.bar.classList.add('drag')}if(e.cancelable)e.preventDefault();S.npOff=Math.round(Math.max(0,Math.min(D.o-dy,innerHeight-260)));try{npSync()}catch(x){}try{fcBarSync()}catch(x){}},{capture:true,passive:false});
 function end(){if(!D)return;if(D.mv){SUP=Date.now();D.bar.classList.remove('drag');sv()}D=null}
 document.addEventListener('pointerup',end,true);document.addEventListener('pointercancel',end,true);
 document.addEventListener('click',function(e){if(Date.now()-SUP<450&&e.target.closest&&e.target.closest('#npbar,#fcbar')){e.stopPropagation();e.preventDefault()}},true)})();
/* Parayanam: check the verse end every 40 ms (iPhone's timeupdate can be 250-500 ms late, so a few words of the next verse were heard) */
setInterval(function(){try{if(!fcEl||fcEl.paused||!FCA.one||!FULL||!FCA.k)return;var L=FULL[FCA.k];if(L&&fcEl.currentTime>=L[0]+L[1]-0.15)fcOneTick()}catch(e){}},40);
/* Today's name follows the language: Telugu app or Telugu script -> Telugu; Hindi -> Hindi; else English */
function tdnLg(){try{if(S.lang==='te')return 1;if(S.lang==='hi')return 2;if(S.main==='te')return 1}catch(e){}return 0}
/* full screen practice: which sloka and which verse, under the title */
function fsSub(t){try{if(!S.rpfs||!/^Verse\b/.test(String(t)))return '';var it=LST&&LST[vi],v=it&&V[it.i];if(!v)return '';return '<i class="fsst">🪷 Vishnu Sahasranāmam · '+v.n+' of 108</i>'}catch(e){return ''}}
/* one short line under each tab title: what this tab is for */
var TSUB={sat:['We chant together online, then a short talk, your questions and prasadam. Everyone is welcome.','అందరం కలిసి ఆన్‌లైన్‌లో పారాయణం, తర్వాత చిన్న ప్రవచనం, సందేహాలు, ప్రసాదం. అందరికీ స్వాగతం.','हम मिलकर ऑनलाइन पारायण करते हैं, फिर छोटा प्रवचन, आपके प्रश्न और प्रसाद। सबका स्वागत है।'],
 prac:['Verses you learned come back on time, so they stay with you.','నేర్చుకున్న శ్లోకాలు సమయానికి మళ్ళీ వస్తాయి, గుర్తుండిపోతాయి.','सीखे हुए श्लोक समय पर दोबारा आते हैं, ताकि याद रहें।'],
 lib:['Meanings, stories and how to read, at your own pace.','అర్థాలు, కథలు, ఎలా చదవాలి, మీ వేగంలో.','अर्थ, कथाएँ और पढ़ने का तरीका, अपनी गति से।'],
 me:['Your progress, recordings and settings.','మీ ప్రగతి, రికార్డింగ్‌లు, సెట్టింగ్‌లు.','आपकी प्रगति, रिकॉर्डिंग और सेटिंग।']};
function tabSub(){try{if(view!=='home'||OWNP||HMS||(HT==='lib'&&LP))return;var a=document.querySelector('#app>.fth');if(!a)return;var x=TSUB[HT];if(!x)return;var n=a.nextElementSibling;if(n&&n.classList.contains('tsub'))return;var d=document.createElement('div');d.className='tsub notr';d.textContent=x[S.lang==='te'?1:S.lang==='hi'?2:0];a.parentNode.insertBefore(d,a.nextSibling)}catch(e){}}
/* owner only: My vision (the Nitya Sadhana circle from the owner's notebook, 10 Dec 2026) */
var VISP=[['📖','Learn slokas','Gita, Ramayana, stotras, with meaning','now','Vishnu Sahasranamam: learn, revise, meanings, stories'],
 ['📿','Parayanam','Nitya parayanam','now','Vishnu Sahasranamam Parayanam with sankalpa'],
 ['👥','Satsang','Discourses, chanting together','start','Weekly satsang dates and invites'],
 ['🎧','Swadhyayam','Guru’s classes and books, every day','now','Guru’s classes, notes and recall'],
 ['🪔','Nitya anushthanam','Sandhya, sadachara, Vedic practice','later',''],
 ['🤲','Seva & teach','Feed, help, teach others','later',''],
 ['❓','Dharma sandehalu','Doubts cleared with the right concepts','start','Doubt notes inside Swadhyayam'],
 ['📈','My spiritual journey','Track sadhana over the years','now','Streak, My journey calendar'],
 ['🧘','Japam · meditation · yoga','Daily japa and quiet sitting','later','']];
function visPage(){var n=VISP.length,cx=180,cy=180,R=128,cir='';
 VISP.forEach(function(p,i){var a=-Math.PI/2+i*2*Math.PI/n,x=cx+R*Math.cos(a),y=cy+R*Math.sin(a),c=p[3]==='now'?'#2f7d4f':p[3]==='start'?'#c58a12':'#9a8f86';
  cir+='<line x1="'+cx+'" y1="'+cy+'" x2="'+x.toFixed(1)+'" y2="'+y.toFixed(1)+'" stroke="#e3cf9c" stroke-width="1.2"/>'
   +'<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="36" fill="#fffaf0" stroke="'+c+'" stroke-width="2.4"/>'
   +'<text x="'+x.toFixed(1)+'" y="'+(y-6).toFixed(1)+'" text-anchor="middle" font-size="17">'+p[0]+'</text>'
   +'<text x="'+x.toFixed(1)+'" y="'+(y+12).toFixed(1)+'" text-anchor="middle" font-size="8.6" font-weight="700" fill="#3a2a18">'+({'Learn slokas':'Slokas','Nitya anushthanam':'Anushthanam','Seva & teach':'Seva &amp; teach','Dharma sandehalu':'Doubts','My spiritual journey':'My journey','Japam · meditation · yoga':'Japam · yoga'}[p[1]]||p[1])+'</text>'});
 var svg='<svg class="vis-svg" viewBox="0 0 360 360" role="img" aria-label="My Nitya Sadhana circle"><circle cx="180" cy="180" r="128" fill="none" stroke="#e3cf9c" stroke-width="1.5" stroke-dasharray="3 4"/>'+cir
  +'<circle cx="180" cy="180" r="50" fill="#0f6b6b"/><text x="180" y="172" text-anchor="middle" font-size="10" fill="#f2d48a" font-weight="800">MY NITYA</text><text x="180" y="186" text-anchor="middle" font-size="10" fill="#f2d48a" font-weight="800">SADHANA</text><text x="180" y="200" text-anchor="middle" font-size="8" fill="#fff">app</text></svg>';
 var lab={now:'In the app now',start:'Started',later:'Later'};
 return '<div class="fth"><b>🪷 My vision</b><button class="chip" data-act="mesub" data-v="">‹ Back</button></div>'
  +'<div class="vis-card"><div class="vis-jai">Jai Srimannarayana</div><p class="vis-int">A virtual guru for everyone: to ignite the wish, help each person grow step by step in their sadhana, and lead them towards moksha.</p>'+svg
  +'<div class="vis-key"><span><i style="background:#2f7d4f"></i>In the app now</span><span><i style="background:#c58a12"></i>Started</span><span><i style="background:#9a8f86"></i>Later</span></div></div>'
  +'<div class="vis-list">'+VISP.map(function(p){return '<div class="vis-r vis-'+p[3]+'"><span class="vis-i">'+p[0]+'</span><span class="vis-t"><b>'+p[1]+'</b><small>'+p[2]+'</small>'+(p[4]?'<em>'+p[4]+'</em>':'')+'</span><span class="vis-s">'+lab[p[3]]+'</span></div>'}).join('')+'</div>'
  +'<div class="mute" style="font-size:.8rem;margin:10px 2px">Only you see this page (owner). From your notebook, 10 Dec 2026. Tell Claude when you want to change it.</div>'
  +'<button class="btn ghost" data-act="mesub" data-v="" style="margin-top:6px">‹ Back</button>'}
var _mv579=meView;meView=function(P){if(HMS==='vis'&&OWN)return visPage();return _mv579.apply(this,arguments)};
/* Microsoft: when the daily sign-in ends, try once (per 20 min) to sign in silently; always pass the account so the picker is skipped */
msLogin=function(mode){var v=msRand(),st=msRand(),h='';try{var t=msTok()||{};h=t.mail||localStorage.getItem('sg_hint')||'';sessionStorage.setItem('sg_pkce',v);sessionStorage.setItem('sg_st',st);localStorage.setItem('sg_pkce',v);localStorage.setItem('sg_st',st);if(mode==='none')localStorage.setItem('sg_sil','1');else localStorage.removeItem('sg_sil')}catch(e){}
 crypto.subtle.digest('SHA-256',new TextEncoder().encode(v)).then(function(hh){location.href=MSAUTH+'authorize?client_id='+MSC+'&response_type=code&redirect_uri='+encodeURIComponent(MSRED)+'&response_mode=query&scope='+encodeURIComponent(MSSC)+'&state='+st+'&code_challenge='+b64u(hh)+'&code_challenge_method=S256'+(mode==='none'?'&prompt=none':h?'':'&prompt=select_account')+(h?'&login_hint='+encodeURIComponent(h):'')})};
var _mse579=msExpMsg;msExpMsg=function(){try{var t=msTok();if(t&&t.mail)localStorage.setItem('sg_hint',t.mail);var last=+localStorage.getItem('sg_silt')||0;if(Date.now()-last>20*60000&&navigator.onLine!==false){localStorage.setItem('sg_silt',String(Date.now()));_mse579();setTimeout(function(){msLogin('none')},80);return 'Reconnecting to Microsoft…'}}catch(e){}return _mse579()};
try{var t579=msTok();if(t579&&t579.mail)localStorage.setItem('sg_hint',t579.mail);if(localStorage.getItem('sg_sil')){localStorage.removeItem('sg_sil');if(/Microsoft sign-in:/.test(MSF.err||'')||/Microsoft sign-in:/.test(STUMSG||'')){MSF.err='';STUMSG='Microsoft asks you to sign in again (about once a day). Tap Sign in with Microsoft.'}}}catch(e){}
var _r579=render;render=function(){var r=_r579.apply(this,arguments);tabSub();return r};
