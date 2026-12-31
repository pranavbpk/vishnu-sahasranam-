#!/usr/bin/env python3
# Build 676: Learn boxes, praise, one more verse, small player, Japam ways, eyes-closed queue, news line. Circles and rows, three languages.
import asyncio,sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));from shot import *
OK=[0,0]
def t(n,v):
    OK[0 if v else 1]+=1
    if not v:print('WRONG',n)
async def main():
    async with B() as b:
        for lg in ('en','te','hi'):
          for ms in 'cr':
            pg=await b.page({'st':1,'own':1,'lang':lg});ev=pg.evaluate;er=[];pg.on('pageerror',lambda e:er.append(str(e)));w=pg.wait_for_timeout;await w(4500);n=lg+ms+' '
            await ev("m=>{S.ms65=m;sv();x51.X.act('ht','today')}",ms)
            await ev("()=>document.querySelector('[data-m67=\"tb:ex\"]').click()");await w(300)
            H="k=>!!document.querySelector('#h36 .a65 [data-m54=\"s:'+k+'\"]')"
            t(n+'japam box there',await ev(H,'jp'));await ev("()=>document.querySelector('[data-m76=lb]').click()");await w(200)
            await ev("()=>document.querySelector('[data-m76=\"lh:jp\"]').click()");await w(200);t(n+'hidden',not await ev(H,'jp'))
            await ev("()=>document.querySelector('[data-m76=\"la:qt\"]').click()");await w(200);await ev("()=>{S.lh76={sf:1,dd:1,ts:1,ka:1,ds:1,md:1,jp:1,bk:1,gi:1,gp:1};sv();render()}");await w(200);t(n+'added box',await ev(H,'qt'))
            t(n+'no see more',await ev("()=>{var x=document.querySelector('#h36 .mr65');return !x||!x.getClientRects().length}"))
            await ev("()=>{S.lh76={};S.lv76={dd:'me',ka:'guru',ds:'off'};sv()}")
            for va,dd,ka in (('me',1,1),('guru',0,1),('new',0,0)):
                await ev("v=>{x56.sheet('<div></div>');S.lo76=1;document.querySelector('[data-m76=lb]').click();document.querySelector('[data-m76=\"lv:'+v+'\"]').click()}",va);await w(150)
                t(n+va+' dd',await ev("()=>b676.may('dd')")==bool(dd));t(n+va+' ka',await ev("()=>b676.may('ka')")==bool(ka));t(n+va+' off',not await ev("()=>b676.may('ds')"))
            await ev("()=>{document.querySelector('[data-m76=\"lv:me\"]').click();S.lv76={};x56.shut()}")
            t(n+'levels: guest',await ev("()=>{OWN=false;var r=[b676.may('md'),b676.may('sw'),b676.may('st')];OWN=true;return r.join()}")=='false,false,true')
            # hide a Satsang box and flowers
            t(n+'petals',await ev("()=>!!document.querySelector('.fs76')"));await ev("()=>{S.hd75={stin:1,col:1};S.sh77={h:'0',x:{}};render()}");await w(200);t(n+'no petals',not await ev("()=>!!document.querySelector('.fs76')"))
            await ev("()=>x56.sec('sa')");await w(300);t(n+'invite hidden',await ev("()=>!document.querySelector('.sg76 [data-m67=inv]')&&!!document.querySelector('.sg76 [data-m57=org]')"));t(n+'no colour',await ev("()=>!document.documentElement.hasAttribute('data-pg76')"))
            await ev("()=>{S.hd75={};delete S.sh77;render()}")
            # praise once
            await ev("()=>{x56.sec('');x51.X.act('ht','today');S.days=[0,1,2,3,4,5,6].map(i=>x67.dday(i));sv();render()}");await w(2200);t(n+'praise 7',await ev("()=>!!document.querySelector('#ms76')"));await ev("()=>document.querySelector('[data-m76=px]').click()");
            await ev("()=>{S.ms76.w=tdy();render()}");await w(2200);t(n+'praise once',not await ev("()=>!!document.querySelector('#ms76')"))
            t(n+'news',await ev("()=>nw76([]).length>=3&&nw76([]).every(z=>!/undefined|NaN/.test(z.join()))"))
            # one more verse
            await ev("()=>{S.dayv=S.dayv||{};S.dayv[tdy()]={l:[],r:[90,91],k:[]};S.doneDay=tdy();S.sd69={};S.sd69[tdy()]={l:{m:1,e:1}};sv();render();document.querySelector('[data-m67=\"tb:me\"]').click()}");await w(400)
            t(n+'which verses',await ev("()=>/90, 91/.test(document.querySelector('#h36 .it75.d small').textContent)"))
            await ev("()=>document.querySelector('[data-m75^=\"wy:l\"]').click()");await w(300);t(n+'one more',await ev("()=>/\\d/.test(document.querySelector('#sh56 .go66').textContent)"));await ev("()=>document.querySelector('#sh56 .go66').click()");await w(1500);t(n+'extra verse opens',await ev("()=>view!=='home'"))
            await ev("()=>{view='home';render(1)}");await w(300)
            # japam: long mantra, three ways
            await ev("()=>{x56.shut();S.jm69.own=[{id:'oq',n:'ॐ नमो नारायणाय श्रीमन्नारायण चरणौ शरणं प्रपद्ये'}];S.jp65={m:'oq',d:{}};b669.J().md='t';sv();x56.sec('jp')}");await w(300)
            await pg.click('.jp76 .mala');await w(200);t(n+'tap',await ev("()=>S.jp65.d[tdy()]")==1);await ev("()=>document.querySelector('.un76').click()");t(n+'undo',await ev("()=>S.jp65.d[tdy()]")==0)
            t(n+'long gap',await ev("()=>vg76()[0]>7"));await ev("()=>{S.jp65.m='na';render()}");t(n+'short gap',await ev("()=>vg76()[0]===7"))
            t(n+'start seen without scroll',await ev("()=>document.querySelector('.jp76 .mala').getBoundingClientRect().bottom<innerHeight-80"))
            await ev("()=>document.querySelector('[data-m69=\"jd:l\"]').click()");await ev("()=>document.querySelector('.jp76 [data-m69=jg]').click()");await w(4000);t(n+'app counts',await ev("()=>S.jp65.d[tdy()]>0"))
            await ev("()=>document.querySelector('.jp76 [data-m76=pp]').click()");await w(400);t(n+'pause on page',await ev("()=>b669.au().paused&&!!document.querySelector('.jp76 [data-m76=pp]')"))
            await ev("()=>{x56.sec('');}");await w(400);t(n+'player paused',await ev("()=>document.querySelector('#mb69').classList.contains('ps')"));await ev("()=>document.querySelector('#mb69 .pp').click()");await w(400);t(n+'player plays',await ev("()=>!b669.au().paused&&!document.querySelector('#mb69').classList.contains('ps')"))
            bb=await ev("()=>{var r=document.querySelector('#mb69 .tt').getBoundingClientRect();return [r.x+30,r.y+20]}")
            for d,k in ((-130,'l'),):
                await pg.mouse.move(*bb);await pg.mouse.down();await pg.mouse.move(bb[0]+d/2,bb[1]);await pg.mouse.move(bb[0]+d,bb[1]);await pg.mouse.up();await w(500);t(n+'drag '+k,await ev("()=>S.dk76")==k and await ev("()=>x54.sec()===''||!x54.sec()"))
            await ev("()=>document.querySelector('#mb69 .pc').click()");await w(200);t(n+'opens',await ev("()=>!S.dk76"));await ev("()=>document.querySelector('#mb69 .xx').click()");await w(300);t(n+'stopped',await ev("()=>!document.querySelector('#mb69')"))
            # eyes closed: flags of hands-free are given back; it ends by itself
            await ev("()=>{var a=b669.hf();a.v=1;a.f=0;a.j=1;delete a.q;x56.sec('qt')}");await w(200);await ev("()=>document.querySelector('[data-m76=ql]').click()");await w(2000)
            t(n+'queue',await ev("()=>hq74().q.length>=3&&hq74().q.every(q=>q.k==='q')"));t(n+'flags back',await ev("()=>{var a=b669.hf();return a.v===1&&a.j===1&&!a.q}"))
            await ev("()=>{var i=0;while(hq74().i>=0&&i++<9)hq74().a.onended()}");await w(500);t(n+'ended, minutes kept',await ev("()=>S.q73.d[tdy()]>=3&&hq74().i<0"))
            await ev("()=>x56.shut()")
            # japam with Him
            await ev("()=>{b669.J().md='t';x56.sec('qt')}");await w(200);c0=await ev("()=>S.jp65.d[tdy()]");await ev("()=>document.querySelector('[data-m76=jw]').click()");await w(600);await pg.mouse.click(190,400);await w(300);t(n+'with Him counts',await ev("()=>S.jp65.d[tdy()]")==c0+1);await ev("()=>document.querySelector('#q74 [data-m74=qx]').click()");await w(200)
            m0=await ev("()=>S.q73.d[tdy()]");t(n+'closed',not await ev("()=>!!document.querySelector('#q74')||!!window.jw76"))
            for z in ('0','k','1'):
                await ev("z=>document.querySelector('.op.so [data-m76=\"qn:'+z+'\"]').click()",z);await w(100);t(n+'sound '+z,str(await ev("()=>S.q73.n"))==z)
            t(n+'no errors '+str(er[:2]),not er);await pg.close()
    print('right',OK[0],'wrong',OK[1])
asyncio.run(main())
