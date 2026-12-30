# functional check of every tick, at different times of the day (simulated clock, Melbourne time)
import asyncio,sys,json;sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)));from shot import *
import datetime
ok=bad=0
def t(n,a,b):
    global ok,bad
    if a==b:ok+=1
    else:bad+=1;print('WRONG',n,'got',a,'expected',b)
ST="()=>{var o={};['m','e'].forEach(s=>b669.view69(s).forEach(x=>o[x.id+':'+s]=!!b669.dn(x,s)));return o}"
async def main():
    async with B() as b:
        c=await b.b.new_context(viewport={'width':393,'height':852},has_touch=True,is_mobile=True,timezone_id='Australia/Melbourne');pg=await c.new_page();pg.errs=[];pg.on('pageerror',lambda e:pg.errs.append(str(e)[:200]))
        async def at(d,h,m):await pg.clock.set_fixed_time(datetime.datetime(2026,12,d,h,m,tzinfo=datetime.timezone(datetime.timedelta(hours=11))))
        await at(30,0,30);await pg.goto('http://localhost:8765/index-dev.html');await pg.wait_for_timeout(1500);await pg.evaluate(SET,{'st':1,'lang':'en','own':1});ev=pg.evaluate
        await ev("()=>{S.sp69={it:{q:{on:1,w:'m'},l:{on:1,w:'m'},v:{on:1,w:'m'},c:{on:1,w:'e'},j:{on:1,w:'e'},s:{on:1,w:'e'}},own:[{id:'w1',n:'Walk',w:'m'}],tm:['06:00','19:00'],two:1};S.sd69={};sv();render(1)}")
        t('00:30 belongs to the 29th',await ev("()=>tdy()"),'2026-12-29')
        # after midnight: chant, japam, study
        await ev("()=>{lg69('c');b669.J().g='m:1';S.jp65={m:'ra',d:{}};S.jp65.d[tdy()]=108;b669.J().s[tdy()]={m:0,e:108,t:500};S.swd={};S.swd[tdy()]=3700;sv();render(1)}")
        t('done after midnight counts for that evening',await ev("()=>{var A=b669.view69('e');return A.filter(x=>'cjs'.includes(x.id)).every(x=>b669.dn(x,'e'))}"),True)
        await at(30,6,50);await ev("()=>render(1)");s=await ev(ST);t('new morning: nothing done',[k for k,v in s.items() if v],[])
        # tapping circles
        await ev("()=>{x51.X.act('ht','today');document.querySelector('[data-m67=\"tb:me\"]').click();document.querySelector('[data-m69=\"vs:m\"]').click()}")
        n0=await ev("()=>document.querySelectorAll('#h36 .rs69 .ck73').length")
        await ev("()=>{document.querySelector('#h36 .rs69 .ck73').click();document.querySelector('#h36 .rs69 .ck73').click()}")
        t('a double tap ticks only one',await ev("()=>document.querySelectorAll('#h36 .rs69 .ck73').length"),n0-1)
        await ev("()=>document.querySelector('#un74 button').click()");t('undo gives it back',await ev("()=>document.querySelectorAll('#h36 .rs69 .ck73').length"),n0)
        # morning japam does not finish the evening one
        await ev("()=>{S.jp65.d[tdy()]=108;b669.J().s[tdy()]={m:108,e:0,t:400,tm:400};lg69('j');lg69('c');sv();render(1)}")
        await at(30,18,43);await ev("()=>render(1)");s=await ev(ST);t('evening: japam and chant done in the morning are still to do',[s['j:e'],s['c:e'],s['s:e']],[False,False,False])
        await ev("()=>document.querySelector('[data-m69=\"vs:e\"]').click()");t('the card says so',await ev("()=>[...document.querySelectorAll('#h36 .rs69 small')].filter(x=>/in the morning/.test(x.textContent)).length"),2)
        # one stotra only
        await ev("()=>{S.dq62={l:['nk','hc'],i:0,f:0,s:[],d:tdy()};S.cd73=null;sv();one74('nk')}");s=await ev(ST);t('one of two stotras: Chant not done',s['c:e'],False)
        t('text not in the list: Chant not done',await ev("()=>{one74('gi',1);return !!b669.dn(b669.view69('e').filter(x=>x.id==='c')[0],'e')}"),False)
        await ev("()=>one74('hc')");s=await ev(ST);t('both stotras: Chant done',s['c:e'],True)
        await ev("()=>one74('hc')");s=await ev(ST);t('untick one: Chant not done',s['c:e'],False)
        # japam in minutes, morning and evening
        await ev("()=>{b669.J().g='t:5';b669.J().s[tdy()]={m:50,e:0,t:400,tm:400,te:0};delete S.sd69[tdy()].j;sv()}");s=await ev(ST);t('japam minutes of the morning do not count at night',s['j:e'],False)
        await ev("()=>{b669.J().s[tdy()].te=301;sv()}");s=await ev(ST);t('japam minutes of the evening',s['j:e'],True)
        # study
        await ev("()=>{S.swd[tdy()]=0;sv();render(1);document.querySelector('[data-m73^=\"tk:s\"]').click()}");s=await ev(ST);t('study: asked first, not ticked',[s['s:e'],await ev("()=>/without the app/.test(document.querySelector('#sh56').textContent)")],[False,True])
        await ev("()=>document.querySelector('[data-m74^=\"sw1\"]').click()");s=await ev(ST);t('study: ticked after yes',s['s:e'],True)
        await ev("()=>document.querySelector('.dc74').click()");print(await ev("()=>document.querySelector('.dl74').innerText"));await pg.screenshot(path='/tmp/dl.png')
        await ev("()=>document.querySelector('[data-m74=\"no:s\"]').click()");await ev("()=>document.querySelector('[data-m74=\"no:j\"]').click()");s=await ev(ST);t('Not done takes them back',[s['s:e'],s['j:e']],[False,False])
        # late morning things move, and the next day is empty
        t('morning lines wait in the evening',await ev("()=>b669.view69('e').some(x=>x.id==='q')"),True)
        await ev("()=>{var i=b669.view69('m').filter(x=>x.id==='q')[0];lg69('q');}");s=await ev(ST);t('a morning line done late',s['q:m'],True)
        await at(31,2,59);t('02:59 still the 30th',await ev("()=>tdy()"),'2026-12-30');await at(31,3,1);t('03:01 is the 31st',await ev("()=>tdy()"),'2026-12-31');s=await ev(ST);t('new day empty',[k for k,v in s.items() if v],[])
        # streak and revision across midnight
        await at(31,0,40);r=await ev("()=>{S.days=['2026-12-28','2026-12-29'];addDay();return [streak(),addDays(1)]}");t('streak and next revision after midnight',r,[3,'2026-12-31'])
        # practice
        await at(31,7,0);await ev("()=>{S.doneDay='';sv()}");s=await ev(ST);t('learn open',s['l:m'],False);await ev("()=>{S.doneDay=tdy();S.doneAt=Date.now();sv()}");s=await ev(ST);t('learn done with practice',s['l:m'],True)
        print(ok,'right,',bad,'wrong',pg.errs)
asyncio.run(main())
