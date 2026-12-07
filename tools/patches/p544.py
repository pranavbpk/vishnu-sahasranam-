# Build 544 (Guru Dev, owner by voice): Parayanam screen
# 1 All verses / Book: the current verse grows to use the empty space under "Next"
# 2 "Next" verse in its own colour (calm blue) so it doesn't look like the current verse
# 3 Start button stands out (bold, tinted pill)
# 4 Verse only: each word lights up as it is chanted (not the whole line)
import sys
p='index-dev.html';s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a)
    if c!=n: sys.exit('count %d for %r'%(c,a[:70]))
    s=s.replace(a,b)
rep('var APPV=543','var APPV=544')
# 1 grow current verse in list/book
rep("function fcFitCur(){var sc=document.querySelector('.fnd-ls,.fnd-bk');if(!sc)return;var it=sc.querySelector('.fnd-li.cur')||sc.querySelector('.fnd-bv.cur');if(!it)return;it.style.removeProperty('--fzc');var H=sc.clientHeight-24,z=1;for(var i=0;i<8&&it.offsetHeight>H&&z>0.55;i++){z-=0.07;it.style.setProperty('--fzc',z.toFixed(2))}}",
"function fcFitCur(){var sc=document.querySelector('.fnd-ls,.fnd-bk');if(!sc)return;var it=sc.querySelector('.fnd-li.cur')||sc.querySelector('.fnd-bv.cur');if(!it)return;it.style.removeProperty('--fzc');var H=sc.clientHeight-24,z=1;for(var i=0;i<8&&it.offsetHeight>H&&z>0.55;i++){z-=0.07;it.style.setProperty('--fzc',z.toFixed(2))}"
"/* b544: grow into the empty space below Next (only while it is the one verse on screen) */if(z>=1){var nx=sc.parentNode&&sc.parentNode.querySelector('.fco-nx,.sty-nxt'),nh=nx?(nx.closest('.fnd-pk')||nx).offsetHeight+10:0,sib=Array.prototype.filter.call(sc.querySelectorAll('.fnd-li,.fnd-bv'),function(x){return x!==it&&x.offsetHeight>0}).length,H2=sc.clientHeight-24-(sc.contains(nx)?nh:0);if(!sib){for(var j=0;j<12;j++){var z2=z+0.06;it.style.setProperty('--fzc',z2.toFixed(2));if(it.offsetHeight>H2||z2>1.7){it.style.setProperty('--fzc',z.toFixed(2));break}z=z2}}}}")
# 2 next verse colour (non-style screens)
rep("'↓ '+fcGhost(fcNb(I.k,1)).replace(/<[^>]+>/g,'')","'<span class=\"fnd-nxv\">↓ '+fcGhost(fcNb(I.k,1)).replace(/<[^>]+>/g,'')+'</span>'",2)
# 4 word highlight in Verse only
rep("if(el.closest('.ly-2'))Array.prototype.forEach.call(Ls,",
"if(fcSW(el,k,on,W,Ls))return;if(el.closest('.ly-2'))Array.prototype.forEach.call(Ls,")
rep("var FCHLW=null;",r"""var FCHLW=null;
/* b544: Verse only → split each script line into words and light the word being chanted.
   Timing: each script line takes the time of its dash lines; words share it by letter count. */
function fcSW(el,k,on,W,Ls){if(S.fcclean==='g'||(S.fcshow||'both')!=='scr'||!el.closest('.fnd'))return false;var SL=el.querySelectorAll('.fc2t>div');if(!SL.length)return false;
 Array.prototype.forEach.call(SL,function(d){d.classList.remove('lnon');if(d.querySelector('.fsw'))return;var tw=document.createTreeWalker(d,NodeFilter.SHOW_TEXT),ns=[],n;while(n=tw.nextNode())ns.push(n);ns.forEach(function(t){var parts=t.nodeValue.split(/(\s+)/);if(parts.length<2&&!/\S/.test(t.nodeValue))return;var f=document.createDocumentFragment();parts.forEach(function(x){if(!x)return;if(/^\s+$/.test(x)||/^[।॥|0-9०-९౦-౯.]+$/.test(x)){f.appendChild(document.createTextNode(x));return}var sp=document.createElement('span');sp.className='fsw';sp.textContent=x;f.appendChild(sp)});t.parentNode.replaceChild(f,t)})});
 var nS=SL.length,nL=Ls.length,t=fcEl.currentTime,cur=null;
 Array.prototype.forEach.call(SL,function(d,li){var ws=W.filter(function(w){return Math.min(nS-1,Math.floor(w.l*nS/nL))===li});var sw=d.querySelectorAll('.fsw');if(!ws.length||!sw.length)return;var a=ws[0].a,b=ws[ws.length-1].b,tot=0,wt=[];Array.prototype.forEach.call(sw,function(x){var c=x.textContent.replace(/[ऀ-ः़्॑-॔ఀ-ః్\s\-ःं]/g,'').length||1;wt.push(c);tot+=c});var q=a;Array.prototype.forEach.call(sw,function(x,i){var e=q+(b-a)*wt[i]/tot;if(on&&t>=q-0.05&&t<e)cur=x;q=e})});
 el.querySelectorAll('.fsw.fswon').forEach(function(x){if(x!==cur)x.classList.remove('fswon')});if(cur&&!cur.classList.contains('fswon')){cur.classList.add('fswon');if(FCHLW!==cur){FCHLW=cur;fcFollowWord()}}return true}""")
rep("function fcFollowWord(){var sc=document.querySelector('.fnd-ls,.fnd-bk'),w=sc&&sc.querySelector('.fwon');",
    "function fcFollowWord(){var sc=document.querySelector('.fnd-ls,.fnd-bk'),w=sc&&(sc.querySelector('.fswon')||sc.querySelector('.fwon'));")
# CSS (append at end of first style block)
css=""".fnd .fsw{border-radius:6px;transition:background .15s}
.fnd .fsw.fswon{background:var(--hl,#ffd76a);color:var(--hlt,#3a2a18);box-shadow:0 0 0 3px var(--hl,#ffd76a)}
.fnd.ly-4 .fsw.fswon{background:none;box-shadow:none;color:#ffcf5a;text-shadow:0 0 14px rgba(255,190,70,.85)}
.fnd .fnd-nxv{color:#2f5d8a;font-style:italic}
.fnd.sty .sty-nxv{color:#2f5d8a!important;font-style:italic}
.fnd.sty .sty-nxt{background:#2f5d8a!important;color:#fff!important}
.fnd .fcst-b{font-weight:800;background:color-mix(in srgb,var(--acc,#b5651d) 16%,#fff)!important;border:2px solid var(--acc,#b5651d)!important;color:var(--acc,#b5651d)!important;border-radius:14px!important;box-shadow:0 2px 6px rgba(0,0,0,.12)}
.fnd .fcst-b i{font-weight:900;font-size:1.25rem}
.fnd .fcst-b small{font-weight:800;font-size:.66rem}
"""
i=s.index('</style>');s=s[:i]+css+s[i:]
open(p,'w',encoding='utf-8').write(s);print('ok')
