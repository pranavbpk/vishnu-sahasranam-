/* ===== b634 ===== */
/* b634 (23 Dec 2026). Owner said yes to: a short return after missed days, Home with only my stotras, a privacy page.
   1 Easy return (S.er): last practice 3 or more days ago → day 1 and 2 one known verse, day 3 up to 3 revisions, then normal.
     Overdue revisions are spread out (at most 3 a day per stotra) so no pile waits; the real dates are kept in S.er.o and come
     back when he taps "Do my full practice" (S.erX = that day). An easy day never moves S.pos (LST.er).
   2 My stotras (S.my34, 1 to 3 of vsn/hc/tp/nk/lk): only these show in Today's practice. Progress of the others is kept.
   3 Privacy: content/privacy.json → You › Privacy and privacy.html (tools/make-privacy.py). */
function t34(e,t,h){return S.lang==='te'&&t?t:S.lang==='hi'&&h?h:e}
/* ---- 1 easy return ---- */
function erPlan(){return !!(S.er&&S.learned.length)}
function erOn(){return erPlan()&&S.er.l!==tdy()&&S.doneDay!==tdy()}
function erRevs(){var o={};for(var k in (S.trk||{}))if(k!==TRK&&S.trk[k]&&S.trk[k].rev)o[k]=S.trk[k].rev;o[TRK]=S.rev;return o}
function erBack(){var o=S.er&&S.er.o||{},R=erRevs();for(var k in o)for(var n in o[k]){var r=R[k]&&R[k][n];if(r&&r.due===o[k][n][1])r.due=o[k][n][0]}}
function erStart(){var R=erRevs(),td=dnum(tdy()),o={};for(var k in R){var L=Object.keys(R[k]).filter(function(n){var r=R[k][n];return r&&r.due&&dnum(r.due)<=td}).sort(function(a,b){return (R[k][b].stage||0)-(R[k][a].stage||0)||a-b});
  o[k]={};L.forEach(function(n,i){var d=k!==TRK?3+Math.floor(i/3):i<2?i:2+Math.floor((i-2)/3),nd=addDays(d);o[k][n]=[R[k][n].due,nd];R[k][n].due=nd})}
 S.er={n:0,d:tdy(),l:'',o:o};sv()}
function erTick(){if(typeof PVW!=='undefined'&&PVW||S.erX===tdy()||S.doneDay===tdy()||!S.learned.length||lastGap()<3)return;if(S.er){if(S.er.d===tdy())return;erBack()}erStart()}
function erDone(){if(!S.er)return '';S.er.n++;S.er.l=tdy();if(S.er.n>=3){S.er=null;return t34('Welcome back. From tomorrow, your normal practice.','మళ్ళీ స్వాగతం. రేపటి నుండి మీ మామూలు ప్రాక్టీస్.','फिर से स्वागत है। कल से आपका सामान्य अभ्यास।')}return t34('Good start. Tomorrow is short too.','మంచి ఆరంభం. రేపు కూడా చిన్నదే.','अच्छी शुरुआत। कल भी छोटा अभ्यास।')}
function erFull(){erBack();S.er=null;S.erX=tdy();sv()}
var _mk34=mkList;mkList=function(){var L=_mk34();if(!erOn())return L;L=L.filter(function(x){return x.r}).slice(0,[1,1,3][S.er.n]||3);
 if(!L.length)for(var i=S.learned.length-1;i>=0;i--){var q=vIdx(S.learned[i]);if(q>=0){L=[{i:q,r:1,rt:'free'}];break}}L.er=1;return L};
