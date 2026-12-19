#!/usr/bin/env python3
# Build 623 (19 Dec 2026): Tiruppavai "How to read this pasuram" card, whole pictures in All 30, pictures as icons for the
# three stotras, coloured heading bands, "Meanings & stories" instead of "Go deeper", language of the Margali card.
import sys
P = sys.argv[1] if len(sys.argv) > 1 else 'index-dev.html'
s = open(P, encoding='utf8').read()
if "var APPV=622," not in s: sys.exit('APPV 622 not found')
def rep(a, b, n=1):
    global s
    c = s.count(a)
    if c != n: sys.exit('%d× (wanted %d): %s' % (c, n, a[:90]))
    s = s.replace(a, b)
rep("var APPV=622,", "var APPV=623,")
# Go deeper -> Meanings & stories
rep("""'<div class="hh">GO DEEPER</div>""", """'<div class="hh">MEANINGS &amp; STORIES</div>""")
rep("""h.indexOf('<div class="hh">GO DEEPER')""", """h.indexOf('<div class="hh">MEANINGS &amp; STORIES')""")
rep('"GO DEEPER":["ఇంకా లోతుగా","और गहराई से"]', '"MEANINGS & STORIES":["అర్థాలు & కథలు","अर्थ और कथाएँ"]')
# icons
for k, e, col, im in (('tp','🪷','lt-pink','andal'), ('nk','🛡️','lt-blue','narayana'), ('lk','🌸','lt-maroon','lakshmi')):
    rep("row('rdo','%s','%s','%s'," % (k, e, col), """row('rdo','%s','<img src="img/ico/%s.webp" alt="">','lci-im',""" % (k, im))
    rep("""data-b10="rdo" data-v="%s"><i>%s</i>""" % (k, e), """data-b10="rdo" data-v="%s"><i class="i23"><img src="img/ico/%s.webp" alt=""></i>""" % (k, im))
# Margali sheet: today's new picture, and what the word means
rep("""<img src="img/tp/p'+n+'.webp" alt="" onerror="this.remove()"><p>'+T('Mārgaḻi is the holiest month for Śrī Vaiṣṇavas. Each""",
    """<img src="img/tp3/p'+n+(n===12||n===17?'b':'')+'.webp" alt="" onerror="this.remove()"><p>'+T('Mārgaḻi is the Tamil name of this month. In Telugu it is Dhanurmāsam (ధనుర్మాసం). It is the holiest month for Śrī Vaiṣṇavas. Each""")
