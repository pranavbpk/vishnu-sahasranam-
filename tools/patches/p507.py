"""Build 507 (Guru Dev): practice audio cut points + Revise looks A and B + Chant along only when all is kanthastham.
1 Audio: new measured cut points for every line / half-line boundary (audio/cuts2.json, pada2.json, segends2.json;
  tools/check-cuts.py). Line 1 / half 1 now stop ~0.1 s after the voice fades and well before the next part starts
  (old stops ran on into the next part's first sound on many verses). Next part starts 0.08 s before its first sound.
  segB accepts a stop point that is earlier than the next part's start. Stop is timed exactly (timer), not only polled.
2 Revise look switch (owner test): Old · A · B (S.rvsty, default 'a' in Dev).
  A: same page; Revise today / Coming back / Kanthastham open like folders (coloured border wraps the list, ▲ open / ▼);
     Kanthastham opens its own list; number picker replaced by "My verses" grid card with one Mark verses flow.
  B: Revise today card with verse chips, then My verses grid; tap a number -> verse sheet (times, play, revise now,
     meaning, change this verse).
  Mark verses: Step 1 tap numbers, Step 2 Practise more / I know it well / Learn again / I already know it, confirm, Undo.
3 Chant along card on Revise only when all 108 are learned and none is still in revision (all Kanthastham).
Usage: python3 tools/patches/p507.py index-dev.html"""
import sys, re
f = sys.argv[1]; s = open(f, encoding='utf-8').read()
def rep(a, b, n=1):
    global s
    c = s.count(a)
    if c != n: raise SystemExit('expected %d of %r, found %d' % (n, a[:90], c))
    s = s.replace(a, b)

# ---- 1 audio cut points
rep("fetch('audio/cuts.json')", "fetch('audio/cuts2.json')", 2)
rep("fetch('audio/pada.json')", "fetch('audio/pada2.json')")
rep("fetch('audio/segends.json')", "fetch('audio/segends2.json')")
rep("ce=c>0&&e&&e.c>=c&&e.c<c+0.5?e.c:c,pe=function(k){var x=p.t[k],y=e&&e.p&&e.p[k];return y&&y>=x&&y<x+0.5?y:x};",
    "ce=c>0&&e&&e.c>=c-1&&e.c<c+0.5?e.c:c,pe=function(k){var x=p.t[k],y=e&&e.p&&e.p[k];return y&&y>=x-1&&y<x+0.5?y:x};")
rep("if(sEnd!==null&&ct>=sEnd){clearInterval(smi);rpA.pause();rpTurn()}},40)}};",
    "if(sEnd!==null&&ct>=sEnd){clearInterval(smi);rpA.pause();rpTurn();return}"
    "if(sEnd!==null&&!rpA.paused&&!R0.arm){var rm=(sEnd-ct)/(rpA.playbackRate||1);if(rm<0.25){R0.arm=1;var rd1=rd0;setTimeout(function(){R0.arm=0;if(RP===R0&&RP.on&&RP.phase==='listen'&&RP.round===rd1&&RP.seg===sg&&!RP.paused){clearInterval(smi);rpA.pause();rpTurn()}},Math.max(0,rm*1000-20))}}},40)}};")

