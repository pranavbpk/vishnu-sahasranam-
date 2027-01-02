# Named phones and tablets with their real size, sharpness and browser name: python3 tools/rserve.py 8765 first, then python3 tools/check-devices.py <out>
# Held sideways the app shows 'Please turn your phone upright', on purpose.
import asyncio,sys,os,re,json;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));from shot import *
src=open(os.path.dirname(os.path.abspath(__file__))+'/check-wide.py').read();LOOK=eval('"""'+re.search(r'LOOK="""(.*?)"""',src,re.S)[1]+'"""');JS=eval(re.search(r'\nJS=(\{.*?\})\n',src)[1])
O=sys.argv[1] if len(sys.argv)>1 else '/tmp/dev700';os.makedirs(O,exist_ok=True)
NM=['iPhone SE','iPhone 8','iPhone XR','iPhone 12 Mini','iPhone 12','iPhone 13 Pro','iPhone 14 Plus','iPhone 15','iPhone 15 Pro Max','Galaxy S5','Galaxy S8','Galaxy S9+','Galaxy A55','Galaxy S24','Pixel 5','Pixel 7','Moto G4','Nexus 5X','iPad Mini','iPad (gen 7)','iPad Pro 11','Galaxy Tab S4','Galaxy Tab S9','Desktop Chrome']
TI=['lo','ks','ma','pl','op','sl','s','g','p'];CO=['','u','s','o','h','i','d','r','b','v','k','n','j','q','p','w','g','e'];LG=['en','te','hi'];PG=['home','today','you','chant','parayanam','sankalpam','handsfree','satsang']
async def one(b,i,n,R,sem):
  async with sem:
    d=dict(b.p.devices[n]);d.pop('default_browser_type',None);l=LG[i%3];c=await b.b.new_context(**d,timezone_id='Australia/Melbourne');pg=await c.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)[:150]));k=re.sub(r'\W+','-',n)
    async def see(x):
        await pg.wait_for_timeout(420);bad=await pg.evaluate(LOOK);await pg.screenshot(path=f'{O}/{k}_{x}.jpg',type='jpeg',quality=70,scale='css');R.append([n,l,x,bad+er]);er.clear()
    try:
        await pg.goto('http://localhost:8765/index-dev.html');await pg.wait_for_timeout(2500);await pg.click(f'#f94 [data-m86="fl:{l}"]');await see('first')
        for z in('daily','child'):await pg.click(f'#f94 [data-m86="fp99:{z}"]')
        await pg.click('#f94 [data-m86=fc99]');await see('choices');await pg.click('#f94 .go');await pg.wait_for_timeout(900)
        for p in PG:
            await pg.evaluate("(j)=>{x56.shut();x56.sec('');OWNP=null;HMS='';LP='';view='home';(0,eval)(j);scrollTo(0,0)}",JS[p]);await see(p)
        for t in range(9):
            await pg.evaluate("([t,c,j])=>{x56.shut();x56.sec('');view='home';S.tt68=t;S.tc70=c;(0,eval)(j);const e=document.querySelector('#h36 .ns57');scrollTo(0,Math.max(0,e.getBoundingClientRect().top+scrollY-innerHeight*.35))}",[TI[t],CO[(i*2+t*2+t//9)%18],JS['home']]);await see('title-'+TI[t])
            g=await pg.evaluate("""()=>{const o=document.querySelector('#h36 .ns57'),r=e=>e.getBoundingClientRect(),h=r(o.querySelector('h2')),l=[...o.querySelectorAll('.lm74')].filter(e=>e.offsetWidth).map(r),hit=l.some(a=>a.right>h.left+4&&a.left<h.right-4&&a.bottom>h.top&&a.top<h.bottom);const q=document.createRange();q.selectNodeContents(o.querySelector('h2'));const w=q.getBoundingClientRect();return [l.some(a=>a.right>w.left+3&&a.left<w.right-3&&a.bottom>w.top&&a.top<w.bottom)?'LAMP ON TITLE':'',w.right>innerWidth||w.left<0?'TITLE CUT':'',r(document.querySelector('#h36 .s65')).top+2<w.bottom?'TITLE COVERED':''].filter(Boolean)}""")
            if g:R[-1][3]+=g
        await pg.evaluate("()=>act86.ti100('')");await see('choose-title');await pg.evaluate("()=>{act86.ti100('x');act86.kq100('dhruva')}");await see('picture');await pg.evaluate("()=>{x56.shut();act86.wh100()}");await see('people')
        await pg.evaluate("()=>{x56.shut();S.v88={cw:'only'};b686.play1([{k:'f',n:1}])}");await pg.wait_for_timeout(2600);await see('player');t0=await pg.evaluate("()=>document.querySelector('#pl86 .a').textContent");await pg.wait_for_timeout(1500);t1=await pg.evaluate("()=>document.querySelector('#pl86 .a').textContent")
        if t0==t1:R[-1][3].append('SOUND STANDS STILL '+t0)
    except Exception as e:R.append([n,l,'?',['STOP '+str(e)[:160]]])
    await c.close()
async def main():
    R=[]
    async with B() as b:
        L=[n for n in NM if n in b.p.devices];print('not known here:',[n for n in NM if n not in L]);s=asyncio.Semaphore(4);await asyncio.gather(*[one(b,i,n,R,s) for i,n in enumerate(L)])
    json.dump(R,open(O+'/result.json','w'));print('devices',len(L),'screens',len(R),'with a note',sum(1 for r in R if r[3]))
    from collections import defaultdict;D=defaultdict(list)
    for r in R:
        for x in r[3]:D[x[:100]].append('/'.join(r[:3]))
    for x,y in sorted(D.items(),key=lambda z:-len(z[1])):print(len(y),x,'|',', '.join(y[:5]))
asyncio.run(main())
