#!/usr/bin/env python3
# Build 634 (23 Dec 2026): see p634.js. Usage: python3 tools/patches/p634.py index-dev.html
import sys,os
P=sys.argv[1] if len(sys.argv)>1 else 'index-dev.html'
s=open(P,encoding='utf8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a)
    if c!=n: sys.exit('%d× (wanted %d): %s'%(c,n,a[:160]))
    s=s.replace(a,b)
rep('var APPV=633,','var APPV=634,')
# easy return: an easy day never moves the place in the 108 verses, and counts one step of the plan
rep("if(!wasRecap&&!single){S.pos=Math.min(S.pos+S.pace,V.length);while","if(!wasRecap&&!single&&!LST.er){S.pos=Math.min(S.pos+S.pace,V.length);while")
rep("if(!single){S.doneDay=tdy();S.doneAt=Date.now();S.extraOpen='';","if(!single){var er34=LST.er?erDone():'';S.doneDay=tdy();S.doneAt=Date.now();S.extraOpen='';")
rep("'You chanted everything you have learned so far.':'Today\\'s practice is complete.","'You chanted everything you have learned so far.':er34?er34:'Today\\'s practice is complete.")
rep("(rvL.length*2+nwL.length*6):10)+' min</span>'","(rvL.length*2+nwL.length*6):erOn()?3:10)+' min</span>'")
# my stotras: Today shows the chosen ones only
rep("who:function(){if(id==='vsn')return st31On();return TRK!==id&&!!(S.trk&&S.trk[id])&&!(S.off31||{})[id]&&!!TRKD[id]}","who:function(){if(erPlan()||my34().indexOf(id)<0)return false;if(id==='vsn')return st31On();return TRK!==id&&!!TRKD[id]}")
rep("""+(en&&!on?'<button class="off31" data-act="st31off" data-v="'+k+'">'+((S.off31||{})[k]?'＋ Show on Today again':'✕ Do not show on Today')+'</button>':'')""","")
rep("""return '<div class="rlh">MORE STOTRAS</div><div class="vpl">'""","""return my34Btn()+'<div class="rlh">MORE STOTRAS</div><div class="vpl">'""")
rep("if((S.trk&&S.trk[k])||window.ST31W===k","if((S.trk&&S.trk[k])||(S.my34||[]).indexOf(k)>=0||window.ST31W===k")
rep("function st31Go(id){var go=","function st31Go(id){if(!my34Add(id))return;var go=")
# the rules page in the app
rep("var APPRULESV='Build 626 · 20 Dec 2026';","var APPRULESV='Build 634 · 23 Dec 2026';")
rep(" 'Each verse you learn comes back after <b>1 day</b>,"," 'Away for 3 days or more? You come back gently: one verse you know on days 1 and 2, a short revision on day 3, then your normal practice. <b>Do my full practice</b> skips this. Old revisions are spread out, at most 3 a day.',\n 'Today shows only <b>My stotras</b> (1 to 3). Change them in Learn › Choose my stotras. The others keep their progress.',\n 'Each verse you learn comes back after <b>1 day</b>,")
# the old small pieces are gone (15 MB): only pc2 is read
rep("var B85PC=null;fetch('audio/v2/pc/pieces.json').then(function(r){return r.ok?r.json():null}).then(function(j){B85PC=j}).catch(function(){});","var B85PC=null;")
rep('window.PRE30=["content/arrangement.json",','window.PRE30=["content/privacy.json", "content/arrangement.json",')
js=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'p634.js'),encoding='utf8').read()
a,b=js.split('/* ===== b634 end block ===== */')
# part 1 (functions used by the engine) before b631's engine; part 2 at the end
rep("var ST31D={},ST31S={};",a+"\nvar ST31D={},ST31S={};")
k=s.rindex('</script>');s=s[:k]+'\n'+b+'\n'+s[k:]
open(P,'w',encoding='utf8').write(s)