# ---- 2/3 Revise looks
rep("function revBody(P){",
r"""var RVM={mode:'',sel:[],ask:'',rng:-1,flt:'',undo:null,toast:'',sheet:0,tt:0};
function rvSty(){return NEWORG()&&TRK==='vsn'?(S.rvsty||'a'):'old'}
function rvNew(){var x=rvSty();return x==='a'||x==='b'}
function chantOk(){if(S.learned.length<V.length)return false;for(var k in (S.rev||{}))if(S.learned.indexOf(+k)>=0)return false;return true}
function rvK(n){if(S.learned.indexOf(n)<0)return 'new';var c=vsState(n).c;return c==='vs-due'?'due':c==='vs-soon'?'soon':'ok'}
function rvW(n,k){if(k==='due')return 'today';if(k==='new')return 'new';if(k==='ok')return '✓';var r=S.rev[n],d=r?Math.round((dnum2(r.due)-dnum2(tdy()))/864e5):1;return d+(d>1?' days':' day')}
var RVO={work:['🔔','#f7dfb8','Practise more','Back in Revise today. Stays learned.'],ok:['🌿','#dcefdf','I know it well','Kaṇṭhastham. No more revision for now.'],again:['🔄','#f1ece3','Learn again','Off the learned list. Taught again as a new verse.'],know:['✅','#e3f1ee','I already know it','Counts as learned, straight to Kaṇṭhastham.']};
function rvFits(k,L){var a=L.filter(function(n){return S.learned.indexOf(n)>=0}).length,b=L.length-a;return k==='know'?b>0&&!a:a>0&&!b}
function rvApply(L,k){RVM.undo=JSON.stringify({l:S.learned,r:S.rev||{},k:S.known||[],p:S.pos,kp:S.knownPos});S.rev=S.rev||{};
 if(k==='ok')L.forEach(function(q){delete S.rev[q]});
 else if(k==='work'){L.forEach(function(q){S.rev[q]={stage:0,due:tdy()}});S.known=(S.known||[]).filter(function(x){return L.indexOf(x)<0})}
 else if(k==='again'){S.learned=S.learned.filter(function(x){return L.indexOf(x)<0});try{L.forEach(function(x){if(S.hist&&S.hist[x])S.hist[x].un=1})}catch(e){}S.known=(S.known||[]).filter(function(x){return L.indexOf(x)<0});L.forEach(function(q){delete S.rev[q];var ii=vIdx(q);if(ii>=0&&ii<S.pos)S.pos=ii});JVV=''}
 else if(k==='know'){var add=L.filter(function(n){return S.learned.indexOf(n)<0&&vIdx(n)>=0});if(!(S.known||[]).length)S.knownPos=S.pos;S.known=(S.known||[]).concat(add);add.forEach(function(n){S.learned.push(n)});while(S.pos<V.length&&S.learned.indexOf(V[S.pos].n)>=0)S.pos++}
 lstFix();sv();RVM.toast=rngTxt(L)+' · '+RVO[k][2];clearTimeout(RVM.tt);RVM.tt=setTimeout(function(){RVM.toast='';RVM.undo=null;if(view==='home')render()},8000)}
function rvUndo(){if(!RVM.undo)return;var o=JSON.parse(RVM.undo);S.learned=o.l;S.rev=o.r;S.known=o.k;S.pos=o.p;S.knownPos=o.kp;RVM.undo=null;RVM.toast='';lstFix();sv()}
function mvCard(){var m=RVM.mode==='mark',st={},cnt={due:0,soon:0,ok:0,new:0};V.forEach(function(v){var k=rvK(v.n);st[v.n]=k;cnt[k]++});
 var R=[[1,20],[21,40],[41,60],[61,80],[81,100],[101,108]];if(RVM.rng<0){var lst=S.learned.length?Math.max.apply(null,S.learned):1;RVM.rng=Math.min(5,Math.floor((lst-1)/20))}
 var K=[['due','🔔','Revise today'],['soon','⏳','Coming back'],['ok','🌿','Kaṇṭhastham'],['new','＋','Not learned yet']],a=R[RVM.rng][0],b=R[RVM.rng][1],ns=[];for(var n=a;n<=b;n++)if(vIdx(n)>=0&&(!RVM.flt||st[n]===RVM.flt))ns.push(n);
 var sel=rvSty()==='a'&&!m?String(jDef()):'';
 var h='<div class="card mvc" id="mvc">'+(m?'<div class="mvstep"><span><b>Step 1 · Tap the verses to change</b>'+(RVM.sel.length?RVM.sel.length+' chosen':'Tap one or more numbers')+'</span><button data-act="mvcancel">Cancel</button></div>':'<h3 class="mh" style="margin-top:0">My verses</h3><div class="mvsub">'+S.learned.length+' learned · tap a number '+(rvSty()==='a'?'to practise it':'to open it')+'</div>')
 +'<div class="mvkey">'+K.map(function(x){return '<button class="mk-'+x[0]+'" data-act="mvflt" data-v="'+x[0]+'" aria-pressed="'+(RVM.flt===x[0])+'">'+x[1]+' '+x[2]+'<em>'+cnt[x[0]]+'</em></button>'}).join('')+'</div>'
 +'<div class="mvrng">'+R.map(function(r,i){return '<button data-act="mvrng" data-v="'+i+'" aria-pressed="'+(i===RVM.rng)+'">'+r[0]+'–'+r[1]+'</button>'}).join('')+'</div>'
 +'<div class="mvg">'+(ns.length?ns.map(function(n){var k=st[n];return '<button class="mv-'+k+(RVM.sel.indexOf(n)>=0?' sel':'')+(sel===String(n)?' cur':'')+'" data-act="'+(rvSty()==='a'&&!m&&k!=='new'?'jpick':'mvpick')+'" data-v="'+n+'">'+n+'<small>'+rvW(n,k)+'</small></button>'}).join(''):'<div class="mvnone">None in '+a+'–'+b+'. Try another range.</div>')+'</div>'
 +(m?'':'<button class="mvmk" data-act="mvmark"><i>✎</i><span><b>Mark verses</b><small>Need more practice, know it well, or already know it</small></span></button>')+'</div>';
 return h+mvTray()}
function mvTray(){var h='';
 if(RVM.mode==='mark'){var L=RVM.sel;
  if(RVM.ask){var o=RVO[RVM.ask];h='<div class="mvtray"><h3>'+o[0]+' '+o[2]+': '+L.length+' verse'+(L.length>1?'s':'')+'?</h3><div class="mvsub">'+o[3]+'</div><div class="mvcf">'+L.slice().sort(function(x,y){return x-y}).map(function(n){return '<span>'+n+'</span>'}).join('')+'</div><div class="mvbt"><button class="mvyes" data-act="mvyes">Yes, change</button><button class="mvno" data-act="mvback">Back</button></div></div>'}
  else h='<div class="mvtray"><h3>Step 2 · What are they now?</h3>'+(L.length?'<div class="mvsub">'+L.length+' chosen</div>'+['work','ok','again','know'].filter(function(k){return rvFits(k,L)}).map(function(k){var o=RVO[k];return '<button class="mvopt" data-act="mvask" data-v="'+k+'"><i style="background:'+o[1]+'">'+o[0]+'</i><span><b>'+o[2]+'</b><small>'+o[3]+'</small></span></button>'}).join('')+(!['work','ok','again','know'].some(function(k){return rvFits(k,L)})?'<div class="mvsub">Learned and not-learned verses need different choices. Pick one kind at a time.</div>':''):'<div class="mvsub">Choose numbers above first</div>')+'</div>'}
 else if(RVM.sheet){var n=RVM.sheet,k=rvK(n),v=V[vIdx(n)],fm=S.main||'sa',ln=v&&v[fm]?v[fm][0]:'';
  h='<div class="dmsh-bg" data-act="mvclose"></div><div class="mvtray mvsh"><div class="mvsh-h"><span class="vsn">'+n+'</span><span class="mvsh-t"><b>Verse '+n+'</b> <span class="vsb '+(k==='due'?'vs-due':k==='soon'?'vs-soon':'vs-ok')+'">'+(k==='new'?'Not learned yet':k==='due'?'Revise today':k==='soon'?'Back in '+rvW(n,k):'Kaṇṭhastham ✓')+'</span><span class="'+(fm==='te'?'te':fm==='en'?'enb':'sa')+' vsl">'+ln+'</span></span><button class="chip" data-act="mvclose">✕</button></div>'
  +(k==='new'?'<button class="mvopt" data-act="mvone" data-v="know"><i style="background:#e3f1ee">✅</i><span><b>I already know it</b><small>Counts as learned</small></span></button>'
  :'<div class="mvtm"><span>How many times</span>'+[1,3,5].map(function(t){return '<button data-act="jrep" data-v="'+t+'" aria-pressed="'+((S.jrep||1)===t)+'">'+t+'×</button>'}).join('')+'</div><button class="mvplay" data-act="mvplay" data-v="'+n+'">▶ Play '+n+'</button>'+(k==='due'?'<button class="mvrn" data-act="rev1" data-v="'+n+'"><b>🔁 Revise verse '+n+' now</b><small>About 1 minute · this marks it done</small></button>':'')
  +'<button class="lnkb mvmean" data-act="mvopen" data-v="'+n+'">🪷 Meaning ›</button><div class="mvsub" style="margin-top:8px">Change this verse</div>'+['work','ok','again'].filter(function(x){return !(x==='work'&&k==='due')&&!(x==='ok'&&k==='ok')}).map(function(x){var o=RVO[x];return '<button class="mvopt" data-act="mvone" data-v="'+x+'"><i style="background:'+o[1]+'">'+o[0]+'</i><span><b>'+o[2]+'</b><small>'+o[3]+'</small></span></button>'}).join(''))+'</div>'}
 if(RVM.toast)h+='<div class="mvtoast"><span>'+RVM.toast+'</span>'+(RVM.undo?'<button data-act="mvundo">Undo</button>':'')+'</div>';
 return h}
function rvBToday(){var L=S.learned.slice().sort(function(a,b){return a-b}).filter(function(n){return vIdx(n)>=0&&rvK(n)==='due'});var c=revCard();if(!L.length)return c;
 return c.replace(/(<button class="revc"[^>]*>[\s\S]*?<\/button>)/,'$1<div class="rvbch">'+L.map(function(n){return '<button data-act="mvpick" data-v="'+n+'">'+n+'</button>'}).join('')+'</div>')}
function rvSw(){return '<div class="rvsw"><span>Revise look (test)</span>'+[['old','Old'],['a','A'],['b','B']].map(function(x){return '<button data-act="rvsty" data-v="'+x[0]+'" aria-pressed="'+(rvSty()===x[0])+'">'+x[1]+'</button>'}).join('')+'</div>'}
function revBody(P){if(rvNew()){var y=rvSty(),ch=chantOk()?'<button class="rvfc" data-act="paray"><span class="rvfi">📜</span><span class="rvft"><b>Chant along · the full chant</b><small>All 108 are Kaṇṭhastham, so the whole parayanam is your revision now</small></span><span class="rvfg">›</span></button>':'';
 if(y==='b')return '<div class="revtab rvn rvb">'+(RVM.mode==='mark'?'':rvBToday())+mvCard()+(RVM.mode==='mark'?'':ch)+rvSw()+'</div>';}
 return revBodyOld(P)}
function revBodyOld(P){""")
# A: same page, picker removed (the grid card replaces it), folder tabs, own Mark flow, chant gate
rep("return '<div class=\"revtab\">'+revCard()+vsCard(jr)+m+(NEWORG()?'<button class=\"rvfc\"",
    "if(rvNew())return '<div class=\"revtab rvn rva\">'+(RVM.mode==='mark'?'':revCard()+vsCard(jr))+mvCard()+(RVM.mode==='mark'?'':m+(chantOk()?'<button class=\"rvfc\" data-act=\"paray\"><span class=\"rvfi\">📜</span><span class=\"rvft\"><b>Chant along · the full chant</b><small>All 108 are Kaṇṭhastham, so the whole parayanam is your revision now</small></span><span class=\"rvfg\">›</span></button>':''))+rvSw()+'</div>';return '<div class=\"revtab\">'+revCard()+vsCard(jr)+m+(NEWORG()?rvSw()+'<button class=\"rvfc\"")
