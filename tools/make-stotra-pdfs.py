# Build 635: one PDF per stotra and letters (docs/pdf/stotras/<stotra>-<en|te|hi>.pdf), made from the reader's own "One page".
# Needs: playwright; fonts from npm (@fontsource/noto-serif-telugu, @fontsource/tiro-devanagari-sanskrit, @fontsource/noto-serif). Server: python3 -m http.server 8765
# Run again after a text or meaning changes:  python3 tools/make-stotra-pdfs.py <folder with node_modules>
import asyncio,sys,os,base64,glob
from playwright.async_api import async_playwright
N=sys.argv[1]+'/node_modules/@fontsource/';OUT='docs/pdf/stotras/';os.makedirs(OUT,exist_ok=True)
def face(fam,pat,w): 
    return ''.join("@font-face{font-family:%s;font-weight:%s;src:url(data:font/woff2;base64,%s)}"%(f,w,base64.b64encode(open(p,'rb').read()).decode()) for f,p in [(fam+str(i),p) for i,p in enumerate(sorted(glob.glob(N+pat)))])
CSS=face('Te','noto-serif-telugu/files/noto-serif-telugu-telugu-400-normal.woff2','400')+face('Te','noto-serif-telugu/files/noto-serif-telugu-telugu-700-normal.woff2','700')+face('De','tiro-devanagari-sanskrit/files/*devanagari-400-normal.woff2','400')+face('Lx','noto-serif/files/noto-serif-latin-ext-400-normal.woff2','400')+face('La','noto-serif/files/noto-serif-latin-400-normal.woff2','400')+face('Lx','noto-serif/files/noto-serif-latin-ext-700-normal.woff2','700')+face('La','noto-serif/files/noto-serif-latin-700-normal.woff2','700')+'''
@page{size:148mm 210mm;margin:13mm 13mm 14mm}body{font:11.5pt/1.5 La0,Lx0,Te0,De0,serif;color:#2b1a0c;margin:0}h1{font-size:21pt;color:#7a1f2b;margin:0 0 2mm;text-align:center}.ab{border:1px solid #d9b56a;border-radius:3mm;padding:3mm 4mm;margin:0 0 5mm}.dr{text-align:center;font-size:9.5pt;color:#6b5443;margin:0 0 4mm}
article:first-of-type{break-inside:auto!important}article{break-inside:avoid;border-top:1px solid #d9b56a;padding:3mm 0 4mm}button{all:unset}.nm{font-weight:700;color:#7a1f2b;font-size:12.5pt}.o31-nm i{display:none}.o31-nm small{display:none}.o31-gl{font-weight:700;margin:1mm 0 2mm}.sh32{display:none}.r33{display:flex;gap:3mm;margin:1.5mm 0}.n33{flex:none;width:1mm;border-radius:1mm;background:#d9a62e}.o31-t{font-size:13pt;color:#3b1d12}.o31-a{color:#0b5c5c;font-size:10.5pt}.in{padding-left:4mm}.e33{font-style:normal;color:#a8720c}.t24-s{font-weight:700;color:#8a4a08;margin:1mm 0}.g{display:block;height:2mm}.o31-f{margin:2mm 0 0}.t22-w{display:inline-block}'''
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--no-sandbox']);pg=await b.new_page();await pg.goto('http://localhost:8765/index-dev.html');await pg.wait_for_timeout(2000)
        q=await b.new_page()
        for i,name in (('tp','tiruppavai'),('nk','narayana-kavacham'),('hc','hanuman-chalisa'),('lk','lakshmi-ashtottaram')):
            for s,l in (('l','en'),('t','te'),('d','hi')):
                r=await pg.evaluate("""async([i,s,l])=>{S.uiSet=1;S.setupDone=true;S.ab26={tp:1,nk:1,hc:1,lk:1};S.lang=l;S.rdsc=s;S.mn20=l;S.op31={};S.op31[i]={m:'page',w:'all',t:1,r:1,g:1,f:1,p:0,seen:1};b20Go(i,'all');await new Promise(z=>setTimeout(z,900));
                 var O=document.getElementById('b20tp');document.querySelectorAll('#b20tp .o31-nm').forEach(x=>x.classList.add('nm'));var ab=(await (await fetch('content/stotras/'+{tp:'tiruppavai',nk:'narayana-kavacham',hc:'hanuman-chalisa',lk:'lakshmi-verses'}[i]+'-meanings.json')).json()).about;
                 return [O.querySelector('.t20-r>b').textContent,ab[l],[...O.querySelectorAll('article')].map(a=>a.outerHTML).join('')]}""",[i,s,l])
                dr={'en':'Text and meanings are drafts for the guru’s review.','te':'పాఠం, భావం గురువు పరిశీలన కోసం ఉన్న ముసాయిదా.','hi':'पाठ और अर्थ गुरु की समीक्षा के लिए प्रारूप हैं।'}[l]
                await q.set_content('<html lang="%s"><title>%s</title><style>%s</style><h1>%s</h1><p class="dr">%s</p><p class="ab">%s</p>%s</html>'%(l,r[0],CSS,r[0],dr,r[1],r[2]));await q.evaluate('document.fonts.ready');await q.wait_for_timeout(300)
                f=OUT+name+'-'+l+'.pdf';await q.pdf(path=f,prefer_css_page_size=True,print_background=True,display_header_footer=True,header_template='<i></i>',footer_template='<div style="width:100%;text-align:center;font-size:8px;color:#6b5443"><span class="pageNumber"></span> / <span class="totalPages"></span></div>');print(f,os.path.getsize(f)//1024,'KB')
        await b.close()
asyncio.run(main())
