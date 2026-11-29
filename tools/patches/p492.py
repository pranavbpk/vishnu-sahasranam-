# Guru Test build 492: simpler Language & display page with a switch Open / Compact / Old page (owner 29 Nov 2026)
# Nothing removed: the old full page is one tap away, practice + parayanam settings and "look & more" have their own rows.
import sys
F=sys.argv[1]
s=open(F,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a)
    assert c==n,(c,a[:90])
    s=s.replace(a,b)

rep('APPV=491,','APPV=492,')
rep("function setBody(){return ''+'<div class=\"card sgx'","function setBodyOld(){return ''+'<div class=\"card sgx'")
rep(" if(b491(a,v))return;\n"," if(b491(a,v)||b492(a,v))return;\n")

JS = r"""
/* ===== b492: Language & display, Open / Compact / Old page ===== */
var SETSUB='',SETB='';
function pTxt(h){var m=/aria-pressed="true"[^>]*>([\s\S]*?)<\/button>/.exec(h);return m?m[1].replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim():''}
function stnDemo(){var v=V[0],mn=S.main||'sa',sh=S.prshow||'both',cl=mn==='te'?'te':mn==='en'?'enb':'sa',d=dP(v);
 return '<div class="stn-demo">'+(sh!=='dash'?'<div class="'+cl+'">'+(v[mn]?v[mn][0]:'')+'</div>':'')+(sh!=='scr'?'<div class="stn-dl'+(dashL()==='te'?' te':dashL()==='hi'?' sa':'')+'">'+(d?d[0]:'')+'</div>':'')+'</div>'}
function stnItems(){var mn=S.main||'sa',ex=V[0]&&V[0][mn]?V[0][mn][0].split(' ').slice(0,2).join(' '):'';
 return [
 ['lang','🌐','App language',chipsApp()],
 ['main','📜','Show the verses in','<div class="chips">'+[['sa','<span class="sa">संस्कृतम्</span>'],['te','<span class="te">తెలుగు</span>'],['en','English letters']].map(function(x){return '<button class="chip" data-act="main" data-v="'+x[0]+'" aria-pressed="'+(mn===x[0])+'">'+x[1]+'</button>'}).join('')+'</div><div class="sgex">Example: <span class="'+(mn==='te'?'te':mn==='en'?'enb':'sa')+'">'+ex+'</span></div>'],
 ['show','👁','While chanting','<div class="chips">'+[['both','Verse + read aloud'],['scr','Verse only'],['dash','Read aloud only']].map(function(x){return '<button class="chip" data-act="prshow" data-v="'+x[0]+'" aria-pressed="'+((S.prshow||'both')===x[0])+'">'+x[1]+'</button>'}).join('')+'</div>'+stnDemo()],
 ['fs','🔠','Text size','<div class="chips">'+fsChips()+'</div>'],
 ['col','🎨','Colour','<div class="chips">'+themeBtns()+'</div>'],
 ['lvl','🌱','Help while learning','<div class="chips">'+levelChips()+'</div>']]}
function stnSub(k){var o={};for(var q in SGO)o[q]=SGO[q];SGO={};SGO[+k]=1;var full=setBodyOld();SGO=o;
 var parts=full.split('<div class="card sgx'),p='<div class="card sgx'+(parts[+k+1]||'');p=p.replace(/<button class="sgx-h"[\s\S]*?<\/button>/,'');
 var extra=k==='1'?'<h2>Other scripts</h2><div class="chips"><button class="chip" data-act="scall" aria-pressed="'+!!S.scAll+'">Show all three scripts under the verse</button></div>':'';
 return '<div class="stn-h"><i>'+(k==='2'?'🗣':'🎨')+'</i>'+(k==='2'?'Practice &amp; Parayanam':'Look &amp; more')+'</div>'+(k==='2'?'<div class="stn-note">These are also in the ⚙ on the practice and Parayanam screens.</div>':'')+p.replace('<div class="sgx-b">','<div class="sgx-b">'+extra)}
function stnRow(act,v,ic,n,val,sub){return '<button class="stn-r" data-act="'+act+'" data-v="'+v+'"><span class="stn-i">'+ic+'</span><span class="stn-n">'+n+(sub?'<small>'+sub+'</small>':'')+'</span>'+(val?'<span class="stn-v">'+val+'</span>':'')+'<span class="stn-c">›</span></button>'}
function setBody(){var lk=S.setlk||'a';
 var sw='<div class="stn-sw"><span>Page look</span><span class="stn-seg">'+[['a','Open'],['b','Compact'],['old','Old page']].map(function(x){return '<button data-act="setlk" data-v="'+x[0]+'" aria-pressed="'+(lk===x[0])+'">'+x[1]+'</button>'}).join('')+'</span></div>';
 if(lk==='old')return sw+setBodyOld();
 if(SETSUB)return sw+'<button class="stn-bk" data-act="setsub" data-v="">‹ Language &amp; display</button>'+stnSub(SETSUB);
 var I=stnItems(),h=sw;
 if(lk==='a')h+=I.map(function(x){return '<div class="stn-h"><i>'+x[1]+'</i>'+x[2]+'</div><div class="sgx-b stn-b">'+x[3]+'</div>'}).join('');
 else{h+='<div class="stn-g">'+I.map(function(x){return stnRow('setb',x[0],x[1],x[2],pTxt(x[3]))}).join('')+'</div>';
  var it=I.filter(function(x){return x[0]===SETB})[0];
  if(it)h+='<div class="stn-shbg" data-act="setb" data-v=""></div><div class="stn-sh"><div class="stn-gr"></div><div class="stn-shh"><span class="stn-i">'+it[1]+'</span><b>'+it[2]+'</b><button class="stn-done" data-act="setb" data-v="">Done</button></div><div class="sgx-b">'+it[3]+'</div></div>'}
 h+='<div class="stn-h stn-h2"><i>⚙️</i>More settings</div><div class="stn-g">'+stnRow('setsub','2','🗣','Practice &amp; Parayanam','','Repeat after me, sound at your turn, full chant speed and pauses')+stnRow('setsub','1','🎨','Look &amp; more','','Picture behind verses, full chant look, messages, all three scripts')+'</div>';
 return h}
function b492(a,v){
 if(a==='setlk'){S.setlk=v;SETSUB='';SETB='';sv();render();return true}
 if(a==='setsub'){SETSUB=v;SETB='';render(1);scrollTo(0,0);return true}
 if(a==='setb'){SETB=v;render();return true}
 if(a==='mesub'){SETSUB='';SETB=''}
 return false}
"""
rep("var TCKSW=false;","var TCKSW=false;"+JS)

