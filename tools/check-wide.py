# The wide check of builds 699 and 700: python3 tools/rserve.py 8765 first, then python3 tools/check-699.py <out folder>
# every kind of person x language x screen: pages open, nothing runs past the edge, no error, no Kavacham for others, buttons whole. Pictures of each are kept.
import asyncio,sys,os,json;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));from shot import *
O=sys.argv[1] if len(sys.argv)>1 else '/tmp/s700';os.makedirs(O,exist_ok=True)
DEV={'small-320':(320,568,1),'iphone-se':(375,667,1),'android-360':(360,740,1),'iphone-15':(393,852,1),'iphone-max':(430,932,1),'tablet':(820,1180,1),'desktop':(1440,900,0)}
NEW=['read','learn','know','daily','child','look','read.learn','daily.child']
OLD={'returning':{'own':0,'n':12},'done-today':{'own':0,'n':12,'done':1},'student':{'own':0,'n':30,'stu':1},'owner':{'own':1,'n':82}}
PG=['home','today','learn','practice','satsang','you','settings','stotras','stotra','chant','parayanam','sankalpam','handsfree','japam']
JS={'home':"HT='today';render(1);u76.tap('data-m67','tb:me')",'today':"HT='today';render(1);u76.tap('data-m67','tb:to')",'learn':"HT='today';render(1);u76.tap('data-m67','tb:ex')",'practice':"HT='prac';render(1)",'satsang':"HT='sat';render(1)",'you':"HT='me';render(1)",'settings':"HT='me';act86.yt('s')",'stotras':"x56.sec('st')",'stotra':"x56.sk('tp');x56.sec('sk')",'chant':"x56.sec('ch')",'parayanam':"x56.sec('pa')",'sankalpam':"x56.sec('sn')",'handsfree':"x56.sec('hf')",'japam':"x56.sec('jp')"}
LOOK="""()=>{const o=[],W=innerWidth,vis=e=>{const r=e.getBoundingClientRect(),c=getComputedStyle(e);return r.width>0&&r.height>0&&c.visibility!=='hidden'&&+c.opacity>.05};
 if(document.documentElement.scrollWidth>W+1)o.push('WIDE '+document.documentElement.scrollWidth);
 const scr=e=>{for(let p=e.parentElement;p&&p!==document.body;p=p.parentElement){const c=getComputedStyle(p);if(/auto|scroll|hidden|clip/.test(c.overflowX))return 1}return 0};
 document.querySelectorAll('#app button,#f94 button,#sh56 button').forEach(b=>{if(!vis(b))return;const r=b.getBoundingClientRect(),t=b.textContent.trim().replace(/\\s+/g,' ').slice(0,30);if((r.right>W+2||r.left<-2)&&!scr(b))o.push('EDGE '+t);if(b.scrollWidth>b.clientWidth+3&&getComputedStyle(b).overflowX!=='visible')o.push('CUT '+t);if(r.height<30&&r.width<30)o.push('TINY '+t)});
 const tx=(document.querySelector('#f94')||document.querySelector('#app')).innerText;if(tx.trim().length<40)o.push('EMPTY');
 if(/Kavacham|కవచం|कवच/.test(tx))o.push('NK');
 if(S.lang!=='en'){const L=tx.split('\\n').map(s=>s.trim()).filter(s=>/^[A-Za-z][A-Za-z ,.’'!?]{9,}$/.test(s)&&!/Sahasranama Guru|YouTube|WhatsApp|[āīūṛṇśṣ]/.test(s));if(L.length)o.push('ENGLISH '+[...new Set(L)].slice(0,4).join(' / '))}
 return o}"""
async def one(b,dev,lang,who,R,sem):
  async with sem:
    w,h,m=DEV[dev];c=await b.b.new_context(viewport={'width':w,'height':h},has_touch=bool(m),is_mobile=bool(m),timezone_id='Australia/Melbourne');pg=await c.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)[:160]))
    k=f'{dev}_{lang}_{who}'
    async def see(n):
        await pg.wait_for_timeout(450);x=await pg.evaluate(LOOK)
        if n!='first' and who in('owner','student'):x=[z for z in x if z!='NK']
        await pg.screenshot(path=f'{O}/{k}_{n}.jpg',type='jpeg',quality=72);R.append({'dev':dev,'lang':lang,'who':who,'page':n,'bad':x+['ERR '+e for e in er]});er.clear()
    try:
        await pg.goto('http://localhost:8765/index-dev.html');await pg.wait_for_timeout(2400)
        if who in NEW:
            await pg.click(f'#f94 [data-m86="fl:{lang}"]');await see('first')
            if who=='look':await pg.click('#f94 [data-m86="f9:look"]')
            else:
                for z in who.split('.'):await pg.click(f'#f94 [data-m86="fp99:{z}"]')
                await pg.click('#f94 [data-m86=fc99]')
            await see('choices');await pg.click('#f94 .go');await pg.wait_for_timeout(900)
        else:
            o=OLD[who];await pg.evaluate("()=>{const o=document.querySelector('#f94');if(o)o.remove();document.documentElement.classList.remove('f94on');A97.dr=null}")
            await pg.evaluate(SET,{'st':1,'lang':lang,'own':o['own'],'n':o['n'],'main':'sa' if lang=='hi' else 'te'})
            if o.get('stu'):await pg.evaluate("()=>{S.swinv=1;sv()}")
            if o.get('done'):await pg.evaluate("()=>{S.doneDay=tdy();S.rev={};S.pos=12;S.dayv={[tdy()]:{l:[12],r:[],k:[]}};b669.sp().it={l:{on:1,w:'m'},v:{on:1,w:'m'}};S.am97={v:{a:1,b:10,c:108}};lg69('v');sv();render(1)}")
        for p in PG:
            await pg.evaluate("(j)=>{try{x56.shut()}catch(e){}try{x56.sec('')}catch(e){}OWNP=null;HMS='';LP='';view='home';(0,eval)(j);scrollTo(0,0)}",JS[p]);await see(p)
            if p=='home':
                await pg.evaluate("()=>{const e=document.querySelector('.g89,.c94,.no99');if(e)scrollTo(0,e.getBoundingClientRect().top+scrollY-110)}");await see('home2')
    except Exception as e:R.append({'dev':dev,'lang':lang,'who':who,'page':'?','bad':['STOP '+str(e)[:200]]})
    await c.close()
async def main():
    R=[];J=[]
    for w in list(NEW)+list(OLD):
        for l in('en','te','hi'):J.append(('iphone-15',l,w))
    for d in DEV:
        if d!='iphone-15':J+=[(d,l,w) for l,w in(('en','daily.child'),('te','read'),('hi','learn'),('te','owner'),('en','done-today'),('hi','returning'))]
    J=list(dict.fromkeys(J))
    async with B() as b:
        sem=asyncio.Semaphore(4);await asyncio.gather(*[one(b,*j,R,sem) for j in J])
    json.dump(R,open(O+'/result.json','w'),ensure_ascii=False,indent=0);bad=[r for r in R if r['bad']]
    print('runs',len(J),'screens',len(R),'with a note',len(bad));from collections import Counter,defaultdict
    D=defaultdict(list)
    for r in bad:
        for x in r['bad']:D[x[:90]].append(f"{r['dev']}/{r['lang']}/{r['who']}/{r['page']}")
    for x,y in sorted(D.items(),key=lambda z:-len(z[1])):print(len(y),x,'|',', '.join(y[:3]))
asyncio.run(main())
