# Tries every feature of every stotra by tapping, in the new style.
# Server first: python3 -m http.server 8765. Then: python3 tools/check-stotras.py [index-dev.html] [style 1-4]
import asyncio,sys
from playwright.async_api import async_playwright
F=sys.argv[1] if len(sys.argv)>1 else 'index-dev.html';ST=sys.argv[2] if len(sys.argv)>2 else '1'
SET="(st)=>{S.uiSet=1;S.setupDone=true;S.rdSeen=1;S.pr=tdy();S.learned=[];for(var q=1;q<=60;q++)S.learned.push(q);S.pos=vIdx(61);OWN=true;S.tdnOpened=1;S.nh36='d30';S.hs65=+st;S.po67=0;sv();render(1);var c=document.createElement('style');c.textContent='.toast,#tmsg,.ngpill{display:none!important}';document.head.appendChild(c)}"
TOP="document.getElementById('b20tp')"
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--autoplay-policy=no-user-gesture-required'])
        R=[];er=[];N=0
        for k in (sys.argv[3].split(',') if len(sys.argv)>3 else ['vsn','tp','nk','hc','lk']):
            pg=await b.new_page(viewport={'width':393,'height':852});pg.on('pageerror',lambda e:er.append(k+' '+str(e)[:160]))
            await pg.goto('http://localhost:8765/'+F);await pg.wait_for_timeout(1500);await pg.evaluate(SET,ST);await pg.wait_for_timeout(400)
            ev=pg.evaluate
            def rec(n,ok,x=''):
                nonlocal N;N+=1
                if not ok: R.append((k,n,x));print('BAD',k,n,x)
                else: print('ok ',k,n,x)
            async def tap(s,w=700):
                r=await ev("(s)=>{var e=document.querySelector(s);if(!e||!e.getClientRects().length)return 0;e.click();return 1}",s);await pg.wait_for_timeout(w);return r
            async def before():
                for _ in range(12):
                    if await ev("()=>!!document.getElementById('b26ab')||!!document.querySelector('#b20tp .o31-v,#b20tp .f35')"): break
                    await pg.wait_for_timeout(250)
                for _ in range(8):
                    if not await ev("()=>{var x=[].filter.call(document.querySelectorAll('#b26ab button'),function(b){return /Start/.test(b.textContent)})[0];if(x){x.click();return 1}return 0}"):
                        if not await ev("()=>!!document.getElementById('b26ab')"): break
                    await pg.wait_for_timeout(300)
            async def home(sec='ch'):
                await ev("()=>{try{b26Full(0)}catch(e){}var x=document.querySelector('#b20tp .t20-x');if(x)x.click();x56.shut();LP='';view='home';x56.sec('');render(1);x56.sk('"+k+"');x56.sec('"+sec+"')}");await pg.wait_for_timeout(600)
            await home()
            rows=[]
            for q0 in ['sk','ch']:
                await home(q0)
                rs=await ev("()=>[].map.call(document.querySelectorAll('#h36 [data-m56],#h36 [data-m54],#h36 [data-m57],#h36 [data-m66],#h36 [data-m69],#h36 [data-m70],#h36 [data-act]'),function(e){return [].filter.call(e.attributes,function(a){return /^data-(m|act|v)/.test(a.name)}).map(function(a){return '['+a.name+'=\"'+a.value+'\"]'}).join('')}).filter(function(s){return !/\"(how|ab|x|vw|s:$|fh|s:st|f:)/.test(s)})")
                rec('rows on '+q0,len(rs)>3,len(rs));rows+=[(q0,r) for r in rs]
            await home('ch')
            # 1. Read by myself, with Auto
            await tap(f'[data-m56="y:{k}"]',900)
            if k!='vsn': await before();await pg.wait_for_timeout(2200)
            pos="()=>LP==='scr'?scrollY:(document.getElementById('b20tp')||{}).scrollTop||0"
            if k=='vsn': a=await tap('[data-act=scrauto]',100)
            else: a=await tap('#au70 button',100)
            x=[]
            for _ in range(4): await pg.wait_for_timeout(700);x.append(round(await ev(pos)))
            rec('read by myself: Auto moves',a and x[0]<x[1]<x[2]<x[3],x)
            if k!='vsn':
                await tap('#au70 [data-m70="as:1"]',100);y0=await ev(pos);await pg.wait_for_timeout(1000);y1=await ev(pos);rec('faster',y1-y0>22,round(y1-y0))
                await tap('#au70 button',300);y0=await ev(pos);await pg.wait_for_timeout(600);rec('pause',abs(await ev(pos)-y0)<2)
                await ev("()=>{var t=document.getElementById('b20tp');t.scrollTop=t.scrollHeight-t.clientHeight-15}");await tap('#au70 button',1800);rec('stops at the end',not await ev("()=>b670.on()"))
                rec('verses on the page',await ev("()=>document.querySelectorAll('#b20tp .o31-v').length>8"),await ev("()=>document.querySelectorAll('#b20tp .o31-v').length"))
                # Auto from the picture page opens the same verse
                await home();await ev(f"()=>b20Go('{k}','read',5)");await pg.wait_for_timeout(700);await before();await pg.wait_for_timeout(500)
                rec('a verse with picture',await ev("()=>!!document.querySelector('#b20tp img')"))
                n0=await ev("()=>b20At().n");await tap('#b20tp .t20-b button:nth-last-child(2)',500);n1=await ev("()=>b20At().n");await tap('#b20tp .t20-b button:nth-child(2)',500);n2=await ev("()=>b20At().n");rec('next and back',n1==n0+1 and n2==n0,[n0,n1,n2])
                await tap('#b20tp .t20-b button:last-child',500);l=await ev("()=>b20At().n");await tap('#b20tp .t20-b button:first-child',500);f=await ev("()=>b20At().n");rec('first and last',l>f,[f,l])
                await ev(f"()=>b20Go('{k}','read',5)");await pg.wait_for_timeout(600);await tap('#au70 button',2500);s0=await ev(pos);await pg.wait_for_timeout(700);s1=await ev(pos);rec('Auto from a verse',s1>s0 and s0>300 and await ev("()=>b670.on()"),[round(s0),round(s1)]);await tap('#au70 button',100)
            else:
                await tap('[data-act=scrauto]',200)
            # 2. Chant along: starts, moves with the words, pauses, goes on, next
            await home();await tap(f'[data-m66="play:{k}"]',1500)
            await before();await pg.wait_for_timeout(500)
            G="()=>{var r=document.getElementById('b20tp')||document.getElementById('app');return [].filter.call(r.querySelectorAll('button'),function(b){return b.getClientRects().length&&/❚❚|⏸|Pause|Stop/.test(b.textContent+(b.getAttribute('aria-label')||''))&&!/au70/.test(b.parentNode.id)}).map(function(b){return b.outerHTML.slice(0,80)})}"
            SN="()=>{var r=document.getElementById('b20tp')||document.getElementById('app');return r.innerHTML.replace(/data:image[^)]*/g,'')}"
            st=await ev(G)
            if not st:
                await ev("()=>{var r=document.getElementById('b20tp')||document.getElementById('app');var B=[].filter.call(r.querySelectorAll('button'),function(b){return b.getClientRects().length&&/▶|Play|Start/.test(b.textContent+(b.getAttribute('aria-label')||''))});if(B[0])B[0].click()}");await pg.wait_for_timeout(1500);st=await ev(G)
            a=await ev(SN);await pg.wait_for_timeout(5000);b2=await ev(SN)
            rec('chant along plays and moves',bool(st) and a!=b2,st[:1])
            # 3. every other row on the stotra page opens something
            for q0,s in rows:
                if f'"y:{k}"' in s or f'"ck:{k}"' in s: continue
                await home(q0);q=await ev("()=>document.getElementById('app').innerHTML.replace(/data:image[^)]*/g,'')+x56.sk()+'|'+view+LP+HT+x54.sec()+document.body.children.length+((document.getElementById('sh56')||{}).textContent||'')+!!document.getElementById('b20tp')+(document.querySelector('.toast,#tmsg')||{}).textContent")
                e0=len(er);t=await tap(s,900)
                if not t: continue
                q2=await ev("()=>document.getElementById('app').innerHTML.replace(/data:image[^)]*/g,'')+x56.sk()+'|'+view+LP+HT+x54.sec()+document.body.children.length+((document.getElementById('sh56')||{}).textContent||'')+!!document.getElementById('b20tp')+(document.querySelector('.toast,#tmsg')||{}).textContent");rec(q0+' '+s,q!=q2 and len(er)==e0,er[e0:] or '')
            await pg.close()
        await b.close()
        print(N,'things tried,',len(R),'wrong');print('page errors:',er)
asyncio.run(main())
