#!/usr/bin/env python3
# Build 564 (owner): अ language icon on every practice/revision screen, not only the new practice screen:
# old-style practice (.gtop), Listen to all (.plsh .row) and the verse page (.o2h). Added after every render (lgiFix);
# their script-tab rows are hidden, same as the new screen.
import sys
P = sys.argv[1] if len(sys.argv) > 1 else 'index-dev.html'
s = open(P, encoding='utf8').read()
def rep(old, new, n=1):
    global s
    c = s.count(old)
    if c != n: sys.exit('expected %d, found %d: %r' % (n, c, old[:80]))
    s = s.replace(old, new)
JS = r"""
/* b564: अ on every verse screen */
function lgiFix(){try{[].forEach.call(document.querySelectorAll('#app .rpsheet .gtop,#app .rpsheet.plsh:not(.pl1)>.row,#app .own2 .o2h'),function(h){if(h.querySelector('.lgi'))return;var b=document.createElement('button');b.className='g4-ib lgi lgi2';b.setAttribute('data-act','pl1lang');b.setAttribute('aria-label','Language');b.textContent='अ';
 var x=h.querySelector('[data-act=gstop],[data-act=rpclose],[data-act=plclose],.chip:last-child');if(h.classList.contains('o2h')){var t=h.querySelector('.o2t');if(t&&t.nextSibling)h.insertBefore(b,t.nextSibling);else h.appendChild(b)}else if(x)h.insertBefore(b,x);else h.appendChild(b)})}catch(e){}}
if(!PVW){var _rnd564=render;render=function(){var r=_rnd564.apply(this,arguments);lgiFix();return r}}
"""
rep("function b492(a,v){", JS + "function b492(a,v){")
css = ("/* b564 */ .lgi2{width:38px!important;height:38px!important;font-size:1rem!important;flex:none;margin:0 6px}"
 "html body .rpsheet.osc .rdsel,html body .rpsheet.plsh .rdsel,html body .own2 .rdsel,html body .rpsheet .gtop~* .rdsel{display:none!important}"
 "\n/* b563 */")
rep("/* b563 */", css)
rep("var APPV=563,", "var APPV=564,")
open(P, 'w', encoding='utf8').write(s); print('ok')
