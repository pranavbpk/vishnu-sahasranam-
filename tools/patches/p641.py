#!/usr/bin/env python3
# Build 641 (25 Dec 2026). Usage: python3 tools/patches/p641.py index-dev.html
# 1 Parayanam: "From here to the end" did nothing useful: an older branch for single verses (b431) caught the tap with a part name. 2 Chant along pace by the length of the line. 3 Stotra pictures fill the wide frame.
import sys
P=sys.argv[1] if len(sys.argv)>1 else 'index-dev.html'
s=open(P,encoding='utf8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a)
    if c!=n: sys.exit('%d× (wanted %d): %s'%(c,n,a[:160]))
    s=s.replace(a,b)
rep('var APPV=640,','var APPV=641,')
rep("var APPRULESV='Build 640 · 24 Dec 2026';","var APPRULESV='Build 641 · 25 Dec 2026';")
# 1 a verse key has ':' (v108:5), a part name has not (dhy)
rep("else if(a==='fcfrom'){RDV=null;fcRdStart(v,null)}","else if(a==='fcfrom'&&v.indexOf(':')>0){RDV=null;fcRdStart(v,null)}")
#   before the chant starts nothing is "Chanting now", so part 1 gets its two buttons too
rep("cur=id===I.sec,nm=j>=0?FCSECN[j]:FCXN[id]","cur=id===I.sec&&!!FCA.k,nm=j>=0?FCSECN[j]:FCXN[id]")
# 2 pace: beats of the line (short 1, long 2) x seconds a beat, plus a breath
rep("function step(){if(!st.on)return;var L=ln(st.n);if(st.k>=L.length-1){if(on32())return;stop();st.k=-1;draw();return}mark(st.k+1);tm=setTimeout(step,{s:7500,f:3800}[S.sp20]||5500)}",
"""function bt41(l){var t=teOf(String(l)).replace(/^@/,''),n=0;t.replace(/([\\u0c15-\\u0c39\\u0c58-\\u0c5a])(?!\\u0c4d)([\\u0c3e-\\u0c4c]?)|([\\u0c05-\\u0c14])/g,function(m,c,v,i){n+=(v?'\\u0c3e\\u0c40\\u0c42\\u0c44\\u0c47\\u0c48\\u0c4b\\u0c4c'.indexOf(v)>=0:i&&'\\u0c06\\u0c08\\u0c0a\\u0c0f\\u0c10\\u0c13\\u0c14'.indexOf(i)>=0)?2:1;return m});t.replace(/[\\u0c02\\u0c03]|\\u0c4d[\\u0c15-\\u0c39]/g,function(m){n+=.5;return m});return Math.max(6,n)}
function ms41(l){return Math.round(bt41(l)*({s:340,f:125}[S.sp20]||225))+({s:500,f:120}[S.sp20]||250)}
function gp41(){return {s:1700,f:500}[S.sp20]||1000}
W.ms41=function(sp){var o=S.sp20;S.sp20=sp;var t=0;ps().forEach(function(n){t+=gp41();ln(n).forEach(function(l){t+=ms41(l)})});S.sp20=o;return t};
function step(){if(!st.on)return;var L=ln(st.n);if(st.k>=L.length-1){if(on32())return;stop();st.k=-1;draw();return}mark(st.k+1);tm=setTimeout(step,ms41(L[st.k]))}""")
rep("tm=setTimeout(step,{s:4200,f:2200}[S.sp20]||3000)","tm=setTimeout(step,gp41())",2)
rep("else if(a==='sp'){S.sp20=S.sp20==='s'?'':S.sp20==='f'?'s':'f';sv();draw()}",
"else if(a==='sp'){S.sp20=S.sp20==='s'?'':S.sp20==='f'?'s':'f';sv();draw();if(st.on&&!AU[st.n]){clearTimeout(tm);tm=setTimeout(step,st.k<0?gp41():ms41(ln(st.n)[st.k]))}}")
i=s.index("else if(a==='kl'){var au=AU[st.n],on=st.on;");j=s.index('\n',i);seg=s[i:j]
import re
seg2=re.sub(r"tm=setTimeout\(step,\{s:\d+,f:\d+\}\[S\.sp20\]\|\|\d+\)","tm=setTimeout(step,ms41(ln(st.n)[+v]))",seg)
if seg2==seg: sys.exit('kl pace')
s=s[:i]+seg2+s[j:]
# the button says the speed and how long the whole stotra takes
rep("T('Normal speed','మామూలు వేగం','सामान्य गति'))))+'</div></div>'}","T('Normal','మామూలు','सामान्य'))+' · '+Math.max(1,Math.round(W.ms41(S.sp20)/60000))+' '+T('min','ని.','मि.')))+'</div></div>'}")
# 3 pictures: fill the frame, faces kept (fy = middle of what matters, % from the top); pictures with many figures or a diagram stay whole
rep("""return '<div class="f35'+(sq?' sq':'')+'" data-cap="'""","""var k41=/(hc|nk|lk)\\/[a-z]*(\\d+)/.exec(a[0])||[],f41=k41[1]==='hc'&&/\\/d/.test(a[0])?37:((FY41[k41[1]]||{})[k41[2]]),w41=sq&&f41!==0&&!!k41[1];if(f41==null)f41=35;
 return '<div class="f35'+(sq?' sq':'')+(w41?' fl41':'')+'" data-cap="'""")
rep("""+(sq?";--bg:url('"+a[0]+"')":'')+'"><div class="f35-b">""","""+(sq?";--bg:url('"+a[0]+"')":'')+(w41?';--fy:'+f41/100:'')+'"><div class="f35-b">""")
rep("function pic(n,lz){var a=src35(n)","""var FY41={hc:{1:42,2:28,4:38,5:32,6:36,11:40,12:32,13:45,14:45,16:50,17:55,18:40,23:45,26:40,27:45,28:40,30:32,31:45,32:40,33:40,34:38,37:50,38:38,40:45},nk:{0:35,1:38,5:38,7:0,9:0,10:0,11:42,13:38,15:38,16:0,18:0,19:38,23:42,24:32,26:42,27:45,28:40,29:38,30:0,33:0,34:32,37:48,38:45,39:38,40:45,41:38,42:38},lk:{0:40}};
function pic(n,lz){var a=src35(n)""")
# names on the figures: moved up into the frame, hidden when their figure is out of it
rep("p.classList.toggle('sm38',ph<205);p.classList.toggle('xs38',ph<185)};","p.classList.toggle('sm38',ph<205);p.classList.toggle('xs38',ph<185);if(p.classList.contains('fl41')){var R=P.getBoundingClientRect();p.querySelectorAll('.f35-t').forEach(function(e){e.style.marginBottom='0px';e.style.visibility='';var r=e.getBoundingClientRect(),d=r.bottom-R.bottom+6;if(d>70||r.top<R.top)e.style.visibility='hidden';else if(d>0)e.style.marginBottom=d+'px'})}};")
css="""<style id="b641css">
#b20tp .f35.fl41 .f35-b{container-type:inline-size;display:block!important}
#b20tp .f35.fl41.sq .f35-b::before{display:none}
#b20tp .f35.fl41 .f35-i{position:absolute;left:0;width:100%;height:auto;aspect-ratio:var(--r);top:clamp(calc(100% - 100cqw / var(--r)),calc(50% - var(--fy)*100cqw/var(--r)),0px)}
#b20tp .f35.fl41.sq img.t35-i{-webkit-mask-image:none;mask-image:none;object-fit:cover}
</style>
"""
k=s.index('</head>');s=s[:k]+css+s[k:]
open(P,'w',encoding='utf8').write(s)
