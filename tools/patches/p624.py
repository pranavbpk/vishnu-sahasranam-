#!/usr/bin/env python3
# Build 624 (19 Dec 2026): Narayana Kavacham in the same reader as Tiruppavai (block b620 now serves two stotras).
import sys
P = sys.argv[1] if len(sys.argv) > 1 else 'index-dev.html'
s = open(P, encoding='utf8').read()
if "var APPV=623," not in s: sys.exit('APPV 623 not found')
def rep(a, b, n=1):
    global s
    c = s.count(a)
    if c != n: sys.exit('%d× (wanted %d): %s' % (c, n, a[:90]))
    s = s.replace(a, b)
rep("var APPV=623,", "var APPV=624,")
H = [1174,848,927,903,878,942,918,945,963,933,978,957,836,963,957,942,957,951,951,848,972,960,951,911,955,972,993,906,978,882,945,896,966,948,957,909,957,909,936,938,851,927,966]
rep("function T(e,t,h){return S.lang==='te'&&t?t:S.lang==='hi'&&h?h:e}\nfunction esc(s){return String(s==null?'':s).replace(/[&<>\"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;'}[c]})}\nfunction mg(){try",
    "var C='tp',DS={},NKH=%s;\nfunction nk(){return C==='nk'}\nfunction mx(){return nk()?42:30}\nfunction T(e,t,h){return S.lang==='te'&&t?t:S.lang==='hi'&&h?h:e}\nfunction esc(s){return String(s==null?'':s).replace(/[&<>\"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;'}[c]})}\nfunction mg(){return nk()?0:mgT()}\nfunction mgT(){try" % str(H).replace(' ', ''))
