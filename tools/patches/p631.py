#!/usr/bin/env python3
# Build 631 (22 Dec 2026): see p631.js. Usage: python3 tools/patches/p631.py index-dev.html
import sys
P = sys.argv[1] if len(sys.argv) > 1 else 'index-dev.html'
s = open(P, encoding='utf8').read()
if "var APPV=630," not in s: sys.exit('APPV 630 not found')
def rep(a, b, n=1):
    global s
    c = s.count(a)
    if c != n: sys.exit('%d× (wanted %d): %s' % (c, n, a[:140]))
    s = s.replace(a, b)
rep("var APPV=630,", "var APPV=631,")

# ---------- 1 stotra reader (inside block b620) ----------
rep("function sc(){return S.rdsc||", "var SCF='';function sc(){return SCF||S.rdsc||")
rep("if(W.lay28&&S.ly28!=='old')return", "if(W.lay28)return")
rep(" if(st.v==='all'){var te=S.lang==='te',hi=S.lang==='hi';h=AB?", " if(st.v==='all'&&op31().m==='page')return op31Seg()+op31Html();\n if(st.v==='all'){var te=S.lang==='te',hi=S.lang==='hi';h=op31Seg();h+=AB?")
rep("function body(){var n=st.n,m=mg(),L,h;", r'''/* b631: "All" as one page: choose which verses and what to show (text, read aloud, one-line meaning, full meaning, pictures) */
var OP31=null;
function op31(){if(OP31&&OP31.c===C)return OP31;var d=(S.op31||{})[C]||{};OP31={c:C,m:d.m||'grid',w:d.w||'all',a:d.a||1,b:d.b||Math.min(mx(),10),k:d.k||[],t:d.t==null?1:d.t,r:d.r==null?1:d.r,g:d.g==null?1:d.g,f:d.f||0,p:d.p||0,o:d.m==='page'?0:1};return OP31}
function op31Sv(){var o=op31(),d=JSON.parse(JSON.stringify(o));delete d.c;delete d.o;S.op31=S.op31||{};S.op31[C]=d;sv()}
function op31W(){return C==='tp'?T('pāśurams','పాశురాలు','पाशुरम'):T('verses','శ్లోకాలు','श्लोक')}
function chp31(n){return hc()?D.parts[n].chip:n||'🙏'}
function op31Ns(){var o=op31(),L=[],i;if(o.w==='pick')return o.k.slice().sort(function(a,b){return a-b});if(o.w==='day'&&mg())return [mg()];var a=o.w==='rng'?Math.min(o.a,o.b):mn(),b=o.w==='rng'?Math.max(o.a,o.b):mx();for(i=a;i<=b;i++)L.push(i);return L}
function op31Seg(){var o=op31();return '<div class="o31-s"><button data-o31="m:grid" aria-pressed="'+(o.m!=='page')+'">🖼 '+T('Pictures','చిత్రాలు','चित्र')+'</button><button data-o31="m:page" aria-pressed="'+(o.m==='page')+'">📜 '+T('One page','ఒకే పేజీ','एक पृष्ठ')+'</button></div>'}
function op31Html(){var o=op31(),L=op31Ns(),l=lg(),W1=op31W(),
 ck=function(k,t){return '<button class="o31-c" data-o31="t:'+k+'" aria-pressed="'+!!o[k]+'">'+(o[k]?'✓ ':'＋ ')+t+'</button>'},
 wh=function(k,t){return '<button class="o31-c r" data-o31="w:'+k+'" aria-pressed="'+(o.w===k)+'">'+t+'</button>'},
 opt=function(k){var h='';for(var i=mn();i<=mx();i++)h+='<option value="'+i+'"'+(i===o[k]?' selected':'')+'>'+(hc()?D.parts[i].chip:i||T('0 (opening)','0 (మొదలు)','0 (आरंभ)'))+'</option>';return '<select data-o31s="'+k+'">'+h+'</select>'},
 nT={t:T('Text','పాఠం','पाठ'),r:T('Read aloud','చదవడానికి','बोलकर पढ़ें'),g:T('One-line meaning','ఒక్క వాక్యంలో భావం','एक पंक्ति में अर्थ'),f:T('Full meaning','పూర్తి భావం','पूरा अर्थ'),p:T('Pictures','చిత్రాలు','चित्र')},
 on=['t','r','g','f','p'].filter(function(k){return o[k]}).map(function(k){return nT[k]});
 var z0=L.indexOf(0)>=0,cN=L.length-(z0?1:0),cT=(cN?cN+' '+(cN===1&&S.lang==='en'?(C==='tp'?'pāśuram':'verse'):W1):'')+(z0?(cN?' + ':'')+nm(0):'')||'0';
 var h='<div class="o31-p"><button class="o31-h" data-o31="o" aria-expanded="'+!!o.o+'"><span><b>'+cT+'</b><small>'+(on.join(' · ')||T('Choose what to show','ఏమి చూపాలో ఎంచుకోండి','क्या दिखाना है चुनें'))+'</small></span><i>'+(o.o?T('Done','సరే','ठीक है'):'✎ '+T('Change','మార్చండి','बदलें'))+'</i></button>';
 if(o.o){h+='<div class="o31-l">'+T('What to show','ఏమి చూపాలి','क्या दिखाएँ')+'</div><div class="o31-g">'+['t','r','g','f','p'].map(function(k){return ck(k,nT[k])}).join('')+'</div>'
  +'<div class="o31-l">'+T('Which ones','ఏవి','कौन से')+'</div><div class="o31-g">'+wh('all',T('All','అన్నీ','सभी'))+(mg()?wh('day',T('Today’s','ఈరోజుది','आज का')):'')+wh('rng',T('From – to','నుండి – వరకు','से – तक'))+wh('pick',T('I will pick','నేను ఎంచుకుంటాను','मैं चुनूँगा'))+'</div>';
  if(o.w==='rng')h+='<div class="o31-r">'+T('From','నుండి','से')+' '+opt('a')+' '+T('to','వరకు','तक')+' '+opt('b')+'</div>';
  if(o.w==='pick'){h+='<div class="o31-n">';for(var i=mn();i<=mx();i++)h+='<button data-o31="k:'+i+'" aria-pressed="'+(o.k.indexOf(i)>=0)+'">'+chp31(i)+'</button>';h+='</div>'}
  if(o.g||o.f)h+='<div class="o31-l">'+T('Meaning in','భావం భాష','अर्थ की भाषा')+'</div><div class="o31-g">'+[['en','English'],['te','తెలుగు'],['hi','हिन्दी']].map(function(x){return '<button class="o31-c r" data-t20="ml" data-v="'+x[0]+'" aria-pressed="'+(l===x[0])+'">'+x[1]+'</button>'}).join('')+'</div>'}
 h+='</div>';
 if(!L.length||!on.length)return h+'<p class="o31-e">'+T('Nothing chosen yet.','ఇంకా ఏమీ ఎంచుకోలేదు.','अभी कुछ नहीं चुना।')+'</p>';
 return h+L.map(function(n){var m=ME[n],sk=spk(n),k=-1,gl=m&&(l==='te'?m.ct:l==='hi'?m.ch||m.c:m.c),
  ls=o.t||o.r?P(n).l.map(function(x){if(x==='~')return '<i class="g"></i>';if(x.charAt(0)==='@')return '<div class="t24-s">'+tx(x.slice(1))+'</div>';k++;
   var ps=nk()?pada(x):[x];return ps.map(function(y,q){return (o.t?'<div class="o31-t'+(q?' in':'')+'">'+tx(y)+'</div>':'')+(o.r?'<div class="o31-a'+(q?' in':'')+(o.t?'':' big')+'">'+ez(teOf(y),nk()||hc()||!n&&k<4)+'</div>':'')}).join('')}).join(''):'';
  return '<article class="t20-c o31-v" id="o31-'+n+'"><button class="o31-nm" data-t20="o" data-v="'+n+'">'+nm(n)+(n&&n===mg()?' <small>'+T('Today','ఈరోజు','आज')+'</small>':'')+'<i>›</i></button>'
   +(o.p?'<div class="o31-im">'+pic(n,1)+'</div>':'')+(o.g&&gl?'<p class="o31-gl">'+esc(gl)+'</p>':'')+(ls?'<div class="o31-ls">'+ls+'</div>':'')+(o.f&&m?'<p class="o31-f">📖 '+esc(m[l]||m.en)+'</p>':'')+'</article>'}).join('')}
W.addEventListener('click',function(e){var b=O&&e.target.closest&&e.target.closest('[data-o31]');if(!b)return;e.preventDefault();e.stopPropagation();var a=b.getAttribute('data-o31').split(':'),o=op31(),top=0;
 if(a[0]==='m'){o.m=a[1];o.o=a[1]==='page'&&!((S.op31||{})[C]||{}).seen?1:o.o;top=1}else if(a[0]==='o'){o.o=o.o?0:1;if(!o.o)top=1}else if(a[0]==='t')o[a[1]]=o[a[1]]?0:1;else if(a[0]==='w')o.w=a[1];
 else if(a[0]==='k'){var n=+a[1],i=o.k.indexOf(n);if(i>=0)o.k.splice(i,1);else o.k.push(n)}
 op31Sv();S.op31[C].seen=1;sv();draw(top)},true);
document.addEventListener('change',function(e){var x=O&&e.target.getAttribute&&e.target.getAttribute('data-o31s');if(!x)return;op31()[x]=+e.target.value;op31Sv();draw()});
/* b631: the row every reading screen has: letters · Easy · scroll by itself · full screen */
function tb31(){var s=sc(),as=W.as27get?as27get():0;return '<div class="t20-r tb31"><span class="t20-sg">'+[['t','తె'],['d','हि'],['l','En']].map(function(x){return '<button data-t20="sc" data-v="'+x[0]+'" aria-pressed="'+(s===x[0])+'">'+x[1]+'</button>'}).join('')+'</span>'
 +(st.v==='all'?'':'<button class="tb31-b" data-t20="ez" data-v="'+(ezo()?'':'1')+'" aria-pressed="'+ezo()+'">'+T('Easy','సులభం','आसान')+'</button>')
 +(st.v==='chant'?'':'<button class="tb31-b" data-tb31="as" aria-pressed="'+!!as+'">⇣ '+T('Scroll','స్క్రోల్','स्क्रॉल')+'</button>')+'<button class="tb31-b i" data-b26="full" aria-label="'+T('Full screen','పూర్తి స్క్రీన్','पूर्ण स्क्रीन')+'">⛶</button></div>'}
W.addEventListener('click',function(e){var b=O&&e.target.closest&&e.target.closest('[data-tb31]');if(!b)return;e.preventDefault();e.stopPropagation();if(W.as27set)as27set(as27get()?0:(+S.as27||2));b.setAttribute('aria-pressed',!!as27get())},true);
/* b631: split-syllable line in any letters, for the learning screens (l = Telugu letters) */
W.b20Ez=function(l,s,sk){var c0=C,f0=SCF;C='nk';SCF=s;try{return ez(l,sk).replace(/<[^>]+>/g,'').replace(/&#39;/g,"'")}finally{C=c0;SCF=f0}};
W.b20L=function(l){return W.b10Sc.l(l)};
function body(){var n=st.n,m=mg(),L,h;''')
rep("'</button>';h+='</div>'}\n return h+'</div>'}\nfunction bar()", "'</button>';h+='</div>'}\n return h+tb31()+'</div>'}\nfunction bar()")
# Aa sheet: layout chosen per stotra
rep("else if(v.indexOf('ly:')===0){S.ly28=v.slice(3);sv();W.b20Re&&b20Re()}", "else if(v.indexOf('ly:')===0){S.ly31=S.ly31||{};S.ly31[W.b20At&&b20At()?b20At().c:'tp']=v.slice(3);sv();W.b20Re&&b20Re()}")

exec(open('tools/patches/p631b.py', encoding='utf8').read())

i = s.rindex('</script>')
s = s[:i] + '\n' + open('tools/patches/p631.js', encoding='utf8').read() + s[i:]
open(P, 'w', encoding='utf8').write(s)
print('ok')
