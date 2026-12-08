#!/usr/bin/env python3
# Build 561 (owner, voice 8 Dec 2026): live preview inside Language & display.
# A small window (the app itself in an iframe, ?#pv=today|verse|lib, read-only) shows Today / a verse / Learn with the
# current settings and refreshes when a setting changes. Preview copy never saves, never plays sound.
import sys
P = sys.argv[1] if len(sys.argv) > 1 else 'index-dev.html'
s = open(P, encoding='utf8').read()
def rep(old, new, n=1):
    global s
    c = s.count(old)
    if c != n: sys.exit('expected %d, found %d: %r' % (n, c, old[:80]))
    s = s.replace(old, new)
rep("/* b494: the app's name lives ONLY here.",
    "/* b561: preview copy inside settings (iframe): never saves, never plays */\n"
    "var PVW=(function(){try{return window!==window.top&&/[#&]pv=/.test(location.hash)}catch(e){return false}})();\n"
    "if(PVW){try{HTMLMediaElement.prototype.play=function(){return Promise.resolve()};document.documentElement.classList.add('pvw')}catch(e){}}\n"
    "/* b494: the app's name lives ONLY here.")
rep("function sv(){try{localStorage.setItem('sp2',JSON.stringify(S))}catch(e){}}",
    "function sv(){if(PVW)return;try{localStorage.setItem('sp2',JSON.stringify(S))}catch(e){}}")
rep("function pshSync(force){", "function pshSync(force){if(PVW)return;")
JS = r"""
/* b561: live preview window in Language & display */
var PVO=(function(){try{return localStorage.getItem('sg_pvo')!=='0'}catch(e){return true}})(),PVT='today',PVK='',PVI=null;
function pvOn(){return !PVW&&view==='home'&&HT==='me'&&HMS==='set'&&!OWNP}
function pvSrc(){return location.pathname+'?pv='+Date.now()+'#pv='+PVT}
function pvTick(){var on=pvOn(),box=document.getElementById('pvbox');
 if(!on){if(box)box.parentNode.removeChild(box);PVK='';return}
 if(!box){box=document.createElement('div');box.id='pvbox';document.body.appendChild(box);PVK=''}
 box.className=PVO?'on':'';
 if(!PVO){if(!box.querySelector('.pv-pill'))box.innerHTML='<button class="pv-pill" data-pv="open">👁 Preview</button>';return}
 if(!box.querySelector('iframe')){box.innerHTML='<div class="pv-h"><b>👁 Preview</b><span class="pv-t">'+[['today','Today'],['verse','Verse'],['prac','Revise'],['lib','Learn']].map(function(x){return '<button data-pv="'+x[0]+'" aria-pressed="'+(PVT===x[0])+'">'+x[1]+'</button>'}).join('')+'</span><button class="pv-x" data-pv="close" aria-label="Hide preview">✕</button></div><div class="pv-f"><iframe title="Preview" tabindex="-1"></iframe><i class="pv-ld">Updating…</i></div>';PVK=''}
 var k=JSON.stringify(S)+PVT;if(k!==PVK){PVK=k;clearTimeout(PVI);PVI=setTimeout(function(){var f=box.querySelector('iframe');if(!f)return;box.classList.add('ld');f.onload=function(){setTimeout(function(){box.classList.remove('ld')},700)};f.src=pvSrc()},350)}}
if(!PVW){setInterval(pvTick,600);document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('#pvbox [data-pv]');if(!b)return;var v=b.getAttribute('data-pv');
 if(v==='open'||v==='close'){PVO=v==='open';try{localStorage.setItem('sg_pvo',PVO?'1':'0')}catch(x){}var bx=document.getElementById('pvbox');if(bx)bx.innerHTML='';PVK='';pvTick();return}
 PVT=v;[].forEach.call(document.querySelectorAll('#pvbox .pv-t button'),function(x){x.setAttribute('aria-pressed',x.getAttribute('data-pv')===v)});pvTick()})}
if(PVW)window.addEventListener('load',function(){setTimeout(function(){try{var t=(location.hash.match(/pv=(\w+)/)||[])[1]||'today';OWNP=null;HMS='';panel='';RDOPEN=false;
 if(t==='verse'){var n=(S.learned||[]).slice(-1)[0]||1,i=vIdx(n);if(i<0)i=0;LST=[{i:i}];vi=0;tab='say';view='verse'}else{view='home';HT=t==='lib'||t==='prac'?t:'today'}render(1);scrollTo(0,0)}catch(e){}},400)});
"""
rep("function b492(a,v){", JS + "function b492(a,v){")
css = ("/* b561 */ html.pvw body{pointer-events:none!important}html.pvw #qttip,html.pvw .topmsg,html.pvw #tmsg,html.pvw .spk,html.pvw #fcsl,html.pvw #npbar,html.pvw #swfl{display:none!important}"
 "#pvbox{position:fixed;right:10px;bottom:calc(84px + env(safe-area-inset-bottom,0px));z-index:70}"
 "#pvbox .pv-pill{border:2px solid #e0b64a;background:#fffaf0;color:#1f2b5e;font:inherit;font-weight:800;font-size:.88rem;border-radius:999px;padding:9px 14px;box-shadow:0 6px 16px rgba(0,0,0,.22)}"
 "#pvbox.on{width:196px;background:#fffaf0;border:2px solid #e0b64a;border-radius:16px;box-shadow:0 10px 28px rgba(0,0,0,.3);overflow:hidden}"
 "#pvbox .pv-h{display:flex;flex-wrap:wrap;align-items:center;gap:4px;padding:5px 6px;background:#1f2b5e;color:#fff}#pvbox .pv-h b{font-size:.78rem;flex:1}"
 "#pvbox .pv-x{border:0;background:none;color:#fff;font-size:.9rem;padding:0 4px}#pvbox .pv-t{display:flex;gap:3px;width:100%;order:3}"
 "#pvbox .pv-t button{flex:1;border:1px solid rgba(255,255,255,.4);background:none;color:#fff;border-radius:8px;font:inherit;font-size:.64rem;padding:3px 0}#pvbox .pv-t button[aria-pressed=true]{background:#e0b64a;color:#1f2b5e;font-weight:800;border-color:#e0b64a}"
 "#pvbox .pv-f{position:relative;width:196px;height:370px;overflow:hidden;background:#fbf6ec}"
 "#pvbox iframe{position:absolute;left:0;top:0;width:393px;height:760px;border:0;transform:scale(.4987);transform-origin:0 0;pointer-events:none}"
 "#pvbox .pv-ld{position:absolute;inset:auto 0 0 0;text-align:center;font-style:normal;font-size:.7rem;background:rgba(31,43,94,.85);color:#fff;padding:3px;opacity:0;transition:opacity .2s}#pvbox.ld .pv-ld{opacity:1}"
 "html body .spk{left:12px!important;transform:none!important}"
 "\n/* b560 */")
rep("/* b560 */", css)
rep("var APPV=560,", "var APPV=561,")
open(P, 'w', encoding='utf8').write(s); print('ok')
