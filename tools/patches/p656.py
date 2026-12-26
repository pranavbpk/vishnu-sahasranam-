#!/usr/bin/env python3
# Build 656 (26 Dec 2026): run on build 655. Homes 9+, 23+, 26+: owner's list of 22 points, and the galaxy picture. See p656.js.
import sys,os,json
P=sys.argv[1] if len(sys.argv)>1 else 'index-dev.html';H=os.path.dirname(os.path.abspath(__file__))
s=open(P,encoding='utf8').read()
def rep(a,b,n=1):
    global s
    if s.count(a)!=n: sys.exit('%d× (wanted %d) %s'%(s.count(a),n,a[:140]))
    s=s.replace(a,b)
rep('var APPV=655,','var APPV=656,');rep("var APPRULESV='Build 655 · 25 Dec 2026'","var APPRULESV='Build 656 · 26 Dec 2026'")
rep(" function top(){var x=null,nm='';try{x=S.tdnOff?null:tdnPick()}catch(e){}if(x)nm="," function top(){if(W.tp56)return W.tp56(opt('t'));var x=null,nm='';try{x=S.tdnOff?null:tdnPick()}catch(e){}if(x)nm=")
rep("function prac(m){if(m==='off')return '';","function prac(m){if(W.pr56)return W.pr56(m);if(m==='off')return '';")
rep("prac(opt('p'))+sadh())","prac(opt('p'))+(W.sd56?W.sd56(sadh()):sadh()))")
rep("d27:{s:'sq',t:'peacock'","d27:{s:'sq',t:'galaxy'")
rep("c('t','sunrise',T('Sunrise','ఉదయం','सूर्योदय')))","c('t','sunrise',T('Sunrise','ఉదయం','सूर्योदय'))+c('t','galaxy',T('Galaxy','నక్షత్రాలు','आकाशगंगा')))")
# the one-line meanings belong to the Sahasranamam only: other stotras showed the line of the verse with the same number
rep("pl=on&&!OLP.pz;return OL[n]?","pl=on&&!OLP.pz;return OL[n]&&!st31On()?")
rep("if(S.b94mean!=='h'||!OL[n]||!M[n])","if(S.b94mean!=='h'||!OL[n]||st31On()||!M[n])")
js=open(H+'/p656.js',encoding='utf8').read().replace('__D56__',json.dumps(json.load(open(H+'/p656-dd.json',encoding='utf8')),ensure_ascii=False)).replace('__CSS__',json.dumps(open(H+'/p656.css',encoding='utf8').read().replace('\n',''),ensure_ascii=False))
k=s.rindex('</script>');s=s[:k]+'\n'+js+'\n'+s[k:]
open(P,'w',encoding='utf8').write(s)
