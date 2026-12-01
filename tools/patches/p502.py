# Guru Dev build 502: IAST (scholarly English letters with marks) as an option for "English letters" (owner 2 Dec 2026)
# Made from the Sanskrit text by iastOf(); dash lines unchanged. Choice S.enst: '' simple (default) / 'ia' IAST.
import sys
F=sys.argv[1]
s=open(F,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a)
    assert c==n,(c,a[:90])
    s=s.replace(a,b)

rep('APPV=501,','APPV=502,')
JS=open('/home/claude/work/iast.js',encoding='utf-8').read().replace(
 "function enStyle(){try{",
 "var ENS=null;\nfunction enStyle(){var k=(S.enst||'')+'|'+(V?V.length:0);if(ENS===k)return;ENS=k;try{")
JS+="function b502(a,v){if(a==='enst'){S.enst=v==='ia'?'ia':'';sv();render();return true}return false}\n"
# put the helpers just before render()
rep("function render(top){","/* ===== b502 ===== */\n"+JS+"function render(top){enStyle();")
rep(" if(b491(a,v)||b492(a,v))return;"," if(b491(a,v)||b492(a,v)||b502(a,v))return;")
old="].map(function(x){return '<button class=\"chip\" data-act=\"main\" data-v=\"'+x[0]+'\" aria-pressed=\"'+(mn===x[0])+'\">'+x[1]+'</button>'}).join('')+'</div><div class=\"sgex\">Example: <span class=\"'+(mn==='te'?'te':mn==='en'?'enb':'sa')+'\">'+ex+'</span></div>'],"
new="].map(function(x){return '<button class=\"chip\" data-act=\"main\" data-v=\"'+x[0]+'\" aria-pressed=\"'+(mn===x[0])+'\">'+x[1]+'</button>'}).join('')+'</div>'+(mn==='en'?'<div class=\"chips enst\" style=\"margin-top:6px\">'+[['','Simple'],['ia','IAST (advanced)']].map(function(x){return '<button class=\"chip\" data-act=\"enst\" data-v=\"'+x[0]+'\" aria-pressed=\"'+((S.enst||'')===x[0])+'\">'+x[1]+'</button>'}).join('')+'</div><div class=\"mute\" style=\"font-size:.8rem;margin-top:2px\">IAST is the scholarly spelling with marks (ā ī ū ṣ ṇ ḥ ṁ). The read-aloud line still shows how to say it.</div>':'')+'<div class=\"sgex\">Example: <span class=\"'+(mn==='te'?'te':mn==='en'?'enb':'sa')+'\">'+ex+'</span></div>'],"
rep(old,new)
open(F,'w',encoding='utf-8').write(s)
print('ok')
