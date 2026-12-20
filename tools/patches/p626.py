#!/usr/bin/env python3
# Build 626 (20 Dec 2026): see p626.js. Edits inside b620 (stotra reader), the class voice (clsPlay), Parayanam cards, b590 text size.
import sys
P = sys.argv[1] if len(sys.argv) > 1 else 'index-dev.html'
s = open(P, encoding='utf8').read()
if "var APPV=625," not in s: sys.exit('APPV 625 not found')
def rep(a, b, n=1):
    global s
    c = s.count(a)
    if c != n: sys.exit('%d× (wanted %d): %s' % (c, n, a[:110]))
    s = s.replace(a, b)
rep("var APPV=625,", "var APPV=626,")
# ---- class voice on your turn: iPhone can report the old position after the jump back; the 2nd time was then taken as finished at once
rep("""reps=RP.x2?2:1,url=""", """reps=RP.x2?2:1,wt=0,url=""")
rep("""clearInterval(RP.cm);RP.cm=setInterval(function(){if(!ok()){clearInterval(RP.cm);return}if(RP.paused)return;var ct=rpA.currentTime;if(Date.now()-t0>400&&(ct>=e-0.03||rpA.ended)){clearInterval(RP.cm);rpA.pause();reps--;if(reps>0){RP.cg=setTimeout(go,450)}}},40)};""",
"""/* b626 */var seen=false,fx=Date.now()+550,lt=-1,la=Date.now();clearInterval(RP.cm);RP.cm=setInterval(function(){if(!ok()){clearInterval(RP.cm);return}var nw=Date.now();if(RP.paused){la=nw;return}var ct=rpA.currentTime;
   if(!seen){if((ct>=s0-0.4&&ct<=s0+1.5&&!rpA.paused&&!rpA.ended)||nw-t0>4000)seen=true;else if(nw-fx>350){fx=nw;try{rpA.currentTime=s0}catch(x){}if(rpA.paused||rpA.ended){var q4=rpA.play();if(q4&&q4.catch)q4.catch(function(){})}}}
   if(ct!==lt){lt=ct;la=nw}
   /* the turn stays open until the class has finished, also on a slow network (waits 8 s at most when nothing moves) */
   if(nw-la<8000&&e<1e8&&RP.end){var left=((seen?Math.max(0,e-ct):e-s0)+(reps-1)*(e-s0))/(rpA.playbackRate||1)*1000+(reps-1)*450+600,nd=nw+left;if(RP.end<nd){RP.dur=(RP.dur||0)+(nd-RP.end);RP.end=nd}}
   if(seen)try{b26Cls(ct)}catch(x){}
   if(seen&&nw-t0>400&&(ct>=e-0.03||rpA.ended)){clearInterval(RP.cm);rpA.pause();reps--;if(reps>0){RP.end=Math.max(RP.end||0,nw+1500);var again=function(){if(!ok())return;if(RP.paused){RP.cg=setTimeout(again,200);return}go()};RP.cg=setTimeout(again,450)}}},40)};""")
# My slokas "due" message opened My slokas by itself when it appeared; now only when tapped
rep("tmMark(q.k);if(q.f)q.f();TMQ=q;", "tmMark(q.k);if(q.f&&!q.go)q.f();TMQ=q;")
# ---- Parayanam: text size and "fit on the screen" work together
rep("e.style.removeProperty('font-size');e.dataset.b90b=parseFloat(getComputedStyle(e).fontSize)||16}",
    "e.style.removeProperty('font-size');e.dataset.b90b=(parseFloat(getComputedStyle(e).fontSize)||16)/z;e.dataset.b90c=cu}")
