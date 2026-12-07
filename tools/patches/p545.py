# Build 545 (Guru Dev, owner): Next never cut, Next colour bright (no italics), Start button in the style colour,
# Quiet time tip slides up from the bottom (light card), Book hides Sound/PDF while chanting,
# Śrī Rāma Rāma Rāmeti repeats without "Īśvara uvāca".
import sys
p='index-dev.html';s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a)
    if c!=n: sys.exit('count %d for %r'%(c,a[:70]))
    s=s.replace(a,b)
rep('var APPV=544','var APPV=545')
# Next row outside the scrolling box (list + book) so it is never faded or cut
rep("'<div class=\"fnd-li'+(k===I.k?' cur':'')+'\">'+fcDCard(k,false)+'</div>'}).join('')+FNX+'</div>';",
    "'<div class=\"fnd-li'+(k===I.k?' cur':'')+'\">'+fcDCard(k,false)+'</div>'}).join('')+'</div>'+FNX;")
rep("FNX+'</div></div>';","'</div></div>'+FNX;")
# repeat of phala:27 starts after "Īśvara uvāca" (speech of Śrī Rāma starts ~3.17 s into the segment)
rep("try{fcEl.currentTime=FULL[bk][0]+0.02}catch(e){}render();return}",
    "try{fcEl.currentTime=FULL[bk][0]+(FCRSK[bk]||0.02)}catch(e){}render();return}")
rep("FCRPT={'v108:107':2,'v108:108':2,'phala:27':3,'phala:32':2};",
    "FCRPT={'v108:107':2,'v108:108':2,'phala:27':3,'phala:32':2};/* b545: on a repeat, skip the speaker line (Īśvara uvāca) */var FCRSK={'phala:27':3.05};")
# word highlight on repeats: lay words from after the speaker line
rep("if(FCA.one&&FULL&&FULL[k]){var fb=FULL[k];s0=fb[0]+0.03;",
    "if(FCA.one&&FULL&&FULL[k]){var fb=FULL[k];s0=fb[0]+((FCA.rp||0)>0&&FCRSK[k]?FCRSK[k]:0.03);")
# Quiet time text a little simpler
rep("d.innerHTML='<b>🌙 Quiet time</b><span>For no calls or messages, turn on <b>Do Not Disturb</b>: swipe down from the top-right corner → Focus → Do Not Disturb.</span><div><button data-qt=\"ok\">OK</button><button data-qt=\"x\">Don’t show again</button></div>';d.className='on';setTimeout(function(){if(d)d.className=''},15000)}",
    "d.innerHTML='<i>🌙</i><b>Quiet time</b><span>Turn on <b>Do Not Disturb</b> so no calls or messages break your chanting.</span><small>Swipe down from the top-right corner → Focus → Do Not Disturb</small><div><button data-qt=\"ok\">🙏 Got it</button><button data-qt=\"x\">Don’t show again</button></div>';requestAnimationFrame(function(){d.className='on'});setTimeout(function(){if(d)d.className=''},15000)}")
css="""/* b545 */
.fnd .fnd-nxv,.fnd.sty .sty-nxv{color:#e8590c!important;font-style:normal!important;font-weight:800}
.fnd.sty .sty-nxt{background:var(--rb)!important;color:var(--rbfg)!important}
.fnd .fcst-b{background:var(--acc,#8a1c1c)!important;color:#fff!important;border:2px solid rgba(255,255,255,.55)!important;border-radius:14px!important;box-shadow:0 3px 10px rgba(0,0,0,.22)!important}
.fnd.sty .fcst-b{background:var(--rb)!important;color:var(--rbfg)!important;border-color:var(--rbfg)!important}
.fnd .fcst-b i,.fnd .fcst-b small{color:inherit!important}
.fnd>.fnd-st>.fco-nx,.fnd .fco-nx{flex:none;margin:6px 4px 4px;opacity:1}
.fnd .fnd-st>.fnd-pk:last-child{padding-bottom:10px}
.fnd-bk.fco .fnd-bkt{display:none}
#qttip{display:block!important;position:fixed;left:12px;right:12px;bottom:calc(env(safe-area-inset-bottom,0px) + 14px);top:auto!important;max-width:480px;margin:0 auto;z-index:95;background:#fffaf0;color:#3a2a18;border:2px solid #e0b64a;border-radius:22px;padding:16px 16px 14px;box-shadow:0 -6px 30px rgba(0,0,0,.25);font-size:.92rem;line-height:1.4;text-align:center;transform:translateY(130%);opacity:0;visibility:hidden;transition:transform .45s cubic-bezier(.2,.9,.3,1.15),opacity .3s,visibility 0s .45s}
#qttip.on{transform:none;opacity:1;visibility:visible;transition:transform .45s cubic-bezier(.2,.9,.3,1.15),opacity .3s,visibility 0s}
#qttip>i{display:flex;align-items:center;justify-content:center;width:44px;height:44px;margin:-38px auto 6px;border-radius:50%;background:#1f2b5e;border:2px solid #e0b64a;font-style:normal;font-size:1.3rem}
#qttip>b{display:block;color:#8a1c1c;font-size:1.05rem;margin-bottom:4px}
#qttip span{display:block}#qttip span b{color:#3a2a18}
#qttip small{display:block;margin-top:6px;color:#7a6a52;font-size:.8rem}
#qttip div{display:flex;flex-direction:column;gap:4px;margin-top:12px}
#qttip button{border:0;border-radius:12px;padding:11px;font:inherit;font-weight:800;background:linear-gradient(#f3c94e,#e0a92a);color:#3a2a18}
#qttip button+button{background:none;color:#7a6a52;font-weight:600;padding:6px}
"""
i=s.index('</style>');s=s[:i]+css+s[i:]
open(p,'w',encoding='utf-8').write(s);print('ok')
# (applied after: #qttip.on gets !important light colours so the old dark rule doesn't win)
