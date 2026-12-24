#!/usr/bin/env python3
# Build 635 (24 Dec 2026): see p635.js. Usage: python3 tools/patches/p635.py index-dev.html
import sys,os
P=sys.argv[1] if len(sys.argv)>1 else 'index-dev.html'
s=open(P,encoding='utf8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a)
    if c!=n: sys.exit('%d× (wanted %d): %s'%(c,n,a[:160]))
    s=s.replace(a,b)
rep('var APPV=634,','var APPV=635,')
# 6 Language & display: Compact only
i=s.index("function setBody(){var lk=S.setlk||'a';");j=s.index(" if(SETSUB)return sw+",i)
s=s[:i]+"function setBody(){var lk='b',sw=''; /* b635: only the Compact look; Open and Old page are in the Time capsule */\n"+s[j:]
rep("(S.setlk||'a')==='b')?r[3]","1)?r[3]")
# 4 Dhanurmāsam
rep("['🪔 Mārgaḻi · day '+n,'Tiruppāvai · pāśuram '+n]","['🪔 Dhanurmāsam · day '+n,'Tiruppāvai · pāśuram '+n]")
rep("B83SK.dhm.t='Mārgaḻi · day '+n;B83SK.dhm.l='Mārgaḻi · day '+n+' of 30'}}return r}","B83SK.dhm.t='Dhanurmāsam · day '+n;B83SK.dhm.l='Dhanurmāsam · day '+n+' of 30'}}return r}")
rep(" return '<div class=\"s26-c\"><b>'+nm(x,i)+'</b><p>'+d.s[i]+'</p>'+b+'</div>'}"," if(x.k==='dhm')return dhm35(x.n,i,b,days(0)[0].k==='dhm');\n return '<div class=\"s26-c\"><b>'+nm(x,i)+'</b><p>'+d.s[i]+'</p>'+b+'</div>'}")
# reader: words on the verse follow the letters chosen (తె · हि · En)
rep("function T(e,t,h){return S.lang==='te'&&t?t:S.lang==='hi'&&h?h:e}\nfunction esc(s){return String(s==null?'':s)","function T(e,t,h){return S.lang==='te'&&t?t:S.lang==='hi'&&h?h:e}\nfunction TS(e,t,h){var s=sc();return s==='t'&&t?t:s==='d'&&h?h:e}\nfunction esc(s){return String(s==null?'':s)",s.count("function T(e,t,h){return S.lang==='te'&&t?t:S.lang==='hi'&&h?h:e}\nfunction esc(s){return String(s==null?'':s)"))
def infn(name,f):
    global s
    i=s.index('function '+name+'(',B0);j=s.index('\n',i);s=s[:i]+f(s[i:j])+s[j:]
B0=s.index('/* ===== b620 ===== */')
infn('who33',lambda x:x.replace('T(','TS('))
infn('cnt33',lambda x:x.replace('T(','TS('))
infn('nm',lambda x:x.replace('T(','TS(').replace('return TS(q.lb','return TS(q.lb'))
rep("chx(n){return cp()?D.parts[n].chip:nk()&&n>42?(n===43?T('Start'","chx(n){return cp()?D.parts[n].chip:nk()&&n>42?(n===43?T('Start'")
rep("else if(a==='sc'){S.rdsc=v;sv();draw()}","else if(a==='sc'){S.rdsc=v;S.mn20={t:'te',d:'hi',l:'en'}[v];sv();draw()}")
rep("T('Today · Mārgaḻi day ','ఈరోజు · ధనుర్మాసం ','आज · धनुर्मास ')","TS('Today · Dhanurmāsam day ','ఈరోజు · ధనుర్మాసం ','आज · धनुर्मास ')")
# "In short": the fuller sentence
rep("function gist(){var m=ME[st.n],l=lg();return m&&m.c?'<p class=\"g26\"><small class=\"sh32\">'+sh32()+'</small> '+esc(l==='te'?m.ct:l==='hi'?m.ch||m.c:m.c)+'</p>':''}",
    "function g35(m,l){return m?(l==='te'?m.gt||m.ct:l==='hi'?m.gh||m.ch||m.g||m.c:m.g||m.c)||'':''}\nfunction gist(){var t=g35(ME[st.n],lg());return t?'<p class=\"g26\"><small class=\"sh32\">'+sh32()+'</small> '+esc(t)+'</p>':''}")
rep("gl=m&&(l==='te'?m.ct:l==='hi'?m.ch||m.c:m.c),","gl=g35(m,l),")
# pictures: the whole painting in a wide frame, with labels
i=s.index("function pic(n,lz){",B0);j=s.index("/* Easy reading:",i)
old=s[i:j]
s=s[:i]+r'''/* b635: src35 = [picture, picture to open, width/height] of a page; pic = the whole painting in a wide frame with its label; pg35 = small whole picture */
function src35(n,g){if(lk())return ['img/lk/v0.webp','',.97];
 if(hc()){var q=P(n),k=q&&q.ph?q.k:'d1',h=q&&q.ph?q.ph:P(1).ph;return ['img/hc/'+k+'.webp','',900/h]}
 if(nk()){var q2=n===43?41:n===44?12:n,u='img/nk/v'+q2+(NKB[q2]?'b':'')+'.webp',w={17:3.463,20:2.53,21:3.954,22:3.054}[q2];return w&&!g?[u.replace('.webp','w.webp'),u,w]:[u,'',1000/(NKH35[q2]||950)]}
 var t={0:[1200,751,''],12:[1200,696,'b'],17:[1200,696,'b']}[n]||[762,303];return ['img/tp3/p'+n+(t[2]||'')+'.webp',n?'':'img/tp3/p0b.webp',t[0]/t[1]]}
function nt35(x){var s=sc();if(!x)return '';if(s==='t')return esc(x);x=s==='d'?W.b10Sc.d(x):eo35(W.b10Sc.l(x));return esc(x.charAt(0).toUpperCase()+x.slice(1))}
function wt35(x){var s=sc();return x?esc(s==='t'?x:s==='d'?W.b10Sc.d(x):eo35(W.b10Sc.l(x))):''}
function lb35(n){var m=ME[n];return m?(m.p?TS(m.p,m.pt,m.ph):TS(m.c,m.ct,m.ch))||'':''}
function pic(n,lz){var a=src35(n),m=ME[n]||{},f=m.f||[],wide=m.fw&&nk(),sq=a[2]<1.42,
 nmH=function(x){var t=TS(x[4],x[5],x[6]),w=wt35(x[3]);return (w?'<small><u>'+w+'</u></small>':'')+'<b>'+nt35(x[2])+'</b>'+(t?'<small>'+esc(t)+'</small>':'')};
 return '<div class="f35'+(sq?' sq':'')+'" style="--r:'+a[2].toFixed(3)+(sq?";--bg:url('"+a[0]+"')":'')+'"><div class="f35-b"><div class="f35-i"><img class="t35-i" src="'+a[0]+'"'+(a[1]?' data-zv="'+a[1]+'"':'')+' alt="'+esc(lb35(n))+'"'+(lz?' loading="lazy"':'')+'>'
  +(wide?'':f.map(function(x){return '<span class="f35-t" style="left:'+x[0]+'%;bottom:'+(100-x[1])+'%">'+nmH(x)+'</span>'}).join(''))+'</div></div>'
  +(wide?'<div class="f35-n">'+f.map(function(x,i){return '<span style="width:'+m.fw[i]+'%">'+nmH(x)+'</span>'}).join('')+'</div>':f.length?'':lb35(n)?'<div class="f35-c">'+esc(lb35(n))+'</div>':'')+'</div>'}
function pg35(n){var a=src35(n,1);return '<img class="t20-i g35" style="--a35:'+a[2].toFixed(3)+'" src="'+a[0]+'" alt="" loading="lazy">'}
'''+s[j:]
rep("data-v=\"'+i+'\"'+(i===m?' class=\"t\"':'')+'>'+pic(i,1)+'<span>","data-v=\"'+i+'\"'+(i===m?' class=\"t\"':'')+'>'+pg35(i)+'<span>")
rep("class=\"notr\">'+pic(n)+'<div><b>'+W.b23Mg(n)[0]","class=\"notr\">'+pg35(n)+'<div><b>'+W.b23Mg(n)[0]")
rep("W.pf32=function(p){var a=","W.pf32=function(p){return '';var a=")
# no numbers on the lines: a gold bar shows where a line starts and ends
rep("<em class=\"n33\">'+(k+1)+'</em>","<em class=\"n33\" aria-hidden=\"true\"></em>",2)
rep("<em class=\"n33\">'+(i+1)+'</em>","<em class=\"n33\" aria-hidden=\"true\"></em>")
# How to read: one 📖 button at the top, for every stotra
rep("var g=[],c=[];L.forEach(function(l,i){c.push(i+1);","var g=[],c=[];L.forEach(function(l,i){c.push('<bdi>'+tx(s33(l).split(/\\s+/).slice(0,2).join(' '))+'</bdi>');")
rep("T('The numbers are the lines above. Lines in one box go together: take only a small breath at ‿. Stop after each box.','అంకెలు పై వరుసలు. ఒకే పెట్టెలోని వరుసలు కలిపి చదవాలి: ‿ దగ్గర చిన్న ఊపిరి మాత్రమే. ప్రతి పెట్టె తర్వాత ఆగండి.','अंक ऊपर की पंक्तियाँ हैं। एक डिब्बे की पंक्तियाँ साथ पढ़ें: ‿ पर बस छोटी साँस। हर डिब्बे के बाद रुकें।')",
    "T('Each box shows how its lines begin. Lines in one box go together: take only a small breath at ‿. Stop after each box.','ప్రతి పెట్టెలో వరుసల మొదటి పదాలు ఉన్నాయి. ఒకే పెట్టెలోని వరుసలు కలిపి చదవాలి: ‿ దగ్గర చిన్న ఊపిరి మాత్రమే. ప్రతి పెట్టె తర్వాత ఆగండి.','हर डिब्बे में पंक्तियों के पहले शब्द हैं। एक डिब्बे की पंक्तियाँ साथ पढ़ें: ‿ पर बस छोटी साँस। हर डिब्बे के बाद रुकें।')")
rep("function mean(){var m=ME[st.n];",r'''function fml35(){var l=lg();return l==='te'?'పూర్తి భావం':l==='hi'?'पूरा अर्थ':'Full meaning'}
function how35(){var r=[['<i class="hb35"></i>',T('One gold bar = one line. It starts at the top of the bar and ends at the bottom, even if the line wraps.','ఒక బంగారు గీత = ఒక వరుస. గీత పైన మొదలు, కింద ముగింపు. వరుస కిందికి వచ్చినా అదే వరుస.','एक सुनहरी रेखा = एक पंक्ति। रेखा के ऊपर से शुरू, नीचे अंत, चाहे पंक्ति मुड़ जाए।')],
 ['।',T('End of a line: take a short breath.','వరుస ముగింపు: చిన్న ఊపిరి తీసుకోండి.','पंक्ति का अंत: छोटी साँस लें।')],['॥',T('End of the verse: stop fully.','శ్లోకం ముగింపు: పూర్తిగా ఆగండి.','श्लोक का अंत: पूरा रुकें।')]];
 if(nk()||C==='tp')r.push(['‿',T('The word runs on: do not stop here.','పదం కొనసాగుతుంది: ఇక్కడ ఆగవద్దు.','शब्द आगे चलता है: यहाँ न रुकें।')]);
 r.push(['a-b',T('A dash only splits a word into easy parts. Say the parts together, without a gap.','గీత పదాన్ని చిన్న భాగాలుగా చూపుతుంది. కలిపే పలకండి.','डैश शब्द को आसान भागों में बाँटता है। बिना रुके साथ बोलें।')]);
 if(sc()==='l')r.push(['aa',T('aa, ee, oo, ae, oh are long: hold them for two beats.','aa, ee, oo, ae, oh దీర్ఘాలు: రెండు మాత్రలు.','aa, ee, oo, ae, oh दीर्घ हैं: दो मात्रा।')],['N L',T('Curl the tongue back.','నాలుక వెనక్కి మడవాలి (ణ, ళ).','जीभ पीछे मोड़ें (ण, ळ)।')]);
 return '<div class="hw35">'+r.map(function(x){return '<div><b>'+x[0]+'</b><span>'+x[1]+'</span></div>'}).join('')+'</div>'+how().replace(/^<details[^>]*><summary>[\s\S]*?<\/summary>/,'').replace(/<\/details>$/,'')
  +'<button class="hw35-a" data-b26="ab" data-v="'+C+'">ⓘ '+T('About this stotra','ఈ స్తోత్రం గురించి','इस स्तोत्र के बारे में')+'</button>'}
function mean(){var m=ME[st.n];''')
rep(" W.lay28=function(n,p,g,v,h,mn,m,l){if(mode()!=='page')return lay30.apply(this,arguments);"," W.lay28=function(n,p,g,v,h,mn,m,l){h='';if(mode()!=='page')return lay30(n,p,g,v,h,mn,m,l);")
rep(" setInterval(function(){var o=document.getElementById('sh30');if(o&&"," W.sh30o=sheet;\n setInterval(function(){var o=document.getElementById('sh30');if(o&&")
# top: ✕ title 📖 Aa · Read / Chant along / All · letters, Easy, Scroll, full screen
rep("</b><button class=\"t32-fs\" data-b26=\"full\" aria-label=\"'+T('Full screen','పూర్తి స్క్రీన్','पूर्ण स्क्रीन')+'\">⛶</button><button class=\"t20-aa\"","</b><button class=\"t32-fs hwb35\" data-t20=\"hw\" aria-label=\"'+T('How to read','ఎలా చదవాలి','कैसे पढ़ें')+'\">📖</button><button class=\"t20-aa\"")
rep("'+T('Scroll','స్క్రోల్','स्क्रॉल')+'</button>')+'</div>'}\nW.addEventListener","'+T('Scroll','స్క్రోల్','स्क्रॉल')+'</button>')+'<button class=\"tb31-b fs35\" data-b26=\"full\" aria-label=\"'+T('Full screen','పూర్తి స్క్రీన్','पूर्ण स्क्रीन')+'\">⛶</button></div>'}\nW.addEventListener")
# bottom: even buttons
i=s.index("function bar(){",B0);j=s.index("function t23J(l)",i)
s=s[:i]+r'''function vno35(){return cp()?(/^\d/.test(D.parts[st.n].chip)?D.parts[st.n].chip+' / '+(lk()?14:40):D.parts[st.n].chip):nk()&&st.n>42?chx(st.n):(st.n||'🙏')+' / '+mx()}
function bar(){var a=AU[st.n],f=st.n===fst(),z=st.n===lst(),go=st.on?'❚❚ '+T('Pause','ఆపండి','रोकें'):'▶ '+(a?T('Listen','వినండి','सुनें'):T('Start','మొదలు','शुरू')),
 b=function(d,t,x){return '<button class="n" data-t20="s" data-v="'+d+'"'+(x?' disabled':'')+'>'+t+'</button>'},
 e=function(n,t,l,x){return '<button class="n e35" data-t20="n" data-v="'+n+'"'+(x?' disabled':'')+' aria-label="'+l+'">'+t+'</button>'},
 num='<button class="t20-nb" data-a28="num" aria-label="'+T('Go to a verse','శ్లోకానికి వెళ్ళండి','श्लोक पर जाएँ')+'">'+vno35()+' ▾</button>',
 c=function(at,ic,t,x){return '<button '+at+(x||'')+'><b>'+ic+'</b><small>'+t+'</small></button>'};
 if(st.v!=='chant')return '<div class="t20-b"><div class="b35">'+e(fst(),'⏮',T('First page','మొదటి పేజీ','पहला पृष्ठ'),f)+b(-1,'‹ '+T('Back','వెనుక','पीछे'),f)+(a?'<button class="go" data-t20="play">'+go+'</button>':num)+b(1,T('Next','తర్వాత','आगे')+' ›',z)+e(lst(),'⏭',T('Last page','చివరి పేజీ','अंतिम पृष्ठ'),z)+'</div></div>';
 return '<div class="t20-b"><div class="b35 c">'+b(-1,'‹ '+T('Back','వెనుక','पीछे'),f)+'<button class="go" data-t20="play">'+go+'</button>'+b(1,T('Next','తర్వాత','आगे')+' ›',z)+'</div><div class="d35">'
  +c('data-t20="st0"','⏮',T('From the start','మొదటి నుండి','शुरू से'))+c('data-a28="num"',vno35()+' ▾',T('Go to a verse','శ్లోకం ఎంచుకోండి','श्लोक चुनें'))
  +c('data-t20="co"',co32()?'⏭':'⏹',co32()?T('To the end','చివరి వరకు','अंत तक'):T('This one only','ఇది మాత్రమే','केवल यही'),' aria-pressed="'+co32()+'"')
  +(a?'':c('data-t20="sp"','⏱',({s:T('Slow','నెమ్మది','धीमा'),f:T('Fast','వేగం','तेज़')}[S.sp20]||T('Normal speed','మామూలు వేగం','सामान्य गति'))))+'</div></div>'}
'''+s[j:]
rep("else if(a==='st0'){NW33=1;go(fst());play()}","else if(a==='st0'){NW33=1;go(fst());play()}\n else if(a==='hw'){if(st.on)zv35(1);W.sh30o('📖 '+T('How to read','ఎలా చదవాలి','कैसे पढ़ें'),how35())}else if(a==='pdf')pdf35()")
# Chant along: In short above the verse, full meaning folded below, the whole story on the last page
rep("'</i></div><div class=\"c33p\">'+pic(n)+'</div><div class=\"t20-c k33'","'</i></div><div class=\"c33p\">'+pic(n)+'</div>'+gist()+'<div class=\"t20-c k33'")
rep("<p class=\"t20-t\">'+T('Tap a line to go to it','ఏ వరుసకైనా వెళ్ళడానికి దానిపై నొక్కండి','किसी पंक्ति पर जाने के लिए उस पर दबाएँ')+'</p>'+gist()}",
    "<p class=\"t20-t\">'+(AU[n]?'':T('No recording yet · ','ఆడియో ఇంకా లేదు · ','रिकॉर्डिंग अभी नहीं · '))+T('tap a line to go to it','వరుస నొక్కితే అక్కడికి వెళ్తుంది','पंक्ति दबाएँ, वहीं जाएँ')+'</p>'+fm35()+ws35()}\nfunction fm35(){var m=ME[st.n];return m?'<details class=\"t20-c m35\"'+(st.fm?' open':'')+'><summary>📖 '+fml35()+'<i>⌄</i></summary><p>'+esc(m[lg()]||m.en)+'</p></details>':''}\nfunction ws35(){return AB&&st.n===lst()?'<details class=\"t20-c m35 ws35\" open><summary>🪷 '+T('What the whole stotra tells us','మొత్తం స్తోత్రం భావం','पूरे स्तोत्र का भाव')+'<i>⌄</i></summary><p>'+esc(AB[lg()]||AB.en)+'</p></details>':''}")
rep("return '<div class=\"t20-2 np\">'+lay28(n,pc27,gist(),v28,how(),mean(),ME[n],lg())+'</div>'","return '<div class=\"t20-2 np\">'+lay28(n,pc27,gist(),v28,how(),mean()+ws35(),ME[n],lg())+'</div>'")
rep("document.addEventListener('toggle',function(e){if(O&&e.target.classList&&e.target.classList.contains('t23-h'))","document.addEventListener('toggle',function(e){if(O&&e.target.classList&&e.target.classList.contains('m35')){if(!e.target.classList.contains('ws35')&&!!st.fm!==e.target.open){st.fm=e.target.open;if(st.fm&&st.on)zv35(2)}}else if(O&&e.target.classList&&e.target.classList.contains('t23-h'))")
# letters: Sanskrit e and o have no mark; no second end mark in Hanuman Chalisa
rep("function tx(l){var s=sc();","function eo35(x){return C==='tp'?x:x.replace(/ē/g,'e').replace(/ō/g,'o').replace(/Ē/g,'E').replace(/Ō/g,'O')}\nfunction tx(l){var s=sc();if(hc()){var h35=/[।॥]\\s*$/.test(l);if(!h35)return esc(s==='d'?l:s==='l'?eo35(W.b10Sc.l(s33(teOf(l)))).replace(/\u0c01/g,'n'):s33(teOf(l)))}")
rep(":s==='l'?W.b10Sc.l(l):l)}\nfunction P(n)",":s==='l'?eo35(W.b10Sc.l(l)):l)}\nfunction P(n)")
rep("<button data-m32=\"1\">📖 '+T('Full meaning','పూర్తి భావం','पूरा अर्थ')+' ↓</button>","<button data-m32=\"1\">📖 '+(l==='te'?'పూర్తి భావం':l==='hi'?'पूरा अर्थ':'Full meaning')+' ↓</button>")
rep("<summary>📖 '+T('Full meaning','పూర్తి భావము','पूरा अर्थ')+'<span","<summary>📖 '+fml35()+'<span")
rep("Z=O.getBoundingClientRect().bottom-b.offsetHeight-8,","Z=O.getBoundingClientRect().bottom-b.offsetHeight-32,")
# fit: the frame gets smaller, never cut
rep("p.style.maxHeight=ph+'px';","p.style.setProperty('--ph',ph+'px');")
# picture or How to read opened while the chant runs: it waits, and goes on when closed
rep("function on32(){",r'''var ZP=null;
/* b635: o=1 wait (goes on again at zv35(0)), o=2 stop here */
W.zv35=function(o){if(!O)return;if(o){if(!st.on)return;ZP=o===1?{c:C,n:st.n}:null;clearTimeout(tm);tm=0;var k=st.k;st.on=false;if(A)try{A.pause()}catch(e){}st.k=k;draw();return}
 var z=ZP;ZP=null;if(!z||z.c!==C||z.n!==st.n||st.on)return;if(AU[st.n])return play();st.on=true;if(st.v==='chant')wk32();draw();tm=setTimeout(step,{s:4200,f:2200}[S.sp20]||3000)};
function on32(){''')
rep("o.querySelector('.zv-x').onclick=function(){o.remove()};","if(W.zv35)zv35(1);o.querySelector('.zv-x').onclick=function(){o.remove();if(W.zv35)zv35(0)};")
rep("ev.target.closest('#b20tp img.t20-i');if(!im||","ev.target.closest('#b20tp img.t20-i,#b20tp img.t35-i');if(!im||")
rep("o.addEventListener('click',function(e){if(e.target===o||e.target.closest('[data-s30=\"x\"]')){o.remove();return}","o.addEventListener('click',function(e){if(e.target===o||e.target.closest('[data-s30=\"x\"]')||e.target.closest('.hw35-a')){o.remove();if(W.zv35)zv35(0);return}")
# All: Pictures · One page · PDF, with what to show always in view
rep("' '+T('One page','ఒకే పేజీ','एक पृष्ठ')+'</button></div>'}" if s.count("' '+T('One page','ఒకే పేజీ','एक पृष्ठ')+'</button></div>'}") else "📜 '+T('One page','ఒకే పేజీ','एक पृष्ठ')+'</button></div>'}","📜 '+T('One page','ఒకే పేజీ','एक पृष्ठ')+'</button><button data-t20=\"pdf\">📄 PDF</button></div>'}")
rep("nT={t:T('Text','పాఠం','पाठ'),r:T('Read aloud','చదవడానికి','बोलकर पढ़ें'),g:T('One-line meaning','ఒక్క వాక్యంలో భావం','एक पंक्ति में अर्थ')","nT={t:T('Verse','పాఠం','पाठ'),r:T('Read aloud','చదవడానికి','बोलकर पढ़ें'),g:T('In short','క్లుప్తంగా','संक्षेप में')")
rep("var h='<div class=\"o31-p\"><button class=\"o31-h\"","var h='<div class=\"o31-g w35\">'+['t','r','g','f','p'].map(function(k){return ck(k,nT[k])}).join('')+'</div><div class=\"o31-p\"><button class=\"o31-h\"")
rep("h+='<div class=\"o31-l\">'+T('What to show','ఏమి చూపాలి','क्या दिखाएँ')+'</div><div class=\"o31-g\">'+['t','r','g','f','p'].map(function(k){return ck(k,nT[k])}).join('')+'</div>'\n  +'<div class=\"o31-l\">'+T('Which ones'","h+='<div class=\"o31-l\">'+T('Which ones'")
rep("<small>'+(on.join(' · ')||T('Choose what to show','ఏమి చూపాలో ఎంచుకోండి','क्या दिखाना है चुनें'))+'</small>","<small>'+T('Choose which ones, and the meaning language','ఏవి చూపాలో, భావం భాష ఎంచుకోండి','कौन से, और अर्थ की भाषा चुनें')+'</small>")
rep("if(a[0]==='m'){o.m=a[1];o.o=a[1]==='page'&&!((S.op31||{})[C]||{}).seen?1:o.o;top=1}","if(a[0]==='m'){o.m=a[1];o.o=0;top=1}")
rep("function op31Seg(){",r'''/* b635: ready-made PDF of the whole stotra in the letters chosen (docs/pdf/stotras, tools/make-stotra-pdfs.py) */
function pu35(){return 'docs/pdf/stotras/'+{tp:'tiruppavai',nk:'narayana-kavacham',hc:'hanuman-chalisa',lk:'lakshmi-ashtottaram'}[C]+'-'+{t:'te',d:'hi',l:'en'}[sc()]+'.pdf'}
var PB35={};
function pdf35(){var u=pu35(),ti=O.querySelector('.t20-r>b').textContent,ln={t:'తెలుగు',d:'हिन्दी',l:'English'}[sc()];if(!PB35[u])fetch(u).then(function(r){return r.ok?r.blob():null}).then(function(b){PB35[u]=b}).catch(function(){});
 W.sh30o('📄 '+esc(ti)+' · '+ln,'<p>'+T('Every verse with its read-aloud line and full meaning. To change the language, tap తె · हि · En at the top first.','ప్రతి శ్లోకం, చదవడానికి వరుస, పూర్తి భావం. భాష మార్చాలంటే ముందు పైన తె · हि · En నొక్కండి.','हर श्लोक, पढ़ने की पंक्ति और पूरा अर्थ। भाषा बदलने को पहले ऊपर తె · हि · En दबाएँ।')+'</p><div class="pd35"><button data-pd35="o">📖 '+T('Open and read','తెరిచి చదవండి','खोलकर पढ़ें')+'</button><button data-pd35="s">⬇ '+T('Save, share or print','సేవ్, షేర్, ప్రింట్','सेव, शेयर या प्रिंट')+'</button></div>')}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-pd35]');if(!b||!O)return;e.preventDefault();var u=pu35(),ti=O.querySelector('.t20-r>b').textContent,sh=document.getElementById('sh30');
 if(b.getAttribute('data-pd35')==='o'){if(sh)sh.remove();W.b14Pdf(u,ti);return}
 var nmf=u.split('/').pop(),f=null;try{if(PB35[u])f=new File([PB35[u]],nmf,{type:'application/pdf'})}catch(x){}
 if(f&&navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f],title:ti}).catch(function(){});return}
 var a=document.createElement('a');a.href=f?URL.createObjectURL(f):u;a.download=nmf;a.target='_blank';document.body.appendChild(a);a.click();a.remove()});
function op31Seg(){''')
# rules in the app
rep("var APPRULESV='Build 634 · 23 Dec 2026';","var APPRULESV='Build 635 · 24 Dec 2026';")
rep(" 'Today shows only <b>My stotras</b>"," 'In the stotra readers, the letters button (తె · हि · En) changes the text, the labels and the meaning together. Opening a picture, the meaning or 📖 How to read makes Chant along wait.',\n 'Today shows only <b>My stotras</b>")
js=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'p635.js'),encoding='utf8').read()
k=s.rindex('</script>');s=s[:k]+'\n'+js+'\n'+s[k:]
open(P,'w',encoding='utf8').write(s)
