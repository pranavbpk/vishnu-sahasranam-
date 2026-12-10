#!/usr/bin/env python3
"""Build 577: owner's new verse 108 take (whole verse, starts with "Shree sarva praharanayudha om namah iti").
Guru Dev only: audio/v2/v108.m4a (levelled like the other v2 takes), audio/v2/cls/v108.m4a (class chanting),
108 points in cuts4/pada4/segends4/trim2 (measured by hand from the pauses), verse 108 swapped into
audio/v2/all108.m4a and audio/full3.m4a (pieces after it shifted).
Usage: python3 tools/aud108.py NEW_TAKE.m4a"""
import sys, os, json, subprocess, numpy as np
SRC = sys.argv[1]; SR = 48000
def level(src, dst, I=-17.0, TP=-1.5):
    e = subprocess.run(['ffmpeg','-hide_banner','-nostats','-i',src,'-af','loudnorm=I=%s:TP=%s:LRA=11:print_format=json'%(I,TP),'-f','null','-'],capture_output=True,text=True).stderr
    j = json.loads(e[e.rindex('{'):e.rindex('}')+1])
    af = 'loudnorm=I=%s:TP=%s:LRA=11:measured_I=%s:measured_TP=%s:measured_LRA=%s:measured_thresh=%s:offset=%s:linear=true'%(I,TP,j['input_i'],j['input_tp'],j['input_lra'],j['input_thresh'],j['target_offset'])
    subprocess.run(['ffmpeg','-v','error','-y','-i',src,'-af',af+',aresample=48000','-ac','1','-c:a','aac','-b:a','72k',dst],check=True)
def chorus(src, dst):
    f=('[0:a]aresample=48000,asplit=3[a][b][c];[b]asetrate=48000*1.025,aresample=48000,atempo=0.97561,adelay=28[b2];'
       '[c]asetrate=48000*0.975,aresample=48000,atempo=1.02564,adelay=52[c2];[a][b2][c2]amix=inputs=3:normalize=0,volume=0.8,'
       'aecho=0.8:0.55:45|80:0.22|0.12,highpass=f=120,lowpass=f=6500,apad=pad_dur=0.35[o]')
    subprocess.run(['ffmpeg','-v','error','-y','-i',src,'-filter_complex',f,'-map','[o]','-ac','1','-c:a','aac','-b:a','64k',dst],check=True)
def dec(p):
    raw = subprocess.run(['ffmpeg','-v','quiet','-i',p,'-ac','1','-ar',str(SR),'-f','s16le','-'],capture_output=True).stdout
    return np.frombuffer(raw,dtype=np.int16).astype(np.float32)/32768
def enc(a,p,br='64k'):
    b=(np.clip(a,-1,1)*32767).astype(np.int16).tobytes()
    subprocess.run(['ffmpeg','-v','error','-y','-f','s16le','-ar',str(SR),'-ac','1','-i','-','-c:a','aac','-b:a',br,p],input=b,check=True)
def vrms(a):
    f=a[:len(a)//480*480].reshape(-1,480); r=np.sqrt((f**2).mean(1)+1e-12)
    return np.sqrt((r[r>np.percentile(r,95)*0.1]**2).mean())
level(SRC,'audio/v2/v108.m4a'); chorus('audio/v2/v108.m4a','audio/v2/cls/v108.m4a')
# sections of the take: 0.68-4.91 opening phrase, 5.70-11.25 line 1 (half-line pause 9.22-9.37), 11.80-17.83 line 2 (pause 14.60-14.68)
P={'cuts4.json':11.62,'pada4.json':{'w':[3,2],'t':[9.27,14.64]},'segends4.json':{'c':11.5,'p':[9.3,14.66]},'trim2.json':[0.5,18.08]}
for f,v in P.items():
    d=json.load(open('audio/'+f)); d['108']=v
    json.dump({k:d[k] for k in sorted(d,key=int)},open('audio/'+f,'w'),separators=(',',':'))
new=dec('audio/v2/v108.m4a'); t2=P['trim2.json']; cut=P['cuts4.json']
seg=new[int(t2[0]*SR):int(t2[1]*SR)]
# all108: replace the last verse
A=json.load(open('audio/v2/all108.json')); a=dec('audio/v2/all108.m4a')
r=np.median([vrms(a[int(A[str(n)][0]*SR):int((A[str(n)][0]+A[str(n)][1])*SR)]) for n in range(100,108)])
s108=seg*(r/vrms(seg)); st=A['108'][0]
a=np.concatenate([a[:int(st*SR)],s108,np.zeros(int(0.6*SR),np.float32)])
A['108']=[round(st,3),round(len(s108)/SR,3),round(cut-t2[0],2)]
enc(a,'audio/v2/all108.m4a'); json.dump(A,open('audio/v2/all108.json','w'),separators=(',',':'))
# full3: replace piece v108:108, shift what follows
F=json.load(open('audio/full3.json')); full=dec('audio/full3.m4a'); ks=sorted(F,key=lambda k:F[k][0]); k='v108:108'
s0,d0,_=F[k]; old=full[int(s0*SR):int((s0+d0)*SR)]; nw=seg*(vrms(old)/vrms(seg)); pk=np.abs(nw).max()
if pk>0.89: nw*=0.89/pk
sh=len(nw)/SR-d0
full=np.concatenate([full[:int(s0*SR)],nw,full[int((s0+d0)*SR):]])
for q in ks:
    if F[q][0]>s0: F[q][0]=round(F[q][0]+sh,3)
F[k]=[s0,round(len(nw)/SR,3),round(cut-t2[0],2)]
enc(full,'audio/full3.m4a'); json.dump(F,open('audio/full3.json','w'),separators=(',',':'))
print('108 done; all108 %.1f min; full3 %.1f min (shift %+.2f s)'%(len(a)/SR/60,len(full)/SR/60,sh))
