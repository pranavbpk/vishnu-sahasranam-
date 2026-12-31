#!/usr/bin/env python3
# Build 679. Needs a server on 8765. With a folder as argument it also saves pictures there.
import asyncio,sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));from shot import *
OUT=sys.argv[1] if len(sys.argv)>1 else '';OK=[0,0];F=[]
def t(n,v):
    OK[0 if v else 1]+=1
    if not v:print('WRONG',n)
ADD="n=>{var a=b669.sp();a.own=[];for(var i=0;i<n;i++)a.own.push({id:'x'+i,n:['Pranayama','Tulasi','Gita','Surya namaskaram','Alaya seva','Pushpam','Go seva','Deepam'][i],w:'m'});S.sd69={};S.ms65='c';S.sh77={h:'0',x:{}};S.sk56=null;sv();x51.X.act('ht','today');render(1);document.querySelector('[data-m67=\"tb:me\"]').click();var z=document.querySelector('[data-m69=\"vs:m\"]');z&&z.click()}"
MARK="k=>{var q=S.sd69=S.sd69||{};q=q[tdy()]=q[tdy()]||{};b669.view69(k).forEach(x=>{(q[x.id]=q[x.id]||{})[k]=1});sv();render(1)}"
WIDE="()=>[...document.querySelectorAll('#app .ms69 *,#app .ns57 *,#app .g66 *,#app .lr66 *,#sh56 .g79 *')].filter(e=>{var r=e.getBoundingClientRect();return r.width&&(r.right>innerWidth+1||r.left<-1)}).map(e=>e.className||e.tagName).slice(0,3).join()"
ONE="()=>{var h=document.querySelector('.ms69 .h65 h3');return h.offsetHeight<34&&h.scrollWidth<=h.clientWidth+1}"
async def main():
    async with B() as b:
        for lg in ('en','te','hi'):
            for st,wd,own in ((1,393,1),(4,393,0),(2,320,1)):
                pg=await b.page({'st':st,'own':own,'lang':lg,'n':20},w=wd,h=1000);ev=pg.evaluate;w=pg.wait_for_timeout;n='%s%d '%(lg,st)
                async def cap(k):
                    if OUT and lg!='hi':
                        f=f'{OUT}/k-{lg}{st}-{k}.png';await pg.screenshot(path=f);F.append(f)
                await ev("o=>{OWN=!!o;S.ds77='';x51.X.act('ht','today')}",own);await ev(ADD,7);await w(500)
                t(n+'eye '+str(own),await ev("()=>{var e=document.querySelector('.ey77');return !!e&&e.getClientRects().length>0}")==bool(own))
                t(n+'two rows',await ev("()=>document.querySelectorAll('.gd75 .it75').length")==6)
                await ev("()=>document.querySelector('.mo79').click()");await w(200);t(n+'all shown',await ev("()=>document.querySelectorAll('.gd75 .it75').length")>6);await ev("()=>document.querySelector('.mo79').click()")
                await ev(MARK,'m');await w(500);t(n+'one row when done',await ev("()=>document.querySelectorAll('.gd75 .it75').length")==3);t(n+'title one line',await ev(ONE));t(n+'no closing line yet',not own or await ev("()=>!document.querySelector('.sm79,.bl76')"))
                x=await ev(WIDE);t(n+'wide '+x,not x);await ev("()=>document.querySelector('.tb68').scrollIntoView()");await cap('m')
                await ev(MARK,'e');await w(600);t(n+'closing line',await ev("()=>!!document.querySelector('.sm79')"));t(n+'title one line 2',await ev(ONE))
                await ev("()=>{b669.sp().af=1;S.sd69={};sv();render(1)}");await w(400);x=await ev(WIDE);t(n+'three '+x,not x and (not own or await ev("()=>document.querySelectorAll('.ds77 .k76').length===3")));await ev("()=>document.querySelector('.tb68').scrollIntoView()");await cap('three')
                t(n+'names not cut',await ev("()=>[...document.querySelectorAll('.ds77 b')].every(e=>e.scrollWidth<=e.clientWidth+2)"))
                await ev("()=>{b669.sp().af=0;S.ds77='m';sv();render(1);scrollTo(0,0)}");await w(300);t(n+'temple band keeps its marks',await ev("()=>document.querySelectorAll('.ds77 .pg75 i').length>3"));await ev("()=>{S.ds77='';sv();render(1)}")
                g=await ev("()=>{var e=document.querySelector('#gl73'),r=e.getBoundingClientRect();return [r.height>=30,r.right<innerWidth-10].join()}");t(n+'line '+g,g=='true,true')
                await ev("()=>{var o=gl74;gl74=(m,f)=>{window.FF=f;return o(m,f)};late73();for(var i=0;i<9&&!/16 |16వ/.test(document.querySelector('#gl73').textContent);i++)gl74(1,FF)}");await ev("()=>document.querySelector('#gl73').click()");await w(900);t(n+'cards',await ev("()=>!!document.querySelector('.g79 .hr79 img').naturalWidth&&document.querySelectorAll('.r79').length>1"));x=await ev(WIDE);t(n+'wide cards '+x,not x);await cap('line')
                await ev("()=>document.querySelector('.g79 .go66').click()");await w(700);t(n+'opens',await ev("()=>!document.querySelector('.g79')"));await cap('opened')
                await ev("()=>{x56.shut();x56.sec('')}");await ev("()=>{var o=x51.X.done;S.pace=3;S.dn79=1}")
                for k in ('vsn','nk','hc','tp','lk'):
                    await ev("k=>{x56.sk(k);x56.sec('sk')}",k);await w(300);x=await ev(WIDE);t(n+k+' wide '+x,not x);t(n+k+' small tiles',await ev("()=>[...document.querySelectorAll('.g66>.t66')].every(e=>e.offsetHeight<100)"))
                await ev("()=>{x56.sk('vsn');x56.sec('sk')}");await w(300);t(n+'verses a day',await ev("()=>document.querySelector('.p79').offsetHeight<125&&document.querySelectorAll('.p79 button').length===4"))
                await ev("()=>document.querySelector('.p79 [data-m74=\"pc:2\"]').click()");await w(200);t(n+'change pace',await ev("()=>S.pace===2&&/12/.test(document.querySelector('.p79 p').textContent)"))
                await ev("()=>{var a=document.querySelector('.lr66');a.insertAdjacentHTML('beforebegin','<div class=\"ok67\"><i>✓</i><span><b>'+(S.lang==='te'?'ఈరోజు సాధన అయింది':'Today’s practice is done')+'</b><small>x</small></span></div>')}");t(n+'done in one line',await ev("()=>document.querySelector('.ok67').offsetHeight<48"));await cap('sk')
                t(n+'errors '+str(pg.errs[:2]),not pg.errs);await pg.close()
    print('right',OK[0],'wrong',OK[1])
    if F:sheet(F,OUT+'/k.png',10)
asyncio.run(main())
