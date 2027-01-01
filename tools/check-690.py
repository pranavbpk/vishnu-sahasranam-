import asyncio,sys;sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)));from shot import *
O='/tmp/s690/';__import__('os').makedirs(O,exist_ok=True)
async def main():
    async with B() as b:
        F=[]
        async def s(pg,n,t=1200):
            await pg.wait_for_timeout(t);await pg.screenshot(path=O+n+'.png');F.append(O+n+'.png')
        IDS="()=>['m','e'].map(k=>b669.view69(k).map(x=>x.id)+' || '+(S.hl86&&S.hl86[k]||[]).map(x=>x.k)).join('\\n')"
        pg=await b.page({'st':1,'lang':'en','own':1,'n':82,'main':'te'},h=793);ev=pg.evaluate
        pg.on('console',lambda m:print('LOG',m.text[:200]) if 'b6' in m.text else 0)
        await s(pg,'top',6000);print(await ev(IDS));print(await ev("()=>['.h55','.ns57','.tb68','.g89','.go90'].map(q=>{var r=document.querySelector('#h36 '+q).getBoundingClientRect();return q+Math.round(r.top)+'-'+Math.round(r.bottom)}).join(' ')"))
        await pg.set_viewport_size({'width':393,'height':1400});await s(pg,'day');t='document.querySelectorAll(".tb89 button")'
        await ev("()=>"+t+"[1].click()");await s(pg,'eve');await ev("()=>"+t+"[0].click()");await pg.wait_for_timeout(600)
        await ev("()=>{var m=document.querySelector('.mo91');m&&m.click()}");await pg.wait_for_timeout(600);await ev("()=>document.querySelector('.ad90').click()");await s(pg,'add',900)
        await ev("()=>document.querySelector('#sh56 [data-m74^=\"pt:c_lk\"]').click()");await pg.wait_for_timeout(900);await ev("()=>{x56.shut();render()}");await pg.wait_for_timeout(700);print('added lk\n'+await ev(IDS))
        await ev("()=>document.querySelectorAll('.m89 button')[2].click()");await s(pg,'item',700);await ev("()=>document.querySelector('#sh56 [data-r90]').click()");await pg.wait_for_timeout(900);print('removed third\n'+await ev(IDS),await ev("()=>!!document.querySelector('#sh56')+' '+(!!document.querySelector('.g89'))"))
        await ev("()=>{document.querySelector('.go90 .e').click()}");await s(pg,'all',2500);print('player',await ev("()=>hq74().q.map(x=>x.k+':'+(x.t||'')).join(', ').slice(0,300)"),pg.errs)
        for o,n,w in (({'st':2,'lang':'te','n':38,'main':'te'},'s2',375),({'st':4,'lang':'hi','n':38,'main':'sa'},'s4',360),({'st':1,'lang':'en','own':0,'n':5},'new',393)):
            pg=await b.page(o,w=w,h=1400);await s(pg,n,5500);print(n,pg.errs,await pg.evaluate("()=>document.documentElement.scrollWidth"))
        sheet(F,O+'all.png',5)
asyncio.run(main())
