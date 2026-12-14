/* b586 (3): the app's script choice also sets the Parayanam script (opening prayers, Dhyanam, 1000 names, blessings). */
function b86Sc(){var m=S.main||'sa';return m==='te'?'te':m==='en'?'en':(S.lang==='hi'?'hi':'sa')}
document.addEventListener('click',function(ev){var b=ev.target&&ev.target.closest&&ev.target.closest('[data-act]');if(!b)return;var a=b.getAttribute('data-act');
 if(a==='fcfull'){try{FCLG={};render()}catch(e){}}
 if(a==='main'||a==='rdsel'||a==='lang'){try{var sc=b86Sc();if(FCSC!==sc){FCSC=sc;S.fcscr=sc;sv()}}catch(e){}}},false);
/* b586 (4): open on Today after 10 minutes away. */
var B86HID=0;
function b86Busy(){try{if(view!=='home')return true;if(typeof RP!=='undefined'&&RP&&RP.on)return true;if(typeof PL!=='undefined'&&PL&&PL.on)return true;
 if(typeof fcEl!=='undefined'&&fcEl&&!fcEl.paused)return true;if(typeof SWA!=='undefined'&&SWA&&!SWA.paused)return true;
 var au=document.querySelectorAll('audio,video');for(var i=0;i<au.length;i++)if(!au[i].paused)return true;
 if(typeof MYP!=='undefined'&&MYP&&MYP.on)return true;if(typeof RECON!=='undefined'&&RECON)return true}catch(e){}return false}
document.addEventListener('visibilitychange',function(){if(document.hidden){B86HID=Date.now();return}
 if(!B86HID||Date.now()-B86HID<10*60000)return;B86HID=0;if(b86Busy())return;
 if(HT==='today'&&!OWNP&&!LP&&!HMS)return;
 try{HT='today';OWNP=null;LP='';HMS='';panel='';FCDS='';render(1);scrollTo(0,0)}catch(e){}});
/* b586 (4): the message strip slides in on top of the Today card; ignore taps in its first 0.8 s so a tap meant for the card doesn't open My slokas. */
var B86TM=tmEl;tmEl=function(q,pos){var e=B86TM(q,pos);if(e&&!e.dataset.b86)e.dataset.b86=Date.now();return e};
document.addEventListener('click',function(ev){var m=ev.target&&ev.target.closest&&ev.target.closest('#tmsg');if(!m)return;var t0=+(m.dataset.b86||0);
 if(t0&&Date.now()-t0<800){ev.stopPropagation();ev.preventDefault()}},true);
/* b586 (1): after fitting, make sure the Tip / Meaning / language chips are not cut at the bottom (verse 107 has the "Chant 2 times" tag, which the fit did not count). */
var B86FIT=fcFitD,B86FD=0;fcFitD=function(){B86FIT();if(B86FD>2)return;var c=document.querySelector('.fnd-c.big'),ic=c&&c.querySelector('.fnd-ic');if(!c||!ic)return;
 var over=ic.getBoundingClientRect().bottom-c.getBoundingClientRect().bottom+2;if(over<=0)return;var k=c.getAttribute('data-fck');
 B86FD++;try{if(c.classList.contains('hlc')&&!c.classList.contains('hlf')&&k&&!FCLG[k]){FCLG[k]=1;c.classList.add('hlf');fcFitD();return}
 var f=c.querySelector('.fnd-fit'),sc=f&&f.querySelector('.fc2t:not(.fnd-help)'),da=f&&f.querySelector('.fc2d:not(.fnd-hide):not(.fnd-help)');
 for(var i=0;i<6&&over>0;i++){[sc,da].forEach(function(x){if(x)x.style.fontSize=(parseFloat(x.style.fontSize||getComputedStyle(x).fontSize)*0.95)+'px'});over=ic.getBoundingClientRect().bottom-c.getBoundingClientRect().bottom+2}}finally{B86FD--}};
/* b586 (2): one size rule everywhere, normal and full screen: Read aloud = b86T() (20-23 px by screen width; a long half-line may go 6% smaller, then it wraps onto 2 rows), verse script looks about 85% of it: English letters 0.85, Devanagari/Telugu 1.0 in practice (that font draws small) and 0.9 in Parayanam, min 17 px. A name is never broken across rows.
   Practice / revision / verse player: read-aloud half-lines set to b86T(); a half-line that doesn't fit wraps (b85w). */
