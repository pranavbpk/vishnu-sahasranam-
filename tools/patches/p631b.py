# ---------- 2 Revise: change verses ----------
# The "What are they now?" panel covered the numbers. Now a slim bar ("3 chosen · Next ›"); the choices open only after Next.
rep("""else h='<div class="mvtray"><h3>Step 2 · What are they now?</h3>'+(L.length?""",
    """else if(!L.length||!RVM.nx)h='<div class="mvtray mv31"><span><b>'+(L.length?L.length+' chosen':'Tap the verses to change')+'</b><small>'+(L.length?rngTxt(L.slice().sort(function(x,y){return x-y})):'You can choose as many as you like')+'</small></span><button data-act="mvnext"'+(L.length?'':' disabled')+'>Next ›</button></div>';
  else h='<div class="dmsh-bg" data-act="mvprev"></div><div class="mvtray"><h3>Step 2 · What are they now?</h3>'+(L.length?""")
rep("if(!/^(mv(flt|rng|pick|mark|cancel|ask|back|yes|undo|close|one|play|no|name|free|learn|browse)|rvsty)$/.test(a))return;",
    "if(!/^(mv(flt|rng|pick|mark|cancel|ask|back|yes|undo|close|one|play|no|name|free|learn|browse|next|prev|chg)|rvsty)$/.test(a))return;")
rep(" else if(a==='mvmark'){RVM.mode='mark';RVM.sel=[];RVM.ask='';RVM.sheet=0}",
    " else if(a==='mvnext')RVM.nx=1;\n else if(a==='mvprev')RVM.nx=0;\n else if(a==='mvchg'){RVM.br=true;RVM.nx=0;RVM.mode='mark';RVM.sel=[];RVM.ask='';RVM.sheet=0;render();var b31=document.querySelector('.mvbrb');if(b31)b31.scrollTop=0;return}\n else if(a==='mvmark'){RVM.nx=0;RVM.mode='mark';RVM.sel=[];RVM.ask='';RVM.sheet=0}")
rep("""learned · see each verse’s status</small></span><span class="drea">›</span></button></div>'}""",
    """learned · see each verse’s status</small></span><span class="drea">›</span></button><button class="dall chg31" data-act="mvchg"><span class="dalli">✎</span><span class="dallt"><b>Change your verses</b><small>Already know some? Need more practice? Mark them here</small></span><span class="drea">›</span></button></div>'}""")

