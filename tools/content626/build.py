#!/usr/bin/env python3
# Build 626: writes the Hindi meanings (nk.txt, tp.txt), the Hanuman Chalisa meanings (hc.txt) and the "Before you begin" cards (intro.json). Drafts for guru review.
import json,os
H=os.path.dirname(os.path.abspath(__file__));C=os.path.join(H,'../../content/stotras/')
L=lambda f:[l.rstrip('\n') for l in open(os.path.join(H,f),encoding='utf8') if l.strip()]
def put(name,d): open(C+name,'w',encoding='utf8').write(json.dumps(d,ensure_ascii=False,indent=1)+'\n')
for f,j in (('nk.txt','narayana-kavacham-meanings.json'),('tp.txt','tiruppavai-meanings.json')):
    d=json.load(open(C+j,encoding='utf8'));g=0;rows=L(f)
    for r in rows:
        p=r.split('|')
        if p[0]=='A': d['about']['hi']=p[1]
        elif p[0]=='G': d['groups'][g]=d['groups'][g][:6]+[p[1],p[2]];g+=1
        else:
            m=d['m'][p[0]]; m.update(ch=p[1],hi=p[2])
            if len(p)>3: m['ih']=p[3]
    assert g==len(d['groups'])
    for k,m in d['m'].items():
        assert m.get('ch') and m.get('hi') and len(m['hi'])>40,(f,k)
        if 'i' in m: assert m.get('ih'),(f,k)
    put(j,d)
m={}
for r in L('hc.txt'):
    k,c,ct,ch,en,te,hi=r.split('|');m[k]=dict(c=c,ct=ct,ch=ch,en=en,te=te,hi=hi)
assert len(m)==43
put('hanuman-chalisa-meanings.json',{'note':'Simple meanings of Hanuman Chalisa. Own words, drafts for guru review (20 Dec 2026).',
 'about':{'en':'Tulasīdās bows to his guru and asks Hanumān for strength and wisdom. Then he sings who Hanumān is, what he did for Śrī Rāma, and how he helps everyone who remembers him. The lesson is simple: great strength, used only to serve.',
  'te':'తులసీదాసు గురువుకు నమస్కరించి, బలం, బుద్ధి ఇవ్వమని హనుమంతుని అడుగుతాడు. తర్వాత హనుమంతుడు ఎవరు, శ్రీరాముని కోసం ఏమి చేశాడు, తలచుకున్నవారికి ఎలా సాయం చేస్తాడు అని పాడతాడు. ఇందులోని పాఠం ఒకటే: ఎంత బలం ఉన్నా, అది సేవ కోసమే.',
  'hi':'तुलसीदास गुरु को प्रणाम करके हनुमान जी से बल और बुद्धि माँगते हैं। फिर गाते हैं कि हनुमान जी कौन हैं, उन्होंने श्रीराम के लिए क्या किया, और स्मरण करने वालों की कैसे सहायता करते हैं। सीख सरल है: महान बल, केवल सेवा के लिए।'},
 'groups':[[1,2,'The opening prayer','ప్రారంభ ప్రార్థన','A clean mind, then strength and wisdom.','శుభ్రమైన మనసు, తర్వాత బలం, బుద్ధి.','आरंभ की प्रार्थना','निर्मल मन, फिर बल और बुद्धि।'],
  [3,10,'Who Hanumān is','హనుమంతుడు ఎవరు','His family, his form and his good qualities.','ఆయన కుటుంబం, రూపం, సద్గుణాలు.','हनुमान जी कौन हैं','उनका कुल, रूप और गुण।'],
  [11,22,'What he did for Rāma','రాముని కోసం చేసినవి','Sītā, Laṅkā, Sañjīvanī, Sugrīva and Vibhīṣaṇa.','సీత, లంక, సంజీవని, సుగ్రీవుడు, విభీషణుడు.','श्रीराम के लिए क्या किया','सीता, लंका, संजीवनी, सुग्रीव और विभीषण।'],
  [23,39,'How he helps us','మనకు ఎలా సాయం చేస్తాడు','Courage, protection and love for Rāma.','ధైర్యం, రక్షణ, రామభక్తి.','वे हमारी कैसे सहायता करते हैं','साहस, रक्षा और राम-भक्ति।'],
  [40,43,'What it gives, and the last prayer','ఫలశ్రుతి, చివరి ప్రార్థన','Tulasīdās asks Hanumān to live in his heart.','హనుమంతుణ్ణి తన హృదయంలో ఉండమని తులసీదాసు కోరతాడు.','फल और अंतिम प्रार्थना','तुलसीदास हनुमान जी से हृदय में बसने की प्रार्थना करते हैं।']],'m':m})
