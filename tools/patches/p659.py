#!/usr/bin/env python3
# Build 659 (26 Dec 2026, late): run on build 658. See p659.js.
import sys,os,json
P=sys.argv[1] if len(sys.argv)>1 else 'index-dev.html';H=os.path.dirname(os.path.abspath(__file__))
s=open(P,encoding='utf8').read()
def rep(a,b,n=1):
    global s
    if s.count(a)!=n: sys.exit('%d× (wanted %d) %s'%(s.count(a),n,a[:140]))
    s=s.replace(a,b)
rep('var APPV=658,','var APPV=659,');rep("var APPRULESV='Build 658 · 26 Dec 2026'","var APPRULESV='Build 659 · 26 Dec 2026'")
# Chant along (every style): each time it is opened it goes on to the end; the button says plainly what it does
rep("O.id='b20tp';document.body.appendChild(O);document.body.classList.add('b10-lock');st.v=v||'read';","O.id='b20tp';document.body.appendChild(O);document.body.classList.add('b10-lock');st.v=v||'read';S.co32='';")
rep("else if(a==='v'){stop();st.v=v;","else if(a==='v'){stop();S.co32='';st.v=v;")
rep("co32()?'⏭':'⏹',co32()?T('To the end','చివరి వరకు','अंत तक'):T('This one only','ఇది మాత్రమే','केवल यही')","co32()?'⏭ ✓':'⏹',co32()?T('Goes on','కొనసాగుతుంది','चलता रहेगा'):T('Stops here','ఇక్కడ ఆగుతుంది','यहीं रुकेगा')")
# colours: light ones first
rep("function col(){return get('c8',S.nh36==='d27'?'maroon':'peacock')}","function col(){return get('c8',S.nh36==='d27'?'haldi':S.nh36==='d28'?'tulasi':'padma')}W.col58=col;")
rep("'img/home/nar-galaxy-'+c+'.webp'","'img/home/nar-'+(/^(maroon|saffron|night)$/.test(c)?'galaxy-':'sky-')+c+'.webp'")
rep("var C=[['maroon',","var C=[['haldi',['Haldi','పసుపు','हल्दी'],'#ffe27a','#f6bf3f'],['chandan',['Chandan','చందనం','चंदन'],'#f7e2bf','#dcae74'],['kesari',['Kesari','కేసరి','केसर'],'#ffd09a','#f59a4a'],['padma',['Lotus','పద్మం','कमल'],'#fbd0db','#ee9bb4'],['tulasi',['Tulasi','తులసి','तुलसी'],'#d3eab8','#97c37c'],['neela',['Krishna','నీలం','नील'],'#cbe8f7','#7fbfe6'],['maroon',")
rep("['saffron',['Saffron','కాషాయం','केसरिया']","['saffron',['Copper','రాగి','ताँबा']")
rep("r=get('r','ring')","r=get('r','tabs')")
rep("""'</h4><div class="g2">'+opt('r','ring',r,""","""'</h4><div class="g3">'+opt('r','tabs',r,'<svg viewBox="0 0 90 44"><path d="M4 8h9a5 5 0 015 5v18a5 5 0 01-5 5H4M86 8h-9a5 5 0 00-5 5v18a5 5 0 005 5h9"/><path d="M45 8c-6 0-8 8-5 13l-3 15h16l-3-15c3-5 1-13-5-13z" stroke="#c9a35a"/></svg>',T('Side tabs','పక్క ట్యాబ్‌లు','साइड टैब'))+opt('r','ring',r,""")
s=s.replace("op('r','ring')==='slide'","op('r','tabs')==='slide'");rep("W.tp56=function(t){var h=tp(t).replace('class=\"ns54 ns55\"','class=\"ns54 ns55 ns57\"')","W.tp56=function(t){var h=tp(t).replace('class=\"ns54 ns55\"','class=\"ns54 ns55 ns57\"')")
rep("if(op('r','tabs')==='slide')h=h.replace(/<button class=\"rg56","if(op('r','tabs')!=='ring')h=h.replace(/<button class=\"rg56")
rep("'r','ring',[['ring',","'r','tabs',[['tabs',T('Side tabs','పక్క ట్యాబ్‌లు','साइड टैब')],['ring',")
js=open(H+'/p659.js',encoding='utf8').read().replace('__CSS__',json.dumps(open(H+'/p659.css',encoding='utf8').read().replace('\n',''),ensure_ascii=False))
k=s.rindex('</script>');s=s[:k]+js+'\n'+s[k:]
open(P,'w',encoding='utf8').write(s)
