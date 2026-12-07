"""Build 541 (Guru Dev): owner 7 Dec (voice) — Satsang page too long and not structured.
- Next satsang card stays on top; "Coming up" lists the ones after it (the next one is no longer shown twice).
- One switch under it: 📋 Order · 🪷 Get ready · 🔔 Reminders · 🌼 Special days. Only the chosen part shows (SSEG).
  Get ready = verse of the week + my week.
- Invite someone, Group updates and Organise a satsang become one short list at the bottom.
- "Coming later" card removed from the page (it was a roadmap note).
Usage: python3 tools/patches/p541.py index-dev.html"""
import sys, re
f = sys.argv[1]; s = open(f, encoding='utf-8').read()
def rep(a, b, n=1):
    global s
    c = s.count(a)
    if c != n: raise SystemExit('expected %d of %r, found %d' % (n, a[:90], c))
    s = s.replace(a, b)
rep("var SFIL='all',SOPEN=''", "var SSEG='ord',SFIL='all',SOPEN=''")
rep(" if(a==='satfil'){SFIL=v;render();return}\n", " if(a==='satfil'){SFIL=v;render();return}\n if(a==='satseg'){SSEG=v;render();return}\n")
rep("+'<div>'+L.filter(function(x,i){if(SFIL!=='all'", "+'<div>'+L.filter(function(x,i){if(x===nx)return false;if(SFIL!=='all'")
rep(" if(nx){var nd=new Date(nx.st);h+='<div class=\"sc-hh\">'+(nx.live", " var H0=h;h='';\n if(nx){var nd=new Date(nx.st);h+='<div class=\"sc-hh\">'+(nx.live")
rep(" var wn=Math.floor((Date.now()-new Date(2026,0,5)", " var SgO=h;h='';\n var wn=Math.floor((Date.now()-new Date(2026,0,5)")
rep(" if(D.length){h+='<div class=\"sc-hh\">SPECIAL DAYS</div>", " var SgG=h;h='';\n if(D.length){h+='<div class=\"sc-hh\">SPECIAL DAYS</div>")
rep(" var R=S.satRem||{d:1,h:1,q:1},sw=", " var SgD=h;h='';\n var R=S.satRem||{d:1,h:1,q:1},sw=")
# replace invite / organise / group / later block
i = s.index(" if(nx)h+='<div class=\"card\"><h3 style=\"margin:0 0 4px\">💬 Invite someone</h3>")
j = s.index(" if(SOPEN)h+=satSheet();\n return h}", i)
NEW = r""" var SgR=h;h=H0;
 var SG=[['ord',nx&&nx.live?'📋 Now':'📋 Order',SgO],['get','🪷 Get ready',SgG],['rem','🔔 Reminders',SgR],['day','🌼 Special days',SgD]].filter(function(q){return q[2]});
 if(!SG.some(function(q){return q[0]===SSEG}))SSEG=SG.length?SG[0][0]:'ord';
 if(SG.length)h+='<div class="sc-seg" role="tablist">'+SG.map(function(q){return '<button data-act="satseg" data-v="'+q[0]+'" aria-pressed="'+(SSEG===q[0])+'">'+q[1]+'</button>'}).join('')+'</div><div class="sc-segb">'+SG.filter(function(q){return q[0]===SSEG})[0][2]+'</div>';
 var inv=nx?(nx.e.ser?(satRec().filter(function(w){return w.id===nx.e.ser})[0]||nx.e):nx.e):null;
 h+='<div class="sc-hh">MORE</div><div class="card sc-more">'
  +(inv?'<a class="sc-mr" href="https://wa.me/?text='+encodeURIComponent(satInvTxt(inv,satLink(inv)))+'" target="_blank" rel="noopener"><span class="sc-mi">💬</span><span><b>Invite someone</b><small>Send the link on WhatsApp</small></span><i>›</i></a>':'')
  +'<a class="sc-mr"'+(SAT.whatsapp?' href="'+SAT.whatsapp+'" target="_blank" rel="noopener"':'')+'><span class="sc-mi">👥</span><span><b>Group updates</b><small>'+(SAT.whatsapp?'Join the WhatsApp group':'WhatsApp group link coming soon')+'</small></span><i>›</i></a>'
  +'<button class="sc-mr" data-act="sorg"><span class="sc-mi">🧑‍💼</span><span><b>Organise a satsang</b><small>Set a date, time and order</small></span><i>›</i></button></div>';
"""
s = s[:i] + NEW + s[j:]
CSS = r"""
/* b541: Satsang page in parts */
.sc-seg{display:flex;gap:6px;overflow-x:auto;margin:16px 0 10px;padding:4px;border-radius:16px;background:#fff;border:1.5px solid #ecdcb6;scrollbar-width:none}
.sc-seg::-webkit-scrollbar{display:none}
.sc-seg button{flex:1 0 auto;border:0;background:none;font:inherit;font-weight:700;font-size:.86rem;color:#6d5330;padding:9px 10px;border-radius:12px;white-space:nowrap;cursor:pointer}
.sc-seg button[aria-pressed="true"]{background:var(--acc,#0f6b6b);color:#fff;box-shadow:0 2px 6px rgba(0,0,0,.15)}
.sc-segb>.sc-hh:first-child{display:none}
.sc-segb .sc-hh{margin-top:12px}
.sc-more{padding:4px 14px!important}
.sc-mr{display:flex;align-items:center;gap:12px;width:100%;padding:12px 0;border:0;border-top:1px solid #f0e4c8;background:none;font:inherit;color:inherit;text-align:left;text-decoration:none;cursor:pointer}
.sc-mr:first-child{border-top:0}
.sc-mr b{display:block;font-size:.98rem}
.sc-mr small{display:block;font-size:.82rem;color:#6d5330}
.sc-mr>span:nth-child(2){flex:1;min-width:0}
.sc-mr i{font-style:normal;color:#c9a24a;font-size:1.3rem}
.sc-mi{width:38px;height:38px;flex:none;border-radius:12px;background:#fff8e6;border:1px solid #ecdcb6;display:flex;align-items:center;justify-content:center;font-size:1.15rem}
"""
i = s.index('/* b540-1:'); j = s.index('</style>', i)
s = s[:j] + CSS + s[j:]
s = re.sub(r"var APPV=(\d+),", lambda m: 'var APPV=%d,' % (int(m.group(1)) + 1), s, count=1)
open(f, 'w', encoding='utf-8').write(s); print('ok')
# follow-up: tab text white on selected (!important), tighter tabs, 'Holy days' label
