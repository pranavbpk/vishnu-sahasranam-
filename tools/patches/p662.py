#!/usr/bin/env python3
# Build 662 (27 Dec 2026): run on build 661. See p662.js.
import sys,os,json,re
P=sys.argv[1] if len(sys.argv)>1 else 'index-dev.html';H=os.path.dirname(os.path.abspath(__file__))
s=open(P,encoding='utf8').read()
def rep(a,b,n=1):
    global s
    if s.count(a)!=n: sys.exit('%d× (wanted %d) %s'%(s.count(a),n,a[:140]))
    s=s.replace(a,b)
rep('var APPV=661,','var APPV=662,');rep("var APPRULESV='Build 661 · 27 Dec 2026'","var APPRULESV='Build 662 · 27 Dec 2026'")
# --- the new Home (d30) uses the machinery of 9+, 23+, 26+
rep("/^d2[789]$/","/^d(2[789]|30)$/",2)
rep("/^d2[3-9]$/","/^d(2[3-9]|30)$/",3)
rep("/^d(1\\d|2\\d)$/","/^d([12]\\d|30)$/");rep("/^d(1[2-9]|2\\d)$/","/^d(1[2-9]|2\\d|30)$/")
rep("['d27','d28','d29'].forEach","['d27','d28','d29','d30'].forEach",2)
rep("d29:{s:'ci',t:'sunrise',p:'line'}};","d29:{s:'ci',t:'sunrise',p:'line'},d30:{s:'sq',t:'ivory',p:'card'}};")
rep("L=t?[['','Now'],['d27','9+']","L=t?[['','Now'],['d30','★ Simple'],['d27','9+']")
rep("+strip()+'</section>'}","+(W.st62&&S.nh36==='d30'?W.st62(k,steps(k)):strip())+'</section>'}")
rep("if(on())A.forEach(function(b){if(b.k==='pm'){b.c='var(--c1)';b.d='var(--c2)'}});","if(on())A.forEach(function(b){if(b.k==='pm'){var lt=document.documentElement.hasAttribute('data-l59');b.c=lt?'var(--ti)':'var(--c1)';b.d=lt?'var(--ti)':'var(--c2)'}});")
# --- Begin: the prayer screen was drawn behind the new Homes
rep("put('h36',h);put('l36',g);","if(PR&&view==='home'&&!OWNP){h='';g=''}put('h36',h);put('l36',g);")
rep("else if(a==='start'){panel='';","else if(a==='start'){panel='';if(window.st62go&&st62go())return;")
# --- repeats in the Parayanam: counted per verse, and a late jump (iPhone) can no longer start them again
rep("if(FCA.rb!==bk){FCA.rb=bk;FCA.rp=0}if(L8&&FULL[bk]&&RN>1&&!hasR&&!FCA.pz&&(FCA.rp||0)<RN-1&&t>=L8[0]+L8[1]-0.12){FCA.rp=(FCA.rp||0)+1;try{fcEl.currentTime=FULL[bk][0]+(FCRSK[bk]||0.02)}catch(e){}render();return}",
"var J6=FCA.j62;if(J6){var e6=Date.now()-J6.at;if(t>=J6.a-1.2&&t<J6.a+2.5+e6/1000*1.6)FCA.j62=null;else if(e6<1600)return;else if(J6.n<3&&!FCA.pz){J6.n++;J6.at=Date.now();try{fcEl.currentTime=J6.a}catch(e){}return}else FCA.j62=null}var D6=FCA.rd62||(FCA.rd62={});if(FCA.rb!==bk){FCA.rb=bk;var r6=FCA.rp||0;FCA.rp=D6[bk]||0;if(r6!==FCA.rp)render()}if(L8&&FULL[bk]&&RN>1&&!hasR&&!FCA.pz&&(D6[bk]||0)<RN-1&&t>=L8[0]+L8[1]-0.12&&t<L8[0]+L8[1]+5){D6[bk]=(D6[bk]||0)+1;FCA.rp=D6[bk];var a6=FULL[bk][0]+(FCRSK[bk]||0.02);FCA.j62={a:a6,at:Date.now(),n:0};try{fcEl.currentTime=a6}catch(e){}render();return}")
rep("FCA.one=true;if(S.fcsc==='p')FCA.part=k.split(':')[0];FCA.k=k;","FCA.one=true;FCA.rd62={};FCA.rb='';FCA.rp=0;FCA.j62=null;if(S.fcsc==='p')FCA.part=k.split(':')[0];FCA.k=k;")
rep("function fcRngNext(){var R=FCA.rng;R.i++;FCA.gd='';try{fcEl.currentTime=FULL[R.a][0]}catch(e){}","function fcRngNext(){var R=FCA.rng;R.i++;FCA.gd='';FCA.rd62={};FCA.rb='';FCA.rp=0;FCA.j62={a:FULL[R.a][0],at:Date.now(),n:0};try{fcEl.currentTime=FULL[R.a][0]}catch(e){}")
rep("fcScroll(k);return}FCA.k=k;if(LP==='fc'){","fcScroll(k);return}FCA.k=k;FCA.rp=(FCA.rd62||{})[k]||0;if(LP==='fc'){")
# --- Hanuman Chalisa: the closing jayakara after Doha 3 (reader only; the 43 verses to learn stay 43)
rep("if(nk())q.push(44);return q}","if(nk()||hc())q.push(44);return q}")
rep("function nm(n){if(lk()){","function nm(n){if(hc()&&n===44)return TS('Closing','ముగింపు','समापन');if(lk()){")
rep("id==='hc'||id==='lk'?{parts:[null].concat(r[0].parts)}","id==='hc'?{parts:[null].concat(r[0].parts,HCEND62)}:id==='lk'?{parts:[null].concat(r[0].parts)}")
rep("function load(cb,id){id=id||'tp';","var HCEND62={k:'d3',lb:'Closing',chip:'🙏',ph:1040,l:['सियावर रामचन्द्र की जय।','पवनसुत हनुमान की जय।','उमापति महादेव की जय।','बोलो भाई सब सन्तन की जय॥'],t:['సియావర రామచంద్ర కీ జయ ।','పవనసుత హనుమాన కీ జయ ।','ఉమాపతి మహాదేవ కీ జయ ।','బోలో భాయీ సబ సంతన కీ జయ ॥']};\nfunction load(cb,id){id=id||'tp';")
rep("hc()?Math.max(1,Math.min(43,+S.hc26||1))","hc()?Math.max(1,Math.min(44,+S.hc26||1))")
# --- stotra reader: chant along + full screen first (new Homes); hooks for daily chanting
rep("st.v=v||'read';S.co32='';","st.v=v||(W.x56&&x56.on()?'chant':'read');S.co32='';")
rep("stop();draw(1);b26About(C,1)},id)}","stop();draw(1);b26About(C,1);if(W.op62)op62()},id)}")
rep("if(!co32()||st.v!=='chant'||st.n===lst())return false;","if(!co32()||st.v!=='chant'||st.n===lst()||W.last62&&last62(C,st.n))return false;")
rep("if(on32())return;stop();st.k=-1;draw();return}mark(st.k+1)","if(on32())return;stop();st.k=-1;draw();if(W.end62)end62(C,st.n);return}mark(st.k+1)")
rep("if(w===null&&on32())return;st.k=-1;draw()});","if(w===null&&on32())return;st.k=-1;draw();if(w===null&&W.end62)end62(C,st.n)});")
rep("shutR();render();H.say('🙏 '","shutR();render();if(W.end62&&end62(q))break;H.say('🙏 '")
rep("['cards',T('Two cards','రెండు కార్డులు','दो कार्ड')],","['cards',T('Two cards','రెండు కార్డులు','दो कार्ड')],['one',T('One line','ఒక వరుస','एक पंक्ति')],")
i=s.index("+opt('r','cards',r,");s=s[:i]+"+opt('r','one',r,'<svg viewBox=\"0 0 90 44\"><rect x=\"5\" y=\"15\" width=\"80\" height=\"14\" rx=\"7\"/><path d=\"M45 18v8\"/></svg>',T('One line','ఒక వరుస','एक पंक्ति'))"+s[i:]
css=open(H+'/p662.css',encoding='utf8').read().replace('\n','')
js=open(H+'/p662.js',encoding='utf8').read().replace('__CSS__',json.dumps(css,ensure_ascii=False))
k=s.rindex('</script>');s=s[:k]+js+'\n'+s[k:]
open(P,'w',encoding='utf8').write(s)
