"""Build 532 (Guru Dev): the lotus progress bar on the Parayanam screen (styled screens) can be
dragged or tapped to move through the whole chant. While dragging, a label shows where you will land
(part and verse); on release the chant jumps there and plays.
Usage: python3 tools/patches/p532.py index-dev.html"""
import sys
f = sys.argv[1]; s = open(f, encoding='utf-8').read()
def rep(a, b, n=1):
    global s
    c = s.count(a)
    if c != n: raise SystemExit('expected %d of %r, found %d' % (n, a[:90], c))
    s = s.replace(a, b)

rep("function fcStyDock(PP,dv,P,pg){var A='art/sty/';",
    "function fcStyDock(PP,dv,P,pg){var A='art/sty/';if(FCDRG)P=FCDRG.p;")
rep("(pg?'<div class=\"sty-pg\"><i></i>",
    "(pg?'<div class=\"sty-pg'+(FCDRG?' drg':'')+'\" role=\"slider\" aria-label=\"Move through the chant\" aria-valuenow=\"'+Math.round(P)+'\"><i></i>'+(FCDRG?'<b class=\"sty-pgl\" style=\"left:'+Math.min(82,Math.max(18,P))+'%\">'+FCDRG.l+'</b>':'')+'")

JS = r'''
/* b532: drag or tap the lotus bar to move through the whole chant */
var FCDRG=null;
function fcPgKey(p){var w=[1,1,1,1,6,1.4,1.4],t=0;w.forEach(function(x){t+=x});var x=Math.max(0,Math.min(99.99,p))/100*t,ci=0;while(ci<w.length-1&&x>=w[ci]){x-=w[ci];ci++}
 var sec=FCSECK[ci],ok=FCA.whole&&FCA.keys&&FCA.keys.length?FCA.keys:null,ks=Object.keys(FULL||{}).filter(function(k){return k.split(':')[0]===sec&&k.indexOf(':r')<0&&(!ok||ok.indexOf(k)>=0)});
 if(!ks.length){for(var d=1;d<w.length&&!ks.length;d++){var s2=FCSECK[ci+d]||FCSECK[ci-d];if(!s2)continue;sec=s2;ks=Object.keys(FULL||{}).filter(function(k){return k.split(':')[0]===s2&&k.indexOf(':r')<0&&(!ok||ok.indexOf(k)>=0)})}if(!ks.length)return null}
 var i=Math.min(ks.length-1,Math.floor(x/w[ci]*ks.length)),k=ks[i],ci2=FCSECK.indexOf(sec),n=k.split(':')[1];
 return {k:k,l:FCSECN[ci2]+(ks.length>1&&n?' · verse '+n:'')}}
function fcPgAt(ev,el){var r=el.getBoundingClientRect();return Math.max(0,Math.min(100,100*((ev.touches?ev.touches[0].clientX:ev.clientX)-r.left)/r.width))}
function fcPgSet(p){var q=fcPgKey(p);if(!q)return;FCDRG={p:p,k:q.k,l:q.l};var el=document.querySelector('.sty-pg');if(!el)return;el.classList.add('drg');var s=el.querySelector('s'),im=el.querySelector('img'),lb=el.querySelector('.sty-pgl');if(s)s.style.width=p+'%';if(im)im.style.left=p+'%';if(!lb){lb=document.createElement('b');lb.className='sty-pgl';el.appendChild(lb)}lb.style.left=Math.min(82,Math.max(18,p))+'%';lb.textContent=q.l}
document.addEventListener('pointerdown',function(ev){var el=ev.target.closest&&ev.target.closest('.sty-pg');if(!el||!(FCA.one&&FULL&&FCA.k))return;ev.preventDefault();ev.stopPropagation();
 fcPgSet(fcPgAt(ev,el));
 var mv=function(e){var g=document.querySelector('.sty-pg');if(g)fcPgSet(fcPgAt(e,g))},up=function(){removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);var d=FCDRG;FCDRG=null;if(d&&d.k){FCA.rb='';FCA.rp=0;FCA.hold=false;if(S.fcsc==='p')FCA.part=d.k.split(':')[0];fcOnePlay(d.k)}render()};
 addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',up)},true);
'''
rep("var FCSTT=0;\n", "var FCSTT=0;\n" + JS)

CSS = """
/* b532: draggable lotus bar */
.sty-pg{touch-action:none;cursor:pointer}
.sty-pg::before{content:'';position:absolute;left:-14px;right:-14px;top:-14px;bottom:-14px}
.sty-pg.drg img{transform:scale(1.25)}
.sty-pgl{position:absolute;bottom:26px;transform:translateX(-50%);white-space:nowrap;background:var(--acc,#1E3A8A);color:#fff;font:700 .78rem/1.2 system-ui,sans-serif;padding:5px 9px;border-radius:10px;box-shadow:0 3px 10px rgba(0,0,0,.25);pointer-events:none;z-index:3}
</style>"""
i = s.find('</style>')
s = s[:i] + CSS + s[i + len('</style>'):]
rep("var APPV=531", "var APPV=532")
open(f, 'w', encoding='utf-8').write(s)
print('ok')
