import asyncio,html
from playwright.async_api import async_playwright
V='''శ్రీ పన్నగాద్రి వర శిఖరాగ్రవాసునకు పాపాంధకార ఘన భాస్కరునకూ
ఆ పరమాత్మునకు నిత్యానపాయినియైన మా పాలి అలమేలుమంగమ్మకూ
శరణన్న దాసులకు వరమిత్తునని బిరుదు ధరియించియున్న పరదైవమునకూ
మరువ వలదీ బిరుదు నిరతమని పతిని ఏమరనియ్య నలమేలు మంగమ్మకూ
ఆనంద నిలయ మందనిశంబు వసియించి దీనులను రక్షించు దేవునకునూ
కానుకల నొనగూర్చి ఘనముగా విభుని సన్మానించు అలమేలుమంగమ్మకూ
పరమొసగ నా వంతు నరులకని వైకుంఠ మరచేత చూపు జగదాత్మునకునూ
సిరులొసగ తనవంతు సిద్ధమని నాయకుని ఉరముపై కొలువున్న శరధిసుతకూ
తెలివితో ముడుపు లిటు తెమ్ము తెమ్మని పరుష నళికించి కై కొనెడి అచ్యుతునకూ
ఎలమి పాకంబు జేయించి అందరకన్న మలయ కెపుడొసగే మహామాతకూ
మరియు చిత్రవిచిత్ర మంటపావళులకును తిరువీధులకు, దివ్యతీర్థములకూ
పరగ ఘన గోపుర ప్రాకారతతులకును చిరములై తగు కనక శిఖరములకూ
తరచైన ధర్మసత్రములకును, ఫలపుష్ప భరిత శృంగారవన పంక్తులకునూ,
మురువొప్పు ఉగ్రాణములకు, బొక్కసములకు సరసంబులగు పాకశాలలకునూ
అహివైరి ముఖ్య వాహనములకు, గొడుగులకు రహి నొప్ప మకర తోరణములకునూ
బహువిధ ధ్వజములకు, పటువాద్య వితతులకు విహిత సత్కల్యాణ వేదికలకూ
దరచక్ర ముఖ్య సాధనములకు, మణిమయా భరణ దివ్యాంబర ప్రతతులకునూ,
కరచరణ ముఖ్యాంగ గణ సహితమై, శుభా కరమైన దివ్య మంగళమూర్తికీ
కలిత సుజ్ఞానాది కల్యాణ గుణములకు బలమొప్పు నమిత ప్రభావమునకూ
వలగొనిన సకల పరివార దేవతలకును చెలగి పనులొనరించు సేవకులకూ
అలరగా బ్రహ్మోత్సవాదులై సంతతము వలనొప్పు నిత్యోత్సవంబులకునూ
పొలుపొందు విశ్వప్రభుత్వ మూలంబునకు నలువొందు వర విమానంబులకునూ
అరయ తరిగొండ నరహరి యగుచు నందరికి వరము లొసగే శ్రీనివాసునకునూ
మురియుచును విశ్వతోముఖునిట్లు భరియించి సిరుల వెలయుచునుండు శేషాద్రికీ'''.split('\n')
assert len(V)==24
R='<div class="ref"><img src="S/lot.webp">జయమంగళం నిత్య శుభ మంగళం<br>జయమంగళం నిత్య శుభ మంగళం</div>'
def v(i):return f'<div class="v"><i>{i+1}</i><p>{V[2*i]}</p><p>{V[2*i+1]}</p></div>'
hd='<header><img src="S/dip.webp"><h1>ముత్యాల హారతి</h1><div class="by">తరిగొండ వెంగమాంబ</div><div class="en">Muthyala Harathi</div></header>'
# owner, 28 Dec: the two refrain lines come after every verse (file muthyala-harathi-te2.pdf)
w=lambda *a:''.join(v(i)+R for i in a)
pg=[hd+w(0),w(1,2),w(3,4),w(5,6),w(7,8),w(9,10),w(11)+'<footer><img src="S/dip.webp"><b>ఓం నమో వేంకటేశాయ</b></footer>']
css='''@font-face{font-family:T;src:url(F/tiro-telugu/package/files/tiro-telugu-telugu-400-normal.woff2)}@font-face{font-family:H;src:url(F/ramabhadra/package/files/ramabhadra-telugu-400-normal.woff2)}@font-face{font-family:L;src:url(F/tiro-telugu/package/files/tiro-telugu-latin-400-normal.woff2)}
@page{size:148mm 210mm;margin:0}*{box-sizing:border-box}body{margin:0;font-family:T,L;color:#3a1410}
.p:first-of-type .v p{font-size:16.5pt}.p{position:relative;width:148mm;height:210mm;padding:13mm 13mm 15mm;background:radial-gradient(circle at 50% 30%,#fffdf5,#fdf1d6);page-break-after:always;display:flex;flex-direction:column;justify-content:space-evenly;overflow:hidden}.p:last-child{page-break-after:auto}
.p::before{content:"";position:absolute;inset:5mm;border:.5mm solid #b8862b;border-radius:3mm}.p::after{content:"";position:absolute;inset:6.4mm;border:.2mm solid #d9b56a;border-radius:2mm}
.p>*{position:relative;z-index:1}.no{position:absolute!important;bottom:7.6mm;left:0;right:0;text-align:center;font:9pt L;color:#8a5a1c}
header{text-align:center}header img{height:15mm}h1{font:400 31pt/1.25 H;color:#8e1b23;margin:0}.by{font-size:15pt;color:#5a3210}.en{font:12pt L;color:#8a5a1c;margin-top:.5mm}
.v{position:relative;text-align:center;padding:0 1mm}.v i{display:inline-block;min-width:8mm;height:8mm;line-height:8.3mm;border-radius:50%;background:#8e1b23;color:#ffe9b8;font:11pt/8.2mm L;font-style:normal;margin-bottom:1mm}.v p{margin:0 0 1.6mm;font-size:18pt;line-height:1.5;text-wrap:balance}
.ref{text-align:center;background:#fbe3a8;border:.3mm solid #d9a62e;border-radius:5mm;padding:2.6mm 4mm;font-size:17pt;line-height:1.5;color:#8e1b23}.ref img{display:block;height:7mm;margin:-6.5mm auto 0}
footer{text-align:center;color:#8e1b23;font-size:19pt}footer img{height:26mm;display:block;margin:0 auto 3mm}'''
h='<html lang="te"><meta charset="utf-8"><title>ముత్యాల హారతి · Muthyala Harathi</title><style>'+css+'</style>'+''.join(f'<div class="p">{x}<div class="no">{i+1}</div></div>' for i,x in enumerate(pg))
h=h.replace('S/','file:///home/claude/repo/art/sty/sym/').replace('F/','file:///home/claude/w/fonts/')
open('/home/claude/w/pdf/m.html','w').write(h)
async def m():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--allow-file-access-from-files']);g=await b.new_page();await g.goto('file:///home/claude/w/pdf/m.html');await g.wait_for_timeout(600)
        print(await g.evaluate("()=>[...document.querySelectorAll('.p')].map(p=>[p.scrollHeight,p.clientHeight])"))
        await g.pdf(path='/home/claude/w/pdf/Muthyala-Harathi-Telugu.pdf',prefer_css_page_size=True,print_background=True);await b.close()
asyncio.run(m())
