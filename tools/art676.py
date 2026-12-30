#!/usr/bin/env python3
# Build 676: a calm river sound (made here from filtered noise, no recording) for Narayana time. 96 s, loops without a join.
import numpy as np,subprocess,sys
from scipy.signal import butter,sosfilt
sr=32000;n=96*sr;x=4*sr;r=np.random.default_rng(108)
def lay(lo,hi,sl,am):
    w=r.standard_normal(n+x);y=sosfilt(butter(2,[lo,hi],'band',fs=sr,output='sos'),w);y/=y.std()
    k=np.interp(np.arange(n+x),np.linspace(0,n+x,int(96*sl)+2),r.uniform(.55,1,int(96*sl)+2));y*=k
    f=np.linspace(0,1,x);y[:x]=y[:x]*np.sqrt(f)+y[n:n+x]*np.sqrt(1-f);return y[:n]*am
y=lay(90,420,.25,.9)+lay(400,1100,.6,.42)+lay(1100,2600,1.4,.13)
# small drops of water
for t in r.uniform(0,95.5,210):
    f=r.uniform(480,1250);L=int(sr*r.uniform(.05,.12));u=np.arange(L)/sr;i=int(t*sr);y[i:i+L]+=np.sin(2*np.pi*(f*u+f*2.2*u*u))*np.exp(-u*42)*r.uniform(.05,.3)
y=y/np.abs(y).max()*.42
p=subprocess.Popen(['ffmpeg','-y','-v','error','-f','s16le','-ar',str(sr),'-ac','1','-i','-','-c:a','aac','-b:a','48k',sys.argv[1]],stdin=subprocess.PIPE);p.communicate((y*32767).astype('<i2').tobytes())
