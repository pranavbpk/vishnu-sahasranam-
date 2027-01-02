import asyncio,sys;sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)));from shot import *
O='/tmp/s692/';__import__('os').makedirs(O,exist_ok=True)
async def main():
    async with B() as b:
        F=[];P=[]
        async def s(pg,n,t=900,L=None):
            await pg.wait_for_timeout(t);await pg.screenshot(path=O+n+'.png');(F if L is None else L).append(O+n+'.png')
        pg=await b.page({'st':1,'lang':'en','own':1,'n':82,'main':'te'},h=852);ev=pg.evaluate;w=pg.wait_for_timeout
        pg.on('console',lambda m:print('LOG',m.text[:200]) if 'b6' in m.text else 0)
        await pg.mouse.click(200,300);await w(800);await ev("()=>{if(document.querySelector('#sh56'))x56.shut();document.querySelectorAll('.tb89 button')[0].click()}")
        
        for i in ('j','c_nk','c_hc','v','c_tp','q'):
            await ev("(i)=>{act86.i8(i,['','','m']);act86.g8('d')}",i);await w(1700)
        await w(4500);await ev("()=>{['#un74','#ms76'].forEach(q=>{var x=document.querySelector(q);x&&x.remove()});scrollTo(0,300)}");await s(pg,'mor');print(await ev("()=>document.querySelector('.go90').innerText.replace(/\\n/g,' ')+' | week '+document.querySelectorAll('.w89 .d').length"))
        await ev("()=>document.querySelectorAll('.tb89 button')[1].click()");await s(pg,'eve');await ev("()=>u76.tap('data-m67','tb:to')");await s(pg,'today');await ev("()=>u76.tap('data-m67','tb:me')");await w(600)
        await pg.set_viewport_size({'width':393,'height':1250});await ev("()=>act86.s8('sv')");await s(pg,'sh');await ev("()=>act86.s8('cw')");await s(pg,'cw');await ev("()=>act86.opv('list')");await s(pg,'cwl');await ev("()=>{act86.opv('grid');x56.shut()}");await pg.set_viewport_size({'width':393,'height':852})
        await ev("()=>{S.hl86={m:[],e:[{k:'c_nk',n:1},{k:'f',n:1},{k:'v',n:1}]};S.sy90=null;sv();b686.start('all','e')}");await w(2500);await ev("()=>hq74().go(3)");await w(1200)
        v=lambda k,x:ev("(s)=>{act86.v8(s)}",k+'.'+x)
        for c in ('line','whole','para','only'):
            await v('cw',c);await s(pg,c,1600,P)
            if c!='only':
                await v('wd','r');await s(pg,c+'-r',1500,P);await v('wd','v');await s(pg,c+'-v',1500,P);await v('wd','b')
        await pg.click('.as88');await s(pg,'peek',900,P);await v('cw','para')
        await w(12500);await ev("()=>{var a=hq74();a.go(a.q.findIndex(q=>q.k==='f'));a.a.play()}");await w(3000);print('f',await ev("()=>{var a=hq74();return [a.i,a.q.length,a.q[a.i]&&a.q[a.i].k,a.a&&a.a.duration,a.a&&a.a.error&&a.a.error.code,!!document.querySelector('#pl86'),document.querySelector('#pl86').getAttribute('data-para'),JSON.stringify(nb86(-1,1)).slice(0,300)].join(' ; ')}"))
        await s(pg,'para108',500,P);print(pg.errs)
        for o,n,ww in (({'st':2,'lang':'te','n':38,'main':'te'},'s2',375),({'st':4,'lang':'hi','n':38,'main':'sa'},'s4',360)):
            pg=await b.page(o,w=ww,h=852);await pg.evaluate("()=>scrollTo(0,300)");await s(pg,n,2500);print(n,pg.errs,await pg.evaluate("()=>document.documentElement.scrollWidth"))
        sheet(F,O+'home.png',4);sheet(P,O+'play.png',6)
asyncio.run(main())
