/* b589 (owner 14 Dec): God card option B. The big day card (#b83day, ~330 px) and the "Did you know?" line (#b85dk)
   become one slim strip under Today's practice (~64 px): round picture, "Monday · Śrī Rāma", "His name Rāmaḥ · verse 43", ›.
   Tap opens the same "More about Him" sheet. Hide/On-Off settings still apply (no day card = no strip). */
function b89Info(){var d=document.getElementById('b83day');if(!d)return null;var im=d.querySelector('.b83im'),sm=d.querySelector('small'),bt=d.querySelector('b');
 var lab=(sm&&sm.textContent.trim())||(bt&&bt.textContent.trim())||'',src=im?(im.style.backgroundImage||'').replace(/^url\(["']?|["']?\)$/g,''):'',sub='Tap to know more about Him';
 var i=-1;try{B83WD.forEach(function(w,k){if(i<0&&lab.indexOf(w.f)>=0)i=k})}catch(e){}
 if(!d.classList.contains('sp')&&i>=0&&typeof B85WD!=='undefined'&&B85WD[i]&&B85WD[i].v)sub='His name '+B85WD[i].nm+' · verse '+B85WD[i].v;
 else if(d.classList.contains('sp'))sub='A special day · tap to know more';
 return {lab:lab,src:src,sub:sub}}
function b89Sync(){var d=document.getElementById('b83day'),s=document.getElementById('b89st'),dk=document.getElementById('b85dk');
 if(dk)dk.classList.add('b89h');
 if(!d||S.b89day==='big'){if(s)s.remove();if(d)d.classList.remove('b89h');return}
 d.classList.add('b89h');var x=b89Info();if(!x)return;
 var h='<span class="b89im"'+(x.src?' style="background-image:url(\''+x.src+'\')"':'')+'></span><span class="b89t"><b>'+x.lab+'</b><small>'+x.sub+'</small></span><span class="b89ar">›</span>';
 if(!s){s=document.createElement('button');s.id='b89st';s.className='b89st notr';s.setAttribute('aria-label','More about today’s form of the Lord')}
 if(s.dataset.h!==h){s.innerHTML=h;s.dataset.h=h}
 if(d.previousElementSibling!==s&&d.nextElementSibling!==s)d.insertAdjacentElement('afterend',s)}
document.addEventListener('click',function(ev){var s=ev.target&&ev.target.closest&&ev.target.closest('#b89st');if(!s)return;ev.preventDefault();ev.stopPropagation();
 var d=document.getElementById('b83day'),m=d&&d.querySelector('.b85more');if(m)m.click();else{var c=d&&d.querySelector('[data-act=lpopen]');if(c)c.click()}},true);
var _r589=render;render=function(){var r=_r589.apply(this,arguments);try{b89Sync()}catch(e){}return r};
var B89RF=0;new MutationObserver(function(){if(B89RF)return;B89RF=requestAnimationFrame(function(){B89RF=0;try{b89Sync()}catch(e){}})}).observe(document.getElementById('app'),{childList:true,subtree:true});
(function(){var st=document.createElement('style');st.id='b589';st.textContent=
 '#app .b89h{display:none!important}'+
 '#app .b89st{display:flex;align-items:center;gap:12px;width:100%;margin:0 0 14px;padding:9px 12px;border-radius:16px;background:linear-gradient(90deg,#fff7e4,#fffdf6);border:1.5px solid #e2bd6a;box-shadow:0 2px 6px rgba(90,60,10,.08);text-align:left;cursor:pointer;font:inherit;color:inherit}'+
 '#app .b89im{width:46px;height:46px;border-radius:50%;flex:none;background:#f3e3bd center/cover no-repeat;border:2px solid #d9a62e}'+
 '#app .b89t{flex:1;min-width:0;line-height:1.3}'+
 '#app .b89t b{display:block;font:700 15px Georgia,"Times New Roman",serif;color:#7a1f2b;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'+
 '#app .b89t small{display:block;font-size:12.5px;color:#7a6a50;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'+
 '#app .b89ar{color:#a0782a;font:700 22px system-ui;flex:none}';document.head.appendChild(st)})();
