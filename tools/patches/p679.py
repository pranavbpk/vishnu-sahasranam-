# build 679 on 678. Run once in the repo folder. Icon art/sty/sym/gra.webp (palm-leaf book) is drawn by us.
import json,re
p='index-dev.html';s=open(p,encoding='utf8').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a);s=s.replace(a,b)
r('var APPV=678,','var APPV=679,');r("var APPRULESV='Build 678","var APPRULESV='Build 679")
r("7[01345678])css$/","7[013456789])css$/")
r("if(W.c78)D.head.appendChild(W.c78);","if(W.c78)D.head.appendChild(W.c78);if(W.c79)D.head.appendChild(W.c79);")
r("['ex','pad',T('Learn'","['ex','gra',T('Learn'")
# a line that is read alone names Him. "He" and "His" stay where the name was just said.
W=[("'Be with Him','ఆయనతో','उनके साथ'","'Nārāyaṇa time','నారాయణ సమయం','नारायण समय'"),
("'Nārāyaṇa time: be with Him now','నారాయణ సమయం: ఇప్పుడే ఆయనతో','नारायण समय: अभी उनके साथ'","'Nārāyaṇa time: begin now','నారాయణ సమయం: ఇప్పుడే మొదలు','नारायण समय: अभी शुरू'"),
("'Be with Him (one touch)','ఆయనతో (ఒక్క తాకిడి)','उनके साथ (एक स्पर्श)'","'Nārāyaṇa time (one touch)','నారాయణ సమయం (ఒక్క తాకిడి)','नारायण समय (एक स्पर्श)'"),
("'Be with Him','ఆయనతో ఉండండి','उनके साथ रहें'","'Be with Nārāyaṇa','నారాయణునితో ఉండండి','नारायण के साथ रहें'"),
("'Know Him','ఆయనను తెలుసుకోండి','उन्हें जानें'","'Know Nārāyaṇa','నారాయణుని తెలుసుకోండి','नारायण को जानें'"),
("'Japam with Him','ఆయనతో జపం','उनके साथ जप'","'Japam before the Lord','స్వామి ఎదుట జపం','भगवान के सामने जप'"),
("'His five forms','ఆయన ఐదు రూపాలు','उनके पाँच रूप'","'Five forms of Nārāyaṇa','నారాయణుని ఐదు రూపాలు','नारायण के पाँच रूप'"),
("'His twelve names','ఆయన పన్నెండు నామాలు','उनके बारह नाम'","'Twelve names of Nārāyaṇa','నారాయణుని పన్నెండు నామాలు','नारायण के बारह नाम'"),
("'Which name of His means','ఈ అర్థం ఉన్న ఆయన నామం ఏది','उनके किस नाम का अर्थ है'","'Which name of Nārāyaṇa means','ఈ అర్థం ఉన్న నారాయణ నామం ఏది','नारायण के किस नाम का अर्थ है'"),
("'His avatāras','ఆయన అవతారాలు','उनके अवतार'","'Avatāras of Nārāyaṇa','నారాయణుని అవతారాలు','नारायण के अवतार'"),
("'His conch, wheel, mace, sword and bow','ఆయన శంఖం,","'Nārāyaṇa’s conch, wheel, mace, sword and bow','నారాయణుని శంఖం,"),
("'उनके शंख, चक्र, गदा","'नारायण के शंख, चक्र, गदा"),
("'Kṛṣṇa says','కృష్ణుడు చెప్పినది','कृष्ण कहते हैं'","'Śrī Kṛṣṇa says','శ్రీకృష్ణుడు చెప్పినది','श्रीकृष्ण कहते हैं'")]
for a,b in W:
    assert a in s,a;s=s.replace(a,b)
s,n=re.subn(r"\['Greet the first person you meet as if He is there\.','[^']*','[^']*'\]","['Greet the first person you meet as if Śrī Kṛṣṇa is there.','మొదట కలిసేవారిలో శ్రీకృష్ణుడు ఉన్నారని భావించి పలకరించండి.','जो पहला व्यक्ति मिले, उसमें श्रीकृष्ण को मानकर नमस्कार करें।']",s);assert n==1,n
css=''.join(l.strip() for l in open('tools/patches/p679.css',encoding='utf8'))
js=open('tools/patches/p679.js',encoding='utf8').read().replace('__CSS__',json.dumps(css,ensure_ascii=False))
i=s.rindex('</body>');s=s[:i]+js.lstrip('\n')+s[i:]
open(p,'w',encoding='utf8').write(s)
