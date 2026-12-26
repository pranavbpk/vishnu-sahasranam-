#!/usr/bin/env python3
# Build 655 (26 Dec 2026): run on build 654. Stotra reader: "Bit faster", pictures as wide as the page, screen stays on, the page follows the line, words light up as in practice.
# Homes 9+, 23+, 26+ (d27 to d29): Narayana on top, small picture boxes the person arranges himself. See p655.js.
import sys,os,json
P=sys.argv[1] if len(sys.argv)>1 else 'index-dev.html';H=os.path.dirname(os.path.abspath(__file__))
s=open(P,encoding='utf8').read()
def rep(a,b,n=1):
    global s
    if s.count(a)!=n: sys.exit('%d× (wanted %d) %s'%(s.count(a),n,a[:140]))
    s=s.replace(a,b)
rep('var APPV=654,','var APPV=655,');rep("var APPRULESV='Build 654","var APPRULESV='Build 655")
# --- reader: speeds
rep("({s:290,f:105}[S.sp20]||190))+({s:400,f:90}[S.sp20]||200)","({s:290,b:145,f:105}[S.sp20]||190))+({s:400,b:140,f:90}[S.sp20]||200)")
rep("{return {s:1400,f:400}[S.sp20]||800}","{return {s:1400,b:600,f:400}[S.sp20]||800}")
rep("f:T('Fast','వేగం','तेज़')}[S.sp20]","b:T('Bit faster','కొంచెం వేగం','थोड़ा तेज़'),f:T('Fast','వేగం','तेज़')}[S.sp20]")
rep("S.sp20=S.sp20==='s'?'':S.sp20==='f'?'s':'f';sv();draw();","S.sp20={s:'',b:'f',f:'s'}[S.sp20];if(S.sp20==null)S.sp20='b';sv();T55=Date.now();draw();")
# --- reader: pictures
rep("if(p.classList.contains('ws52'))ph=mx;","if(p.classList.contains('ws52'))ph=mx;else{var R55=P.getBoundingClientRect(),q55=R55.width/R55.height;if(q55>0)ph=Math.max(ph,Math.min((p.parentNode.clientWidth-8)/q55,innerHeight*(v.classList.contains('k33')?.27:.36)))} /* b655: as wide as the page, up to about a third of the screen; the page follows the line */")
# --- reader: the page follows the line
a=s.index("function see33(){");b=s.index("\n",a)
s=s[:a]+"""function see33(){var e=O.querySelector('.l33.on'),h=O.querySelector('.t20-h'),b=O.querySelector('.t20-b');if(!e)return;var r=e.getBoundingClientRect(),a=(h?h.getBoundingClientRect().bottom:0)+8,z=(b?b.getBoundingClientRect().top:innerHeight)-8,L=[].slice.call(O.querySelectorAll('.l33')),n=L[L.indexOf(e)+1],w=n?Math.min(n.getBoundingClientRect().bottom,r.top+(z-a)*.92):r.bottom;if(r.top<a||w>z)O.scrollBy({top:r.top-a-Math.max(0,Math.min((z-a)*.12,z-a-r.height)),behavior:'smooth'})}
/* b655: the word being chanted lights up, in the colour of the Sahasranamam practice; each word gets its share of the line's time */
var WT=[],T55=0;
function wdx(){WT.forEach(clearTimeout);WT=[];if(O)O.querySelectorAll('.w55.now').forEach(function(x){x.classList.remove('now')})}
function wd55(){wdx();if(!O||st.v!=='chant'||st.k<0||!st.on)return;var x=O.querySelector('.l33.on .x33');if(!x)return;
 if(!x.__w){x.__w=1;x.querySelectorAll('.t22-w').forEach(function(q){q.classList.add('w55')});var tw=document.createTreeWalker(x,4),N=[],t;while(t=tw.nextNode())if(!t.parentNode.closest('.w55,.e33'))N.push(t);N.forEach(function(t){var f=document.createDocumentFragment();t.nodeValue.split(/(\\s+)/).forEach(function(p){if(/[^\\s।॥|,.;!?\\u203f]/.test(p)){var q=document.createElement('span');q.className='w55';q.textContent=p;f.appendChild(q)}else if(p)f.appendChild(document.createTextNode(p))});t.parentNode.replaceChild(f,t)})}
 var A5=[].slice.call(x.querySelectorAll('.w55')),w=A5.map(function(q){return 1+(q.textContent.match(/\\p{L}/gu)||[]).length}),sum=w.reduce(function(a,b){return a+b},0),g=AU[st.n],d=g&&g[st.k+1]!=null?(g[st.k+1]-g[st.k])*1000:ms41(ln(st.n)[st.k]),at=0,el=Date.now()-T55;
 A5.forEach(function(q,i){var s0=at,s1=at+=d*.96*w[i]/sum;if(s1<=el)return;WT.push(setTimeout(function(){A5.forEach(function(y){y.classList.toggle('now',y===q)})},Math.max(0,s0-el)))})}"""+s[b:]