rep("if(NEWORG())h=vsPkMove(h,LA.length,nD,sel);",
    "if(NEWORG())h=rvNew()?h.replace(/<!--PK-->[\\s\\S]*?<!--\\/PK-->/,''):vsPkMove(h,LA.length,nD,sel);")
# folder tabs in vsTop (A)
rep("map(function(x){var on=x[0]==='ok'?VSST==='ok':o===x[0];return '<button class=\"vsst-'+x[0]+'\" data-act=\"vso\" data-v=\"'+x[0]+'\" aria-pressed=\"'+on+'\" aria-expanded=\"'+on+'\"'+(x[3]?'':' disabled')+'><b>'+x[1]+' '+x[3]+'</b><small>'+x[2]+'</small></button>'}).join('')+'</div>';",
    "map(function(x){var on=x[0]==='ok'?(rvNew()?o==='ok':VSST==='ok'):o===x[0];return '<button class=\"vsst-'+x[0]+'\" data-act=\"vso\" data-v=\"'+x[0]+'\" aria-pressed=\"'+on+'\" aria-expanded=\"'+on+'\"'+(x[3]?'':' disabled')+'><b>'+x[1]+' '+x[3]+'</b><small>'+x[2]+'</small>'+(rvNew()&&x[3]?'<span class=\"vsar\">'+(on?'▲ open':'▼')+'</span>':'')+'</button>'}).join('')+'</div>';")
