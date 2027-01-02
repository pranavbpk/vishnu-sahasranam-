#!/usr/bin/env python3
"""Build 701: python3 tools/patches/p701/build.py  (starts from build 700 in git, so it can be run again)"""
import os,subprocess,re,json
H=os.path.dirname(os.path.abspath(__file__));RT=os.path.abspath(H+'/../../..')
s=subprocess.run(['git','-C',RT,'show',os.environ.get('BASE700','aa37b0a')+':index-dev.html'],capture_output=True,check=True).stdout.decode()
def r(a,b,n=1):
    global s;c=s.count(a);assert c==n,(c,a[:160]);s=s.replace(a,b)
rd=lambda f:open(H+'/'+f).read()
r('APPV=700','APPV=701')
# ---- pictures: Narayana time, hands-free, Home
r("function cam(s,k){var f=FC[k]","function cam(s,k){if(W.sc101&&W.sc101.cam(s,k))return;var f=FC[k]")
r("s.im=$('.nr',x);s.rz=function(){","s.im=$('.nr',x);if(W.sc101)W.sc101.q(s);s.rz=function(){")
r("W.b674={way:way,guess:guess,q:function(){return QS}}","W.b674={way:way,guess:guess,cam:cam,q:function(){return QS}}")
r("D.documentElement.classList.add('mc56o');wl(1);","D.documentElement.classList.add('mc56o');if(W.sc101)W.sc101.pl(o);wl(1);")
r("th=S.pc86||'sky',f=MV","th=W.sc101?W.sc101.th():S.pc86||'sky',f=MV")
r("function pict(){var h=$('#h36 .h55'),","function pict(){if(W.sc101&&W.sc101.home($('#h36 .h55')))return;var h=$('#h36 .h55'),")
# ---- pace
r("W.rt73=function(k){return k==='j'?1:+hf().sp||1}","W.rt73=function(k){return +hf().sp||1}")
r("var g=(Date.now()-s.t0)/1000,i=Math.min(s.L.length-1,Math.floor(g/s.dl));","var n1=Date.now(),g=(n1-s.t0)/1000;s.ph=(s.ph||0)+(n1-(s.pt||s.t0))/1000/s.dl*(W.qp101&&!W.jw76?W.qp101():1);s.pt=n1;var i=Math.min(s.L.length-1,Math.floor(s.ph));")
r("g>s.dl*(s.L.length-1)+12)x.classList.add('sil')","!s.of1&&s.ph>s.L.length-1+12/s.dl)x.classList.add('sil')")
# ---- flowers stay at the feet; 108 flowers
r("wy=W.jw76||WY[way()],x=D","wy=W.jw76||W.of101||WY[way()],x=D")
r("flower(s,e.clientX,e.clientY);if(W.jw76)W.jt76()});","W.ft101(s,e.clientX,e.clientY);if(W.jw76)W.jt76()});")
r(" function flower(s,x,y){var f=D.createElement('img');f.className='fl';f.src=SY+'lot.webp';"," W.ft101=function(s,x,y){var w=W.fw101?W.fw101(s,x):'s';if(w)flower(s,x,y,w)};\n function flower(s,x,y,w1){var f=D.createElement('img');f.className='fl';f.src=s.of1&&W.fu101?W.fu101((S.of101||{}).f||'lotus'):SY+'lot.webp';")
r("var a=s.ft,dx=a[0]-x","var a=w1==='l'&&s.fl||s.ft,dx=a[0]-x")
r("setTimeout(function(){f.remove()},4300)}","setTimeout(function(){if(W.fl101)W.fl101(s,w1);f.remove()},3650)}")
r("function fin(s,done){if(W.jw76)return;","function fin(s,done){if(W.jw76||s.of1)return;")
# ---- auto scroll
r("if(!b){if(x)x.remove();if(AO)auOff();return}","if(!b){if(AO&&($('#b20tp')||$('#b14pd')||$('#wm69')||AO==='win'&&LP)&&(AG=AG||Date.now(),$('#sh56,#sh30,#b26ab,#aa28,#zv27,#dc62')||Date.now()-AG<4000)){AH=Date.now()+900;return}if(x)x.remove();if(AO)auOff();return}AG=0;")
r("AW=null,AE=null,SP=[0,12,20,32,48,70];","AW=null,AE=null,AG=0,AX=0,AY=0,SP=[0,12,20,32,48,70];")
r("""['touchstart','touchmove','wheel','mousedown'].forEach(function(n){W.addEventListener(n,function(e){if(AO&&!(e.target.closest&&e.target.closest('#au70')))AH=Date.now()+(n==='touchmove'||n==='touchstart'?60000:2200)},{passive:true,capture:true})});
 ['touchend','touchcancel'].forEach(function(n){W.addEventListener(n,function(){if(AO)AH=Date.now()+2200},{passive:true,capture:true})});""",
"""W.addEventListener('touchstart',function(e){AX=0;AY=e.touches[0]?e.touches[0].clientY:0},{passive:true,capture:true});
 W.addEventListener('touchmove',function(e){if(AO&&Math.abs((e.touches[0]||{}).clientY-AY)>9&&!(e.target.closest&&e.target.closest('#au70'))){AX=1;AH=Date.now()+60000}},{passive:true,capture:true});
 W.addEventListener('wheel',function(){if(AO)AH=Date.now()+900},{passive:true,capture:true});
 ['touchend','touchcancel'].forEach(function(n){W.addEventListener(n,function(){if(AO&&AX)AH=Date.now()+900;AX=0},{passive:true,capture:true})});""")
