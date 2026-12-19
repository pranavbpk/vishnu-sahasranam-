#!/usr/bin/env python3
# Build 622 (19 Dec 2026): small language switch on the verse meaning page; Tiruppavai Easy reading (split syllables)
# and a play button per line (shown only when that pasuram has a recording); new pictures for 12 and 17.
import sys
P = sys.argv[1] if len(sys.argv) > 1 else 'index-dev.html'
s = open(P, encoding='utf8').read()
if "var APPV=621," not in s: sys.exit('APPV 621 not found')
def rep(a, b, n=1):
    global s
    c = s.count(a)
    if c != n: sys.exit('%d× (wanted %d): %s' % (c, n, a[:90]))
    s = s.replace(a, b)
rep("var APPV=621,", "var APPV=622,")
# verse meaning page
rep("""+(n<TOTAL?n+1:'')+' ›</button>'
  +'<button class="b92bk\"""", """+(n<TOTAL?n+1:'')+' ›</button>'
  +'<span class="b22lg notr" role="group" aria-label="Language">'+[['en','EN','English'],['te','తె','తెలుగు'],['hi','हि','हिन्दी']].map(function(x){return '<button data-act="clang" data-v="'+x[0]+'" aria-label="'+x[2]+'" aria-pressed="'+(l===x[0])+'">'+x[1]+'</button>'}).join('')+'</span>'
  +'<button class="b92bk\"""")