rep("if(o==='due')h+='<div class=\"vslist\">'", "if(o==='due')h+='<div class=\"vslist vl-due\">'")
rep("if(o==='soon')h+='<div class=\"vslist\">'+lst(soon,'soon')+'</div>';",
    "if(o==='soon')h+='<div class=\"vslist vl-soon\">'+lst(soon,'soon')+'</div>';\n if(o==='ok'&&rvNew()){var okL=S.learned.slice().sort(function(a,b){return a-b}).filter(function(n){return vIdx(n)>=0&&!S.rev[n]});h+='<div class=\"vslist vl-ok\"><div class=\"vlh\">Learned by heart · tap to play</div><div class=\"vlok\">'+okL.map(function(n){return '<button data-act=\"vsplay\" data-v=\"'+n+'\">'+n+'</button>'}).join('')+'</div></div>'}")
rep("var nD=due.length,nS=soon.length,o=VSO===null?(nD?'due':''):VSO;if(o==='due'&&!nD)o='';if(o==='soon'&&!nS)o='';",
    "var nD=due.length,nS=soon.length,o=VSO===null?(nD?'due':''):VSO;if(o==='due'&&!nD)o='';if(o==='soon'&&!nS)o='';if(o==='ok'&&(!rvNew()||!nO))o='';")
