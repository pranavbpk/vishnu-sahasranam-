# python3 tools/rserve.py 8765 first. Then: python3 tools/check-696.py [en|te|hi] [width] [height]
import asyncio,sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));from shot import *
if os.environ.get('CH'):
    class B(B):
        async def __aenter__(s):
            s.p=await async_playwright().start();s.b=await s.p.chromium.launch(args=['--no-sandbox','--autoplay-policy=no-user-gesture-required']);return s
LG=sys.argv[1] if len(sys.argv)>1 else 'en';W=int(sys.argv[2]) if len(sys.argv)>2 else 393;HH=int(sys.argv[3]) if len(sys.argv)>3 else 852;O=f'/tmp/s696/{LG}{W}-';os.makedirs('/tmp/s696',exist_ok=True)
async def main():
    async with B() as b:
        F=[];bad=[]
        async def new():
            c=await b.b.new_context(viewport={'width':W,'height':HH},has_touch=True,is_mobile=True);pg=await c.new_page();pg.on('pageerror',lambda e:bad.append(str(e)[:200]))
            await pg.goto('http://localhost:8765/index-dev.html');await pg.wait_for_timeout(2200);await pg.click(f'#f94 [data-m86="fl:{LG}"]');return pg
        async def s(pg,n):
            await pg.wait_for_timeout(700);await pg.screenshot(path=O+n+'.png');F.append(O+n+'.png');w=await pg.evaluate("()=>document.documentElement.scrollWidth-innerWidth")
            if w>0:bad.append(('wide',n,w))
        pg=await new();await s(pg,'1first');await pg.click('#f94 [data-m86="f9:daily"]');await s(pg,'2daily')
        vis="()=>[...document.querySelectorAll('#f94 .ck95 button')].filter(x=>!x.hidden).map(x=>x.querySelector('b').innerText)"
        print('all',await pg.evaluate(vis))
        for q in('lalita','లక్ష్మీ','हनुमान','krishna','kavacham','xyz'):await pg.fill('#q96',q);print(q,await pg.evaluate(vis))
        await pg.fill('#q96','chal');await pg.click('[data-m86="fo9:it.c_hc"]');print('after tick',await pg.evaluate(vis),await pg.input_value('#q96'));await s(pg,'3search');await pg.fill('#q96','')
        await pg.click('[data-m86="fo9:it.c_la"]');await pg.click('#f94 .go');await pg.wait_for_timeout(900);print('home',await pg.evaluate("()=>b669.view69('').map(x=>x.id).join()+' '+JSON.stringify(S.hl86)"))
        await pg.evaluate("()=>document.querySelector('.g89').scrollIntoView()");await s(pg,'4sadhana')
        await pg.click('.g89 .ln96');await s(pg,'5lang');await pg.evaluate("()=>x56.shut()")
        await pg.evaluate("()=>document.querySelector('.a94').scrollIntoView({block:'center'})");await s(pg,'6also4');await pg.evaluate("()=>u76.tap('data-m67','tb:to')");await pg.wait_for_timeout(500);await pg.evaluate("()=>document.querySelector('.th95').scrollIntoView({block:'center'})");await s(pg,'7today')
        pg=await new();await pg.click('#f94 [data-m86="f9:read"]');await pg.evaluate("()=>{x56.sec('');HT='today';render(1);scrollTo(0,0)}");await pg.evaluate("()=>document.querySelector('.r94').scrollIntoView({block:'start'})");await s(pg,'8home')
        for q in('[data-m56="y:vsn"]','[data-m86="rc:"]'):
            await pg.evaluate("()=>{view='home';x56.sec('');HT='today';render(1)}");await pg.click('.r94 '+q);await pg.wait_for_timeout(900);print(q,await pg.evaluate("()=>[view,x54.sec(),document.body.innerText.slice(0,60).replace(/\\n/g,'/')]"));await pg.screenshot(path=O+'r.png');
            if 'y:' in q:F.append(O+'r.png');await pg.reload();await pg.wait_for_timeout(2200)
        await pg.evaluate("()=>{x56.sec('');HT='today';render(1)}");await pg.click('.r94 .go66');await pg.wait_for_timeout(2500);await pg.evaluate("()=>{const q=[...document.querySelectorAll('button')].find(x=>/Got it|సరే|ठीक/.test(x.innerText)&&x.getClientRects().length);q&&q.click()}");await pg.wait_for_timeout(600)
        await pg.click('[data-act=fcfull]:visible');await pg.wait_for_timeout(600);await pg.click('[data-act=fcmin]:visible');await pg.wait_for_timeout(600);await s(pg,'9strip')
        await pg.click('#fcbar .fb-p');await pg.evaluate("()=>scrollTo(0,99999)");await s(pg,'91end')
        r=await pg.evaluate("()=>{const a=document.querySelector('#fcbar').getBoundingClientRect(),n=document.querySelector('nav.htabs,.nv50').getBoundingClientRect(),e=document.querySelector('.ch96').getBoundingClientRect();return [a.top,a.bottom,n.top,e.bottom]}");print('strip top,bottom | tabs top | last button bottom',r)
        await pg.click('#fcbar .fb-t');await pg.wait_for_timeout(700);print('opens',await pg.evaluate("()=>!!document.querySelector('.fnp')"))
        await pg.click('[data-act=fcmin]:visible');await pg.wait_for_timeout(500);await pg.click('#fcbar .fb-c');await pg.wait_for_timeout(500);print('closed',await pg.evaluate("()=>!document.querySelector('#fcbar.on')&&!document.documentElement.hasAttribute('data-mb96')"))
        sheet(F,O+'all.png',6);print('BAD',bad)
asyncio.run(main())
