import asyncio,sys;sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)));from shot import *
async def main():
    async with B() as b:
        pg=await b.page({'st':1,'lang':sys.argv[1] if len(sys.argv)>1 else 'en','own':1});ev=pg.evaluate;pg.on('console',lambda m:print('LOG',m.text[:200]) if 'b67' in m.text else 0);F=[]
        async def sh(n,full=False,w=800):
            await pg.wait_for_timeout(w);f=f'/tmp/h_{n}.png';await pg.screenshot(path=f,full_page=full);F.append(f)
        S0="()=>{var a=hq74(),e=a.a;return JSON.stringify([a.i,a.q.length,a.q[a.i]&&a.q[a.i].t,e&&e.paused,e&&Math.round(e.currentTime)])}"
        await pg.wait_for_timeout(3000);await ev("()=>{x56.sec('hf');scrollTo(0,0)}");await sh('page',True)
        await ev("()=>document.querySelector('[data-m74=\"hp:m\"]').click()");await ev("()=>document.querySelector('.sg7 .go66').click()");await pg.wait_for_timeout(4000);print('started',await ev(S0));await sh('play',True)
        await ev("()=>document.querySelector('.hp74 .pp').click()");await pg.wait_for_timeout(500);print('pause',await ev(S0));await sh('paused')
        await ev("()=>document.querySelector('.hp74 .pp').click()");await pg.wait_for_timeout(1500);print('play',await ev(S0))
        await ev("()=>document.querySelectorAll('.hp74 .ct button')[2].click()");await pg.wait_for_timeout(1500);print('next',await ev(S0))
        await ev("()=>document.querySelectorAll('.hp74 .ct button')[0].click()");await pg.wait_for_timeout(1500);print('back',await ev(S0))
        await ev("()=>document.querySelectorAll('.hq7 button')[1].click()");await pg.wait_for_timeout(1500);print('jump to verse 90',await ev(S0))
        await ev("()=>{hq74().a.currentTime=1e4}");await pg.wait_for_timeout(2500);print('2nd time',await ev(S0))
        await ev("()=>{hq74().a.currentTime=1e4}");await pg.wait_for_timeout(2500);await ev("()=>{hq74().a.currentTime=1e4}");await pg.wait_for_timeout(2500);print('91',await ev(S0));await sh('mid',True)
        await ev("()=>{x56.sec('');x51.X.act('ht','today');document.querySelector('[data-m67=\"tb:me\"]').click();document.querySelector('.hc74').scrollIntoView({block:'center'})}");await sh('home')
        await ev("()=>{x56.sec('st')}");await sh('bar')
        await ev("()=>{x56.sec('hf');document.querySelector('.hp74 [data-m69=\"fs\"]').click()}");await sh('stop')
        print(await ev("()=>JSON.stringify([S.hl74,hq74().i])"))
        await ev("()=>{x56.shut();x56.sec('hf');b669.hf().v=0;b669.hf().j=0;b669.hf().f=0;b669.hf().d=1;delete S.hr73;render();document.querySelector('.sg7 .go66').click()}");await pg.wait_for_timeout(2500)
        for i in range(8):
            await ev("()=>{var a=hq74();if(a.a&&a.i>=0)a.a.currentTime=1e4}");await pg.wait_for_timeout(1300)
        print('end',await ev("()=>hq74().i"));await sh('end');print(pg.errs);sheet(F,'/tmp/HF.png',5)
asyncio.run(main())
