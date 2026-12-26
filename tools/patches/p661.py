#!/usr/bin/env python3
# Build 661 (27 Dec 2026): run on build 660. See p661.js.
import sys,os,json
P=sys.argv[1] if len(sys.argv)>1 else 'index-dev.html';H=os.path.dirname(os.path.abspath(__file__))
s=open(P,encoding='utf8').read()
def rep(a,b,n=1):
    global s
    if s.count(a)!=n: sys.exit('%d× (wanted %d) %s'%(s.count(a),n,a[:140]))
    s=s.replace(a,b)
rep('var APPV=660,','var APPV=661,');rep("var APPRULESV='Build 660 · 26 Dec 2026'","var APPRULESV='Build 661 · 27 Dec 2026'")
rep("/^(night|milky|nebula)$/.test(c)","/^(night|milky|nebula|wheel|padam|aditya|megha)$/.test(c)")
rep("if(on()&&(c==='milky'||c==='nebula'))","if(on()&&/^(milky|nebula|wheel|padam|aditya|megha)$/.test(c))")
rep("nebula:'#22203a'};","nebula:'#22203a',wheel:'#14141c',padam:'#0f1440',aditya:'#5a3412',megha:'#16233a',ksheera:'#8fbce2'};")
rep("tulasi:1,neela:1};","tulasi:1,neela:1,ksheera:1};")
# Look sheet: pictures from the hymns, night skies, then plain colours
i=s.index("['night',['Night',");j=s.index("]];",i);s=s[:i].rstrip(',')+s[j+1:]
rep("function look(){var c=col(),","""var VD=[['wheel',['Wheel of time','కాలచక్రం','कालचक्र'],['He turns time like a wheel','కాలాన్ని చక్రంలా తిప్పేవాడు','काल को चक्र-सा घुमाने वाले']],['padam',['Supreme abode','పరమపదం','परमपद'],['Like an eye open across the sky','ఆకాశంలో విప్పిన కన్నులా','आकाश में खुली आँख-सा']],['aditya',['Sun beyond darkness','ఆదిత్యవర్ణం','आदित्यवर्ण'],['Bright as the sun','సూర్యుని వంటి కాంతి','सूर्य-सा तेज']],['megha',['Dark blue cloud','నీల మేఘం','नील मेघ'],['Lightning in the rain cloud','మేఘంలో మెరుపులా','मेघ में बिजली-सा']],['ksheera',['Milk ocean','క్షీరసాగరం','क्षीरसागर'],['The calm sea where He rests','ఆయన కొలువైన పాల కడలి','शांत सागर जहाँ वे विराजते हैं']]],NS=[['night',['Night','రాత్రి','रात']],['milky',['Milky Way','పాలపుంత','आकाशगंगा']],['nebula',['Nebula','నీహారిక','नीहारिका']]];
 function tiles(L,c,n){return '<div class="v61'+(n?' n':'')+'">'+L.map(function(x){return '<button data-m58="c8:'+x[0]+'" aria-pressed="'+(c===x[0])+'"><img src="img/home/th-'+x[0]+'.webp" alt=""><b>'+T.apply(null,x[1])+'</b>'+(x[2]?'<small>'+T.apply(null,x[2])+'</small>':'')+'</button>'}).join('')+'</div>'}
 function look(){var c=col(),""")
