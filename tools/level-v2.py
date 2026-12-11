#!/usr/bin/env python3
"""Build 579: same speech loudness for every guide verse audio/v2/v001..v108.m4a (Guru Dev only). Gain only (was within
+-1.1 dB), gentle limiter at -1.5 dBFS, same length. Usage: python3 tools/level-v2.py"""
import subprocess, numpy as np
from scipy.ndimage import minimum_filter1d, uniform_filter1d
SR = 48000
def dec(p): return np.frombuffer(subprocess.run(['ffmpeg','-v','quiet','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout, dtype=np.float32).copy()
def lvl(x):
    f = x[:len(x)//480*480].reshape(-1,480); db = 20*np.log10(np.sqrt((f**2).mean(1))+1e-7); act = db[db > db.max()-25]
    return float(10*np.log10(np.mean(10**(act/10))))
F = ['audio/v2/v%03d.m4a' % n for n in range(1, 109)]; X = {f: dec(f) for f in F}; L = {f: lvl(X[f]) for f in F}
tgt = float(np.median(list(L.values()))); thr = 10**(-1.5/20); out = []
for f in F:
    gd = tgt - L[f]
    if abs(gd) < 0.25: out.append(L[f]); continue
    b = X[f]*10**(gd/20); r = np.minimum(1.0, thr/np.maximum(np.abs(b), 1e-9)).astype(np.float32)
    r = minimum_filter1d(r, int(0.010*SR)); r = uniform_filter1d(r, int(0.005*SR)); b = b*np.minimum(r, minimum_filter1d(np.minimum(1.0, thr/np.maximum(np.abs(b), 1e-9)), 3))
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-c:a','aac','-b:a','72k','-movflags','+faststart',f], input=b.astype(np.float32).tobytes(), check=True)
    out.append(lvl(dec(f)))
v1 = np.array(list(L.values())); v2 = np.array(out)
print('before %.1f..%.1f, after %.1f..%.1f dB' % (v1.min(), v1.max(), v2.min(), v2.max()))
