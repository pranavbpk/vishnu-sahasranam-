#!/usr/bin/env python3
# Build 632 (22 Dec 2026): see p632.js. Usage: python3 tools/patches/p632.py index-dev.html
import sys,os,re
P=sys.argv[1] if len(sys.argv)>1 else 'index-dev.html'
s=open(P,encoding='utf8').read()
if 'var APPV=631,' not in s: sys.exit('APPV 631 not found')
def rep(a,b,n=1):
    global s
    c=s.count(a)
    if c!=n: sys.exit('%d× (wanted %d): %s'%(c,n,a[:160]))
    s=s.replace(a,b)
rep('var APPV=631,','var APPV=632,')
i0=s.index('/* ===== b620 ===== */');i1=s.index('/* ===== b621 ===== */')
B=s[i0:i1]
def r(a,b,n=1):
    global B
    c=B.count(a)
    if c!=n: sys.exit('b620 %d× (wanted %d): %s'%(c,n,a[:160]))
    B=B.replace(a,b)
# ---- Lakshmi Ashtottaram in the same reader (lk: Telugu text, parts with their own short names, like hc) ----
r("function hc(){return C==='hc'}","function hc(){return C==='hc'}\nfunction lk(){return C==='lk'}\nfunction cp(){return hc()||lk()} /* parts have their own short names (chip) */")
r("function mx(){return hc()?43:","function mx(){return lk()?30:hc()?43:")
r("function mn(){return hc()?1:0}","function mn(){return cp()?1:0}")
r("function ezo(){return S.ez22==null?C==='tp':!!S.ez22}","function ezo(){return S.ez22==null?true:!!S.ez22}")
r("hc()?D.parts[n].chip","cp()?D.parts[n].chip",B.count("hc()?D.parts[n].chip"))
r("hc()?D.parts[i].chip","cp()?D.parts[i].chip",B.count("hc()?D.parts[i].chip"))
r("hc()?D.parts[g[0]].chip","cp()?D.parts[g[0]].chip")
r("(hc()?T('Verse ','శ్లోకం ','श्लोक ')+D.parts[st.n].chip:","(cp()?(/^\\d/.test(D.parts[st.n].chip)?T('Verse ','శ్లోకం ','श्लोक '):'')+D.parts[st.n].chip:")
r("nk()||hc()||!n&&k<4","nk()||cp()||!n&&k<4",B.count("nk()||hc()||!n&&k<4"))
r("if(!n||nk()||hc())return '';var L=ln(n)","if(!n||nk()||cp())return '';var L=ln(n)")
r("n&&!nk()&&!hc()&&t23J(l)","n&&!nk()&&!cp()&&t23J(l)")
r("(nk()||hc()?T('aa, ee, oo","(nk()||cp()?T('aa, ee, oo")
r("function pic(n,lz){","function pic(n,lz){if(lk())return '<img class=\"t20-i\" style=\"--ar:853/882\" src=\"img/lk/v0.webp\" width=\"853\" height=\"882\" alt=\"\"'+(lz?' loading=\"lazy\"':'')+'>';")
r("function nm(n){if(hc())","function nm(n){if(lk()){var q=D.parts[n];return T(q.lb,q.te,q.hi)}if(hc())")
r("get(id==='hc'?'content/hanuman-chalisa.json':f+'.json',null),get(f+'-meanings.json',{})","get(id==='hc'?'content/hanuman-chalisa.json':f+'.json',null),get(f+'-meanings.json',{})")
r("id==='hc'?'hanuman-chalisa':'tiruppavai')","id==='hc'?'hanuman-chalisa':id==='lk'?'lakshmi-verses':'tiruppavai')")
r("id==='hc'?{parts:[null].concat(r[0].parts)}","id==='hc'||id==='lk'?{parts:[null].concat(r[0].parts)}")
r(":hc()?Math.max(1,Math.min(43,+S.hc26||1)):",":lk()?Math.max(1,Math.min(30,+S.lk32||1)):hc()?Math.max(1,Math.min(43,+S.hc26||1)):")
r("else if(hc())S.hc26=st.n;else S.tp26=st.n;sv();draw(1)}","else if(hc())S.hc26=st.n;else if(lk())S.lk32=st.n;else S.tp26=st.n;sv();draw(1)}")
r("<b>'+(hc()?T('Hanumān Cālīsā'","<b>'+(lk()?T('Lakṣmī Aṣṭottaram','లక్ష్మీ అష్టోత్తరం','लक्ष्मी अष्टोत्तरम्'):hc()?T('Hanumān Cālīsā'")
r("""[data-b10="rdo"][data-v="hc"]')""","""[data-b10="rdo"][data-v="hc"],[data-b10="rdo"][data-v="lk"]')""")
r("""'"'+(hc()?' hidden':'')+' data-t20="old">""","""'"'+(cp()?' hidden':'')+' data-t20="old">""") if """'"'+(hc()?' hidden':'')+' data-t20="old">""" in B else r("""(hc()?' hidden':'')+' data-t20="old">""","""(cp()?' hidden':'')+' data-t20="old">""")
r("(hc()&&ME[i]?'<small class=\"c26\">'","(cp()&&ME[i]?'<small class=\"c26\">'")
# ---- the taniyan picture: a wide one like the verses; tap = the whole tall painting ----
r("{0:[1000,1333,'b'],","{0:[1200,751,''],")
r("(n===0?';max-height:52vh;object-fit:contain;background:#f3e6c8':'')+'\" src=\"img/tp3/p'","'\"'+(n?'':' data-zv=\"img/tp3/p0b.webp\"')+' src=\"img/tp3/p'")
# ---- header: ⛶ beside Aa; two even rows under it ----
r("""<button class="t20-aa" data-a28="aa\"""","""<button class="t32-fs" data-b26="full" aria-label="'+T('Full screen','పూర్తి స్క్రీన్','पूर्ण स्क्रीन')+'">⛶</button><button class="t20-aa" data-a28="aa\"""")
r("""'+'<button class="tb31-b i" data-b26="full" aria-label="'+T('Full screen','పూర్తి స్క్రీన్','पूर्ण स्क्रीन')+'">⛶</button></div>'}""","""'+'</div>'}""") if """'+'<button class="tb31-b i" data-b26="full\"""" in B else r("""+'<button class="tb31-b i" data-b26="full" aria-label="'+T('Full screen','పూర్తి స్క్రీన్','पूर्ण स्क्रीन')+'">⛶</button></div>'}""","""+'</div>'}""")
# ---- "In short" / full meaning ----
r("+'</span></summary>'+'<p>'+esc(m[l]||m.en)+'</p>'","+'</span></summary>'+'<p>'+esc(m[l]||m.en)+'</p>'")
r("><summary>📖 '+T('Meaning','భావము','अर्थ')+'<span","><summary>📖 '+T('Full meaning','పూర్తి భావము','पूरा अर्थ')+'<span")
r("return m&&m.c?'<p class=\"g26\">'+esc(","return m&&m.c?'<p class=\"g26\"><small class=\"sh32\">'+sh32()+'</small> '+esc(")
r("function gist(){","function sh32(){var l=lg();return l==='te'?'క్లుప్తంగా':l==='hi'?'संक्षेप में':'In short'}\nW.sh32=sh32;\nfunction gist(){")
r("""'<p class="o31-gl">'+esc(gl)+'</p>'""","""'<p class="o31-gl"><small class="sh32">'+sh32()+'</small> '+esc(gl)+'</p>'""")
# ---- Chant along: goes on to the next one by itself, till the last ----
r("function step(){if(!st.on)return;var L=ln(st.n);if(st.k>=L.length-1){stop();st.k=-1;draw();return}",
  """/* b632: at the end of one, go on to the next (S.co32 '1' = stop after this one) */
function co32(){return S.co32!=='1'}
function on32(){var a=A;if(!co32()||st.v!=='chant'||st.n>=mx())return false;go(st.n+1);st.on=true;if(AU[st.n]&&a){A=a;st.on=false;tm=setTimeout(function(){if(O&&st.v==='chant'){A=a;play()}},1500);O.classList.add('w32')}else{draw();tm=setTimeout(step,{s:4200,f:2200}[S.sp20]||3000)}return true}
function wk32(){try{if(W.WK32)return;navigator.wakeLock.request('screen').then(function(w){W.WK32=w;w.addEventListener('release',function(){W.WK32=null});if(!st.on)w.release()}).catch(function(){})}catch(e){}}
function step(){if(!st.on)return;var L=ln(st.n);if(st.k>=L.length-1){if(on32())return;stop();st.k=-1;draw();return}""")
r("function stop(){clearTimeout(tm);","function stop(){try{if(W.WK32)W.WK32.release()}catch(e){}clearTimeout(tm);")
r("st.on=true;\n if(!a){","st.on=true;if(st.v==='chant')wk32();\n if(!a){")
r("if(!A||A.t20!==u){A=new Audio(u);A.t20=u;(function(me){","if(A&&A.t20!==u&&A.r32){A.src=u;A.t20=u}else if(!A||A.t20!==u){A=new Audio(u);A.t20=u;A.r32=1;(function(me){")
r("if(me!==A)return;LE=null;st.on=false;st.k=-1;draw()})","if(me!==A)return;var w=LE;LE=null;st.on=false;if(w===null&&on32())return;st.k=-1;draw()})")
r(""" '<button data-t20="sp">'""",""" '<button data-t20="sp">'""",0)
i=B.index("+(st.v==='chant'&&!a?'<p>'");j=B.index("+'</div>'}",i)
B=B[:i]+"""+(st.v==='chant'?'<div class="c32"><button data-t20="co" aria-pressed="'+co32()+'">'+(co32()?'⏭ '+T('Goes on to ','చివరి వరకు: ','अंत तक: ')+mx():'⏹ '+T('Stops after this one','ఇది అయ్యాక ఆగుతుంది','इसके बाद रुकेगा'))+'</button>'+(a?'':'<button data-t20="sp">⏱ '+({s:T('Slow','నెమ్మది','धीमा'),f:T('Fast','వేగం','तेज़')}[S.sp20]||T('Normal','మామూలు','सामान्य'))+'</button>')+'</div>'+(a?'':'<p>'+T('No recording yet. The lines move by themselves.','ఆడియో ఇంకా లేదు. వరుసలు వాటంతట అవే కదులుతాయి.','रिकॉर्डिंग अभी नहीं। पंक्तियाँ अपने आप चलती हैं।')+'</p>'):'')"""+B[j:]
r("else if(a==='sp'){S.sp20=","else if(a==='co'){S.co32=co32()?'1':'';sv();draw()}else if(a==='sp'){S.sp20=")
r("return (st.k<0?gist():'')+'<div class=\"t20-c\">'+pic(n)","return '<div class=\"l31-h h32\"><b>'+nm(n)+'</b><i>'+(st.n&&!cp()?st.n+' / '+mx():'')+'</i></div>'+(st.k<0?gist():'')+'<div class=\"t20-c\">'+pic(n)")
# ---- word colours: one class on the reader ----
r("+(sc()==='l'?' lat':'');","+(sc()==='l'?' lat':'')+(S.cw32==='0'?'':' cw32');")
s=s[:i0]+B+s[i1:]
# pictures: tap opens data-zv when there is one
m=re.search(r"var im=ev\.target\.closest&&ev\.target\.closest\('#b20tp img\.t20-i'\);[^\n]*",s);assert m
q=m.group(0);z=re.search(r"zvOpen\(([^;]*?)\)",q);assert z,q[:400]
s=s.replace(q,q.replace(z.group(0),"zvOpen(im.getAttribute('data-zv')||"+z.group(1)+")",1))
# all stotras open as a Reading page
rep("return v==='page'||v==='one'?v:id()==='tp'?'page':'one'}","return v==='page'||v==='one'?v:'page'}")
rep("""+(gt?'<p class="l31-g">'+gt+'</p>':'')+v2""","""+(gt?'<div class="l31-g">'+gt+(m&&(m[l]||m.en)?'<button data-m32="1">📖 '+T('Full meaning','పూర్తి భావం','पूरा अर्थ')+' ↓</button>':'')+'</div>':'')+v2""")
rep("""(p?'<div class="l31-p">'+p+'</div>':'')""","""(p?'<div class="l31-p"'+pf32(p)+'>'+p+'</div>':'')""")
# ---- Aa: word colours ----
rep("h+=seg(T('Scroll by itself',","h+=seg(T('Easy words','సులభం పదాలు','आसान शब्द'),[['cw:1',T('Colourful','రంగుల్లో','रंगीन'),S.cw32!=='0'],['cw:0',T('One colour','ఒకే రంగు','एक रंग'),S.cw32==='0']]);\n  h+=seg(T('Scroll by itself',")
rep("else if(v.indexOf('fit:')===0)","else if(v.indexOf('cw:')===0){S.cw32=v.slice(3);sv();W.b20Re&&b20Re()}else if(v.indexOf('fit:')===0)")
# ---- learning engine: all four stotras ----
i=s.index("var ST31={hc:{");j=s.index("var ST31D={}",i)
s=s[:i]+open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'p632-table.js'),encoding='utf8').read()+s[j:]
rep("P.forEach(function(p,i){var n=/^\\d+$/","P.forEach(function(p,i){var mk=p.mk!=null?p.mk:i+1;var n=/^\\d+$/")
rep("a=(d.audio||{})[i+1],t1","a=/^T/.test(p.chip||'')?null:(d.audio||{})[mk],t1")
rep("v.au=o.dir+'/p'+('0'+(i+1)).slice(-2)+'.m4a'","v.au=o.dir+'/p'+('0'+mk).slice(-2)+'.m4a'")
rep("lb:/^\\d+$/.test(p.chip||'')||!p.lb?'Verse '+n:p.lb","lb:(/^\\d+$/.test(p.chip||'')&&!o.pv)||!p.lb?'Verse '+n:p.lb")
rep("var m=mm[i+1],j=function(c,x)","if(L.length>2)v.lw=[0,1].map(function(z){var A=z?L.slice(h):L.slice(0,h),c=0;return A.map(function(x){var q=c;c+=cl(x).split(/\\s+/).filter(Boolean).length;return q})});if(L.length>3){var fh=v.lw?v.lw.map(function(a){return a[a.length>>1]}):[0,1].map(function(z){return cl(L[z?h:0]).split(/\\s+/).filter(Boolean).length});if(!a&&fh[0]&&fh[1]){var wn=function(z){return pr[z].split(/\\s+/).filter(Boolean)},sy=function(z){return syl(wn(z).slice(0,fh[z]).join(' '))*.3+.25};PA[n]={w:fh,t:[sy(0),t1+sy(1)]}}}\n  var m=mm[mk],j=function(c,x)")
rep("MP={},MC={},K=0,","MP={},MC={},PA={},K=0,")
rep("DASH:D2,M:M2,PADA:{},BEN:{},GX:{},MPIC:MP","DASH:D2,M:M2,PADA:PA,BEN:{},GX:{},MPIC:MP")
# more than 4 text lines: learn it in four pieces, one row per text line
rep("pd=lm&&mode0==='pada'&&!it0.r&&PADA[n];","pd=lm&&(mode0==='pada'||(mode0==='auto'&&(V[vIdx(n)].lw||[[],[]]).join().split(',').length>4))&&!it0.r&&PADA[n];")
rep("function pdD(h,n,L){","function pdD(h,n,L){var lw0=TRK!=='vsn'&&(V[vIdx(n)]||{}).lw;if(lw0){var A0=lw0[L],i0=[];A0.forEach(function(w){var m0=new RegExp('(?:<span class=\"lendw\">)?<span class=\"wd[^\"]*\" data-l=\"'+L+'\" data-w=\"'+w+'\">').exec(h);if(m0)i0.push(m0.index)});if(i0.length===A0.length){i0[0]=0;return i0.map(function(x,q){return '<span class=\"pd\">'+h.slice(x,i0[q+1]).trim()+'</span>'}).join('')}}")
rep('"content/stotras/lakshmi-ashtottaram.json",','"content/stotras/lakshmi-ashtottaram.json", "content/stotras/lakshmi-verses.json", "content/stotras/lakshmi-verses-meanings.json", "content/stotras/tiruppavai-learn.json", "content/stotras/narayana-kavacham-learn.json",')
i=s.index('window.b17Fill=function(){');j=s.index('if(F<12.5){',i);assert j-i<6000
s=s[:j]+'if(F<(st31On()?15:12.5)){'+s[j+len('if(F<12.5){'):]
rep(" var _as=appSet;appSet=function(h,t){return _as(fix(h),t)};"," var _as=appSet;appSet=function(h,t){h=fix(h);return _as(window.ln32?ln32(h):h,t)};")
# new block at the end
k=s.rindex('</script>')
s=s[:k]+'\n'+open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'p632.js'),encoding='utf8').read()+'\n'+s[k:]
open(P,'w',encoding='utf8').write(s)
