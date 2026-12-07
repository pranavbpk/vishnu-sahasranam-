# Build 543 (Guru Dev): Parayanam always ends on the "Parayanam complete" screen,
# even when the chant was started from the full chant text; Close goes back to
# the tab you came from (not Part 7 of the full chant).
import re,sys
p='index-dev.html';s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a)
    if c!=n: sys.exit('count %d for %r'%(c,a[:60]))
    s=s.replace(a,b)
rep('var APPV=542','var APPV=543')
# 1. done screen wins over the reading view
rep("function fcWholeBtn(cur){if(NEWORG()&&!FCRD){","function fcWholeBtn(cur){if(NEWORG()&&FCDONE)return fcDoneScr();if(NEWORG()&&!FCRD){")
# 2. remember the tab before opening the Parayanam / full chant
rep("else if(a==='fcread2'){FCRD=true;","else if(a==='fcread2'){if(HT!=='lib'||LP!=='fc')FCFROM=HT;FCRD=true;")
rep("else if(a==='paray'){FCRD=false;","else if(a==='paray'){if(HT!=='lib'||LP!=='fc')FCFROM=HT;FCRD=false;")
rep("var FCORIG='';","var FCORIG='',FCFROM='';")
# 3. Close: back to where you came from
rep("else if(a==='fcdonex'){FCDONE=false;FCNC=false;render()}",
    "else if(a==='fcdonex'){FCDONE=false;FCNC=false;FCRD=false;FCMENU=false;FCDS='';FCPDN=null;LP='';LPBACK='';view='home';HT=FCFROM||'today';FCFROM='';render(1);scrollTo(0,0)}")
open(p,'w',encoding='utf-8').write(s);print('ok')
