#!/usr/bin/env python3
"""Build 572: owner re-recorded all 108 verses. Make Guru Dev's own copies so Guru Test and live are untouched:
  audio/v2/vNNN.m4a        new take, levelled to -17 LUFS, true peak -1.5 dB (AAC 48 kHz mono)
  audio/v2/cls/vNNN.m4a    class chanting (3 soft voices) made from the new take
  audio/cuts4.json pada4.json segends4.json trim2.json   cut points for the new takes
Cut points: the old points (cuts3/pada3/segends3) are carried over by aligning the old and new takes (DTW on
log-mel features), then snapped to the real pause in the new take with build 565's margins: a part STARTS 0.18 s
before its sound (never into the sound before) and STOPS 0.25 s after the sound ends (never within 0.2 s of the
next sound). If no pause is found near a point (joined-up sound), the aligned point is used and reported.
Usage: python3 tools/audswap.py NEWDIR [N ...]"""
import sys, os, json, subprocess, numpy as np
sys.path.insert(0, os.path.dirname(__file__))
import audcheck as A
NEW = sys.argv[1]; ONLY = [int(x) for x in sys.argv[2:]]
os.makedirs('audio/v2/cls', exist_ok=True)
C3 = json.load(open('audio/cuts3.json')); P3 = json.load(open('audio/pada3.json')); E3 = json.load(open('audio/segends3.json')); T1 = json.load(open('audio/trim.json'))
def load(p, d):
    try: return json.load(open(p))
    except Exception: return d
C4 = load('audio/cuts4.json', {}); P4 = load('audio/pada4.json', {}); E4 = load('audio/segends4.json', {}); T2 = load('audio/trim2.json', {})

def level(src, dst, I=-17.0, TP=-1.5):
    e = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', src, '-af', 'loudnorm=I=%s:TP=%s:LRA=11:print_format=json' % (I, TP), '-f', 'null', '-'], capture_output=True, text=True).stderr
    j = json.loads(e[e.rindex('{'):e.rindex('}') + 1])
    af = 'loudnorm=I=%s:TP=%s:LRA=11:measured_I=%s:measured_TP=%s:measured_LRA=%s:measured_thresh=%s:offset=%s:linear=true' % (
        I, TP, j['input_i'], j['input_tp'], j['input_lra'], j['input_thresh'], j['target_offset'])
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-af', af + ',aresample=48000', '-ac', '1', '-c:a', 'aac', '-b:a', '72k', dst], check=True)

def chorus(src, dst):
    """3 soft voices at the same speed: the guide plus two copies a little higher/lower and a few ms late, in a soft room."""
    f = ('[0:a]aresample=48000,asplit=3[a][b][c];'
         '[b]asetrate=48000*1.025,aresample=48000,atempo=0.97561,adelay=28[b2];'
         '[c]asetrate=48000*0.975,aresample=48000,atempo=1.02564,adelay=52[c2];'
         '[a][b2][c2]amix=inputs=3:normalize=0,volume=0.8,aecho=0.8:0.55:45|80:0.22|0.12,'
         'highpass=f=120,lowpass=f=6500,apad=pad_dur=0.35[o]')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-filter_complex', f, '-map', '[o]', '-ac', '1', '-c:a', 'aac', '-b:a', '64k', dst], check=True)

def path(F, G):
    """DTW path between feature sequences (20 ms steps). Returns array m: old frame -> new frame."""
    F = F[::2]; G = G[::2]
    D = np.sqrt(((F[:, None, :] - G[None, :, :]) ** 2).sum(-1)); n, m = D.shape
    C = np.full((n + 1, m + 1), np.inf); C[0, 0] = 0
    for i in range(1, n + 1):
        Ci, Cp, Di = C[i], C[i - 1], D[i - 1]
        for j in range(1, m + 1):
            Ci[j] = Di[j - 1] + min(Cp[j], Ci[j - 1], Cp[j - 1])
    i, j = n, m; mp = {}
    while i > 0 and j > 0:
        mp.setdefault(i - 1, []).append(j - 1)
        k = np.argmin([C[i - 1, j - 1], C[i - 1, j], C[i, j - 1]])
        if k == 0: i, j = i - 1, j - 1
        elif k == 1: i -= 1
        else: j -= 1
    return np.array([np.mean(mp.get(x, [0])) for x in range(n)])

