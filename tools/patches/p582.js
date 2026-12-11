/* b582 (owner, 11 Dec 2026 evening): Home circles smaller; full chant parts bar sizes. Both in You › Language & display. */
function b82Sync(){var R=document.documentElement,h=S.hcs||'s',f=S.fcj||'b';if(R.dataset.hcs!==h)R.dataset.hcs=h;if(R.dataset.fcj!==f)R.dataset.fcj=f}
var _st582=stnItems;stnItems=function(){var I=_st582.apply(this,arguments);
 var ch=function(act,cur,L){return '<div class="chips">'+L.map(function(x){return '<button class="chip" data-b82="'+act+'" data-v="'+x[0]+'" aria-pressed="'+(cur===x[0])+'">'+x[1]+'</button>'}).join('')+'</div>'};
 I.push(['hcs','⭕','Home progress circles',ch('hcs',S.hcs||'s',[['n','Large (before)'],['s','Smaller ★'],['x','Extra small']])+'<div class="mute" style="font-size:.8rem;margin-top:2px">The conch and chakra circles beside the picture on Today.</div>'],
  ['fcj','🔢','Full chant parts bar',ch('fcj',S.fcj||'b',[['a','A · Large (before)'],['b','B · Smaller ★'],['c','C · Slim line']])+'<div class="mute" style="font-size:.8rem;margin-top:2px">The 1–7 part numbers at the top of The full chant.</div>']);
 return I};
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-b82]');if(!b)return;e.preventDefault();e.stopPropagation();var a=b.dataset.b82,v=b.dataset.v;
 if(a==='hcs')S.hcs=v;else if(a==='fcj')S.fcj=v;sv();b82Sync();render()},true);
var _r582=render;render=function(){var r=_r582.apply(this,arguments);try{b82Sync()}catch(e){}return r};
b82Sync();
