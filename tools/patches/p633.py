#!/usr/bin/env python3
# Build 633 (23 Dec 2026): see p633.js. Usage: python3 tools/patches/p633.py index-dev.html
import sys,os,re
P=sys.argv[1] if len(sys.argv)>1 else 'index-dev.html'
s=open(P,encoding='utf8').read()
if 'var APPV=632,' not in s: sys.exit('APPV 632 not found')
def rep(a,b,n=1):
    global s
    c=s.count(a)
    if c!=n: sys.exit('%d× (wanted %d): %s'%(c,n,a[:160]))
    s=s.replace(a,b)
rep('var APPV=632,','var APPV=633,')
i0=s.index('/* ===== b620 ===== */');i1=s.index('/* ===== b621 ===== */')
B=s[i0:i1]
def r(a,b,n=1):
    global B
    c=B.count(a)
    if c!=n: sys.exit('b620 %d× (wanted %d): %s'%(c,n,a[:160]))
    B=B.replace(a,b)
# ---- order of the pages: Nārāyaṇa Kavacham gets its opening (43, before verse 1) and closing (44, after 42) as pages of their own ----
r("function mn(){return cp()?1:0}",r"""function mn(){return cp()?1:0}
/* b633: the pages in reading order; mv = one page on or back */
function ps(){var q=[],i;for(i=mn();i<=mx();i++){q.push(i);if(nk()&&!i)q.push(43)}if(nk())q.push(44);return q}
function pg(n){var q=ps();return q.indexOf(n)>=0?n:Math.max(mn(),Math.min(mx(),n))}
function mv(d){var q=ps();return q[Math.max(0,Math.min(q.length-1,q.indexOf(st.n)+d))]}
function fst(){return ps()[0]}
function lst(){var q=ps();return q[q.length-1]}
function chx(n){return cp()?D.parts[n].chip:nk()&&n>42?(n===43?T('Start','అథ','अथ'):T('End','ఇతి','इति')):n||'🙏'}
/* the number and the end mark of a line: । at the end of a line, ॥ 6 ॥ at the end of the verse */
function s33(l){return l.replace(/[\s\u00a0]*[।॥]+\s*$/,'')}
function end33(n,k,l,L){var c=cp()?(/^\d+$/.test(D.parts[n].chip)?D.parts[n].chip:''):n>0&&n<=mx()?n:'';return k===L.length-1?'॥'+(c?' '+c+' ॥':''):/॥\s*$/.test(l)?'॥':/।\s*$/.test(l)?'।':''}
/* the mark goes inside the last word, so it never stands alone on a new row */
function in33(h,z){if(!z)return h;return /<\/span>\s*$/.test(h)?h.replace(/<\/span>\s*$/,'')+z+'</span>':h+z}
function eh33(x){return x?'\u00a0<i class="e33">'+x.replace(/ /g,'\u00a0')+'</i>':''}
/* who is speaking, when the name itself stands on an earlier page */
function who33(n){if(!nk()||!n||n>42||spk(n)[0])return '';return '<small class="w33">'+(n<3?T('King Parīkṣit is speaking','పరీక్షిత్తు మహారాజు చెబుతున్నారు','राजा परीक्षित कह रहे हैं'):n<4||n>40?T('Śrī Śuka is speaking','శ్రీశుకుడు చెబుతున్నారు','श्रीशुक कह रहे हैं'):T('Viśvarūpa is speaking','విశ్వరూపుడు చెబుతున్నారు','विश्वरूप कह रहे हैं'))+'</small>'}""")
r("if(b.length)P[P.length-1].l=P[P.length-1].l.concat(b);return {parts:P}}","""var a0=P[1].l;if(/^@అథ/.test(a0[0]))a0.shift();
 P.push({l:['అథ శ్రీమద్భాగవతే మహాపురాణే','పారమహంస్యాం సంహితాయాం షష్ఠస్కన్ధే','నారాయణకవచం నామ అష్టమోఽధ్యాయః ॥']});
 P.push({l:['ఇతి శ్రీమద్భాగవతే మహాపురాణే','పారమహంస్యాం సంహితాయాం షష్ఠస్కన్ధే','నారాయణకవచం నామ అష్టమోఽధ్యాయః ॥','~','సర్వం శ్రీకృష్ణార్పణమస్తు ॥']});return {parts:P}}""")
