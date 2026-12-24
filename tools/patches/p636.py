#!/usr/bin/env python3
# Build 636 (24 Dec 2026, evening): see p636.js. Usage: python3 tools/patches/p636.py index-dev.html
import sys,os
P=sys.argv[1] if len(sys.argv)>1 else 'index-dev.html'
s=open(P,encoding='utf8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a)
    if c!=n: sys.exit('%d× (wanted %d): %s'%(c,n,a[:160]))
    s=s.replace(a,b)
rep('var APPV=635,','var APPV=637,') # 636 went out first; 637 = the same with two Home A wordings corrected
rep("var APPRULESV='Build 635 · 24 Dec 2026';","var APPRULESV='Build 636 · 24 Dec 2026';")
# one short line above the verse; the fuller sentence opens the full meaning
rep("function gist(){var t=g35(ME[st.n],lg());return t?'<p class=\"g26\"><small class=\"sh32\">'+sh32()+'</small> '+esc(t)+'</p>':''}",
 "function s36(m,l){return m?(l==='te'?m.st||m.ct:l==='hi'?m.sh||m.ch||m.s||m.c:m.s||m.c)||'':''}\nfunction gist(){var t=s36(ME[st.n],lg());return t?'<p class=\"g26\">'+esc(t)+'</p>':''}\nfunction ld36(m){var t=m&&m.g?g35(m,lg()):'';return t?'<p class=\"ld36\">'+esc(t)+'</p>':''}")
rep("</span></summary>'+'<p>'+esc(m[l]||m.en)+'</p>'+(m.i?","</span></summary>'+ld36(m)+'<p>'+esc(m[l]||m.en)+'</p>'+(m.i?")
rep("fml35()+'<i>⌄</i></summary><p>'+esc(m[lg()]||m.en)","fml35()+'<i>⌄</i></summary>'+ld36(m)+'<p>'+esc(m[lg()]||m.en)")
i=s.index("'<div class=\"l31-g\">'+gt+(m&&(m[l]||m.en)?");j=s.index("+v2+(mn||'')",i)
s=s[:i]+"'<div class=\"l31-g l36\"'+(m&&(m[l]||m.en)?' data-m32=\"1\" role=\"button\" tabindex=\"0\"':'')+'><span>'+gt+'</span>'+(m&&(m[l]||m.en)?'<i aria-hidden=\"true\">⌄</i>':'')+'</div>':'')"+s[j:]
rep("gl=g35(m,l),","gl=s36(m,l),")
rep("'<p class=\"o31-gl\"><small class=\"sh32\">'+sh32()+'</small> '+esc(gl)+'</p>'","'<p class=\"o31-gl\">'+esc(gl)+'</p>'")
rep("try{if(W.fit28)fit28(O,st)}catch(e){}","try{if(W.one36)one36(O)}catch(e){}try{if(W.fit28)fit28(O,st)}catch(e){}")
# PDF made on the phone from what is chosen
rep("function op31(){if(","function op31(){if(PO36)return PO36;if(")
i=s.index("/* b635: ready-made PDF");j=s.index("function op31Seg(){",i)
s=s[:i]+r'''/* b636: a PDF of what the person chooses, made on the phone (W.mk36 draws the pages) */
var PO36=null,PD36={};
function po36(){var d=S.pd36||{};return {c:C,m:'page',w:PD36.w||'all',a:PD36.a||fst(),b:PD36.b==null?lst():PD36.b,k:[],t:d.t==null?1:d.t,r:d.r==null?1:d.r,g:d.g==null?1:d.g,f:d.f||0,p:d.p||0,o:0}}
function ti36(){return O.querySelector('.t20-r>b').textContent}
function ph36(){var o=po36(),nm36={t:T('Verse','పాఠం','पाठ'),r:T('Read aloud','చదవడానికి','बोलकर पढ़ें'),g:T('Short line','ఒక్క వరుస భావం','एक पंक्ति का भाव'),f:T('Full meaning','పూర్తి భావం','पूरा अर्थ'),p:T('Pictures','చిత్రాలు','चित्र')},any=o.t||o.r||o.g||o.f||o.p,
 c=function(k,v,t,on){return '<button class="c36" data-pd36="'+k+':'+v+'" aria-pressed="'+!!on+'">'+(k==='t'?(on?'✓ ':'＋ '):'')+t+'</button>'},
 sel=function(k){return '<select data-pd36s="'+k+'">'+ps().map(function(i){return '<option value="'+i+'"'+(i===o[k]?' selected':'')+'>'+nm(i)+'</option>'}).join('')+'</select>'};
 return '<div class="l36p">'+T('What to put in','ఏమి ఉండాలి','क्या रखना है')+'</div><div class="g36">'+['t','r','g','f','p'].map(function(k){return c('t',k,nm36[k],o[k])}).join('')+'</div>'
 +'<div class="l36p">'+T('Letters and language','లిపి, భాష','लिपि और भाषा')+'</div><div class="g36">'+[['t','తెలుగు'],['d','हिन्दी'],['l','English']].map(function(x){return c('s',x[0],x[1],sc()===x[0])}).join('')+'</div>'
 +'<div class="l36p">'+T('Which ones','ఏవి','कौन से')+'</div><div class="g36">'+c('w','all',T('All','అన్నీ','सभी'),o.w==='all')+c('w','one',T('Only this one','ఇది మాత్రమే','केवल यही'),PD36.one)+c('w','rng',T('From – to','నుండి – వరకు','से – तक'),o.w==='rng'&&!PD36.one)+'</div>'
 +(o.w==='rng'&&!PD36.one?'<div class="r36">'+sel('a')+' – '+sel('b')+'</div>':'')
 +(PD36.er?'<p class="e36">'+T('Could not make it. Please try with fewer verses.','తయారు కాలేదు. తక్కువ శ్లోకాలతో ప్రయత్నించండి.','नहीं बन पाई। कम श्लोकों से कोशिश करें।')+'</p>':'')
 +(PD36.f?'<p class="k36">✓ '+T('Ready','సిద్ధం','तैयार')+' · '+PD36.n+' '+T(PD36.n===1?'page':'pages','పేజీలు','पृष्ठ')+' · '+(PD36.f.size/1048576).toFixed(1)+' MB</p><div class="pd35 b36"><button data-pd36="open">📖 '+T('Open','తెరవండి','खोलें')+'</button><button data-pd36="share">⬆ '+T('Share','షేర్','शेयर')+'</button><button data-pd36="save">⬇ '+T('Download','డౌన్‌లోడ్','डाउनलोड')+'</button></div>'
  :'<div class="pd35"><button data-pd36="make"'+(!any||PD36.on?' disabled':'')+'>'+(PD36.on?T('Making the PDF… ','PDF తయారవుతోంది… ','PDF बन रही है… ')+(PD36.on===1?'':PD36.on):'📄 '+T('Make the PDF','PDF తయారు చేయండి','PDF बनाएँ'))+'</button></div>')}
function pr36(){var b=document.querySelector('#sh30 .pd36');if(b)b.innerHTML=ph36()}
function pdf35(){PD36={};W.sh30o('📄 PDF · '+esc(ti36()),'<div class="pd36">'+ph36()+'</div>')}
W.addEventListener('click',function(e){var b=O&&e.target.closest&&e.target.closest('[data-pd36]');if(!b)return;e.preventDefault();e.stopPropagation();if(b.disabled)return;var a=b.getAttribute('data-pd36').split(':'),o;
 if(a[0]==='t'){o=po36();S.pd36={t:o.t,r:o.r,g:o.g,f:o.f,p:o.p};S.pd36[a[1]]=o[a[1]]?0:1;sv();PD36.f=null;PD36.run=0}
 else if(a[0]==='s'){S.rdsc=a[1];S.mn20={t:'te',d:'hi',l:'en'}[a[1]];sv();draw();PD36.f=null;PD36.run=0;var h=document.querySelector('#sh30 .s3-t b');if(h)h.textContent='📄 PDF · '+ti36()}
 else if(a[0]==='w'){PD36.f=null;PD36.run=0;PD36.one=a[1]==='one';PD36.w=a[1]==='all'?'all':'rng';if(PD36.one){PD36.a=PD36.b=st.n}else if(a[1]==='rng'){PD36.a=fst();PD36.b=lst()}}
 else if(a[0]==='make'){var run=Math.random();PD36.on=1;PD36.er=0;PD36.run=run;pr36();var ti=ti36(),nf={tp:'Tiruppavai',nk:'Narayana-Kavacham',hc:'Hanuman-Chalisa',lk:'Lakshmi-Ashtottaram'}[C];PO36=po36();var h36='';try{h36=op31Html()}catch(x){}PO36=null;
  var X=new DOMParser().parseFromString(h36,'text/html');setTimeout(function(){W.mk36([].slice.call(X.querySelectorAll('article')),ti,TS('Draft, for the guru’s review','గురువు పరిశీలన కోసం','गुरु की समीक्षा के लिए'),function(i,n){if(PD36.run===run){PD36.on=Math.round(i/n*100)+'%';pr36()}}).then(function(r){if(PD36.run!==run)return;PD36.on=0;PD36.n=r.n;PD36.f=new File([r.b],nf+'.pdf',{type:'application/pdf'});pr36()}).catch(function(x){if(PD36.run!==run)return;console.log(x);PD36.on=0;PD36.er=1;pr36()})},30);return}
 else{var u=URL.createObjectURL(PD36.f);if(a[0]==='open'){var t2=ti36(),sh=document.getElementById('sh30');if(sh)sh.remove();W.b14Pdf(u,t2);return}
  if(a[0]==='share'&&navigator.canShare&&navigator.canShare({files:[PD36.f]})){navigator.share({files:[PD36.f],title:PD36.f.name}).catch(function(){});return}
  var l=document.createElement('a');l.href=u;l.download=PD36.f.name;document.body.appendChild(l);l.click();l.remove();return}
 if(!PD36.run)PD36.on=0;pr36()},true);
document.addEventListener('change',function(e){var x=O&&e.target.getAttribute&&e.target.getAttribute('data-pd36s');if(!x)return;PD36[x]=+e.target.value;if(PD36.a>PD36.b)PD36[x==='a'?'b':'a']=PD36[x];PD36.f=null;PD36.run=0;PD36.on=0;pr36()});
'''+s[j:]
js=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'p636.js'),encoding='utf8').read()
k=s.rindex('</script>');s=s[:k]+'\n'+js+'\n'+s[k:]
open(P,'w',encoding='utf8').write(s)
