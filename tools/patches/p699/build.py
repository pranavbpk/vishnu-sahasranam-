#!/usr/bin/env python3
"""Build 699: python3 tools/patches/p699/build.py  (starts from build 698 in git, so it can be run again)"""
import os,subprocess,re
H=os.path.dirname(os.path.abspath(__file__));RT=os.path.abspath(H+'/../../..')
s=subprocess.run(['git','-C',RT,'show',os.environ.get('BASE698','bff1cbd')+':index-dev.html'],capture_output=True,check=True).stdout.decode()
def r(a,b,n=1):
    global s;c=s.count(a);assert c==n,(c,a[:140]);s=s.replace(a,b)
r('APPV=698','APPV=699')
# ---- Narayana Kavacham: only Swamy's students, Pranav, and anyone who already began it
r("window.ENVP=P;","""window.ENVP=P;
 /* b699: one rule for every list (nkAr keeps the list, nkSync takes 'nk' out or puts it back) */
 var NKL=[];window.nkOk=function(k){if(k!=='nk')return true;try{return !!(OWN||S.swinv||TRK==='nk'||((S.trk||{}).nk&&(S.trk.nk.learned||[]).length))}catch(e){return false}};
 window.nkAr=function(a){NKL.push([a,a.indexOf('nk')]);return a};
 window.nkSync=function(){var ok=nkOk('nk');NKL.forEach(function(x){var i=x[0].indexOf('nk');if(ok&&i<0)x[0].splice(x[1],0,'nk');if(!ok&&i>=0)x[0].splice(i,1)})};""")
