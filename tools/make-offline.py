#!/usr/bin/env python3
# Lists the files of the two offline packs (You > Use without internet) in content/offline.json. Run after adding pictures or sound.
import json, os, glob
def L(*pats):
    o = []
    for p in pats: o += [f for f in glob.glob(p) if os.path.isfile(f)]
    return sorted(set(o))
stotra_dirs = [d for d in ('tp', 'nk', 'hc', 'lk') if os.path.isdir('audio/' + d)]
learn_a = L('audio/v2/v???.m4a', 'audio/v2/cls/*.m4a', 'audio/v2/pc2/*.m4a', 'audio/ex/*.m4a', 'audio/bell/*.m4a', 'audio/open/*.m4a', 'audio/dial/*.m4a', 'audio/nyasa/*.m4a', 'audio/dhy/*.m4a', *['audio/%s/*.m4a' % d for d in stotra_dirs])
js = L('content/*.json', 'content/stotras/*.json', 'audio/cuts*.json', 'audio/pada4.json', 'audio/segends4.json', 'audio/trim*.json', 'audio/full3.json', 'audio/v2/all108.json', 'audio/v2/pc2/pieces.json', 'satsang.json')
js = [f for f in js if f not in ('content/students.json', 'content/offline.json')]
pics = L('img/tp3/*', 'img/nk/*', 'img/hc/*', 'img/lk/*', 'img/mean/*', 'img/story/*', 'img/ico/*', 'img/deity/*', 'img/tdn-banner.webp', 'art/*')
par = L('audio/full3.m4a', 'audio/v2/all108.m4a', 'audio/phala/*.m4a', 'audio/v2/phala/*.m4a', 'audio/end/*.m4a')
size = lambda x: round(sum(os.path.getsize(f) for f in x) / 1e6, 1)
d = {'learn': {'audio': learn_a, 'core': js + pics, 'mb': size(learn_a + js + pics)}, 'par': {'audio': par, 'core': [], 'mb': size(par)}}
json.dump(d, open('content/offline.json', 'w'), separators=(',', ':'))
print({k: (len(v['audio']) + len(v['core']), v['mb']) for k, v in d.items()})
