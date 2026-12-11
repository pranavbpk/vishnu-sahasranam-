#!/usr/bin/env python3
"""Build 579: even out the loudness of every piece in audio/full3.m4a (Parayanam / whole chant, Guru Dev only).
Some verses were up to 6-8 dB quieter than others (e.g. 1000 names verses 4, 6, 7, 108). Each piece in full3.json gets
its own gain so its speech level matches the median; gain changes happen in the silent gaps (40 ms ramps); a gentle limiter keeps
peaks below -1.5 dBFS. Length and timings are unchanged, so full3.json stays valid.
Usage: python3 tools/level-full3.py [audio/full3.m4a audio/full3.json]   (also used for audio/v2/all108.m4a + .json)"""
import json, subprocess, sys, numpy as np
M4A = sys.argv[1] if len(sys.argv) > 2 else 'audio/full3.m4a'; JS = sys.argv[2] if len(sys.argv) > 2 else 'audio/full3.json'
SR = 48000
A = json.load(open(JS))
raw = subprocess.run(['ffmpeg','-v','quiet','-i',M4A,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout
a = np.frombuffer(raw, dtype=np.float32).copy()
def lvl(x):
    f = x[:len(x)//480*480].reshape(-1,480); db = 20*np.log10(np.sqrt((f**2).mean(1))+1e-7); act = db[db > db.max()-25]
    return float(10*np.log10(np.mean(10**(act/10))))
ks = list(A.keys()); L = {k: lvl(a[int(A[k][0]*SR):int((A[k][0]+A[k][1])*SR)]) for k in ks}
tgt = float(np.median(list(L.values())))
g = np.ones(len(a), np.float32); prev_end = 0; prev_gain = 1.0; R = int(0.04*SR)
for i, k in enumerate(ks):
    s0, d = A[k][0], A[k][1]; a0, a1 = int(s0*SR), int((s0+d)*SR)
    gd = max(-3.0, min(9.0, tgt - L[k])); gl = 10**(gd/20)
    g[a0:a1] = gl
    # ramp in the gap before this piece (from the previous gain to this one)
    gs = prev_end; ge = a0
    if ge > gs:
        m = (gs+ge)//2; r0 = max(gs, m-R//2); r1 = min(ge, r0+R)
        g[gs:r0] = prev_gain; g[r0:r1] = np.linspace(prev_gain, gl, r1-r0); g[r1:ge] = gl
    prev_end, prev_gain = a1, gl
g[prev_end:] = prev_gain
b = a*g
# gentle peak limiter at -1.5 dBFS (5 ms look-around, smooth) instead of holding back the gain
from scipy.ndimage import minimum_filter1d, uniform_filter1d
thr = 10**(-1.5/20); r = np.minimum(1.0, thr/np.maximum(np.abs(b), 1e-9)).astype(np.float32)
r = minimum_filter1d(r, int(0.010*SR)); r = uniform_filter1d(r, int(0.005*SR)); r = np.minimum(r, minimum_filter1d(np.minimum(1.0, thr/np.maximum(np.abs(b),1e-9)), 3))
b = b*r
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-c:a','aac','-b:a','64k','-movflags','+faststart','/tmp/full3_new.m4a'], input=b.astype(np.float32).tobytes(), check=True)
raw2 = subprocess.run(['ffmpeg','-v','quiet','-i','/tmp/full3_new.m4a','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout
c = np.frombuffer(raw2, dtype=np.float32)
L2 = {k: lvl(c[int(A[k][0]*SR):int((A[k][0]+A[k][1])*SR)]) for k in ks}
v1 = np.array(list(L.values())); v2 = np.array(list(L2.values()))
print('before: %.1f .. %.1f dB (spread %.1f), after: %.1f .. %.1f (spread %.1f); length %.2f -> %.2f s'%(v1.min(),v1.max(),v1.max()-v1.min(),v2.min(),v2.max(),v2.max()-v2.min(),len(a)/SR,len(c)/SR))
import shutil; shutil.move('/tmp/full3_new.m4a',M4A)
