/* b594 (owner 15 Dec, 6:50 am): keep both kinds of meaning step. Setting in You › Language & display:
   "📖 Meaning step": Full meaning (as before) / Heart of the verse (new, to try). Heart = one line + Hear it + one name to keep
   + Chant once more + Full meaning, and "✓ Understood" is counted (S.b94u) for the later Understood/quiz idea. */
var B94T={en:{h:'🪷 The heart of this verse',hear:'▶ Hear it',stop:'⏹ Stop',full:'📖 Full meaning',keep:'🌸 One name to keep today',again:'🔁 Chant it once more, thinking of this',und:'✓ Understood',done:'✓ Understood'},
 te:{h:'🪷 ఈ శ్లోక సారం',hear:'▶ వినండి',stop:'⏹ ఆపండి',full:'📖 పూర్తి అర్థం',keep:'🌸 ఈ రోజు మనసులో ఉంచుకునే నామం',again:'🔁 ఈ భావంతో మరోసారి పఠించండి',und:'✓ అర్థమైంది',done:'✓ అర్థమైంది'},
 hi:{h:'🪷 इस श्लोक का सार',hear:'▶ सुनें',stop:'⏹ रोकें',full:'📖 पूरा अर्थ',keep:'🌸 आज मन में रखने का नाम',again:'🔁 इसी भाव से एक बार और पढ़ें',und:'✓ समझ गया',done:'✓ समझ गया'}};
var B94SPK=false;
function b94Say(n){try{var l=mL(),t=olLine(n);speechSynthesis.cancel();if(B94SPK){B94SPK=false;render();return}var u=new SpeechSynthesisUtterance(t);u.lang={en:'en-IN',te:'te-IN',hi:'hi-IN'}[l]||'en-IN';var pv=pickVoice(l);if(pv)u.voice=pv;u.rate=.9;
 u.onend=u.onerror=function(){B94SPK=false;render()};B94SPK=true;MSEEN[n]=1;sv();speechSynthesis.speak(u);render()}catch(e){B94SPK=false}}
var _mc594=mCard;mCard=function(n){if(S.b94mean!=='h'||!OL[n]||!M[n])return _mc594.apply(this,arguments);var m=M[n],k=LI[mL()]||0,T=B94T[mL()]||B94T.en,u=(S.b94u||{})[n];
 var w=(m.w||[])[0],ml=mL(),lp='<span class="mlp">'+[['en','EN'],['te','తె'],['hi','हि']].map(function(x){return '<button data-act="mlang" data-v="'+x[0]+'"'+(ml===x[0]?' class="on"':'')+'>'+x[1]+'</button>'}).join('')+'</span>';
 return '<div class="mcard2 b94h"><div class="mct"><span>'+T.h+(u?' <i>✓</i>':'')+'</span>'+lp+'</div><p class="b94l">'+olLine(n)+'</p>'
  +'<div class="b94r"><button class="mcp" data-b94="say" data-v="'+n+'">'+(B94SPK?T.stop:T.hear)+'</button><button data-act="mopen" data-v="m">'+T.full+'</button></div>'
  +(w?'<div class="b94k"><small>'+T.keep+'</small><b class="sa">'+w[0]+'</b> <em>'+w[1]+'</em><span>'+(w[2+k]||w[2])+'</span></div>':'')
  +'<button class="b94a" data-act="omw">'+T.again+'</button>'
  +(u?'<div class="b94d">'+T.done+'</div>':'<button class="b94u" data-b94="und" data-v="'+n+'">'+T.und+'</button>')+'</div>'};
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-b94]');if(!b)return;e.preventDefault();e.stopPropagation();var a=b.dataset.b94,n=+b.dataset.v;
 if(a==='say')b94Say(n);else if(a==='und'){S.b94u=S.b94u||{};S.b94u[n]=tdy();MSEEN[n]=1;sv();render()}else if(a==='set'){S.b94mean=b.dataset.v;sv();render()}},true);
var _st594=stnItems;stnItems=function(){var I=_st594.apply(this,arguments),h=S.b94mean==='h';
 var row=['b94mean','📖','Meaning step',b91Ch('x',h?'h':'f',[['f','Full meaning'],['h','Heart of the verse (new)']]).replace(/data-b91="x"/g,'data-b94="set"')+'<div class="mute" style="font-size:.8rem;margin-top:4px">Step 4 after a new verse. Heart = one line, one name, chant once more (about 30 s).</div>'];
 I.splice(Math.min(4,I.length),0,row);return I};
(function(){var A={'Meaning step':['అర్థం దశ','अर्थ का चरण'],'Full meaning':['పూర్తి అర్థం','पूरा अर्थ'],'Heart of the verse (new)':['శ్లోక సారం (కొత్తది)','श्लोक का सार (नया)']};for(var k in A)if(!UIT.hasOwnProperty(k))UIT[k]=A[k]})();
(function(){var st=document.createElement('style');st.id='b594';st.textContent=
 '.b94h .b94l{font-size:1.15rem;line-height:1.5;margin:6px 0 10px;color:#3b2a14}'+
 '.b94h .b94r{display:flex;gap:8px}.b94h .b94r button{flex:1;min-height:42px;border-radius:12px;font:700 15px system-ui;border:1.5px solid #e2c98c;background:#fff;color:#0f6b6b}.b94h .b94r .mcp{background:#0f6b6b;color:#fff;border-color:#0f6b6b}'+
 '.b94h .b94k{margin-top:10px;background:#fff;border:1px solid #ecd9ae;border-radius:12px;padding:8px 10px}.b94h .b94k small{display:block;color:#8a6a2a;font-weight:700;margin-bottom:2px}.b94h .b94k b{color:#7a1f2b;font-size:1.1rem}.b94h .b94k span{display:block;font-size:.95rem}'+
 '.b94h .b94a{display:block;width:100%;margin-top:10px;min-height:44px;border:0;border-radius:12px;background:linear-gradient(#f4cf63,#e2ac2e);color:#3a2410;font:700 15px system-ui}'+
 '.b94h .b94u{display:block;margin:8px auto 0;border:0;background:none;color:#0f6b6b;font:700 15px system-ui;padding:6px 10px}.b94h .b94d{text-align:center;color:#2b7a4b;font-weight:700;margin-top:8px}';
 document.head.appendChild(st)})();