r("var AL=['vsn','hc','tp','lk','nk'];","var AL=nkAr(['vsn','hc','tp','lk','nk']);")
r("var AL=['vsn','hc','tp','nk','lk'];","var AL=nkAr(['vsn','hc','tp','nk','lk']);")
r(",O0={},AL=['vsn','hc','tp','nk','lk'],SK=",",O0={},AL=nkAr(['vsn','hc','tp','nk','lk']),SK=")
r("ALLK=['vsn','nk','hc','tpd','tp','lk','sr','gi','la'];","ALLK=nkAr(['vsn','nk','hc','tpd','tp','lk','sr','gi','la']);")
r("ST=['nk','hc','tp','tpd','lk','sr','gi','la'];","ST=nkAr(['nk','hc','tp','tpd','lk','sr','gi','la']);")
r("var ST=['nk','hc','tp','tpu','tpd','lk','sr','gi','la'];","var ST=nkAr(['nk','hc','tp','tpu','tpd','lk','sr','gi','la']);")
r("(W.al40?W.al40(['hc','tp','lk','nk']).filter(function(k){return k!=='vsn'}):['hc','tp','lk','nk'])","(W.al40?W.al40(['hc','tp','lk','nk']).filter(function(k){return k!=='vsn'}):['hc','tp','lk','nk']).filter(nkOk)")
r("return ['hc','tp','lk','nk'].filter(function(k){return k!=='nk'||st().who!=='new'})","return ['hc','tp','lk','nk'].filter(function(k){return k!=='nk'||nkOk(k)})")
r("['vsn','hc','tp','lk','nk'].filter(function(k){var o=W.O1all(k)","['vsn','hc','tp','lk','nk'].filter(nkOk).filter(function(k){var o=W.O1all(k)")
r("var i=info(),A=['vsn','hc','tp','lk','nk'],p=","var i=info(),A=['vsn','hc','tp','lk','nk'].filter(nkOk),p=")
r("PG.jo=function(){var A=['vsn','hc','tp','nk','lk'],","PG.jo=function(){var A=['vsn','hc','tp','nk','lk'].filter(nkOk),")
r("['vsn','hc','tp','nk','lk'].forEach(function(k){add(H.nm(k)","['vsn','hc','tp','nk','lk'].filter(nkOk).forEach(function(k){add(H.nm(k)")
r("['vsn','hc','tp','nk','lk'].forEach(function(k){put('st'","['vsn','hc','tp','nk','lk'].filter(nkOk).forEach(function(k){put('st'")
r("['vsn','hc','nk','lk','tp','sr','gi','la'].map(function(k){return '<button data-m56=\"sp:","['vsn','hc','nk','lk','tp','sr','gi','la'].filter(nkOk).map(function(k){return '<button data-m56=\"sp:")
r("['vsn','hc','nk','lk','tp','sr','gi','la'].map(function(k){return '<button data-m67=\"fk:","['vsn','la','sr','hc','lk','tp','gi','nk'].filter(nkOk).map(function(k){return '<button data-m67=\"fk:")
r("q=S.dq62={l:OWN||X.sw()?['nk','hc','tpd']:['hc','lk'],","q=S.dq62={l:(OWN||X.sw()?['nk','hc','tpd']:['hc','lk']).filter(nkOk),")
r("  +row('rdo','nk','<img src=\"img/ico/narayana.webp\"","  +(!nkOk('nk')?'':row('rdo','nk','<img src=\"img/ico/narayana.webp\"")
r("T('Śrīmad Bhāgavatam 6.8','శ్రీమద్భాగవతం 6.8','श्रीमद्भागवत 6.8'))\n  +row('rdo','lk'","T('Śrīmad Bhāgavatam 6.8','శ్రీమద్భాగవతం 6.8','श्रीमद्भागवत 6.8')))\n  +row('rdo','lk'")
# ---- Parayanam: the long texts only
r("+['lk','tp','nk','hc'].map(function(k){return row('data-m56=\"c:'+k+'\"',pic(k),nm(k),'≈ '","+[].map(function(k){return row('data-m56=\"c:'+k+'\"',pic(k),nm(k),'≈ '")
r("+h.slice(i,j)+['sr','gi'].map(tx).join('')+h3(T('For everyone','అందరికీ','सबके लिए'))+tx('la')+h.slice(j);","+h.slice(i,j)+['la','sr','gi'].map(tx).join('')+h.slice(j);")
r("T('Being prepared: Lakshmi Sahasranamam and Stotra Ratnam. We need a printed text to type from.','సిద్ధమవుతున్నవి: లక్ష్మీ సహస్రనామం, స్తోత్ర రత్నం. టైప్ చేయడానికి పుస్తకం కావాలి.','तैयार हो रहे हैं: लक्ष्मी सहस्रनाम और स्तोत्र रत्न। टाइप करने के लिए पुस्तक चाहिए।')","T('Being prepared: Sundarakanda, Lakshmi Sahasranamam and Stotra Ratnam.','సిద్ధమవుతున్నవి: సుందరకాండ, లక్ష్మీ సహస్రనామం, స్తోత్ర రత్నం.','तैयार हो रहे हैं: सुंदरकांड, लक्ष्मी सहस्रनाम और स्तोत्र रत्न।')")
# ---- what is shown first in the short stotras: as written
r("r:d.r==null?1:d.r,g:d.g==null?1:d.g,f:d.f||0,p:d.p||0,o:d.m==='page'","r:d.r==null?+!/^(tp|nk|lk)$/.test(C):d.r,g:d.g==null?1:d.g,f:d.f||0,p:d.p||0,o:d.m==='page'")
r("r:d.r==null?1:d.r,g:d.g==null?1:d.g,f:d.f||0,p:d.p||0,o:0}}","r:d.r==null?+!/^(tp|nk|lk)$/.test(C):d.r,g:d.g==null?1:d.g,f:d.f||0,p:d.p||0,o:0}}")
r("if(k==='wd'&&a.wd==null&&String(a.ra)==='0')return 'v';","if(k==='wd'&&a.wd==null&&(String(a.ra)==='0'||short9()))return 'v';")
r(" function v(k){var a=S.v88||{};"," function short9(){try{var h=W.hq74(),q=h&&h.i>=0&&h.q[h.i];return !!q&&/^c_(tp|tpd|tpu|nk|lk)$/.test(q.k)||!!q&&/^(tp|nk|lk)$/.test(q.c||'')}catch(e){return false}}\n function v(k){var a=S.v88||{};")
# ---- sound behind the chant: tanpura, soft, normal, in both
r("S.bg86={s:'tan',l:2,p:1,pa:0,hf:1}","S.bg86={s:'tan',l:1,p:1,pa:1,hf:1,d9:1}")
# ---- sankalpam: ready choices, and more than one time
r("var F={k:'vsn',t:0,tm:'06:00',who:'me',why:'lo'};","var F={k:'vsn',t:48,tm:'18:00',who:'me',why:'lo'};\n function tml(c){return String(c||'').split(',').filter(Boolean).sort()}\n W.tm99=function(c){return tml(c).map(function(t){var a=t.split(':'),h=+a[0];return (h%12||12)+(a[1]==='00'?'':':'+a[1])+' '+(h<12?T('am','ఉ.','सुबह'):h<16?T('pm','మ.','दोपहर'):T('pm','సా.','शाम'))}).join(T(' and ',', ',' और '))};")
r("function tms(a,c){return ","function tms(a,c){if(a!=='mtm'){var C=tml(c),B=[['05:00',T('Dawn','తెల్లవారుజాము','भोर')],['06:00',T('Morning','ఉదయం','सुबह')],['18:00',T('Evening','సాయంత్రం','शाम')]];C.forEach(function(t){if(!B.some(function(x){return x[0]===t}))B.push([t,''])});return '<div class=\"tm66 tm99\">'+B.map(function(x){var on=C.indexOf(x[0])>=0;return '<button data-m67=\"'+a+':'+x[0]+'\" aria-pressed=\"'+on+'\">'+(on?'✓ ':'')+(x[1]?x[1]+' · '+(S.lang==='te'||S.lang==='hi'?(+x[0].slice(0,2)%12||12)+x[0].slice(2):W.tm99(x[0])):W.tm99(x[0]))+'</button>'}).join('')+'<label>＋ '+T('Another time','ఇంకో సమయం','और समय')+'<input type=\"time\" data-t67=\"'+a+'\" aria-label=\"'+T('Another time','ఇంకో సమయం','और समय')+'\"></label></div><small class=\"hn99\">'+T('You can choose more than one.','ఒకటి కంటే ఎక్కువ ఎంచుకోవచ్చు.','एक से अधिक चुन सकते हैं।')+'</small>'}return ")
r("function setT(a,v){if(a==='ftm')F.tm=v;else if(a==='stm'){if(S.sk56)S.sk56.tm=v;S.sr66=v}","function setT(a,v){var tg=function(c){var L=tml(c),i=L.indexOf(v);if(i<0)L.push(v);else if(L.length>1)L.splice(i,1);return L.sort().join(',')};if(a==='ftm')F.tm=tg(F.tm);else if(a==='stm'){var n=tg(S.sk56&&S.sk56.tm||S.sr66||'06:00');if(S.sk56)S.sk56.tm=n;S.sr66=n}")
r("case 'snew':S.sk56=null;F.t=0;","case 'snew':S.sk56=null;F.t=48;")
r("s.tm||S.sr66||T('any time'","W.tm99(s.tm||S.sr66)||T('any time'")
r("m=t.split(':'),n=Math.max(1,z.s.t-z.n);if(z.d||d.getHours()*60+d.getMinutes()>+m[0]*60+ +m[1])d.setDate(d.getDate()+1);var ds=d.getFullYear()+p(d.getMonth()+1)+p(d.getDate()),q=","n=Math.max(1,z.s.t-z.n),q=")
r("""'PRODID:-//Sahasranama Practice//EN','BEGIN:VEVENT','UID:sankalpa-'+z.s.k+'-'+ds+'@sahasranama-guru','DTSTAMP:'+new Date().toISOString().replace(/[-:]/g,'').split('.')[0]+'Z','DTSTART:'+ds+'T'+m[0]+m[1]+'00','DURATION:PT15M','RRULE:FREQ=DAILY;COUNT='+n,'SUMMARY:🪔 '+q,'BEGIN:VALARM','TRIGGER:PT0M','ACTION:DISPLAY','DESCRIPTION:'+q,'END:VALARM','END:VEVENT','END:VCALENDAR'].join('\\r\\n'))}""","""'PRODID:-//Sahasranama Practice//EN'].concat.apply(['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Sahasranama Practice//EN'],t.split(',').map(function(t1){var m=t1.split(':'),e=new Date();if(z.d||e.getHours()*60+e.getMinutes()>+m[0]*60+ +m[1])e.setDate(e.getDate()+1);var ds=e.getFullYear()+p(e.getMonth()+1)+p(e.getDate());return ['BEGIN:VEVENT','UID:sankalpa-'+z.s.k+'-'+ds+'-'+m.join('')+'@sahasranama-guru','DTSTAMP:'+new Date().toISOString().replace(/[-:]/g,'').split('.')[0]+'Z','DTSTART:'+ds+'T'+m[0]+m[1]+'00','DURATION:PT15M','RRULE:FREQ=DAILY;COUNT='+n,'SUMMARY:🪔 '+q,'BEGIN:VALARM','TRIGGER:PT0M','ACTION:DISPLAY','DESCRIPTION:'+q,'END:VALARM','END:VEVENT']})).concat(['END:VCALENDAR']).join('\\r\\n'))}""")
r("""['05:00','06:00','07:00','18:30','19:30'].map(function(x){return '<button data-m66="rt:'+x+'" aria-pressed="'+(x===t)+'">'+x+'</button>'}).join('')+'<input type="time" value="'+t+'" aria-label="'+T('Time','సమయం','समय')+'"></div>""","""['05:00','06:00','18:00','19:00'].concat(t.split(',')).filter(function(x,i,A){return A.indexOf(x)===i}).sort().map(function(x){var on=t.split(',').indexOf(x)>=0;return '<button data-m66="rt:'+x+'" aria-pressed="'+on+'">'+(on?'✓ ':'')+W.tm99(x)+'</button>'}).join('')+'<label>＋ '+T('Another time','ఇంకో సమయం','और समय')+'<input type="time" aria-label="'+T('Another time','ఇంకో సమయం','और समय')+'"></label></div><small class="hn99">'+T('You can choose more than one.','ఒకటి కంటే ఎక్కువ ఎంచుకోవచ్చు.','एक से अधिक चुन सकते हैं।')+'</small>""")
r("if(i.value){S.sr66=i.value;sv();remS()}","if(i.value){rt9(i.value);remS()}")
r("case 'rt':S.sr66=k+':'+a[2];sv();remS();break;","case 'rt':rt9(k+':'+a[2]);remS();break;")
r(" function remS(){"," function rt9(x){var L=(S.sr66||'06:00').split(','),i=L.indexOf(x);if(i<0)L.push(x);else if(L.length>1)L.splice(i,1);S.sr66=L.sort().join(',');if(S.sk56)S.sk56.tm=S.sr66;sv()}\n function remS(){")
# ---- the bell: the cross closed a line, not the sheet
r("""+'<button class="x" data-m70="bx:'+x.id+(x.nw?':n':'')+'" aria-label="'+T('Hide','దాచు','छिपाएँ')+'">✕</button></div>'""","""+'<button hidden data-m70="bx:'+x.id+(x.nw?':n':'')+'"></button></div>'""")
r(" ✕ removes a line. What to do today is on Home, not here."," What to do today is on Home, not here.")
r(" ✕ నొక్కితే ఆ వరుస పోతుంది.","");r(" ✕ से पंक्ति हटती है।","")
# ---- hands-free: go on only with what is still in the list of today
r("return r&&r.d===tdy()&&r.sl===sl&&r.L&&r.L[r.x]&&(r.x||r.s||r.t>20)?r:null}","return r&&r.d===tdy()&&r.sl===sl&&r.L&&r.L[r.x]&&(r.x||r.s||r.t>20)&&lst(sl).some(function(y){return y.k===r.L[r.x].k})?r:null}")
# ---- one list: also for people with one time of the day
r("function sync90(){if(!st()||!K9.two()||!S.hl86)return 0;var ch=0,Y=S.sy90||{},N={};['m','e'].forEach(","function sync90(){if(!st()||!S.hl86)return 0;if(!K9.two())return sync1();var ch=0,Y=S.sy90||{},N={};['m','e'].forEach(")
r(" function sync90(){if(!st()||!S.hl86)return 0;",""" function sync1(){var Y=(S.sy90||{}).x,a=K9.sp().it||(K9.sp().it={}),P=K9.items().filter(function(x){return !x.own&&K9.cf(x.id).on}).map(function(x){return x.id}),Q=kin('x'),ch=0;if(Y){
   P.forEach(function(id){if(Y.p.indexOf(id)<0&&Q.indexOf(id)<0&&CAN.test(id)){S.hl86.x=(S.hl86.x||[]).concat([{k:P2K[id]||id,n:1}]);ch=1}});
   Y.p.forEach(function(id){if(P.indexOf(id)<0&&Q.indexOf(id)>=0){S.hl86.x=(S.hl86.x||[]).filter(function(x){return (K2P[x.k]||x.k)!==id});ch=1}});
   Q.forEach(function(id){if(Y.q.indexOf(id)<0&&P.indexOf(id)<0){a[id]=Object.assign({w:'m'},a[id],{on:1});ch=1}})}
  P=K9.items().filter(function(x){return !x.own&&K9.cf(x.id).on}).map(function(x){return x.id});var N={x:{p:P,q:kin('x')}};if(JSON.stringify(N)!==JSON.stringify(S.sy90||{})){S.sy90=N;sv()}return ch}
 function sync90(){if(!st()||!S.hl86)return 0;""")
