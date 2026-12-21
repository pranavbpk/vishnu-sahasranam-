#!/usr/bin/env python3
# Build 629 (21 Dec 2026): see p629.js. Read view of the stotra reader (b620) goes through lay28(); fit28() after each draw;
# Aa sheet (b628) gains Layout A–D and Fit to screen.
import sys
P = sys.argv[1] if len(sys.argv) > 1 else 'index-dev.html'
s = open(P, encoding='utf8').read()
if "var APPV=628," not in s: sys.exit('APPV 628 not found')
def rep(a, b, n=1):
    global s
    c = s.count(a)
    if c != n: sys.exit('%d× (wanted %d): %s' % (c, n, a[:110]))
    s = s.replace(a, b)
rep("var APPV=628,", "var APPV=629,")
a = s.index("var pc27=pic(n);return '<div class=\"t20-2'")
m1 = "+'<div>'+gist()+'<div class=\"t20-c t20-v"
b = s.index(m1, a)
end = "+'</div>'+how()+mean()+'</div></div>'}"
e = s.index(end, b)
verse = "'<div class=\"t20-c t20-v" + s[b + len(m1):e] + "+'</div>'"
new = ("var pc27=pic(n),v28=" + verse + ";if(W.lay28)return '<div class=\"t20-2 np\">'+lay28(n,pc27,gist(),v28,how(),mean(),ME[n],lg())+'</div>';"
       "return '<div class=\"t20-2'+(pc27?'':' np')+'\">'+(pc27?'<div class=\"t20-c\">'+pc27+'</div>':'')+'<div>'+gist()+v28+how()+mean()+'</div></div>'}")
s = s[:a] + new + s[e + len(end):]
rep("O.scrollTop=top?0:y}", "O.scrollTop=top?0:y;try{if(W.fit28)fit28(O,st)}catch(e){}}")
rep("h+='<div class=\"aa-2\">'", "h+=(W.aa29&&R()&&R().querySelector('.ly28')?aa29():'');h+='<div class=\"aa-2\">'")
rep("if(v.indexOf('as:')===0){W.as27set&&as27set(+v.slice(3))}",
    "if(v.indexOf('as:')===0){W.as27set&&as27set(+v.slice(3))}else if(v.indexOf('ly:')===0){S.ly28=v.slice(3);sv();W.b20Re&&b20Re()}else if(v.indexOf('fit:')===0){S.fit28=v.slice(4)==='1'?'1':'0';sv();W.b20Re&&b20Re()}")
i = s.rindex('</script>')
s = s[:i] + open('tools/patches/p629.js', encoding='utf8').read().lstrip('\n') + s[i:]
open(P, 'w', encoding='utf8').write(s)
print('ok')
