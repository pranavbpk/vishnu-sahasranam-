#!/usr/bin/env python3
# Build 660 (26 Dec 2026, late night): run on build 659. See p660.js.
import sys,os,json
P=sys.argv[1] if len(sys.argv)>1 else 'index-dev.html';H=os.path.dirname(os.path.abspath(__file__))
s=open(P,encoding='utf8').read()
def rep(a,b,n=1):
    global s
    if s.count(a)!=n: sys.exit('%d× (wanted %d) %s'%(s.count(a),n,a[:140]))
    s=s.replace(a,b)
rep('var APPV=659,','var APPV=660,');rep("var APPRULESV='Build 659 · 26 Dec 2026'","var APPRULESV='Build 660 · 26 Dec 2026'")
rep("if(c==='night')t='galaxy';","if(NT(c))t='galaxy';")
rep("'img/home/nar-'+(/^(maroon|saffron|night)$/.test(c)?'galaxy-':'sky-')+c+'.webp'","'img/home/nar-'+(NT(c)?'deep-':/^(maroon|saffron)$/.test(c)?'galaxy-':'sky-')+c+'.webp'")
rep("W.col58=col;","W.col58=col;function NT(c){return /^(night|milky|nebula)$/.test(c)}")
rep("if(on())d.setAttribute('data-c58',col());","if(on())d.setAttribute('data-c58',NT(col())?'night':col());")
rep("if(atHome()&&col()==='night')","if(atHome()&&NT(col()))")
rep("'#2f2860','#0d0f2b']];","'nar-deep-night'],['milky',['Milky Way','పాలపుంత','आकाशगंगा'],'nar-deep-milky'],['nebula',['Nebula','నీహారిక','नीहारिका'],'nar-deep-nebula']];")
rep("""'<i style="background:linear-gradient(135deg,'+x[2]+' 48%,'+x[3]+' 52%)"></i>'""","""(x[3]?'<i style="background:linear-gradient(135deg,'+x[2]+' 48%,'+x[3]+' 52%)"></i>':'<i class="sk" style="background-image:url(img/home/'+x[2]+'.webp)"></i>')""")
# side tabs: tall, with the word along the side
i=s.index("t=function(z,im,a,b,p,h){return '<div class=\"sd59 ");j=s.index("};\n",i)
s=s[:i]+"""EV=null;try{EV=ptEv()}catch(e){}var ew=EV?(parDays(EV)===0?T('Today','ఈరోజు','आज'):parDays(EV)===1?T('Tomorrow','రేపు','कल'):T('In 2 days','2 రోజుల్లో','2 दिन में')):'',et=EV?new Date(EV.st).toLocaleTimeString([],{hour:'numeric',minute:'2-digit'}):'',t=function(z,im,a,b,p,h,x){return '<div class="sd59 '+z+(x?' ev':'')+(OP===z?' o':'')+'" style="top:'+y('y'+z,32)+'%"><button class="t" data-s59="'+z+'" aria-expanded="'+(OP===z)+'"><em><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></em><img src="'+im+'" alt=""><span'+(x?' class="e"':'')+'><b>'+a+'</b><small>'+b+'</small></span><s><q style="height:'+Math.max(3,Math.min(100,p))+'%"></q></s></button><div class="p">'+h+'</div></div>'"""+s[j:]
rep("t('l','art/sty/shankha.webp',pn,T('Par.','పారా.','पारा.'),","t('l','art/sty/sym/dip.webp',T('Parayanam','పారాయణం','पारायण'),EV?ew+' '+et:pn,")
rep("T('Begin','మొదలు','शुरू करें')+' ›</button>')\n   +t('r','art/sty/chakra.webp',pc+'%',n+'/'+c,pc,","T('Begin','మొదలు','शुरू करें')+' ›</button>',EV)\n   +t('r','art/sty/sym/lot.webp',T('Learned','నేర్చినవి','सीखे'),n+' / '+c,pc,")
rep("'<small>'+T('Parayanam','పారాయణం','पारायण')+'</small><b>'+(S.parc||0)","EV?'<small>'+ew+' · '+et+'</small><b>'+esc(EV.e.title||T('Parayanam','పారాయణం','पारायण'))+'</b><button data-b80=\"ptgo\">'+T('Details','వివరాలు','विवरण')+' ›</button><button class=\"b2\" data-m54=\"s:pa\">'+T('My parayanam','నా పారాయణం','मेरा पारायण')+' ›</button>':'<small>'+T('Parayanam','పారాయణం','पारायण')+'</small><b>'+(S.parc||0)")
rep("z==='l'?41:41","32",s.count("z==='l'?41:41"))
rep("v=Math.max(34,Math.min(","v=Math.max(28,Math.min(")
rep("if(!S.c59){S.c59=1;delete hm().c8}","if(!S.c59){S.c59=1;delete hm().c8}if(!S.c60){S.c60=1;delete hm().yl;delete hm().yr}")
js=open(H+'/p660.js',encoding='utf8').read().replace('__CSS__',json.dumps(open(H+'/p660.css',encoding='utf8').read().replace('\n',''),ensure_ascii=False))
k=s.rindex('</script>');s=s[:k]+js+'\n'+s[k:]
open(P,'w',encoding='utf8').write(s)