r("if(nk())return n?T('Verse ','శ్లోకం ','श्लोक ')+n","if(nk())return n===43?T('Opening','ఆరంభం','आरंभ'):n===44?T('Closing','ముగింపు','समापन'):n?T('Verse ','శ్లోకం ','श्लोक ')+n")
r("st.n=to!=null?Math.max(mn(),Math.min(mx(),to))","st.n=to!=null?pg(to)")
r("Math.max(0,Math.min(42,+(S.nk24==null?1:S.nk24)||0))","pg(+(S.nk24==null?0:S.nk24)||0)")
r("for(var i=mn();i<=mx();i++)h+='<button data-t20=\"n\"","ps().forEach(function(i){h+='<button data-t20=\"n\"")
r("'+(cp()?D.parts[i].chip:i||'🙏')+'</button>';h+='</div>'}","'+chx(i)+'</button>'});h+='</div>'}")
r("st.n<=mn())+","st.n===fst())+")
r("' ›',st.n>=mx())","' ›',st.n===lst())")
r("(st.n||'🙏')+' / '+mx())+' ▾","(nk()&&st.n>42?nm(st.n):(st.n||'🙏')+' / '+mx()))+' ▾")
r("else if(a==='s')go(st.n+ +v)","else if(a==='s')go(mv(+v))")
r("go(st.n+(d<0?1:-1))","go(mv(d<0?1:-1))")
r("e.key==='ArrowRight')go(st.n+1)","e.key==='ArrowRight')go(mv(1))");r("e.key==='ArrowLeft')go(st.n-1)","e.key==='ArrowLeft')go(mv(-1))")
r("st.n=Math.max(mn(),Math.min(mx(),n));st.k=-1","st.n=pg(n);st.k=-1")
r("var ns=n<mx()?spk(n+1)[0]:''","var n1=mv(1),ns=n1!==n?spk(n1)[0]:''")
r("function on32(){var a=A;if(!co32()||st.v!=='chant'||st.n>=mx())return false;go(st.n+1)","function on32(){var a=A;if(!co32()||st.v!=='chant'||st.n===lst())return false;go(mv(1));NW33=1")
# one page (All)
r("function chp31(n){return cp()?D.parts[n].chip:n||'🙏'}","function chp31(n){return chx(n)}")
r("var o=op31(),L=[],i;if(o.w==='pick')return o.k.slice().sort(function(a,b){return a-b});if(o.w==='day'&&mg())return [mg()];var a=o.w==='rng'?Math.min(o.a,o.b):mn(),b=o.w==='rng'?Math.max(o.a,o.b):mx();for(i=a;i<=b;i++)L.push(i);return L}",
  "var o=op31(),q=ps(),a,b;if(o.w==='pick')return q.filter(function(n){return o.k.indexOf(n)>=0});if(o.w==='day'&&mg())return [mg()];if(o.w!=='rng')return q;a=q.indexOf(o.a);b=q.indexOf(o.b);return q.slice(Math.min(a,b),Math.max(a,b)+1)}")