rep("if(!e.dataset.b90b){if(k===1)return;", "var ci=e.closest('.fnd-li.cur,.fnd-bv.cur'),cu=ci?'1':'0',z=ci?parseFloat(ci.style.getPropertyValue('--fzc'))||1:1;if(!e.dataset.b90b||e.dataset.b90c!==cu){if(k===1&&!e.dataset.b90b)return;")
rep("else e.style.setProperty('font-size',(e.dataset.b90b*k).toFixed(1)+'px','important')", "else{var fv=cu==='1'?'calc('+(e.dataset.b90b*k).toFixed(1)+'px * var(--fzc,1))':(e.dataset.b90b*k).toFixed(1)+'px';if(e.style.fontSize!==fv)e.style.setProperty('font-size',fv,'important')}")
# repeated verses
rep("""(rptTxt(k)?'<span class="rptg notr">'+rptTxt(k)+'</span>':'')+'<span class="fnd-ic">'""", """b26Rp(k)+'<span class="fnd-ic">'""")
rep("""+fcCode(k)+(rptTxt(k)?' <span class="rptg notr">'+rptTxt(k)+'</span>':'')+'</span>')""", """+fcCode(k)+'</span>'+b26Rp(k))""")
rep("""data-fck="'+k+'"><span class="fnd-cd">'+fcCode(k)+'</span>'+(L.sp""", """data-fck="'+k+'"><span class="fnd-cd">'+fcCode(k)+'</span>'+b26Rp(k)+(L.sp""")
# ---- old one-page reader
rep("""<b>'+esc(S.lang==='te'?d.te:d.name)+'</b><span class="b10-rdb">""", """<b>'+esc(W26.Ti(d))+'</b><span class="b10-rdb"><button data-b26="ab" data-v="'+d.id+'" aria-label="About">ⓘ</button><button data-b26="full" aria-label="Full screen">⛶</button>""".replace('W26.Ti','b26Ti'))
rep("""<div class="b10-pl">'+esc(S.lang==='te'?p.te:p.lb)+'</div>""", """<div class="b10-pl">'+esc(b26Lb(p))+'</div>""")
rep("document.body.classList.add('b10-lock');\n var t=go||", "document.body.classList.add('b10-lock');b26About(id,1);\n var t=go||")
rep("window.b10Sc={d:teDeva,l:teLat};", "window.b10Sc={d:teDeva,l:teLat};window.b10At=function(){return RD.id||'shelf'};window.b10Go=function(i){if(i==='shelf')shelfOpen();else rdOpen(i)};")
# ---- stotra reader b620
rep("function mx(){return nk()?42:30}", """function hc(){return C==='hc'}
function mx(){return hc()?43:nk()?42:30}
function mn(){return hc()?1:0}
/* letters for Hanuman Chalisa: its text is kept in Devanagari */
function teOf(l){return hc()?l.replace(/ड़/g,'ड').replace(/ढ़/g,'ढ').replace(/[\\u0900-\\u0963]/g,function(c){return String.fromCharCode(c.charCodeAt(0)+0x300)}).replace(/\\u0c3c/g,'').replace(/-/g,' '):l}
function lg(){var l=S.mn20||S.lang;return l==='te'||l==='hi'?l:'en'}
function ezo(){return S.ez22==null?C==='tp':!!S.ez22} /* Tiruppāvai opens in Easy until he chooses */
/* a half-line of a Sanskrit verse in two equal parts (8+8, 11+11 …), so the eye has a place to rest; ‿ = the word runs on */
function pada(l){var C0='[\\u0c15-\\u0c39]',R=new RegExp('((?:'+C0+'\\u0c4d)*)(?:'+C0+'(?!\\u0c4d)[\\u0c3e-\\u0c4c]?|[\\u0c05-\\u0c14])[\\u0c01-\\u0c03]?\\u0c3d?|((?:'+C0+'\\u0c4d)+)','g'),m,A=[];while((m=R.exec(l)))A.push({i:m.index,e:R.lastIndex,v:m[2]===undefined,h:m[1]||''});
 var n=A.filter(function(x){return x.v}).length;if(n<16||n>28)return [l];
 /* odd count (a line of 11+12): only where a word ends */
 if(n%2){var f=[l];[(n-1)/2,(n+1)/2].forEach(function(h){if(f.length<2){var q=cut(h);if(q.length>1&&!/‿$/.test(q[0]))f=q}});return f}return cut(n/2);
 function cut(h){var c=0,k=0;for(;k<A.length;k++){if(A[k].v&&++c===h)break}var p=A[k].e;while(A[k+1]&&!A[k+1].v&&!/\\s/.test(l.slice(p,A[k+1].i)))p=A[++k].e;
 var nx=A[k+1];if(!nx)return [l];if(/\\s/.test(l.slice(p,nx.i)))return [l.slice(0,p).trim(),l.slice(p).trim()];if(nx.h.length>=2)p=nx.i+2;return [l.slice(0,p)+'\\u00a0‿',l.slice(p)]}}
function spk(n){var o={},k=0;P(n).l.forEach(function(l){if(l==='~')return;if(l.charAt(0)==='@')o[k]=l.slice(1);else k++});return o}
function gist(){var m=ME[st.n],l=lg();return m&&m.c?'<p class="g26">'+esc(l==='te'?m.ct:l==='hi'?m.ch||m.c:m.c)+'</p>':''}""")
rep("function mgT(){try{var t=b83Today();return t.sp&&t.sp.k==='dhm'?(t.sp.n||1):0}catch(e){return 0}}", "function mgT(){try{return b26Mg()}catch(e){return 0}}")
rep("function tx(l){var s=sc();return", "function tx(l){var s=sc();if(hc())l=l.replace(/\\s*([।॥])/g,'\u00a0$1');if(hc())return esc(s==='d'?l:s==='l'?W.b10Sc.l(teOf(l)).replace(/\\u0c01/g,'n'):teOf(l));return")
rep("function mg(){return nk()?0:mgT()}", "function mg(){return C==='tp'?mgT():0}")
rep("function pic(n,lz){if(nk())", "function pic(n,lz){if(hc())return '';if(nk())")
rep("([\\u0c02\\u0c03]?)|((?:'+C+V+')+)','g'),m;", "([\\u0c01\\u0c02\\u0c03]?)|((?:'+C+V+')+)','g'),m;")
rep("if(sc()!=='l')return tx(x.c+x.v+x.k);", "if(sc()!=='l')return hc()?esc(sc()==='d'?W.b10Sc.d(x.c+x.v+x.k):x.c+x.v+x.k):tx(x.c+x.v+x.k);")
rep("o+=ks[j]==='ం'?", "o+=ks[j]==='ఁ'?'n':ks[j]==='ం'?")
rep("function tl(n,k,l){return S.ez22?ez(l,nk()||!n&&k<4):tx(l)}", "function tl1(n,k,l){return ezo()?ez(teOf(l),nk()||hc()||!n&&k<4)+(/‿$/.test(l)?' ‿':''):tx(l)}\nfunction tl(n,k,l){if(!nk())return tl1(n,k,l);var p=pada(l);return p.length<2?tl1(n,k,l):'<span class=\"p26\">'+tl1(n,k,p[0])+'</span><span class=\"p26\">'+tl1(n,k,p[1])+'</span>'}")
rep("function nm(n){if(nk())", "function nm(n){if(hc())return (n<3||n>42?T('Dohā ','దోహా ','दोहा ')+(n>42?3:n):T('Verse ','చౌపాయీ ','चौपाई ')+(n-2));if(nk())")
rep("var f='content/stotras/'+(id==='nk'?'narayana-kavacham':'tiruppavai');\n Promise.all([get(f+'.json',null),", "var f='content/stotras/'+(id==='nk'?'narayana-kavacham':id==='hc'?'hanuman-chalisa':'tiruppavai');\n Promise.all([get(id==='hc'?'content/hanuman-chalisa.json':f+'.json',null),")
rep("D:id==='nk'?nkD(r[0]):r[0],", "D:id==='nk'?nkD(r[0]):id==='hc'?{parts:[null].concat(r[0].parts)}:r[0],")
rep("st.n=nk()?Math.max(0,Math.min(42,+(S.nk24==null?1:S.nk24)||0)):mg()||Math.min(30,st.n||1);st.k=-1;stop();draw(1)},id)}",
    """st.n=to!=null?Math.max(mn(),Math.min(mx(),to)):hc()?Math.max(1,Math.min(43,+S.hc26||1)):nk()?Math.max(0,Math.min(42,+(S.nk24==null?1:S.nk24)||0)):mg()||Math.min(30,+S.tp26||1);st.k=-1;stop();draw(1);b26About(C,1)},id)}
W.b20At=function(){return O?{c:C,v:st.v,n:st.n}:null};W.b20Go=function(id,v,n){open(v,id,n)};W.b20Re=function(){draw()};""")
rep("function open(v,id){load(", "function open(v,id,to){load(")
rep("""<b>'+(nk()?T('Nārāyaṇa Kavacham',""", """<b>'+(hc()?T('Hanumān Cālīsā','హనుమాన్ చాలీసా','हनुमान चालीसा'):nk()?T('Nārāyaṇa Kavacham',""")
rep("""<button class="t20-a" data-t20="fs" data-v="1">A+</button></div>'""", """<button class="t20-a" data-t20="fs" data-v="1">A+</button><button class="t20-a" data-b26="ab" data-v="'+C+'" aria-label="'+T('About','గురించి','परिचय')+'">ⓘ</button><button class="t20-a" data-b26="full" aria-label="'+T('Full screen','పూర్తి స్క్రీన్','पूर्ण स्क्रीन')+'">⛶</button></div>'""")
rep("for(var i=0;i<=mx();i++)h+='<button data-t20=\"n\"", "for(var i=mn();i<=mx();i++)h+='<button data-t20=\"n\"")
rep("+(i||'🙏')+'</button>'", "+(hc()?D.parts[i].chip:i||'🙏')+'</button>'")
rep("function how(){var n=st.n;if(!n||nk())", "function how(){var n=st.n;if(!n||nk()||hc())")
rep("st.n<1)+(a||", "st.n<=mn())+(a||")
rep("var l=S.mn20||(S.lang==='te'?'te':'en');return", "var l=lg();return")
rep("[['en','EN'],['te','తె']].map(function(x){return '<button data-t20=\"ml\"", "[['en','EN'],['te','తె'],['hi','हि']].map(function(x){return '<button data-t20=\"ml\"")
rep("""(m.c?'<p class="t21-c">'+esc(l==='te'?m.ct:m.c)+'</p>':'')+'<p>'+esc(m[l])+'</p>'""", """'<p>'+esc(m[l]||m.en)+'</p>'""")
rep("""(l==='te'?'ఇందులోని అసలు మాట':'What it is really saying')+'</b>'+esc(l==='te'?m.it:m.i)""", """(l==='te'?'ఇందులోని అసలు మాట':l==='hi'?'इसका असली भाव':'What it is really saying')+'</b>'+esc(l==='te'?m.it:l==='hi'?m.ih||m.i:m.i)""")
# All page
rep("var te=S.lang==='te';h=AB?", "var te=S.lang==='te',hi=S.lang==='hi';h=AB?")
rep("esc(te?AB.te:AB.en)", "esc(te?AB.te:hi&&AB.hi||AB.en)")
rep("esc(te?g[3]:g[2])+'<em>'+esc(te?g[5]:g[4])", "esc(te?g[3]:hi&&g[6]||g[2])+'<em>'+esc(te?g[5]:hi&&g[7]||g[4])")
rep("(g[0]===g[1]?g[0]:g[0]+'–'+g[1])", "(hc()?D.parts[g[0]].chip+'–'+D.parts[g[1]].chip:g[0]===g[1]?g[0]:g[0]+'–'+g[1])")
rep("""pic(i,1)+'<span><b>'+i+(i===m""", """pic(i,1)+'<span><b>'+(hc()?D.parts[i].chip:i)+(i===m""")
rep("""replace(/[,!]$/,''))+'</span></button>'}).join""" if False else """.replace(/[,!]$/,''))+'</span></button>';return h+'</div><button class="t20-o" data-t20="old">""", """.replace(/[,!]$/,''))+(hc()&&ME[i]?'<small class="c26">'+esc(te?ME[i].ct:hi?ME[i].ch:ME[i].c)+'</small>':'')+'</span></button>';return h+'</div><button class="t20-o"'+(hc()?' hidden':'')+' data-t20="old">""")
# Chant along: who speaks, and the one-line meaning before the first line
rep("""return '<div class="t20-c">'+pic(n)+'<div class="t20-k" data-t20="nx"><p>'""", """var sk=spk(n);return (st.k<0?gist():'')+'<div class="t20-c">'+pic(n)+'<div class="t20-k" data-t20="nx">'+(sk[c]?'<div class="t24-s">'+tx(sk[c])+'</div>':'')+'<p>'""")
# Read
rep("""return '<div class="t20-2"><div class="t20-c">'+pic(n)+'</div><div><div class="t20-c t20-v'+(S.ez22?' ez':'')""", """var ns=n<mx()?spk(n+1)[0]:'';return '<div class="t20-2'+(hc()?' np':'')+'">'+(hc()?'':'<div class="t20-c">'+pic(n)+'</div>')+'<div>'+gist()+'<div class="t20-c t20-v'+(ezo()?' ez':'')""")
rep("aria-pressed=\"'+((S.ez22||'')===x[0])+'\"", "aria-pressed=\"'+((ezo()?'1':'')===x[0])+'\"")
rep("""+L+(S.ez22&&sc()==='l'?'<p class="t22-n">'+nk()?T(""", """+L+(ns&&!/^ఇతి/.test(ns)?'<button class="n26" data-t20="s" data-v="1">'+T('Next: ','తర్వాత: ','आगे: ')+tx(ns)+' ›</button>':'')+(ezo()&&sc()==='l'?'<p class="t22-n">'+(nk()||hc()?T(""")
rep("zh = ऴ।')+'</p>':'')+'</div>'+how()", "zh = ऴ।'))+'</p>':'')+'</div>'+how()")
rep("n&&!nk()&&t23J(l)", "n&&!nk()&&!hc()&&t23J(l)")
rep("if(nk()){S.nk24=st.n;sv()}draw(1)}", "if(nk())S.nk24=st.n;else if(hc())S.hc26=st.n;else S.tp26=st.n;sv();draw(1)}")
rep("st.n=Math.max(0,Math.min(mx(),n));", "st.n=Math.max(mn(),Math.min(mx(),n));")
rep("""[data-b10="rdo"][data-v="nk"]');if(o&&""", """[data-b10="rdo"][data-v="nk"],[data-b10="rdo"][data-v="hc"]');if(o&&""")
rep("n=S.mg20==='p'&&s?mgT():0;", "n=S.mg20==='p'&&s&&(b83Today().sp||{}).k==='dhm'?mgT():0;")
# look
rep("'#b20tp .t20-o{display:block;", """'#b20tp .t20-a{width:40px;padding:0}#b20tp .t20-r>b{font-size:1.08rem!important;line-height:1.2;min-width:0}#b20tp .t20-r{gap:5px!important}#b20tp .g26{margin:0 0 10px;padding:9px 14px;border-radius:14px;background:#fff3d6;border-left:4px solid #d9a62e;color:#6d1a27;font-weight:700;font-size:calc(var(--f) - 1px);line-height:1.45}#b20tp .p26{display:block}#b20tp .p26+.p26{padding-left:18px}#b20tp.chant .p26+.p26{padding-left:0}#b20tp.nk .t20-l{text-indent:0;padding-left:6px}#b20tp.nk .t20-l+.t20-l{margin-top:6px;border-top:1px dashed #ecdcb8;border-radius:0}'+
'#b20tp .t24-s{background:linear-gradient(135deg,#7a1f2b,#5a1520)!important;color:#ffe08a!important;border:1px solid #d9a62e}#b20tp .t20-k .t24-s{margin:0 auto}#b20tp .n26{display:block;margin:10px 0 2px auto;padding:0 14px;min-height:40px;border:1.5px solid #d9b56a;border-radius:99px;background:#fff;color:#7a1f2b}#b20tp .c26{display:block;font:400 13px/1.4 system-ui,sans-serif;color:#5d4837;margin-top:2px}#b20tp .t20-2.np{display:block!important;max-width:560px;margin:auto}'+
'@media(max-width:360px){#b20tp .t20-a{width:34px}#b20tp .t20-x{width:40px}#b20tp .t20-r>b{font-size:.95rem!important}}'+
'#b20tp .t20-o{display:block;""")
# learn-by-heart page of the Chalisa: link to the reader
rep("+(h.pace||1)+' a day<div class=\"hcbar\">", "+(h.pace||1)+' a day<div class=\"hcbar\">") 
rep("""  '<div class="hcnote">Test in Guru Dev.""", """  '<button class="hcstart" data-b10="rdo" data-v="hc">📖 '+(S.lang==='te'?'అర్థంతో చదవండి':S.lang==='hi'?'अर्थ सहित पढ़ें':'Read with meaning')+'</button><div class="hcnote">Test in Guru Dev.""")
# How the app works page
rep("var APPRULESV='Build 481 · 25 Nov 2026';", "var APPRULESV='Build 626 · 20 Dec 2026';")
rep(" 'It is optional and never stops you moving on. All meanings are in Learn.']],", """ 'It is optional and never stops you moving on. All meanings are in Learn.']],
['🪔','Special days',[
 'The strip on Today shows the most important day. Others on the same day are in the small line.',
 'Tap it: at most three short cards, each with what people do and one button. Order: festival, Ekādaśī, then the month (Tiruppāvai).',
 'A short message shows once when you open the app on a festival or Ekādaśī. With phone notifications on, one reminder comes that morning.']],
['📿','Stotras',[
 'The first time, a short card says where it is from, who said it, what it is about and when to chant. Open it again with ⓘ.',
 '⛶ is full screen; ⤡ goes back. <b>Easy</b> splits long words.']],""")
i = s.rindex('</script>')
s = s[:i] + open('tools/patches/p626.js', encoding='utf8').read().lstrip('\n') + s[i:]
open(P, 'w', encoding='utf8').write(s)
