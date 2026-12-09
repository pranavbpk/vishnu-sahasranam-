#!/usr/bin/env python3
"""Build 572, after tools/audswap.py. Guru Dev only:
 - verse 108 keeps the old take for now: copies its old points into cuts4/pada4/segends4/trim2.
 - phala 1, 6, 12, 15: new takes levelled to the other phala pieces -> audio/v2/phala/pN.m4a
 - audio/v2/all108.m4a + all108.json  (Chant all 108: each verse trimmed, 0.6 s apart, {n:[start,dur,cut]})
 - audio/full3.m4a + full3.json  (= full2 with the new verse and phala takes swapped in, same gaps,
   each new piece matched to the loudness of the piece it replaces)
Usage: python3 tools/audjoin.py NEWDIR"""
import sys, os, json, subprocess, numpy as np
sys.path.insert(0, os.path.dirname(__file__))
import audcheck as A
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


NEW = sys.argv[1]; SR = 48000
def dec(p):
    raw = subprocess.run(['ffmpeg', '-v', 'quiet', '-i', p, '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'], capture_output=True).stdout
    return np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768
def enc(a, p, br='64k'):
    b = (np.clip(a, -1, 1) * 32767).astype(np.int16).tobytes()
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'aac', '-b:a', br, p], input=b, check=True)
def vrms(a):
    f = a[:len(a) // 480 * 480].reshape(-1, 480); r = np.sqrt((f ** 2).mean(1) + 1e-12)
    return np.sqrt((r[r > np.percentile(r, 95) * 0.1] ** 2).mean())
J = lambda p: json.load(open(p))
C3, P3, E3, T1 = J('audio/cuts3.json'), J('audio/pada3.json'), J('audio/segends3.json'), J('audio/trim.json')
C4, P4, E4, T2 = J('audio/cuts4.json'), J('audio/pada4.json'), J('audio/segends4.json'), J('audio/trim2.json')
C4['108'], P4['108'], E4['108'], T2['108'] = C3['108'], P3['108'], E3['108'], T1['108']   # old take kept for 108
for p, d in (('audio/cuts4.json', C4), ('audio/pada4.json', P4), ('audio/segends4.json', E4), ('audio/trim2.json', T2)):
    json.dump({k: d[k] for k in sorted(d, key=int)}, open(p, 'w'), separators=(',', ':'))

def vsrc(n): return 'audio/v2/v%03d.m4a' % n if n < 108 else 'audio/v108.m4a'
def trimmed(n):
    a = dec(vsrc(n)); t = T2[str(n)]; return a[int(t[0] * SR):int(t[1] * SR)]

# ---- phala: new takes, trimmed like the other pieces later; levelled to the old phala files ----
os.makedirs('audio/v2/phala', exist_ok=True)
PH = [1, 6, 12, 15]
ref = np.median([vrms(dec('audio/phala/p%d.m4a' % k)) for k in range(1, 34) if k not in PH])
for k in PH:
    a = dec(os.path.join(NEW, 'Ps%02d.m4a' % k)); g = ref / vrms(a)
    pk = np.abs(a).max() * g
    if pk > 0.84: g *= 0.84 / pk
    enc(a * g, 'audio/v2/phala/p%d.m4a' % k)
    print('phala %d gain %.2f' % (k, g))

# ---- Chant all 108 ----
gap = np.zeros(int(0.6 * SR), np.float32); parts = []; M = {}; t = 0.0
r107 = np.median([vrms(trimmed(n)) for n in (100, 101, 102, 103, 104, 105, 106, 107)])
for n in range(1, 109):
    a = trimmed(n)
    if n == 108: a = a * (r107 / vrms(a))
    d = len(a) / SR; M[str(n)] = [round(t, 3), round(d, 3), round(C4[str(n)] - T2[str(n)][0], 2)]
    parts += [a, gap]; t += d + 0.6
enc(np.concatenate(parts), 'audio/v2/all108.m4a'); json.dump(M, open('audio/v2/all108.json', 'w'), separators=(',', ':'))
print('all108 %.1f min' % (t / 60))

# ---- full chant: full2 with new pieces ----
F2 = J('audio/full2.json'); full = dec('audio/full2.m4a'); keys = sorted(F2, key=lambda k: F2[k][0])
def snap_cut(old_piece, new_piece, cut_rel):
    """carry a 'line 2 starts' point from the old piece to the new piece (DTW), then to the start of the sound after the nearest pause"""
    if not cut_rel: return 0
    mp = path(A.logmel(old_piece[::3]), A.logmel(new_piece[::3]))   # 16 kHz features
    k = min(len(mp) - 1, int(round(cut_rel * 50))); tn = mp[k] / 50
    db = A.frames_db(new_piece[::3]); thr = np.percentile(db, 95) - 30
    i = int(tn * 100); lo, hi = max(0, i - 50), min(len(db) - 1, i + 50)
    best = None
    for j in range(lo, hi):
        if db[j] < thr and db[j + 1] >= thr:
            if best is None or abs(j - i) < abs(best - i): best = j
    return round((best / 100 - 0.05) if best is not None else tn, 2)
out = []; FJ = {}; t = 0.0
for idx, k in enumerate(keys):
    st, du, cu = F2[k]; old = full[int(st * SR):int((st + du) * SR)]
    nxt = F2[keys[idx + 1]][0] if idx + 1 < len(keys) else st + du
    g = max(0.0, nxt - (st + du))
    sec, n = k.split(':')
    if sec == 'v108' and int(n) < 108:
        new = trimmed(int(n)); new = new * (vrms(old) / vrms(new)); cnew = round(C4[n] - T2[n][0], 2)
    elif sec == 'phala' and n.isdigit() and int(n) in PH:
        a = dec('audio/v2/phala/p%s.m4a' % n); db = A.frames_db(a[::3]); on = np.where(db > np.percentile(db, 95) - 40)[0]
        a = a[int(max(0, on[0] / 100 - 0.05) * SR):int(min(len(a) / SR, (on[-1] + 1) / 100 + 0.1) * SR)]
        new = a * (vrms(old) / vrms(a)); cnew = snap_cut(old, new, cu)
    else:
        new = old; cnew = cu
    pk = np.abs(new).max()
    if pk > 0.89: new = new * (0.89 / pk)
    FJ[k] = [round(t, 3), round(len(new) / SR, 3), cnew]
    out += [new, np.zeros(int(g * SR), np.float32)]; t += len(new) / SR + g
enc(np.concatenate(out), 'audio/full3.m4a'); json.dump(FJ, open('audio/full3.json', 'w'), separators=(',', ':'))
print('full3 %.1f min (full2 %.1f)' % (t / 60, len(full) / SR / 60))
