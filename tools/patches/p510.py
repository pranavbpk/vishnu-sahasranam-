"""Build 510 (Guru Dev): Revise look D · Simple (owner OK, 5 Dec 2026). Switch Old · A · B · C · D, default D in Dev.
D: Revise today card + chips -> three folders -> "Practise any verse" card with ONE box (verse number or a name, results
as you type), Recent (last 5 verses opened/played/practised here, else latest learned), "Browse all 108 verses ›"
which opens the grid on its own page (filters, ranges, Change several verses at once). Verse sheet as in C.
Usage: python3 tools/patches/p510.py index-dev.html"""
import sys, re
f = sys.argv[1]; s = open(f, encoding='utf-8').read()
def rep(a, b, n=1):
    global s
    c = s.count(a)
    if c != n: raise SystemExit('expected %d of %r, found %d' % (n, a[:90], c))
    s = s.replace(a, b)
rep("(S.rvsty||'c'):'old'}\nfunction rvNew(){var x=rvSty();return x==='a'||x==='b'||x==='c'}",
    "(S.rvsty||'d'):'old'}\nfunction rvNew(){var x=rvSty();return x==='a'||x==='b'||x==='c'||x==='d'}")
rep("[['old','Old'],['a','A'],['b','B'],['c','C']]", "[['old','Old'],['a','A'],['b','B'],['c','C'],['d','D']]")
rep(" if(y==='c'){if(VSO===null)VSO='';",
    " if(y==='d'){if(VSO===null)VSO='';return '<div class=\"revtab rvn rvd\">'+rvBToday()+cTabs()+dCard()+ch+rvSw()+'</div>'+(RVM.br?'<div class=\"mvbrw\"><div class=\"mvbrh\"><b>All 108 verses</b><button data-act=\"mvbrowse\" aria-label=\"Close\">✕</button></div><div class=\"mvbrb\">'+mvCard()+'</div></div>':(RVM.sheet||RVM.toast?mvTray():''))}\n if(y==='c'){if(VSO===null)VSO='';")
# grid header inside the browse page: just a line
rep("(rvSty()==='a'?'<h3 class=\"mh\" style=\"margin-top:0\">All 108 verses</h3>",
    "(rvSty()==='d'?'<div class=\"mvsub\">'+S.learned.length+' of '+V.length+' learned · tap a number to open it</div>':rvSty()==='a'?'<h3 class=\"mh\" style=\"margin-top:0\">All 108 verses</h3>")
rep("+(m?'':rvSty()==='c'?'<button class=\"lnkb mvmkl\"", "+(m?'':rvSty()==='c'||rvSty()==='d'?'<button class=\"lnkb mvmkl\"")
rep("function rvBToday(){",
r"""function rvRec(n){n=+n;if(!(n>=1&&n<=108))return;S.rvrec=[n].concat((S.rvrec||[]).filter(function(x){return x!==n})).slice(0,5);sv()}
function dRec(){var a=(S.rvrec||[]).filter(function(n){return vIdx(n)>=0}),l=S.learned.slice().sort(function(x,y){return y-x});l.forEach(function(n){if(a.length<5&&a.indexOf(n)<0)a.push(n)});return a.slice(0,5)}
function dRes(){var q=String(RVM.dq||'').trim();if(!q)return '';if(/^\d+$/.test(q)){var n=+q;if(!(n>=1&&n<=108)||vIdx(n)<0)return '<div class="mvsub">Type a number from 1 to 108.</div>';var v=V[vIdx(n)],fm=S.main||'sa',k=rvK(n);return '<div class="dres"><button data-act="mvpick" data-v="'+n+'"><span class="vsn">'+n+'</span><span class="dret"><b>Verse '+n+(k==='new'?' <small class="dnew">not learned yet</small>':'')+'</b><span class="'+(fm==='te'?'te':fm==='en'?'enb':'sa')+' vsl">'+(v&&v[fm]?v[fm][0]:'')+'</span></span><span class="drea">›</span></button></div>'}
 if(q.length<2)return '';var sv0=MQ;MQ=q;var h=null;try{h=meanHits()}catch(e){}MQ=sv0;if(!h||!h.length)return '<div class="mvsub">No name found. Try another spelling, like “govinda” or “keshava”.</div>';
 return '<div class="dres">'+h.slice(0,12).map(function(x){return '<button data-act="mvpick" data-v="'+x[0]+'"><span class="vsn">'+x[0]+'</span><span class="dret"><b>'+x[1][0]+'</b><small>in verse '+x[0]+'</small></span><span class="drea">›</span></button>'}).join('')+'</div>'}
function dCard(){var R=dRec();return '<div class="card dcard"><h3 class="mh" style="margin-top:0">🎧 Practise any verse</h3><div class="mvsub">Any of the 108 verses · learned or not</div>'
 +'<label class="dq"><span>🔍</span><input id="rvdq" type="search" autocomplete="off" placeholder="Verse number or a name" value="'+String(RVM.dq||'').replace(/"/g,'&quot;')+'"></label><div id="rvdres">'+dRes()+'</div>'
 +(R.length?'<div class="drec"><span>Recent</span>'+R.map(function(n){return '<button class="mv-'+rvK(n)+'" data-act="mvpick" data-v="'+n+'">'+n+'</button>'}).join('')+'</div>':'')
 +'<button class="dall" data-act="mvbrowse"><span class="dalli">▦</span><span class="dallt"><b>Browse all 108 verses</b><small>'+S.learned.length+' learned · see each verse’s status</small></span><span class="drea">›</span></button></div>'}
document.addEventListener('input',function(e){if(e.target&&e.target.id==='rvdq'){RVM.dq=e.target.value;var r=$('rvdres');if(r)r.innerHTML=dRes()}});
function rvBToday(){""")
rep("if(!/^(mv(flt|rng|pick|mark|cancel|ask|back|yes|undo|close|one|play|no|name|free|learn)|rvsty)$/.test(a))return;",
    "if(!/^(mv(flt|rng|pick|mark|cancel|ask|back|yes|undo|close|one|play|no|name|free|learn|browse)|rvsty)$/.test(a))return;\n if(/^mv(pick|play|free|learn)$/.test(a)&&RVM.mode!=='mark')rvRec(v);")
