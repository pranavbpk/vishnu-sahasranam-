#!/usr/bin/env python3
# Build 680: Auto moves every long reading page; fold; PDF sheet; sankalpam card; My discipline on You. Server on 8765. Folder as argument = pictures.
import asyncio,sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));from shot import *
OUT=sys.argv[1] if len(sys.argv)>1 else '';OK=[0,0];F=[]
def t(n,v):
    OK[0 if v else 1]+=1
    if not v:print('WRONG',n)
TAP="a=>{var d=document.createElement('div');d.innerHTML='<button '+a+'>x</button>';document.querySelector('#app').appendChild(d);d.firstChild.click()}"
TXT="r=>{var x=[...document.querySelectorAll('button')].filter(e=>e.getClientRects().length&&new RegExp(r).test(e.innerText))[0];if(x)x.click();return !!x}"
POS="()=>{var x=document.querySelector('#b14pd .pd-s')||document.querySelector('#wm69 .bd')||document.querySelector('#rd57 .bd')||document.querySelector('#b20tp')||document.scrollingElement;return x.scrollTop}"
async def main():
    async with B() as b:
        for lg,wd in (('en',393),('te',320)):
            async def cap(pg,k):
                if OUT:
                    f=f'{OUT}/m-{lg}-{k}.png';await pg.screenshot(path=f);F.append(f)
            async def rd(name,a,extra=None,own=None):
                pg=await b.page({'st':1,'own':1,'lang':lg,'n':20},w=wd);ev=pg.evaluate;w=pg.wait_for_timeout
                await ev("()=>{S.fcsk='0';x56.sec('ch')}");await w(300);await ev(TAP,a);await w(2300)
                for _ in range(2):
                    await ev(TXT,'^(Start reading|చదవడం మొదలు|Got it|సరే)');await w(500)
                if extra:
                    for x in extra:await ev(x);await w(1800)
                await w(500);await cap(pg,name)
                if own:ok=await ev(own)
                else:ok=await ev("()=>{var x=document.querySelector('#au70 [data-m70=au]');if(!x)return false;var r=x.getBoundingClientRect(),h=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);if(!x.contains(h)||r.right>innerWidth)return false;x.click();return true}")
                t(lg+' '+name+' has Auto',ok);p=await ev(POS);await w(3000);q=await ev(POS);t(f'{lg} {name} moves {p} {q}',q>p+20);t(lg+' '+name+' errors '+str(pg.errs[:1]),not pg.errs);return pg
            for k in ('nk','tp','lk','hc'):
                pg=await rd('one-'+k,f'data-m56="y:{k}"')
                if k=='nk':
                    ev=pg.evaluate;t(lg+' folded',await ev("()=>!document.querySelector('.o31-g').getClientRects().length&&document.querySelector('.sh80').offsetHeight<60"));await ev("()=>document.querySelector('#au70 [data-m70=au]').click()");await pg.wait_for_timeout(500)
                    z=await ev("()=>{var f=()=>parseFloat(getComputedStyle(document.querySelector('.o31-t')).fontSize);var a=f();document.querySelector('[data-m80=\"fs:1\"]').click();return [a,f()]}");t(lg+' bigger letters '+str(z),z[1]>z[0])
                    await ev("()=>document.querySelector('.sh80').click()");t(lg+' opens',await ev("()=>document.querySelector('.o31-g').getClientRects().length>0"))
                await pg.context.close()
            for n,a,x,o in (('mean','data-m69="wm:vsn"',None,None),('ft','data-act="lpopen" data-v="ft"',["()=>{x56.sec('');HT='lib';render(1)}"],None),('fc','data-act="fcread2"',None,None),('dhy','data-act="lpopen" data-v="dhy"',["()=>document.querySelector('[data-act=dhall]').click()"],None),
                ('own','data-m56="y:vsn"',None,"()=>{var x=[...document.querySelectorAll('#app button')].filter(e=>/(Auto|ఆటో)/i.test(e.textContent)&&e.getClientRects().length)[0];x&&x.click();return !!x}"),
                ('lalitha','data-m57="rd:la"',None,"()=>{var x=document.querySelector('#rd57 .pl');var k=/Auto|ఆటో/.test(x.textContent);x.click();for(var i=0;i<9;i++);return k}"),
                ('pdf','data-m66="pdf:vsn"',["()=>document.querySelector('[data-m66^=\"pv:\"]').click()","()=>0"],None)):
                pg=await rd(n,a,x,o) if n!='lalitha' else None
                if n=='lalitha':
                    pg=await b.page({'st':1,'own':1,'lang':lg,'n':20},w=wd);ev=pg.evaluate;await ev(TAP,a);await pg.wait_for_timeout(1500);t(lg+' lalitha Auto',await ev(o));await pg.wait_for_timeout(32000);q=await ev(POS);t(f'{lg} lalitha moves {q}',q>20)
                await pg.context.close()
            # PDF sheets
            for k in ('vsn','nk'):
                pg=await b.page({'st':1,'own':1,'lang':lg,'n':20},w=wd);ev=pg.evaluate;w=pg.wait_for_timeout
                await ev("()=>x56.sec('ch')");await ev(TAP,f'data-m66="pdf:{k}"');await w(2600);await cap(pg,'pdfs-'+k);t(lg+k+' read on screen',await ev("()=>{var x=document.querySelector('.rs80');x&&x.click();return !!x}"));await w(1800);t(lg+k+' opened',await ev("()=>!document.querySelector('.rs80')&&(LP==='scr'||!!document.querySelector('#b20tp.all'))"));await pg.context.close()
            # home, you
            for own in (1,0):
                pg=await b.page({'st':1,'own':own,'lang':lg,'n':20},w=wd);ev=pg.evaluate;w=pg.wait_for_timeout
                await ev("o=>{OWN=!!o;S.ms65='c';S.sk56={k:'nk',t:21,d:['2026-1-1','2026-1-2',tdy()]};S.pc56=S.parc||0;sv();x51.X.act('ht','today');render(1)}",own);await w(500)
                t(f'{lg}{own} sankalpam once, outside',await ev("()=>document.querySelectorAll('.sk80').length===1&&!document.querySelector('.ms69 .sk80,.ms69 .xr74')&&document.querySelector('.sk80').getBoundingClientRect().right<innerWidth"))
                t(f'{lg}{own} no box under the title',await ev("()=>{var c=getComputedStyle(document.querySelector('#gl73'));return c.borderTopWidth==='0px'&&c.backgroundColor==='rgba(0, 0, 0, 0)'}"))
                if own:await ev("()=>document.querySelector('.ns57').scrollIntoView()");await cap(pg,'home')
                await ev("()=>document.querySelector('.sk80').click()");await w(400);t(f'{lg}{own} sankalpam opens',await ev("()=>x54.sec()==='sn'"))
                await ev("()=>{x56.sec('');S.sk56=null;sv();x51.X.act('ht','today')}");await w(300);t(f'{lg}{own} none when no sankalpam',await ev("()=>!document.querySelector('.sk80')"))
                await ev("()=>x51.X.act('ht','me')");await w(400);t(f'{lg}{own} discipline on You',await ev("()=>document.querySelectorAll('.md80').length")==own)
                if own:
                    await cap(pg,'you');await ev("()=>document.querySelector('.md80').click()");await w(300);t(lg+' discipline opens',await ev("()=>x54.sec()==='md'"))
                t(f'{lg}{own} errors '+str(pg.errs[:1]),not pg.errs);await pg.context.close()
    print('right',OK[0],'wrong',OK[1])
    if F:sheet(F,OUT+'/m.png',10)
asyncio.run(main())
