/* b598 (1): Meaning button on every verse, every time (new verses too). Before, a new verse showed it only after
   recording (b457 rule); owner 15 Dec: "few verses don't have meaning". All 108 have a meaning and a tip. */
g4MOk=function(){var it=LST[vi];if(!it||!V[it.i])return false;return !!M[V[it.i].n]};

/* b598 (2): Read aloud floor 16 px again (no 15 px step) and the verse never shrunk below 18.5 px (Telugu/Devanagari),
   so verse 105 (one very long name) looks like the others; it takes 5 rows instead. */
b596Lo=function(rv,T){return S.b596ra==='big'?T*0.94:Math.min(T,16)};
(function(){var src=String(b596Vc);
 src=src.replace("for(var i=0;i<4&&rows()>4&&g>15;i++)","for(var i=0;i<0;i++)").replace("Math.max(16,f*1.12)","Math.max(18.5,f*1.12)");
 try{b596Vc=eval('('+src+')')}catch(e){}})();

/* b598 (3): small pieces from audio/v2/pc2 (0.12 s silence before, 0.25 s after each piece, soft joins where the voice
   runs through the "|"). The word highlight skips the silence. */
B85PC=null;fetch('audio/v2/pc2/pieces.json').then(function(r){return r.ok?r.json():null}).then(function(j){B85PC=j}).catch(function(){});
b85PcUrl=function(n,sg){if(!B85PC||TRK!=='vsn'||+n>108||sg<5||sg>8||!B85PC[n])return '';return 'audio/v2/pc2/v'+('00'+n).slice(-3)+'abcd'.charAt(sg-5)+'.m4a'};
function b98Pad(i){return RP&&RP.pcf&&B85PC&&B85PC._pad?B85PC._pad[i]:0}

/* b598 (4): Revise › Browse all 108 verses stayed open over the verse that was playing. Starting a verse closes it. */
(function(){var _jp=jumpPlay;jumpPlay=function(){try{if(RVM)RVM.br=false}catch(e){}return _jp.apply(this,arguments)};
 var _rf=rvFree;rvFree=function(){try{if(RVM)RVM.br=false}catch(e){}return _rf.apply(this,arguments)}})();

/* b598 (5): Read on my own — the Auto-scroll speed pill can be moved up/down (drag) and tucked to the side
   (swipe sideways or tap ›); a small tab on the edge brings it back. Position remembered (S.b98y). */
var B98TK='';
function b98Ac(){var ac=document.querySelector('.scr-ac');if(!ac)return;
 if(!ac.querySelector('.b98tk')){var t=document.createElement('button');t.className='b98tk';t.setAttribute('aria-label','Tuck away');t.textContent='›';ac.appendChild(t)}
 var y=+S.b98y;if(y>60&&y<innerHeight-80){ac.style.top=y+'px';ac.style.bottom='auto'}
 ac.classList.toggle('tkr',B98TK==='r');ac.classList.toggle('tkl',B98TK==='l')}
(function(){var st={};
 document.addEventListener('touchstart',function(e){var ac=e.target.closest&&e.target.closest('.scr-ac');if(!ac)return;var t=e.touches[0];st={x:t.clientX,y:t.clientY,top:ac.getBoundingClientRect().top,mv:0,ac:ac}},{passive:true,capture:true});
 document.addEventListener('touchmove',function(e){if(!st.ac)return;var t=e.touches[0],dx=t.clientX-st.x,dy=t.clientY-st.y;
  if(Math.abs(dy)>8&&Math.abs(dy)>Math.abs(dx)){st.mv=1;var y=Math.max(70,Math.min(innerHeight-90,st.top+dy));st.ac.style.top=y+'px';st.ac.style.bottom='auto';S.b98y=Math.round(y);e.preventDefault()}},{passive:false,capture:true});
 document.addEventListener('touchend',function(e){if(!st.ac)return;var t=e.changedTouches[0],dx=t.clientX-st.x;
  if(!st.mv&&Math.abs(dx)>50&&!B98TK){B98TK=dx>0?'r':'l';b98Ac()}if(st.mv)sv();st={}},{capture:true});
 document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.scr-ac');if(!b)return;
  if(B98TK){e.preventDefault();e.stopPropagation();B98TK='';b98Ac();return}
  if(e.target.closest('.b98tk')){e.preventDefault();e.stopPropagation();B98TK='r';b98Ac()}},true)})();

/* b598 (6): Read on my own — the line ends: | (half verse) in gold, || (end of verse) in maroon with a little space after. */
function b98Dandas(){document.querySelectorAll('.scrl .scr-t>div:not(.b98d)').forEach(function(d){d.classList.add('b98d');
 d.innerHTML=d.innerHTML.replace(/॥|\|\||।|\|/g,function(m){return '<span class="'+(m==='॥'||m==='||'?'b98d2':'b98d1')+'">'+m+'</span>'})})}

/* b598 (7): Settings › Language & display › Verse text size: also "Read on my own" text size (same 5 steps as its अ/Aa sheet). */
function b98ScrRow(){var fs=S.scrfs==null?1:+S.scrfs;return '<div class="b596o"><span class="b90n">📖 Read on my own</span><div class="chips"><button class="chip" data-b98fs="-1"'+(fs<=0?' disabled':'')+'>A−</button><span class="b90v">'+['Small','Normal','Large','Larger','Largest'][fs]+'</span><button class="chip" data-b98fs="1"'+(fs>=4?' disabled':'')+'>A+</button></div></div>'}
var _b98row=b90Row;b90Row=function(){var h=_b98row.apply(this,arguments);var i=h.lastIndexOf('</div>');return i>0?h.slice(0,i)+b98ScrRow()+h.slice(i):h+b98ScrRow()};
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-b98fs]');if(!b)return;e.preventDefault();e.stopPropagation();
 var fs=S.scrfs==null?1:+S.scrfs;S.scrfs=Math.max(0,Math.min(4,fs+(+b.dataset.b98fs)));sv();render()},true);

