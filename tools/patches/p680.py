# build 680 on 679. Run once in the repo folder.
import json
p='index-dev.html';s=open(p,encoding='utf8').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a);s=s.replace(a,b)
r('var APPV=679,','var APPV=680,');r("var APPRULESV='Build 679","var APPRULESV='Build 680")
r("7[013456789])css$/","7[013456789]|80)css$/")
r("if(W.c79)D.head.appendChild(W.c79);","if(W.c79)D.head.appendChild(W.c79);if(W.c80)D.head.appendChild(W.c80);")
# Auto also in the PDF reader, the full chant page, Dhyanam and the full text
r("function box(){if($('#b26ab')","function box(){var p8=$('#b14pd .pd-s');if($('#b14pd'))return p8&&p8.scrollHeight>p8.clientHeight*1.3?{e:p8,k:'pdf'}:null;if($('#b26ab')")
r("if(a&&a.v==='read')return {e:x,k:'read'}}return null}","if(a&&a.v==='read')return {e:x,k:'read'}}else if(W.bx80)return W.bx80();return null}")
r("var f=b.k==='wm'?null:$('#b20tp .t20-b'),","var f=b.k==='pdf'?$('#b14pd .pd-f'):b.k==='wm'||b.k==='win'?null:$('#b20tp .t20-b'),")
r(":'<button data-m70=\"au\">▶ '+T('Auto','ఆటో','ऑटो')+'</button>';",":'<button data-m70=\"au\">▶ '+T('Auto','ఆటో','ऑटो')+'</button>'+(b.k==='all'?'<button data-m80=\"fs:-1\" aria-label=\"'+T('Smaller letters','చిన్న అక్షరాలు','छोटे अक्षर')+'\">A−</button><button data-m80=\"fs:1\" aria-label=\"'+T('Bigger letters','పెద్ద అక్షరాలు','बड़े अक्षर')+'\">A+</button>':'');")
r("T('Move with me','నాతో కదులు','साथ चलें')","T('Auto','ఆటో','ऑटो')",2)
css=''.join(l.strip() for l in open('tools/patches/p680.css',encoding='utf8'))
js=open('tools/patches/p680.js',encoding='utf8').read().replace('__CSS__',json.dumps(css,ensure_ascii=False))
i=s.rindex('</body>');s=s[:i]+js.lstrip('\n')+s[i:]
open(p,'w',encoding='utf8').write(s)
