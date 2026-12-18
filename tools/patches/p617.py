#!/usr/bin/env python3
# Build 617 (18 Dec 2026, night): one box like Gemini's (choice), practice verse box tidied. See p617.js.
import sys
P = sys.argv[1] if len(sys.argv) > 1 else 'index-dev.html'
s = open(P, encoding='utf8').read()
if "var APPV=616," not in s: sys.exit('APPV 616 not found')
def rep(a, b, n=1):
    global s
    c = s.count(a)
    if c != n: sys.exit('%d× (wanted %d): %s' % (c, n, a[:90]))
    s = s.replace(a, b)
rep("var APPV=616,", "var APPV=617,")
rep("de.toggleAttribute('data-b14ra',!raOld());if(raOld())return;", "de.toggleAttribute('data-b14ra',!raOld());if(raOld())return;if(window.b17Fill){b17Fill();return}")
# the box is drawn once Learning now has its final width
rep("e.style.setProperty('margin-right',g,'important')})};", "e.style.setProperty('margin-right',g,'important')});try{if(window.b17Box)b17Box()}catch(e){console.log(e)}};")
rep("+(window.b16Set?b16Set():'')+'</div>'", "+(window.b16Set?b16Set():'')+'</div>'+(window.b17Set?b17Set():'')")
rep("p=document.querySelector('#app .gx5');if(!d)return;", "p=document.querySelector('#app .bx17')||document.querySelector('#app .gx5');if(!d)return;")
# b614 switched the blur off: on your turn the text said Hidden but could be read
rep(" Z+R+'>.hid{filter:none}'+\n", "")
e = s.rindex('</script>\n</body>')
s = s[:e] + "/* ===== b617 ===== */\n" + open('tools/patches/p617.js', encoding='utf8').read() + "\n" + s[e:]
open(P, 'w', encoding='utf8').write(s); print('ok')
