#!/usr/bin/env python3
"""Build 695: python3 tools/patches/p695/build.py  (starts from build 687 in git, so it can be run again)"""
import os,subprocess
H=os.path.dirname(os.path.abspath(__file__));RT=os.path.abspath(H+'/../../..')
s=subprocess.run(['git','-C',RT,'show',os.environ.get('BASE688','4d3a586')+':index-dev.html'],capture_output=True,check=True).stdout.decode()
def r(a,b,n=1):
    global s;c=s.count(a);assert c==n,(c,a[:90]);s=s.replace(a,b)
r('APPV=687','APPV=695')
r("var na=W.navA68;W.navA68=function(e){if(TC){var r=pick(e);","W.pick86=pick;var na=W.navA68;W.navA68=function(e){if(TC){var r=W.pk88?W.pk88(e):pick(e);")
r("if(w.c!==undefined){var c=$('.cn b',x);","if(W.cw88&&W.cw88(o,w.on))fit(o);if(w.c!==undefined){var c=$('.cn b',x);")
r(" var LI='';\n function up(force){","""
 /* b692: the verses around the one that plays, for the flowing page */
 W.nb86=function(a,b){var n=now();if(!n)return [];var q=n.q,o=[],j,i,w;if(q.k==='f'){var c=fk(n.a.a.currentTime||0),K=W.fk86;if(!c)return [];i=K.indexOf(c);for(j=i+a;j<=i+b;j++)if(K[j]){w=fcw(K[j][0]);o.push({id:K[j][0],c:j===i,l:w.l,r:w.r,m:w.m})}}
  else if(q.k==='v'||q.k==='d'){for(j=a;j<=b;j++){i=q.k==='v'?q.n+j:q.p+j;if(q.k==='v'?i<1||i>108:i<0||i>7)continue;w=q.k==='v'?vw(i):dw(i);o.push({id:q.k+i,c:!j,l:w.l,r:w.r,m:w.m})}}
  else if(/^c_/.test(q.k)){var cw=words(n),L=q.rc?q.pp:n.a.q.slice(n.g.s,n.g.e).map(function(z){return z.pg}),p=+cw.id.slice(q.k.length);if(!q.rc)p=n.a.i-n.g.s;for(j=p+a;j<=p+b;j++)if(L[j])o.push({id:q.k+j,c:j===p,l:scr(L[j].te,L[j].sa),r:loud(L[j].te),m:L[j].m?L[j].m[li()]||L[j].m[0]:''})}
  return o};
 var LI='';
 function up(force){""")
r(" W.b686.open=open86;"," W.b686.open=open86;W.b686.up=up;")
r("SX=[['Flowers and what comes f","""SX=[['First screen: try it as a new person','మొదటి తెర: కొత్తవారిలా చూడండి','पहली स्क्रीन: नए व्यक्ति की तरह देखें','data-m86="f9:try"','first screen new person welcome question start what brings you here'],['Previous Daily sadhana: on or off','ఇంతకు ముందు నిత్య సాధన: ఆన్, ఆఫ్','पहले वाली नित्य साधना: चालू, बंद','data-m86="s8:sv"','old previous before daily sadhana coloured rows switch'],['Words while chanting','పఠిస్తున్నప్పుడు మాటలు','पाठ के समय शब्द','data-m86="s8:cw"','words text letters line verse kavacham chalisa hands-free player read aloud hide పదాలు शब्द'],['Words in Nārāyaṇa time (hands-free)','నారాయణ సమయంలో మాటలు','नारायण समय के शब्द','data-m86="s8:nw"','words text narayana time'],['Daily sadhana: garlands, list, small pictures, names','నిత్య సాధన: పూలమాలలు, జాబితా, చిత్రాలు, పేర్లు','नित्य साधना: पुष्पमालाएँ, सूची, चित्र, नाम','data-m86="s8:sv"','sadhana view thumbnail list box morning evening colour'],['Today: size of the boxes, light','ఈరోజు: పెట్టెల సైజు, వెలుగు','आज: बक्सों का आकार, प्रकाश','data-m86="s8:tv"','today box size small big list light evening picture'],['Top of Home','హోమ్ పై భాగం','होम का ऊपरी भाग','data-m86="s8:top"','search bar heart calm home top header'],['Flowers and what comes f""")
# what is ticked in the plan is not played again by Start all
r("if(a[key(it)])return 1;if(/^c_/.test(k)","if(a[key(it)])return 1;var p9=K9.items().filter(function(z){return z.id===({f:'v',v:'l'}[k]||k)&&!z.own})[0];if(p9&&K9.cf(p9.id).on&&K9.dn(p9,sl))return 1;if(/^c_/.test(k)")
r("W.b686.inf=inf;","W.b686.mn92=function(sl){return lst(sl).filter(function(x){return !dn(x,sl)}).length};W.b686.inf=inf;")
# the headings of All settings count from the first old entry
r("var x=SX[i];return '<button class=\"ln68\" '","var x=SX[i+Math.max(0,SX.findIndex(function(z){return /^Flowers and what comes/.test(z[0])}))];return '<button class=\"ln68\" '")
i=s.rindex('</body>');s=s[:i]+'<style id="b688css">\n'+open(H+'/c.css').read()+'</style>\n<script>\n'+open(H+'/a.js').read()+'\n</script>\n<script>\n'+open(H+'/f.js').read()+'\n</script>\n<script>\n'+open(H+'/g.js').read()+'\n</script>\n'+s[i:]
open(RT+'/index-dev.html','w').write(s);print('ok',len(s))