r("var h='';for(var i=mn();i<=mx();i++)h+='<option value=\"'+i+'\"'+(i===o[k]?' selected':'')+'>'+(cp()?D.parts[i].chip:i||T('0 (opening)','0 (మొదలు)','0 (आरंभ)'))+'</option>'","var h='';ps().forEach(function(i){h+='<option value=\"'+i+'\"'+(i===o[k]?' selected':'')+'>'+(i&&!(nk()&&i>42)?chx(i):nm(i))+'</option>'})")
r("for(var i=mn();i<=mx();i++)h+='<button data-o31=\"k:'+i+'\" aria-pressed=\"'+(o.k.indexOf(i)>=0)+'\">'+chp31(i)+'</button>';h+='</div>'}","ps().forEach(function(i){h+='<button data-o31=\"k:'+i+'\" aria-pressed=\"'+(o.k.indexOf(i)>=0)+'\">'+chp31(i)+'</button>'});h+='</div>'}")
r("var z0=L.indexOf(0)>=0,cN=L.length-(z0?1:0)","var zx=L.filter(function(n){return !n||nk()&&n>42}),z0=zx.length,cN=L.length-z0")
r("(z0?(cN?' + ':'')+nm(0):'')","(z0?(cN?' + ':'')+zx.map(nm).join(' + '):'')")
r("var m=ME[n],sk=spk(n),k=-1,gl=","var m=ME[n],sk=spk(n),Ln=ln(n),k=-1,gl=")
r("var ps=nk()?pada(x):[x];return ps.map(function(y,q){return (o.t?'<div class=\"o31-t'+(q?' in':'')+'\">'+tx(y)+'</div>':'')+(o.r?'<div class=\"o31-a'+(q?' in':'')+(o.t?'':' big')+'\">'+ez(teOf(y),nk()||cp()||!n&&k<4)+'</div>':'')}).join('')})",
  "var en=eh33(end33(n,k,x,Ln)),pp=nk()?pada(s33(x)):[s33(x)];return '<div class=\"r33\"><em class=\"n33\">'+(k+1)+'</em><div class=\"x33\">'+pp.map(function(y,q){var z=q===pp.length-1?en:'';return (o.t?'<div class=\"o31-t'+(q?' in':'')+'\">'+tx(y)+z+'</div>':'')+(o.r?'<div class=\"o31-a'+(q?' in':'')+(o.t?'':' big')+'\">'+(o.t?ez(teOf(y),nk()||cp()||!n&&k<4):in33(ez(teOf(y),nk()||cp()||!n&&k<4),z))+'</div>':'')}).join('')+'</div></div>'})")
# ---- line = number, text, end mark ----
r("function tl(n,k,l){if(!nk())return tl1(n,k,l);var p=pada(l);return p.length<2?tl1(n,k,l):'<span class=\"p26\">'+tl1(n,k,p[0])+'</span><span class=\"p26\">'+tl1(n,k,p[1])+'</span>'}",
  "function tl(n,k,l,L){var z=L?eh33(end33(n,k,l,L)):'';l=s33(l);if(!nk())return in33(tl1(n,k,l),z);var p=pada(l);return p.length<2?in33(tl1(n,k,l),z):'<span class=\"p26\">'+tl1(n,k,p[0])+'</span><span class=\"p26\">'+in33(tl1(n,k,p[1]),z)+'</span>'}")
r("var k=-1;L=P(n).l.map(function(l){","var k=-1,Lx=ln(n);L=P(n).l.map(function(l){")
r("+'\" data-k=\"'+k+'\" data-n=\"'+(k+1)+'\">'+(AU[n]?","+' r33\" data-k=\"'+k+'\" data-n=\"'+(k+1)+'\"><em class=\"n33\">'+(k+1)+'</em>'+(AU[n]?")
r("aria-label=\"'+T('Hear line ','వరుస వినండి ','पंक्ति सुनें ')+(k+1)+'\">▶</button><span>'+tl(n,k,l)+'</span>':tl(n,k,l))+(n&&!nk()&&!cp()&&t23J(l)?'<i class=\"t23-j\">&nbsp;‿</i>':'')+'</div>'",
  "aria-label=\"'+T('Hear line ','వరుస వినండి ','पंक्ति सुनें ')+(k+1)+'\">▶</button>':'')+'<span class=\"x33\">'+tl(n,k,l,Lx)+(n&&!nk()&&!cp()&&t23J(l)?'<i class=\"t23-j\">&nbsp;‿</i>':'')+'</span></div>'")
