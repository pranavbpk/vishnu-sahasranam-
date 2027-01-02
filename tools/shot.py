import asyncio,sys,json
from playwright.async_api import async_playwright
SET="""(o)=>{S.uiSet=1;S.setupDone=true;S.rdSeen=1;S.pr=tdy();S.learned=[];for(var q=1;q<=(o.n||93);q++)S.learned.push(q);S.pos=vIdx((o.n||93)+1);S.rev={};[90,91].forEach(function(n){if(n<=(o.n||93))S.rev[n]={stage:0,due:tdy()}});OWN=o.own!==0;S.tdnOpened=1;S.nh36='d30';S.hs65=''+(o.st||1);S.lay67='t';S.po67=0;S.main=o.main||S.main;if(o.lang){S.lang=o.lang}sv();render(1)}"""
class B:
    async def __aenter__(s):
        s.p=await async_playwright().start();s.b=await s.p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--autoplay-policy=no-user-gesture-required']);return s
    async def __aexit__(s,*a):
        await s.b.close();await s.p.stop()
    async def page(s,o={},w=393,h=852,f='index-dev.html'):
        c=await s.b.new_context(viewport={'width':w,'height':h},device_scale_factor=1,has_touch=True,is_mobile=True);pg=await c.new_page();pg.errs=[];pg.on('pageerror',lambda e:pg.errs.append(str(e)[:200]))
        await pg.goto('http://localhost:8765/'+f);await pg.wait_for_timeout(1500);await pg.evaluate(SET,o);await pg.evaluate("()=>{const o=document.querySelector('#f94');if(o)o.remove();document.documentElement.classList.remove('f94on')}");await pg.wait_for_timeout(500);return pg
def sheet(files,out,cols=5):
    from PIL import Image
    I=[Image.open(f).convert('RGB') for f in files];w=max(i.width for i in I);h=max(i.height for i in I);r=-(-len(I)//cols);S=Image.new('RGB',(cols*(w+8),r*(h+8)),'#888')
    for k,i in enumerate(I):S.paste(i,((k%cols)*(w+8),(k//cols)*(h+8)))
    S.save(out)
