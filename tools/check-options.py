# Taps every choice (buttons that show which one is chosen) and checks that the tapped one becomes the chosen one, and that easy/as written stays with its own stotra.
# Server first: python3 -m http.server 8765. Then: python3 tools/check-options.py
import asyncio
from playwright.async_api import async_playwright
SET="()=>{S.uiSet=1;S.setupDone=true;S.rdSeen=1;S.pr=tdy();S.learned=[];for(var q=1;q<=60;q++)S.learned.push(q);S.pos=vIdx(61);OWN=true;S.tdnOpened=1;S.nh36='d30';S.hs65=1;S.po67=0;sv();render(1)}"
SW="()=>{[].forEach.call(document.querySelectorAll('#b26ab button'),function(b){if(/Start/.test(b.textContent))b.click()})}"
# groups = two or more buttons beside each other, exactly one chosen
GR="""(root)=>{var o=[];document.querySelectorAll(root+' button').forEach(function(b){var p=b.parentNode;if(p.__s||!b.getClientRects().length)return;var L=[].filter.call(p.children,function(x){return x.tagName==='BUTTON'&&(x.hasAttribute('aria-pressed')||x.hasAttribute('aria-selected'))});if(L.length<2)return;p.__s=1;
 var sig=function(x){return [].filter.call(x.attributes,function(a){return /^data-/.test(a.name)}).map(function(a){return '['+a.name+'="'+a.value.replace(/"/g,'\\\\"')+'"]'}).join('')};var on=L.filter(function(x){return (x.getAttribute('aria-pressed')||x.getAttribute('aria-selected'))==='true'}).length;o.push({on:on,s:L.map(sig),t:L.map(function(x){return x.innerText.replace(/\\s+/g,' ').slice(0,16)})})});document.querySelectorAll(root+' *').forEach(function(x){delete x.__s});return o}"""
ON="([r,s])=>{var e=document.querySelector(r+' '+s);return e?(e.getAttribute('aria-pressed')||e.getAttribute('aria-selected')):'gone'}"
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--autoplay-policy=no-user-gesture-required'])
        pg=await b.new_page(viewport={'width':393,'height':852});er=[];pg.on('pageerror',lambda e:er.append(str(e)[:200]))
        await pg.goto('http://localhost:8765/index-dev.html');await pg.wait_for_timeout(1500);await pg.evaluate(SET);await pg.wait_for_timeout(500)
        n=0;bad=0
        async def groups(root,name,skip=()):
            nonlocal n,bad
            for g in await pg.evaluate(GR,root):
                if any(k in ''.join(g['s']) for k in skip): continue
                if g['on']!=1: print('BAD',name,'chosen now:',g['on'],g['t']);bad+=1
                for s,t in zip(g['s']+[g['s'][0]],g['t']+[g['t'][0]]):
                    if not s: continue
                    ok=await pg.evaluate("([r,s])=>{var e=document.querySelector(r+' '+s);if(!e)return 0;e.click();return 1}",[root,s])
                    if not ok: continue
                    await pg.wait_for_timeout(170);v=await pg.evaluate(ON,[root,s]);n+=1
                    if v!='true': print('BAD',name,t,s,v);bad+=1
        for k in ['tp','nk','hc','lk']:
            for v in ['read','chant','all']:
                await pg.evaluate(f"()=>{{b26Full(0);b20Go('{k}','{v}',5)}}");await pg.wait_for_timeout(700);await pg.evaluate(SW);await pg.evaluate("()=>b26Full(0)");await pg.wait_for_timeout(300)
                await groups('#b20tp',k+' '+v,('data-v="chant"','data-tb31','t20="n"','data-o31="t:','data-o31="w'))
                if v!='all':
                    await pg.evaluate("()=>document.querySelector('#b20tp [data-a28=aa]').click()");await pg.wait_for_timeout(250)
                    await groups('#aa28',k+' '+v+' settings');await pg.evaluate("()=>{var x=document.querySelector('#aa28 [data-a28p=x]');if(x)x.click();as27set(0)}")
        # easy stays with its stotra
        await pg.evaluate("()=>{b20Go('tp','chant',5)}");await pg.wait_for_timeout(500);await pg.evaluate("()=>{b20Ezo('1',1);b20Ezo('')}")
        r=[]
        for k in ['nk','hc','lk','tp']:
            await pg.evaluate(f"()=>b20Go('{k}','chant',5)");await pg.wait_for_timeout(500);r.append(await pg.evaluate("()=>b20Ezo()"))
        print('easy after changing Tiruppavai only (nk,hc,lk,tp):',r);bad+=r!=[True,True,True,False]
        await pg.evaluate("()=>{document.querySelector('#b20tp .t20-x').click()}")
        for k in ['gi','sr','la']:
            await pg.evaluate(f"()=>rd57('{k}')");await pg.wait_for_timeout(900);await groups('#rd57',k);await pg.evaluate("()=>document.querySelector('#rd57 .tp button').click()")
        for k in ['jp','pl','mn','hf','sa','dc','mh']:
            await pg.evaluate(f"()=>{{b669.J().op=1;x56.sec('{k}')}}");await pg.wait_for_timeout(500);await groups('#app',k,('satrem',))
        await pg.evaluate("()=>{x56.sec('');HT='me';S.fd68={sad:1,look:1,prac:1};render(1)}");await pg.wait_for_timeout(400);await groups('#app','You',('new:','dm:','ln:'))
        print(n,'choices tapped,',bad,'wrong; errors:',er);await b.close()
asyncio.run(main())
