# Build 671: every section x sizes x colours x languages: heading contrast, back button, sideways overflow, errors. Server on 8765 first.
import asyncio,sys;sys.path.insert(0,__import__('os').path.dirname(__file__));from shot import *
LUM="""()=>{var f=function(c){var m=c.match(/[\\d.]+/g).map(Number);return m};var L=function(m){return [0,1,2].map(i=>{var v=m[i]/255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)}).reduce((a,v,i)=>a+v*[.2126,.7152,.0722][i],0)};
 var h=document.querySelector('#h36 .hd54')||document.querySelector('#app>.fth');if(!h||!h.getClientRects().length)return 'nohead';var t=h.querySelector('h1,h2,b');var bg=getComputedStyle(h).backgroundImage,cs=(bg.match(/rgba?\\([^)]*\\)/g)||[]).slice(-2);if(!cs.length)cs=[getComputedStyle(h).backgroundColor];
 var tc=getComputedStyle(t),a=L(f(tc.webkitTextFillColor||tc.color)),b=Math.max.apply(0,cs.map(c=>L(f(c)))),r=(Math.max(a,b)+.05)/(Math.min(a,b)+.05);var bk=h.querySelector('button'),br=bk&&bk.getBoundingClientRect();
 var ov=document.documentElement.scrollWidth-innerWidth;return [Math.round(r*10)/10,Math.round(h.getBoundingClientRect().left),br?Math.round(Math.min(br.width,br.height)):0,ov,tc.opacity]}"""
async def main():
    async with B() as b:
        bad=0;n=0
        for st,lang,w,h,lk in [(1,'en',393,852,'r'),(1,'te',320,568,'r'),(2,'hi',360,640,'o'),(3,'en',430,932,'s'),(4,'te',393,852,'r'),(1,'en',768,1024,'r')]:
            pg=await b.page({'st':st,'lang':lang,'main':'te' if lang=='te' else 'sa'},w,h);ev=pg.evaluate
            await ev("(l)=>{S.lkK=l;S.sk56={k:'nk',t:11,d:[tdy()],s:tdy(),tm:'06:00'};sv();render(1)}",lk)
            P=[('sec:'+s,f"x51.X.act('ht','today');HMS='';LP='';OWNP=null;x56.sec('{s}')") for s in 'st dp bk ka ds ts jo dd sk ch pa sa fv rm dc jp gp sn pt sf md mh so pl mn hf qt ac rh'.split()]
            P+=[('me:'+s,f"x56.sec('');x51.X.act('ht','me');HMS='';render(1);x51.X.act('mesub','{s}')") for s in 'rem bk recs voice set again'.split()]
            P+=[('tab:prac',"x56.sec('');HMS='';x51.X.act('ht','prac')"),('tab:me',"HMS='';x51.X.act('ht','me')"),('home',"x51.X.act('ht','today')")]
            P+=[('lp:'+s,f"x56.sec('');HMS='';x51.X.act('ht','today');x51.X.act('lpopen','{s}')") for s in 'mean why read dhy fc arr needs how rules'.split()]+[('story',"x51.X.act('ht','today');x51.X.act('stopen','andal')"),('sw',"LP='';x51.X.act('ownp','sw')")]
            for name,js in P:
                e0=len(pg.errs);await ev("()=>{x56.shut();document.querySelectorAll('#mc56,#b20tp').forEach(x=>x.remove());"+js+";scrollTo(0,0)}");await pg.wait_for_timeout(230)
                r=await ev(LUM);n+=1
                p=[]
                if r!='nohead':
                    if r[0]<4.5:p.append('contrast %s'%r[0])
                    if r[1]!=0 and w<700:p.append('left %s'%r[1])
                    if name not in('tab:prac','tab:me') and r[2]<38:p.append('back %s'%r[2])
                    if r[3]>1:p.append('sideways %s'%r[3])
                elif name!='home':p.append('nohead')
                if len(pg.errs)>e0:p.append(pg.errs[-1])
                if p:bad+=1;print('BAD',st,lang,w,lk,name,p)
            await pg.context.close()
        print(n,'pages,',bad,'to look at')
asyncio.run(main())