rep("c.textContent=cnt33(ln(st.n).length);see33()}","c.textContent=cnt33(ln(st.n).length);see33();wd55()}")
rep("fit33();if(st.k>=0)see33();var q=mv(1)","fit33();if(st.k>=0)see33();wd55();var q=mv(1)")
rep("function mark(k){if(k===st.k||!O)return;st.k=k;","function mark(k){if(k===st.k||!O)return;st.k=k;T55=Date.now();")
# --- reader: the screen stays on (the same keeper as the full chant), and it goes on by itself after a lock or another app
rep("function stop(){try{if(W.WK32)W.WK32.release()}catch(e){}clearTimeout(tm);","function stop(){wdx();setTimeout(fcWake,0);clearTimeout(tm);")
a=s.index("function wk32(){");b=s.index("\n",a)
s=s[:a]+"function wk32(){fcWake()}\nW.rd55=function(){return !!O&&(st.on||!!(W.as27get&&as27get()))};setInterval(function(){if(rd55())fcWake()},1000);var RS55=null;"+s[b:]
rep("function wkWant(){return ","function wkWant(){return !!(window.rd55&&rd55())||")
rep("nsOn(!wkLive(FCWL)&&(!navigator.wakeLock||WKFAIL>=2))}","nsOn((navigator.standalone&&window.rd55&&rd55())||!wkLive(FCWL)&&(!navigator.wakeLock||WKFAIL>=2))}")
rep("if(document.hidden&&tm){stop();draw()}});","if(document.hidden){if(tm&&st.on){RS55={c:C,n:st.n,k:st.k};stop();draw()}}else{var r=RS55;RS55=null;if(r&&O&&r.c===C&&r.n===st.n&&!st.on&&st.v==='chant'&&!AU[st.n]){st.k=Math.max(-1,r.k-1);st.on=true;draw();fcWake();tm=setTimeout(step,900)}}});")
# --- homes
rep("s51=/^d(1\\d|2[0-6])$/.test(m)?m:''","s51=/^d(1\\d|2\\d)$/.test(m)?m:''")
rep("!/^d(1[2-9]|2[0-6])$/.test(s51)","!/^d(1[2-9]|2\\d)$/.test(s51)")
rep("&&!/^d(9|10|11|2[3-6])$/.test(m)){m=S.nh36='d9'}","&&!/^d(9|10|11|2[3-9])$/.test(m)){m=S.nh36='d9'}")
rep("function mine(){return /^d(1[4-9]|2[0-6])$/.test(S.nh36||'')}","function mine(){return /^d(1[4-9]|2\\d)$/.test(S.nh36||'')}")
rep("!/^d2[3-6]$/.test(S.nh36)","!/^d2[3-9]$/.test(S.nh36)",2)
rep("function on(){return /^d2[3-6]$/.test(S.nh36||'')}","function on(){return /^d2[3-9]$/.test(S.nh36||'')}")
rep("[['','Now'],['d9','9']","[['','Now'],['d27','9+'],['d28','23+'],['d29','26+'],['d9','9']",s.count("[['','Now'],['d9','9']"))
rep(" function SX(){var g=Y.st45();return ["," function SX(){var q=SX0();return W.sx55?W.sx55(q):q}\n function SX0(){var g=Y.st45();return [")
rep("(g.L.length?'<div class=\"'+(l?'li54':'ti54')","(g.L.length?W.gr55&&W.gr55(SEC,g.L)||'<div class=\"'+(l?'li54':'ti54')")
rep(" /* tabs: only in these four */"," W.x54={SX:SX,PG:PG,IC:IC,page:page,foot:foot,sec:function(){return SEC},prc:function(){return PRC}};\n /* tabs: only in these */")
rep("25 Jewel colours, 26 Gold circles.","25 Jewel colours, 26 Gold circles. 9+, 23+ and 26+ are the newest: Narayana on top, small picture boxes, and Arrange my boxes (drag, hide, 2 to 4 in a row, shape, top picture).")
r=open(H+'/p655.js',encoding='utf8').read().replace('__DD__',json.dumps(json.load(open(H+'/p655-dd.json',encoding='utf8')),ensure_ascii=False)).replace('__CSS__',json.dumps((open(H+'/p655.css',encoding='utf8').read()+
 "#b20tp .k33 .l33.on{background:#fff8e4!important}#b20tp .k33 .l33.on .w55.now{background:#f8d377!important;color:#3a1a02!important;border-radius:9px;box-shadow:0 0 0 3px #f8d377,0 3px 8px 2px rgba(200,140,20,.3)}#b20tp .k33 .w55{border-radius:9px}").replace('\n',''),ensure_ascii=False))
k=s.rindex('</script>');s=s[:k]+'\n'+r+'\n'+s[k:]
open(P,'w',encoding='utf8').write(s)
