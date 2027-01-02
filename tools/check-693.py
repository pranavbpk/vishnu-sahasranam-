import asyncio,sys;sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)));from shot import *
O='/tmp/s693/';__import__('os').makedirs(O,exist_ok=True)
async def main():
    async with B() as b:
        F=[]
        pg=await b.page({'st':1,'lang':'en','own':1,'n':82,'main':'te'},h=1000);ev=pg.evaluate;w=pg.wait_for_timeout
        async def s(n):
            await w(800);await pg.screenshot(path=O+n+'.png');F.append(O+n+'.png')
        st="()=>JSON.stringify(S.v88||{})+' new '+!!document.querySelector('.g89')+' old '+!!document.querySelector('.dt93')"
        await ev("()=>act86.v8('ds.list')");await w(5000);await pg.click('.dt89');await s('a');await pg.click('#sh56 .od93');await s('b');print('on',await ev(st));await ev("()=>x56.shut()");await s('c')
        await pg.click('.dt93');await w(500);await pg.click('#sh56 .od93');await w(600);print('off',await ev(st));await ev("()=>x56.shut()")
        await ev("()=>u76.tap('data-m75','hs')");await w(600);print('hide sheet',await ev("()=>document.querySelectorAll('#sh56 .od93').length"));await pg.locator('#sh56 .od93').scroll_into_view_if_needed();await s('d');await ev("()=>x56.shut()")
        await ev("()=>u76.tap('data-m67','find')");await w(500);await pg.fill('#fq67','previous');await w(500);print('find',await ev("()=>document.querySelector('#sh56').innerText.replace(/\\n+/g,' | ').slice(0,300)"));await ev("()=>x56.shut()")
        await ev("()=>u76.tap('data-m86','gy:hm')");await w(900);await pg.locator('#app .od93').scroll_into_view_if_needed();await s('e');await pg.click('#app .od93');await w(600);print('you',await ev("()=>S.v88.ds+' '+document.querySelector('#app .od93').getAttribute('aria-checked')+' '+document.querySelectorAll('#app .od93').length"),pg.errs)
        sheet(F,O+'all.png',5)
asyncio.run(main())
