"""Build 509 (Guru Dev): Revise look C (owner wants to try it). Switch now Old · A · B · C, default C in Dev.
C: Revise today card + verse chips; the three folders (closed until tapped); "🎧 Practise any verse" card:
   subtitle "Any of the 108 verses · learned or not", progress bar, Verse no. ▶ Open box, 🔍 Find a name (uses the
   meaning-name search), all 108 numbers; small "✎ Change several verses at once" link.
Verse sheet (B and C): learned → times, Play, Revise now (if due) or 🙏 Practise with the guru (whole verse, does not
   change the revision plan), Meaning, change this verse; not learned → Listen, ✨ Learn it now with the guru, I already know it.
B gets the same Practise any verse header. A's grid is called "All 108 verses".
Usage: python3 tools/patches/p509.py index-dev.html"""
import sys, re
f = sys.argv[1]; s = open(f, encoding='utf-8').read()
def rep(a, b, n=1):
    global s
    c = s.count(a)
    if c != n: raise SystemExit('expected %d of %r, found %d' % (n, a[:90], c))
    s = s.replace(a, b)
rep("function rvSty(){return NEWORG()&&TRK==='vsn'?(S.rvsty||'a'):'old'}\nfunction rvNew(){var x=rvSty();return x==='a'||x==='b'}",
    "function rvSty(){return NEWORG()&&TRK==='vsn'?(S.rvsty||'c'):'old'}\nfunction rvNew(){var x=rvSty();return x==='a'||x==='b'||x==='c'}")
rep("[['old','Old'],['a','A'],['b','B']]", "[['old','Old'],['a','A'],['b','B'],['c','C']]")
# header of the grid card
rep("'<h3 class=\"mh\" style=\"margin-top:0\">My verses</h3><div class=\"mvsub\">'+S.learned.length+' learned · tap a number '+(rvSty()==='a'?'to practise it':'to open it')+'</div>')",
    "(rvSty()==='a'?'<h3 class=\"mh\" style=\"margin-top:0\">All 108 verses</h3><div class=\"mvsub\">'+S.learned.length+' learned · tap a number to practise it</div>':mvHead()))")
rep("+(m?'':'<button class=\"mvmk\" data-act=\"mvmark\">",
    "+(m?'':rvSty()==='c'?'<button class=\"lnkb mvmkl\" data-act=\"mvmark\">✎ Change several verses at once</button>':'<button class=\"mvmk\" data-act=\"mvmark\">")
# C layout in revBody
rep(" if(y==='b')return '<div class=\"revtab rvn rvb\">'",
    " if(y==='c'){if(VSO===null)VSO='';return '<div class=\"revtab rvn rvc\">'+(RVM.mode==='mark'?'':rvBToday()+cTabs())+mvCard()+(RVM.mode==='mark'?'':ch)+rvSw()+'</div>'}\n if(y==='b')return '<div class=\"revtab rvn rvb\">'")
# helpers
rep("function rvBToday(){",
r"""function cTabs(){if(!S.learned.length)return '';var h=vsCard(''),k=h.indexOf('<div class="card vsc vsnew">');return k>0?h.slice(0,k):''}
function mvHead(){var L=S.learned.length,p=Math.round(L/V.length*100);return '<h3 class="mh" style="margin-top:0">🎧 Practise any verse</h3><div class="mvsub" style="margin-bottom:6px">Any of the 108 verses · learned or not</div><div class="mvprog"><i style="width:'+p+'%"></i></div><div class="mvsub">'+L+' of '+V.length+' learned</div>'
 +'<div class="mvfind"><input id="rvno" type="number" inputmode="numeric" min="1" max="108" placeholder="No." aria-label="Verse number"><button class="mvgo" data-act="mvno">▶ Open</button><button class="mvnmb" data-act="mvname" aria-expanded="'+!!RVM.nm+'">🔍 Find a name</button></div>'+(RVM.msg?'<div class="mvsub" style="color:#a33">'+RVM.msg+'</div>':'')
 +(RVM.nm?'<div class="mvnm"><input id="rvq" type="search" placeholder="Type a name, e.g. Govinda" autocomplete="off" value="'+String(RVM.q||'').replace(/"/g,'&quot;')+'"><div id="rvqres">'+rvqRes()+'</div></div>':'')}
function rvqRes(){var sv0=MQ;MQ=RVM.q||'';var h=null;try{h=meanHits()}catch(e){}MQ=sv0;if(!h)return '<div class="mvsub">Type 2 letters or more.</div>';if(!h.length)return '<div class="mvsub">No name found. Try another spelling, like “govinda” or “keshava”.</div>';
 return h.slice(0,20).map(function(x){return '<button class="mvhit" data-act="mvpick" data-v="'+x[0]+'"><b>'+x[1][0]+'</b><span>verse '+x[0]+' ›</span></button>'}).join('')}
function rvFree(n,learn){var i=vIdx(n);if(i<0)return;try{if(gA)gA.pause();rpA.pause();if(PL&&PL.on){PL.on=false;plA.pause()}}catch(e){}GRES=null;GPAUSED=false;PR=false;advSess={};RVNY={};LST=[learn?{i:i}:{i:i,r:1,rt:'free'}];LST.single=true;preCuts();tickReset(LST);vi=0;tab='say';selW=0;view='verse';GS={on:true};skipN=true;render(1);rpStart()}
document.addEventListener('input',function(e){if(e.target&&e.target.id==='rvq'){RVM.q=e.target.value;var r=$('rvqres');if(r)r.innerHTML=rvqRes()}});
document.addEventListener('keydown',function(e){if(e.key==='Enter'&&e.target&&e.target.id==='rvno'){var b=document.querySelector('[data-act=mvno]');if(b)b.click()}});
function rvBToday(){""")
# free practice keeps full rounds (not the short revision)
rep("function rvShort(it){return !!(it&&it.r&&it.rt!=='recap'&&S.rvln!=='full')}",
    "function rvShort(it){return !!(it&&it.r&&it.rt!=='recap'&&it.rt!=='free'&&S.rvln!=='full')}")
