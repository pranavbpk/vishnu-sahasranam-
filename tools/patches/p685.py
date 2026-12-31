# build 685 on 684: My sadhana, Today, Learn tabs on Home as they were in build 683. The painted arches of 684 are removed.
import re
p='index-dev.html';s=open(p,encoding='utf8').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:80]);s=s.replace(a,b)
r('var APPV=684,','var APPV=685,');r("var APPRULESV='Build 684 · 31 Dec 2026","var APPRULESV='Build 685 · 1 Jan 2027")
r("de.setAttribute('data-tb84',S.tb84||'p');","")
r("de.removeAttribute('data-tb84');","")
i=s.index("""+'</div></div><div class="rw68"><span>'+T('Three doors on Home'""");j=s.index("+'</div></div>'}",i+5)
s=s[:i]+s[j:]
r("case 'tb':S.tb84=a[1];sv();if($('#sh56 .hs75')){render();W.hs76()}else R();break;","")
r("hm:['Doors, morning, evening','తలుపులు, ఉదయం, సాయంత్రం','द्वार, सुबह, शाम']","hm:['Picture, morning, evening','చిత్రం, ఉదయం, సాయంత్రం','चित्र, सुबह, शाम']")
s,n=re.subn(r'html\[data-tb84=p\][^{}]*\{[^{}]*\}','',s);print('rules removed',n)
s=s.replace('/* the three doors of Home: a painting in each */','')
print('left',s.count('tb84'),[s[m.start()-60:m.start()+60] for m in re.finditer('tb84',s)])
open(p,'w',encoding='utf8').write(s)
