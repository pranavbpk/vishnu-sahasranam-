#!/usr/bin/env python3
# Build 635: adds to content/stotras/*-meanings.json
#   g/gt/gh = the "In short" line (a full sentence; the older c/ct/ch titles stay as headings and picture labels)
#   s/st/sh = one short line above the verse (b636); without it the title c is used. g then opens the full meaning
#   p/pt/ph = label under the picture, where it differs from c
#   f       = names on the figures of a picture: [x %, y %, name (Telugu letters), word in the verse or '', English, Telugu, Hindi]
#   fw      = widths (%) of the panels of a wide strip: then the names stand under the panels
# Run again after tools/content626 or content632/build.py. All drafts for guru review.
import json,os
H=os.path.dirname(os.path.abspath(__file__));C=os.path.join(H,'../../content/stotras/')
FN=dict(nk='narayana-kavacham',hc='hanuman-chalisa',lk='lakshmi-verses',tp='tiruppavai')
rd=lambda n:json.load(open(C+n,encoding='utf8'))
D={k:rd(v+'-meanings.json') for k,v in FN.items()}
def rows(f):
    for l in open(os.path.join(H,f),encoding='utf8').read().split('\n'):
        if l: r=l.split('|');assert len(r)==5,l;yield r
for f,ks in (('line.txt',('s','st','sh')),('short.txt',('g','gt','gh')),('pics.txt',('p','pt','ph'))):
    for i,n,*t in rows(f):
        m=D[i]['m'].setdefault(n,{})
        for k,x in zip(ks,t): m[k]=x
F={
 1:[[17,97,'పరీక్షిత్','','asks','అడుగుతున్నాడు','पूछ रहे हैं'],[50,82,'శ్రీశుక','','answers','చెబుతున్నాడు','बता रहे हैं'],[80,56,'ఇంద్ర','','kept safe','రక్షణ పొందాడు','सुरक्षित रहे']],
 3:[[24,96,'శ్రీశుక','','speaks','చెబుతున్నాడు','कह रहे हैं'],[67,48,'విశ్వరూప','','gave the armour','కవచం ఇచ్చాడు','कवच दिया'],[80,97,'పరీక్షిత్','','listens','వింటున్నాడు','सुन रहे हैं']],
 13:[[20,72,'మత్స్య','జలేషు','in water','నీటిలో','जल में'],[82,68,'త్రివిక్రమ','ఖే','in the sky','ఆకాశంలో','आकाश में'],[48,98,'వామన','స్థలేషు','on land','నేలపై','धरती पर']],
 15:[[26,98,'వరాహ','అధ్వని','on the road','దారిలో','मार्ग में'],[78,98,'రామ','అద్రికూటేషు','on mountain tops','కొండలపై','पर्वतों पर']],
 16:[[12,50,'నారాయణ','','from carelessness','అజాగ్రత్త నుండి','प्रमाद से'],[42,50,'నర','','from pride','గర్వం నుండి','अभिमान से'],[80,50,'దత్తాత్రేయ','','from losing yoga','యోగభంగం నుండి','योग टूटने से'],[50,98,'కపిల','','from the ties of karma','కర్మబంధం నుండి','कर्म-बंधन से']],
 17:[[0,0,'సనత్కుమార','','from desire','కోరిక నుండి','काम से'],[0,0,'హయగ్రీవ','','from disrespect','అమర్యాద నుండి','अनादर से'],[0,0,'నారద','','from faults in worship','పూజా లోపాల నుండి','पूजा की भूलों से'],[0,0,'కూర్మ','','from every hell','నరకాల నుండి','नरकों से']],
 18:[[20,49,'ధన్వన్తరి','','from harmful food','చెడు ఆహారం నుండి','अपथ्य से'],[82,49,'ఋషభ','','from fear','భయం నుండి','भय से'],[50,76,'యజ్ఞ','','from blame','నింద నుండి','निंदा से'],[18,98,'బలరామ','','from harm by people','జనుల హాని నుండి','लोगों की हानि से'],[82,98,'శేష','','from serpents','సర్పాల నుండి','सर्पों से']],
 19:[[17,98,'వ్యాస','','from ignorance','అజ్ఞానం నుండి','अज्ञान से'],[50,82,'బుద్ధ','','from carelessness','అజాగ్రత్త నుండి','प्रमाद से'],[84,98,'కల్కి','','from the faults of Kali','కలి దోషాల నుండి','कलि के दोषों से']],
 20:[[0,0,'కేశవ','ప్రాతః','early morning','ఉదయం','प्रातःकाल'],[0,0,'గోవిన్ద','ఆసంగవమ్','mid-morning','పొద్దెక్కాక','दिन चढ़े'],[0,0,'నారాయణ','ప్రాహ్ణే','before noon','మధ్యాహ్నానికి ముందు','दोपहर से पहले'],[0,0,'విష్ణు','మధ్యన్దినే','noon','మధ్యాహ్నం','दोपहर']],
 21:[[0,0,'మధుసూదన','అపరాహ్ణే','afternoon','మధ్యాహ్నం తర్వాత','दोपहर बाद'],[0,0,'మాధవ','సాయం','evening','సాయంకాలం','साँझ'],[0,0,'హృషీకేశ','దోషే','nightfall','రాత్రి మొదలు','रात का आरंभ'],[0,0,'పద్మనాభ','నిశీథే','midnight','అర్ధరాత్రి','आधी रात']],
 22:[[0,0,'శ్రీవత్సధామా','అపరరాత్రే','late night','రాత్రి చివర','पिछली रात'],[0,0,'జనార్దన','ప్రత్యూషే','before dawn','తెల్లవారుజాము','भोर से पहले'],[0,0,'విశ్వేశ్వర','అనుసన్ధ్యమ్','each twilight','ప్రతి సంధ్యవేళ','हर संध्या'],[0,0,'దామోదర','ప్రభాతే','daybreak','తెల్లవారగానే','प्रभात']],
 29:[[26,98,'గరుడ','','','',''],[74,98,'విష్వక్సేన','','','','']],
 35:[[22,97,'విశ్వరూప','','gives','ఇస్తున్నాడు','दे रहे हैं'],[80,97,'ఇంద్ర','','receives','స్వీకరిస్తున్నాడు','ले रहे हैं']],
}
W={17:[22,24,24.1,29.9],20:[23.8,26.3,25.2,24.7],21:[23.4,20.3,26.4,29.9],22:[24.6,24.7,24.7,26]}
for n,f in F.items():
    m=D['nk']['m'][str(n)];m['f']=f
    if n in W:m['fw']=W[n]
