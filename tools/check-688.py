import asyncio,sys;sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)));from shot import *
O='/tmp/s688/';__import__('os').makedirs(O,exist_ok=True)
async def main():
    async with B() as b:
        F=[]
        pg=await b.page({'st':1,'lang':'en','own':1,'n':38,'main':'te'});ev=pg.evaluate;w=pg.wait_for_timeout
        pg.on('console',lambda m:print('LOG',m.text[:300]) if 'b6' in m.text else 0)
        async def s(n,t=900):
            await w(t);await pg.screenshot(path=O+n+'.png');F.append(O+n+'.png')
        v=lambda k,x:ev("(s)=>{act86.v8(s)}",k+'.'+x)
        await s('home',3500)
        print('tabs top',await ev("()=>Math.round(document.querySelector('.tb68').getBoundingClientRect().top)"),'width',await ev("()=>document.documentElement.scrollWidth"))
        await pg.click('.th88 button:nth-child(2)');await s('item')
        await pg.click('#sh56 [data-m86="g8:d"]');await w(800);print('after done',await ev("()=>document.querySelector('.sd88').innerText.replace(/\\n+/g,' | ')+' sheet '+!!document.querySelector('#sh56')"))
        await v('sv','list');await s('list',2500);await v('sv','one');await s('one')
        await v('sv','pic');await ev("()=>{b669.view69('e').forEach(x=>lg69(x.id));render()}");await s('full',2500);await ev("()=>{var x=document.querySelector('#ms76 [data-m76=px]');if(x)x.click()}");await s('full2')
        # hold
        r=await ev("()=>{var r=document.querySelector('.sd88 .nx88').getBoundingClientRect();return [r.left+40,r.top+10]}");await pg.mouse.move(*r);await pg.mouse.down();await w(700);await pg.mouse.up();await s('hold');print('hold',await ev("()=>(document.querySelector('#sh56')||{}).innerText"));await ev("()=>x56.shut()")
        await ev("()=>u76.tap('data-m67','tb:to')");await ev("()=>scrollTo(0,0)");await w(500);await ev("()=>{document.querySelector('.t88 .gu83').click()}");await w(900);await ev("()=>{if(document.querySelector('#q74'))u76.tap('data-m74','qx');u76.tap('data-m67','tb:to')}");await w(700)
        await pg.set_viewport_size({'width':393,'height':1500});await s('today');await v('tv','list');await s('todaylist');await v('tv','mix');await v('lt','eve');await s('todayeve')
        r=await ev("()=>{var r=document.querySelector('.t88 .sy74').getBoundingClientRect();return [r.left+40,r.top+10]}");await pg.mouse.move(*r);await pg.mouse.down();await w(700);await pg.mouse.up();print('hold2',await ev("()=>(document.querySelector('#sh56')||{}).innerText"));await ev("()=>x56.shut()")
        await pg.set_viewport_size({'width':393,'height':852})
        await ev("()=>u76.tap('data-m67','find')");await w(500);await pg.fill('#fq67','words');await s('find');await ev("()=>x56.shut()")
        await ev("()=>{S.hl86={m:[{k:'c_nk',n:1},{k:'q',n:1},{k:'f',n:1}]};sv();b686.start('all','m')}");await s('line',3000);await ev("()=>hq74().go(2)");await s('line2',2500)
        await v('cw','whole');await s('whole');await v('cw','only');await s('only');await pg.click('.as88');await w(500);print('back to',await ev("()=>S.v88.cw"))
        await ev("()=>act86.w8()");await s('plsheet');await ev("()=>x56.shut()")
        await ev("()=>{var a=hq74();a.go(a.q.findIndex(q=>q.k==='q'))}");await s('nt',4500);await ev("()=>{var a=hq74();a.go(a.q.findIndex(q=>q.k==='f'))}");await s('full108',4500)
        print('errs',pg.errs)
        for o,n in (({'st':2,'lang':'te','n':38,'main':'te'},'s2'),({'st':4,'lang':'en','n':38,'main':'sa'},'s4')):
            pg=await b.page(o,w=375,h=667);ev=pg.evaluate;w=pg.wait_for_timeout;await s(n,3000);await ev("()=>u76.tap('data-m67','tb:to')");await s(n+'t');print(n,pg.errs,await ev("()=>document.documentElement.scrollWidth"))
        sheet(F,O+'all.png',7);print(len(F))
asyncio.run(main())
