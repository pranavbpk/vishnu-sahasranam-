# Build 675: Home in circles and rows, show or hide, one line of words on every page in three languages, hands-free mixes, Satsang flow, You.
# Server first: python3 -m http.server 8765. Then: python3 tools/check-675.py
import asyncio,sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));from shot import *
ok=bad=0
def t(n,a,b=True):
    global ok,bad
    if a==b:ok+=1
    else:bad+=1;print('WRONG',n,'got',a,'expected',b)
VIS="(q)=>[...document.querySelectorAll(q)].filter(e=>e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden').length"
async def main():
    async with B() as b:
        pg=await b.page({'st':1,'own':1});ev=pg.evaluate;await pg.wait_for_timeout(2500);logs=[];pg.on('console',lambda m:logs.append(m.text[:200]) if m.text.startswith('b6') else 0)
        async def tap(q,w=200):
            r=await ev("(q)=>{var x=document.querySelector(q);if(!x)return 'none '+q;x.click();return 1}",q);await pg.wait_for_timeout(w)
            if r!=1:print('  cannot tap',r)
        # Home, circles then rows
        await ev("()=>{S.ms65='c';S.sp69={it:{},own:[{id:'w1',n:'Japam',w:'b'},{id:'w2',n:'Walk',w:'m'}],two:1,tm:['06:00','19:00']};S.sd69={};S.sd69[tdy()]={w1:{e:1,m:1}};S.sk56={k:'vsn',t:48,d:[tdy()],s:tdy(),tm:'06:00'};sv();x51.X.act('ht','today');render(1);document.querySelector('[data-m67=\"tb:me\"]').click();document.querySelector('[data-m69=\"vs:e\"]').click()}")
        t('his Japam and ours are one',await ev("()=>b669.view69('e').filter(x=>/^Japam/.test(x.t)).length"),1);t('its tick is kept',await ev("()=>!!b669.dn(b669.view69('e').filter(x=>x.id==='j')[0],'e')"));t('the other own line stays',await ev("()=>S.sp69.own.map(x=>x.n)"),['Walk'])
        for m in 'cr':
            await ev("(m)=>{S.ms65=m;sv();render(1)}",m);n=await ev("()=>b669.view69('e').length")
            t('every line on the screen '+m,await ev("()=>document.querySelectorAll('#h36 .it75,#h36 .rs69 .rd69').length"),n);t('sankalpam once '+m,await ev("()=>[...document.querySelectorAll('#h36 .ms69 b')].filter(x=>/Sankalpam/.test(x.textContent)).length"),1);t('discipline once '+m,await ev("()=>[...document.querySelectorAll('#h36 .ms69 b')].filter(x=>/My discipline/.test(x.textContent)).length"),1)
        await ev("()=>{S.ms65='c';sv();render(1)}");await tap('.it75 [data-m73^="tk:c"]');t('circle ticks',await ev("()=>!!document.querySelector('[data-m75=\"wy:c:e\"]')"));await tap('[data-m75="wy:c:e"]');t('a done one says how',await ev("()=>/by hand/.test(document.querySelector('.wy75').textContent)"));await tap('[data-m75="no:c"]');t('not done again',await ev("()=>!!document.querySelector('.it75 [data-m73^=\"tk:c\"]')"))
        # show or hide
        for k,q in {'name':'.tp51 .nm','srch':'.fi67h','to':'.k-to','ex':'.k-ex','sank':'.xr74 .n','disc':'.xr74 .g','go':'.go65','hf':'.hc70','wk':'.wk56','line':'#gl73','strk':'.tp51>button:first-child'}.items():
            a=await ev(VIS,'#h36 '+q);await tap('[data-m75="hs"]');await tap(f'[data-m75="ht:{k}"]');h=await ev(VIS,'#h36 '+q);await tap(f'[data-m75="ht:{k}"]');await pg.wait_for_timeout(100);c=await ev(VIS,'#h36 '+q);await ev("()=>x56.shut()");t('hide and show '+k,[a>0,h,c>0],[True,0,True])
        await ev("()=>document.querySelector('[data-m67=\"tb:to\"]').click()")
        for k,q in {'kr':'.kr','of':'.of','qz':'.qz','sy':'.sy74','ac':'.ac74'}.items():
            a=await ev(VIS,'.t74 '+q);await ev("(k)=>{S.hd75[k]=1;render(1)}",k);h=await ev(VIS,'.t74 '+q);await ev("(k)=>{delete S.hd75[k];render(1)}",k);t('Today: hide '+k,[a>0,h],[True,0])
        await ev("()=>{S.hd75={to:1};render(1)}");await pg.wait_for_timeout(200);t('a hidden tab closes',await ev("()=>document.querySelector('#h36 .tb68 [aria-selected=true]').dataset.m67"),'tb:me')
        hs=[]
        for v in ['','s','n']:await ev("(v)=>{S.hd75={};S.hp75=v;render(1)}",v);hs.append(await ev("()=>Math.round(document.querySelector('#h36 .h55').getBoundingClientRect().height)"))
        t('picture full, half, none',hs[0]>hs[1]>hs[2],True);await ev("()=>{S.hp75='';render(1)}")
        # every page: one line, title whole
        for l in ['en','te','hi']:
            await ev("(l)=>{S.lang=l;sv();render(1)}",l)
            for p in 'st ch pa sn sa dp bk ka ds dd ts jp gp rm dc jo fv sf pt mh pl hf qt ac rh'.split()+['prac']:
                await ev("(p)=>{x56.sec('');if(p==='prac')x51.X.act('ht','prac');else{x51.X.act('ht','today');x56.sec(p)}}",p);await pg.wait_for_timeout(60)
                r=await ev("()=>{var d=[...document.querySelectorAll('#app .ds75 span')].filter(e=>e.getClientRects().length)[0],h=[...document.querySelectorAll('#app .bd75 h2,#app .bd75>b')].filter(e=>e.getClientRects().length)[0],b=[...document.querySelectorAll('#app .bd75 .hb75')].filter(e=>e.getClientRects().length);return [!d||d.scrollWidth<=d.clientWidth+1,!!h&&h.scrollWidth<=h.clientWidth+1,d?b.length:2,document.documentElement.scrollWidth<=393,[...document.querySelectorAll('#app .hw67 .r71')].filter(e=>e.getClientRects().length).length]}")
                t(f'{l} {p}',r,[True,True,2,True,0])
        await ev("()=>{S.lang='en';sv();x51.X.act('ht','today');x56.sec('ds')}");await tap('#app .bd75 [data-m67^="how:"]');t('? opens the help',await ev(VIS,'#app .hw67 ol'),1);await tap('#app .bd75 [data-m67^="how:"]');t('and closes it',await ev(VIS,'#app .hw67 ol'),0)
        # hands-free: own mix with quiet time
        await ev("()=>{x56.sec('hf')}");await tap('[data-m75="mn"]');await ev("()=>document.querySelector('#mx75i').value='Sleep'");await tap('[data-m75="mk:q"]');await tap('[data-m75="mk:d"]');t('the name stays while choosing',await ev("()=>document.querySelector('#mx75i').value"),'Sleep');await tap('[data-m75="ms"]')
        t('own mix is chosen',await ev("()=>document.querySelector('.mx75 [aria-pressed=true] b').textContent"),'Sleep');await tap('[data-m69="ft:j"]');t('a tick changes the own mix',await ev("()=>{b675.sel();return Object.keys(S.mx75[0].f).sort().join()}"),'d,j,q');await tap('[data-m69="ft:j"]')
        await ev("()=>{S.q73=S.q73||{};S.q73.m=3;delete (S.sd69[tdy()]||{}).q}");await tap('.sg7 .go66',2500);t('it plays, quiet time first',await ev("()=>[hq74().q[0].k,hq74().q.length,hq74().a.paused]"),['q',12,False])
        for i in range(4):await ev("()=>{hq74().a.currentTime=1e4}");await pg.wait_for_timeout(1200)
        t('quiet time is counted',await ev("()=>[hq74().q[hq74().i].k,!!S.sd69[tdy()].q,S.q73.d[tdy()]>=3]"),['d',True,True])
        await ev("()=>hq74().end(0)");await pg.wait_for_timeout(300);t('the end is shown',await ev("()=>/Stopped here/.test(document.querySelector('#sh56').textContent)"));await ev("()=>x56.shut()")
        await tap('[data-m75="mx:w"]');t('walk or drive',await ev("()=>{var a=b669.hf();return [a.v,a.q,a.d,a.j,a.f]}"),[1,0,0,0,0]);await tap('[data-m75="mx:p"]');t('my plan',await ev("()=>b675.sel()"),'p')
        await ev("()=>{document.querySelectorAll('.mx75 button').forEach(b=>{if(/Sleep/.test(b.textContent))b.click()})}");await pg.wait_for_timeout(200);await tap('[data-m75="md"]');t('own mix deleted',await ev("()=>S.mx75.length"),0)
        # satsang
        await ev("()=>x51.X.act('ht','sat')");await pg.wait_for_timeout(200);T=[]
        for i in range(5):await tap(f'[data-m75="sf:{i}"]');T.append(await ev("()=>document.querySelector('.sf75 .dt b').textContent+'|'+document.querySelectorAll('.sf75 .dt>button,.sf75 .dt>a').length"))
        t('five steps',[len(set(T)),all(x.endswith('|1') for x in T)],[5,True]);t('folded parts',await ev("()=>document.querySelectorAll('.fg75 details').length"),4)
        # You
        await ev("()=>x51.X.act('ht','me')");await pg.wait_for_timeout(200);t('search is above',await ev("()=>document.querySelector('#ssbox').getBoundingClientRect().top<document.querySelector('.me68').getBoundingClientRect().top"))
        for k in ['sad','lg','hm','lk','prac','safe','help','own']:
            await tap(f'[data-m68="fd:{k}"]');t('You: '+k,await ev("()=>[...document.querySelectorAll('.yo68 .gp68.o')].map(x=>x.querySelector('.gh').dataset.m68+(x.children[1].children.length>1))"),['fd:'+k+'true'])
        await tap('[data-m68="fd:own"]');t('all closed',await ev(VIS,'.yo68 .gp68.o'),0)
        await tap('[data-m68="fd:lg"]');await tap('.yo68 [data-m68="ln:te"]',400);t('a setting works in its new place',await ev("()=>S.lang"),'te');t('and the group stays open',await ev(VIS,'.yo68 .gp68.o'),1)
        await ev("()=>{var i=document.querySelector('#ssq');i.value='colour';i.dispatchEvent(new Event('input',{bubbles:true}))}");await pg.wait_for_timeout(300);t('search finds',await ev("()=>document.querySelectorAll('#ssres button').length>0"))
        print(ok,'right,',bad,'wrong',pg.errs,logs)
asyncio.run(main())