CSS = r"""
/* b492 settings page */
.stn-sw{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:4px 2px 6px;font-size:.85rem;color:var(--mute);font-weight:700}
.stn-seg{display:flex;background:#efe8da;border-radius:11px;padding:3px}
.stn-seg button{border:0;background:none;font:inherit;font-weight:600;font-size:.85rem;padding:6px 10px;border-radius:9px;color:var(--ink)}
.stn-seg button[aria-pressed="true"]{background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.12);font-weight:800;color:var(--acc)}
.stn-h{display:flex;align-items:center;gap:9px;font-size:1.08rem;font-weight:800;color:var(--acc);margin:20px 0 8px;padding:9px 12px;border-left:5px solid var(--acc);border-radius:10px;background:var(--acc2,#e3f0ef);background:color-mix(in srgb,var(--acc) 13%,#fff);line-height:1.2}
.stn-h i{font-style:normal}
.stn-b{padding:0!important;background:none!important;border:0!important}
.stn-demo{margin-top:10px;background:var(--card,#fff);border:1px solid var(--line,#eadfca);border-radius:14px;padding:10px 14px;line-height:1.5}
.stn-demo .sa,.stn-demo .te{font-size:1.1rem}
.stn-dl{color:#7a1f1f;margin-top:3px}
.stn-g{background:var(--card,#fff);border:1px solid var(--line,#eadfca);border-radius:16px;overflow:hidden}
.stn-r{display:flex;align-items:center;gap:12px;width:100%;background:none;border:0;font:inherit;color:var(--ink);text-align:left;padding:11px 14px;min-height:56px}
.stn-r+.stn-r{border-top:1px solid var(--line,#efe6d6)}
.stn-i{flex:none;width:38px;height:38px;border-radius:11px;display:grid;place-items:center;font-size:1.1rem;background:var(--acc2,#e3f0ef);background:color-mix(in srgb,var(--acc) 14%,#fff)}
.stn-n{flex:1;font-weight:800;color:var(--acc);font-size:1.02rem;display:flex;flex-direction:column}
.stn-n small{font-weight:400;color:var(--mute);font-size:.8rem;margin-top:2px}
.stn-v{color:var(--mute);font-size:.92rem;text-align:right;max-width:42%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.stn-c{color:#b8ab93;font-size:1.35rem}
.stn-bk{border:0;background:none;font:inherit;font-weight:800;color:var(--acc);padding:8px 2px;font-size:1rem}
.stn-note{font-size:.85rem;color:var(--mute);margin:-2px 4px 8px}
.stn-shbg{position:fixed;inset:0;background:rgba(20,15,5,.42);z-index:90}
.stn-sh{position:fixed;left:0;right:0;bottom:0;z-index:91;max-width:560px;margin:0 auto;background:var(--bg,#faf5ec);border-radius:24px 24px 0 0;padding:10px 16px calc(22px + env(safe-area-inset-bottom,0px));max-height:86vh;overflow:auto;animation:ishup .22s ease-out}
.stn-sh .sgx-b{padding:0!important;border:0!important;background:none!important;margin:0!important}
.stn-gr{width:40px;height:5px;border-radius:3px;background:#d8cdb9;margin:0 auto 12px}
.stn-shh{display:flex;align-items:center;gap:10px;margin-bottom:10px}
.stn-shh b{flex:1;font-size:1.15rem;color:var(--acc)}
.stn-done{border:0;background:var(--acc);color:#fff;font:inherit;font-weight:700;border-radius:12px;padding:8px 16px}
</style>
</head>"""
assert s.count("\n</style>\n</head>\n")==1
s=s.replace("\n</style>\n</head>\n","\n"+CSS+"\n",1)
open(F,'w',encoding='utf-8').write(s)
print('patched ok')