rep("return nav+chipsLang(1)+t+one", "return nav+t+one")
# pictures
a = s.index("function pic(n,lz){"); b = s.index("\n", a)
s = s[:a] + """function pic(n,lz){var t={0:[1200,751],12:[1200,696,'b'],17:[1200,696,'b']}[n]||[762,303];return '<img class="t20-i" style="--ar:'+t[0]+'/'+t[1]+'" src="img/tp3/p'+n+(t[2]||'')+'.webp" width="'+t[0]+'" height="'+t[1]+'" alt=""'+(lz?' loading="lazy"':'')+'>'}
/* Easy reading: the Telugu text split into syllables, then shown in the chosen letters. First consonant of a cluster closes the syllable before it. */
function syl(w){var C='[\\u0c15-\\u0c39\\u0c58-\\u0c5a]',V='\\u0c4d',o=[],re=new RegExp('((?:'+C+V+')*)(?:('+C+')(?!'+V+')([\\u0c3e-\\u0c4c]?)|([\\u0c05-\\u0c14]))([\\u0c02\\u0c03]?)|((?:'+C+V+')+)','g'),m;
 while((m=re.exec(w))){var h=m[1]||'';if(m[6]){if(o.length)o[o.length-1].k+=m[6];else o.push({c:m[6],v:'',k:''});continue}
  if(o.length&&h){o[o.length-1].k+=h;h=''}
  o.push({c:h+(m[2]||''),v:m[4]||m[3]||'',i:!!m[4],k:m[5]||''})}return o}
var EV={'':'a','ా':'aa','ి':'i','ీ':'ee','ు':'u','ూ':'oo','ృ':'ri','ె':'e','ే':'ae','ై':'ai','ొ':'o','ో':'oh','ౌ':'au','అ':'a','ఆ':'aa','ఇ':'i','ఈ':'ee','ఉ':'u','ఊ':'oo','ఋ':'ri','ఎ':'e','ఏ':'ae','ఐ':'ai','ఒ':'o','ఓ':'oh','ఔ':'au'},
EC={'క':'k','ఖ':'kh','గ':'g','ఘ':'gh','ఙ':'ng','చ':'ch','ఛ':'chh','జ':'j','ఝ':'jh','ఞ':'ny','ట':'t','ఠ':'th','డ':'d','ఢ':'dh','ణ':'N','త':'th','థ':'th','ద':'dh','ధ':'dh','న':'n','ప':'p','ఫ':'ph','బ':'b','భ':'bh','మ':'m','య':'y','ర':'r','ఱ':'r','ల':'l','ళ':'L','ఴ':'zh','వ':'v','శ':'sh','ష':'sh','స':'s','హ':'h'};
function ezW(w,sk){var a=syl(w),all=a.map(function(x){return x.c+x.k});return a.map(function(x,i){var nx=a[i+1]?a[i+1].c:'';
  if(sc()!=='l')return tx(x.c+x.v+x.k);
  function c(z,n,pv){if(sk&&z==='త')return 't';if(sk&&z==='ద')return 'd';
   if(z==='ఱ'){if(n==='ఱ')return 't';if(pv==='న')return 'dr'}
   if(z==='ఞ'&&/[చజ]/.test(n))return 'n';return EC[z]||''}
  var pk=i?a[i-1].k.replace(/్/g,'').slice(-1):'',cs=x.c.replace(/్/g,''),o='';
  for(var j=0;j<cs.length;j++)o+=c(cs[j],cs[j+1]||'',j?cs[j-1]:pk);
  o+=EV[x.v]||'';var ks=x.k.replace(/్/g,'');
  for(j=0;j<ks.length;j++){var n=ks[j+1]||nx.charAt(0);o+=ks[j]==='ం'?(/[కగఖఘ]/.test(n)?'ng':/[తదచజటడ]/.test(n)?'n':'m'):ks[j]==='ః'?'h':c(ks[j],n,ks[j-1]||'')}
  return o}).filter(Boolean).join('-')}
function ez(l,sk){return l.split(/\\s+/).map(function(w){var p=/[,.!?।॥]+$/.exec(w),t=ezW(w,sk);return t?'<span class="t22-w">'+t+(p&&!/[।॥]/.test(p[0])?p[0]:'')+'</span>':''}).join(' ')}
/* line k of part n, as Text or Easy */
function tl(n,k,l){return S.ez22?ez(l,!n&&k<4):tx(l)}
var LE=null; /* end time when one line is played */""" + s[b:]
rep("'#b20tp .t20-i.p0{aspect-ratio:1200/751}", "'")
rep("aspect-ratio:762/303;object-fit:cover", "aspect-ratio:var(--ar,762/303);object-fit:cover")
# chant along
rep("<p>'+(c?tx(L[c-1]):'&nbsp;')+'</p><p class=\"c\">'+tx(L[c])+'</p><p>'+(L[c+1]?tx(L[c+1]):'&nbsp;')+'</p>", "<p>'+(c?tl(n,c-1,L[c-1]):'&nbsp;')+'</p><p class=\"c\">'+tl(n,c,L[c])+'</p><p>'+(L[c+1]?tl(n,c+1,L[c+1]):'&nbsp;')+'</p>")
# read
rep("""data-k="'+k+'">'+tx(l)+'</div>'""", """data-k="'+k+'">'+(AU[n]?'<button class="t22-p" data-t20="ln" data-v="'+k+'" aria-label="'+T('Hear line ','వరుస వినండి ','पंक्ति सुनें ')+(k+1)+'">▶</button><span>'+tl(n,k,l)+'</span>':tl(n,k,l))+'</div>'""")
rep("""<div class="t20-c t20-v"><div class="t20-n">'+nm(n)+(n&&n===m?""", """<div class="t20-c t20-v'+(S.ez22?' ez':'')+(AU[n]?' au':'')+'"><div class="t20-n"><span class="t20-sg s t22-t">'+[['',T('Text','పాఠం','पाठ')],['1',T('Easy','సులభం','आसान')]].map(function(x){return '<button data-t20="ez" data-v="'+x[0]+'" aria-pressed="'+((S.ez22||'')===x[0])+'">'+x[1]+'</button>'}).join('')+'</span>'+nm(n)+(n&&n===m?""")
rep("""'</div>'+L+'</div>'+mean()""", """'</div>'+L+(S.ez22&&sc()==='l'?'<p class="t22-n">'+T('aa, ee, oo, ae, oh are long. L and N: curl the tongue back. zh is the Tamil ழ.','aa, ee, oo, ae, oh దీర్ఘాలు. L = ళ, N = ణ, zh = ఴ.','aa, ee, oo, ae, oh दीर्घ हैं। L = ळ, N = ण, zh = ऴ।')+'</p>':'')+'</div>'+mean()""")
# one line at a time
rep("if(me!==A||!st.on)return;var k=0,c=me.currentTime,", "if(me!==A||!st.on)return;if(LE!==null&&me.currentTime>=LE){lnStop(me);return}var k=0,c=me.currentTime,")
rep("if(me!==A)return;st.on=false;st.k=-1;draw()", "if(me!==A)return;LE=null;st.on=false;st.k=-1;draw()")
rep("function play(){if(st.on){stop();draw();return}", """var LT=0;
function lnStop(me){clearInterval(LT);LE=null;st.on=false;st.k=-1;me.pause();draw()}
function playLn(k){var g=AU[st.n];if(!g)return;if(st.on&&LE!==null&&st.k===k){stop();LE=null;st.k=-1;draw();return}
 stop();clearInterval(LT);var end=g[k+1]!=null?g[k+1]-.05:null,s=Math.max(0,g[k]-.05);LE=null;play();var me=A;if(!me)return;LE=end;
 function at(){try{me.currentTime=s}catch(e){}}at();if(me.readyState<1)me.addEventListener('loadedmetadata',at,{once:true});st.k=k;draw();
 var t0=Date.now();LT=setInterval(function(){if(me!==A||!st.on){clearInterval(LT);return}
  if(Date.now()-t0<2500&&me.currentTime<s-.4&&me.readyState>0)at(); /* iPhone sometimes ignores the first seek */
  if(LE!==null&&me.currentTime>=LE)lnStop(me)},40)}
function play(){if(st.on){stop();LE=null;draw();return}if(LE===null&&A&&st.k<0&&A.currentTime>0)try{A.currentTime=0}catch(e){}""")
rep("if(me===A&&st.on&&!me.ended)", "if(me===A&&st.on&&me.paused&&!me.ended)")
rep("function go(n){stop();A=null;", "function go(n){stop();A=null;LE=null;clearInterval(LT);")
rep("else if(a==='play')play();", "else if(a==='play'){LE=null;play()}else if(a==='ln')playLn(+v);else if(a==='ez'){S.ez22=v;sv();draw()}")
rep("'#b20tp .t20-v{padding:11px 14px}", """'#b20tp .t20-g .t20-i,#b20hm .t20-i{--ar:762/303!important}#b20tp .t20-n{min-height:40px}#b20tp .t22-t{float:right;margin-left:8px}#b20tp .t22-w{display:inline-block;max-width:100%}#b20tp .ez .t20-l{padding-left:4px;text-indent:0;margin:0 -2px;padding-top:6px;padding-bottom:6px;line-height:1.45}#b20tp .t22-n{clear:both;margin:8px 0 2px;font-size:13px;line-height:1.45;color:#6b5443}'+
'#b20tp .au .t20-l{display:flex;gap:8px;align-items:flex-start;text-indent:0;padding-left:0}#b20tp .au .t20-l>span{flex:1;min-width:0;padding-top:6px}#b20tp .t22-p{flex:0 0 44px;width:44px;height:44px;min-height:44px;font-size:13px;color:#fff;background:radial-gradient(circle,#0f6b6b 0 16px,transparent 17px)}'+
'#app .b22lg{display:inline-flex;flex:none;background:#f3e8c8;border-radius:99px;padding:3px}#app .b22lg button{border:0;background:none;box-shadow:none;margin:0;min-width:33px;width:auto;height:38px;min-height:38px;padding:0 5px;border-radius:99px;font:700 14px system-ui;color:#6b5443}#app .b22lg [aria-pressed=true]{background:#0f5c5c;color:#fff}#app .b92top{gap:6px}#app .b92top .b92nv{min-width:48px;padding:0 6px;font-size:15px}#app .b92top .b92ttl{font-size:1.08rem;line-height:1.2}'+
'@media(max-width:350px){#app .b92top{gap:4px}#app .b92top .b92nv{min-width:40px;padding:0 3px;font-size:14px}#app .b22lg button{min-width:28px;padding:0 3px}#app .b92top .b92ttl{font-size:.95rem}}'+
'#b20tp .t20-v{padding:11px 14px}""")
open(P, 'w', encoding='utf8').write(s); print('ok')
