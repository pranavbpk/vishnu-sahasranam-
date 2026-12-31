#!/usr/bin/env python3
# Build 677: who sees each part, sky, dots, verses folded, whole verse, today's ticks, language button on every page, nothing wider than the screen.
import asyncio,sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));from shot import *
OK=[0,0]
def t(n,v):
    OK[0 if v else 1]+=1
    if not v:print('WRONG',n)
async def main():
    async with B() as b:
        for lg in ('en','te','hi'):
          for st,wd in ((1,393),(4,393),(2,320)):
            pg=await b.page({'st':st,'own':1,'lang':lg},w=wd);ev=pg.evaluate;w=pg.wait_for_timeout;n='%s%d '%(lg,st);await w(1500)
            wide="()=>{var W=innerWidth;return [...document.querySelectorAll('#app .ds77 *,#app .t77 *,#app .g77 *,#app .nm76 *,#app .mp68 *,#app .h65 *,#app .hd54>*')].filter(e=>{var r=e.getBoundingClientRect();return r.width&&(r.right>W+1||r.left<-1)&&!e.closest('.fs77')}).map(e=>e.className||e.tagName).slice(0,4).join()}"
            await ev("()=>{S.ms65='c';sv();x51.X.act('ht','today');render(1);document.querySelector('[data-m67=\"tb:me\"]').click()}");await w(400)
            for d in ('','m','b'):
                await ev("d=>{S.ds77=d;sv();render()}",d);await w(150);x=await ev(wide);t(n+'wide me '+d+x,not x)
                await ev("()=>{S.sp69&&(S.sp69.af=1);render()}");await w(150);x=await ev(wide);t(n+'wide me3 '+d+x,not x);await ev("()=>{S.sp69&&(S.sp69.af=0);S.ds77='';render()}")
            t(n+'text of the switch is not cut',await ev("()=>[...document.querySelectorAll('.ds77 b,.ds77 small')].every(e=>e.scrollWidth<=e.clientWidth+2)"))
            t(n+'eye',await ev("()=>{document.querySelector('.ey77').click();return !!document.querySelector('#sh56 .hs75')}"));await ev("()=>x56.shut()")
            # who sees it
            await ev("()=>{S.lv76={h_kr:'off',h_nt77:'guru',h_qz:'me'};sv()}");A="()=>{document.querySelector('[data-m67=\"tb:to\"]').click();var v=q=>{var x=document.querySelector(q);return !!x&&!!x.getClientRects().length};return [v('.t77 .kr'),v('.nt77'),v('.t77 .qz')].join()}"
            V="v=>{x56.sheet('<div></div>');document.querySelector('[data-m77=ad]')||hs76();document.querySelector('[data-m77=ad]').click();document.querySelector('[data-m76=\"lv:'+v+'\"]').click();x56.shut();render()}"
            for who,r in (('me','false,true,true'),('guru','false,true,false'),('new','false,false,false')):
                await ev(V,who);await w(250);x=await ev(A);t(n+who+' '+x,x==r)
            await ev(V,'me');t(n+'levels copied',await ev("()=>{var z='';var c=navigator.clipboard;try{Object.defineProperty(navigator,'clipboard',{value:{writeText:s=>{z=s;return Promise.resolve()}},configurable:true})}catch(e){}hs76();document.querySelector('[data-m77=ad]').click();document.querySelector('[data-m76=lc]').click();x56.shut();return /h_kr.:.off/.test(z)}"))
            await ev("()=>{S.lv76={};sv();render()}")
            # today
            await ev(A);await w(700);x=await ev(wide);t(n+'wide today '+x,not x);t(n+'special day first',await ev("()=>document.querySelector('.t77').firstElementChild.classList.contains('dm77')"))
            t(n+'acharya whole',await ev("()=>{var e=document.querySelector('.ac74 b');return e.scrollHeight<=e.clientHeight+2}"))
            await ev("()=>document.querySelector('.t77 .of .bl').click()");await w(200);t(n+'act one line',await ev("()=>document.querySelector('.t77 .of.d').getBoundingClientRect().height<64"))
            await ev("()=>document.querySelector('.t77 .sy74').click()");await w(400);await ev("()=>{view='home';x56.sec('');x51.X.act('ht','today')}");await w(300);await ev(A);t(n+'story read',await ev("()=>!!document.querySelector('.sy74.rd77')"))
            # sky
            await ev("()=>{hs76();document.querySelector('[data-m77=so]').click();document.querySelector('[data-m77=st]').click()}");await w(400);t(n+'sky',await ev("()=>document.querySelectorAll('.fs77').length===1"));await ev("()=>{S.sh77.h='0';sv();render()}");await w(1300);t(n+'sky off',await ev("()=>!document.querySelector('.fs77')"))
            # one touch
            await ev("()=>document.querySelector('.nt77').click()");await w(300);t(n+'one touch',await ev("()=>!!document.querySelector('#q74')"));await ev("()=>document.querySelector('#q74 [data-m74=qx]').click()")
            for k in 'npt':
                await ev("k=>{S.q73.w=k;q74()}",k);await w(300);t(n+'way '+k,await ev("()=>document.querySelector('#q74 .tx p').textContent.length>9"));await ev("()=>document.querySelector('#q74 [data-m74=qx]').click()")
            # pages
            for s in ('mn','ts','jp','qt','st','dp','pa','sa','gp','ac','ds','ka','sn','bk'):
                await ev("s=>x56.sec(s)",s);await w(250);x=await ev("()=>[document.querySelectorAll('.hd54 [data-m67=lang],.fth [data-m67=lang]').length,[...document.querySelectorAll('.hd54 h2,.fth b')].filter(e=>e.getClientRects().length).every(e=>e.scrollWidth<=e.clientWidth+2)].join()");t(n+s+' language, title '+x,x=='1,true')
                if s in('mn','jp'):
                    x=await ev(wide);t(n+s+' wide '+x,not x)
            await ev("()=>{x56.sec('ts');document.querySelector('[data-m56^=\"dn:n\"]').click()}");await w(200);await ev("()=>document.querySelector('[data-m77^=\"wv\"]').click()");await w(200);t(n+'whole verse',await ev("()=>document.querySelector('.vx77').innerHTML.split('<br>').length>=2"))
            await ev("()=>{var h='हरे राम हरे राम राम राम हरे हरे । हरे कृष्ण हरे कृष्ण कृष्ण कृष्ण हरे हरे';b669.J().own=[{id:'oh',n:h,tx:h}];S.jp65={m:'oh',d:{}};sv();x56.sec('jp')}");await w(300);t(n+'mantra whole in two lines',await ev("()=>{var a=[...document.querySelectorAll('.lg77 .x span')];return a.length===2&&a.every(e=>e.scrollWidth<=e.clientWidth+1)}"))
            # practice
            await ev("()=>{x56.sec('');x51.X.act('ht','prac')}");await w(300);t(n+'folded',await ev("()=>document.querySelectorAll('.mp68 .gd button').length<=12&&!!document.querySelector('.mp68 .gd .x')"));await ev("()=>document.querySelector('.al77').click()");await w(200);t(n+'open',await ev("()=>document.querySelectorAll('.mp68 .gd button').length===36"))
            r=await ev("()=>{LST=[{i:0,r:1}];vi=0;RP.x2=0;return [1,2,3].map(i=>{var h=bn71('turn',0,0,3,i,'x')[1];return (h.match(/class=\"d\"/g)||[]).length+'/'+(h.match(/class=\"n\"/g)||[]).length}).join()}");t(n+'dots '+r,r=='0/1,1/1,2/1')
            t(n+'errors '+str(pg.errs[:2]),not pg.errs);await pg.close()
    print('right',OK[0],'wrong',OK[1])
asyncio.run(main())