# ---------- 3 every stotra learns like Vishnu Sahasranamam (tracks) ----------
rep("function trkO(id){for(", "function trkO(id){var o31=window.st31O&&st31O(id);if(o31)return o31;for(")
rep("function trkBuild(id){var L=[];", "function trkBuild(id){if(window.st31O&&st31O(id))return st31Build(id);var L=[];")
rep("function trkCount(id){if(id==='vsn')return 108;", "function trkCount(id){if(id==='vsn')return 108;if(window.st31O&&st31O(id))return st31O(id).c;")
rep("function trkInit(){var c=S.trkCur;if(!c||c==='vsn'", "function trkInit(){var c=S.trkCur;if(c&&c!=='vsn'&&trkO(c).id!==c)st31Park();c=S.trkCur;if(!c||c==='vsn'")
rep("var TRK_F=[", """/* b631: the learning engine was started on another stotra whose text is not loaded yet: put the Sahasranamam progress back
   first, so nothing is ever mixed. The stotra is opened again as soon as its text is ready (block b631). */
function st31Park(){var c=S.trkCur,o={},p=(S.trk||{}).vsn||{};S.trk=S.trk||{};TRK_F.forEach(function(f){o[f]=S[f]});S.trk[c]=o;TRK_F.forEach(function(f){S[f]=p[f]});S.learned=S.learned||[];S.steps=S.steps||{};S.rev=S.rev||{};S.cuts=S.cuts||{};S.dayv=S.dayv||{};S.hist=S.hist||{};S.mseen=S.mseen||{};if(!(S.pos>=0))S.pos=0;S.trkCur='vsn';window.ST31W=c}
var TRK_F=[""")
rep("function rvSty(){return NEWORG()&&TRK==='vsn'?", "function rvSty(){return NEWORG()&&(TRK==='vsn'||st31On())?")
rep("function gSrc(n){return ", "function gSrc(n){if(TRK!=='vsn'){var g31=V[vIdx(+n)];if(g31&&g31.au)return /^(blob|data):/.test(g31.au)?g31.au+'#':g31.au.replace(/\\.m4a$/,'')}return ")
rep(" if(typeof M108==='undefined'||!M108){plStart();return}", " if(typeof M108==='undefined'||!M108||TRK!=='vsn'){plStart();return}")
rep("function sm(){return !!(PL.on", "function sm(){return !!(TRK==='vsn'&&PL.on")
# names and counts
rep("""<b>Vishnu Sahasranamam</b><em>Part '+trkO(TRK).p+' of 6 · '+trkO(TRK).name+'</em>""", """<b>'+(st31On()?trkO(TRK).name:'Vishnu Sahasranamam')+'</b><em>'+(st31On()?S.learned.length+' of '+V.length+' learned':'Part '+trkO(TRK).p+' of 6 · '+trkO(TRK).name)+'</em>""")
rep("""<b class="slk-n">🪷 Vishnu Sahasranamam</b><small class="slk-p"><span>Part '+trkO(TRK).p+' of 6</span> · <span>'+trkO(TRK).name+'</span> ▾</small>""", """<b class="slk-n">'+(st31On()?trkO(TRK).ic+' '+trkO(TRK).name:'🪷 Vishnu Sahasranamam')+'</b><small class="slk-p"><span>'+(st31On()?S.learned.length+' of '+V.length:'Part '+trkO(TRK).p+' of 6')+'</span> · <span>'+(st31On()?'learned':trkO(TRK).name)+'</span> ▾</small>""")
rep("""'<small class="slk2">Learning · Vishnu Sahasranamam</small><b>'+trkLbl()+'</b>""", """'<small class="slk2">Learning'+(st31On()?'':' · Vishnu Sahasranamam')+'</small><b>'+trkLbl()+'</b>""")
rep("function trkLbl(id){var t=trkO(id||TRK);return ", "function trkLbl(id){var t=trkO(id||TRK);if(t.st)return t.name;return ")
rep("""var t=trkO(TRK),n=v.n,tot=TRK==='vsn'?108:V.length;return '<div class="g7-lbl">""", """var t=trkO(TRK),n=v.n,tot=TRK==='vsn'?108:V.length;if(t.st)return st31Lbl(n);return '<div class="g7-lbl">""")
rep("function plLbl1(n){return ", "function plLbl1(n){if(st31On())return st31Lbl(n);return ")
rep("artist:'Vishnu Sahasranamam',album:PL.all?'All 108 verses':'Learned verses'", "artist:st31On()?trkO(TRK).name:'Vishnu Sahasranamam',album:PL.all?'All 108 verses':'Learned verses'")
rep("""return '<i class="fsst">🪷 Vishnu Sahasranāmam · '+v.n+' of 108</i>'""", """return st31On()?'<i class="fsst">'+trkO(TRK).ic+' '+trkO(TRK).name+' · '+st31Nm(v.n)+'</i>':'<i class="fsst">🪷 Vishnu Sahasranāmam · '+v.n+' of 108</i>'""")
rep("""<b>🪷 Vishnu Sahasranamam</b><span>'+L+' / '+TOTAL+' verses</span>""", """<b>'+(st31On()?trkO(TRK).ic+' '+trkO(TRK).name:'🪷 Vishnu Sahasranamam')+'</b><span>'+L+' / '+TOTAL+' verses</span>""")
rep("""<b>Vishnu Sahasranamam</b><small>'+S.learned.length+' of 108 learned</small>""", """<b>Vishnu Sahasranamam</b><small>'+trkProg('vsn')+' of 108 learned</small>""")
rep("""data-act="ht" data-v="today"><span class="lci lci-im" style="background-image:url(\\''+IMG+'\\');background-size:190%"></span>""", """data-act="st31go" data-v="vsn"><span class="lci lci-im" style="background-image:url(\\''+IMG+'\\');background-size:190%"></span>""")
a0 = s.index("""<button class="rli lrow" data-act="ht" data-v="hc"><span class="lci'+(HC""")
b0 = s.index("""<span class="rla">›</span></button></div>';""", a0)
s = s[:a0] + "'+st31Rows()+'</div>';" + s[b0 + len("""<span class="rla">›</span></button></div>';"""):]
rep("todaySrc({id:'vsn',kind:'learn',name:'Vishnu Sahasranamam',ic:'🪷',img:function(){return IMG},zoom:'190%',",
    "todaySrc({id:'vsn',kind:'learn',get name(){return st31On()?trkO(TRK).name:'Vishnu Sahasranamam'},ic:'🪷',img:function(){return st31On()?trkO(TRK).im:IMG},get zoom(){return st31On()?'cover':'190%'},")
