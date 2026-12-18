#!/usr/bin/env python3
# Sounds between verses in Parayanam. All made here from sine waves and noise (no recordings used).
import numpy as np, subprocess, wave, os
SR=44100; OUT='audio/bell'; os.makedirs(OUT,exist_ok=True); rng=np.random.default_rng(7)
def t(d): return np.arange(int(SR*d))/SR
def modes(d,f0,ms,att=.002):
    x=t(d); y=np.zeros_like(x)
    for r,a,tau in ms:
        for det in (-.0007,.0009): y+=a*.5*np.sin(2*np.pi*f0*r*(1+det)*x+rng.uniform(0,6))*np.exp(-x/tau)
    return y*np.minimum(1,x/att)
def fade(y,f=.25): n=int(SR*f); y=y.copy(); y[-n:]*=np.linspace(1,0,n)**1.5; return y
def mix(parts,d):
    o=np.zeros(int(SR*d))
    for at,y in parts: i=int(at*SR); n=min(len(y),len(o)-i); o[i:i+n]+=y[:n]
    return o
small=[(1,1,.55),(2.02,.55,.4),(2.74,.45,.32),(3.76,.3,.22),(5.4,.22,.13),(6.8,.12,.08)]
big=[(.5,.6,1.6),(1,1,1.3),(1.19,.5,1.0),(1.5,.4,.8),(2.0,.55,.7),(2.66,.3,.45),(3.02,.2,.35),(4.1,.12,.2)]
S={}
S['ghanta']=(mix([(0,modes(1.6,1180,small)),(.19,.8*modes(1.5,1180,small)),(.38,.9*modes(1.3,1180,small))],1.75),-19)
S['temple']=(modes(2.5,330,big,.004),-18)
S['talam']=(mix([(0,modes(1.3,2350,[(1,1,.5),(1.006,.9,.5),(1.52,.5,.3),(2.31,.35,.18)])),(0,.18*rng.normal(size=int(SR*.03))*np.linspace(1,0,int(SR*.03)))],1.35),-23)
x=t(2.3); f=392*(1-.05*np.exp(-x/.12)); ph=2*np.pi*np.cumsum(f*(1+.003*np.sin(2*np.pi*5*x)*(x>.5)))/SR
env=np.minimum(1,x/.35)*np.minimum(1,(2.3-x)/.6)
S['shankh']=(env*(np.sin(ph)+.45*np.sin(2*ph)+.28*np.sin(3*ph)+.12*np.sin(4*ph)+.02*rng.normal(size=len(x))),-21)
# plucked string (Karplus-Strong), two notes a fifth apart
def pluck(fr,d):
    n=int(SR/fr); b=rng.uniform(-1,1,n); b=np.convolve(b,np.ones(6)/6,'same'); o=np.empty(int(SR*d))
    for i in range(len(o)): o[i]=b[i%n]; b[i%n]=.4985*(b[i%n]+b[(i+1)%n])
    return o
S['veena']=(mix([(0,pluck(207.65,1.6)),(.16,.8*pluck(311.13,1.4))],1.65),-19)
S['chime']=(mix([(0,modes(1.4,830.6,[(1,1,.6),(2.76,.3,.2),(5.4,.1,.08)],.004)),(.22,.8*modes(1.2,1244.5,[(1,1,.5),(2.76,.25,.16)],.004))],1.45),-22)
S['silence']=(np.zeros(int(SR*.15)),None)
for k,(y,lv) in S.items():
    if lv is not None: y=fade(y); y=y/np.max(np.abs(y)); r=np.sqrt(np.mean(y[:SR]**2)); y=np.clip(y*min(.8,10**(lv/20)/r),-1,1)
    w=wave.open('/tmp/b.wav','wb'); w.setparams((1,2,SR,0,'NONE','')); w.writeframes((y*32000).astype('<i2').tobytes()); w.close()
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/b.wav','-c:a','aac','-b:a','96k','-movflags','+faststart',f'{OUT}/{k}.m4a'],check=True)
    print(k,round(len(y)/SR,2),round(float(np.max(np.abs(y))),2))
