#!/usr/bin/env python3
# Build 671 (29 Dec 2026): run on build 670. See p671a.js.
import sys,os,json
P=sys.argv[1] if len(sys.argv)>1 else 'index-dev.html';H=os.path.dirname(os.path.abspath(__file__))
s=open(P,encoding='utf8').read()
def rep(a,b,n=1):
    global s
    if s.count(a)!=n and n: sys.exit('%d× %s'%(s.count(a),a[:140]))
    if not n and a not in s: sys.exit('0× '+a[:140])
    s=s.replace(a,b)
rep('var APPV=670,','var APPV=671,');rep("var APPRULESV='Build 670 · 29 Dec 2026'","var APPRULESV='Build 671 · 29 Dec 2026'")
rep('/^b6(6[6789]|70)css$/','/^b6(6[6789]|7[01])css$/')
rep("if(W.c70)D.head.appendChild(W.c70);","if(W.c70)D.head.appendChild(W.c70);if(W.c71)D.head.appendChild(W.c71);")
rep('window.PRE30=["content/whole.json",','window.PRE30=["content/deep.json", "content/kids.json", "content/whole.json",')
# practice: one clear line (who chants) and one count
B="if(RP.blocked&&ph==='listen'){big='Tap to continue';sub='No sound? Check Silent mode, volume and Bluetooth'}"
rep(B,B+"var z71=window.bn71&&bn71(ph,tg,RP.paused,tot,idx,what);if(z71){big=z71[0];sub=z71[1]}",2)
rep(" if(L==='lotus'){var r2="," if(z71){segbar='';dots=''}\n if(L==='lotus'){var r2=z71?sub:")
rep("var pic=L==='pic'||L==='gem'||L==='lotus'?'<div class=\"g3-pic2\">","if(z71)path='';var pic=L==='pic'||L==='gem'||L==='lotus'?'<div class=\"g3-pic2\">")
rep(" var pathOld=RP.recap","if(z71)path='';var pathOld=RP.recap")
# the short guide of every page
a=s.index("return '<section class=\"hw67'+(o?' o':'')");b=s.index("+(o?'<div><p>🪷 '+L3(a[1])",a)
s=s[:a]+"if(k==='jp'&&!o)return '';return '<section class=\"hw67'+(o?' o':'')+'\"><div class=\"r71\"><p>'+L3(a[0])+'</p><button data-m67=\"lang\" aria-label=\"'+T('Language','భాష','भाषा')+'\">'+['EN','తె','हि'][li()]+'</button><button data-m67=\"how:'+k+'\" aria-expanded=\"'+o+'\" aria-label=\"'+(o?T('Close','మూసివేయండి','बंद करें'):T('How to use','ఎలా వాడాలి','कैसे करें'))+'\">'+(o?'✕':'?')+'</button></div>'"+s[b:]
# Home: the style bar is now a list in You
rep("if((t||l)&&S.try36!=='off')","if(l&&S.try36!=='off')")
rep("if(ok&&HT==='me'&&!document.querySelector('#app [data-h36=\"ton\"]'))","if(0)")
rep("if(s&&W.yo68)return W.yo68();return ","if(s&&W.yo68)return W.yo68();return (W.sty71?W.sty71():'')+")
# done by hand counts for every line of My sadhana
rep("d:function(){return X.done()},p:0,c:'data-act=\"ht\" data-v=\"prac\"'","d:function(sl){return X.done()||got('l',sl)},p:0,c:'data-act=\"ht\" data-v=\"prac\"'")
rep("d:function(){return m>=g},","d:function(sl){return m>=g||got('s',sl)},")
rep("d:function(sl){return jDone(sl)},","d:function(sl){return jDone(sl)||got('j',sl)},")
rep("return sl?got('c',sl):!!X.day().c||!!q.f}","return sl?got('c',sl):!!X.day().c||got('c')}")
rep("+(D1.length?'<div class=\"dn69\">","+(D1.length||W.sd71()?'<div class=\"dn69\">")
rep("r.t.split(' · ')[0]+'</button>'}).join('')+'</div>':'')\n   +(tl?W.san66()","r.t.split(' · ')[0]+'</button>'}).join('')+W.sc71()+'</div>':'')\n   +(tl?W.san66()")
rep("if(x){var m=(h.match(","if(x&&!W.sd71()){var m=(h.match(")
rep("""return o?'<div class="rs69 x">'+o+'</div>':''}""","""return o?'<p class="sh71">'+T('Any time today, once is enough','ఈరోజు ఎప్పుడైనా, ఒక్కసారి చాలు','आज कभी भी, एक बार काफ़ी')+'</p><div class="rs69 x">'+o+'</div>':''}""")
# daily chanting: finished only when nothing was skipped, and it took a sensible time
rep("if((q.s||[]).length<q.l.length){X.day().c=1;","if(W.fn71?W.fn71(q):(q.s||[]).length<q.l.length){X.day().c=1;")
rep("RUN=1;sv();cardX();if(W.u67","RUN=1;if(W.rs71)W.rs71(k);sv();cardX();if(W.u67")
rep("if((k==='tpd'?'tp':k)!==c)return false;next();return true}","if((k==='tpd'?'tp':k)!==c)return false;if(W.en71&&W.en71(k))return true;next();return true}")
rep("(done?'<i class=\"o\">🪔</i><h2>'+","(done?(W.cd71&&W.cd71(q))||('<i class=\"o\">🪔</i><h2>'+")
rep("data-m62=\"fin\">🙏 '+T('Close','మూసివేయండి','बंद करें')+'</button>'","data-m62=\"fin\">🙏 '+T('Close','మూసివేయండి','बंद करें')+'</button>')")
# hands-free
rep("L.forEach(function(x){if(a[x[0]])tot+=hfMin(x[0])})","W.hx71(L);L.forEach(function(x){if(a[x[0]])tot+=hfMin(x[0])})")
rep("function hfMin(k){return ","function hfMin(k){return k.charAt(0)==='x'?W.hm71(k):")
rep("if(!A.length&&!a.j)return;","if(!A.length&&!a.j&&!W.hn71(a))return;")
rep("FQ=A;FT=0;FN=0;hfP(0)","return W.hq71(a).then(function(E9){FQ=A.concat(E9);FT=0;FN=0;if(FQ.length)hfP(0)})")
rep("'<button class=\"w\" data-m69=\"fd\">","W.np71(cur)+'<button class=\"w\" data-m69=\"fd\">") if s.count("'<button class=\"w\" data-m69=\"fd\">")==1 else rep("<button class=\"w\" data-m69=\"fd\">","'+W.np71(cur)+'<button class=\"w\" data-m69=\"fd\">")
# Japam said by the app: the same tanpura is mixed into the mala
a=s.index("if(J().dr){var S0=sr*8");b=s.index("return Promise.resolve(buf('audio/bell/temple.m4a'))",a)
s=s[:a]+"return Promise.resolve(J().dr?buf('audio/bell/tanpura.m4a'):null).then(function(y9){if(y9){var d9=mono(y9,sr),g9=J().dr===2?.42:.2,l9=16*sr;for(j=0;j<N;j++)o[j]+=(d9[sr+j%l9]||0)*g9*Math.min(1,j/(sr*2),(N-j)/(sr*2))}"+s[b:]
rep("if(TU)URL.revokeObjectURL(TU);TU=URL.createObjectURL(wav(o,sr));return {u:TU,un:U/sr,bell:bell}})})}","if(TU)URL.revokeObjectURL(TU);TU=URL.createObjectURL(wav(o,sr));return {u:TU,un:U/sr,bell:bell}})})})}")
# sankalpam: with whom comes first
a=s.index("h='<section class=\"sn66 sn67\"><label>1 · '");e=s.index("+'<label>5 · '+T('For what?'",a);w0=s.index("+'<label>4 · '+T('With whom?'",a)
blk=s[a:w0];who=s[w0:e]
blk=blk.replace("<label>3 · ","<label>4 · ").replace("<label>2 · ","<label>3 · ").replace("<label>1 · ","<label>2 · ")
blk=blk.replace("h='<section class=\"sn66 sn67\">","h='<section class=\"sn66 sn67\">'"+who.replace("<label>4 · ","<label>1 · ")+"+'",1)
s=s[:a]+blk+s[e:]
# meanings, Dharma, stories
rep("if(MC.v==='w'&&w.length){var q=w[MC.i]","if(MC.v==='w'&&w.length&&W.nm71&&W.x67&&W.x67.st())b=W.nm71(w,MC.i);else if(MC.v==='w'&&w.length){var q=w[MC.i]")
rep("""'<div class="an57"><p>'+q.a[L]+'</p>'+(v||""","""'<div class="an57"><p>'+q.a[L]+'</p>'+(W.dp71?W.dp71(q.k):'')+(v||""")
rep("['ka',im('gar'),","['ka',im('fea'),");rep("['ka','gar',","['ka','fea',")
rep("function fcTr(){return S.fctrad==='vai'?'vai':'gen'}","function fcTr(){return S.fctrad?S.fctrad==='vai'?'vai':'gen':window.x67&&x67.st()?'vai':'gen'}")
rep("ds:'cak',ka:'gar',","ds:'cak',ka:'fea',")
# reminders: the phone calendar is the second way, folded
rep("if(HMS==='rem')b=pshCard()+b;","if(HMS==='rem')b=pshCard()+(window.rf71?rf71(b):b);")
# the bell: what is new
a=s.index("var NEW=[['n670',");b=s.index("]];",a)+3
s=s[:a]+"var NEW=[['n671',['Light tanpura in Japam','జపంలో మెల్లని తంబూరా','जप में हल्का तानपूरा'],['Tap 🎵 above the mala.','మాల పైన 🎵 నొక్కండి.','माला के ऊपर 🎵 दबाएँ।'],'data-m54=\"s:jp\"'],['n670',['Auto works in every stotra','అన్ని స్తోత్రాల్లో ఆటో పనిచేస్తుంది','हर स्तोत्र में ऑटो चलता है'],['Open Read by myself and tap ▶ Auto.','“నేనే చదువుతాను” తెరిచి ▶ ఆటో నొక్కండి.','“मैं स्वयं पढ़ूँ” खोलकर ▶ ऑटो दबाएँ।'],'data-m54=\"s:ch\"']];"+s[b:]
css=open(H+'/p671.css',encoding='utf8').read().replace('\n','')
js=''.join(open(H+'/p671'+x+'.js',encoding='utf8').read() for x in 'ab').replace('__CSS__',json.dumps(css,ensure_ascii=False))
k=s.rindex('</script>');s=s[:k]+js+'\n'+s[k:]
open(P,'w',encoding='utf8').write(s)