rep("who:function(){if(!(S.hc&&S.hc.on))return false;hcLoad();return !!HC},", "who:function(){return false},")
a0 = s.index("""<div class="rlh">MORE SLOKAS</div><div class="slsoon">🌺""")
b0 = s.index("function slkChips()", a0)
s = s[:a0] + "'+st31Lib()}\n" + s[b0:]
rep("""function hsSlk(){return '<div class="vpth">""", """function hsSlk(){return st31Now()+'<div class="vpth">""")
rep(" else if(a==='trkgo'){trkUse(v);", " else if(a==='st31go'){st31Go(v)}\n else if(a==='trkgo'){trkUse(v);")
# circles on Home: count the stotra being learned
rep("""var L=o.l+Math.min(n.l,n.c),T=o.c+n.c;return {op:o""", """var L=o.l+Math.min(n.l,n.c),T=o.c+n.c;if(st31On()){L=S.learned.length;T=V.length}return {op:o""")
rep("""</b><small>full chant</small></button>');""", """</b><small>'+(st31On()?'learned':'full chant')+'</small></button>');""")

# ---------- 4 offline ----------
rep("var CO=CacheStorage.prototype.open;", "var CO=CacheStorage.prototype.open;window.COPEN=function(n){return CO.call(caches,n)};")
rep("function offCount(){try{caches.open('gt-audio-v2')", "function offCount(){try{(window.COPEN||caches.open.bind(caches))('gt-audio-v2')")
rep(r"return /\/audio\/v\d+\.m4a$/.test(r.url)}).length;if(n!==OFFN)", r"return /\/audio\/(v2\/)?v\d+\.m4a$/.test(r.url)}).length;if(n!==OFFN)")
rep("var urls=V.map(function(v){return rpUrl(v.n,'.m4a')});", "var urls=(TRKD.vsn&&TRKD.vsn.V||V).map(function(v){return 'audio/v2/v'+('00'+v.n).slice(-3)+'.m4a'});")
rep("if(k!==MGK)return;a.src=rpUrl(n,'.m4a');mgMark('b')", "if(k!==MGK)return;if(st31Sil(n)){mgMark('');return}a.src=rpUrl(n,'.m4a');mgMark('b')")
rep("function hcPage(){hcLoad();", "function hcPage(){setTimeout(function(){st31Go('hc')},0);return '';hcLoad();")
rep("S.hc&&S.hc.on?hcN():null", "(TRK==='hc'||(S.trk&&S.trk.hc))?trkProg('hc'):null", 2)
s = s.replace("/^audio-dummy$/", "/^audio-dummy$/")
rep('<span class="slk3-i">🪷</span>', """<span class="slk3-i"'+(st31On()?' style="background:url(\\''+trkO(TRK).im+'\\') 50% 15%/cover;color:transparent"':'')+'>🪷</span>""")
