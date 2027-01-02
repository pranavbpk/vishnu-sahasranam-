# python3 tools/rserve.py 8765 first. Then: python3 tools/check-697.py [en|te|hi] [width] [height]
import asyncio,sys,os,re;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));from shot import *
if os.environ.get('CH'):
    class B(B):
        async def __aenter__(s):
            s.p=await async_playwright().start();s.b=await s.p.chromium.launch(args=['--no-sandbox','--autoplay-policy=no-user-gesture-required']);return s
LG=sys.argv[1] if len(sys.argv)>1 else 'en';W=int(sys.argv[2]) if len(sys.argv)>2 else 393;HH=int(sys.argv[3]) if len(sys.argv)>3 else 852;O=f'/tmp/s697/{LG}{W}-';os.makedirs('/tmp/s697',exist_ok=True)
async def main():
    async with B() as b:
        F=[];bad=[]
        async def new(k=None):
            c=await b.b.new_context(viewport={'width':W,'height':HH},has_touch=True,is_mobile=True);pg=await c.new_page();pg.on('pageerror',lambda e:bad.append(str(e)[:200]));pg.on('console',lambda m:bad.append(m.text[:200]) if m.type in('error',) or re.match(r'b\d{3}',m.text) else None)
            await pg.goto('http://localhost:8765/index-dev.html');await pg.wait_for_timeout(2200);await pg.click(f'#f94 [data-m86="fl:{LG}"]')
            if k:await pg.click(f'#f94 [data-m86="f9:{k}"]')
            return pg
        async def s(pg,n):
            await pg.wait_for_timeout(700);await pg.screenshot(path=O+n+'.png');F.append(O+n+'.png');w=await pg.evaluate("()=>document.documentElement.scrollWidth-innerWidth")
            if w>0:bad.append(('wide',n,w))
        # daily: how much of each
        pg=await new('daily');ev=pg.evaluate;await pg.click('[data-m86="fo9:op.v"]');await pg.click('[data-m86="am97:v.m.p"]');await s(pg,'1part');await pg.click('[data-m86="am97:v.m.r"]');await pg.select_option('[data-am97="v.b"]','3')
        await pg.click('[data-m86="fo9:it.c_hc"]');await pg.click('[data-m86="fo9:op.c_hc"]');await pg.click('[data-m86="am97:c_hc.m.r"]');await pg.wait_for_timeout(900);await pg.select_option('[data-am97="c_hc.b"]','6');await s(pg,'2hc')
        await pg.click('#f94 .go');await pg.wait_for_timeout(900);print('amounts',await ev("()=>JSON.stringify(S.am97)"));await ev("()=>document.querySelector('.ln97').scrollIntoView()");await s(pg,'3home')
        print('line',await ev("()=>document.querySelector('.ln97').innerText.replace(/\\n/g,' | ')"))
        await pg.click('.g89 [data-m86^="i8:v"]');await s(pg,'4sheet');await pg.click('#sh56 [data-m86="amo:v"]');await s(pg,'5amount');await pg.select_option('#sh56 [data-am97="v.b"]','2');await pg.click('#sh56 .go66');await pg.wait_for_timeout(500);print('now',await ev("()=>JSON.stringify(S.am97.v)+document.querySelector('.g89 [data-m86^=\"i8:v\"]').innerText.replace(/\\n/g,' | ')"))
        # plays only those verses, and counts
        await ev("()=>act86.amg('v')");await pg.wait_for_timeout(3500);print('queue',await ev("()=>{const q=hq74();return q.q.map(x=>x.y).join()+' playing '+!q.a.paused}"));await s(pg,'6play')
        await ev("()=>{const q=hq74();q.go(1)}");await pg.wait_for_timeout(1500);await ev("()=>{const a=hq74().a;a.onended&&a.onended()}");await pg.wait_for_timeout(1200);print('counted',await ev("()=>!!b669.dn(b669.items().find(x=>x.id==='v'),'')"));await s(pg,'7end');await ev("()=>x56.shut()")
        await ev("()=>act86.amg('c_hc')");await pg.wait_for_timeout(2500);print('hc queue',await ev("()=>hq74().q.length"));await ev("()=>hq74().end(0)");await pg.wait_for_timeout(500)
        await ev("()=>{x56.shut();b686.start('all')}");await pg.wait_for_timeout(3500);print('start all',await ev("()=>{const o={};hq74().q.forEach(x=>o[x.k]=(o[x.k]||0)+1);return JSON.stringify(o)}"));await ev("()=>hq74().end(0)")
        await pg.reload();await pg.wait_for_timeout(2500);print('kept after reload',await ev("()=>document.querySelector('.g89 [data-m86^=\"i8:c_hc\"]')?.innerText.replace(/\\n/g,' | ')"))
        # learn
        pg=await new('learn');ev=pg.evaluate;await s(pg,'a1learn');await pg.click('[data-m86="fo9:lst.1"]');await pg.fill('#q96','tirup');await s(pg,'a2list');await pg.click('#f94 [data-m86="fo9:st.tp"]');await pg.click('[data-m86="fo9:n.2"]');await pg.click('[data-m86="fo9:more.1"]');await s(pg,'a3more');await pg.click('#f94 .go');await pg.wait_for_timeout(3500);print('learning',await ev("()=>TRK+' '+S.pace+' '+S.fq94+' '+document.querySelector('.ln97')?.innerText.replace(/\\n/g,' | ')"));await ev("()=>document.querySelector('.ln97').scrollIntoView()");await s(pg,'a4home')
        await pg.click('.ln97');await s(pg,'a5change');await pg.click('[data-m86="fo9:lst.1"]');await pg.click('#f94 [data-m86="fo9:st.vsn"]');await pg.click('#f94 .go');await pg.wait_for_timeout(2500);print('back to',await ev("()=>TRK+' '+S.startV+' '+V[S.pos].n+' f94:'+!!document.querySelector('#f94')"))
        pg=await new('learn');ev=pg.evaluate;await pg.click('[data-m86="fo9:more.1"]');await pg.select_option('[data-f97=sv]','61');await pg.click('#f94 .go');await pg.wait_for_timeout(1500);print('starts at',await ev("()=>V[S.pos].n"))
        # chant
        pg=await new('read');ev=pg.evaluate;await ev("()=>{x56.sec('');HT='today';render(1)}");await pg.click('.ln97');await pg.click('[data-m86="fo9:lst.1"]');await s(pg,'b1list');await pg.click('#f94 [data-m86="fo9:ch.hc"]');await pg.click('[data-m86="am97:c_hc.m.r"]');await pg.wait_for_timeout(800);await s(pg,'b2amount');await pg.click('#f94 .go');await pg.wait_for_timeout(700);await ev("()=>document.querySelector('.ln97').scrollIntoView()");await s(pg,'b3home')
        # look around
        pg=await new('look');ev=pg.evaluate
        for q in('fea','mal','gra'):await pg.click(f'[data-m86="fo9:kp.{q}"]')
        await s(pg,'c1look');await pg.click('#f94 .go');await pg.wait_for_timeout(600);await ev("()=>{u76.tap('data-m67','tb:me');}");await pg.wait_for_timeout(600);await ev("()=>document.querySelector('.a94').scrollIntoView({block:'center'})");await s(pg,'c2kept');await pg.click('[data-m86="cg97:look"]');await pg.wait_for_timeout(300);await pg.click('#f94 .tl97:nth-child(2) button');await pg.wait_for_timeout(900);print('opened',await ev("()=>!document.querySelector('#f94')+' '+S.fq94+' '+document.querySelector('#app').innerText.slice(0,40).replace(/\\n/g,'/')"))
        pg=await new('child');await pg.click('#f94 .go');await pg.wait_for_timeout(700);await pg.evaluate("()=>document.querySelector('.ln97').scrollIntoView()");await s(pg,'d1child')
        # the owner tries it, then goes back: everything as before
        pg=await b.page({'st':1,'lang':LG,'own':1,'n':82,'main':'te'},w=W,h=HH);ev=pg.evaluate;pg.on('pageerror',lambda e:bad.append(str(e)[:200]))
        await ev("()=>{S.my34=['vsn','hc','nk'];S.am97={c_nk:{a:1,b:3,c:43}};S.kp97=['mal'];sv();render(1)}");snap="()=>JSON.stringify([TRK,S.learned,S.pos,S.pace,S.level,S.my34,S.am97,S.ch97,S.kp97,S.np70,S.fq94,S.startV,S.dm67||''])";x=await ev(snap)
        await ev("()=>act86.f9('try')");await pg.click('#f94 [data-m86="f9:learn"]');await pg.click('[data-m86="fo9:lst.1"]');await pg.click('[data-m86="fo9:st.tp"]');await pg.click('[data-m86="fo9:n.3"]');await pg.click('#f94 .go');await pg.wait_for_timeout(3500);print('trial',await ev("()=>TRK+' '+S.pace"));await ev("()=>act86.f9('back')");await pg.wait_for_timeout(900);y=await ev(snap);print('same after trial',x==y)
        if x!=y:print(x[-900:]);print(y[-900:])
        sheet(F,O+'all.png',7);print('BAD',bad)
asyncio.run(main())
