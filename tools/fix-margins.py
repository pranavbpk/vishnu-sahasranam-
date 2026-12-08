"""Build 565: more room around every part so no syllable is clipped (owner heard words cut on verse 80).
For each verse, every START point (line 2 = cuts2.json, half-lines = pada2.json 't') moves EARLIER to
0.18 s before the next sound starts (soft sounds count: -40 dB below the loud parts), but never into the
sound before it. Every STOP point (segends2.json) moves LATER to 0.25 s after the sound ends, but never
closer than 0.2 s to the next sound. Points that sit inside joined-up sound (no pause) are left alone.
Only ever widens a part; never narrows it. Run from the repo folder: python3 tools/fix-margins.py"""
import json, subprocess, numpy as np
A = 'audio/'
# reads the Guru Test files (…2.json), writes Guru Dev's own copies (…3.json) so Guru Test and live are untouched
cuts = json.load(open(A + 'cuts2.json')); pada = json.load(open(A + 'pada2.json')); se = json.load(open(A + 'segends2.json'))

def env(n):
    raw = subprocess.run(['ffmpeg', '-v', 'quiet', '-i', A + 'v%03d.m4a' % int(n), '-ac', '1', '-ar', '8000', '-f', 's16le', '-'], capture_output=True).stdout
    a = np.frombuffer(raw, dtype=np.int16).astype(float); k = len(a) // 80
    return 20 * np.log10(np.sqrt((a[:k * 80].reshape(k, 80) ** 2).mean(1)) + 1)   # 10 ms frames

def around(db, t, thr):
    """(end of sound before t, start of sound after t) in seconds, or None if t sits on sound."""
    i = min(int(round(t * 100)), len(db) - 1)
    if db[max(0, i - 2):i + 3].max() >= thr: return None
    lo = i
    while lo > 0 and db[lo] < thr: lo -= 1
    hi = i
    while hi < len(db) - 1 and db[hi] < thr: hi += 1
    return (lo + 1) / 100, hi / 100

moved = []
for n in sorted(cuts, key=int):
    db = env(n); pk = np.percentile(db, 95); soft = pk - 40; loud = pk - 30
    def widen_start(x):
        if around(db, x, loud) is None: return x
        g = around(db, x, soft)
        if g is None: return x
        e, s = g
        return round(min(x, max(e + 0.04, s - 0.18)), 2)
    def widen_end(y, x_next):
        if around(db, y, loud) is None: return y
        g = around(db, y, soft)
        if g is None: return y
        e, s = g
        return round(max(y, min(e + 0.25, s - 0.2)), 2)
    c0 = cuts[n]; p0 = pada[n]['t'][:]; e0 = dict(c=se[n]['c'], p=se[n]['p'][:])
    if c0 > 0:
        se[n]['c'] = widen_end(se[n]['c'], c0)
        cuts[n] = widen_start(c0)
    for k in range(len(p0)):
        if k < len(se[n]['p']): se[n]['p'][k] = widen_end(se[n]['p'][k], p0[k])
        pada[n]['t'][k] = widen_start(p0[k])
    # app only trusts an end point within [start-1, start+0.5): keep it inside, never shorter than before
    if cuts[n] > 0 and not (cuts[n] - 1 <= se[n]['c'] < cuts[n] + 0.5): se[n]['c'] = e0['c'] if cuts[n] - 1 <= e0['c'] < cuts[n] + 0.5 else round(cuts[n] - 0.02, 2)
    for k in range(len(se[n]['p'])):
        x = pada[n]['t'][k]
        if not (x - 1 <= se[n]['p'][k] < x + 0.5): se[n]['p'][k] = e0['p'][k] if x - 1 <= e0['p'][k] < x + 0.5 else round(x - 0.02, 2)
    if cuts[n] != c0 or pada[n]['t'] != p0 or se[n] != e0:
        moved.append(n)
        if n in ('80',) or len(moved) <= 3:
            print(n, 'line2 start', c0, '->', cuts[n], '| halves', p0, '->', pada[n]['t'], '| stops', e0, '->', se[n])

for f, d in (('cuts3.json', cuts), ('pada3.json', pada), ('segends3.json', se)):
    json.dump(d, open(A + f, 'w'), separators=(',', ':'))
print('verses changed:', len(moved), 'of', len(cuts))