rep("+'</h2><h4>'+T('Colours','రంగులు','रंग')+'</h4><div class=\"g4\">'","+'</h2><h4>'+T('As the hymns describe Him','స్తోత్రాలు వర్ణించినట్లు','जैसा स्तोत्र वर्णन करते हैं')+'</h4>'+tiles(VD,c)+'<h4>'+T('Night skies','రాత్రి ఆకాశాలు','रात के आकाश')+'</h4>'+tiles(NS,c,1)+'<h4>'+T('Colours','రంగులు','रंग')+'</h4><div class=\"g4\">'")
rep("T('Side tabs','పక్క ట్యాబ్‌లు','साइड टैब'))+opt('r','ring',r,","T('Side tabs','పక్క ట్యాబ్‌లు','साइड टैब'))+opt('r','cards',r,'<svg viewBox=\"0 0 90 44\"><rect x=\"5\" y=\"10\" width=\"37\" height=\"24\" rx=\"7\"/><rect x=\"48\" y=\"10\" width=\"37\" height=\"24\" rx=\"7\"/><path d=\"M12 28h22M55 28h22\"/></svg>',T('Two cards','రెండు కార్డులు','दो कार्ड'))+opt('r','ring',r,")
rep("['tabs',T('Side tabs','పక్క ట్యాబ్‌లు','साइड टैब')],","['tabs',T('Side tabs','పక్క ట్యాబ్‌లు','साइड टैब')],['cards',T('Two cards','రెండు కార్డులు','दो कार्ड')],")
# what the tabs and cards say
i=s.index("EV=null;try{EV=ptEv()}catch(e){}");j=s.index("t=function(z,im,a,b,p,h,x)",i)
s=s[:i]+"""EV=null;try{EV=satEv().filter(function(x){return !x.past})[0]||null}catch(e){}var dd=EV?parDays(EV):0,ew=!EV?'':EV.live?T('Now','ఇప్పుడే','अभी'):dd===0?T('Today','ఈరోజు','आज'):dd===1?T('Tomorrow','రేపు','कल'):new Date(EV.st).toLocaleDateString(S.lang==='te'?'te-IN':S.lang==='hi'?'hi-IN':'en-AU',{weekday:'short',day:'numeric',month:'short'}),et=EV&&!EV.live?new Date(EV.st).toLocaleTimeString([],{hour:'numeric',minute:'2-digit'}):'',pd=T((S.pace||1)+' a day','రోజుకు '+(S.pace||1),'रोज़ '+(S.pace||1)),lf=c-n,fin='';if(lf>0){var fd=new Date();fd.setDate(fd.getDate()+Math.ceil(lf/(S.pace||1)));fin=T('All by ','పూర్తి: ','पूरा: ')+fd.toLocaleDateString(S.lang==='te'?'te-IN':S.lang==='hi'?'hi-IN':'en-AU',{day:'numeric',month:'short',year:lf/(S.pace||1)>200?'numeric':undefined})}
  if(MODE==='cards')return '<div class="tw61"><button '+(EV?'data-b80="ptgo"':'data-m54="s:pa"')+'><i><img src="art/sty/sym/dip.webp" alt=""></i><small>'+(EV?T('Next parayanam','తదుపరి పారాయణం','अगला पारायण'):T('Parayanam','పారాయణం','पारायण'))+'</small><b>'+(EV?ew:s?s.d.length+' / '+s.t+' '+T('days','రోజులు','दिन'):(S.parc||0)+' '+T('offered','సమర్పించారు','अर्पित'))+'</b><em>'+(EV?et:T('Begin one','ఒకటి మొదలు','एक शुरू करें')+' ›')+'</em></button><button data-m56="chg"><i><img src="art/sty/sym/lot.webp" alt=""></i><small>'+T('Learned','నేర్చినవి','सीखे')+'</small><b>'+n+' / '+c+'</b><em>'+pd+' · '+T('Change','మార్చు','बदलें')+'</em><s><q style="width:'+pc+'%"></q></s></button></div>';
  var """+s[j:]
rep("function side(){var s=H.san()","W.lr61=function(m){return side(m)};\n function side(MODE){var s=H.san()")
rep("EV?ew+' '+et:pn,","EV?ew+(dd<2?' '+et:''):s?pn:(S.parc||0)+' '+T('offered','సమర్పించారు','अर्पित'),")
rep("'<button class=\"b2\"","'<button class=\"b2\"") if 0 else None
a="':'<small>'+T('Parayanam','పారాయణం','पारायण')+'</small><b>'+(S.parc||0)";i=s.index("My parayanam','నా పారాయణం'");k=s.index("':'<small>'",i) if "':'<small>'" in s[i:i+300] else s.index(":'<small>'",i)
e=s.index("' ›</button>',EV)",k)
s=s[:k]+s[k:k+2]+"'<small>'+T('Next parayanam','తదుపరి పారాయణం','अगला पारायण')+'</small><b>'+T('No date yet','తేదీ ఇంకా లేదు','तिथि अभी नहीं')+'</b><em>'+(s?H.nm(s.k)+' · '+s.d.length+' / '+s.t+' '+T('days','రోజులు','दिन'):(S.parc||0)+' '+T('offered by you','మీరు సమర్పించారు','आपके अर्पित'))+'</em><button data-m54=\"s:pa\">'+T('Begin one','ఒకటి మొదలు','एक शुरू करें')+"+s[e:]
rep("'art/sty/sym/lot.webp',T('Learned','నేర్చినవి','सीखे'),n+' / '+c,pc,","'art/sty/sym/lot.webp',T('Learned','నేర్చినవి','सीखे'),n+'/'+c+' · '+pd,pc,")
i=s.index("(d?d+' '+T('to revise today','ఈరోజు రివిజన్','आज दोहराने हैं'):H.nm(k))+'</em><button data-m54=\"s:jo\">'+T('My journey','నా ప్రయాణం','मेरी यात्रा')+' ›</button>'");L=len("(d?d+' '+T('to revise today','ఈరోజు రివిజన్','आज दोहराने हैं'):H.nm(k))+'</em><button data-m54=\"s:jo\">'+T('My journey','నా ప్రయాణం','मेरी यात्रा')+' ›</button>'")
s=s[:i]+"pd+(d?' · '+d+' '+T('to revise','రివిజన్','दोहराने'):'')+'</em>'+(fin?'<em>'+fin+'</em>':'')+'<button data-m56=\"chg\">'+T('Change','మార్చండి','बदलें')+' ▾</button><button class=\"b2\" data-m54=\"s:jo\">'+T('My journey','నా ప్రయాణం','मेरी यात्रा')+' ›</button>'"+s[i+L:]
js=open(H+'/p661.js',encoding='utf8').read().replace('__CSS__',json.dumps(open(H+'/p661.css',encoding='utf8').read().replace('\n',''),ensure_ascii=False))
k=s.rindex('</script>');s=s[:k]+js+'\n'+s[k:]
open(P,'w',encoding='utf8').write(s)