# the three taniyans had no meaning yet
D['tp']['m']['0'].update(g='Before singing, we bow to Āṇḍāḷ, who gave the Lord a garland of flowers and a garland of songs.',
 gt='పాడే ముందు, స్వామికి పూలమాల, పాటలమాల ఇచ్చిన ఆండాళ్‌కు నమస్కరిస్తాం.',gh='गाने से पहले हम आण्डाळ् को प्रणाम करते हैं, जिन्होंने प्रभु को फूलों और गीतों की माला दी।',
 en='I bow again and again to Godā, who woke Kṛṣṇa as He slept beside Nappinnai, reminded Him of His own promise to protect us, and held Him with the garland she had worn. She is Āṇḍāḷ of Śrīvilliputtūr, who sang the Tiruppāvai for Śrī Raṅganātha. Dear one who gave the garland you wore, help us too to belong to the Lord.',
 te='నప్పిన్నై దగ్గర నిద్రిస్తున్న కృష్ణుణ్ణి మేల్కొలిపి, మనలను కాపాడతానన్న ఆయన మాటను గుర్తు చేసి, తాను ధరించిన మాలతో ఆయనను కట్టిపడేసిన గోదాదేవికి పదే పదే నమస్కారం. ఆమె శ్రీవిల్లిపుత్తూరు ఆండాళ్, శ్రీరంగనాథుని కోసం తిరుప్పావై పాడింది. ధరించిన మాలను ఇచ్చిన తల్లీ, మేమూ స్వామికే చెందేలా సాయం చెయ్యి.',
 hi='उन गोदा को बार-बार प्रणाम, जिन्होंने नप्पिन्नै के पास सोए कृष्ण को जगाया, हमारी रक्षा का उनका वचन याद दिलाया और अपनी पहनी हुई माला से उन्हें बाँध लिया। वे श्रीविल्लिपुत्तूर की आण्डाळ् हैं, जिन्होंने श्री रंगनाथ के लिए तिरुप्पावै गाई। पहनी हुई माला देने वाली माँ, हमें भी प्रभु का होने में सहायता करें।')
for v in D['lk']['m'].values():
    v['f']=[[14,98,'గరుడ','','','',''],[36,72,'నారాయణ','','','',''],[78,76,'మహాలక్ష్మీ','','','','']]
for k in ('nk','hc','lk'):
    for n,v in D[k]['m'].items(): assert v.get('g') or n in('43','44'),(k,n)
for k,v in FN.items(): open(C+v+'-meanings.json','w',encoding='utf8').write(json.dumps(D[k],ensure_ascii=False,indent=1)+'\n')
print({k:len(d['m']) for k,d in D.items()})
