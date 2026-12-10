#!/usr/bin/env python3
# Build 575 (owner, 10 Dec 2026 4:08 pm): no double gold borders. The Lotus practice style (S.gsty 'lotus') wraps the verse in
# .g3-card.g4-book: thick gold border + inset pink line + corner curls + side vines, around the verse box's own border.
# Now: that outer frame is gone (no border, shadow, corner art, vines, padding); only the verse box's single gold border stays.
import sys
P = sys.argv[1] if len(sys.argv) > 1 else 'index-dev.html'
s = open(P, encoding='utf8').read()
def rep(old, new, n=1):
    global s
    c = s.count(old)
    if c != n: sys.exit('expected %d, found %d: %r' % (n, c, old[:90]))
    s = s.replace(old, new)
rep("APPV=574,", "APPV=575,")
H = "html:not(#z1):not(#z2):not(#z3):not(#z4):not(#z5):not(#z6) body"
css = ('<style id="b575">\n'
 + H + ' .g3-card.g4-book{background:none!important;border:0!important;box-shadow:none!important;outline:0!important;padding:0!important;border-image:none!important}\n'
 + H + ' .g3-card.g4-book::before,' + H + ' .g3-card.g4-book::after{display:none!important;content:none!important}\n'
 + '</style>')
rep('</style>\n<style id="b574">', '</style>\n' + css + '\n<style id="b574">')
open(P, 'w', encoding='utf8').write(s); print('ok')
