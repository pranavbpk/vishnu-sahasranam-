(function(){
function T(en,te,hi){return S.lang==='te'?te:S.lang==='hi'?hi:en}
/* ---------- 1 Scene pictures (H–L): no blurred band; the picture's own sky (Gemini frame painted out) runs behind Today's name,
   and the Lord's crown starts below the icons row ---------- */
/* [image width, image height, crown tip y (image px), where the picture is cut (share of height)] */
var SCN={H:[764,862,245,.74],I:[824,800,278,.855],J:[824,800,291,.855],K:[824,800,290,.855],L:[664,720,240,.79]};
function b13Scene(){var de=document.documentElement,v=de.getAttribute('data-gx');
 if(!v||!SCN[v]||!de.hasAttribute('data-gn')||de.getAttribute('data-tn8')!=='s')return;
 var dh=document.querySelector('#app .dh.dh-circ');if(!dh)return;
 dh.querySelectorAll('.g7-bb').forEach(function(x){x.remove()});
 var f=SCN[v],W=document.querySelector('#app').getBoundingClientRect().width,k=W/f[0],dr=dh.getBoundingClientRect();
 var top=dh.querySelector('.dh-top'),cd=document.querySelector('#app .tdnT'),need=0;
 [top,cd].forEach(function(e){if(e){var r=e.getBoundingClientRect();if(r.height)need=Math.max(need,r.bottom-dr.top)}});
 var delta=Math.min(0,need+10-f[2]*k),bot=f[3]*f[1]*k+delta,src='url(img/gem2/hero-'+v.toLowerCase()+'-c.webp)';
 dh.style.setProperty('padding-top',bot.toFixed(1)+'px','important');
 dh.style.setProperty('background','linear-gradient(180deg,rgba(247,241,227,0) '+(bot-46).toFixed(0)+'px,#f7f1e3 '+bot.toFixed(0)+'px),'+src+' center '+delta.toFixed(1)+'px/100% auto no-repeat,#f7f1e3','important');
 dh.setAttribute('data-b13',v)}
window.b13Scene=b13Scene;

/* ---------- 2 Learn: one line "who it's for" under the ways to chant / read ---------- */
var WHO=[
 ['.lpx-row[data-act="paray"] .lpx-tx',function(){return T('For daily chanting with the guru','గురువుగారితో రోజూ చదివేవారికి','गुरुजी के साथ रोज़ पाठ के लिए')}],
 ['.lrow[data-b10="cab"] .rlt',function(){return T('For elders · a few verses many times','పెద్దలకు · కొన్ని శ్లోకాలు పలుమార్లు','बड़ों के लिए · कुछ श्लोक कई बार')}],
 ['.lrow[data-act="fcread2"] .rlt',function(){return T('For checking words as you listen','వింటూ పదాలు సరిచూసుకోవడానికి','सुनते हुए शब्द जाँचने के लिए')}],
 ['.lrow[data-act="lpopen"][data-v="scr"] .rlt',function(){return T('For those who know the tune','రాగం తెలిసినవారికి','जो धुन जानते हैं')}],
 ['.lrow[data-act="lpopen"][data-v="mean"] .rlt',function(){return T('For understanding what you chant','అర్థం తెలుసుకోవడానికి','अर्थ समझने के लिए')}]
];
function b13Who(){if(typeof HT==='undefined'||HT!=='lib')return;
 WHO.forEach(function(w){var e=document.querySelector('#app '+w[0]);if(!e)return;
  var x=e.querySelector('.b13who');if(x)x.remove();e.insertAdjacentHTML('beforeend','<small class="b13who">👤 '+w[1]()+'</small>')})}

var st=document.createElement('style');st.textContent=
'#app .b13who{display:block!important;margin-top:3px!important;font-size:.78em!important;line-height:1.3!important;color:#7a5a12!important;font-weight:600!important;opacity:1!important}'+
'#app .lpx-tx .b13who{margin-top:5px!important}';
document.head.appendChild(st);

function run(){try{b13Scene()}catch(e){console.log(e)}try{b13Who()}catch(e){console.log(e)}}
var _r=render;render=function(){var r=_r.apply(this,arguments);run();setTimeout(run,90);setTimeout(run,480);return r};
window.addEventListener('resize',function(){setTimeout(run,60)});
run();
})();
/* ---------- 3 Gemini D–G: icons off the Lord's face (card + icons 12 px higher; F picture a little lower; G sky a little taller) ---------- */
(function(){var st=document.createElement('style'),A='html[data-gn][data-tn8=c]',B=' body:not(#z13) #app';
var dg=['D','E','F','G'];
st.textContent=dg.map(function(v){return A+'[data-gx="'+v+'"]'+B+'>.tdnT.tdnG,'+A+'[data-gx="'+v+'"]'+B+' .dh .dh-top{translate:0 -12px}'}).join('')+
A+'[data-gx="F"]'+B+' .dh .dh-c{margin-top:-10px!important}'+
A+'[data-gx="G"]'+B+' .dh.dh-circ{background-image:url(img/gem2/band-g-x.webp),linear-gradient(rgb(44,103,99),rgb(233,221,192) 75%,rgb(246,239,224))!important}';
document.head.appendChild(st)})();
