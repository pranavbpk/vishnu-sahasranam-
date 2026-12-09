#!/usr/bin/env python3
"""Check new guide recordings before they replace the old ones (build 572).
Usage: python3 tools/audcheck.py NEWDIR  (files named V001.m4a ...; compares with audio/vNNN.m4a)
Per file: length, loudness (LUFS), true peak, clipped samples, noise floor, speech-to-noise,
silence at the start/end, longest pause inside, and 'match': how much closer the new take is to the
old take of the SAME verse than to the old takes of the neighbouring verses (DTW on log-mel features).
match < 0.80 means it is clearly the same verse; >= 0.95 means it may be the wrong verse."""
import sys, os, json, subprocess, re, numpy as np
from scipy.fft import rfft
SR = 16000

def pcm(p):
    raw = subprocess.run(['ffmpeg', '-v', 'quiet', '-i', p, '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'], capture_output=True).stdout
    return np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768

def loud(p):
    e = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', p, '-af', 'loudnorm=print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
    j = json.loads(e[e.rindex('{'):e.rindex('}') + 1]); return float(j['input_i']), float(j['input_tp'])

def frames_db(a, hop=160, win=320):
    n = max(1, (len(a) - win) // hop)
    f = np.stack([a[i * hop:i * hop + win] for i in range(n)])
    return 20 * np.log10(np.sqrt((f ** 2).mean(1)) + 1e-6)

MEL = None
def logmel(a):
    global MEL
    win, hop, nfft = 400, 160, 512
    n = max(1, (len(a) - win) // hop)
    f = np.stack([a[i * hop:i * hop + win] for i in range(n)]) * np.hanning(win)
    S = np.abs(rfft(f, nfft)) ** 2
    if MEL is None:
        mel = lambda hz: 2595 * np.log10(1 + hz / 700); imel = lambda m: 700 * (10 ** (m / 2595) - 1)
        pts = imel(np.linspace(mel(60), mel(7600), 42)); bins = np.floor((nfft + 1) * pts / SR).astype(int)
        MEL = np.zeros((40, nfft // 2 + 1))
        for i in range(40):
            l, c, r = bins[i], bins[i + 1], bins[i + 2]
            MEL[i, l:c] = (np.arange(l, c) - l) / max(1, c - l); MEL[i, c:r] = (r - np.arange(c, r)) / max(1, r - c)
    M = np.log(S @ MEL.T + 1e-8)
    M = M - M.mean(0); return M / (M.std(0) + 1e-6)

def voiced(a):
    db = frames_db(a); thr = np.percentile(db, 95) - 30; idx = np.where(db > thr)[0]
    return a[idx[0] * 160: (idx[-1] + 2) * 160] if len(idx) else a

def dtw(A, B):
    A = A[::2]; B = B[::2]
    D = np.sqrt(((A[:, None, :] - B[None, :, :]) ** 2).sum(-1))
    n, m = D.shape; C = np.full((n + 1, m + 1), np.inf); C[0, 0] = 0
    for i in range(1, n + 1):
        Ci, Cp, Di = C[i], C[i - 1], D[i - 1]
        for j in range(1, m + 1):
            Ci[j] = Di[j - 1] + min(Cp[j], Ci[j - 1], Cp[j - 1])
    return C[n, m] / (n + m)

FEAT = {}
def feat_old(n):
    if n not in FEAT: FEAT[n] = logmel(voiced(pcm('audio/v%03d.m4a' % n)))
    return FEAT[n]

def check(path, n):
    a = pcm(path); dur = len(a) / SR; db = frames_db(a)
    pk = np.percentile(db, 95); thr = pk - 30
    on = np.where(db > thr)[0]
    lead = on[0] / 100 if len(on) else dur; tail = dur - (on[-1] + 1) / 100 if len(on) else 0
    inner = db[on[0]:on[-1] + 1] if len(on) else db
    gaps, run = [], 0
    for x in inner:
        run = run + 1 if x <= thr else 0; gaps.append(run)
    longest = max(gaps) / 100 if gaps else 0
    noise = np.percentile(db, 5); snr = pk - noise
    clip = int((np.abs(a) >= 0.999).sum())
    I, tp = loud(path)
    F = logmel(voiced(a)); own = dtw(F, feat_old(n))
    nb = [k for k in (n - 1, n + 1) if 1 <= k <= 108]
    other = min(dtw(F, feat_old(k)) for k in nb)
    old = len(pcm('audio/v%03d.m4a' % n)) / SR
    return dict(n=n, dur=round(dur, 2), old=round(old, 2), lufs=round(I, 1), tp=round(tp, 1), clip=clip, noise=round(noise, 1), snr=round(snr, 1),
                lead=round(lead, 2), tail=round(tail, 2), pause=round(longest, 2), match=round(own / other, 2))

def verdict(r):
    w = []
    if r['match'] >= 0.95: w.append('may be the wrong verse')
    if r['clip'] > 20 or r['tp'] > -0.5: w.append('too loud / clipped')
    if r['lufs'] < -30: w.append('quiet')
    if r['snr'] < 35: w.append('background noise')
    if r['pause'] > 1.6: w.append('long pause inside (%.1f s)' % r['pause'])
    if r['lead'] > 1.5: w.append('long silence at start')
    if r['tail'] > 2.0: w.append('long silence at end')
    if abs(r['dur'] - r['old']) > 4: w.append('length very different')
    return w

if __name__ == '__main__':
    d = sys.argv[1]; out = []
    for f in sorted(os.listdir(d)):
        m = re.match(r'V(\d{3})\.m4a$', f)
        if not m: continue
        r = {k: (float(v) if hasattr(v,'dtype') else v) for k, v in check(os.path.join(d, f), int(m.group(1))).items()}; r['warn'] = verdict(r); out.append(r)
        print('%03d dur %5.2f (old %5.2f) LUFS %5.1f TP %5.1f clip %3d noise %6.1f snr %4.1f lead %.2f tail %.2f pause %.2f match %.2f  %s' % (
            r['n'], r['dur'], r['old'], r['lufs'], r['tp'], r['clip'], r['noise'], r['snr'], r['lead'], r['tail'], r['pause'], r['match'], '; '.join(r['warn']) or 'OK'), flush=True)
    json.dump(out, open(os.path.join(d, 'check.json'), 'w'), indent=1)
