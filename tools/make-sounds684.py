# Build 684: three soft sounds for Narayana time, made by us (no recording of anyone else). 96 s each, loop without a gap.
# Our own tanpura (Sa = 103.8 Hz) under: veena (plucked string), flute, temple bells with morning birds.
import subprocess,numpy as np
SR=32000;N=96*SR;rg=np.random.default_rng(84);B='audio/bell/'
def rd(f):
    return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32).astype(float)
def wr(n,x):
    x=x/np.abs(x).max()*.24
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-c:a','aac','-b:a','56k','-movflags','+faststart',B+n],input=x.astype(np.float32).tobytes(),check=True)
T=rd(B+'tanpura-soft.m4a')[:N];T=np.pad(T,(0,N-len(T)));SA=207.6
R={'S':1,'R':9/8,'G':5/4,'P':3/2,'D':5/3,'s':2,'r':9/4,'d':5/6,'p':3/4}   # Mohanam, a calm raga
def add(o,x,t):  # wraps round, so the loop has no gap
    i=(int(t*SR)+np.arange(len(x)))%N;np.add.at(o,i,x)
def room(o,g=.3):
    y=o.copy()
    for d,a in((.043,.5),(.071,.42),(.113,.36),(.167,.3),(.241,.24),(.353,.18),(.49,.12)):y+=g*a*np.roll(o,int(d*SR))
    return y
def pluck(f,d,a):
    n=int(d*SR);t=np.arange(n)/SR;x=np.zeros(n);vib=1+.0035*np.sin(2*np.pi*5*t)*np.clip(t-.25,0,1)
    ph=2*np.pi*f*np.cumsum(vib)/SR
    for k in range(1,15):x+=np.sin(k*ph*np.sqrt(1+.00006*k*k))*np.sin(np.pi*k*.13)/k**1.05*np.exp(-t*(.75+.33*k))
    x*=np.minimum(1,t/.004)*np.minimum(1,(d-t)/.1);return a*x
PH=['S R G','G P G','P D P G','R S','S d S','P D s','s D P','G R S','d p d S','G P D P','s r s D','P G R S']
def notes(gap,rest,seed):
    q=np.random.default_rng(seed);t=2.;out=[]
    while t<90:
        for n in PH[q.integers(len(PH))].split():out.append((n,t,gap*q.choice([1,1,1.5])));t+=out[-1][2]
        t+=rest+q.random()*1.6
    return out
v=np.zeros(N)
for n,t,d in notes(1.15,2.6,5):add(v,pluck(SA*R[n],4.5,.16),t)
wr('veena-soft.m4a',T*.8+room(v)*.62)
# flute: one breath glides through the notes of a phrase
f=np.zeros(N);q=np.random.default_rng(11);t=2.5
while t<86:
    P=PH[q.integers(len(PH))].split();ds=[q.choice([.9,1.2,1.7]) for _ in P];ds[-1]+=1.3;L=int(sum(ds)*SR);tt=np.arange(L)/SR
    fr=np.concatenate([np.full(int(d*SR)+1,SA*2*R[n]) for n,d in zip(P,ds)])[:L];w=int(.11*SR);fr=np.convolve(np.pad(fr,(w//2,w-w//2-1),'edge'),np.hanning(w)/np.hanning(w).sum(),'valid')[:L]
    fr=fr*(1+.005*np.sin(2*np.pi*4.8*tt)*np.clip(tt-.5,0,1));ph=2*np.pi*np.cumsum(fr)/SR
    e=np.minimum(1,tt/.22)*np.minimum(1,(tt[-1]-tt)/.6)*(.86+.14*np.sin(2*np.pi*.35*tt))
    nz=np.convolve(rg.normal(size=L),np.hanning(9)/4.5,'same')
    x=(np.sin(ph)+.26*np.sin(2*ph)+.09*np.sin(3*ph)+.03*np.sin(4*ph)+.018*nz)*e;add(f,.1*x,t);t+=sum(ds)+2.4+q.random()*2
wr('flute-soft.m4a',T*.75+room(f,.4)*.6)
# temple at dawn: a far bell now and then, a few birds
b=np.zeros(N);q=np.random.default_rng(3)
for t in (3,15,28,40,53,66,78):
    n=6*SR;tt=np.arange(n)/SR;x=sum(a*np.sin(2*np.pi*415.2*m*tt+i)*np.exp(-tt*dc) for i,(m,a,dc) in enumerate(((.5,.5,.5),(1,1,.7),(1.19,.35,1),(1.5,.3,1.2),(2,.35,1.6),(2.74,.14,2.4))));x*=np.minimum(1,tt/.012);add(b,.07*x,t+q.random()*2)
t=1.
while t<93:
    f0=q.uniform(2300,3600);k=q.integers(2,5);a=q.uniform(.006,.016)
    for j in range(k):
        d=q.uniform(.07,.16);n=int(d*SR);tt=np.arange(n)/SR;fr=f0*(1+q.uniform(-.12,.2)*tt/d);add(b,a*np.sin(2*np.pi*np.cumsum(fr)/SR)*np.sin(np.pi*tt/d)**2,t);t+=d+q.uniform(.04,.13)
    t+=q.uniform(1.2,4.5)
wr('dawn-soft.m4a',T*.8+room(b,.5)*.8)
