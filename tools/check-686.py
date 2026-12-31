import asyncio,sys;sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)));from shot import *
async def main():
    async with B() as b:
        pg=await b.page({'st':1,'lang':'en','own':1,'n':93,'main':'sa'});ev=pg.evaluate;w=pg.wait_for_timeout
        pg.on('console',lambda m:print('LOG',m.text[:300]) if 'b6' in m.text else 0)
        G="()=>JSON.stringify([hq74().i,hq74().q.length,hq74().i>=0&&hq74().q[hq74().i].t,hq74().i>=0&&hq74().q[hq74().i].x,+(hq74().a&&hq74().a.currentTime||0).toFixed(1)])"
        await w(1500)
        # language
        for s in ('ln:hi','ln:en','ln:hi','sc:sa','ln:te','ln:en'):
            await ev("(s)=>u76.tap('data-m67',s)",s);await w(250);print(s,await ev("()=>[S.lang,S.main,S.rd,dashL(),FCSC].join()"),end=' | ')
        print();await ev("()=>x56.shut()")
        # list by hand
        await ev("()=>{S.hl86={m:[{k:'c_tpu',n:1},{k:'c_hc',n:2},{k:'vr',a:3,b:4,n:2},{k:'j',n:1}]};S.rp86=1;sv();b686.start('all','m')}");await w(4000);print('start',await ev(G))
        await ev("()=>{var a=hq74(),l=a.q.map((q,i)=>q.x===0?i:-1).filter(i=>i>=0).pop();a.go(l)}");await w(1500);print('last page of tpu',await ev(G),await ev("()=>hq74().q[hq74().i].d"))
        await ev("()=>{hq74().a.currentTime=hq74().q[hq74().i].d-1}");await w(2500);print('goes on by itself',await ev(G),await ev("()=>JSON.stringify([S.hd86,S.cd73])"))
        # edit while playing
        await ev("()=>{b686.lst('m').splice(2,1);b686.lst('m').push({k:'d',n:1});u76.tap('data-m86','hs:m')}");await ev("()=>u76.tap('data-m86','pls')");await w(300);await ev("()=>document.querySelector('#sh56 [data-m86=\"in:1\"]').click()");await w(2500)
        print('after edit',await ev(G),await ev("()=>JSON.stringify(hq74().q.reduce((o,q)=>(o[q.x+q.k]=(o[q.x+q.k]||0)+1,o),{}))"));await ev("()=>x56.shut()")
        # seek bar
        r=await ev("()=>{var r=document.querySelector('.sk86').getBoundingClientRect();return [r.left,r.top,r.width,r.height]}");await pg.mouse.move(r[0]+5,r[1]+15);await pg.mouse.down();await pg.mouse.move(r[0]+r[2]*.5,r[1]+15,steps=5);await pg.mouse.up();await w(1200);print('half',await ev(G),await ev("()=>document.querySelector('#pl86 .sk86 i').style.width"))
        print('bg',await ev("()=>JSON.stringify([S.bg86])"))
        await w(5000);await pg.reload();await w(3500)
        await ev("()=>x56.sec('hf')");await w(900);print('resume',await ev("()=>document.querySelector('.st86').innerText"));await ev("()=>document.querySelector('.st86 .go66').click()");await w(3500);print('resumed',await ev(G))
        # verses: listen then my turn
        await ev("()=>{hq74().end(0);x56.shut();S.hl86.m=[{k:'vr',a:3,b:3,n:1},{k:'j',n:1}];b686.start('all','m')}");await w(3000);await ev("()=>{hq74().a.currentTime=hq74().a.duration-1}");await w(2600);print('my turn',await ev(G),await ev("()=>hq74().q.length+' '+hq74().q[1].d"));await pg.screenshot(path='/tmp/s/yt.png')
        await ev("()=>hq74().go(2)");await w(2500);c0=await ev("()=>S.jp65.d[tdy()]");await ev("()=>document.querySelector('#pl86 [data-m86=\"ps:15\"]').click()");await w(400);print('japam jump counts only heard',c0,await ev("()=>S.jp65.d[tdy()]"),await ev(G))
        await ev("()=>hq74().end(0)");await w(500);print(await ev("()=>!!document.querySelector('#pl86')"),await ev("()=>(document.querySelector('#sh56')||{}).innerText"),pg.errs)
asyncio.run(main())