# mkNote merged into Mark verses for A/B
rep("function mkNote(){if(S.learned.length>=V.length)return '';", "function mkNote(){if(S.learned.length>=V.length||rvNew())return '';")
# actions (capture listener so the long action chain is not touched)
rep("function rpCheck(){",
r"""document.addEventListener('click',function(e){var t=e.target&&e.target.closest?e.target.closest('[data-act]'):null;if(!t)return;var a=t.dataset.act,v=t.dataset.v;
 if(a==='vso'&&v==='ok'&&rvNew()){e.stopImmediatePropagation();e.preventDefault();VSO=VSO==='ok'?'':'ok';VSST='';render();return}
 if(a==='unmode'&&rvNew()&&view==='home'){e.stopImmediatePropagation();e.preventDefault();RVM.mode='mark';RVM.sel=[];RVM.ask='';RVM.sheet=0;render();var c0=$('mvc');if(c0)c0.scrollIntoView({block:'start'});return}
 if(a==='vspk'&&rvNew()){e.stopImmediatePropagation();e.preventDefault();var c=$('mvc');if(c)c.scrollIntoView({behavior:'smooth',block:'start'});return}
 if(a==='jpick'&&rvSty()==='a'&&view==='home'){setTimeout(function(){var p=document.querySelector('.vsnew');if(p)p.scrollIntoView({behavior:'smooth',block:'start'})},60);return}
 if(!/^(mv(flt|rng|pick|mark|cancel|ask|back|yes|undo|close|one|play)|rvsty)$/.test(a))return;e.stopImmediatePropagation();e.preventDefault();
 if(a!=='mvundo'&&a!=='mvflt'&&a!=='mvrng'){RVM.toast=RVM.toast&&RVM.undo?RVM.toast:''}
 if(a==='rvsty'){S.rvsty=v;sv();RVM.mode='';RVM.sheet=0}
 else if(a==='mvflt'){RVM.flt=RVM.flt===v?'':v;if(RVM.flt){var has=function(i){for(var n=i*20+1;n<=Math.min(108,i*20+20);n++)if(rvK(n)===RVM.flt)return true;return false};if(!has(RVM.rng)){for(var i=0;i<6;i++)if(has(i)){RVM.rng=i;break}}}}
 else if(a==='mvrng')RVM.rng=+v;
 else if(a==='mvmark'){RVM.mode='mark';RVM.sel=[];RVM.ask='';RVM.sheet=0}
 else if(a==='mvcancel'){RVM.mode='';RVM.sel=[];RVM.ask=''}
 else if(a==='mvpick'){var n=+v;if(RVM.mode==='mark'){RVM.ask='';var i2=RVM.sel.indexOf(n);if(i2>=0)RVM.sel.splice(i2,1);else RVM.sel.push(n)}else RVM.sheet=n}
 else if(a==='mvclose')RVM.sheet=0;
 else if(a==='mvone'){rvApply([RVM.sheet],v);RVM.sheet=0}
 else if(a==='mvask')RVM.ask=v;
 else if(a==='mvback')RVM.ask='';
 else if(a==='mvyes'){rvApply(RVM.sel.slice(),RVM.ask);RVM.mode='';RVM.sel=[];RVM.ask=''}
 else if(a==='mvundo')rvUndo();
 else if(a==='mvplay'){RVM.sheet=0;JVV=v;JSR=false;render();jumpPlay();return}
 render()},true);
function rpCheck(){""")
# styles
s=s.replace("</style>",
r""".rvsw{display:flex;align-items:center;gap:6px;justify-content:center;margin:14px 0 4px;font-size:.8rem;color:#7a6a58}.rvsw button{border:1px solid #d9cdb9;background:#fff;border-radius:99px;padding:4px 12px;font-weight:700;color:#4a3a28}.rvsw button[aria-pressed=true]{background:#0f6b62;border-color:#0f6b62;color:#fff}
.rvn .vstop .vsst-due{--c:#d98a1c}.rvn .vstop .vsst-soon{--c:#8b8073}.rvn .vstop .vsst-ok{--c:#3d8a52}
.rvn .vstop button{position:relative;border:2px solid transparent!important}.rvn .vstop button[aria-expanded=true]{background:#fff!important;border-color:var(--c)!important;border-bottom-color:#fff!important;border-radius:14px 14px 0 0!important;z-index:2;margin-bottom:-10px;padding-bottom:16px!important;font-weight:700}
.rvn .vsar{display:block;font-size:.68rem;opacity:.75;margin-top:1px}
.rvn .vslist{border:2px solid #ecdcb8;margin-top:8px;position:relative;z-index:1}.rvn .vl-due{border-color:#d98a1c}.rvn .vl-soon{border-color:#8b8073}.rvn .vl-ok{border-color:#3d8a52}
.rvn .vlh{font-size:.8rem;color:#6f6152;padding:8px 2px 4px}.rvn .vlok{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:6px;padding:4px 0 8px}.rvn .vlok button{height:40px;border-radius:10px;border:0;background:#dcefdf;color:#2e6b3d;font-weight:800}
.mvc .mvsub{font-size:.8rem;color:#6f6152;margin:2px 0 10px}.mvkey{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;margin-bottom:10px}
.mvkey button{display:flex;align-items:center;gap:6px;border:2px solid transparent;border-radius:12px;padding:6px 8px;font-size:.8rem;text-align:left;color:#2a2018}.mvkey em{margin-left:auto;font-style:normal;font-weight:800}
.mk-due{background:#f7dfb8}.mk-soon{background:#ebe6dd}.mk-ok{background:#dcefdf}.mvkey .mk-new{background:#fff;border-color:#e7dcc8}.mvkey button[aria-pressed=true]{border-color:#0f6b62}
.mvrng{display:flex;gap:6px;overflow-x:auto;margin-bottom:10px}.mvrng button{flex:none;border:1px solid #e7dcc8;background:#fff;border-radius:99px;padding:6px 12px;font-weight:600;font-size:.82rem;color:#2a2018}.mvrng button[aria-pressed=true]{background:#0f6b62;color:#fff;border-color:#0f6b62}
.mvg{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:7px}.mvg button{position:relative;height:52px;border-radius:13px;border:1.5px solid transparent;font-weight:800;font-size:1rem;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0;color:#2a2018}
.mvg small{font-size:.62rem;font-weight:600;opacity:.85}.mv-due{background:#f7dfb8;color:#8a4b05!important}.mv-soon{background:#ebe6dd;color:#6c6256!important}.mv-ok{background:#dcefdf;color:#2e6b3d!important}.mvg .mv-new{background:#fff;border:1.5px dashed #d9cdb9;color:#a99d8d!important}
.mvg .cur,.mvg .sel{outline:3px solid #0f6b62;outline-offset:1px}.mvg .sel::after{content:"✓";position:absolute;top:-7px;right:-6px;width:20px;height:20px;border-radius:50%;background:#0f6b62;color:#fff;font-size:12px;display:grid;place-items:center}
.mvnone{grid-column:1/-1;text-align:center;font-size:.85rem;color:#6f6152;padding:10px}
.mvmk{margin-top:12px;width:100%;display:flex;align-items:center;gap:10px;border:1.5px solid #0f6b62;background:#e3f1ee;border-radius:14px;padding:10px 12px;text-align:left;color:#2a2018}.mvmk i{font-style:normal;width:34px;height:34px;border-radius:50%;background:#0f6b62;color:#fff;display:grid;place-items:center;flex:none}.mvmk b{display:block;color:#0f6b62}.mvmk small{font-size:.8rem;color:#5b5046}
.mvstep{background:#0f6b62;color:#fff;border-radius:14px;padding:9px 12px;margin-bottom:10px;display:flex;align-items:center;gap:10px}.mvstep span{flex:1;font-size:.85rem}.mvstep b{display:block}.mvstep button{background:#fff;color:#0f6b62;border:0;border-radius:99px;padding:7px 12px;font-weight:700}
.mvtray{position:fixed;left:0;right:0;bottom:calc(64px + env(safe-area-inset-bottom,0px));z-index:60;max-width:560px;margin:0 auto;background:#fffdf8;border-top:1px solid #e7dcc8;border-radius:20px 20px 0 0;padding:12px 14px 14px;box-shadow:0 -8px 20px rgba(0,0,0,.1);max-height:70vh;overflow:auto}
.mvtray h3{margin:0 0 2px;font-size:1rem}.mvopt{width:100%;display:flex;align-items:center;gap:10px;border:1.5px solid #e7dcc8;background:#fff;border-radius:14px;padding:9px 12px;margin-bottom:7px;text-align:left;color:#2a2018}.mvopt i{font-style:normal;width:32px;height:32px;border-radius:10px;display:grid;place-items:center;flex:none}.mvopt b{display:block}.mvopt small{font-size:.78rem;color:#6f6152}
.mvcf span{display:inline-block;font-weight:700;font-size:.85rem;background:#f4efe6;border-radius:99px;padding:3px 10px;margin:0 4px 6px 0}.mvbt{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);gap:8px;margin-top:6px}.mvyes{background:#0f6b62;color:#fff;border:0;border-radius:12px;padding:11px;font-weight:700}.mvno{background:#fff;border:1px solid #e7dcc8;border-radius:12px;padding:11px;font-weight:600}
.mvsh-h{display:flex;gap:10px;align-items:flex-start;margin-bottom:10px}.mvsh-t{flex:1;min-width:0}.mvsh-t .vsl{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mvtm{display:flex;gap:6px;align-items:center;margin:4px 0 10px;font-size:.85rem;color:#6f6152}.mvtm span{flex:1}.mvtm button{border:1.5px solid #e3d0a6;background:#fff;border-radius:10px;padding:6px 12px;font-weight:700}.mvtm button[aria-pressed=true]{background:#0f6b62;border-color:#0f6b62;color:#fff}
.mvplay{width:100%;background:#0f6b62;color:#fff;border:0;border-radius:99px;padding:12px;font-weight:700;font-size:1rem}.mvrn{margin-top:10px;width:100%;border:1.5px solid #e7b766;background:#fff6e6;border-radius:14px;padding:10px 12px;text-align:left;color:#8a4b05}.mvrn b{display:block}.mvrn small{color:#7a6a58}.mvmean{display:block;margin:10px auto 0}
.mvtoast{position:fixed;left:14px;right:14px;bottom:calc(76px + env(safe-area-inset-bottom,0px));z-index:61;max-width:520px;margin:0 auto;background:#2a2018;color:#fff;border-radius:14px;padding:10px 14px;display:flex;gap:10px;align-items:center}.mvtoast span{flex:1}.mvtoast button{background:none;border:0;color:#f6c76b;font-weight:700}
.rvbch{display:flex;flex-wrap:wrap;gap:6px;margin:-4px 0 12px;padding:0 4px}.rvbch button{border:0;border-radius:10px;padding:6px 11px;font-weight:800;background:#f7dfb8;color:#8a4b05}
</style>""", 1)
s = re.sub(r'var APPV=(\d+)', lambda m: 'var APPV=%d' % (int(m.group(1)) + 1), s, count=1)
open(f, 'w', encoding='utf-8').write(s)
print('ok', re.search(r'var APPV=\d+', s).group(0))
