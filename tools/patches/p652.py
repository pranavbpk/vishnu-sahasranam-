#!/usr/bin/env python3
# Build 652 (25 Dec 2026): run on build 651. Usage: python3 tools/patches/p652.py index-dev.html
# A stotra reader (all stotras): whole painting in a frame of its own shape (CR52 = what is kept, top % to bottom %), gold frames, colours, faces of the speakers, warm highlight, quicker pace.
# B welcome question and Homes 14 to 17 (p652.js, p652.css).
import sys,os,json,re
P=sys.argv[1] if len(sys.argv)>1 else 'index-dev.html';H=os.path.dirname(os.path.abspath(__file__))
s=open(P,encoding='utf8').read()
def rep(a,b,n=1):
    global s
    if s.count(a)!=n: sys.exit('%d× (wanted %d) %s'%(s.count(a),n,a[:140]))
    s=s.replace(a,b)
rep('var APPV=651,','var APPV=652,');rep("var APPRULESV='Build 651","var APPRULESV='Build 652")
# ---- A1 pictures
i=s.index('var FY41={hc:');j=s.index('\n',i)
nk={0:(0,100),1:(3,99),2:(2,98),3:(2,100),4:(5,99),5:(2,100),6:(1,100),7:(0,100),8:(1,99),9:(0,98),10:(0,100),11:(3,98),12:(2,99),13:(2,99),14:(3,99),15:(3,99),16:(8,98),18:(2,99),19:(9,99),23:(2,100),24:(2,100),25:(8,97),26:(0,100),27:(3,100),28:(2,98),29:(2,97),30:(1,98),31:(5,99),32:(9,100),33:(0,100),34:(2,100),35:(4,100),36:(1,100),37:(3,97),38:(3,98),39:(1,90),40:(3,100),41:(1,99),42:(0,99)}
hc={1:(3,99),2:(4,93),3:(2,100),4:(0,100),5:(1,100),6:(2,100),7:(4,100),8:(1,100),9:(1,100),10:(2,100),11:(3,98),12:(3,98),13:(1,100),14:(10,97),15:(3,99),16:(8,100),17:(10,100),18:(3,97),19:(6,94),20:(2,99),21:(8,99),22:(1,100),23:(3,92),24:(2,98),25:(3,97),26:(1,95),27:(11,99),28:(5,100),29:(3,98),30:(5,100),31:(6,94),32:(2,94),33:(1,96),34:(1,90),35:(2,95),36:(2,95),37:(3,95),38:(0,95),39:(1,94),40:(1,96)}
f=lambda d:'{'+','.join('%d:[%d,%d]'%(k,a,b) for k,(a,b) in d.items())+'}'
s=s[:i]+'/* b652: the part of each painting that is shown, top % to bottom %: only empty sky, floor or border is left out, every figure stays whole */\nvar CR52={hc:'+f(hc)+',nk:'+f(nk)+',lk:{0:[1,99]}};'+s[j:]
rep("f41=k41[1]==='hc'&&/\\/d/.test(a[0])?37:((FY41[k41[1]]||{})[k41[2]]),w41=sq&&f41!==0&&!!k41[1];if(f41==null)f41=35;","c52=k41[1]&&!/\\/hc\\/d/.test(a[0])&&CR52[k41[1]][k41[2]]||[0,100],w41=sq&&!!k41[1],f41=(c52[0]+c52[1])/2,r52=a[2]*100/(c52[1]-c52[0]);")
rep("""'<div class="f35'+(sq?' sq':'')+(w41?' fl41':'')+'" data-cap="'""","""'<div class="f35'+(sq&&!w41?' sq':'')+(w41?' fl41':'')+(wide?' ws52':'')+'" data-cap="'""")
rep("""(w41?';--fy:'+f41/100:'')""","""(w41?';--fy:'+f41/100+';--fr:'+r52.toFixed(3):'')""")
rep("mx=Math.min(innerHeight*.34,300),ph;","f52=document.documentElement.hasAttribute('data-f26'),q52=p.classList.contains('fl41'),mx=f52?Math.min(innerHeight*.46,400):q52?Math.min(innerHeight*.38,330):Math.min(innerHeight*.34,300),ph;")
rep("ph=Math.max(v.classList.contains('k33')?64:84,Math.min(mx,left));","ph=Math.max(q52?(v.classList.contains('k33')?180:200)/(parseFloat(p.style.getPropertyValue('--fr'))||1):parseFloat(p.style.getPropertyValue('--r'))<2?112:v.classList.contains('k33')?64:84,Math.min(mx,left));if(p.classList.contains('ws52'))ph=mx;")
rep("if(left<104&&k2<=0){","var nd52=p.classList.contains('ws52')?P.getBoundingClientRect().height:104;if(left<nd52&&k2<=0){")
rep("left=lf();if(left>=104)break","left=lf();if(left>=nd52)break")
# ---- A2 colour of a name: t0 to t3 by place; the hours of verses 20 to 22 have their own colours
rep("f.map(function(x){return '<span class=\"f35-t\" style=","f.map(function(x,i){return '<span class=\"f35-t t52-'+i%4+'\" style=")
rep("f.map(function(x,i){return '<span style=\"width:'+m.fw[i]+'%\">'+nmH(x)","f.map(function(x,i){return '<span class=\"h52 '+({17:['c0','c1','c2','c3'],20:['dawn','morn','fore','noon'],21:['aft','eve','nite','mid'],22:['mid','pre','twi','day']}[n]||[])[i]+'\" style=\"width:'+m.fw[i]+'%\">'+nmH(x)")
# ---- A3 who speaks, with the face
rep("return '<small class=\"w33\">'+(n<3?","return '<small class=\"w33 w52\">'+av52(n<3?'p':n<4||n>40?'s':'v')+(n<3?")
rep("function who33(n){","function av52(k){return '<i class=\"av52 '+k+'\" aria-hidden=\"true\"></i>'}\nfunction sp52(x){var t=teOf(x);return /విశ్వరూప/.test(t)?av52('v'):/శుక/.test(t)?av52('s'):/రాజ/.test(t)?av52('p'):''}\nfunction who33(n){")
rep("""<div class="t24-s">'+tx(sk[i])""","""<div class="t24-s">'+sp52(sk[i])+tx(sk[i])""")
rep("""<div class="t24-s">'+tx(l.slice(1))""","""<div class="t24-s">'+sp52(l.slice(1))+tx(l.slice(1))""")
# ---- A5 pace, all stotras: about a sixth quicker
rep("({s:340,f:125}[S.sp20]||225))+({s:500,f:120}[S.sp20]||250)","({s:290,f:105}[S.sp20]||190))+({s:400,f:90}[S.sp20]||200)")
rep("return {s:1700,f:500}[S.sp20]||1000","return {s:1400,f:400}[S.sp20]||800")
# ---- B
rep("W.af43=function(on){","W.x51={HM:HM,X:X,now45:now45,now51:now51,mine45:mine45,open50:open50,one:one,pv:pv,nl:nl,mins:mins,vno:vno,info:info,BX:BX,get IC(){return IC45},st45:st45,top51:top51,ban51:ban51,cd:cd,NS:NS,esc:esc,vsn:vsn};W.af43=function(on){")
rep("s51!=='d12'&&s51!=='d13'","!/^d1[2-7]$/.test(s51)")
rep("['d13','13'],['d1','1']","['d13','13'],['d14','14'],['d15','15'],['d16','16'],['d17','17'],['d1','1']",2)
rep("13 Peacock night. The bar","13 Peacock night, 14 to 17 begin with the question What brings you here: 14 One card, 15 My picture cards, 16 One at a time, 17 Lotus. The bar")
css=open(H+'/p652-reader.css',encoding='utf8').read().replace('\n','')
k=s.index('</head>');s=s[:k]+s[k:]
r=open(H+'/p652.js',encoding='utf8').read().replace('__RCSS__',json.dumps(css,ensure_ascii=False)).replace('__CSS__',json.dumps(open(H+'/p652.css',encoding='utf8').read().replace('\n',''),ensure_ascii=False))
k=s.rindex('</script>');s=s[:k]+'\n'+r+'\n'+s[k:]
open(P,'w',encoding='utf8').write(s)