rep(" else if(a==='mvundo')rvUndo();",
    " else if(a==='mvundo')rvUndo();\n else if(a==='mvbrowse'){RVM.br=!RVM.br;RVM.mode='';RVM.sel=[];RVM.ask='';RVM.sheet=0;render();if(RVM.br){var bb=document.querySelector('.mvbrb');if(bb)bb.scrollTop=0}return}")
# leaving Revise tab closes the browse page
rep("function rvSw(){", "function rvSw(){if(HT!=='prac')RVM.br=0;")
s = s.replace("</style>", """.dq{display:flex;align-items:center;gap:8px;border:1.5px solid #cfe3dc;background:#fff;border-radius:14px;padding:0 12px;margin:8px 0}.dq input{flex:1;min-width:0;border:0;outline:0;font-size:16px;padding:12px 0;background:transparent}
.dres button{display:flex;align-items:center;gap:10px;width:100%;text-align:left;border:0;border-bottom:1px solid #f0e8da;background:none;padding:8px 2px;color:#2a2018}.dret{flex:1;min-width:0}.dret b{display:block}.dret small{color:#6f6152;font-size:.78rem}.dret .vsl{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.dnew{font-weight:600;color:#a99d8d}.drea{color:#0f6b62;font-weight:800}
.drec{display:flex;align-items:center;gap:6px;margin:10px 0 12px;flex-wrap:wrap}.drec span{font-size:.8rem;color:#6f6152;margin-right:2px}.drec button{width:44px;height:40px;border-radius:12px;border:0;font-weight:800}.drec .mv-new{background:#fff;border:1.5px dashed #d9cdb9;color:#a99d8d}
.dall{width:100%;display:flex;align-items:center;gap:10px;border:1.5px solid #e7dcc8;background:#fff;border-radius:14px;padding:10px 12px;text-align:left;color:#2a2018}.dalli{font-size:22px;color:#0f6b62}.dallt{flex:1}.dallt b{display:block}.dallt small{color:#6f6152;font-size:.8rem}
.mvbrw{position:fixed;left:0;right:0;top:0;bottom:calc(64px + env(safe-area-inset-bottom,0px));z-index:55;background:var(--bg,#fbf6ec);display:flex;flex-direction:column;max-width:560px;margin:0 auto}.mvbrh{display:flex;align-items:center;justify-content:space-between;padding:calc(14px + env(safe-area-inset-top,0px)) 16px 8px}.mvbrh b{font-size:1.2rem;color:#0f6b62}.mvbrh button{border:0;background:#f1ece3;border-radius:99px;width:40px;height:40px;font-size:1rem}.mvbrb{flex:1;overflow:auto;padding:0 14px 16px}.mvbrb .mvc{border:0;background:transparent;box-shadow:none;padding:0}
</style>""", 1)
s = re.sub(r'var APPV=(\d+)', lambda m: 'var APPV=%d' % (int(m.group(1)) + 1), s, count=1)
open(f, 'w', encoding='utf-8').write(s)
print('ok', re.search(r'var APPV=\d+', s).group(0))
