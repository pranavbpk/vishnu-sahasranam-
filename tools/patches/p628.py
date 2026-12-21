#!/usr/bin/env python3
# Build 628 (21 Dec 2026): see p628.js. Edits: b627 auto-scroll setter, stotra reader head/bar (b620), Today's practice rows,
# RSVP reply (WhatsApp app first, "saved" instead of "sent", can't-come shown on the card).
import sys
P = sys.argv[1] if len(sys.argv) > 1 else 'index-dev.html'
s = open(P, encoding='utf8').read()
if "var APPV=627," not in s: sys.exit('APPV 627 not found')
def rep(a, b, n=1):
    global s
    c = s.count(a)
    if c != n: sys.exit('%d× (wanted %d): %s' % (c, n, a[:110]))
    s = s.replace(a, b)
rep("var APPV=627,", "var APPV=628,")
rep("function asStop(){AS.on=0;",
    "W.as27get=function(){return AS.on?AS.sp:0};W.as27set=function(n){if(!n){asStop();asBtn();return}AS.sp=n;S.as27=n;sv();if(!AS.on)asStart();asBtn()};function asStop(){AS.on=0;")
# reader: Aa button (the old small buttons stay in the page, hidden, and the Aa sheet presses them)
rep("""+'</b><button class="t20-a" data-t20="fs" data-v="-1">A−</button>""",
    """+'</b><button class="t20-aa" data-a28="aa" aria-label="'+T('Reading settings','చదివే విధానం','पढ़ने की सेटिंग')+'">Aa</button><button class="t20-a" data-t20="fs" data-v="-1">A−</button>""")
rep(""":'<span class="so">🎧 '+T('Sound coming soon','ఆడియో త్వరలో','ध्वनि जल्द')+'</span>')""",
    """:(st.v==='all'?'':'<button class="t20-nb" data-a28="num" aria-label="'+T('Go to a verse','శ్లోకానికి వెళ్ళండి','श्लोक पर जाएँ')+'">'+(hc()?T('Verse ','శ్లోకం ','श्लोक ')+D.parts[st.n].chip:(st.n||'🙏')+' / '+mx())+' ▾</button>'))""")
# Today's practice: 2 numbers then +N, Revise and New on one line, and each stotra's own count
rep("var more=L.length>4?L.length-3:0;if(more)L=L.slice(0,3);",
    "var lim=arguments[1]||4,more=L.length>lim?L.length-(lim===4?3:lim):0;if(more)L=L.slice(0,L.length-more);")
rep("""R.push({k:st.k,p:st.p,ic:x.ic||'🪷',img:x.img?x.img():'',zoom:x.zoom,t:x.name,s:(rv.length?'<span class="tck-c"><em class="tck-g">Revise</em>'+tckChips(rv)+'</span>':'')+(nw.length?'<span class="tck-c"><em class="tck-g">New</em>'+tckChips(nw)+'</span>':''),""",
    """var dn28=al.filter(function(q){return q.ok}).length;R.push({k:st.k,p:st.p,ic:x.ic||'🪷',img:x.img?x.img():'',zoom:x.zoom,t:x.name+'<span class="tck-cnt">'+dn28+' / '+al.length+'</span>',s:'<span class="tck-1l">'+(rv.length?'<span class="tck-c"><em class="tck-g">Revise</em>'+tckChips(rv,2)+'</span>':'')+(nw.length?'<span class="tck-c"><em class="tck-g">New</em>'+tckChips(nw,2)+'</span>':'')+'</span>',""")
# RSVP
rep("var w=null;try{w=window.open(u,'_blank')}catch(x){}if(!w)location.href=u;render();return true}",
    "render();setTimeout(function(){waOpen28(u)},30);return true}")
rep("""+'</b><small>Reply sent'+(e.host?' to '+oEsc(e.host):'')+' on WhatsApp</small>""",
    """+'</b><small>'+(rp.r==='no'?'Saved on this phone':'Saved on this phone')+' · <a class="wa28" href="'+satWaUrl(e.wa,satRpTxt(e,rp))+'" target="_blank" rel="noopener">💬 Tell '+(e.host?oEsc(e.host):'the organiser')+' on WhatsApp</a></small>""")
rep("""+(rp&&rp.r==='yes'?'✓ You’re joining ›':'🙏 I’ll join')+'</button>""",
    """+(rp&&rp.r==='yes'?'✓ You’re joining ›':rp&&rp.r==='no'?'🙇 Not coming · Change ›':rp&&rp.r==='maybe'?'🤔 Maybe · Change ›':'🙏 I’ll join')+'</button>""")
rep("""data-act="'+(rp&&rp.r==='yes'?'satopen':'rsvp27')+'\"""", """data-act="'+(rp&&rp.r?'satopen':'rsvp27')+'\"""")
i = s.rindex('</script>')
s = s[:i] + open('tools/patches/p628.js', encoding='utf8').read().lstrip('\n') + s[i:]
open(P, 'w', encoding='utf8').write(s)
print('ok')
