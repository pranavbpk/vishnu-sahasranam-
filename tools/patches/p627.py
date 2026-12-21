#!/usr/bin/env python3
# Build 627 (21 Dec 2026): see p627.js. Edits in the stotra reader (b620: Hanuman Chalisa Telugu text and pictures, taniyan),
# Today's practice rows, the Satsang card, "Before you begin" (b626), the Chalisa test page and You › More.
import sys, re
P = sys.argv[1] if len(sys.argv) > 1 else 'index-dev.html'
s = open(P, encoding='utf8').read()
if "var APPV=626," not in s: sys.exit('APPV 626 not found')
def rep(a, b, n=1):
    global s
    c = s.count(a)
    if c != n: sys.exit('%d× (wanted %d): %s' % (c, n, a[:110]))
    s = s.replace(a, b)
rep("var APPV=626,", "var APPV=627,")
# ---- 12 Hanuman Chalisa: Telugu lines come from the owner's posters (content t), English letters are made from them
rep("function teOf(l){return hc()?",
    "function hk27(x){return String(x).replace(/[\\s\\u0964\\u0965|\\-]/g,'')} function hcT27(l){if(!D||!D.parts)return null;if(!D._t27){D._t27={};D.parts.forEach(function(p){if(p&&p.t)p.l.forEach(function(x,i){if(p.t[i])D._t27[hk27(x)]=p.t[i]})})}var r=D._t27[hk27(l)];return r==null?null:r} "
    "function teOf(l){if(hc()){var t27=hcT27(l);if(t27!=null)return t27}return hc()?")
rep("function pic(n,lz){if(hc())return '';",
    "function pic(n,lz){if(hc()){var q=P(n);return q&&q.ph?'<img class=\"t20-i\" style=\"--ar:900/'+q.ph+';max-height:52vh;object-fit:contain;background:#f3e6c8\" src=\"img/hc/'+q.k+'.webp\" width=\"900\" height=\"'+q.ph+'\" alt=\"\"'+(lz?' loading=\"lazy\"':'')+'>':''}")
# ---- 15 taniyan: the whole picture (was cut from the poster)
rep("var t={0:[1200,751],", "var t={0:[1000,1333,'b'],")
rep("""return '<img class="t20-i" style="--ar:'+t[0]+'/'+t[1]+'" src="img/tp3/p'+n""",
    """return '<img class="t20-i" style="--ar:'+t[0]+'/'+t[1]+(n===0?';max-height:52vh;object-fit:contain;background:#f3e6c8':'')+'" src="img/tp3/p'+n""")
rep("""return '<div class="t20-2'+(hc()?' np':'')+'">'+(hc()?'':'<div class="t20-c">'+pic(n)+'</div>')""",
    """var pc27=pic(n);return '<div class="t20-2'+(pc27?'':' np')+'">'+(pc27?'<div class="t20-c">'+pc27+'</div>':'')""")
# old Chalisa test page
rep("function hcTxt(p){return p.l.map(function(x){return S.lang==='te'?toTe(x):x})",
    "function hcTxt(p){return p.l.map(function(x,i){return S.lang==='te'?(p.t&&p.t[i]||toTe(x)):x})")
# ---- 3 Today's practice: picture before the sloka's name (it covered the verse numbers on the right)
m = re.search(r"""'<span class="tck-t"><b>'\+r\.t\+'</b><small>'\+r\.s\+'</small></span><span class="tck-i">'\+\(r\.img\?'<span class="tck-im" style="background-image:url\(\\''\+r\.img\+'\\'\)'\+\(r\.zoom\?';background-size:'\+r\.zoom:''\)\+'"></span>':r\.ic\)\+'</span>'""", s)
if not m: sys.exit('tck row not found')
old = m.group(0)
new = ("'<span class=\"tck-t\"><b>'+(r.img?'<span class=\"tck-im tck-im27\" style=\"background-image:url(\\''+r.img+'\\')'+(r.zoom?';background-size:'+r.zoom:'')+'\"></span>':'')+r.t+'</b><small>'+r.s+'</small></span>'+(r.img?'':'<span class=\"tck-i\">'+r.ic+'</span>')")
rep(old, new)
# ---- 10 Before you begin: ✕ at the top
rep("""return '<button data-b26="al" data-v="'+x[0]+'" aria-pressed="'+(i===j)+'">'+x[1]+'</button>'}).join('')+'</span></div>'""",
    """return '<button data-b26="al" data-v="'+x[0]+'" aria-pressed="'+(i===j)+'">'+x[1]+'</button>'}).join('')+'</span><button class="a26-x" data-b26="ax" aria-label="Close">✕</button></div>'""")
# ---- 5 Satsang: no look switch (only Simple list)
rep("function satAB3(){if(!OWN)return '';", "function satAB3(){return '';")
# ---- 6 Next parayanam: one-tap "I'll join", tappable card, the order on the card
rep("""h='<div class="sc-hero"><span class="sc-lamp">'""", """h='<div class="sc-hero" data-e27="'+e.id+'"'+(x.live?' data-l27="1"':'')+'><span class="sc-lamp">'""")
rep("+'</div>'}\n h+='<div class=\"sc-bt\">';\n if(x.live||today){", "+'</div>'}\n h+=ord27(e);h+='<div class=\"sc-bt\">';\n if(x.live||today){")
rep("""else h+='<button class="sc-b sf" data-act="satopen" data-v="'+e.id+'">'+(rp&&rp.r==='yes'?'✓ You’re coming':'✋ I’m coming')+'</button>""",
    """else h+='<button class="sc-b '+(rp&&rp.r==='yes'?'gh':'sf')+'" data-act="'+(rp&&rp.r==='yes'?'satopen':'rsvp27')+'" data-v="'+e.id+'">'+(rp&&rp.r==='yes'?'✓ You’re joining ›':'🙏 I’ll join')+'</button>""")
# ---- 5 Time capsule row in You › More
rep("""<b>How to use the app</b><small>Day by day, about 10 minutes</small></span><span class="rla">\\u203a</span></button>'""",
    """<b>How to use the app</b><small>Day by day, about 10 minutes</small></span><span class="rla">\\u203a</span></button><button class="rli" data-act="tc27"><span class="rlic">🕰</span><span class="rlt"><b>Time capsule</b><small>How the app looked before</small></span><span class="rla">\\u203a</span></button>'""")
i = s.rindex('</script>')
s = s[:i] + open('tools/patches/p627.js', encoding='utf8').read().lstrip('\n') + s[i:]
open(P, 'w', encoding='utf8').write(s)
print('ok')