# sheet: not learned / learned not due
rep("+(k==='new'?'<button class=\"mvopt\" data-act=\"mvone\" data-v=\"know\">",
    "+(k==='new'?'<button class=\"mvplay\" data-act=\"mvplay\" data-v=\"'+n+'\">▶ Listen to verse '+n+'</button><div class=\"mvsub\" style=\"margin:10px 0 6px\">Not learned yet</div><button class=\"mvopt\" data-act=\"mvlearn\" data-v=\"'+n+'\"><i style=\"background:#e3f1ee\">✨</i><span><b>Learn it now with the guru</b><small>Line by line, about 8 minutes</small></span></button><button class=\"mvopt\" data-act=\"mvone\" data-v=\"know\">")
rep("+(k==='due'?'<button class=\"mvrn\" data-act=\"rev1\" data-v=\"'+n+'\"><b>🔁 Revise verse '+n+' now</b><small>About 1 minute · this marks it done</small></button>':'')",
    "+(k==='due'?'<button class=\"mvrn\" data-act=\"rev1\" data-v=\"'+n+'\"><b>🔁 Revise verse '+n+' now</b><small>About 1 minute · this marks it done</small></button>':'<button class=\"mvrn mvgr\" data-act=\"mvfree\" data-v=\"'+n+'\"><b>🙏 Practise with the guru</b><small>Listen and repeat · your revision plan stays the same</small></button>')")
# actions
rep("if(!/^(mv(flt|rng|pick|mark|cancel|ask|back|yes|undo|close|one|play)|rvsty)$/.test(a))return;",
    "if(!/^(mv(flt|rng|pick|mark|cancel|ask|back|yes|undo|close|one|play|no|name|free|learn)|rvsty)$/.test(a))return;")
rep(" else if(a==='mvundo')rvUndo();",
    " else if(a==='mvundo')rvUndo();\n else if(a==='mvno'){var x=parseInt(($('rvno')||{}).value,10);if(x>=1&&x<=108&&vIdx(x)>=0){RVM.msg='';RVM.sheet=x}else RVM.msg='Type a verse number from 1 to 108.'}\n else if(a==='mvname'){RVM.nm=!RVM.nm;render();if(RVM.nm)setTimeout(function(){var q=$('rvq');if(q)q.focus()},60);return}\n else if(a==='mvfree'){RVM.sheet=0;rvFree(+v,false);return}\n else if(a==='mvlearn'){RVM.sheet=0;rvFree(+v,true);return}")
s = s.replace("</style>", ".mvprog{height:8px;border-radius:99px;background:#ece3d2;overflow:hidden}.mvprog i{display:block;height:100%;background:#3d8a52;border-radius:99px}\n.mvfind{display:flex;gap:6px;margin:8px 0 10px}.mvfind input{width:72px;flex:none;border:1.5px solid #e3d0a6;border-radius:12px;padding:9px 10px;font-size:16px;background:#fff}.mvgo{white-space:nowrap;border:0;background:#0f6b62;color:#fff;border-radius:12px;padding:0 12px;font-weight:700}.mvnmb{flex:1;white-space:nowrap;font-size:.85rem;padding:0 6px;border:1.5px solid #cfe3dc;background:#f2f8f6;color:#0f6b62;border-radius:12px;font-weight:700}\n.mvnm{background:#f2f8f6;border-radius:12px;padding:8px 10px;margin-bottom:10px}.mvnm input{width:100%;border:1.5px solid #cfe3dc;border-radius:10px;padding:9px 10px;font-size:16px;margin-bottom:6px}.mvhit{display:flex;justify-content:space-between;width:100%;text-align:left;border:0;border-top:1px solid #dcebe6;background:none;padding:8px 2px;color:#2a2018}.mvhit span{color:#0f6b62;font-weight:700;font-size:.85rem}\n.mvmkl{display:block;margin:12px auto 0}.mvrn.mvgr{border-color:#bcdcd3;background:#f2f8f6;color:#0f6b62}\n</style>", 1)
s = re.sub(r'var APPV=(\d+)', lambda m: 'var APPV=%d' % (int(m.group(1)) + 1), s, count=1)
open(f, 'w', encoding='utf-8').write(s)
print('ok', re.search(r'var APPV=\d+', s).group(0))
