import asyncio,sys;sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)));from shot import *
O='/tmp/s689/';__import__('os').makedirs(O,exist_ok=True)
async def main():
    async with B() as b:
        F=[]
        async def s(pg,n,t=1200):
            await pg.wait_for_timeout(t);await pg.screenshot(path=O+n+'.png');F.append(O+n+'.png')
        pg=await b.page({'st':1,'lang':'en','own':1,'n':82,'main':'te'},h=1000);ev=pg.evaluate
        await ev("()=>{S.v88={sv:'old'};var d=tdy();lg69('j');act86.i8('j',['','','e']);act86.g8('d');act86.i8('c',['','','e']);act86.g8('d')}");await s(pg,'eve',5500)
        print(await ev("()=>document.querySelector('.g89').innerText.replace(/\\n+/g,' | ')"),await ev("()=>document.documentElement.scrollWidth"))
        await pg.click('.m89 button:nth-child(2)');await s(pg,'sheet',700);await pg.click('#sh56 [data-m86="g8:d"]');await s(pg,'just',500);await pg.wait_for_timeout(4500)
        await pg.click('.tb89 button:nth-child(1)');await s(pg,'morn');print('tab',await ev("()=>document.querySelector('.tb89 [aria-selected=true]').innerText"))
        await pg.click('.dt89');await s(pg,'menu',700);await ev("()=>x56.shut()")
        await ev("()=>act86.v8('ds.line')");await s(pg,'line');await ev("()=>act86.v8('ds.gar')")
        await ev("()=>{b669.view69('m').forEach(x=>{act86.i8(x.id,['','','m']);act86.g8('d')})}");await s(pg,'full',5500)
        await ev("()=>{var x=document.querySelector('#ms76 [data-m76=px]');if(x)x.click()}")
        await pg.click('.go89 .e') if await ev("()=>!!document.querySelector('.go89 .e')") else print('no ear');await s(pg,'ear',2500);print('errs',pg.errs)
        for o,n,w in (({'st':2,'lang':'te','n':38,'main':'te'},'s2',375),({'st':3,'lang':'hi','n':38,'main':'sa'},'s3',390),({'st':4,'lang':'en','n':38,'main':'sa'},'s4',320)):
            pg=await b.page(o,w=w,h=1000);await s(pg,n,4500);print(n,pg.errs,await pg.evaluate("()=>document.documentElement.scrollWidth"))
            if n=='s4':
                await pg.click('.tb89 button:nth-child(1)');await s(pg,'s4m')
        sheet(F,O+'all.png',6)
asyncio.run(main())
