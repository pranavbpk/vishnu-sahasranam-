import asyncio,sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));from shot import *
O='/tmp/s695/';os.makedirs(O,exist_ok=True)
LG=sys.argv[1] if len(sys.argv)>1 else 'en';W=int(sys.argv[2]) if len(sys.argv)>2 else 393
async def main():
    async with B() as b:
        F=[];bad=[]
        async def s(pg,n):
            await pg.wait_for_timeout(700);await pg.screenshot(path=O+n+'.png');F.append(O+n+'.png')
            w=await pg.evaluate("()=>document.documentElement.scrollWidth-innerWidth");
            if w>0:bad.append(('wide',n,w))
        # first screen
        for k in('first','learn','daily','child','look'):
            c=await b.b.new_context(viewport={'width':W,'height':852},has_touch=True,is_mobile=True);pg=await c.new_page();pg.on('pageerror',lambda e:bad.append(str(e)[:200]))
            await pg.goto('http://localhost:8765/index-dev.html');await pg.wait_for_timeout(1800);await pg.click(f'#f94 [data-m86="fl:{LG}"]')
            if k=='first':await s(pg,'f-'+k)
            else:
                await pg.click(f'#f94 [data-m86="f9:{k}"]');await s(pg,'f-'+k)
                if k=='daily':await pg.click('[data-m86="fo9:it.c_hc"]');await pg.click('[data-m86="fo9:it.l"]')
                if k=='learn':await pg.click('[data-m86="fo9:n.2"]')
                if k=='look':await pg.click('#f94 .mp button:nth-child(5)');await pg.wait_for_timeout(900);print('look',await pg.evaluate("()=>S.fq94+' '+document.querySelector('#app').innerText.slice(0,60).replace(/\\n/g,'/')"))
                else:
                    await pg.click('#f94 .go');await pg.wait_for_timeout(900);print(k,await pg.evaluate("()=>[S.fq94,S.pace,S.level,JSON.stringify(S.hl86),b669.view69('').map(x=>x.id).join()].join(' ')"))
            await c.close()
        pg=await b.page({'st':1,'lang':LG,'own':1,'n':82,'main':'te'},w=W,h=852);ev=pg.evaluate;pg.on('pageerror',lambda e:bad.append(str(e)[:200]))
        await ev("()=>{S.pr='';const b=document.createElement('button');b.setAttribute('data-act','start');document.querySelector('#app').append(b);b.click()}");await s(pg,'pranam');await pg.context.close();pg=await b.page({'st':1,'lang':LG,'own':1,'n':82,'main':'te'},w=W,h=852);ev=pg.evaluate;pg.on('pageerror',lambda e:bad.append(str(e)[:200]));await ev("()=>{S.pr=tdy();view='home';HT='me';render(1)}");await s(pg,'you-mine')
        await pg.click('[data-m86="yt:s"]');await s(pg,'you-set')
        for k in 'home sad today chant learn lang col safe help own'.split():
            await pg.click(f'#app [data-m86="st:{k}"]');await s(pg,'s-'+k)
            n=await ev("()=>document.querySelectorAll('#sh56 .s95 button[aria-pressed],#sh56 .s95 [role=switch]').length")
            r=[]
            for i in range(n):
                a=await ev("(i)=>{const b=document.querySelectorAll('#sh56 .s95 button[aria-pressed],#sh56 .s95 [role=switch]')[i];if(!b)return 'GONE';const t=b.innerText.slice(0,20)+'|'+[...b.attributes].filter(x=>x.name.startsWith('data')).map(x=>x.value).join(' ');if(/m71|sty:|hs:|dm:/.test(t)&&/sty:|dm:/.test(t))return 'skip';b.click();return t}",i)
                if a=='skip':continue
                await pg.wait_for_timeout(190)
                z=await ev("(i)=>{const b=document.querySelectorAll('#sh56 .s95 button[aria-pressed],#sh56 .s95 [role=switch]')[i];return b?(b.getAttribute('role')==='switch'?'sw':b.getAttribute('aria-pressed')):'GONE'}",i)
                if z not in('true','sw'):r.append((a,z))
                if z=='GONE':
                    print('  closed by',k,a);await ev("(k)=>{if(!document.querySelector('#sh56 .s95')){HT='me';render(1);act86.st(k)}}",k);await pg.wait_for_timeout(300)
            await ev("()=>document.querySelector('#sh56 [data-m86=\"st:-done\"]')?.click()");await pg.wait_for_timeout(300)
            print(k,n,'not set:',r,'| back:',await ev("()=>HT+' '+!!document.querySelector('.gd95')+' '+!!document.querySelector('#sh56')"))
            if LG=='en':await ev(f"()=>{{S.lang='{LG}';S.fs=0;render()}}")
        # a row that opens its own page, and back
        await pg.click('#app [data-m86="st:sad"]');await pg.click('#sh56 [data-m54="s:pl"]');await s(pg,'row-open');print('pill',await ev("()=>!!document.querySelector('#bk95')+' '+x54.sec()"));await pg.click('#bk95');await pg.wait_for_timeout(500);print('returned',await ev("()=>document.querySelector('#sh56 .s95')?.dataset.k"));await ev("()=>act86.st('-done')")
        # from the page itself
        await ev("()=>{HT='today';S.v88={};render(1);u76.tap('data-m67','tb:me')}");await s(pg,'home-sad');await ev("()=>document.querySelector('.g89 .dt89').click()");await s(pg,'sad-here');await ev("()=>act86.st('-done')");print('stays',await ev("()=>HT"))
        await ev("()=>u76.tap('data-m67','tb:to')");await s(pg,'today')
        await ev("()=>{x56.sk('vsn');x56.sec('ch')}");await s(pg,'chant');await pg.click('.hd54 .gr95');await s(pg,'chant-set');await ev("()=>act86.st('-done')");print('chant stays',await ev("()=>x54.sec()"))
        await pg.click('[data-m66="play:vsn"]:visible');await pg.wait_for_timeout(2500);await ev("()=>{const b=[...document.querySelectorAll('button')].find(x=>/Got it|సరే|ठीक/.test(x.innerText)&&x.getClientRects().length);b&&b.click()}");await pg.wait_for_timeout(300)
        await pg.click('[data-act=fcds][data-v=map]');await s(pg,'map1');
        for q in ('mp:s.v108','mp:v.v108_84'):
            await pg.click(f'[data-m86="{q}"]');await pg.wait_for_timeout(900)
        print('84?',await ev("()=>FCA.k+' '+FCA.pz"));await pg.click('[data-act=fcds][data-v=map]');await s(pg,'map2');await pg.click('[data-m86="mp:m.r"]');await pg.click('[data-m86="mp:n.5"]');await s(pg,'map3');print('rep',await ev("()=>JSON.stringify(FCA.rng)"))
        await pg.click('[data-m86="mp:s.open"]');await pg.click('[data-m86="mp:v.open_3"]');await pg.wait_for_timeout(600);print('open3',await ev("()=>FCA.k+JSON.stringify(FCA.rng)"))
        sheet(F,O+'all.png',7);print('BAD',bad,pg.errs)
asyncio.run(main())
