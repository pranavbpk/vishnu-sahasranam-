# b516: screenshots of each Parayanam screen style at phone size.
# Run a local server in the repo folder first:  python3 -m http.server 8765
# Then: python3 tools/sty_shots.py index-dev.html  (saves /tmp/sty_<id>.png, prints any errors)
import asyncio, sys
from playwright.async_api import async_playwright
F = sys.argv[1] if len(sys.argv) > 1 else 'index-dev.html'
IDS = ['lot', 'tem', 'tir', 'nil', 'pea', 'sap', 'pal', 'ngt']
SET = "S.uiSet=1;S.setupDone=true;S.rdSeen=1;S.fcsk='0';S.fcskst='cl';S.fcbell='0';S.fcclean='s';"
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--autoplay-policy=no-user-gesture-required'])
        pg = await b.new_page(viewport={'width': 393, 'height': 852}, device_scale_factor=2)
        errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)[:200]))
        await pg.goto('http://localhost:8765/' + F)
        await pg.wait_for_timeout(1500)
        await pg.evaluate("()=>{" + SET + "sv()}")
        await pg.evaluate("()=>{view='home';LP='fc';render(1)}")
        await pg.wait_for_timeout(1500)
        await pg.click('text=Play the whole chant')
        await pg.wait_for_timeout(3000)
        try:
            await pg.click('text=Don’t show again', timeout=3000)
        except Exception:
            pass
        await pg.wait_for_timeout(500)
        await pg.evaluate("()=>{var b=document.querySelector('[data-act=fcwhole]');if(b&&!FCA.pz)b.click()}")
        await pg.wait_for_timeout(500)
        for k in IDS:
            await pg.evaluate("(k)=>{S.fcsty=k;S.fcclean='s';FCDS='';sv();render(1)}", k)
            await pg.wait_for_timeout(900)
            await pg.screenshot(path=f'/tmp/sty_{k}.png')
        await pg.evaluate("()=>{FCDS='set';render(1)}")
        await pg.wait_for_timeout(700)
        await pg.screenshot(path='/tmp/sty_settings.png')
        info = await pg.evaluate("()=>({fca:FCA.k,ov:FCOV,cls:(document.querySelector('.fnd')||{}).className||'none',view:view})")
        print(info)
        print('ERRORS:', errs)
        await b.close()
asyncio.run(main())