rep("'మార్గళి శ్రీవైష్ణవులకు అత్యంత పవిత్రమైన మాసం.", "'మార్గళి అనేది తమిళ పేరు. తెలుగులో దీనిని ధనుర్మాసం అంటారు. శ్రీవైష్ణవులకు ఇది అత్యంత పవిత్రమైన మాసం.")
rep("'मार्गऴि श्रीवैष्णवों का सबसे पवित्र मास है।", "'मार्गऴि तमिल नाम है। हिंदी में इसे धनुर्मास कहते हैं। यह श्रीवैष्णवों का सबसे पवित्र मास है।")
# Tiruppavai reader
rep("""'" data-k="'+k+'">'+(AU[n]?""", """'" data-k="'+k+'" data-n="'+(k+1)+'">'+(AU[n]?""")
rep("""':tl(n,k,l))+'</div>'}).join('');""", """':tl(n,k,l))+(n&&t23J(l)?'<i class="t23-j">&nbsp;‿</i>':'')+'</div>'}).join('');""")
rep("""+'</div>'+mean()+'</div></div>'}""", """+'</div>'+how()+mean()+'</div></div>'}""")
rep("function mean(){", """function t23J(l){return !/[,.!?;।॥]\\s*$/.test(l)} /* the booklet has no stop here: the sentence runs on */
/* How to read this pāśuram: the special letters found in it, and which lines belong together (from the booklet's punctuation) */
function how(){var n=st.n;if(!n)return '';var L=ln(n),ws=L.join(' ').split(/[\\s,.!?;]+/).filter(Boolean),seen={},R=[
 ['ఴ','zh',/ఴ/,T('Curl the tongue back and do not touch the roof of the mouth. A sound between L and R, like the r in American “bird”.','నాలుకను వెనక్కి మడిచి, పైన తాకకుండా పలకాలి. ళ, ర మధ్య శబ్దం.','जीभ पीछे मोड़ें, ऊपर न छुएँ। ळ और र के बीच की ध्वनि।')],
 ['ఱ్ఱ','tr',/ఱ్ఱ/,T('Like tr in “tree”.','“ట్ర” లాగా.','“ट्र” जैसा।')],
 ['న్ఱ','ndr',/న్ఱ/,T('Like ndr in “laundry”.','“న్డ్ర” లాగా.','“न्ड्र” जैसा।')],
 ['ఱ','r',/(^|[^్])ఱ(?!్ఱ)/,T('A strong, rolled r.','గట్టిగా పలికే ర (బండి ఱ).','ज़ोर से बोला जाने वाला र।')]];
 if(S.lang!=='te')R.push(['ళ','L',/ళ/,T('L with the tongue curled back.','','जीभ मोड़कर ल, मराठी ळ जैसा।')]);
 var h=R.map(function(r){var w=ws.filter(function(x){return r[2].test(x)&&!seen[x]}).slice(0,3);if(!w.length)return '';w.forEach(function(x){seen[x]=1});
  return '<div class="t23-r"><b>'+r[0]+' · '+W.b10Sc.d(r[0])+' · '+r[1]+'</b><span>'+r[3]+'<em>'+w.map(function(x){return ezW(x)}).join(', ')+'</em></span></div>'}).join('');
 var g=[],c=[];L.forEach(function(l,i){c.push(i+1);if(!t23J(l)||i===L.length-1){g.push(c);c=[]}});var j=g.some(function(x){return x.length>1});
 return '<details class="t20-c t20-m t23-h"'+(S.hr23==='1'?' open':'')+'><summary>🗣 '+T('How to read this pāśuram','ఈ పాశురం ఎలా చదవాలి','यह पाशुरम कैसे पढ़ें')+'</summary>'
 +(h?'<h4>'+T('Special letters here','ఇందులోని ప్రత్యేక అక్షరాలు','इसमें विशेष अक्षर')+'</h4>'+h:'')
 +'<h4>'+T('Where to stop','ఎక్కడ ఆగాలి','कहाँ रुकें')+'</h4><div class="t23-g">'+g.map(function(x){return '<span'+(x.length>1?' class="j"':'')+'>'+x.join(' ‿ ')+'</span>'}).join('')+'</div>'
 +'<p>'+(j?T('The numbers are the lines above. Lines in one box go together: take only a small breath at ‿. Stop after each box.','అంకెలు పై వరుసలు. ఒకే పెట్టెలోని వరుసలు కలిపి చదవాలి: ‿ దగ్గర చిన్న ఊపిరి మాత్రమే. ప్రతి పెట్టె తర్వాత ఆగండి.','अंक ऊपर की पंक्तियाँ हैं। एक डिब्बे की पंक्तियाँ साथ पढ़ें: ‿ पर बस छोटी साँस। हर डिब्बे के बाद रुकें।'):T('Every line is complete. Stop at the end of each one.','ప్రతి వరుస పూర్తిగా ఉంది. ప్రతి వరుస చివర ఆగండి.','हर पंक्ति पूरी है। हर पंक्ति के अंत में रुकें।'))
 +' '+T('A comma inside a line is a tiny pause.','వరుస మధ్యలో కామా ఉంటే కొద్దిగా ఆగండి.','पंक्ति के बीच अल्पविराम पर ज़रा रुकें।')+'</p></details>'}
function mean(){""")
rep("O.className='fs'+Math.max(-1,Math.min(3,+S.rdfs||0))+' '+st.v+", "O.className='fs'+Math.max(-1,Math.min(3,+S.rdfs||0))+' '+st.v+(S.hr23==='1'&&st.n?' hr':'')+")
rep("if(O&&e.target.classList&&e.target.classList.contains('t20-m')){", "if(O&&e.target.classList&&e.target.classList.contains('t23-h')){S.hr23=e.target.open?'1':'';sv();O.classList.toggle('hr',e.target.open)}else if(O&&e.target.classList&&e.target.classList.contains('t20-m')){")
# language of the Margali card
rep("if(a==='set'){S.mg20=v;sv();render();return}", "if(a==='set'){S.mg20=v;sv();render();return}\n if(a==='mgl'){S.mgl=v;sv();var hm=document.getElementById('b20hm');if(hm)hm.remove();render();return}")
rep("""T('Picture card','చిత్రం కార్డు','चित्र कार्ड')]].map(function(x){return '<button class="chip" data-t20="set" data-v="'+x[0]+'" aria-pressed="'+((S.mg20||'')===x[0])+'">'+x[1]+'</button>'}).join('')+'</div>'};""",
    """T('Picture card','చిత్రం కార్డు','चित्र कार्ड')]].map(function(x){return '<button class="chip" data-t20="set" data-v="'+x[0]+'" aria-pressed="'+((S.mg20||'')===x[0])+'">'+x[1]+'</button>'}).join('')+'</div>'
 +'<div class="mute" style="margin:10px 0 6px">'+T('Language of this card','ఈ కార్డు భాష','इस कार्ड की भाषा')+'</div><div class="chips notr">'+[['',T('Same as the app ★','యాప్ భాషే ★','ऐप की भाषा ★')],['en','English'],['te','తెలుగు'],['hi','हिन्दी']].map(function(x){return '<button class="chip" data-t20="mgl" data-v="'+x[0]+'" aria-pressed="'+((S.mgl||'')===x[0])+'">'+x[1]+'</button>'}).join('')+'</div>'};""")
rep("'<div><b>🪔 '+T('Mārgaḻi · day ','మార్గళి · రోజు ','मार्गऴि · दिन ')+n+'</b>", "'<div><b>'+W.b23Mg(n)[0]+'</b>")
rep("'ఈరోజు · మార్గళి ','आज · मार्गऴि '", "'ఈరోజు · ధనుర్మాసం ','आज · धनुर्मास '")
for a, b in (("'మార్గళి · $1వ రోజు','मार्गळि · दिन $1'", "'ధనుర్మాసం · $1వ రోజు','धनुर्मास · दिन $1'"),
             ("'🪔 మార్గళి · $1వ రోజు','🪔 मार्गळि · दिन $1'", "'🪔 ధనుర్మాసం · $1వ రోజు','🪔 धनुर्मास · दिन $1'"),
             ("'మార్గళి · 30లో $1వ రోజు','मार्गळि · 30 में से दिन $1'", "'ధనుర్మాసం · 30లో $1వ రోజు','धनुर्मास · 30 में से दिन $1'")): rep(a, b)
i = s.rindex('</script>')
s = s[:i] + open('tools/patches/p623.js', encoding='utf8').read() + s[i:]
open(P, 'w', encoding='utf8').write(s)
