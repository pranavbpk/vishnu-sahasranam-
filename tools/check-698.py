# python3 tools/rserve.py 8765 first. Then: python3 tools/check-698.py [en|te|hi] [width] [height]
import asyncio,sys,os,re;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));from shot import *
if os.environ.get('CH'):
    class B(B):
        async def __aenter__(s):
            s.p=await async_playwright().start();s.b=await s.p.chromium.launch(args=['--no-sandbox','--autoplay-policy=no-user-gesture-required']);return s
LG=sys.argv[1] if len(sys.argv)>1 else 'en';W=int(sys.argv[2]) if len(sys.argv)>2 else 393;HH=int(sys.argv[3]) if len(sys.argv)>3 else 852;O=f'/tmp/s698/{LG}{W}-';os.makedirs('/tmp/s698',exist_ok=True)
async def main():
    async with B() as b:
        F=[];bad=[]
        async def s(pg,n):
            await pg.wait_for_timeout(700);await pg.screenshot(path=O+n+'.png');F.append(O+n+'.png');w=await pg.evaluate("()=>document.documentElement.scrollWidth-innerWidth")
            if w>0:bad.append(('wide',n,w))
        for k in('read','learn','daily','child'):
            c=await b.b.new_context(viewport={'width':W,'height':HH},has_touch=True,is_mobile=True);pg=await c.new_page();pg.on('pageerror',lambda e:bad.append(str(e)[:200]))
            await pg.goto('http://localhost:8765/index-dev.html');await pg.wait_for_timeout(2200);await pg.click(f'#f94 [data-m86="fl:{LG}"]');await pg.click(f'#f94 [data-m86="f9:{k}"]')
            if k!='read':await pg.click('#f94 .go')
            await pg.evaluate("()=>{x56.sec('');HT='today';render(1)}");await pg.wait_for_timeout(500);await pg.evaluate("()=>{const t=document.querySelector('.tp67');scrollTo(0,t.getBoundingClientRect().top+scrollY-110)}");await s(pg,'1'+k);await pg.click('.ln98');await pg.wait_for_timeout(300);print(k,'change opens',await pg.evaluate("()=>(document.querySelector('#f94 h1')||document.querySelector('#app h1,#app h2')).innerText"))
        # the owner: both times of day, most things offered
        pg=await b.page({'st':1,'lang':LG,'own':1,'n':82,'main':'te'},w=W,h=HH);ev=pg.evaluate;pg.on('pageerror',lambda e:bad.append(str(e)[:200]))
        await ev("()=>{const p=b669.sp();p.it=p.it||{};['j','c_nk','c_hc','v','c_tp','q','l'].forEach(k=>p.it[k]=Object.assign({},p.it[k],{on:1,w:'b'}));b669.slot&&0;sv();x56.sec('');HT='today';render(1)}")
        await ev("()=>{const d0=window.dn74;window.dn74=(x,sl)=>['j','c_nk','c_hc','v','c_tp'].includes(x.id)||(d0?d0(x,sl):false);render(1);const m=document.querySelector('.mo91');if(m)m.click();document.querySelector('.g89').scrollIntoView();scrollBy(0,-20)}");await s(pg,'2owner')
        print('tab row',await ev("()=>{const r=q=>{const e=document.querySelector(q);if(!e)return null;const b=e.getBoundingClientRect();return [Math.round(b.left),Math.round(b.top),Math.round(b.right),Math.round(b.bottom)]};return JSON.stringify([r('.g89>.ln96'),r('.g89>.tb89'),r('.g89>.dt89'),r('.g89>.sy89'),[...document.querySelectorAll('.tb89 button')].map(x=>x.scrollWidth-x.clientWidth)])}"))
        # no voice
        await ev("()=>{S.ml='te';speechSynthesis.getVoices=()=>[{lang:'en-IN',name:'x'}];window.SAID=[];window.SpeechSynthesisUtterance=function(t){this.text=t};speechSynthesis.speak=u=>SAID.push(u.lang+':'+u.text.slice(0,30));st31Go('hc')}");await pg.wait_for_timeout(2500);await ev("()=>{const b=document.createElement('button');b.setAttribute('data-act','start');document.querySelector('#app').append(b);b.click()}");await pg.wait_for_timeout(1800)
        await ev("()=>{const b=document.createElement('button');b.setAttribute('data-act','mchear');b.setAttribute('data-v',V[0].n);document.querySelector('#app').append(b);b.click()}");await s(pg,'3voice');await pg.click('[data-m86^="he98"]');await pg.wait_for_timeout(500);print('said',await ev("()=>SAID.join()"));await ev("()=>g4Toast('A long message that needs two or three lines on a small phone to be read well')");await s(pg,'4toast')
        # begin again, and bring back
        await pg.goto('http://localhost:8765/index-dev.html');await pg.wait_for_timeout(2300);ev=pg.evaluate;await ev("()=>{localStorage.setItem('live',1);Storage.prototype.setItem;S.zz=7;localStorage.setItem('sg_owner','1');OWN=true;sv();view='home';x56.sec('');HT='today';render(1)}");x=await ev("()=>localStorage.getItem('sp2')");own=await ev("()=>OWN")
        await pg.wait_for_timeout(1500);await pg.screenshot(path=O+'dbg.png');print('at',await ev("()=>[view,HT,OWN,TRK,document.querySelectorAll('nav').length,document.body.innerText.slice(0,80)].join('|')"));await ev("()=>{[...document.querySelectorAll('nav button')].pop().click()}");await pg.wait_for_timeout(400);await pg.click('[data-m86="yt:s"]');await pg.wait_for_timeout(500);await ev("()=>document.querySelector('.te98').scrollIntoView({block:'center'})");await s(pg,'5settings');await pg.click('.t98 [data-m86="rs98"]');await s(pg,'6ask');await pg.click('[data-m86="rs98:go"]');await pg.wait_for_timeout(3200);await s(pg,'7new')
        print('new person',await ev("()=>[b=!!document.querySelector('#f94'),S.learned.length,OWN].join()"))
        await pg.click('#f94 [data-m86="f9:daily"]');await pg.click('#f94 .go');await pg.wait_for_timeout(600);await ev("()=>act86.rs98('go')");await pg.wait_for_timeout(3200);print('again',await ev("()=>[!!document.querySelector('#f94'),!!S.fq94].join()"))
        await pg.click('#f94 .bb98');await pg.wait_for_timeout(3200);y=await ev("()=>localStorage.getItem('sp2')");import json;X=json.loads(x);Y=json.loads(y);print('back: owner',own,await ev("()=>OWN"),'| differs in',[k for k in set(X)|set(Y) if X.get(k)!=Y.get(k)],'| copy gone',await ev("()=>!bk98()"))
        sheet(F,O+'all.png',6);print('BAD',bad)
asyncio.run(main())
