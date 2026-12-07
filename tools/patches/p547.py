# Build 547 (Guru Dev, owner by voice)
# 1 Chant along card: choose the look in You › Language & display › Look (Now · A Slim · B Whole card · C Three tiles). Default B.
# 2 Home picture: "Parayanam scene at the top" (S.apsc) — the style's picture behind the Today header,
#   softened, with every label on a light plate so nothing is lost on dark or bright styles.
import sys
p='index-dev.html';s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a)
    if c!=n: sys.exit('count %d for %r'%(c,a[:70]))
    s=s.replace(a,b)
rep('var APPV=546','var APPV=547')
old="function lrnPar(){var r=S.fcres&&S.fcres.k;return '<div class=\"lpar\">"
rep(old,"""function lrnPar(){var r=S.fcres&&S.fcres.k,L=S.lpst||'b',sub=r?'Carry on · '+fcResLbl().replace(/^Part \\d+ · /,''):'Whole chant or any part · about 35 min',lk='<div class="lpx-l"><button data-act="parbook">📖 Read the book</button><button data-act="parpdf">⬇ PDF</button></div>';
 if(L==='a')return '<div class="lpar lpx lpx-a"><div class="lpar-t">🪔 Parayanam</div><div class="lpar-s">Chant along with the guru · '+sub+'</div><button class="lpx-go" data-act="paray">▶ '+(r?'Carry on':'Chant along')+'</button>'+lk+'</div>';
 if(L==='b')return '<div class="lpar lpx lpx-b"><button class="lpx-row" data-act="paray"><span class="lpx-pic">'+picImg('dhyanam')+'</span><span class="lpx-tx"><b>Parayanam</b><small>Chant along with the guru</small><small>'+sub+'</small></span><span class="lpx-pl">▶</span></button>'+lk+'</div>';
 if(L==='c')return '<div class="lpar lpx lpx-c"><div class="lpar-t">🪔 Parayanam</div><div class="lpar-s">Chant along with the guru, or just read</div><div class="lpx-g"><button class="m" data-act="paray"><i>▶</i>'+(r?'Carry on':'Chant along')+'</button><button data-act="parbook"><i>📖</i>Read</button><button data-act="parpdf"><i>⬇</i>PDF</button></div>'+(r?'<div class="lpar-s" style="margin-top:6px">'+sub+'</div>':'')+'</div>';
 return '<div class="lpar">""")
# settings chips (after Parayanam finish)
rep("return '<h2>Parayanam finish</h2>","return lpSet()+apscSet()+'<h2>Parayanam finish</h2>")
rep("function astSet(){","""function lpSet(){var c=S.lpst||'b';return '<h2>Chant along card (Learn)</h2><div class="chips">'+[['n','Now'],['a','A · Slim'],['b','B · Whole card'],['c','C · Three tiles']].map(function(z){return '<button class="chip" data-act="lpst" data-v="'+z[0]+'" aria-pressed="'+(c===z[0])+'">'+z[1]+'</button>'}).join('')+'</div>'}
function apscSet(){var c=S.apsc==='1'?'1':'0';return '<h2>Home picture</h2><div class="mute" style="margin:-4px 0 6px">Show the Parayanam style’s picture at the top of Today. Uses the style chosen in Parayanam finish below.</div><div class="chips">'+[['0','Off'],['1','🦚 Parayanam scene at the top']].map(function(z){return '<button class="chip" data-act="apsc" data-v="'+z[0]+'" aria-pressed="'+(c===z[0])+'">'+z[1]+'</button>'}).join('')+'</div>'}
function astSet(){""",1)
rep("a==='apst'){S.apst=v;sv();applyTheme();render()}",
    "a==='apst'){S.apst=v;sv();applyTheme();render()}else if(a==='lpst'){S.lpst=v;sv();render()}else if(a==='apsc'){S.apsc=v;if(v==='1'&&!S.apst)S.apst='par';sv();applyTheme();render()}")
# scene data on <html>
rep("function astApply(dk){var R=document.documentElement,st=R.style,k=dk?'':astK();R.dataset.ast=k;if(!k)return;",
    "function astApply(dk){var R=document.documentElement,st=R.style,k=dk?'':astK();R.dataset.ast=k;R.dataset.asc=(k&&S.apsc==='1'&&FCBGPIC[k])?(ASTDK[k]?'d':'l'):'';if(k)st.setProperty('--as-bg','url(art/sty/bg/'+k+'.webp)');if(!k)return;")
