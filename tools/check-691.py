import asyncio,sys;sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)));from shot import *
O='/tmp/s691/';__import__('os').makedirs(O,exist_ok=True)
async def main():
    async with B() as b:
        F=[]
        async def s(pg,n,t=1000):
            await pg.wait_for_timeout(t);r=await pg.evaluate("()=>{var r=document.querySelector('#h36 .g89').getBoundingClientRect();return {x:r.left,y:r.top+scrollY,width:r.width,height:r.height}}");await pg.screenshot(path=O+n+'.png',clip=r,full_page=True);F.append(O+n+'.png')
        pg=await b.page({'st':1,'lang':'en','own':1,'n':82,'main':'te'},h=1500);ev=pg.evaluate
        pg.on('console',lambda m:print('LOG',m.text[:200]) if 'b6' in m.text else 0)
        await ev("()=>document.querySelectorAll('.tb89 button')[0].click()");await ev("()=>{S.md67={s:['x'],h:[{i:'a',n:'Yoga'},{i:'b',n:'Walk'}],d:{},g:{},t:0};S.md67.d[tdy()]=['a'];sv();['j','c_nk'].forEach(i=>{act86.i8(i,['','','m']);act86.g8('d')})}")
        await pg.wait_for_timeout(5500);await ev("()=>{var x=document.querySelector('#un74');x&&x.remove()}");await s(pg,'few')
        await pg.click('.mo91');await s(pg,'all');await pg.click('.fo91');await pg.wait_for_timeout(500);print('fold again',await ev("()=>!!document.querySelector('.mo91')"))
        for k in ('list','thumb','line'):
            await ev("(k)=>act86.v8('ds.'+k)",k);await s(pg,k)
        await ev("()=>act86.v8('ds.list')");await pg.click('.fo91');await s(pg,'listall')
        await ev("()=>{act86.v8('ds.gar');document.querySelectorAll('.tb89 button')[1].click()}");await s(pg,'eve')
        await ev("()=>act86.s8('sv')");await pg.wait_for_timeout(600);print(await ev("()=>document.querySelector('#sh56').innerText.replace(/\\n+/g,' | ')"));await ev("()=>x56.shut()")
        await ev("()=>act86.v8('ds.old')");await pg.wait_for_timeout(900);await ev("()=>pk88({target:document.querySelector('.ms69 .h65')})");await pg.wait_for_timeout(500);print('old hold',await ev("()=>/Garlands/.test(document.querySelector('#sh56').innerText)"),pg.errs)
        for o,n,w in (({'st':2,'lang':'te','n':38,'main':'te'},'s2',375),({'st':4,'lang':'hi','n':38,'main':'sa'},'s4',360),({'st':1,'lang':'en','own':0,'n':5},'new',393)):
            pg=await b.page(o,w=w,h=1400);await s(pg,n,2500);print(n,pg.errs,await pg.evaluate("()=>document.documentElement.scrollWidth"))
        sheet(F,O+'sheet.png',5)
asyncio.run(main())