r("'</span>'+nm(n)+(n&&n===m?","'</span>'+nm(n)+who33(n)+(n&&n===m?")
r("!n&&k<4)+(/‿$/.test(l)?' ‿':''):tx(l)}","!n&&k<4).replace(/<\\/span>\\s*$/,(/‿$/.test(l)?'\\u00a0‿':'')+'</span>'):tx(l)}")
# ---- Chant along: the whole verse stays still, only the marker moves ----
i=B.index("if(st.v==='chant'){L=ln(n);var c=Math.max(0,st.k)");j=B.index("var k=-1,Lx=ln(n);",i)
B=B[:i]+"""if(st.v==='chant'){L=ln(n);var sk=spk(n),nw=NW33;NW33=0;return '<div class="c33h'+(nw?' nw33':'')+'"><b>'+nm(n)+who33(n)+'</b><i class="c33n">'+cnt33(L.length)+'</i></div><div class="c33p">'+pic(n)+'</div><div class="t20-c k33'+(ezo()?' ez':'')+'">'
  +L.map(function(l,i){return (sk[i]?'<div class="t24-s">'+tx(sk[i])+'</div>':'')+'<div class="l33 r33'+(i===st.k?' on':i<st.k?' od':'')+'" data-t20="kl" data-v="'+i+'"><em class="n33">'+(i+1)+'</em><span class="x33">'+tl(n,i,l,L)+'</span></div>'}).join('')+'</div><p class="t20-t">'+T('Tap a line to go to it','ఏ వరుసకైనా వెళ్ళడానికి దానిపై నొక్కండి','किसी पंक्ति पर जाने के लिए उस पर दबाएँ')+'</p>'+gist()}
 """+B[j:]
r("function draw(top){","""var NW33=0;
function cnt33(N){return st.k<0?N+' '+T(N>1?'lines':'line','వరుసలు','पंक्तियाँ'):T('Line '+(st.k+1)+' of '+N,'వరుస '+(st.k+1)+' / '+N,'पंक्ति '+(st.k+1)+' / '+N)}
/* the marker moves without drawing the page again, so nothing flashes */
function mk33(){O.querySelectorAll('.l33').forEach(function(e){var i=+e.getAttribute('data-v');e.classList.toggle('on',i===st.k);e.classList.toggle('od',i<st.k)});var c=O.querySelector('.c33n');if(c)c.textContent=cnt33(ln(st.n).length);see33()}
function see33(){var e=O.querySelector('.l33.on'),h=O.querySelector('.t20-h'),b=O.querySelector('.t20-b');if(!e)return;var r=e.getBoundingClientRect(),a=(h?h.getBoundingClientRect().bottom:0)+8,z=(b?b.getBoundingClientRect().top:innerHeight)-8;if(r.top<a||r.bottom>z)O.scrollBy({top:r.top-a-Math.max(0,(z-a-r.height)*.3),behavior:'smooth'})}
/* whole verse on the screen: first a smaller picture, then smaller letters */
function fit33(){var v=O.querySelector('.k33'),p=O.querySelector('.c33p'),b=O.querySelector('.t20-b');if(!v||!b)return;var f0=parseFloat(getComputedStyle(O).getPropertyValue('--f'))||19;f0=parseFloat(getComputedStyle(v).fontSize)||f0;
 var y=O.scrollTop,Z=O.getBoundingClientRect().bottom-b.offsetHeight-8,ok=function(ph,f){p.style.maxHeight=ph+'px';v.style.setProperty('--f33',f+'px');return v.getBoundingClientRect().bottom+y<=Z},H=innerHeight,
 t=[[.25,1.3],[.25,1.15],[.2,1.15],[.2,1],[.15,1],[.12,.92],[.12,.85]];for(var i=0;i<t.length;i++)if(ok(H*t[i][0],Math.max(15,f0*t[i][1])))return;ok(H*.15,f0)}
function draw(top){""")
r("O.scrollTop=top?0:y;try{if(W.fit28)fit28(O,st)}catch(e){}}","O.scrollTop=top?0:y;try{if(W.fit28)fit28(O,st)}catch(e){}if(st.v==='chant'){fit33();if(st.k>=0)see33();var q=mv(1),im=/src=\"([^\"]+)\"/.exec(q===st.n?'':pic(q));if(im)new Image().src=im[1]}}")
r("st.k=k;if(st.v==='chant')draw();else","st.k=k;if(st.v==='chant')mk33();else")
r("stop();st.k=-1;draw();return}st.k++;draw();tm=setTimeout(step","stop();st.k=-1;draw();return}mark(st.k+1);tm=setTimeout(step")
i=B.index("else if(a==='nx'){");j=B.index("\n else if(a==='old')",i)
B=B[:i]+"""else if(a==='kl'){var au=AU[st.n],on=st.on;clearTimeout(tm);if(au&&A&&A.currentTime>0){try{A.currentTime=Math.max(0,au[+v]-.05)}catch(e2){}}mark(+v);if(on&&!au)tm=setTimeout(step,{s:7500,f:3800}[S.sp20]||5500)}
 else if(a==='st0'){NW33=1;go(fst());play()}"""+B[j:]
