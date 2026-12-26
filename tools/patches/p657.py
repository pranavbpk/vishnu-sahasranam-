#!/usr/bin/env python3
# Build 657 (26 Dec 2026, evening): run on build 656. See p657.js.
import sys,os,json
P=sys.argv[1] if len(sys.argv)>1 else 'index-dev.html';H=os.path.dirname(os.path.abspath(__file__))
s=open(P,encoding='utf8').read()
def rep(a,b,n=1):
    global s
    if s.count(a)!=n: sys.exit('%d× (wanted %d) %s'%(s.count(a),n,a[:140]))
    s=s.replace(a,b)
rep('var APPV=656,','var APPV=657,');rep("var APPRULESV='Build 656 · 26 Dec 2026'","var APPRULESV='Build 657 · 26 Dec 2026'")
# doors in build 656
rep(" function o(k){return W.O136(k)}\n function nm(k)"," function o(k){return (W.pt57&&W.pt57[k])||W.O136(k)}\n function nm(k)")
rep("function pic(k){return k==='vsn'?B+'vs.webp'","function pic(k){return W.pt57&&W.pt57[k]?W.pt57[k].p:k==='vsn'?B+'vs.webp'")
rep("""role="tablist">'+AL.map(function(x){return '<button role="tab" data-m56="'+a+""","""role="tablist">'+(a==='sp'&&W.pt57?AL.concat(Object.keys(W.pt57)):AL).map(function(x){return '<button role="tab" data-m56="'+a+""")
rep("try{MSEEN[+n]=1}catch(e){}sv();mcd()}","try{MSEEN[+n]=1}catch(e){}if(W.mr57)W.mr57(+n);sv();mcd()}")
rep("(S.main==='te'||S.lang==='te'?'శ్రీ గురుభ్యో నమః':'श्री गुरुभ्यो नमः')+'</small><h2>'+Y.NS()+'</h2></div>'};\n function few","(W.gr57?W.gr57():S.main==='te'||S.lang==='te'?'శ్రీ గురుభ్యో నమః':'श्री गुरुभ्यो नमः')+'</small><h2>'+Y.NS()+'</h2></div>'};\n function few")
rep("return h+week()+(S.sn56===0?'':mgRow('hm'))","return (W.sp57?W.sp57(h,week())+W.wk57():h+week())+(S.sn56===0?'':W.mg57&&mgN()?W.mg57():mgRow('hm'))")
rep("T('Explore','అన్వేషించండి','खोजें')","T('Sadhana and knowledge','సాధన, జ్ఞానం','साधना और ज्ञान')")
rep("case 'c':X.day().co=1;sv();W.go36(k,'chant');break;case 'y':W.go36(k,'all');break;","case 'c':case 'y':var p7=S.pt57||(S.pt57={});(p7[k]||(p7[k]={})).h=1;if(a[0]==='c')X.day().co=1;sv();W.go36(k,a[0]==='c'?'chant':'all');break;")
rep("case 'cd':X.day().c=X.day().c?0:1;re();break;","case 'cd':X.day().c=X.day().c?0:1;var q7=S.pt57||(S.pt57={}),r7=q7[SK]||(q7[SK]={}),s7=r7.c||(r7.c=[]),t7=s7.indexOf(tdy());if(X.day().c){if(t7<0)s7.push(tdy())}else if(t7>=0)s7.splice(t7,1);re();break;")
rep(" if(on())try{render(1)}catch(e){}\n})();\n\n</script>",""" W.x56={on:on,pick:pick,go56:go56,prac:function(){click('data-m54="pr"')},few:few,sheet:sheet,shut:shut,mgN:mgN,li:li,o:o,nm:nm,pic:pic,hp:hp,h3:h3,re:re,row:row,I:I,K:K,dueN:dueN,say:say,san:san,nxs:nxs,videos:videos,sk:function(k){if(k)SK=k;return SK},sec:function(k,keep){var z=SK;sec(k);if(keep&&SK!==z){SK=z;render()}},wk:function(){var d=mond(),n=0;for(var i=0;i<7;i++){if(actv(dstr(d)))n++;d.setDate(d.getDate()+1)}return n}};
})();

</script>""") if s.count(" if(on())try{render(1)}catch(e){}\n})();\n\n</script>")==1 else sys.exit('end of 656 not found: '+repr(s[s.rindex('</script>')-120:s.rindex('</script>')]))
# arrange my boxes: progress and the line on top
a="c('m',1,T('Show','చూపు','दिखाएँ'))+c('m',0,T('Hide','దాచు','छिपाएँ'))):'')";rep(a,"c('m',1,T('Show','చూపు','दिखाएँ'))+c('m',0,T('Hide','దాచు','छिपाएँ')))+(W.ch57?W.ch57():''):'')")
rep("else if(a[0]==='pr')prac('');","else if(a[0]==='pr'){if(!(W.pm57&&W.pm57()))prac('')}")
rep("go56(k,function(){click('data-m54=\"lr:'+k+'\"')})","go56(k,function(){if(!(W.pm57&&W.pm57()))click('data-m54=\"lr:'+k+'\"')})")
js=open(H+'/p657.js',encoding='utf8').read().replace('__CSS__',json.dumps(open(H+'/p657.css',encoding='utf8').read().replace('\n',''),ensure_ascii=False))
k=s.rindex('</script>');s=s[:k]+js+'\n'+s[k:]
open(P,'w',encoding='utf8').write(s)
