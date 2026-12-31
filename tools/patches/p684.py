# build 684 on 683. Run once in the repo folder. Sounds: tools/make-sounds684.py. Lock screen pictures: img/lock (made from our own Home pictures).
import json
p='index-dev.html';s=open(p,encoding='utf8').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a);s=s.replace(a,b)
r('var APPV=683,','var APPV=684,');r("var APPRULESV='Build 683","var APPRULESV='Build 684")
r("8[023])css$/","8[0234])css$/")
r("if(W.c83)D.head.appendChild(W.c83);","if(W.c83)D.head.appendChild(W.c83);if(W.c84)D.head.appendChild(W.c84);")
# done boxes become one line before the rest is cut to two rows
r("var G=$('.gd75:not(.s)',s),last=null,","var G=$('.gd75:not(.s)',s);if(W.dl84){W.dl84(s,G);G=$('.gd75:not(.s)',s)}var last=null,")
r("var g2=$('.gd75.s',s);if(g2)cut(","var g2=$('.gd75.s:not(.gd84)',s);if(g2)cut(")
r("W.b675={merge:merge,","W.b675={merge:merge,mn:mn,")
# lock screen picture
r("artwork:[{src:new URL(q.k==='j'?nama().p:'img/story/dhyanam.jpg',location.href).href}]","artwork:W.aw84?W.aw84():[{src:new URL('img/story/dhyanam.jpg',location.href).href}]")
# sounds of Narayana time
r("return n==='k'?'audio/bell/kaveri.m4a':","return n==='k'?'audio/bell/kaveri.m4a':/^(veena|flute|dawn)$/.test(n)?'audio/bell/'+n+'-soft.m4a':")
r("['k',['Kāverī river','కావేరి నది','कावेरी नदी']],","['veena',['Veena','వీణ','वीणा']],['flute',['Flute','వేణువు','बाँसुरी']],['dawn',['Temple at dawn','ఉదయపు ఆలయం','भोर का मंदिर']],['k',['Kāverī river','కావేరి నది','कावेरी नदी']],")
r("return /tanpura/.test(q.u)?96:8","return /tanpura|soft|kaveri|^blob/.test(q.u)?96:8")
# how a verse becomes yours: a plain number
r("c.r?T(c.r+' coming back',c.r+' మళ్ళీ వస్తాయి',c.r+' लौटेंगे')","c.r?T(c.r+(c.r===1?' verse':' verses')+' in revision','రివిజన్‌లో '+c.r+' శ్లోకాలు','दोहराने में '+c.r+' श्लोक')")
css=''.join(l.strip() for l in open('tools/patches/p684.css',encoding='utf8'))
i=s.rindex('</body>');s=s[:i]+open('tools/patches/p684.js',encoding='utf8').read().replace('__CSS__',json.dumps(css,ensure_ascii=False)).lstrip('\n')+s[i:]
open(p,'w',encoding='utf8').write(s)