/* ---- 2 my stotras ---- */
function fam34(){return ST31[TRK]?TRK:'vsn'}
function my34(){if(!Array.isArray(S.my34)||!S.my34.length){var L=[fam34()],P=function(k){return trkProg(k)};['vsn'].concat(Object.keys(ST31)).filter(function(k){return L.indexOf(k)<0&&P(k)>0&&!(S.off31||{})[k]}).sort(function(a,b){return P(b)-P(a)}).forEach(function(k){if(L.length<3)L.push(k)});S.my34=L}return S.my34}
/* learning a stotra adds it; with 3 already chosen, ask which one should rest */
function my34Add(id){var k=ST31[id]?id:'vsn',L=my34();if(L.indexOf(k)>=0)return true;if(L.length<3){L.push(k);sv();return true}my34Open(k);return false}
function my34Btn(){return '<button class="my34b" data-my34="open">🪷 '+t34('Choose my stotras','నా స్తోత్రాలు ఎంచుకోండి','मेरे स्तोत्र चुनें')+' <small>'+my34().length+' '+t34('of 3','/ 3','/ 3')+'</small></button>'}
/* ===== b634 end block ===== */
/* ===== b634 (screens) ===== */
(function(){
 var W=window,T=t34,NM={vsn:['Vishnu Sahasranamam','విష్ణు సహస్రనామం','विष्णु सहस्रनाम']},want='';
 function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
 function sheet(id,t,h){var o=document.getElementById(id);if(!o){o=document.createElement('div');o.id=id;o.className='notr sh34';document.body.appendChild(o)}var b=o.querySelector('.s34-b'),y=b?b.scrollTop:0;
  o.innerHTML='<div class="s34-w" role="dialog" aria-modal="true"><div class="s34-t"><b>'+t+'</b><button data-s34="x" aria-label="'+T('Close','మూసివేయండి','बंद करें')+'">✕</button></div><div class="s34-b">'+h+'</div></div>';o.querySelector('.s34-b').scrollTop=y;return o}
 function shut(o){if(!o)return;var my=o.id==='my34';o.remove();if(my){want='';if(my34().indexOf(fam34())<0)st31Go(my34()[0]);else render(1)}}
 /* ---- my stotras ---- */
 function prog(k){if(k!=='vsn')return [trkProg(k),ST31[k].c];return [trkProg('vsn'),108]}
 function myDraw(){var L=my34(),full=L.length>=3;
  sheet('my34','🪷 '+T('My stotras','నా స్తోత్రాలు','मेरे स्तोत्र'),'<p>'+(want&&full?T('You already have 3. Tap one to rest it, then add the new one.','ఇప్పటికే 3 ఉన్నాయి. ఒకదాన్ని ఆపి, కొత్తది చేర్చండి.','पहले से 3 हैं। एक को विराम दें, फिर नया जोड़ें।'):T('Choose 1 to 3 for Today’s practice. One is best to begin with.','ఈరోజు ప్రాక్టీస్ కోసం 1 నుండి 3 ఎంచుకోండి. మొదట ఒకటే మంచిది.','आज के अभ्यास के लिए 1 से 3 चुनें। शुरुआत में एक ही अच्छा है।'))+'</p>'
   +['vsn'].concat(Object.keys(ST31)).map(function(k){var o=k==='vsn'?null:ST31[k],on=L.indexOf(k)>=0,p=prog(k),off=on?L.length<2:full;return '<button class="m34'+(on?' on':'')+(k===want?' w':'')+'" data-my34="'+k+'" aria-pressed="'+on+'"'+(off?' aria-disabled="true"':'')+'><i style="background-image:url(\''+(o?o.im:IMG)+'\');background-size:'+(o?'cover':'190%')+'"></i><span><b>'+(o?T(o.name,o.te,o.hi):T.apply(null,NM.vsn))+'</b><small>'+p[0]+' / '+p[1]+' '+T('learned','నేర్చుకున్నవి','सीखे')+'</small></span><em>'+(on?'✓':'＋')+'</em></button>'}).join('')
   +'<p class="s34-m" role="status">'+T('Resting one keeps all its progress. Every stotra is always in Learn.','ఆపినా ప్రగతి అంతా భద్రం. అన్ని స్తోత్రాలు ఎప్పుడూ “నేర్చుకోండి”లో ఉంటాయి.','विराम देने पर भी प्रगति सुरक्षित है। सारे स्तोत्र हमेशा “सीखें” में हैं।')+'</p><button class="s34-go" data-s34="x">'+T('Done','సరే','हो गया')+'</button>')}
 W.my34Open=function(k){want=k||'';myDraw()};
 function myTap(k){var L=my34(),i=L.indexOf(k),say=function(t){var m=document.querySelector('#my34 .s34-m');if(m){m.textContent=t;m.classList.add('hot')}};
  if(i>=0){if(L.length<2)return say(T('Keep at least one.','కనీసం ఒకటి ఉండాలి.','कम से कम एक रखें।'));L.splice(i,1);if(want&&want!==k){var w=want;want='';L.push(w);load(w)}sv();return myDraw()}
  if(L.length>=3)return say(T('Three at most. Tap one with ✓ to rest it first.','గరిష్ఠంగా మూడు. ముందు ✓ ఉన్న ఒకదాన్ని ఆపండి.','ज़्यादा से ज़्यादा तीन। पहले ✓ वाले एक को विराम दें।'));L.push(k);load(k);sv();myDraw()}
 function load(k){if(ST31[k])st31Load(k,function(){try{if(!TRKD[k])TRKD[k]=st31Build(k)}catch(e){}if(!document.getElementById('my34'))render(1)})}
 /* ---- easy return card, my stotras link ---- */
 function today(){document.querySelectorAll('#app .er34,#app .my34l').forEach(function(x){x.remove()});if(view!=='home'||HT!=='today'||OWNP||LP)return;var c=document.querySelector('#app .tcard');if(!c)return;
  if(erPlan()){var dn=!erOn(),n=dn?S.er.n:S.er.n+1,h=c.querySelector('.thead'),x='<div class="er34 notr"><div><b>🌱 '+(dn?T('Short day ','చిన్న రోజు ','छोटा दिन ')+n+T(' of 3 done',' / 3 పూర్తయింది',' / 3 पूरा'):T('Easy return · day ','తేలికగా మళ్ళీ మొదలు · రోజు ','आसान वापसी · दिन ')+n+T(' of 3',' / 3',' / 3'))+'</b><small>'+(dn?(n<2?T('Tomorrow: one more verse you know.','రేపు: మీకు వచ్చిన ఇంకో శ్లోకం.','कल: एक और श्लोक जो आपको आता है।'):T('Tomorrow: a short revision.','రేపు: చిన్న రివిజన్.','कल: छोटा रिवीज़न।')):n<3?T('Just one verse you know, about 3 minutes.','మీకు వచ్చిన ఒక్క శ్లోకం, సుమారు 3 నిమిషాలు.','बस एक श्लोक जो आपको आता है, लगभग 3 मिनट।'):T('A short revision. Tomorrow, back to normal.','చిన్న రివిజన్. రేపటి నుండి మామూలుగా.','छोटा रिवीज़न। कल से सामान्य।'))+'</small></div>'+(dn?'':'<button data-er34="full">'+T('Do my full practice','పూర్తి ప్రాక్టీస్ చేస్తాను','पूरा अभ्यास करूँगा')+'</button>')+'</div>';
   if(h)h.insertAdjacentHTML('afterend',x);else c.insertAdjacentHTML('afterbegin',x)}
  if(!erPlan()&&my34().length>1){var k=c.querySelector('.tck,.tts');if(k)k.insertAdjacentHTML('afterend','<button class="my34l notr" data-my34="open">🪷 '+T('My stotras','నా స్తోత్రాలు','मेरे स्तोत्र')+': '+my34().length+' · '+T('Change','మార్చండి','बदलें')+' ›</button>')}}
 function learn(){if(view!=='home'||HT!=='lib'||OWNP||LP||document.querySelector('#app .my34b'))return;var a=document.querySelector('#app .rlist [data-act="st31go"][data-v="lk"]'),l=a&&a.closest('.rlist');if(l)l.insertAdjacentHTML('beforebegin',my34Btn())}
 /* ---- privacy ---- */
 var PV=null,ask=0,msg='';
 function pvDraw(){var l=S.lang==='te'||S.lang==='hi'?S.lang:'en',on=typeof b97On==='function'&&b97On()&&B97ME;
  sheet('pv34','🔒 '+esc(PV.title[l]),'<p class="pv-l">'+esc(PV.lead[l])+'</p>'+PV.parts.map(function(p){return '<h3>'+p.ic+' '+esc(p[l][0])+'</h3><ul>'+p[l][1].map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul>'}).join('')
   +(on?'<button class="pv-d" data-pv34="del">🗑 '+(ask?T('Tap again to delete it for good','శాశ్వతంగా తొలగించడానికి మళ్ళీ నొక్కండి','हमेशा के लिए मिटाने को फिर दबाएँ'):T('Delete my online backup','నా ఆన్‌లైన్ బ్యాకప్ తొలగించు','मेरा ऑनलाइन बैकअप मिटाएँ'))+'</button>':'')+'<p class="s34-m" role="status">'+esc(msg)+'</p>')}
 W.pv34=function(){ask=0;msg='';if(typeof b97On==='function'&&b97On()&&B97ME===null)b97Me().then(function(){if(document.getElementById('pv34')&&PV)pvDraw()});if(PV)return pvDraw();
  fetch('content/privacy.json').then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){PV=j;pvDraw()}).catch(function(){sheet('pv34','🔒 '+T('Your privacy','మీ గోప్యత','आपकी निजता'),'<p>'+T('Could not open it. Please try again when online.','తెరవలేకపోయాం. ఇంటర్నెట్ ఉన్నప్పుడు మళ్ళీ ప్రయత్నించండి.','खुल नहीं सका। इंटरनेट होने पर फिर कोशिश करें।')+'</p>')})};
 function del(){if(!ask){ask=1;return pvDraw()}ask=0;fetch('/api/progress',{method:'DELETE',credentials:'same-origin'}).then(b97Err).then(function(){S.b93auto='0';S.b93bk=0;sv();msg=T('✓ Deleted. Automatic backup is off. Your progress on this phone is unchanged.','✓ తొలగించాం. ఆటో బ్యాకప్ ఆఫ్. ఈ ఫోన్‌లో ప్రగతి అలాగే ఉంది.','✓ मिट गया। अपने-आप बैकअप बंद है। इस फ़ोन की प्रगति वैसी ही है।')}).catch(function(){msg=T('Could not delete it. Sign in again under Back up my progress, then try once more.','తొలగించలేకపోయాం. మళ్ళీ సైన్ ఇన్ చేసి ప్రయత్నించండి.','मिटा नहीं सके। फिर साइन इन करके कोशिश करें।')}).then(function(){if(document.getElementById('pv34'))pvDraw()})}
 function row(){if(view!=='home'||HT!=='me'||OWNP||document.querySelector('#app [data-pv34]'))return;var a=document.querySelector('#app [data-act="tc27"]');if(!a)return;var c=a.cloneNode(true);c.removeAttribute('data-act');c.setAttribute('data-pv34','open');var b=c.querySelector('b'),m=c.querySelector('small'),f=c.firstElementChild;
  if(b)b.textContent=T('Privacy','గోప్యత','निजता');if(m)m.textContent=T('What the app keeps, and how to delete it','యాప్ ఏమి ఉంచుతుంది, ఎలా తొలగించాలి','ऐप क्या रखता है, और कैसे मिटाएँ');if(f&&f!==b&&!f.contains(b))f.textContent='🔒';a.insertAdjacentElement('afterend',c)}
 W.addEventListener('click',function(e){var t=e.target;if(!t.closest)return;var o=t.closest('.sh34');if(o&&(t===o||t.closest('[data-s34]'))){e.preventDefault();e.stopPropagation();return shut(o)}
  var b=t.closest('[data-my34],[data-er34],[data-pv34]');if(!b)return;e.preventDefault();e.stopPropagation();var m=b.getAttribute('data-my34');
  if(m)return m==='open'?my34Open(''):myTap(m);if(b.hasAttribute('data-er34')){erFull();render(1);return}if(b.getAttribute('data-pv34')==='del')del();else pv34()},true);
 document.addEventListener('keydown',function(e){if(e.key==='Escape')shut(document.querySelector('.sh34'))});
 var _r=render;render=function(){try{if(view==='home')erTick()}catch(e){}var x=_r.apply(this,arguments);try{today()}catch(e){}try{learn()}catch(e){}try{row()}catch(e){}return x};
 var c=document.createElement('style');c.id='b634css';c.textContent=
  '.sh34{position:fixed;inset:0;z-index:100170;background:rgba(30,20,10,.45);display:flex;align-items:flex-end;justify-content:center}.s34-w{width:100%;max-width:560px;max-height:88vh;display:flex;flex-direction:column;background:#fbf6ec;border-radius:24px 24px 0 0;padding:14px 18px 0;box-sizing:border-box;font:16px/1.5 system-ui,-apple-system,sans-serif;color:#2e2220}.s34-t{display:flex;align-items:center;margin-bottom:4px}.s34-t b{flex:1;font:700 1.25rem Georgia,serif;color:#7a1f2b}.s34-t button{width:44px;height:44px;border-radius:50%;border:1.5px solid #d9b56a;background:#fff;color:#5a3a12;font-size:17px}.s34-b{overflow-y:auto;padding-bottom:calc(18px + env(safe-area-inset-bottom,0px))}.s34-b p{margin:4px 0 12px}'
  +'.m34{display:flex;align-items:center;gap:12px;width:100%;min-height:64px;margin:0 0 8px;padding:8px 12px;border:1.5px solid #e6d3a6;border-radius:16px;background:#fff;color:#2e2220;text-align:left;font:inherit}.m34 i{flex:none;width:46px;height:46px;border-radius:50%;border:2px solid #d9a62e;background-position:50% 18%}.m34 span{flex:1;min-width:0}.m34 b,.m34 small{display:block}.m34 small{color:#6b5443;font-size:.86rem}.m34 em{flex:none;width:32px;height:32px;border-radius:50%;border:1.5px solid #d9b56a;font:700 17px/30px system-ui;text-align:center;color:#5a3a12;box-sizing:border-box}.m34.on{background:#e2f1ee;border-color:#0f6b6b}.m34.on em{background:#0f6b6b;border-color:#0f6b6b;color:#fff}.m34.w{box-shadow:0 0 0 3px #f0c766}'
  +'.s34-m{color:#6b5443;font-size:.9rem}.s34-m.hot{color:#9a1f2e;font-weight:700}.s34-go{width:100%;min-height:50px;border:0;border-radius:99px;background:#0f6b6b;color:#fff;font:700 16px system-ui,sans-serif}'
  +'.sh34 h3{margin:16px 0 2px;font-size:1.05rem;color:#7a1f2b}.sh34 ul{margin:0;padding-left:20px}.sh34 li{margin:5px 0}.pv-l{font-weight:600}.pv-d{width:100%;min-height:48px;margin-top:16px;border:1.5px solid #9a1f2e;border-radius:99px;background:#fff;color:#9a1f2e;font:700 15px system-ui,sans-serif}'
  +'#app .tcard>.er34{order:0}#app .er34{margin:8px 0;padding:11px 14px;border-radius:16px;background:#e6f1dc;border:1.5px solid #a9cf8a;color:#23421a;text-align:left}#app .er34 b{display:block;font-size:1.02rem}#app .er34 small{display:block;color:#35532a!important;font-size:.92rem;line-height:1.4}#app .er34 button{margin:4px 0 -6px;padding:0;min-height:40px;width:auto;border:0;background:none;box-shadow:none;color:#23421a;font:700 .92rem system-ui,sans-serif;text-decoration:underline}'
  +'#app .tcard>.my34l{order:2}#app .my34l{display:block;width:100%;min-height:40px;margin:-6px 0 6px;padding:0;border:0;background:none;box-shadow:none;color:var(--acc,#0f6b6b);font:700 .92rem system-ui,sans-serif;text-align:center}#app .my34b{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;min-height:46px;margin:6px 0 10px;border:1.5px solid #d9b56a;border-radius:99px;background:#fff;color:#5a3a12;font:700 15px system-ui,sans-serif}#app .my34b small{font-weight:600}';
 document.head.appendChild(c);render(1);
})();
