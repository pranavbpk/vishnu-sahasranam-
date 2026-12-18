/* b618 (18 Dec 2026, evening). Owner: verses opened from Revise (Revise today, Coming back, Kaṇṭhastham, Browse all) must look like
   practice from Home. "Play" and "Listen to all" now use the same verse box (b17Fill) and, for a single verse, the same strip. */
(function(){
var _r=render;render=function(){document.documentElement.setAttribute('data-gs18',(S.gsty||'')==='par'?'par':'x');var r=_r.apply(this,arguments);if(document.querySelector('#app .plsh .rpverse'))[0,60,520].forEach(function(t){t?setTimeout(f,t):f()});return r};
function f(){try{if(window.b17Fill&&document.documentElement.hasAttribute('data-b14ra')&&document.querySelector('#app .plsh .rpverse'))b17Fill()}catch(e){console.log(e)}}
var Z=':not(#z1):not(#z2):not(#z3):not(#z4):not(#z5):not(#z6):not(#z7):not(#z8):not(#z9)',A='html'+Z+' body .rpsheet.plsh.pl1.pl1.pl1 ',P='html[data-gs18=par]'+Z+' body .rpsheet.plsh.pl1.pl1.pl1 ';
var st=document.createElement('style');st.id='b18css';st.textContent=
/* Meaning sits in the corner of the box, as in practice */
A+'.rpverse .pl1m{position:absolute!important;top:7px!important;right:8px!important;left:auto!important;width:auto!important;margin:0!important;padding:0!important;display:block!important;z-index:3}'+
A+'.rpverse .pl1m button{min-height:0!important;height:30px!important;padding:0 10px!important;font-size:13.5px!important;border-radius:999px!important;margin:0!important}'+
A+'.rpverse.shdash{padding-top:10px!important}'+'html[data-b14ra]'+Z+' body .rpsheet.rpsheet.rpsheet.rpsheet.plsh.pl1.pl1 .rpverse.rpverse.b17v>:is(.te,.sa,.enb){padding-top:34px!important}'+
'html'+Z+' body .rpsheet.plsh.plsh.plsh .rpverse .prb{background-color:transparent!important;border:0!important;box-shadow:none!important;padding-left:0!important;padding-right:0!important}'+
/* as wide as the practice box, so the letters come out the same size */
'html'+Z+' body .rpsheet.plsh.plsh.plsh{padding-left:12px!important;padding-right:12px!important}'+
P.replace('.pl1.pl1.pl1','')+':is(.rpverse)>:is(.te,.sa,.enb) .pd{color:#8a1717!important}'+P.replace('.pl1.pl1.pl1','')+'.rpph{background:#b4232a!important;border-radius:24px!important}'+P.replace('.pl1.pl1.pl1','')+'.g2-dock .g2-b button.p span{background:#b4232a!important}'+
/* Pārāyaṇam style: red strip, no second title, red play button */
P+'.g2-st{background:#b4232a!important;border-radius:24px!important;min-height:48px!important;padding:5px 12px!important;margin:12px 0 0!important}'+P+'.g2-st .g2-bt b{font-size:1rem!important;line-height:1.25!important}'+P+'.g2-st .g2-bt small{font-size:.82rem!important}'+
P+'.g2-st>.g2-r{width:42px!important;height:42px!important;flex:0 0 42px!important}'+
P+'.rpverse .g7-lbl{display:none!important}'+P+'.rpverse{margin-top:14px!important;padding-top:8px!important}'+
P+'.g2-dock .g2-b button.p span{background:#b4232a!important}';
document.head.appendChild(st);render(1);
})();
