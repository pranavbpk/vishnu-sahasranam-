#!/usr/bin/env python3
"""Build 687: python3 tools/patches/p687.py  (on build 686, once)
1. Home picture 'As in Narayana time' stood to the right on iPhone: Safari works out translateX(-50%) in a running
   animation before the picture has a width. No percent move any more; the whole figure is shown, with a small slow breath,
   and the sky ends above the gold border.
2. Hands-free player: the two bottom buttons and the language button follow a change of language."""
import os
RT=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../..');p=RT+'/index-dev.html';s=open(p,encoding='utf8').read()
def r(a,b,n=1):
    global s;c=s.count(a);assert c==n,(c,a[:90]);s=s.replace(a,b)
r('APPV=686','APPV=687')
r('.nv86{position:absolute;inset:0;overflow:hidden;pointer-events:none}','.nv86{position:absolute;inset:0 0 21px;overflow:hidden;pointer-events:none;isolation:isolate}')
r('.nv86 .nr{position:absolute;left:50%;top:0;width:auto;height:134%;max-width:none;transform:translateX(-50%);transform-origin:50% 26%;animation:nv86 38s ease-in-out infinite alternate}@keyframes nv86{0%,18%{transform:translateX(-50%) scale(1)}70%,100%{transform:translateX(-50%) scale(1.42)}}',
  '.nv86 .nr{position:absolute;left:-50%;top:14%;width:200%;height:88%;max-width:none;object-fit:contain;object-position:50% 50%;transform-origin:50% 40%;animation:nv87 30s ease-in-out infinite alternate}@keyframes nv87{from{transform:scale(1)}to{transform:scale(1.06)}}')
r("FCSC=c;S.fcscr=c;FCLG={}}catch(e){}sv()};","FCSC=c;S.fcscr=c;FCLG={}}catch(e){}sv();var o=$('#pl86');if(o){var g=function(q,t){var x=$(q,o);if(x)x.textContent=t};g('[data-m86=pls]','☰ '+T('My list','నా జాబితా','मेरी सूची'));g('[data-m86=stop]','■ '+T('Stop here','ఇక్కడ ఆపు','यहीं रोकें'));g('[data-m67=lang]',{en:'EN',te:'తె',hi:'हि'}[S.lang||'en'])}};")
open(p,'w',encoding='utf8').write(s);print('ok')