function b86T(){var w=Math.min(window.innerWidth||400,520);return Math.max(20,Math.min(23,w/18))}
function b86Vs(){var T=b86T();document.querySelectorAll('.rpsheet .rpverse').forEach(function(rv){if(rv.closest('.recg,.dvsh,.dmsh'))return;var ps=rv.querySelectorAll('.prb .pd');if(!ps.length)return;
 var ov=function(){return [].some.call(ps,function(e){return e.offsetWidth&&e.scrollWidth>e.clientWidth+1})},f=T,lo=T*0.94;[].forEach.call(ps,function(e){e.classList.remove('b85w')});
 for(;;){[].forEach.call(ps,function(e){e.style.setProperty('font-size',f.toFixed(1)+'px','important')});if(!ov()||f<=lo)break;f=Math.max(lo,f-0.5)}
 [].forEach.call(ps,function(e){if(e.scrollWidth>e.clientWidth+1)e.classList.add('b85w')});
 /* a name is never broken across rows; a name wider than the row is made just small enough to fit (only that name) */
 [].forEach.call(rv.querySelectorAll('.prb .wd'),function(x){x.style.removeProperty('font-size');var pd=x.closest('.pd');if(pd&&x.offsetWidth>pd.clientWidth+1)x.style.setProperty('font-size',(f*pd.clientWidth/x.offsetWidth*0.97).toFixed(1)+'px','important')});
 var w=rv.querySelector('.prb .wd');if(!w||!w.offsetHeight)return;var ind=/[\u0900-\u097F\u0C00-\u0C7F]/;
 rv.querySelectorAll('.pd').forEach(function(p){if(p.closest('.prb'))return;var t=Math.max(17,T*(ind.test(p.textContent)?1:0.85)),cur=parseFloat(getComputedStyle(p).fontSize)||0;if(cur>t+0.3)p.style.setProperty('font-size',t.toFixed(1)+'px','important')})})}
var B86RA=raFit;raFit=function(){var r=B86RA.apply(this,arguments);try{b86Vs()}catch(e){}return r};
var B86PD=pdFit;pdFit=function(){var r=B86PD.apply(this,arguments);try{b86Vs()}catch(e){}return r};
/* b586 (5): Revise › Today's revision and Recent: 3 verses + "+N" (tap shows all, until the app is reopened). */
var B86EXP={};
function b86More(){[['.rvxc','rv'],['.drec','rc']].forEach(function(q){document.querySelectorAll(q[0]).forEach(function(box){var bs=box.querySelectorAll('[data-act=mvpick]');var m=box.querySelector('.b86more');
 if(B86EXP[q[1]]||bs.length<=3){if(m)m.remove();[].forEach.call(bs,function(b){b.style.removeProperty('display')});return}
 [].forEach.call(bs,function(b,i){if(i>=3)b.style.setProperty('display','none','important');else b.style.removeProperty('display')});var t='+'+(bs.length-3)+' more';
 if(!m){m=document.createElement('button');m.className='b86more';m.setAttribute('data-k',q[1]);box.appendChild(m)}if(m.textContent!==t)m.textContent=t})})}
var B86RF=0;new MutationObserver(function(){if(B86RF)return;B86RF=requestAnimationFrame(function(){B86RF=0;try{b86More()}catch(e){}})}).observe(document.getElementById('app'),{childList:true,subtree:true});
document.addEventListener('click',function(ev){var m=ev.target&&ev.target.closest&&ev.target.closest('.b86more');if(!m)return;ev.stopPropagation();ev.preventDefault();B86EXP[m.getAttribute('data-k')]=1;b86More()},true);
(function(){var st=document.createElement('style');st.id='b586';st.textContent='html .rpsheet .rpverse .prb .wd{white-space:nowrap!important}.b86more{border:1.5px dashed #c8962e;background:#fffaf0;color:#7a4a12;border-radius:10px;padding:0 10px;font:700 .85rem system-ui,sans-serif;min-height:34px;cursor:pointer;white-space:nowrap}';document.head.appendChild(st)})();