/* b598 (8): Hear the meaning — the heart of the verse, then (setting, off by default) each name with its meaning.
   You › Language & display › Meaning step box: "Hear the meaning: Heart only ★ / Heart + each name". */
var _b98om=olMean;olMean=function(){if(S.b98mn!=='1')return _b98om.apply(this,arguments);var _ol=olLine;
 olLine=function(n){var t=_ol(n),m=M[n],l=mL(),k={en:2,te:3,hi:4}[l]||2;if(!m||!m.w)return t;
  return t+(l==='te'?' . ఒక్కొక్క నామం. ':l==='hi'?' . हर नाम. ':' . Each name. ')+m.w.map(function(w){return (l==='hi'?w[0]:w[1].replace(/-/g,''))+'. '+(w[k]||w[2])}).join('. ')};
 try{return _b98om.apply(this,arguments)}finally{olLine=_ol}};
function b98MnRow(){var on=S.b98mn==='1';return '<div class="b596o"><span class="b90n">🔊 Hear the meaning</span><div class="chips"><button class="chip" data-b98mn="0" aria-pressed="'+!on+'">Heart only ★</button><button class="chip" data-b98mn="1" aria-pressed="'+on+'">Heart + each name</button></div><div class="mute" style="font-size:.8rem;margin-top:2px">Each name adds about 1–2 minutes a verse. The phone’s voice says the Sanskrit names only roughly.</div></div>'}
var _b98row2=b90Row;b90Row=function(){var h=_b98row2.apply(this,arguments);var i=h.lastIndexOf('</div>');return i>0?h.slice(0,i)+b98MnRow()+h.slice(i):h+b98MnRow()};
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-b98mn]');if(!b)return;e.preventDefault();e.stopPropagation();S.b98mn=b.dataset.b98mn==='1'?'1':'0';sv();render()},true);


/* b598 (9): the verse player (Listen and revise, from Browse all 108 / Revise lists) shows each line as one flowing
   paragraph (no half-lines), at the Read aloud size: at 130% a line took 3 rows with one name alone. Now each line
   is fitted to at most 2 rows (font down to 16 px), rows balanced so a name is never left alone. */
function b98Pl(force){document.querySelectorAll('.rpsheet .rpverse .prb').forEach(function(pr){if(!pr.offsetHeight||pr.querySelector('.pd'))return;
 var ls=[].filter.call(pr.querySelectorAll('.ln'),function(l){return l.offsetHeight});if(!ls.length)return;
 var key=innerWidth+'|'+(S.b90r||1)+'|'+(document.fonts?document.fonts.status:'')+'|'+ls[0].textContent.slice(0,30);if(!force&&pr.dataset.b98k===key&&pr.style.fontSize)return;
 pr.style.removeProperty('font-size');var f=parseFloat(getComputedStyle(pr).fontSize)||20;
 var rows=function(l){var t=[];[].forEach.call(l.children,function(x){var r=x.getBoundingClientRect();if(!r.width)return;var k=r.top+r.height/2;if(!t.some(function(y){return Math.abs(y-k)<r.height*0.45}))t.push(k)});return t.length};
 var bad=function(){return ls.some(function(l){return rows(l)>2})};
 /* measure with 16 px spare on the right: the moving word highlight must not push a name onto a new row */
 var pr0=pr.style.paddingRight;pr.style.paddingRight=(parseFloat(getComputedStyle(pr).paddingRight)||0)+16+'px';
 for(var i=0;i<30&&f>16&&bad();i++){f=Math.max(16,f-0.5);pr.style.setProperty('font-size',f.toFixed(1)+'px','important')}
 pr.style.paddingRight=pr0;
 pr.dataset.b98k=key})}
var _r598=render;render=function(){var r=_r598.apply(this,arguments);try{b98Ac();b98Dandas();b98Pl()}catch(e){}return r};
window.addEventListener('resize',function(){setTimeout(function(){try{b98Pl()}catch(e){}},120)});
/* the older Read aloud fit (b86Vs) runs after render and sets its own size: fit again right after it */
var _b98vs=b86Vs;b86Vs=function(){var r=_b98vs.apply(this,arguments);try{b98Pl(1)}catch(e){}return r};
try{document.fonts.addEventListener('loadingdone',function(){try{b98Pl()}catch(e){}});document.fonts.ready.then(function(){try{b98Pl()}catch(e){}})}catch(e){}
(function(){var st=document.createElement('style');st.id='b598';st.textContent=
 '.scr-ac .b98tk{min-width:28px!important;padding:0 6px!important;background:rgba(255,255,255,.08)!important}'+
 '.scr-ac{touch-action:none}'+
 '.scr-ac.tkr,.scr-ac.tkl{left:auto;transform:none;padding:6px 4px;gap:0;cursor:pointer}.scr-ac.tkr{right:0;border-radius:999px 0 0 999px;border-right:0}.scr-ac.tkl{left:0;right:auto;border-radius:0 999px 999px 0;border-left:0}'+
 '.scr-ac.tkr>*,.scr-ac.tkl>*{display:none!important}.scr-ac.tkr::before,.scr-ac.tkl::before{content:"⇅ '+'";font-size:1rem;padding:4px 8px}'+
 '.rpsheet .rpverse .prb:not(:has(.pd)) .ln{text-wrap:balance}'+
 '.scrl .b98d1{color:#c8962a;font-weight:700}.scrl .b98d2{color:#8a1f2b;font-weight:800;margin-right:.35em}';
 document.head.appendChild(st)})();