# ---- Daily sadhana: small when there is little in it, Sankalpam once
r("var h='<div class=\"g89 '+k+(nx?'':' full')","var one9=m==='gar'&&A.length===1&&nx&&!C.length,h='<div class=\"g89 '+k+(m==='gar'&&A.length<4?' few99':'')+(nx?'':' full')")
r("  /* not everything at once: what was just done","  h+=W.rw99?W.rw99(one9,sl,nx):'';\n  /* not everything at once: what was just done")
r("  else h+='<div class=\"m89 c'+(few?0:A.length+1)+(few||A.length>6?' mny':'')","  else if(!one9)h+='<div class=\"m89 c'+(few?0:A.length+1)+(few||A.length>6||A.length<4?' mny':'')")
r("  var e9=ex90();if(e9||wk)","  h+=W.mr99?W.mr99(A,dn):'';\n  var e9=ex90();if(e9||wk)")
r("$('.ms69',b);if(!s)return o;var x=box(s);if(!x)return o;","$('.ms69',b);if(!s)return o;var x=box(s);if(!x)return o;all('.sk80',b).forEach(function(z){z.remove()});")
r("ag?T('Hear again','మళ్ళీ వినండి','फिर सुनें'):T('Start all'","ag?T('Hear again','మళ్ళీ వినండి','फिर सुनें'):A.length===1?T('Listen','వినండి','सुनें'):T('Start all'")
# ---- only the Lord: the words stand under Him, and go when touched again
r("o.setAttribute('data-cw',PK?'line':v('cw'));","o.setAttribute('data-cw',v('cw'));o.toggleAttribute('data-pk',!!PK);")
r("A8.pk9=function(){clearTimeout(PK);PK=setTimeout(function(){PK=0;if($('#pl86'))B.up(1)},12000);B.up(1);return false};","A8.pk9=function(){PK=PK?0:1;$('#pl86').k88='';B.up(1);return false};")
r("/* Only the Lord: a touch brings the words for 12 seconds */","/* Only the Lord: a touch brings the words below Him, the next touch takes them away */")
r("$('.as88',o).textContent=T('Touch to see the words','మాటలు చూడటానికి తాకండి','शब्द देखने के लिए छुएँ');","$('.as88',o).textContent=PK?'✕ '+T('Hide the words','మాటలు దాచు','शब्द छिपाएँ'):T('Touch to see the words','మాటలు చూడటానికి తాకండి','शब्द देखने के लिए छुएँ');")
# ---- Today: how it looks is changed from the top
r("""<button hidden class="ch88" data-m86="s8:tv">⋯ '+T('Change how Today looks','ఈరోజు రూపం మార్చు','आज का रूप बदलें')+'</button>""","")
r("</small></span>'+gear('today')+'</div>')}","</small></span><button class=\"lk99\" data-m86=\"st:today\"><img src=\"art/sty/sym/fea.webp\" alt=\"\">'+T('Change the look','రూపం మార్చు','रूप बदलें')+'</button></div>')}")
r("t=$('#app .th95 .gr95');","t=$('#app .th95 .lk99');")
# ---- a part of the Sahasranamam is not a parayanam
r("x.s=lab(x.id)+' · '+mi(min(x.id))}","x.s=lab(x.id)+' · '+mi(min(x.id));if(x.id==='v'&&!(W.b669.sp().nm||{}).v)x.t=T('Chant','పఠనం','पाठ')}")
# ---- title colours that go on from the picture
r("['r','#b0336c',T('Lotus pink','పద్మ గులాబీ','कमल गुलाबी')]];","['r','#b0336c',T('Lotus pink','పద్మ గులాబీ','कमल गुलाबी')],['k','linear-gradient(#11142f,#3a2470)',T('Galaxy, like the picture','గెలాక్సీ, చిత్రంలా','आकाशगंगा, चित्र जैसा')],['h','linear-gradient(#fff3d0,#e9bf62)',T('Sandal and gold','చందనం, బంగారం','चंदन और सोना')]];")
# ---- the first screen
i=s.index('/* b694: the first screen.');j=s.index('</script>',i);s=s[:i]+open(H+'/f.js').read()+s[j:]
i=s.rindex('</body>');s=s[:i]+'<style id="b699css">\n'+open(H+'/k.css').read()+'</style>\n<script>\n'+open(H+'/k.js').read()+'</script>\n'+s[i:]
open(RT+'/index-dev.html','w').write(s)
for n,x in enumerate(re.findall(r'<script(?![^>]*src)[^>]*>(.*?)</script>',s,re.S)):
    f=f'/tmp/w/s{n}.js';open(f,'w').write(x);c=subprocess.run(['node','--check',f],capture_output=True,text=True);assert not c.returncode,(n,c.stderr[:600])
print('ok',len(s))
