import asyncio,sys;sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)));from shot import *
import datetime
ok=bad=0
def t(n,a,b):
    global ok,bad
    if a==b:ok+=1
    else:bad+=1;print('WRONG',n,'got',a,'expected',b)
L=sys.argv[1] if len(sys.argv)>1 else 'en'
IDS="(k)=>b669.view69(k).map(x=>x.id)"
async def main():
    async with B() as b:
        c=await b.b.new_context(viewport={'width':393,'height':852},has_touch=True,is_mobile=True,timezone_id='Australia/Melbourne');pg=await c.new_page();pg.errs=[];pg.on('pageerror',lambda e:pg.errs.append(str(e)[:200]));pg.on('console',lambda m:print('LOG',m.text[:200]) if m.text.startswith('b6') else 0)
        async def at(h,m=0,d=30):await pg.clock.set_fixed_time(datetime.datetime(2026,12,d,h,m,tzinfo=datetime.timezone(datetime.timedelta(hours=11))))
        await at(8);await pg.goto('http://localhost:8765/index-dev.html');await pg.wait_for_timeout(1500);await pg.evaluate(SET,{'st':1,'lang':L,'own':1,'main':'te' if L=='te' else 'sa'});ev=pg.evaluate;F=[]
        async def sh(n,full=True):
            await pg.wait_for_timeout(700);f=f'/tmp/p_{n}.png';await pg.screenshot(path=f,full_page=full);F.append(f)
        async def tap(q):await ev("(q)=>{var x=document.querySelector(q);if(!x)throw 'none '+q;x.click()}",q);await pg.wait_for_timeout(120)
        await ev("()=>{x51.X.act('ht','today');document.querySelector('[data-m67=\"tb:me\"]').click();document.querySelector('#h36 .ms69 .ch').click()}");t('Edit opens the plan',await ev("()=>x54.sec()"),'pl')
        await tap('[data-m74="ps:3"]');t('three parts',await ev("()=>document.querySelectorAll('.pn74').length"),3)
        await tap('.pn74.m .ad');await sh('add',False);await tap('.as74 [data-m74^="pt:c_nk:m"]');await tap('.as74 [data-m74^="pt:v:m"]');await tap('.as74 [data-m74^="pt:v:m"]')
        await ev("()=>x56.shut()");await tap('.pn74.a .ad');await tap('.as74 [data-m74^="pt:c_gi:a"]');await tap('.as74 [data-m74^="pt:j:a"]');await ev("()=>x56.shut()")
        await tap('.pn74.e .ad');await tap('.as74 [data-m74^="pt:c_nk:e"]');await tap('.as74 [data-m74^="pt:l:e"]')
        await ev("()=>{document.querySelector('#pn74i').value='Sandhya'}");await tap('[data-m74="po"]');await ev("()=>x56.shut()")
        m,a,e=[await ev(IDS,k) for k in 'mae'];print(m,a,e)
        t('Narayana Kavacham morning and evening',['c_nk' in m,'c_nk' in a,'c_nk' in e],[True,False,True]);t('Gita 15 in the afternoon only',['c_gi' in m,'c_gi' in a,'c_gi' in e],[False,True,False]);t('Learn morning and evening',['l' in m,'l' in e],[True,True]);t('Japam afternoon and evening',['j' in a,'j' in e],[True,True]);t('own line in the evening',any(x.startswith('w') for x in e),True)
        await sh('plan');await tap('.pn74.m [data-m74="pi:c_nk"]');await sh('item',False);await ev("()=>{document.querySelector('#pi74i').value='Kavacham'}");await tap('[data-m74="pr:c_nk"]');await ev("()=>x56.shut()");t('renamed',await ev("()=>b669.items().filter(x=>x.id==='c_nk')[0].t"),'Kavacham')
        o=await ev(IDS,'m');await tap(f'.pn74.m [data-m74="pu:{o[-1]}:m"]');n=await ev(IDS,'m');t('moved up',n.index(o[-1]),len(o)-2)
        await tap('.pn74.m [data-m74="pt:v:m"]') if 'v' in n else None
        t('removed from the morning',('v' in await ev(IDS,'m')),False)
        # ticking through the day
        dn="([i,k])=>{var x=b669.view69(k).filter(z=>z.id===i)[0];return x?!!b669.dn(x,k):null}"
        await ev("()=>{x56.sec('');x51.X.act('ht','today');document.querySelector('[data-m67=\"tb:me\"]').click()}")
        await ev("()=>s874('nk')");t('nk morning yes, evening no',[await ev(dn,['c_nk','m']),await ev(dn,['c_nk','e'])],[True,False])
        await ev("()=>{S.doneDay=tdy();S.doneAt=Date.now();S.dayv={};S.dayv[tdy()]={l:[94],r:[90]};sv();render(1)}");t('learn morning yes, evening open',[await ev(dn,['l','m']),await ev(dn,['l','e'])],[True,False])
        await sh('h8',False);await at(13);await ev("()=>{render(1)}");t('13:00 is afternoon',await ev("()=>b669.slot()"),'a');await ev("()=>document.querySelector('[data-m69=\"vs:a\"]').click()")
        c1=await ev(IDS,'a');t('open morning things wait in the afternoon',all(i in c1 for i in await ev("()=>b669.view69('m').filter(x=>!b669.dn(x,'m')&&x.w.length<2&&x.w!='b').map(x=>x.id)")),True);await sh('h13')
        await ev("()=>s874('gi')");t('gita done',await ev(dn,['c_gi','a']),True)
        await at(19);await ev("()=>{render(1);document.querySelector('[data-m69=\"vs:e\"]').click()}");await sh('h19');await ev("()=>s874('nk')");t('nk evening',await ev(dn,['c_nk','e']),True)
        await ev("()=>document.querySelector('[data-m74=\"ag\"]').click()");await pg.wait_for_timeout(600);t('second learning opens the same verses',await ev("()=>JSON.stringify([view,LST.map(x=>V[x.i].n)])"),'["verse",[90,94]]')
        await ev("()=>{rpKill();RP={on:false};GS={on:false};view='home';render(1);x56.sec('pl')}");await tap('[data-m74="ou"]');t('suggested order',[await ev(IDS,k) for k in 'me'][0][:3],['q','l','j']);await tap('[data-m74="ob"]');t('back to mine',await ev("()=>S.sp69.af"),1)
        await tap('[data-m74="ps:0"]');t('one list',await ev("()=>[document.querySelectorAll('.pn74').length,b669.two()]"),[1,False]);await tap('[data-m74="ps:2"]');t('two parts: afternoon things moved',await ev("()=>b669.view69('m').concat(b669.view69('e')).some(x=>x.id==='c_gi')"),True)
        print(ok,'right,',bad,'wrong',pg.errs);sheet(F,'/tmp/P.png',6)
asyncio.run(main())
