"""Build 508 (Guru Dev): shorter revision (owner said yes, 5 Dec 2026).
Revision of a learned verse: first revision (stage 0) = 2 rounds, later revisions = 1 round from memory; no chant-together.
Good / Not yet stays. Not yet = one more round straight away, then it comes back tomorrow.
Setting in the Practice level sheet: Revision Short (default) / Full (3 rounds + chant together, as before). S.rvln.
New verses, line by line, small pieces and Weekly recap are unchanged.
Usage: python3 tools/patches/p508.py index-dev.html"""
import sys, re
f = sys.argv[1]; s = open(f, encoding='utf-8').read()
def rep(a, b, n=1):
    global s
    c = s.count(a)
    if c != n: raise SystemExit('expected %d of %r, found %d' % (n, a[:90], c))
    s = s.replace(a, b)
rep("cut:lm?CUTS[n]:0};if(togOn()){RP.steps=RP.steps.concat([2]);RP.togR=RP.steps.length}",
    "cut:lm?CUTS[n]:0};if(rvShort(it0)){var r1=S.rev&&S.rev[n];RP.steps=r1&&r1.stage>0?[2]:[2,2];RP.short=1}else if(togOn()){RP.steps=RP.steps.concat([2]);RP.togR=RP.steps.length}")
rep("if(a==='revny'&&RP&&RP.on&&RP.phase==='revdone'){RVNY[RP.n]=1;revGo();return}",
    "if(a==='revny'&&RP&&RP.on&&RP.phase==='revdone'&&RP.short&&!RP.extra){RVNY[RP.n]=1;RP.extra=1;RP.steps=[2];RP.round=1;RP.hold=0;clearTimeout(RP.adv);RP.adv=0;render();rpListen();return}\n  if(a==='revny'&&RP&&RP.on&&RP.phase==='revdone'){RVNY[RP.n]=1;revGo();return}")
rep("function rvAsk(n){var it=LST[vi];if(!it||it.rt!=='due')return '';var nd=rvNext(n);",
    "function rvShort(it){return !!(it&&it.r&&it.rt!=='recap'&&S.rvln!=='full')}\n"
    "function rvlnRow(){var f=S.rvln==='full';return '<div class=\"rvln\"><b>Revision</b><div class=\"rvlnb\"><button data-act=\"rvln\" data-v=\"short\" aria-pressed=\"'+!f+'\">Short</button><button data-act=\"rvln\" data-v=\"full\" aria-pressed=\"'+f+'\">Full</button></div><small>'+(f?'Whole verse 3 times, then chant together.':'First revision 2 times, later ones once, from memory. Not yet gives one more go.')+'</small></div>'}\n"
    "function rvAsk(n){var it=LST[vi];if(!it||it.rt!=='due')return '';if(RVNY[n]&&RP&&RP.extra)return '<div class=\"rvask\"><b>🔁 One more time, done</b><div class=\"rvaskb\"><button class=\"rvg\" data-act=\"revgo\">Next ›</button></div><small>This verse comes back tomorrow.</small></div>';var nd=rvNext(n);")
rep("function lvlSheet(){", "function lvlSheet(){var h0=lvlSheet0();if(!h0)return h0;var i0=h0.lastIndexOf('</div>');return h0.slice(0,i0)+rvlnRow()+h0.slice(i0)}\nfunction lvlSheet0(){")
rep("function rpCheck(){",
    "document.addEventListener('click',function(e){var t=e.target&&e.target.closest?e.target.closest('[data-act=rvln]'):null;if(!t)return;e.stopImmediatePropagation();e.preventDefault();S.rvln=t.dataset.v==='full'?'full':'short';sv();render()},true);\nfunction rpCheck(){")
s = s.replace("</style>", ".rvln{margin-top:14px;padding-top:12px;border-top:1px solid #eadfca}.rvln b{display:block;margin-bottom:6px}.rvlnb{display:grid;grid-template-columns:1fr 1fr;gap:8px}.rvlnb button{border:1.5px solid #e3d0a6;background:#fff;border-radius:12px;padding:9px;font-weight:700}.rvlnb button[aria-pressed=true]{background:#0f6b62;border-color:#0f6b62;color:#fff}.rvln small{display:block;margin-top:6px;color:#6f6152;font-size:.8rem}\n</style>", 1)
s = re.sub(r'var APPV=(\d+)', lambda m: 'var APPV=%d' % (int(m.group(1)) + 1), s, count=1)
open(f, 'w', encoding='utf-8').write(s)
print('ok', re.search(r'var APPV=\d+', s).group(0))