css="""/* b547 Chant along card A/B/C */
#app .lpx-l{display:flex;justify-content:center;gap:22px;margin-top:10px}
#app .lpx-l button{border:0;background:none;color:var(--as-deep,#13295E);font:inherit;font-weight:700;font-size:.95rem;padding:4px}
#app .lpx-go{display:block;width:100%;margin-top:10px;border:0;border-radius:14px;padding:13px;background:var(--as-deep,#13295E)!important;color:#F2C230;font:inherit;font-weight:800;font-size:1.08rem;box-shadow:0 3px 10px rgba(0,0,0,.15)}
#app .lpx-b .lpx-row{display:flex;align-items:center;gap:12px;width:100%;border:0;background:none;padding:0;text-align:left;font:inherit;color:inherit}
#app .lpx-pic{flex:none;width:62px;height:62px;border-radius:50%;overflow:hidden;border:2.5px solid #DDB75E;background:#fff}
#app .lpx-pic img,#app .lpx-pic svg{width:100%;height:100%;object-fit:cover;display:block}
#app .lpx-tx{flex:1;min-width:0;display:flex;flex-direction:column}
#app .lpx-tx b{font-size:1.25rem;color:#8e1b1b}
#app .lpx-tx small{font-size:.86rem;color:#5a4a36;line-height:1.3}
#app .lpx-pl{flex:none;width:56px;height:56px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at 35% 30%,#ffe08a,#e0a92a);color:var(--as-deep,#13295E);font-size:1.4rem;box-shadow:0 4px 10px rgba(0,0,0,.2)}
#app .lpx-b .lpx-l{border-top:1px dashed #DDB75E;padding-top:8px;margin-top:12px}
#app .lpx-g{display:grid;grid-template-columns:1.3fr 1fr 1fr;gap:8px;margin-top:10px}
#app .lpx-g button{border:2px solid #DDB75E;background:#fff;border-radius:14px;padding:12px 4px;font:inherit;font-weight:800;color:var(--as-deep,#13295E);font-size:.92rem;display:flex;flex-direction:column;align-items:center;gap:4px}
#app .lpx-g button i{font-style:normal;font-size:1.35rem}
#app .lpx-g button.m{background:var(--as-deep,#13295E);color:#F2C230;border-color:var(--as-deep,#13295E)}
/* b547 Home picture: Parayanam scene at the top */
html[data-asc]:not([data-asc=""]) #app .dh{background:linear-gradient(180deg,rgba(255,255,255,.14),rgba(255,255,255,.06) 60%,rgba(255,255,255,.22)),var(--as-bg) center top/cover no-repeat!important;border-radius:0 0 26px 26px!important;box-shadow:0 8px 22px rgba(0,0,0,.22)!important;overflow:hidden}
html[data-asc="l"] #app .dh{background:linear-gradient(180deg,rgba(255,255,255,.0),rgba(255,255,255,.25)),var(--as-bg) center top/cover no-repeat!important}
html[data-asc]:not([data-asc=""]) #app .dh::before,html[data-asc]:not([data-asc=""]) #app .dh::after{opacity:0!important}

html[data-asc]:not([data-asc=""]) #app .dh-t{display:inline-block;color:color-mix(in srgb,var(--as-deep) 72%,#000)!important;background:rgba(255,250,238,.9);border:1.5px solid #DDB75E;border-radius:999px;padding:0 18px 2px;text-shadow:none!important;box-shadow:0 3px 10px rgba(0,0,0,.18)}
html[data-asc]:not([data-asc=""]) #app .scb small,html[data-asc]:not([data-asc=""]) #app .scb>b,html[data-asc]:not([data-asc=""]) #app .scb>span:not(.scw){display:inline-block;background:rgba(255,250,238,.9);color:color-mix(in srgb,var(--as-deep) 60%,#000)!important;border-radius:10px;padding:1px 8px;text-shadow:none!important}
html[data-asc]:not([data-asc=""]) #app .dh .scw{background:rgba(255,250,238,.85);border-radius:50%}
html[data-asc]:not([data-asc=""]) #app .dh-slk3{background:rgba(255,250,238,.95)!important;border:2px solid #DDB75E!important}
html[data-asc]:not([data-asc=""]) #app .dh-slk3 :not(button):not(button *){color:color-mix(in srgb,var(--as-deep) 65%,#000)!important;text-shadow:none!important}
html[data-asc]:not([data-asc=""]) #app .dh-slk3 .slk3-t>*:first-child{color:#a8730f!important}
"""
i=s.index('</style>');s=s[:i]+css+s[i:]
open(p,'w',encoding='utf-8').write(s);print('ok')
