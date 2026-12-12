/* b584 (owner, 12 Dec 2026): 3 fixes from the owner's "Few things" note. All behind the same switch as b583 (S.nf83).
   1 Today's name: "Hide for today" (comes back tomorrow, S.tdnOff=2 + S.tdnOffD) with an Undo message;
     "Turn off always" is a small link (S.tdnOff=1, also with Undo).
   2 Today's practice: one clear order = what to do (Revise / New verse rows) → Start → week strip.
     Week strip only counts days ("This week · N of 7 days"); the step count lives in the top corner ("0 of 2 done").
   3 Home progress circles + My progress sheet count the FULL chant (Opening prayers + 1000 names), not only the 108.
     Closing prayers (Phala-śruti) are shown as "coming soon" and not counted until they can be learned. */

/* ---- 1: Today's name hide ---- */
var B84T=null;
function b84Toast(msg,undo){var d=document.getElementById('b84t');if(!d){d=document.createElement('div');d.id='b84t';document.body.appendChild(d);
 d.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-u]');if(!b)return;e.preventDefault();e.stopPropagation();
  if(b.dataset.u==='undo'){S.tdnOff=0;S.tdnOffD='';sv();render()}b84TClose()})}
 d.innerHTML='<span>'+msg+'</span>'+(undo?'<button data-u="undo">Undo</button>':'')+'<button data-u="x" aria-label="Close">✕</button>';d.classList.add('on');clearTimeout(B84T);B84T=setTimeout(b84TClose,6000)}
function b84TClose(){clearTimeout(B84T);var d=document.getElementById('b84t');if(d)d.classList.remove('on')}
var _tsh584=tdnSh;tdnSh=function(){var h=_tsh584.apply(this,arguments);if(!nf83()||!h)return h;
 return h.replace(/<button class="tdns-x" data-act="tdnoff">[^<]*<\/button><div class="l1n">[^<]*<\/div>/,'<button class="tdns-x" data-b84="day">Hide for today</button><div class="l1n b84n">It comes back tomorrow. <button class="b84lk" data-b84="off">Turn off always</button></div>')};
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-b84]');if(!b)return;e.preventDefault();e.stopPropagation();var a=b.dataset.b84;
 if(a==='day'){S.tdnOff=2;S.tdnOffD=tdy();window.TDNS=false;sv();render();b84Toast('Today’s name is hidden until tomorrow.',1)}
 else if(a==='off'){S.tdnOff=1;S.tdnOffD='';window.TDNS=false;sv();render();b84Toast('Today’s name is off. Turn it on in You › Language &amp; display.',1)}
 else if(a==='parts'){SDO=false;render();setTimeout(function(){var x=document.querySelector('[data-act="lpopen"][data-v="slk"]');if(x)x.click()},30)}},true);
function b84Back(){if(S.tdnOff===2&&S.tdnOffD!==tdy()){S.tdnOff=0;S.tdnOffD='';sv()}}

/* ---- 3: full chant progress ---- */
var B84OP=['open','dial','nyasa','dhy'];
function b84Fc(){var o={l:0,c:0},n={l:trkProg('vsn'),c:trkCount('vsn')},cl=0;
 B84OP.forEach(function(id){o.l+=Math.min(trkProg(id),trkCount(id));o.c+=trkCount(id)});
 try{cl=FC.filter(function(x){return x.s==='phala'||x.s==='end'}).length}catch(e){}
 var L=o.l+Math.min(n.l,n.c),T=o.c+n.c;return {op:o,nm:n,cl:cl,L:L,T:T,pc:T?Math.round(L/T*100):0}}
var _rib584=dhRib;dhRib=function(){var h=_rib584.apply(this,arguments);try{if(!nf83()||ribSt()!=='sc')return h;var F=b84Fc(),day=S.pace+' a day';
 h=h.replace(/<button class="scb l" data-act="sdo"[\s\S]*?<\/button>/,'<button class="scb l" data-act="sdo" aria-label="My progress: '+F.L+' of '+F.T+' of the full chant learned"><span class="scw">'+scArc(F.pc)+'<img src="'+SCIMG.s+'" alt=""></span><b>'+F.L+' / '+F.T+'</b><small>full chant</small></button>');
 h=h.replace(/<button class="scb r" data-act="sdo"[\s\S]*?<\/button>/,'<button class="scb r" data-act="sdo" aria-label="My progress: '+F.pc+' percent of the full chant, '+day+'"><span class="scw">'+scArc(F.pc)+'<img src="'+SCIMG.c+'" alt=""></span><b>'+F.pc+'%</b><small>'+day+'</small></button>')}catch(e){}return h};
function b84Row(t,l,c,soon){var p=c?Math.max(l?3:0,l/c*100):0;return '<span class="b84r'+(soon?' soon':'')+'"><span class="b84rt"><b>'+t+'</b><i>'+(soon?'coming soon':(l>=c&&c?'✅ ':'')+l+' / '+c)+'</i></span><span class="b84bar"><u style="width:'+p+'%"></u></span></span>'}
function b84Card(){var F=b84Fc();return '<button class="dt dt-ln b84fc" data-b84="parts"><small>📈 Full chant learned</small><b><em class="dt-n">'+F.L+'</em> of '+F.T+'</b>'
 +b84Row('1 · Opening prayers',F.op.l,F.op.c)+b84Row('2 · 1000 names',F.nm.l,F.nm.c)+b84Row('3 · Closing prayers',0,F.cl,1)+'<em>See all parts ›</em></button>'}
var _sd584=dhSide;dhSide=function(){var h=_sd584.apply(this,arguments);try{if(nf83()&&h)h=h.replace(/<button class="dt dt-ln" data-act="vopen">[\s\S]*?<\/button>/,b84Card())}catch(e){}return h};

/* ---- 2: Today's practice: week strip counts days only; corner says "done" ---- */
b83Ring=function(){var w=document.querySelector('#app .wk6');if(!w)return;var td=w.querySelector('.wkr.td .rg');var st=b83Steps(),done=S.doneDay===tdy();
 var h=w.querySelector('.wk6h');if(h){var m=h.textContent.match(/(\d+) of 7 days/);if(m){var nt='This week · '+m[1]+' of 7 days';if(h.textContent!==nt)h.textContent=nt}}
 var k=document.querySelector('#app .tcard .tck-n');if(k&&/^\d+ of \d+$/.test(k.textContent.trim()))k.textContent=k.textContent.trim()+' done';
 if(!td||done||!st.n)return;var f=st.d/st.n;if(f<=0||f>=1)return;if(td.querySelector('.b83arc'))return;var C=2*Math.PI*11;
 td.insertAdjacentHTML('beforeend','<svg class="b83arc" viewBox="0 0 30 30" aria-hidden="true"><circle cx="15" cy="15" r="11" fill="none" stroke="#d9822a" stroke-width="4.2" stroke-linecap="round" stroke-dasharray="'+(f*C).toFixed(1)+' '+C.toFixed(1)+'" transform="rotate(-90 15 15)"/></svg>');td.classList.add('b83p')};
function b84Cls(){document.documentElement.classList.toggle('b84',nf83())}

var _r584=render;render=function(){try{b84Back();b84Cls()}catch(e){}var r=_r584.apply(this,arguments);return r};
