#!/usr/bin/env python3
# Build 585: cut each verse into its 4 "small pieces" (half-lines) as separate files, so a piece can never run on
# into the next word (the phone stops a long file a little late; a short file just ends).
# Cut points: half-line pauses (pada4/segends4), moved to the quietest 10 ms within -0.15..+0.10 s; line cut = cuts4/segends4 as the app uses.
# Out: audio/v2/pc/vNNNa..d.m4a + audio/v2/pc/pieces.json {n:[a_end, b_start, b_end, c_start, c_end, d_start]}
import json,subprocess,numpy as np,os
P=json.load(open('audio/pada4.json'));C=json.load(open('audio/cuts4.json'));E=json.load(open('audio/segends4.json'))
os.makedirs('audio/v2/pc',exist_ok=True)
def env(f):
    raw=subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar','16000','-f','s16le','-'],capture_output=True).stdout
    a=np.frombuffer(raw,dtype=np.int16).astype(float);w=160;m=len(a)//w
    return np.array([20*np.log10(np.sqrt((a[i*w:(i+1)*w]**2).mean())+1e-9)-90.3 for i in range(m)])
def dur(f):
    return float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout)
def quiet(e,b,lo=-0.15,hi=0.10):
    i0=max(0,int((b+lo)/0.01));i1=min(len(e)-1,int((b+hi)/0.01))
    seg=np.convolve(e,np.ones(3)/3,'same')[i0:i1+1];return round((i0+int(seg.argmin()))*0.01+0.005,3)
def cut(src,dst,a,b,D):
    af=[]
    if a>0.01: af.append('afade=t=in:st=0:d=0.015')
    if b is not None and b<D-0.01: af.append('afade=t=out:st=%.3f:d=0.03'%max(0,(b-a)-0.03))
    tr='atrim=start=%.3f'%a+(':end=%.3f'%b if b is not None else '')+',asetpts=PTS-STARTPTS'
    subprocess.run(['ffmpeg','-v','error','-y','-i',src,'-af',','.join([tr]+af),'-c:a','aac','-b:a','80k','-movflags','+faststart',dst],check=True)
out={}
for n in range(1,109):
    k=str(n);p=P.get(k);c=C.get(k);s=E.get(k) or {}
    if not p or not c or c<=0: continue
    src='audio/v2/v%03d.m4a'%n;e=env(src);D=dur(src)
    def pe(i):
        x=p['t'][i];y=(s.get('p') or [None,None])[i]
        return y if (y and x-1<=y<x+0.5) else x
    ce=s.get('c') if (s.get('c') and c-1<=s['c']<c+0.5) else c
    q1=quiet(e,pe(0));q2=quiet(e,pe(1))
    b_end=min(ce,c) if ce<=c else ce
    segs={'a':(0,q1),'b':(q1,ce),'c':(c,q2),'d':(q2,None)}
    for z,(a,b) in segs.items(): cut(src,'audio/v2/pc/v%03d%s.m4a'%(n,z),a,b,D)
    out[k]=[q1,q1,ce,c,q2,q2]
json.dump(out,open('audio/v2/pc/pieces.json','w'),separators=(',',':'))
print(len(out),'verses')
