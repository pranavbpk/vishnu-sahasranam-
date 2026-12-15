#!/usr/bin/env python3
# Build 598: small pieces again, into audio/v2/pc2/ (Guru Dev). Same cut points as build 585 (audio/v2/pc/pieces.json),
# plus two fixes for the owner's "next word comes in / word half broken" (15 Dec):
#  1. every piece gets 0.12 s of silence before and 0.25 s after, so the iPhone cannot swallow the first sound when it
#     starts a file, or drop the last sound at the end of it;
#  2. where the voice runs straight through the "|" (no gap at all: less than 25 dB quieter than the voice at the cut;
#     21 cuts in 20 verses), the ends meet with a soft 90 ms fade-out / 60 ms fade-in instead of 30 / 15 ms.
# Out: audio/v2/pc2/vNNN{a,b,c,d}.m4a + pieces.json (same numbers as pc, plus "_pad":[0.12,0.25] and "_soft":{n:[1st,2nd]}).
import json,subprocess,numpy as np,os
PC=json.load(open('audio/v2/pc/pieces.json'));OUT='audio/v2/pc2';os.makedirs(OUT,exist_ok=True)
PL,PT=0.12,0.25
def load(f):
    r=subprocess.run(['ffmpeg','-v','quiet','-i',f,'-ac','1','-ar','16000','-f','s16le','-'],capture_output=True).stdout
    return np.frombuffer(r,np.int16).astype(np.float32)/32768
def fr(a):
    w=160;m=len(a)//w;return np.array([20*np.log10(np.sqrt((a[i*w:(i+1)*w]**2).mean())+1e-9) for i in range(m)])
def dur(f):return float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout)
def cut(src,dst,a,b,D,fin,fout):
    af=['atrim=start=%.3f'%a+(':end=%.3f'%b if b is not None else '')+',asetpts=PTS-STARTPTS']
    L=(b if b is not None else D)-a
    if a>0.01:af.append('afade=t=in:st=0:d=%.3f'%fin)
    if b is not None and b<D-0.01:af.append('afade=t=out:st=%.3f:d=%.3f'%(max(0,L-fout),fout))
    af.append('adelay=%d:all=1'%int(PL*1000));af.append('apad=pad_dur=%.2f'%PT)
    subprocess.run(['ffmpeg','-v','error','-y','-i',src,'-af',','.join(af),'-c:a','aac','-b:a','80k','-movflags','+faststart',dst],check=True)
out={};soft={}
for k,v in PC.items():
    n=int(k);src='audio/v2/v%03d.m4a'%n;a=load(src);e=fr(a);pk=np.percentile(e,95);D=dur(src)
    def joined(t):i=int(t/0.01);return bool(e[max(0,i-1):i+2].min()-pk>-25)
    j1,j2=joined(v[0]),joined(v[4])
    if j1 or j2:soft[k]=[int(j1),int(j2)]
    q1,ce,c,q2=v[0],v[2],v[3],v[4]
    segs={'a':(0,q1,0.015,0.09 if j1 else 0.03),'b':(q1,ce,0.06 if j1 else 0.015,0.03),'c':(c,q2,0.015,0.09 if j2 else 0.03),'d':(q2,None,0.06 if j2 else 0.015,0.03)}
    for z,(s0,s1,fi,fo) in segs.items():cut(src,'%s/v%03d%s.m4a'%(OUT,n,z),s0,s1,D,fi,fo)
    out[k]=v
out['_pad']=[PL,PT];out['_soft']=soft
json.dump(out,open(OUT+'/pieces.json','w'),separators=(',',':'))
print(len(PC),'verses;',sum(sum(x) for x in soft.values()),'soft joins in',len(soft),'verses')
