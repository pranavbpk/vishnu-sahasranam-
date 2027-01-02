# Standard styles guard. The Home designs of build 617 (branch standard-styles-b617) must not change.
# Run before every push:  python3 tools/check-standard.py     (needs: playwright, pillow; run in the repo folder)
# A requested change to a Home design is built as a NEW design with its own letter, never in these.
import asyncio,io,subprocess,threading,http.server,functools,sys,os
from playwright.async_api import async_playwright
from PIL import Image,ImageChops
REF='origin/standard-styles-b617';D=['','gxD','gxE','gxF','gxG','gxH','gxI','gxJ','gxK','gxL','gxN','gxR','gxV'];BOX=['gxH','gxK','gxL','gxN','gxR','gxV']
open('zz-standard.html','wb').write(subprocess.check_output(['git','show',REF+':index-dev.html']))
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory=os.getcwd()));threading.Thread(target=srv.serve_forever,daemon=True).start()
SET="()=>{S.uiSet=1;S.setupDone=true;S.rdSeen=1;S.pr=tdy();S.learned=[];for(var q=1;q<=84;q++)S.learned.push(q);S.pos=vIdx(85);S.rev={};OWN=true;S.tdnOpened=1;S.pl27='off';S.main='sa';delete S.rde;try{ln86()}catch(e){};sv();var s=document.createElement('style');s.textContent='*,*::before,*::after{animation:none!important;transition:none!important}.toast,#tmsg,.ngpill,#try36{display:none!important}';document.head.appendChild(s);var f=document.querySelector('#f94');if(f)f.remove();document.documentElement.classList.remove('f94on')}"
async def shots(b,f):
    c=await b.new_context(viewport={'width':393,'height':852},device_scale_factor=2);pg=await c.new_page();o={}
    await pg.goto(f'http://127.0.0.1:{srv.server_port}/{f}');await pg.wait_for_timeout(1500);await pg.evaluate(SET)
    for v,x in [(d,'') for d in D]+[(d,'b') for d in BOX]:
        await pg.evaluate("([v,x])=>{S.hds=v;S.bx17=x;view='home';HT='today';OWNP=null;render(1);scrollTo(0,0)}",[v,x]);await pg.wait_for_timeout(7000 if v=='' else 1300)
        o[(v or 'As now')+(' one box' if x else '')]=Image.open(io.BytesIO(await pg.screenshot())).convert('RGB')
    await c.close();return o
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--no-sandbox']);a=await shots(b,'zz-standard.html');c=await shots(b,'index-dev.html');bad=0
        for k in a:
            x=ImageChops.difference(a[k],c[k]).getbbox();print(('same   ' if not x else 'CHANGED'),k,x or '');bad+=bool(x)
        await b.close();return bad
try: r=asyncio.run(main())
finally: os.remove('zz-standard.html')
sys.exit(1 if r else 0)