R=lambda *a:[list(x) for x in a]
put('intro.json',{'note':'"Before you begin" cards: icon, label key, en, te, hi. Drafts for guru review (20 Dec 2026).',
'lb':{'from':['Where it is from','ఎక్కడిది','कहाँ से है'],'who':['Who said it','ఎవరు చెప్పారు','किसने कहा'],'what':['What it is about','దేని గురించి','किस बारे में है'],'why':['What it gives','ఫలం','फल'],'when':['When to chant','ఎప్పుడు చదవాలి','कब पढ़ें']},
'tp':R(['📜','from','Thirty Tamil songs (pāśurams), part of the Divya Prabandham, the 4,000 songs of the Āḻvārs.','ముప్పై తమిళ పాశురాలు. ఆళ్వార్లు పాడిన నాలాయిర దివ్య ప్రబంధంలో భాగం.','तीस तमिल पाशुरम। आऴ्वारों के चार हज़ार गीतों, दिव्य प्रबंध, का भाग।'],
 ['🪷','who','Śrī Āṇḍāḷ (Godā Devī) of Śrīvilliputtūr, daughter of Periyāḻvār. She sang them to Śrī Kṛṣṇa.','శ్రీవిల్లిపుత్తూరులో పెరియాళ్వార్ కుమార్తె శ్రీ ఆండాళ్ (గోదాదేవి). శ్రీకృష్ణుని కోసం పాడింది.','श्रीविल्लिपुत्तूर की श्री आण्डाळ् (गोदा देवी), पेरियाऴ्वार की पुत्री। उन्होंने श्रीकृष्ण के लिए गाया।'],
 ['💛','what','Girls wake each other before dawn and go together to Kṛṣṇa. What they really ask for is to serve Him always.','అమ్మాయిలు తెల్లవారకముందే ఒకరినొకరు లేపుకుని కృష్ణుని దగ్గరకు వెళ్తారు. ఎప్పటికీ ఆయన సేవ చేయడమే వారి అసలు కోరిక.','कन्याएँ भोर से पहले एक-दूसरे को जगाकर कृष्ण के पास जाती हैं। उनकी सच्ची इच्छा सदा उनकी सेवा करना है।'],
 ['🌼','why','Pāśuram 30 says: those who sing all thirty receive the Lord’s grace and are happy everywhere.','30వ పాశురం: ముప్పై పాడేవారు స్వామి కృప పొంది, ఎక్కడైనా సంతోషంగా ఉంటారు.','30वाँ पाशुरम: जो तीसों गाते हैं, वे प्रभु की कृपा पाकर हर जगह सुखी रहते हैं।'],
 ['🌅','when','Early morning in Mārgaḻi (Dhanurmāsam), one a day. Many sing it all year.','ధనుర్మాసంలో తెల్లవారుజామున, రోజుకు ఒకటి. చాలామంది ఏడాదంతా పాడతారు.','धनुर्मास में भोर के समय, रोज़ एक। कई लोग पूरे वर्ष गाते हैं।']),
'nk':R(['📜','from','Śrīmad Bhāgavatam, book 6, chapter 8.','శ్రీమద్భాగవతం, 6వ స్కంధం, 8వ అధ్యాయం.','श्रीमद्भागवत, छठा स्कंध, आठवाँ अध्याय।'],
 ['🪷','who','King Parīkṣit asks and Śrī Śuka answers. He tells how Viśvarūpa taught this armour to Indra.','పరీక్షిత్తు మహారాజు అడగగా శ్రీ శుకుడు చెప్పాడు. విశ్వరూపుడు ఇంద్రునికి ఈ కవచం నేర్పిన కథ ఇది.','राजा परीक्षित पूछते हैं, श्री शुक उत्तर देते हैं। वे बताते हैं कि विश्वरूप ने इंद्र को यह कवच कैसे सिखाया।'],
 ['💛','what','Kavacham means armour. We ask Nārāyaṇa, in His many forms, to protect us in every place and at every hour.','కవచం అంటే రక్షణ. నారాయణుణ్ణి అనేక రూపాలలో, ప్రతి చోటా, ప్రతి వేళా కాపాడమని కోరతాం.','कवच यानी रक्षा का आवरण। हम नारायण से उनके अनेक रूपों में, हर जगह और हर समय रक्षा माँगते हैं।'],
 ['🌼','why','The verses say: one who holds it has no fear from anywhere (37, 41).','దీనిని ధరించినవారికి ఎక్కడి నుండీ భయం ఉండదని శ్లోకాలు చెబుతాయి (37, 41).','श्लोक कहते हैं: इसे धारण करने वाले को कहीं से भय नहीं (37, 41)।'],
 ['🌅','when','In the morning, before a journey, or when you are afraid. Learn the nyāsa (verses 4–10) from your guru.','ఉదయం, ప్రయాణానికి ముందు, లేదా భయం వేసినప్పుడు. న్యాసం (4–10) గురువు దగ్గర నేర్చుకోండి.','सुबह, यात्रा से पहले, या भय लगने पर। न्यास (4–10) अपने गुरु से सीखें।']),
'lk':R(['📜','from','A Sanskrit hymn with the 108 names of Śrī Mahālakṣmī, handed down in our tradition.','శ్రీ మహాలక్ష్మి 108 నామాల సంస్కృత స్తోత్రం. మన సంప్రదాయంలో తరతరాలుగా వస్తోంది.','श्री महालक्ष्मी के 108 नामों का संस्कृत स्तोत्र, जो हमारी परंपरा में चला आ रहा है।'],
 ['🪷','who','Devī (Pārvatī) asks, and Īśvara (Śiva) tells her these names.','దేవి (పార్వతి) అడగగా ఈశ్వరుడు (శివుడు) ఈ నామాలు చెప్పాడు.','देवी (पार्वती) पूछती हैं और ईश्वर (शिव) ये नाम बताते हैं।'],
 ['💛','what','Each name praises one quality of the Mother: kindness, beauty, purity, plenty. She is always with Nārāyaṇa.','ఒక్కో నామం అమ్మ ఒక్కో గుణాన్ని కీర్తిస్తుంది: దయ, అందం, పవిత్రత, సమృద్ధి. ఆమె ఎప్పుడూ నారాయణునితోనే ఉంటుంది.','हर नाम माता के एक गुण की स्तुति है: दया, सौंदर्य, पवित्रता, समृद्धि। वे सदा नारायण के साथ रहती हैं।'],
 ['🌼','why','The closing verses say it removes poverty and sorrow and brings every kind of well-being.','దారిద్ర్యం, దుఃఖం తొలగి అన్ని శుభాలు కలుగుతాయని ఫలశ్రుతి చెబుతుంది.','फलश्रुति कहती है कि इससे दरिद्रता और दुख मिटते हैं और हर प्रकार का कल्याण होता है।'],
 ['🌅','when','Every morning, and especially on Fridays. Many chant it before the Sahasranāmam.','ప్రతి ఉదయం, ముఖ్యంగా శుక్రవారం. చాలామంది సహస్రనామానికి ముందు చదువుతారు.','हर सुबह, विशेषकर शुक्रवार को। कई लोग इसे सहस्रनाम से पहले पढ़ते हैं।']),
'hc':R(['📜','from','Forty verses (chālīs means forty) with three dohās, in Awadhi, an old form of Hindi.','నలభై చౌపాయీలు (చాలీస్ అంటే నలభై), మూడు దోహాలు. పాత హిందీ అయిన అవధీ భాషలో ఉంది.','चालीस चौपाइयाँ और तीन दोहे, अवधी भाषा में।'],
 ['🪷','who','Gosvāmī Tulasīdās, the poet-saint who also wrote the Rāmcaritmānas. His name is in verse 40.','రామచరితమానస్ రాసిన భక్తకవి గోస్వామి తులసీదాసు. 40వ చౌపాయీలో ఆయన పేరు ఉంది.','रामचरितमानस के रचयिता, संत-कवि गोस्वामी तुलसीदास। चालीसवीं चौपाई में उनका नाम है।'],
 ['💛','what','Hanumān’s strength, wisdom and humility, and his love for Śrī Rāma.','హనుమంతుని బలం, జ్ఞానం, వినయం, శ్రీరామునిపై ఆయన ప్రేమ.','हनुमान जी का बल, बुद्धि, विनम्रता और श्रीराम के प्रति उनका प्रेम।'],
 ['🌼','why','The verses speak of courage, freedom from fear and trouble, and love for Rāma.','ధైర్యం, భయం, కష్టాల నుండి విముక్తి, రామభక్తి కలుగుతాయని ఇందులో ఉంది.','इसमें साहस, भय और संकट से मुक्ति तथा राम-भक्ति की बात कही गई है।'],
 ['🌅','when','Any day, morning or evening. Tuesdays and Saturdays are special for many.','ఏ రోజైనా, ఉదయం లేదా సాయంత్రం. మంగళ, శనివారాలు చాలామందికి విశేషం.','किसी भी दिन, सुबह या शाम। मंगलवार और शनिवार कई लोगों के लिए विशेष हैं।'])})
print('ok')