r("if(!AE||!AE.isConnected){var b=box();if(!b){auOff();return}AE=b.e}","if(!AE||!AE.isConnected){var b=box();if(!b)return;AE=b.e}")
r("{scrStop();render()}},{passive:true});\n","{}},{passive:true});\n")
r("SCRA.acc+=SCRSP[SCRA.sp]*dt/1000;","if(!(window.sh101&&window.sh101()))SCRA.acc+=SCRSP[SCRA.sp]*dt/1000;")
# ---- Home: what is next, names, palettes
r("nx=A.concat(C).filter(function(y){return !dn(y)})[0],k=sl||K9.slot()","nx=W.nx101?W.nx101(A.concat(C),dn):A.concat(C).filter(function(y){return !dn(y)})[0],k=sl||K9.slot()")
r("function nm(x){return String(x.t).split(' · ')[0]}","function nm(x){var t=String(x.t).split(' · ')[0];return W.nm101?W.nm101(x,t):t}")
r("var DEF={sh:'few',","var DEF={bx:'sand',sh:'few',")
r("var NM={sh:['Show first'","var NM={bx:['Colour of the box','పెట్టె రంగు','डिब्बे का रंग'],sh:['Show first'")
r("var OP={\n  ds:[['gar'","var OP={\n  bx:[['sand',['Sandal','చందనం','चंदन']],['lotus',['Lotus','తామర','कमल']],['tul',['Tulasi','తులసి','तुलसी']],['sky',['Sky','ఆకాశం','आकाश']],['lav',['Lavender','లావెండర్','लैवेंडर']],['pearl',['Pearl','ముత్యం','मोती']],['old',['As before','ఇంతకు ముందులా','पहले जैसा']]],\n  ds:[['gar'")
r("sv:[['ds','sh'],","sv:[['bx','ds','sh'],")
r("['top','tv','nw'].forEach(function(k){if(st())root","['top','tv','nw','bx'].forEach(function(k){if(st())root")
r("""aria-hidden="true">'+(MI[k+'.'+x[0]]||'')+'</svg>""","""aria-hidden="true">'+(k==='bx'&&W.sw101?W.sw101(x[0]):MI[k+'.'+x[0]]||'')+'</svg>""")
r("'':O.opt('ds')+O.opt('sh'))","'':O.opt('bx')+O.opt('ds')+O.opt('sh'))")
# ---- first screen: what each one is
r("T('I know it, or I follow the words','నాకు వచ్చు, లేదా చూసి చదువుతాను','मुझे आता है, या देखकर पढ़ूँगा')","T('Go along with the voice. Nothing to memorise.','గొంతుతో పాటు సాగండి. కంఠస్థం అక్కర్లేదు.','आवाज़ के साथ चलें। याद करना ज़रूरी नहीं।')")
r("T('A verse a day, with the guide','గైడ్‌తో, రోజుకు ఒక శ్లోకం','गाइड के साथ, रोज़ एक श्लोक')","T('The guide says a line, you repeat, till you know it.','గైడ్ ఒక వరుస చెబుతారు, వచ్చేవరకు మీరు తిరిగి చెప్పండి.','गाइड एक पंक्ति बोले, आप दोहराएँ, जब तक याद न हो।')")
r("""'<section class="bx99"><h3><img src="'+y[1]+'" alt="">'+y[2]()[0]+'</h3>'+bod(z)""","""'<section class="bx99 k1-'+z+'"><h3><img src="'+y[1]+'" alt=""><span>'+y[2]()[0]+'<small>'+y[2]()[1]+'</small></span></h3>'+bod(z)""")
r("""'<button class="hi100" data-m86="wh100">🙏 '+T('Namaste, ','నమస్తే, ','नमस्ते, ')+nm(m)+' · <u>'+T('change','మార్చు','बदलें')+'</u></button>'""","""'<button class="hi100" data-m86="wh100" aria-label="'+T('Who is chanting: ','ఎవరు: ','कौन: ')+nm(m)+'"><i>'+pic(m)+'</i></button>'""")
r('''<img src="art/sty/sym/fea.webp" alt="">'+T('Change the look','రూపం మార్చు','रूप बदलें')+'</button></div>''','''<img src="art/sty/sym/fea.webp" alt="">'+T('Look','రూపం','रूप')+'</button></div>''')
r("return 'docs/pdf/'+st+(S.echo","return 'docs/pdf/'+(/^fullchant/.test(st)?'v2/':'')+st+(S.echo")
r("var APPRULESV='Build 685 · 1 Jan 2027';\nvar APPRULES=[\n","""var APPRULESV='Build 701 · 3 Jan 2027';
var APPRULES=[
['🪷','New in build 701',[
 '<b>Choose, then Begin</b>: touching a verse number, or a picture in Daily sadhana, only chooses it. <b>Begin</b> and <b>Listen</b> then follow your choice. Touch the chosen picture again for more (done already, open its page).',
 '<b>Picture of the Lord</b>: 13 more forms and 8 skies, chosen apart for Home, Nārāyaṇa time and hands-free (Settings › Home, or Picture inside Nārāyaṇa time).',
 '<b>Pace</b>: the 1× button in the hands-free player. In Nārāyaṇa time it is under Words.',
 '<b>Japam</b>: slide to where you are, Start again, or Complete. Complete fills the count for today.',
 '<b>108 flowers</b> are counted apart from japam.',
 '<b>Auto</b> in the reading pages: a touch does not stop it. Pulling the page holds it for a moment, a settings sheet holds it until you close it.',
 '<b>Be in His leela</b> (Learn): three short scenes. Nothing is scored.']],
""")
# ---- titles
r(" function nm(x){return T(x[1],x[2],x[3])}\n function now(){return S.tt68||'s'}",rd('ti.js')+" function nm(x){return T(x[1],x[2],x[3])}\n function now(){return S.tt68||'s'}")
r("var DS=[['lo',","var DS=[['to','Mango leaves, marigolds','మామిడి తోరణం','आम का तोरण'],['kl','Kolam','ముగ్గు','रंगोली'],['pa','Palm leaf','తాళపత్రం','ताड़पत्र'],['mo','Moon on the river','నదిపై చంద్రుడు','नदी पर चाँद'],['nm','Conch and wheel','శంఖ చక్రాలు','शंख और चक्र'],['pe','Peacock feathers','నెమలి ఈకలు','मोरपंख'],['lo',")
r("else if(k==='sl'){o='<path d=\"M0 17H'","else if(ta101[k]){var z1=ta101[k](w,h,c,f,gr,G,G2,lt);df+=z1[0].replace('\"FD\"','\"'+id+'FD\"');o=z1[1].replace('#FD','#'+id+'FD')}\n  else if(k==='sl'){o='<path d=\"M0 17H'")
r("var NEW={lo:1,","var NEW={to:1,kl:1,pa:1,mo:1,nm:1,pe:1,lo:1,")
r("(k==='op'||c[7]&&k!=='p')","(k==='op'||/^(to|kl|nm|pa)$/.test(k)||c[7]&&k!=='p')")
r("T('9 designs, 18 colours','9 రూపాలు, 18 రంగులు','9 रूप, 18 रंग')","T('15 designs, 18 colours','15 రూపాలు, 18 రంగులు','15 रूप, 18 रंग')")
BX={f[:-5]:json.load(open(H+'/box/'+f)) for f in sorted(os.listdir(H+'/box'))}
i=s.rindex('</body>');js=''.join('<script>\n'+rd(f)+'</script>\n' for f in('s.js','j.js','l.js','h.js')).replace('/*BX*/0',json.dumps(BX,separators=(',',':')))
s=s[:i]+'<style id="b701css">\n'+rd('s.css')+rd('j.css')+rd('l.css')+rd('h.css')+'</style>\n'+js+s[i:]
open(RT+'/index-dev.html','w').write(s)
for n,x in enumerate(re.findall(r'<script(?![^>]*src)[^>]*>(.*?)</script>',s,re.S)):
    f=f'/tmp/b701-{n}.js';open(f,'w').write(x);c=subprocess.run(['node','--check',f],capture_output=True,text=True);assert not c.returncode,(n,c.stderr[:600])
print('ok',len(s))
