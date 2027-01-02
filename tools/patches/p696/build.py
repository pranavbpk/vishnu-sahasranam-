#!/usr/bin/env python3
"""Build 696: python3 tools/patches/p696/build.py  (starts from build 695 in git, so it can be run again)"""
import os,subprocess
H=os.path.dirname(os.path.abspath(__file__));RT=os.path.abspath(H+'/../../..')
s=subprocess.run(['git','-C',RT,'show',os.environ.get('BASE695','c757ce1')+':index-dev.html'],capture_output=True,check=True).stdout.decode()
def r(a,b,n=1):
    global s;c=s.count(a);assert c==n,(c,a[:90]);s=s.replace(a,b)
r('APPV=695','APPV=696')
# My daily sadhana on the first screen: every stotra of the app (x62.all), with search
a=s.index(" var ST=[['j','Japam, 1 mala'");b=s.index("\n",a)
s=s[:a]+""" var ST=[['j','Japam, 1 mala','జపం, 1 మాల','जप, 1 माला',7],['v','Vishnu Sahasranamam','విష్ణు సహస్రనామం','विष्णु सहस्रनाम',35],['q','Nārāyaṇa time','నారాయణ సమయం','नारायण समय',5],['l','Learn a verse','ఒక శ్లోకం నేర్చుకోవడం','एक श्लोक सीखना',6]];
 W.x62.all.forEach(function(k){if(k!=='vsn')ST.push(['c_'+k])});
 function sn(z){return z[1]?T(z[1],z[2],z[3]):W.x62.nm(z[0].slice(2))}function sm(z){return z[4]||W.x62.mn(z[0].slice(2))}
 function pl(x){return String(x||'').normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').toLowerCase().replace(/h/g,'').replace(/w/g,'v').replace(/(.)\\1/g,'$1').replace(/[^a-z0-9\\u0900-\\u097f\\u0c00-\\u0c7f]/g,'')}
 function sk(z){var k=z[0].slice(2),L=S.lang,o='';if(z[1])return pl(z.slice(1,4).join(' '));['en','te','hi'].forEach(function(l){S.lang=l;try{o+=W.x62.nm(k)+' '}catch(e){}});S.lang=L;return pl(o)}
 function flt(){var q=pl(PK.q),n=0;[].forEach.call(D.querySelectorAll('#f94 .ck95 button'),function(b){b.hidden=!!q&&b.getAttribute('data-k').indexOf(q)<0;if(!b.hidden)n++});[].forEach.call(D.querySelectorAll('#f94 .ck95 h3'),function(h){h.hidden=!!q});var o=$('#f94 .no96');if(o)o.hidden=n>0}
 D.addEventListener('input',function(e){if(e.target.id==='q96'){PK.q=e.target.value;flt()}});"""+s[b:]
r("""</h2><div class="ck95">'+ST.map(function(z){var on=PK.it[z[0]];if(on)tt+=z[4];return '<button role="checkbox" ""","""</h2><label class="fs96"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg><input id="q96" type="search" enterkeyhint="search" autocomplete="off" value="'+String(PK.q||'').replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;')+'" placeholder="'+T('Search a stotra','స్తోత్రం వెతకండి','स्तोत्र खोजें')+'" aria-label="'+T('Search a stotra','స్తోత్రం వెతకండి','स्तोत्र खोजें')+'"></label><div class="ck95">'+ST.map(function(z,i){var on=PK.it[z[0]],hd=i===0?T('Practice','సాధన','साधना'):i===4?T('Other stotras','ఇతర స్తోత్రాలు','अन्य स्तोत्र'):'';if(on)tt+=sm(z);return (hd?'<h3>'+hd+'</h3>':'')+'<button role="checkbox" data-k="'+sk(z)+'" """)
r("</i><b>'+T(z[1],z[2],z[3])+'</b><small>'+mi(z[4])+'</small></button>'}).join('')+'</div><p class=\"nt\">'","</i><b>'+sn(z)+'</b><small>'+mi(sm(z))+'</small></button>'}).join('')+'</div><p class=\"no96\" hidden>'+T('Not in the app yet.','ఇది యాప్‌లో ఇంకా లేదు.','यह अभी ऐप में नहीं है।')+'</p><p class=\"nt\">'")
r("rdy(PK.k);$('#f94').scrollTop=y;return false}","rdy(PK.k);if(PK.k==='daily')flt();$('#f94').scrollTop=y;return false}")
# Chant along card: two buttons
r("""<button class="lk66" data-m86="rc:">'+T('Read by myself, other stotras','నేనే చదువుతాను, ఇతర స్తోత్రాలు','स्वयं पढ़ूँ, अन्य स्तोत्र')+' ›</button></div></section>'}""","""<div class="tw96"><button data-m56="y:vsn">'+T('Read by myself','నేనే చదువుతాను','स्वयं पढ़ूँ')+'</button><button data-m86="rc:">'+T('Other stotras','ఇతర స్తోత్రాలు','अन्य स्तोत्र')+'</button></div></div></section>'}""")
# Also here for you: three boxes, each says what it is
r("T('Nārāyaṇa time','నారాయణ సమయం','नारायण समय'),'data-m73=\"qg\"'],[","T('Nārāyaṇa time','నారాయణ సమయం','नारायण समय'),'data-m73=\"qg\"','',T('5 quiet minutes','5 ప్రశాంత నిమిషాలు','5 शांत मिनट')],[")
r("T('Chant','పఠనం','पाठ'),'data-m86=\"rc:\"','read']","T('Chant','పఠనం','पाठ'),'data-m86=\"rc:\"','read',T('with the guide','గైడ్‌తో','गाइड के साथ')]")
r("'data-act=\"start\"','learn'],['art/sty/sym/gra.webp',T('All stotras','అన్ని స్తోత్రాలు','सभी स्तोत्र'),'data-m54=\"s:st\"']]","'data-act=\"start\"','learn',T('one verse a day','రోజుకు ఒక శ్లోకం','रोज़ एक श्लोक')],['art/sty/sym/gra.webp',T('All stotras','అన్ని స్తోత్రాలు','सभी स्तोत्र'),'data-m54=\"s:st\"','',T('see the list','జాబితా చూడండి','सूची देखें')]]")
r("</h4><div>'+A.filter(function(x){return x[3]!==S.fq94}).map(function(x){return '<button '+x[2]+'><img src=\"'+x[0]+'\" alt=\"\">'+x[1]+'</button>'})","</h4><div class=\"ro96'+(S.fq94==='read'||S.fq94==='learn'?'':' f')+'\">'+A.filter(function(x){return x[3]!==S.fq94}).map(function(x){return '<button '+x[2]+'><img src=\"'+x[0]+'\" alt=\"\">'+x[1]+'<small>'+x[4]+'</small></button>'})")
r("<button class=\"lk66\" data-m86=\"f9:again\">","<button class=\"ch96\" data-m86=\"f9:again\">")
i=s.rindex('</body>');s=s[:i]+'<style id="b696css">\n'+open(H+'/h.css').read()+'</style>\n<script>\n'+open(H+'/h.js').read()+'</script>\n'+s[i:]
open(RT+'/index-dev.html','w').write(s);print('ok',len(s))
