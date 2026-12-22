#!/usr/bin/env python3
# Build 632: one part per verse for every stotra, so reading and learning use the same screens.
# Writes content/stotras/{lakshmi-verses,tiruppavai-learn,narayana-kavacham-learn,lakshmi-verses-meanings}.json. Drafts for guru review.
# mk = number of the verse in the meanings, pictures and recordings of that stotra.
import json,os,re
H=os.path.dirname(os.path.abspath(__file__));C=os.path.join(H,'../../content/stotras/')
rd=lambda n:json.load(open(C+n,encoding='utf8'))
def put(n,d): open(C+n,'w',encoding='utf8').write(json.dumps(d,ensure_ascii=False,indent=1)+'\n')
# Lakshmi
P=rd('lakshmi-ashtottaram.json')['parts'];A=[]
def add(chip,lb,te,hi,l): A.append(dict(k=chip.lower(),lb=lb,te=te,hi=hi,chip=chip,l=l))
o=[x for x in P[0]['l'] if x!='~'];g=[o[0:3],o[3:6],o[6:8],o[8:10],o[10:12],o[12:14],o[14:]]
for i,l in enumerate(g):add('O%d'%(i+1),'Opening %d'%(i+1),'పూర్వ భాగం %d'%(i+1),'आरंभ %d'%(i+1),l)
d=P[1]['l'];q=d.index('~')
for i,l in enumerate([d[:q],d[q+1:]]):add('D%d'%(i+1),'Dhyānam %d'%(i+1),'ధ్యానం %d'%(i+1),'ध्यानम् %d'%(i+1),l)
s=P[2]['l'];assert len(s)==28
for i in range(14):add(str(i+1),'Verse %d'%(i+1),'శ్లోకం %d'%(i+1),'श्लोक %d'%(i+1),[s[2*i],re.sub(r'॥\s*\d+\s*॥','॥',s[2*i+1])])
d=P[3]['l'];q=d.index('~')
for i,l in enumerate([d[:q],d[q+1:]]):add('P%d'%(i+1),'Prayer %d'%(i+1),'ప్రార్థన %d'%(i+1),'प्रार्थना %d'%(i+1),l)
f=[x for x in P[4]['l'] if x!='~'];assert len(f)==12
for i,l in enumerate([f[0:2],f[2:4],f[4:6],f[6:8],f[8:]]):add('F%d'%(i+1),'Phala-śruti %d'%(i+1),'ఫలశ్రుతి %d'%(i+1),'फलश्रुति %d'%(i+1),l)
a=[x for p in P for x in p['l'] if x!='~'];b=[x for p in A for x in p['l']]
n=lambda z:[re.sub(r'\s*॥\s*\d*\s*॥?\s*$','',x) for x in z]
assert n(a)==n(b) and len(A)==30
put('lakshmi-verses.json',dict(id='lk',note="Same text as lakshmi-ashtottaram.json, one part per verse.",parts=A))
m={}
for i,r in enumerate(x for x in open(os.path.join(H,'lk.txt'),encoding='utf8').read().split('\n') if x):
    k,c,ct,ch,en,te,hi=r.split('|');assert k==A[i]['chip'],k
    m[str(i+1)]=dict(c=c,ct=ct,ch=ch,en=en,te=te,hi=hi)
assert len(m)==30
put('lakshmi-verses-meanings.json',{'note':'Simple meanings of Lakshmi Ashtottaram. Own words, drafts for guru review (22 Dec 2026).',
 'about':{'en':'Devī (Pārvatī) asks Īśvara (Śiva) for the 108 names of Mahālakṣmī. He tells them in fourteen verses. Each name shows one side of the Mother: knowledge, patience, kindness, plenty. She lives on Viṣṇu’s chest, and through Her we reach Him.',
 'te':'దేవి (పార్వతి) మహాలక్ష్మి 108 నామాలు చెప్పమని ఈశ్వరుణ్ణి అడుగుతుంది. ఆయన పద్నాలుగు శ్లోకాలలో చెబుతాడు. ఒక్కో నామం అమ్మ ఒక్కో గుణాన్ని చూపుతుంది: విద్య, ఓర్పు, దయ, సమృద్ధి. ఆమె విష్ణువు వక్షస్థలంలో ఉంటుంది. ఆమె ద్వారానే మనం ఆయనను చేరతాం.',
 'hi':'देवी (पार्वती) ईश्वर (शिव) से महालक्ष्मी के 108 नाम पूछती हैं। वे चौदह श्लोकों में बताते हैं। हर नाम माता का एक गुण दिखाता है: विद्या, क्षमा, दया, समृद्धि। वे विष्णु के वक्ष पर रहती हैं और उन्हीं के द्वारा हम उन तक पहुँचते हैं।'},
 'groups':[[1,7,'The question','ప్రశ్న','Devī asks, Īśvara agrees to tell.','దేవి అడుగుతుంది, ఈశ్వరుడు చెబుతాడు.','प्रश्न','देवी पूछती हैं, ईश्वर बताते हैं।'],
 [8,9,'Dhyānam','ధ్యానం','See the Mother in your mind.','మనసులో అమ్మను చూడండి.','ध्यानम्','मन में माता को देखें।'],
 [10,23,'The 108 names','108 నామాలు','Fourteen verses. This is the heart of the hymn.','పద్నాలుగు శ్లోకాలు. ఇదే స్తోత్రం ముఖ్య భాగం.','108 नाम','चौदह श्लोक। यही स्तोत्र का मुख्य भाग है।'],
 [24,25,'Prayer','ప్రార్థన','Mother, be kind to us always.','అమ్మా, ఎప్పుడూ దయ చూపు.','प्रार्थना','माँ, सदा कृपा करें।'],
 [26,30,'Phala-śruti','ఫలశ్రుతి','What chanting it gives.','చదివితే కలిగే ఫలం.','फलश्रुति','पढ़ने का फल।']],'m':m})
# Tiruppavai: taniyan in 3, then 30
T=rd('tiruppavai.json')['parts'];t=T[0]['l'];q=[i for i,x in enumerate(t) if x=='~'];L=[]
for i,l in enumerate([t[:q[0]],t[q[0]+1:q[1]],t[q[1]+1:]]):L.append(dict(k='0',mk=0,lb='Taniyan %d'%(i+1),chip='T%d'%(i+1),l=l))
for i in range(1,31):L.append(dict(k=str(i),mk=i,lb='Pāśuram %d'%i,chip=str(i),l=[x for x in T[i]['l'] if x!='~']))
assert all(len(p['l']) in(4,8) for p in L),[len(p['l']) for p in L]
put('tiruppavai-learn.json',dict(id='tp',parts=L))
# Narayana Kavacham: dhyanam + 42 (same split as nkD() in the reader)
N=rd('narayana-kavacham.json')['parts'];dh=N[0]['l'];L=[dict(k='0',mk=0,lb='Dhyānam',chip='D',l=dh[1:])];b=[]
for p in N[1:]:
    for l in p['l']:
        if l[0]=='@' or l=='~' or re.match(r'(అథ|ఇతి) శ్రీమద్భాగవతే',l):continue
        x=re.search(r'\s*॥\s*(\d+)\s*॥\s*$',l);b.append(l[:x.start()]+' ॥' if x else l)
        if x:i=len(L);assert int(x[1])==i;L.append(dict(k=str(i),mk=i,lb='Verse %d'%i,chip=str(i),l=b));b=[]
print('left over',b);assert len(L)==43
put('narayana-kavacham-learn.json',dict(id='nk',parts=L))
