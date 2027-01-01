#!/usr/bin/env python3
"""Build 691: python3 tools/patches/p691/build.py  (starts from build 687 in git, so it can be run again)"""
import os,subprocess
H=os.path.dirname(os.path.abspath(__file__));RT=os.path.abspath(H+'/../../..')
s=subprocess.run(['git','-C',RT,'show',os.environ.get('BASE688','4d3a586')+':index-dev.html'],capture_output=True,check=True).stdout.decode()
def r(a,b,n=1):
    global s;c=s.count(a);assert c==n,(c,a[:90]);s=s.replace(a,b)
r('APPV=687','APPV=691')
r("var na=W.navA68;W.navA68=function(e){if(TC){var r=pick(e);","W.pick86=pick;var na=W.navA68;W.navA68=function(e){if(TC){var r=W.pk88?W.pk88(e):pick(e);")
r("if(w.c!==undefined){var c=$('.cn b',x);","if(W.cw88&&W.cw88(o,w.on))fit(o);if(w.c!==undefined){var c=$('.cn b',x);")
r(" W.b686.open=open86;"," W.b686.open=open86;W.b686.up=up;")
r("SX=[['Flowers and what comes f","""SX=[['Words while chanting','పఠిస్తున్నప్పుడు మాటలు','पाठ के समय शब्द','data-m86="s8:cw"','words text letters line verse kavacham chalisa hands-free player read aloud hide పదాలు शब्द'],['Words in Nārāyaṇa time (hands-free)','నారాయణ సమయంలో మాటలు','नारायण समय के शब्द','data-m86="s8:nw"','words text narayana time'],['Daily sadhana: garlands, list, small pictures, names','నిత్య సాధన: పూలమాలలు, జాబితా, చిత్రాలు, పేర్లు','नित्य साधना: पुष्पमालाएँ, सूची, चित्र, नाम','data-m86="s8:sv"','sadhana view thumbnail list box morning evening colour'],['Today: size of the boxes, light','ఈరోజు: పెట్టెల సైజు, వెలుగు','आज: बक्सों का आकार, प्रकाश','data-m86="s8:tv"','today box size small big list light evening picture'],['Top of Home','హోమ్ పై భాగం','होम का ऊपरी भाग','data-m86="s8:top"','search bar heart calm home top header'],['Flowers and what comes f""")
i=s.rindex('</body>');s=s[:i]+'<style id="b688css">\n'+open(H+'/c.css').read()+'</style>\n<script>\n'+open(H+'/a.js').read()+'\n</script>\n'+s[i:]
open(RT+'/index-dev.html','w').write(s);print('ok',len(s))
