#!/usr/bin/env python3
# Build 673 (30 Dec 2026): run on build 672. See p673a.js.
import sys,os,json
P=sys.argv[1] if len(sys.argv)>1 else 'index-dev.html';H=os.path.dirname(os.path.abspath(__file__))
s=open(P,encoding='utf8').read()
def rep(a,b,n=1):
    global s
    if s.count(a)!=n: sys.exit('%d× %s'%(s.count(a),a[:140]))
    s=s.replace(a,b)
rep('var APPV=672,','var APPV=673,');i=s.index("var APPRULESV='");j=s.index("'",i+15);s=s[:i]+"var APPRULESV='Build 673 · 30 Dec 2026"+s[j:]
rep('/^b6(6[6789]|7[01])css$/','/^b6(6[6789]|7[013])css$/')
rep("if(W.c71)D.head.appendChild(W.c71);","if(W.c71)D.head.appendChild(W.c71);if(W.c73)D.head.appendChild(W.c73);")
# practice: a verse chanted to the end is kept even if the app is closed on the last screen
rep("{RP.phase='revdone';RP.blocked=false;","{RP.phase='revdone';if(LST[vi].rt==='due'&&!RVNY[RP.n])S.rp73={n:RP.n,k:'r',d:tdy(),t:TRK};RP.blocked=false;")
rep("}else{RP.phase='done';RP.blocked=false;rpDone[RP.n]=true;","}else{RP.phase='done';if(GS.on&&!LST.single&&LST[vi]&&!LST[vi].r)S.rp73={n:RP.n,k:'l',d:tdy(),t:TRK};RP.blocked=false;rpDone[RP.n]=true;")
rep("{RVNY[RP.n]=1;RP.extra=1;","{RVNY[RP.n]=1;if(S.rp73)S.rp73.k='y';sv();RP.extra=1;")
rep("function goNext(){mgStop();rpHalt();","function goNext(){delete S.rp73;mgStop();rpHalt();")
rep("function stopSave(){mgStop();var it=LST[vi];if(!GS.on||!it||LST.single||it.rt==='recap'||!V[it.i])return false;","function stopSave(){mgStop();var it=LST[vi];if(!GS.on||!it||LST.single||it.rt==='recap'||!V[it.i])return false;delete S.rp73;")
# the Parayanam side tab belongs to the older Homes only
rep("function ptSync(){var x=(view==='home'","function ptSync(){var x=(!(window.x67&&x67.st())&&view==='home'")
# My sadhana: one more line (quiet time), own order, own names, morning things still open are carried to the evening
rep("s:[1,'e']};","s:[1,'e'],q:[0,'m']};")
rep("  sp().own.forEach(function(o){A.push({id:o.id,own:1,","  if(W.qi73)A.push(W.qi73(got));\n  sp().own.forEach(function(o){A.push({id:o.id,own:1,")
rep("""g:'data-m69="tk:'+o.id+'"'})});return A}""","""g:'data-m69="tk:'+o.id+'"'})});return W.nm73?W.nm73(A):A}""")
rep("return c.on&&(!sl||c.w===sl||c.w==='b')})}","return c.on&&(!sl||c.w===sl||c.w==='b'||!!(W.co73&&W.co73(x,sl)))})}")
rep("""c:'data-m54="s:jp"',g:'data-m54="s:jp"'}];""","""c:'data-m54="s:jp"',g:'data-m73="jgo"'}];""")
rep("""<button class="ch" data-m54="s:pl">'+T('Arrange','అమర్చండి','सजाएँ')+'</button></div>'+(W.st70""","""<button class="ch" data-m73="ed">✎ '+T('Edit','మార్చు','बदलें')+'</button></div>'+(W.st70""")
rep("shw.map(function(r){return card9(r.id,r.own?'o':r.id,im(r),r.t,r.s,r.c,go(r),r.p)})","shw.map(function(r){return card9(r.id,r.own?'o':r.id,im(r),r.t,r.s,r.c,go(r),r.p,W.ck73?W.ck73(r,sl):'')})")
rep("function card9(id,k,im,t,s,c1,g,p){","function card9(id,k,im,t,s,c1,g,p,z9){")
rep(""";--n:'+z[1]+'"><button class="t" '+c1+'>""",""";--n:'+z[1]+'">'+(z9||'')+'<button class="t" '+c1+'>""")
# daily chanting: a stotra of the list chanted from its own page counts too
rep("W.end62=function(c,n){if(!RUN)return false;","W.end62=function(c,n){if(!RUN){if(W.sg73)W.sg73(c,n);return false}")
# hands-free
rep("function hfMin(k){return ","function hfMin(k){return k==='d'?3:")
rep("W.hx71(L);L.forEach(","W.hx71(L);if(W.hx73)W.hx73(L);L.forEach(")
rep("if(!A.length&&!a.j&&!W.hn71(a))return;","if(!A.length&&!a.j&&!a.d&&!W.hn71(a))return;")
rep("FQ=A.concat(E9);FT=0;FN=0;if(FQ.length)hfP(0)","FQ=W.or73?W.or73(A.concat(E9)):A.concat(E9);FT=0;FN=0;if(FQ.length){var z3=W.rs73?W.rs73(FQ):[0,0];hfP(z3[0]);if(z3[1]>3){LC=FQ[z3[0]].k==='j'?Math.floor(z3[1]/UN):0;W.sk73(AU,z3[1])}}")
rep("return r&&r.b?{k:'x',t:esc(x.n),u:URL.createObjectURL(r.b)}:null}):{k:'x',t:esc(x.n),u:x.u}","return r&&r.b?{k:'x',id:'x_'+x.id,t:esc(x.n),u:URL.createObjectURL(r.b)}:null}):{k:'x',id:'x_'+x.id,t:esc(x.n),u:x.u}")
rep("if(q.k==='f')hf().fd=1;","if(q.k==='f')hf().fd=1;(hf().hd=hf().hd||{})[q.k]=1;if(q.k==='v'&&q.n)(hf().hv=hf().hv||{})[q.n]=1;")
rep("A.push({k:'v',t:","A.push({k:'v',n:n,t:")
rep("FN=t;if(hf().z&&","FN=t;if(W.sv73)W.sv73(FQ,FI,t);if(hf().z&&")
rep("e.src=q.u;var p=e.play();","e.src=q.u;if(W.rt73)e.defaultPlaybackRate=e.playbackRate=W.rt73(q.k);var p=e.play();")
rep("function hfEnd(ok){var f=hf().fd;","function hfEnd(ok){var f=hf().fd,h3=hf().hd,v3=hf().hv;delete hf().hd;delete hf().hv;")
rep("delete hf().fd;sv();render();if(f)","delete hf().fd;sv();render();if(st()&&W.he73)W.he73(ok,h3||{},v3||{});else if(f)")
# Japam: a longer mantra or a sloka makes a shorter file that is repeated, so that the phone does not run out of memory
rep("var a=AU||(AU=new Audio());AU.preload='auto';","var a=AU||(AU=new Audio());AU.preload='auto';AU.defaultPlaybackRate=AU.playbackRate=1;")
rep("var RUN='',AU=null,UN=0,LC=0,","var RUN='',AU=null,UC=108,UN=0,LC=0,")
rep("U=Math.round(un*sr),N=U*108+sr*3,o=new Float32Array(N),i,j;for(i=0;i<108;i++)","U=Math.round(un*sr),N,o,i,j;UC=[108,54,36,27,12,9,4,3,2].filter(function(z){return z*U<=9.6e6})[0]||2;N=U*UC+(UC===108?sr*3:0);o=new Float32Array(N);for(i=0;i<UC;i++)")
rep("if(y){var z=mono(y,sr);for(j=0;j<z.length&&U*108+j<N;j++)o[U*108+j]+=z[j]*.5}","if(y&&UC===108){var z=mono(y,sr);for(j=0;j<z.length&&U*108+j<N;j++)o[U*108+j]+=z[j]*.5}")
rep("var n=Math.min(108,Math.floor((AU.currentTime+.05)/UN)+1)","var n=Math.min(UC,Math.floor((AU.currentTime+.05)/UN)+1)",2)
rep("if(jDone()&&LC===108||goal().k==='t'&&jDone())setTimeout(stopJ,LC===108?3200:900)","if(jDone()&&(LC===UC||UC<108)||goal().k==='t'&&jDone())setTimeout(stopJ,UC<108?UN*900:LC===108?3200:900)")
rep("for(var i=0;i<(goal().k==='m'?goal().n:1);i++)A.push({k:'j',","for(var i=0;i<(goal().k==='m'?goal().n:1)*108/UC;i++)A.push({k:'j',")
rep("if(x.duration>30)throw 1;","if(x.duration>60)throw 1;");rep("if(RC===r)r.stop()},20000)","if(RC===r)r.stop()},60000)")
rep("T('Please keep it under 30 seconds: just the name, once.','30 సెకన్ల లోపు ఉండాలి: నామం ఒక్కసారి.','30 सेकंड से कम रखें: नाम, एक बार।')","T('Please keep it under one minute: chant it once.','ఒక నిమిషం లోపు ఉండాలి: ఒక్కసారి చెప్పండి.','एक मिनट से कम रखें: एक बार बोलें।')")
rep("return {id:id,n:o?esc(o.n):","return {id:id,tx:o&&o.n.length>34?esc(o.n):'',n:o?esc(W.sn73?W.sn73(o.n):o.n):")
rep("""<input id="jn69i" maxlength="80" placeholder="'+T('Add another name or mantra','ఇంకో నామం లేదా మంత్రం','दूसरा नाम या मंत्र')+'\"""","""<textarea id="jn69i" maxlength="700" rows="2" placeholder="'+T('Type or paste a name, mantra or sloka','నామం, మంత్రం లేదా శ్లోకం రాయండి లేదా పేస్ట్ చేయండి','नाम, मंत्र या श्लोक लिखें या पेस्ट करें')+'\"""")
rep("""aria-label="'+T('Add another name or mantra','ఇంకో నామం లేదా మంత్రం','दूसरा नाम या मंत्र')+'"><button data-m69="jna">""","""aria-label="'+T('Add another name or mantra','ఇంకో నామం లేదా మంత్రం','दूसरा नाम या मंत्र')+'"></textarea><button data-m69="jna">""")
rep("jp().m=v.id;sv();H.shut();render();break;","jp().m=v.id;sv();H.shut();render();recS();break;")
rep("T('Say the name once, clearly. The app will say it 108 times for you.','నామం ఒకసారి స్పష్టంగా చెప్పండి. యాప్ 108 సార్లు చెబుతుంది.','नाम एक बार साफ़ बोलें। ऐप 108 बार बोलेगा।')","T('Chant it once, clearly (up to one minute). The app then repeats it and counts for you. You can also skip this and just tap.','ఒకసారి స్పష్టంగా పఠించండి (ఒక నిమిషం వరకు). యాప్ తిరిగి చెబుతూ లెక్కిస్తుంది. ఇది వదిలేసి నొక్కుతూ కూడా చేయవచ్చు.','एक बार साफ़ बोलें (एक मिनट तक)। ऐप दोहराएगा और गिनेगा। इसे छोड़कर केवल दबाकर भी कर सकते हैं।')")
# bell: only news and dates make the red number
rep("function show(k){return (S.bl70||{})[k]!==0}","function show(k){return k==='todo'?(S.bl70||{})[k]===1:(S.bl70||{})[k]!==0}")
rep("function bellN(){var o=bell();return ","function bellN(){var o=bell();if(W.bn73)return W.bn73(o);return ")
rep("function bellS(){var o=bell(),n=0,","function bellS(){var o=bell(),n=0;if(W.bs73)W.bs73(o);var ")
rep("'<h3>'+T('My reminders','నా గుర్తుచేతలు','मेरे रिमाइंडर')+'</h3><div class=\"bi70\">","'<details class=\"fd68 bf73\"><summary>⚙ '+T('Reminders and what the bell shows','గుర్తుచేతలు, గంట ఏం చూపాలి','रिमाइंडर और घंटी क्या दिखाए')+'</summary><div><div class=\"bi70\">")
rep("T('✕ hides a line until tomorrow.','✕ నొక్కితే రేపటి వరకు కనిపించదు.','✕ दबाने से कल तक नहीं दिखेगा।')+'</p></div>')","T('The red number goes away once you open this. ✕ removes a line. What to do today is on Home, not here.','ఇది తెరిస్తే ఎర్ర సంఖ్య పోతుంది. ✕ నొక్కితే ఆ వరుస పోతుంది. ఈరోజు చేయాల్సినవి హోమ్‌లో ఉంటాయి.','इसे खोलते ही लाल संख्या हट जाती है। ✕ से पंक्ति हटती है। आज के काम होम पर हैं, यहाँ नहीं।')+'</p></div></details></div>')")
a=s.index("var NEW=[['n671',");b=s.index("]];",a)+3
s=s[:a]+"var NEW=[['n673',['Your own mantra or sloka in Japam','జపంలో మీ సొంత మంత్రం లేదా శ్లోకం','जप में अपना मंत्र या श्लोक'],['Tap Change, paste the words, record once.','మార్చండి నొక్కి, పదాలు పేస్ట్ చేసి, ఒకసారి రికార్డ్ చేయండి.','बदलें दबाएँ, शब्द पेस्ट करें, एक बार रिकॉर्ड करें।'],'data-m54=\"s:jp\"']];"+s[b:]
# Practice: no zeros; when a verse was learned
a=s.index("""'<p class="lg"><span><i class="k"></i>'""");b=s.index("""</span></p><p class="nt67">'""",a)
s=s[:a]+"""'<p class="lg">'+[['k',T('Learned','నేర్చుకున్నవి','सीखे हुए'),C.k],['d',T('Revise today','నేడు రివిజన్','आज दोहराएँ'),C.d],['s',T('Learned, revise soon','నేర్చుకున్నవి, త్వరలో రివిజన్','सीखे, जल्द दोहराना'),C.s],['n',T('Still to learn','ఇంకా నేర్చుకోవాలి','अभी सीखने हैं'),C.n]].filter(function(z){return z[2]}).map(function(z){return '<span><i class="'+z[0]+'"></i><b>'+z[2]+'</b> '+z[1]+'</span>'}).join('')+'<span>"""+s[b:]
rep("""<p class="st '+s+'">'+ML[0]+' '+ML[1]+'</p>""","""<p class="st '+s+'">'+ML[0]+' '+ML[1]+'</p>'+(W.vh73?W.vh73(n):'')+'""")
for q in ["T('Where this can take me','ఇది నన్ను ఎక్కడికి తీసుకెళ్తుంది','यह मुझे कहाँ ले जाएगा')"]: rep(q,"T('My path, in 5 steps','నా మార్గం, 5 మెట్లలో','मेरा मार्ग, 5 कदमों में')",2)
# Find: questions, temples, new pages
rep("  A.l=key;return IX=A}","  if(W.ix73)W.ix73(add);A.l=key;return IX=A}")
css=open(H+'/p673.css',encoding='utf8').read().replace('\n','')
js=''.join(open(H+'/p673'+x+'.js',encoding='utf8').read() for x in 'ab' if os.path.exists(H+'/p673'+x+'.js')).replace('__CSS__',json.dumps(css,ensure_ascii=False))
k=s.rindex('</script>');s=s[:k]+js+'\n'+s[k:]
open(P,'w',encoding='utf8').write(s)
