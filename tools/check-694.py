import asyncio,sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));from shot import *
O='/tmp/s694/';os.makedirs(O,exist_ok=True)
async def main():
    async with B() as b:
        F=[]
        async def fresh(l='en',w=390,h=844):
            c=await b.b.new_context(viewport={'width':w,'height':h},has_touch=True,is_mobile=True);pg=await c.new_page();pg.errs=[];pg.on('pageerror',lambda e:pg.errs.append(str(e)[:200]))
            await pg.goto('http://localhost:8765/index-dev.html');await pg.wait_for_timeout(2500)
            if l!='en':await pg.click(f'#f94 [data-m86="fl:{l}"]');await pg.wait_for_timeout(400)
            return pg
        async def s(pg,n,y=None):
            if y is not None:await pg.evaluate("(y)=>scrollTo(0,y)",y)
            await pg.wait_for_timeout(900);await pg.screenshot(path=O+n+'.png');F.append(O+n+'.png')
        for l in ('en','te','hi'):
            for k in ('read','learn','daily','child','look'):
                if l!='en' and k not in('read','child'):continue
                pg=await fresh(l,360 if l=='hi' else 390)
                if k=='read':await s(pg,l+'-first')
                await pg.click(f'#f94 [data-m86="f9:{k}"]');await pg.wait_for_timeout(300)
                if k!='read':await pg.click('#f94 .go')
                await pg.wait_for_timeout(1500);await s(pg,l+'-'+k,None if k in('read','look') else 330)
                print(l,k,await pg.evaluate("()=>[S.fq94,S.hs65,S.main,S.lang,S.setupDone,!!document.querySelector('#f94'),document.documentElement.scrollWidth,innerWidth].join()"),pg.errs)
                if k=='read':
                    await pg.evaluate("()=>x56.sec('')");await s(pg,l+'-readhome',330)
                if k=='child' and l=='en':
                    await pg.click('.c94 [data-v=dhruva]');await s(pg,'child-story');await pg.reload();await pg.wait_for_timeout(2500);print('again?',await pg.evaluate("()=>!!document.querySelector('#f94')"))
                    await pg.click('[data-act=lpclose]');await pg.wait_for_timeout(900)
                    await pg.click('.c94 [data-m86="ks:l"]');await pg.wait_for_timeout(500);await s(pg,'child-lotus',330);print(await pg.evaluate("()=>JSON.stringify([S.lt94,S.ld94,document.querySelector('.c94').innerText])"))
                    await pg.click('.c94 [data-act=start]');await s(pg,'child-verse')
                await pg.context.close()
        # someone who already uses the app sees no change; the trial gives everything back
        pg=await b.page({'st':1,'lang':'en','own':1,'n':82,'main':'te'});ev=pg.evaluate
        await pg.reload();await pg.wait_for_timeout(3000)
        print('mine',await ev("()=>[!!document.querySelector('#f94'),!!document.querySelector('.a94'),S.fq94].join()"))
        J="()=>JSON.stringify([S.dm67||'',S.fq94,S.sp69,S.hl86,S.gl71,S.main,S.pace||1,S.level,S.ks95,S.setupDone,S.learned.length])";a=await ev(J)
        await ev("()=>act86.f9('try')");await pg.wait_for_timeout(500);await pg.click('#f94 [data-m86="f9:child"]');await pg.click('#f94 .go');await pg.wait_for_timeout(1000);await s(pg,'try',330);await pg.click('.tr94');await pg.wait_for_timeout(900);c=await ev(J);print('back same',a==c,pg.errs)
        if a!=c:print(a[:900]);print(c[:900])
        sheet(F,O+'all.png',6)
asyncio.run(main())
