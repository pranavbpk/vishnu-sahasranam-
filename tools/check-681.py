#!/usr/bin/env python3
# Build 681: Books and the page of each stotra. Server on 8765. Folder as argument = pictures.
import asyncio,sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));from shot import *
OUT=sys.argv[1] if len(sys.argv)>1 else '';OK=[0,0];F=[]
def t(n,v):
    OK[0 if v else 1]+=1
    if not v:print('WRONG',n)
WIDE="()=>[...document.querySelectorAll('#h36 *')].filter(e=>{var r=e.getBoundingClientRect();return r.width&&r.right>innerWidth+1&&!e.closest('.lm74,[style*=overflow],.gw74')}).map(e=>e.className||e.tagName).slice(0,3).join()"
async def main():
    async with B() as b:
        for lg,st,wd in (('en',1,393),('te',2,320),('hi',4,393)):
            pg=await b.page({'st':st,'own':1,'lang':lg,'n':20},w=wd,h=1000);ev=pg.evaluate;w=pg.wait_for_timeout;n=lg+' '
            async def cap(k):
                if OUT:
                    f=f'{OUT}/r-{lg}-{k}.png';await pg.screenshot(path=f);F.append(f)
            await ev("()=>x51.X.act('ht','today')");await w(300);await ev("()=>x56.sec('bk')");await w(900);await cap('bk')
            t(n+'no short stotra in Books',await ev("()=>!document.querySelector('#h36 [data-m56^=\"y:\"]')"))
            for q,ok in (('[data-m57="rd:sr"]',"!!document.querySelector('#rd57')"),('[data-m57="rd:gi"]',"!!document.querySelector('#rd57')"),('[data-m69="wm:vsn"]',"!!document.querySelector('#wm69')"),('[data-m66="pdf:vsn"]',"!!document.querySelector('#sh56 .pd66')"),('[data-m54="s:sf"]',"x54.sec()==='sf'"),('.to81',"x54.sec()==='st'")):
                await ev("()=>{document.querySelectorAll('#rd57 [data-m57=rx],#wm69 .tp>button').forEach(e=>e.click());x56.shut();x56.sec('bk')}");await w(400)
                await ev("q=>document.querySelector('#h36 '+q).click()",q);await w(900);t(n+q,await ev("()=>"+ok))
            x=await ev(WIDE);t(n+'wide '+x,not x)
            for k in ('vsn','hc','tp','nk','lk'):
                await ev("()=>x56.sec('st')");await w(300);await ev("k=>document.querySelector('#h36 [data-m56=\"o:'+k+'\"]').click()",k);await w(500)
                t(n+k+' tiles '+str(await ev("()=>document.querySelectorAll('.g66>.t66').length")),await ev("k=>document.querySelector('.g66>.t66').dataset.m56==='y:'+k&&!!document.querySelector('.g66 [data-m66=\"pdf:'+k+'\"]')",k));x=await ev(WIDE);t(n+k+' wide '+x,not x)
                if k in('vsn','nk'):await ev("()=>document.querySelector('.lr66').scrollIntoView()");await cap(k)
                await ev("()=>document.querySelector('.g66>.t66').click()");await w(1500);t(n+k+' reads',await ev("k=>k==='vsn'?LP==='scr':!!document.querySelector('#b20tp')&&b20At().c===k",k))
                await ev("()=>{var x=document.querySelector('#b20tp .t20-x');if(x)x.click();LP='';view='home';HT='today';x56.sec('')}");await w(400)
            t(n+'errors '+str(pg.errs[:2]),not pg.errs);await pg.context.close()
    print('right',OK[0],'wrong',OK[1])
    if F:sheet(F,OUT+'/r.png',5)
asyncio.run(main())
