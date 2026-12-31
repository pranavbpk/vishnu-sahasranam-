#!/usr/bin/env python3
# Build 678: Today (big headings, act opens and folds, question folds after the answer), small boxes and ticks, round pictures. Needs a server on 8765.
import asyncio,sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));from shot import *
OK=[0,0]
def t(n,v):
    OK[0 if v else 1]+=1
    if not v:print('WRONG',n)
async def main():
    async with B() as b:
        for lg in ('en','te','hi'):
            for st,wd,ds in ((1,393,''),(4,393,'m'),(2,320,'')):
                pg=await b.page({'st':st,'own':1,'lang':lg},w=wd);ev=pg.evaluate;w=pg.wait_for_timeout;n='%s%d '%(lg,st)
                await ev("d=>{S.ms65='c';S.ds77=d;S.qz74=null;S.nt73={};S.nt73x='';S.sh77={h:'0',x:{}};sv();x51.X.act('ht','today');render(1);document.querySelector('[data-m67=\"tb:me\"]').click()}",ds);await w(300)
                t(n+'count',await ev("()=>[...document.querySelectorAll('.ds77 .k76 small')].every(e=>/^\\d+\\/\\d+$/.test(e.textContent)&&e.getBoundingClientRect().width>0)"))
                t(n+'box height '+str(await ev("()=>document.querySelector('.it75').offsetHeight")),await ev("()=>document.querySelector('.it75').offsetHeight<140&&document.querySelector('.it75 .ck').offsetWidth>=44"))
                await ev("()=>document.querySelector('[data-m67=\"tb:to\"]').click()");await w(300)
                f="q=>parseFloat(getComputedStyle(document.querySelector(q)).fontSize)"
                t(n+'dhanurmasam bigger',await ev(f,'.dm77 strong')>await ev(f,'.dm77 b'));t(n+'acharya bigger',await ev(f,'.t77 .ac74 small')>await ev(f,'.t77 .ac74 b'))
                await ev("()=>document.querySelector('.of .bl').click()");await w(200);H="()=>document.querySelector('.of').offsetHeight";a=await ev(H)
                await ev("()=>document.querySelector('[data-m78=of]').click()");await w(200);t(n+'act opens, not cut',await ev(H)>a and await ev("()=>{var e=document.querySelector('.of b');return e.scrollWidth<=e.clientWidth+1}"))
                await ev("()=>document.querySelector('.qz [data-m74]').click()");await w(400);t(n+'answer is seen',await ev("()=>!!document.querySelector('.qz .y')&&!!document.querySelector('.qz .mo')"))
                await w(9200);t(n+'both folded',await ev("()=>document.querySelector('.qz').offsetHeight<74&&!document.querySelector('.o78')"))
                await ev("()=>document.querySelector('[data-m78=qo]').click()");await w(200);t(n+'question opens',await ev("()=>!!document.querySelector('.qz .mo')"))
                await ev("()=>{document.querySelector('.of .bl').click()}");await w(200);t(n+'act can be taken back',await ev("()=>!document.querySelector('.of.d')"))
                t(n+'wide',await ev("()=>![...document.querySelectorAll('.t77 *')].some(e=>e.getBoundingClientRect().right>innerWidth+1)"))
                t(n+'errors '+str(pg.errs[:2]),not pg.errs);await pg.close()
    for k in 'vamana parashurama narasimha varaha krishna rama ramanuja'.split():t(k,os.path.exists('img/story/r-%s.webp'%k))
    print('right',OK[0],'wrong',OK[1])
asyncio.run(main())