r("(st.v==='chant'?'<div class=\"c32\">","(st.v==='chant'?'<div class=\"c32\"><button data-t20=\"st0\">⏮ '+T('From the start','మొదటి నుండి','शुरू से')+'</button>")
r("co32()?'⏭ '+T('Goes on to ','చివరి వరకు: ','अंत तक: ')+mx():'⏹ '+T('Stops after this one','ఇది అయ్యాక ఆగుతుంది','इसके बाद रुकेगा')","co32()?'⏭ '+T('To the end','చివరి వరకు','अंत तक'):'⏹ '+T('This one only','ఇది మాత్రమే','केवल यही')")
r("if(!a){if(st.k>=ln(st.n).length-1)st.k=-1;step();return}","if(!a){if(st.k>=ln(st.n).length-1)st.k=-1;draw();step();return}") if "if(!a){if(st.k>=ln(st.n).length-1)st.k=-1;step();return}" in B else r("if(st.k>=ln(st.n).length-1)st.k=-1;step();return}","if(st.k>=ln(st.n).length-1)st.k=-1;draw();step();return}")
# ---- wide pictures for the square paintings: the best part fills the width, tap = the whole painting ----
i=B.index("function pic(n,lz){if(lk())");j=B.index("var t={0:[1200,751,'']",i)
B=B[:i]+"""function w33(src,y,lz,w){return '<img class="t20-i w33" style="--ar:'+(w||'16/9')+';--fy:'+y+'%" src="'+(w?src.replace('.webp','w.webp'):src)+'" data-zv="'+src+'" alt=""'+(lz?' loading="lazy"':'')+'>'}
function pic(n,lz){if(lk())return w33('img/lk/v0.webp',9,lz);if(hc()){var q=P(n);return q&&q.ph?w33('img/hc/'+q.k+'.webp',FY33.hc[q.k]==null?6:FY33.hc[q.k],lz):''}
 if(nk()){var nq=n===43?41:n===44?12:n;return w33('img/nk/v'+nq+(NKB[nq]?'b':'')+'.webp',FY33.nk[nq]==null?8:FY33.nk[nq],lz,{17:'1604/460',20:'0',21:'0',22:'0'}[nq])}"""+B[j:]
from PIL import Image
for n in (17,20,21,22):
    w,h=Image.open(f'img/nk/v{n}w.webp').size
    B=re.sub(r"\b%d:'(?:0|1604/460)'"%n,"%d:'%d/%d'"%(n,w,h),B,count=1)
# ---- one colour unless he turns the colours on ----
r("(S.cw32==='0'?'':' cw32')","(S.cw32==='1'?' cw32':'')")
s=s[:i0]+B+s[i1:]
rep("[['cw:1',T('Colourful','రంగుల్లో','रंगीन'),S.cw32!=='0'],['cw:0',T('One colour','ఒకే రంగు','एक रंग'),S.cw32==='0']]","[['cw:0',T('One colour ★','ఒకే రంగు ★','एक रंग ★'),S.cw32!=='1'],['cw:1',T('Colourful','రంగుల్లో','रंगीन'),S.cw32==='1']]")
# ---- Revise: the three dots explained in one short line ----
rep("""T('Each verse has 3 revisions. Orange dot = today’s. All 3 done = known by heart 🌿','ప్రతి శ్లోకానికి 3 రివిజన్లు. నారింజ చుక్క = ఈరోజుది. మూడూ అయితే కంఠస్థం 🌿','हर श्लोक के 3 रिवीज़न। नारंगी बिंदु = आज का। तीनों हुए तो कंठस्थ 🌿')""",
    """T('Orange = today · 3 done = by heart 🌿','నారింజ = ఈరోజు · 3 అయితే కంఠస్థం 🌿','नारंगी = आज · 3 हुए तो कंठस्थ 🌿')""")
k=s.rindex('</script>')
s=s[:k]+'\n'+open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'p633.js'),encoding='utf8').read()+'\n'+s[k:]
open(P,'w',encoding='utf8').write(s)
