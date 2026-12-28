# From every page: tap each button, then its Back/Close, and report when the app does not return to the same page.
# python3 -m http.server 8765 &   then   python3 tools/crawl-back.py home,tab:prac,tab:me,sa,...
import asyncio,sys
from playwright.async_api import async_playwright
SET="()=>{S.uiSet=1;S.setupDone=true;S.rdSeen=1;S.pr=tdy();S.learned=[];for(var q=1;q<=60;q++)S.learned.push(q);S.pos=vIdx(61);S.rev={};[58,59].forEach(function(n){S.rev[n]={stage:0,due:tdy()}});OWN=true;S.tdnOpened=1;S.nh36='d30';S.hs65='1';S.try36='off';S.po67=0;S.fd68={look:1,prac:1,safe:1,help:1,own:1};window.open=function(){return null};sv();render(1)}"
SIG="()=>{var t=document.querySelector('#app .hd54 h2,#app .fth b');return [view,HT,HMS||'',OWNP||'',LP||'',window.x54.sec(),t?t.innerText.trim():''].join('|')}"
RESET="(s)=>{['sh56','po67','vw67','rd57','mc56','dc62','b10cab','b26ab'].forEach(q=>{var x=document.getElementById(q);if(x)x.remove()});document.documentElement.classList.remove('mc56o');var o=document.querySelector('#b20tp .t20-x');if(o)o.click();try{rpKill()}catch(e){}RP={on:false};GS={on:false};LST=[];view='home';HMS='';LP='';OWNP=null;HT='today';try{SORG=false;SOPEN=''}catch(e){}if(window.nav68)nav68();if(s.indexOf('tab:')===0){x56.sec('');HT=s.slice(4);render(1)}else if(s==='sw'){x56.sec('');HT='me';OWNP='sw';render(1)}else x56.sec(s==='home'?'':s)}"
SEL="#app button:not([disabled]),#app a[data-act]"
BACK="""()=>{var v=e=>e&&e.getClientRects().length,c=[...document.querySelectorAll('#app .hd54 > button:first-child,#app .fth button,#app button,.ovl button')].filter(v),f=c.find(e=>/hd54/.test(e.parentNode.className)&&e===e.parentNode.firstElementChild)||c.find(e=>/^(‹|✕|←|×)|^(Back|Close)/.test((e.innerText||'').trim())||/^(Back|Close|Stop|Leave)/.test(e.getAttribute('aria-label')||''));if(!f)return 'NONE';f.click();return (f.innerText||f.getAttribute('aria-label')).trim().slice(0,20)}"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        for s in sys.argv[1].split(','):
            pg=await b.new_page(viewport={'width':393,'height':852});er=[];pg.on('pageerror',lambda e:er.append(str(e)[:120]))
            await pg.goto('http://localhost:8765/index-dev.html');await pg.wait_for_timeout(900);await pg.evaluate(SET);await pg.evaluate(RESET,s);await pg.wait_for_timeout(300);s0=await pg.evaluate(SIG)
            L=await pg.evaluate("(q)=>[...document.querySelectorAll(q)].map((e,i)=>[i,[...e.attributes].filter(a=>/^data-(act|v|m\\d+|b10|h36|b93|b80)$/.test(a.name)).map(a=>a.value).join(' '),(e.innerText||e.getAttribute('aria-label')||'').replace(/\\s+/g,' ').slice(0,30),!!e.closest('.htabs')||!!e.closest('.hd54')||!e.getClientRects().length])",SEL)
            seen={}
            for i,a,t,sk in L:
                k=a.split(':')[0].split(' ')[0];seen[k]=seen.get(k,0)+1
                if sk or seen[k]>(9 if k in('ht','lpopen','mesub','s','ownp') else 1) or any(z in a for z in('new:','hs:','dm:','ln:','sc:','mslog','ownlock','lay:','bkdo','reset','copy')):continue
                await pg.evaluate(RESET,s);await pg.wait_for_timeout(50)
                await pg.evaluate("([q,i])=>{var e=document.querySelectorAll(q)[i];if(e)e.click()}",[SEL,i]);await pg.wait_for_timeout(230)
                s1=await pg.evaluate(SIG)
                if s1==s0: continue
                bk=await pg.evaluate(BACK);await pg.wait_for_timeout(230);s2=await pg.evaluate(SIG)
                print(('ok  ' if s2==s0 else 'BAD ')+s.ljust(9),t.ljust(30),a[:22].ljust(22),'->',s1.split('|',1)[1],'' if s2==s0 else '  back['+bk+'] -> '+s2.split('|',1)[1],flush=True)
            if er:print('ERR',s,er[:3])
            await pg.close()
        await b.close()
asyncio.run(main())
