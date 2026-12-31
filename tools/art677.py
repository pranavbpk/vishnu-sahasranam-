# Draws art/sty/sym/jmal.webp (tulasi japa mala) and gad, nan, sar (mace, Nandaka, bow). Our own drawings.
import asyncio,math,io,os
from playwright.async_api import async_playwright
from PIL import Image
DEF='<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0b0"/><stop offset=".45" stop-color="#f0b935"/><stop offset="1" stop-color="#a8660c"/></linearGradient><radialGradient id="b" cx="36%" cy="30%" r="75%"><stop offset="0" stop-color="#e7b784"/><stop offset=".5" stop-color="#a5652c"/><stop offset="1" stop-color="#5d3010"/></radialGradient><linearGradient id="s" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7f94b8"/><stop offset=".5" stop-color="#f4f8ff"/><stop offset=".52" stop-color="#b9c8e2"/><stop offset="1" stop-color="#e9f0fc"/></linearGradient></defs>'
def svg(b):return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="320" height="320">'+DEF+b+'</svg>'
N=26;m='<ellipse cx="100" cy="84" rx="63" ry="70" fill="none" stroke="#7a4a1c" stroke-width="2.5"/>'
for i in range(N):
    a=math.pi/2+(i+.5)*2*math.pi/N;m+='<circle cx="%.1f" cy="%.1f" r="8.6" fill="url(#b)" stroke="#4a260c" stroke-width="1"/>'%(100+63*math.cos(a),84+70*math.sin(a))
m+='<circle cx="100" cy="156" r="12" fill="url(#g)" stroke="#7a4a0a" stroke-width="1.5"/>'+''.join('<path d="M100 166 Q%d 180 %d 197" stroke="%s" stroke-width="4" fill="none" stroke-linecap="round"/>'%(100+x*.4,100+x,c) for x,c in((-14,'#c22b4a'),(-7,'#e2486a'),(0,'#c22b4a'),(7,'#e2486a'),(14,'#c22b4a')))+'<rect x="91" y="166" width="18" height="6" rx="3" fill="url(#g)"/>'
O='stroke="#7a4a0a" stroke-width="2" stroke-linejoin="round"'
gad='<g transform="rotate(35 100 100)"><rect x="93" y="78" width="14" height="100" rx="6" fill="url(#g)" %s/><path d="M100 6 C142 14 146 62 112 82 H88 C54 62 58 14 100 6Z" fill="url(#g)" %s/><path d="M100 8 C116 28 116 60 106 80 M100 8 C84 28 84 60 94 80 M62 46 H138" fill="none" stroke="#a8660c" stroke-width="2.4"/><circle cx="100" cy="8" r="6" fill="url(#g)" %s/><circle cx="100" cy="182" r="10" fill="url(#g)" %s/><path d="M91 108h18M91 134h18" stroke="#8a1c2f" stroke-width="5"/></g>'%(O,O,O,O)
nan='<g transform="rotate(35 100 100)"><path d="M100 2 C112 22 113 60 111 128 H89 C87 60 88 22 100 2Z" fill="url(#s)" stroke="#5a6d92" stroke-width="2"/><path d="M62 124 Q100 142 138 124 L134 138 Q100 152 66 138Z" fill="url(#g)" %s/><rect x="92" y="140" width="16" height="38" rx="5" fill="#8a1c2f" stroke="#5a0f1d" stroke-width="2"/><path d="M92 150h16M92 160h16M92 170h16" stroke="#f0b935" stroke-width="2.5"/><circle cx="100" cy="186" r="10" fill="url(#g)" %s/></g>'%(O,O)
sar='<path d="M64 14 L64 186" stroke="#f6ecd2" stroke-width="2.6"/><path d="M64 14 C86 22 88 44 106 60 C126 78 128 92 112 100 C128 108 126 122 106 140 C88 156 86 178 64 186 C78 170 78 150 96 132 C110 118 108 110 98 100 C108 90 110 82 96 68 C78 50 78 30 64 14Z" fill="url(#g)" %s/><rect x="98" y="88" width="16" height="24" rx="5" fill="#8a1c2f" stroke="#5a0f1d" stroke-width="2"/><path d="M34 100H176" stroke="#c98a22" stroke-width="5" stroke-linecap="round"/><path d="M194 100l-24-11 6 11-6 11z" fill="url(#s)" stroke="#5a6d92" stroke-width="2"/><path d="M34 100l-16-11h20l10 11-10 11H18z" fill="#c22b4a" stroke="#7c1740" stroke-width="1.5"/>'%O
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);pg=await b.new_page(viewport={'width':320,'height':320})
        for n,s in(('jmal',m),('gad',gad),('nan',nan),('sar',sar)):
            await pg.set_content('<style>body{margin:0;background:transparent}</style>'+svg(s));im=Image.open(io.BytesIO(await pg.screenshot(omit_background=True))).convert('RGBA');im.resize((200,200),Image.LANCZOS).save('art/sty/sym/'+n+'.webp',quality=88)
        await b.close()
asyncio.run(main())
