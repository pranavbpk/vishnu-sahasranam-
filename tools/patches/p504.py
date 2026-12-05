"""Build 504 (Guru Dev): repeated verses in the full chant, general style.
Verses 107 and 108 twice, Phala-shruti 27 (Sri Rama Rama Rameti) 3 times, Phala-shruti 32 (Artah vishannah) twice.
Same recording is replayed; no new audio. Setting: Parayanam ⚙ > Repeated verses (As usual / Once each), S.fcrpt.
Usage: python3 tools/patches/p504.py index-dev.html"""
import sys, re
f = sys.argv[1]; s = open(f, encoding='utf-8').read()
def rep(a, b, n=1):
    global s
    c = s.count(a)
    if c != n: raise SystemExit('expected %d of %r, found %d' % (n, a[:80], c))
    s = s.replace(a, b)
# 1 table + helper
rep("function fcRep(){var r=+S.fcrep;return r>1?r:1}",
    "function fcRep(){var r=+S.fcrep;return r>1?r:1}\n"
    "var FCRPT={'v108:107':2,'v108:108':2,'phala:27':3,'phala:32':2};\n"
    "function fcRptN(k){if(S.fcrpt==='0')return 1;return FCRPT[k]||1}")
# 2 tick: generic repeat for any piece in FCRPT (replaces the 108-only repeat)
rep("var L8=FULL['v108:108'];if(FCA.k!=='v108:108')FCA.rp=0;else if(L8&&NEWORG()&&fcRep()>1&&!FCA.pz&&(FCA.rp||0)<fcRep()-1&&t>=L8[0]+L8[1]-0.12){FCA.rp=(FCA.rp||0)+1;try{fcEl.currentTime=L8[0]+0.02}catch(e){}render();return}",
    "var bk=FCA.k.replace(':r',':'),L8=FULL[FCA.k],RN=fcRptN(bk),hasR=bk===FCA.k&&FCA.k.indexOf('phala:')===0&&!!FULL[FCA.k.replace(':',':r')];if(FCA.rb!==bk){FCA.rb=bk;FCA.rp=0}if(L8&&FULL[bk]&&RN>1&&!hasR&&!FCA.pz&&(FCA.rp||0)<RN-1&&t>=L8[0]+L8[1]-0.12){FCA.rp=(FCA.rp||0)+1;try{fcEl.currentTime=FULL[bk][0]+0.02}catch(e){}render();return}")
# a verse with a response line (phala 27) repeats verse + response together: 27, r27, 27, r27, 27, r27
# 3 setting (replaces 'Repeat the last verse (SN 108)')
rep("'<div class=\"fnd-l\">Repeat the last verse (SN 108)</div>'+chs('fcreps',fcRep(),[[1,'Once'],[2,'2 times'],[3,'3 times']])",
    "'<div class=\"fnd-l\">Repeated verses</div>'+chs('fcrpts',S.fcrpt==='0'?'0':'1',[['1','As usual'],['0','Once each']])+'<div class=\"mute\" style=\"font-size:.8rem;margin:2px 0 6px\">As usual: verses 107 and 108 twice, Śrī Rāma Rāma Rāmeti 3 times (with its Om nama iti line each time), Ārtāḥ viṣaṇṇāḥ twice.</div>'")
rep(" else if(a==='fcreps'){S.fcrep=+v;sv();render()}",
    " else if(a==='fcreps'){S.fcrep=+v;sv();render()}\n else if(a==='fcrpts'){S.fcrpt=v;sv();render()}")
rep("More (bell, repeat the last verse, group style", "More (bell, repeated verses, group style")
# 4 times (about 75 s more)
s = s.replace('41 min', '42 min')
s = re.sub(r'var APPV=(\d+)', lambda m: 'var APPV=%d' % (int(m.group(1)) + 1), s, 1)
open(f, 'w', encoding='utf-8').write(s)
print('ok', re.search(r'var APPV=\d+', s).group(0))