def trim_of(db, dur):
    """voice start/end: first/last frame within 30 dB of the peak, stretched over a soft attack/tail (within 40 dB, max 0.25/0.4 s)"""
    pk = np.percentile(db, 95); on = np.where(db > pk - 30)[0]; a, b = on[0], on[-1]
    k = a
    while k > 0 and db[k - 1] > pk - 40 and a - k < 25: k -= 1
    m = b
    while m < len(db) - 1 and db[m + 1] > pk - 40 and m - b < 40: m += 1
    return [round(float(max(0, k / 100 - 0.06)), 2), round(float(min(dur, (m + 1) / 100 + 0.12)), 2)]

def env(p):
    a = A.pcm(p); return A.frames_db(a), len(a) / A.SR

def run(n):
    old = 'audio/v%03d.m4a' % n; src = os.path.join(NEW, 'V%03d.m4a' % n); out = 'audio/v2/v%03d.m4a' % n
    level(src, out); chorus(out, 'audio/v2/cls/v%03d.m4a' % n)
    dbN, durN = env(out); pk = np.percentile(dbN, 95); loud = pk - 30; soft = pk - 40
    mp = path(A.logmel(A.pcm(old)), A.logmel(A.pcm(out)))
    def amap(t):
        k = min(len(mp) - 1, max(0, int(round(t * 50))))
        return mp[k] / 50
    # pauses in the new take: runs below 'loud' of >= 60 ms, with soft-edge refinement
    q = dbN < loud; pauses = []; i = 0
    while i < len(q):
        if q[i]:
            j = i
            while j < len(q) and q[j]: j += 1
            if j - i >= 4 and i > 0 and j < len(q): pauses.append((i, j))
            i = j
        else: i += 1
    notes = []
    def boundary(t_old, what):
        t = amap(t_old)
        best = None
        for (i, j) in pauses:
            d = 0 if i / 100 <= t <= j / 100 else min(abs(t - i / 100), abs(t - j / 100))
            if d <= 0.6 and (best is None or d < best[0]): best = (d, i, j)
        if best is None:
            a0 = max(1, int((t - 0.35) * 100)); a1 = min(len(dbN) - 1, int((t + 0.35) * 100))
            sm = np.convolve(dbN, np.ones(5) / 5, 'same'); k0 = a0 + int(np.argmin(sm[a0:a1]))
            notes.append('%s: joined-up sound, cut at the quietest point %.2f s (aligned %.2f, %.0f dB below peak)' % (what, k0 / 100, t, pk - sm[k0]))
            return round(k0 / 100, 2), round(k0 / 100, 2)
        _, i, j = best
        s0 = i
        while s0 > 0 and dbN[s0 - 1] < soft and s0 > i - 15: s0 -= 1   # soft tail of the sound before
        e0 = j
        while e0 < len(dbN) - 1 and dbN[e0] < soft and e0 < j + 15: e0 += 1   # soft start of the next sound
        snd_end = i / 100; nxt = j / 100
        start = max(snd_end + 0.03, nxt - 0.18)
        stop = min(snd_end + 0.25, nxt - 0.2)
        if stop < snd_end + 0.06: stop = min(snd_end + 0.06, start)   # very short pause: stop where the next part starts
        return round(float(start), 2), round(float(stop), 2)
    k = str(n)
    s2, c = boundary(C3[k], 'line 2')
    ts, ps = [], []
    for x, y, nm in zip(P3[k]['t'], E3[k]['p'], ('half 1', 'half 2')):
        s, e = boundary(x, nm); ts.append(s); ps.append(e)
    tr = trim_of(dbN, durN)
    ok = tr[0] < ps[0] <= ts[0] + 0.001 and ts[0] < c <= s2 + 0.001 and s2 < ps[1] <= ts[1] + 0.001 and ts[1] < tr[1]
    if not ok: notes.append('ORDER CHECK FAILED %s' % [tr, ts, ps, c, s2])
    C4[k] = s2; P4[k] = {'w': P3[k]['w'], 't': ts}; E4[k] = {'c': c, 'p': ps}; T2[k] = tr
    print('%03d line2 %.2f->%.2f  halves %s->%s  trim %s %s' % (n, C3[k], s2, P3[k]['t'], ts, tr, ' | '.join(notes)), flush=True)
    return notes

bad = {}
for n in (ONLY or range(1, 108)):   # 108 held back: the new take has an extra phrase before line 1
    nt = run(n)
    if nt: bad[n] = nt
for p, d in (('audio/cuts4.json', C4), ('audio/pada4.json', P4), ('audio/segends4.json', E4), ('audio/trim2.json', T2)):
    json.dump({k: d[k] for k in sorted(d, key=int)}, open(p, 'w'), separators=(',', ':'))
print('done; verses with notes:', sorted(bad))
