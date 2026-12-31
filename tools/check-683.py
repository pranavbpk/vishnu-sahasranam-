#!/usr/bin/env python3
# Build 683: a quality of Narayana for each day: Today, Narayana time, the line under Nitya Sadhana. Server on 8765. Folder = pictures.
import asyncio,sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));from shot import *
OUT=sys.argv[1] if len(sys.argv)>1 else '';OK=[0,0];F=[]
def t(n,v):
    OK[0 if v else 1]+=1
    if not v:print('WRONG',n)
async def main():
    async with B() as b:
        for lg,st,wd in (('en',1,393),('te',1,393),('te',2,320),('hi',4,393)):
            pg=await b.page({'st':st,'own':1,'lang':lg,'n':93},w=wd,h=1000);ev=pg.evaluate;w=pg.wait_for_timeout;n=f'{lg}{wd} '
            async def cap(k):
                if OUT:
                    f=f'{OUT}/v-{lg}{wd}-{k}.png';await pg.screenshot(path=f);F.append(f)
            await ev("()=>{S.sh77={h:'0',x:{}};sv();x51.X.act('ht','today');document.querySelector('[data-m67=\"tb:to\"]').click()}");await w(500);await ev("()=>document.querySelector('.t77').scrollIntoView()");await w(500);await cap('to')
            t(n+'one box',await ev("()=>document.querySelectorAll('.gu83').length===1&&document.querySelector('.gu83').getBoundingClientRect().right<=innerWidth"))
            t(n+'each in 3 languages, pictures load',await ev("async()=>{for(var x of gu83.GU){if(x.length!==5||x.slice(0,4).some(a=>a.length!==3||a.some(z=>!z)))return false;if(/\\//.test(x[4])){var r=await fetch(x[4]);if(!r.ok)return false}else if(!FC74[x[4]])return false}return gu83.GU.length===14}"))
            was=await ev("()=>S.q73&&S.q73.w||''");await ev("()=>document.querySelector('.gu83').click()");await w(2500);await ev("()=>0")
            t(n+'opens',await ev("()=>!!document.querySelector('#q74')"));L=await ev("()=>WY74.g[3].length");t(n+'steps '+str(L),L==8)
            await w(3000);await cap('q');t(n+'shows the quality of today',await ev("()=>document.querySelector('#q74 .tx em').textContent===x67.L3(gu83.now()[0])"))
            await ev("()=>document.querySelector('#q74 [data-m74=qx]').click()");t(n+'his own choice is kept',await ev("()=>S.q73&&S.q73.w||''")==was)
            t(n+'in the lines',await ev("()=>nw76([]).filter(z=>/m83/.test(z[2])).length===1"))
            await ev("()=>x56.sec('qt')");await w(500);x=await ev("()=>[...document.querySelectorAll('.qp74 *')].filter(e=>e.getBoundingClientRect().right>innerWidth-8).map(e=>e.className+e.tagName+e.textContent.slice(0,12)).slice(0,6).join()");t(n+'page fits '+x,not x);t(n+'one tile',await ev("()=>document.querySelectorAll('[data-m74=\"qw:g\"]').length===1"));await cap('qt')
            await ev("()=>{x56.sec('');S.hd75={gu:1};sv();x51.X.act('ht','today')}");await w(300);t(n+'can be hidden',await ev("()=>!document.querySelector('.gu83')&&!nw76([]).some(z=>/m83/.test(z[2]))"))
            t(n+'errors '+str(pg.errs[:2]),not pg.errs);await pg.context.close()
    print('right',OK[0],'wrong',OK[1])
    if F:sheet(F,OUT+'/v.png',6)
asyncio.run(main())
