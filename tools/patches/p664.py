#!/usr/bin/env python3
# Build 664 (27 Dec 2026): run on build 663. See p664.js.
import sys,os,json
P=sys.argv[1] if len(sys.argv)>1 else 'index-dev.html';H=os.path.dirname(os.path.abspath(__file__))
s=open(P,encoding='utf8').read()
def rep(a,b):
    global s
    if s.count(a)!=1: sys.exit('%d× %s'%(s.count(a),a[:140]))
    s=s.replace(a,b)
rep('var APPV=663,','var APPV=664,');rep("var APPRULESV='Build 663 · 27 Dec 2026'","var APPRULESV='Build 664 · 27 Dec 2026'")
rep("""'<button class="go63" '+(cur?'data-act="start"':'data-m56="l:'+k+'"')+'>▶ '+(fin?T('Learn more','ఇంకా నేర్చుకోండి','और सीखें'):T('Begin','మొదలు','शुरू करें'))+(cur?' · '+Y.mins()+' '+T('min','నిమి.','मिनट'):'')+'</button>'""",
"""(cur?'<button class="go63'+W.lbl64()[1]+'" data-act="start">'+W.lbl64()[0]+'</button>':'<button class="go63" data-m56="l:'+k+'">'+T('Learn this now','ఇప్పుడు ఇది నేర్చుకోండి','अब इसे सीखें')+'</button>')""")
css=open(H+'/p664.css',encoding='utf8').read().replace('\n','')
js=open(H+'/p664.js',encoding='utf8').read().replace('__CSS__',json.dumps(css,ensure_ascii=False))
k=s.rindex('</script>');s=s[:k]+js+'\n'+s[k:]
open(P,'w',encoding='utf8').write(s)
