#!/usr/bin/env python3
# Build 669 (28 Dec 2026): run on build 668. See p669a.js.
import sys,os,json
P=sys.argv[1] if len(sys.argv)>1 else 'index-dev.html';H=os.path.dirname(os.path.abspath(__file__))
s=open(P,encoding='utf8').read()
def rep(a,b,n=1):
    global s
    if s.count(a)!=n: sys.exit('%d× %s'%(s.count(a),a[:140]))
    s=s.replace(a,b)
rep('var APPV=668,','var APPV=669,');rep("var APPRULESV='Build 668 · 28 Dec 2026'","var APPRULESV='Build 669 · 28 Dec 2026'")
rep('/^b66[678]css$/','/^b66[6789]css$/')
rep("if(W.c68)D.head.appendChild(W.c68);","if(W.c68)D.head.appendChild(W.c68);if(W.c69)D.head.appendChild(W.c69);")
rep('window.PRE30=["content/privacy.json",','window.PRE30=["content/whole.json", "content/privacy.json",')
# reader, every style: easy or as written is kept for each stotra by itself; the settings sheet shows and changes the real state
rep("function ezo(){return S.ez22==null?true:!!S.ez22}","function ezo(){var z=(S.ezs||{})[C];return z!=null?!!z:S.ez22==null?true:!!S.ez22}\nW.b20Ezo=function(v,all){if(v===undefined)return ezo();if(all){S.ezs={};S.ez22=v}else{S.ezs=S.ezs||{};S.ezs[C]=v}sv();draw()};")
rep("else if(a==='ez'){S.ez22=v;sv();draw()}","else if(a==='ez'){W.b20Ezo(v)}")
rep("""h+=seg(T('Text','పాఠం','पाठ'),[['[data-t20="ez"][data-v=""]',T('As written','పాఠం','जैसा लिखा'),pr('[data-t20="ez"][data-v=""]')],['[data-t20="ez"][data-v="1"]',T('Easy (split words)','సులభం','आसान'),pr('[data-t20="ez"][data-v="1"]')]]);""",
"""h+=seg(T('Text in this stotra','ఈ స్తోత్రంలో పాఠం','इस स्तोत्र का पाठ'),[['ez:',T('As written','రాసినట్లు','जैसा लिखा'),!b20Ezo()],['ez:1',T('Easy (split words)','సులభం (విడదీసి)','आसान (अलग-अलग)'),b20Ezo()]])+'<button class="aa-al" data-a28p="eza">'+T('Use this in every stotra','అన్ని స్తోత్రాల్లో ఇదే వాడండి','हर स्तोत्र में यही रखें')+'</button>';""")
rep("if(v==='x'){o.remove();return}if(v.indexOf('as:')===0)","if(v==='x'){o.remove();return}if(v==='eza'){b20Ezo(b20Ezo()?'1':'',1);toast(T('Now the same in every stotra','ఇప్పుడు అన్ని స్తోత్రాల్లో ఇదే','अब हर स्तोत्र में यही'))}else if(v.indexOf('ez:')===0){b20Ezo(v.slice(3))}else if(v.indexOf('ae:')===0){S.ae69=v.slice(3);sv()}else if(v.indexOf('mp:')===0){S.mp69=v.slice(3);sv();b20Re()}else if(v.indexOf('as:')===0)")
rep("if(q('[data-t20=\"ml\"]'))h+=seg(","h+=seg(T('When the scroll reaches the end','స్క్రోల్ చివరికి వచ్చాక','स्क्रॉल अंत पर पहुँचे तो'),[['ae:',T('Stop there ★','అక్కడే ఆగు ★','वहीं रुकें ★'),S.ae69!=='1'],['ae:1',T('Go to the next','తర్వాతిదానికి వెళ్ళు','अगले पर जाएँ'),S.ae69==='1']]);h+=seg(T('Meaning on the picture','చిత్రంపై భావం','चित्र पर अर्थ'),[['mp:',T('Sentence ★','వాక్యం ★','वाक्य ★'),!S.mp69],['mp:s',T('Few words','కొన్ని పదాలు','कुछ शब्द'),S.mp69==='s'],['mp:0',T('Off','వద్దు','बंद'),S.mp69==='0']]);if(q('[data-t20=\"ml\"]'))h+=seg(")
rep("'Same settings in every stotra. They stay for next time.','అన్ని స్తోత్రాల్లో ఇవే సెట్టింగ్స్.','हर स्तोत्र में यही सेटिंग।'","'Letters, size and language are the same in every stotra. Easy or as written is kept for each stotra.','లిపి, పరిమాణం, భాష అన్ని స్తోత్రాల్లో ఒకటే. సులభం / రాసినట్లు ఒక్కో స్తోత్రానికి వేరు.','लिपि, आकार और भाषा हर स्तोत्र में एक समान। आसान / जैसा लिखा हर स्तोत्र का अलग।'")
# scrolling by itself stops at the end of the page
rep("if(nx&&r.id==='b20tp'&&!r","if(nx&&S.ae69==='1'&&r.id==='b20tp'&&!r")
rep("AS.wait=Date.now()+2500;setTimeout(function(){if(AS.on&&rd()===r){nx.click()","AS.wait=Date.now()+6000;setTimeout(function(){if(AS.on&&rd()===r){nx.click()");rep("if(q)q.scrollTop=0},60)}},2400)}","if(q)q.scrollTop=0},60)}},5900)}")
rep("toast(T('The end 🙏','ముగింపు 🙏','समाप्त 🙏'))","toast(nx?T('End of this page. Tap Next when you are ready.','ఈ పేజీ ముగిసింది. సిద్ధమయ్యాక “తర్వాత” నొక్కండి.','यह पृष्ठ पूरा हुआ। तैयार हों तो “आगे” दबाएँ।'):T('The end 🙏','ముగింపు 🙏','समाप्त 🙏'))")
# pictures view: the short meaning under every picture, in every stotra
rep("+(cp()&&ME[i]?'<small class=\"c26\">'","+(ME[i]?'<small class=\"c26\">'")
# Home
rep("function sad67(h){var k=","function sad67(h){if(W.sa69)return W.sa69(h);var k=")
rep("S.lay67!=='t')return find()+sad67(h)+'<div class=\"h65 td67\"><h3>'+T('For you today','ఈరోజు మీ కోసం','आज आपके लिए')+'</h3></div>'+days()","S.lay67!=='t')return find()+sad67(h)+'<div class=\"h65 td67\"><h3>'+T('For you today','ఈరోజు మీ కోసం','आज आपके लिए')+'</h3></div>'+(W.gm69?W.gm69():'')+days()")
rep("TB==='to'?days()+five()","TB==='to'?(W.gm69?W.gm69():'')+days()+five()")
rep("if((q.s||[]).length<q.l.length)X.day().c=1;","if((q.s||[]).length<q.l.length){X.day().c=1;if(W.lg69)W.lg69('c')}")
rep("card:card,vs:vs,VG:VG,","card:card,vs:vs,VG:VG,mdStrip:mdStrip,")
css=open(H+'/p669.css',encoding='utf8').read().replace('\n','')
js=''.join(open(H+'/p669'+x+'.js',encoding='utf8').read() for x in 'abdc').replace('__CSS__',json.dumps(css,ensure_ascii=False))
k=s.rindex('</script>');s=s[:k]+js+'\n'+s[k:]
open(P,'w',encoding='utf8').write(s)
