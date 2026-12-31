# build 681 on 680. Run once in the repo folder.
import re
p='index-dev.html';s=open(p,encoding='utf8').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a);s=s.replace(a,b)
r('var APPV=680,','var APPV=681,');r("var APPRULESV='Build 680","var APPRULESV='Build 681")
L="['Longer texts, to sit and read.','కూర్చుని చదువుకునే పెద్ద గ్రంథాలు.','बैठकर पढ़ने के बड़े ग्रंथ।']"
r("['Every text, to read, chant or print.','ప్రతి పాఠం, చదవడానికి, పఠించడానికి, ప్రింట్ చేయడానికి.','हर पाठ, पढ़ने, गाने या प्रिंट के लिए।']",L)
r("['Every text, to read, chant or print.','చదవడానికి, పఠించడానికి, ప్రింట్‌కి.','पढ़ने, गाने या प्रिंट के लिए।']",L)
r("['Open a book and pick the letters you read.','పుస్తకం తెరిచి మీకు వచ్చిన లిపి ఎంచుకోండి.','पुस्तक खोलें और अपनी लिपि चुनें।']","['Open a book and pick the letters you read. Auto moves the page for you.','పుస్తకం తెరిచి మీకు వచ్చిన లిపి ఎంచుకోండి. ఆటో పేజీని కదిలిస్తుంది.','पुस्तक खोलें और अपनी लिपि चुनें। ऑटो पृष्ठ को चलाता है।'],['The stotras you chant are in Stotras. Open one and tap Read.','మీరు పఠించే స్తోత్రాలు “స్తోత్రాలు”లో ఉన్నాయి. ఒకటి తెరిచి “చదవండి” నొక్కండి.','आपके स्तोत्र “स्तोत्र” में हैं। एक खोलें और “पढ़ें” दबाएँ।']")
r("T('Read, chant, print','చదవండి, ప్రింట్ చేయండి','पढ़ें, प्रिंट करें'),'s:bk'","T('Longer texts to read','పెద్ద గ్రంథాలు','बड़े ग्रंथ पढ़ें'),'s:bk'")
i=s.rindex('</body>');s=s[:i]+open('tools/patches/p681.js',encoding='utf8').read().lstrip('\n')+s[i:]
open(p,'w',encoding='utf8').write(s)
