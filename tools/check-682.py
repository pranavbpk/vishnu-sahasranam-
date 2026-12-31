#!/usr/bin/env python3
# Build 682: folded lines say what they are, acharya's lesson, learn-revise-by heart on Practice. Server on 8765. Folder = pictures.
import asyncio,sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));from shot import *
OUT=sys.argv[1] if len(sys.argv)>1 else '';OK=[0,0];F=[]
def t(n,v):
    OK[0 if v else 1]+=1
    if not v:print('WRONG',n)
async def main():
    async with B() as b:
        for lg,st,wd,nl in (('en',1,393,93),('te',1,393,20),('te',2,320,0),('hi',4,393,93)):
            pg=await b.page({'st':st,'own':1,'lang':lg,'n':nl},w=wd,h=1000);ev=pg.evaluate;w=pg.wait_for_timeout;n=f'{lg}{wd} '
            async def cap(k):
                if OUT:
                    f=f'{OUT}/u-{lg}{wd}-{k}.png';await pg.screenshot(path=f);F.append(f)
            await ev("()=>{S.nt73={};S.nt73x='';S.sh77={h:'0',x:{}};S.qz74=null;sv();x51.X.act('ht','today');document.querySelector('[data-m67=\"tb:to\"]').click()}");await w(500)
            t(n+'lesson is seen',await ev("()=>document.querySelector('.t77 .ac74 em').offsetHeight>14"))
            await ev("()=>{document.querySelector('.of .bl').click();document.querySelector('.qz [data-m74]').click()}");await w(9000);await ev("()=>document.querySelector('.t77 .of').scrollIntoView()")
            await cap('to');t(n+'both say what they are',await ev("()=>['.of.d small b','.ql78 small b'].every(q=>{var e=document.querySelector(q),r=e.getBoundingClientRect();return e.textContent.length>5&&r.height<22&&r.right<innerWidth-20})"))
            t(n+'one box height '+str(await ev("()=>[document.querySelector('.of.d').offsetHeight,document.querySelector('.qz').offsetHeight]")),await ev("()=>document.querySelector('.of.d').offsetHeight<74&&document.querySelector('.qz').offsetHeight<74"))
            await ev("()=>x51.X.act('ht','prac')");await w(600);await cap('pr')
            t(n+'one strip',await ev("()=>document.querySelectorAll('.jy82').length===1"));t(n+'fits',await ev("()=>[...document.querySelectorAll('.jy82 *')].every(e=>{var r=e.getBoundingClientRect();return r.right<=innerWidth&&r.left>=0&&(!/^(B|SMALL|EM)$/.test(e.tagName)||e.scrollWidth<=e.clientWidth+2)})"))
            t(n+'numbers',await ev("()=>{var c=[...document.querySelectorAll('.jy82 em')].map(e=>parseInt(e.textContent)||0),r=Object.keys(S.rev).filter(k=>S.learned.indexOf(+k)>=0).length;return c[2]===S.learned.length-r&&(!r||c[1]===r)}"))
            t(n+'start is on the first screen',await ev("()=>document.querySelector('.pt68 .go').getBoundingClientRect().bottom<740"))
            await ev("()=>document.querySelector('.jy82').click()");await w(500);await cap('sheet');t(n+'explains three steps',await ev("()=>document.querySelectorAll('#sh56 .x82').length===3"))
            t(n+'errors '+str(pg.errs[:2]),not pg.errs);await pg.context.close()
    print('right',OK[0],'wrong',OK[1])
    if F:sheet(F,OUT+'/u.png',6)
asyncio.run(main())