rep("return l!=='~'})}", "return l!=='~'&&l.charAt(0)!=='@'})}")
rep("function pic(n,lz){var t=", "function pic(n,lz){if(nk())return '<img class=\"t20-i\" style=\"--ar:1000/'+NKH[n]+'\" src=\"img/nk/v'+n+'.webp\" width=\"1000\" height=\"'+NKH[n]+'\" alt=\"\"'+(lz?' loading=\"lazy\"':'')+'>';var t=")
rep("return S.ez22?ez(l,!n&&k<4):tx(l)", "return S.ez22?ez(l,nk()||!n&&k<4):tx(l)")
rep("function nm(n){return n?", "function nm(n){if(nk())return n?T('Verse ','శ్లోకం ','श्लोक ')+n:T('Dhyānam','ధ్యానం','ध्यानम्');return n?")
a = s.index("function load(cb){if(D)return cb();"); b = s.index("\n", s.index("if(!r[0]){old();return}", a))
s = s[:a] + """function load(cb,id){id=id||'tp';function use(){var d=DS[id];C=id;D=d.D;ME=d.ME;AU=d.AU;AB=d.AB;GR=d.GR;cb()}if(DS[id])return use();var f='content/stotras/'+(id==='nk'?'narayana-kavacham':'tiruppavai');
 Promise.all([get(f+'.json',null),get(f+'-meanings.json',{}),get(f+'-audio.json',{})]).then(function(r){if(!r[0]){C=id;old();return}
 DS[id]={D:id==='nk'?nkD(r[0]):r[0],ME:r[1].m||{},AB:r[1].about,GR:r[1].groups||[],AU:r[2]||{}};use()})}
/* Nārāyaṇa Kavacham: the text file has 5 parts; here one part per verse (0 = dhyānam). '@' lines say who speaks. */
function nkD(d){var P=[{l:d.parts[0].l}],b=[];d.parts.slice(1).forEach(function(p){p.l.forEach(function(l){var m=/\\s*॥\\s*\\d+\\s*॥\\s*$/.exec(l);if(/^(అథ|ఇతి) శ్రీమద్భాగవతే/.test(l))l='@'+l;b.push(m?l.slice(0,m.index)+'\\u00a0॥':l.replace(/ +।/,'\\u00a0।'));if(m){P.push({l:b});b=[]}})});if(b.length)P[P.length-1].l=P[P.length-1].l.concat(b);return {parts:P}}""" + s[b:]
rep("x.setAttribute('data-v','tp');x.setAttribute('data-old','1')", "x.setAttribute('data-v',C);x.setAttribute('data-old','1')")
rep("function open(v){load(function(){if(O)O.remove();", "function open(v,id){load(function(){if(O)O.remove();")
rep("st.n=mg()||st.n||1;st.k=-1;stop();draw(1)})}", "st.n=nk()?Math.max(0,Math.min(42,+(S.nk24==null?1:S.nk24)||0)):mg()||Math.min(30,st.n||1);st.k=-1;stop();draw(1)},id)}")
rep("+T('Tiruppāvai','తిరుప్పావై','तिरुप्पावै')+'</b><button class=\"t20-a\"", "+(nk()?T('Nārāyaṇa Kavacham','నారాయణ కవచం','नारायण कवचम्'):T('Tiruppāvai','తిరుప్పావై','तिरुप्पावै'))+'</b><button class=\"t20-a\"")
rep("T('All 30','అన్నీ 30','सभी 30')", "T('All ','అన్నీ ','सभी ')+mx()")
rep("for(var i=0;i<=30;i++)h+='<button data-t20=\"n\"", "for(var i=0;i<=mx();i++)h+='<button data-t20=\"n\"")
rep("""(i?'':' aria-label="Taniyan"')""", """(i?'':' aria-label="'+nm(0)+'"')""")
rep("T('Next','తర్వాత','आगे')+' ›',st.n>29)", "T('Next','తర్వాత','आगे')+' ›',st.n>=mx())")
rep("function how(){var n=st.n;if(!n)return '';", "function how(){var n=st.n;if(!n||nk())return '';")
rep("for(var i=1;i<=30;i++)h+=GR.map", "for(var i=1;i<=mx();i++)h+=GR.map")
rep("tx(P(i).l[0].split(' ')", "tx(ln(i)[0].split(' ')")
rep("if(l==='~')return '<i class=\"g\"></i>';k++;", "if(l==='~')return '<i class=\"g\"></i>';if(l.charAt(0)==='@')return '<div class=\"t24-s\">'+tx(l.slice(1))+'</div>';k++;")
rep("(n&&t23J(l)?", "(n&&!nk()&&t23J(l)?")
rep("""T('aa, ee, oo, ae, oh are long. L and N: curl""", """nk()?T('aa, ee, oo, ae, oh are long. N: curl the tongue back.','aa, ee, oo, ae, oh దీర్ఘాలు. N = ణ.','aa, ee, oo, ae, oh दीर्घ हैं। N = ण।'):T('aa, ee, oo, ae, oh are long. L and N: curl""")
rep("(S.hr23==='1'&&st.n?' hr':'')", "(S.hr23==='1'&&st.n&&!nk()?' hr':'')+(nk()?' nk':'')")
rep("var u='audio/tp/p'+", "var u='audio/'+C+'/p'+")
rep("st.n=Math.max(0,Math.min(30,n));st.k=-1;draw(1)}", "st.n=Math.max(0,Math.min(mx(),n));st.k=-1;if(nk()){S.nk24=st.n;sv()}draw(1)}")
rep("""var o=e.target.closest('[data-b10="rdo"][data-v="tp"]');""", """var o=e.target.closest('[data-b10="rdo"][data-v="tp"],[data-b10="rdo"][data-v="nk"]');""")
rep("open(o.getAttribute('data-go19')||'read');return}", "open(o.getAttribute('data-go19')||'read',o.getAttribute('data-v'));return}")
rep("function home(){var s=document", "function home(){if(O)return;var s=document")
rep("'#b20tp .t20-o{", "'#b20tp.nk .t20-v{padding-bottom:14px}#b20tp.nk.chant .t20-i{height:36vh;aspect-ratio:auto;object-fit:contain;background:#f3e6c8}#b20tp .t24-s{width:fit-content;max-width:100%;margin:2px 0 6px;padding:3px 13px;border-radius:16px;background:#fff0cb;color:#7a1f2b;font:600 calc(var(--f) - 3px)/1.5 '+F+'}#b20tp.nk .t20-g .t20-i{--ar:1/1!important;object-fit:cover!important;object-position:50% 20%}'+\n'#b20tp .t20-o{")
rep("n=S.mg20==='p'&&s?mg():0;document.doc", "n=S.mg20==='p'&&s?mgT():0;document.doc")
open(P, 'w', encoding='utf8').write(s)
