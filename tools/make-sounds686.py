# Build 686: sounds behind chanting, all made by us. Sa = 103.8 Hz (the owner's voice). 96 s, loop without a gap.
# bg/<name>-1|2|3.m4a = soft, medium, stronger (an iPhone does not let a web page change the loudness, so each strength is a file).
# New: murali (a low bamboo flute, slow phrases, over the tanpura), ksheera (slow waves of the milk ocean, over the tanpura). quiet = no sound, keeps the list going when the phone is locked.
import subprocess,numpy as np,os
SR=32000;N=96*SR;B='audio/bell/';O=B+'bg/';os.makedirs(O,exist_ok=True);rg=np.random.default_rng(86);SA=207.6
def rd(f):
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32).astype(float)[:N];return np.pad(x,(0,N-len(x)))
def enc(p,x,b='48k'):subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-c:a','aac','-b:a',b,'-movflags','+faststart',p],input=np.clip(x,-.98,.98).astype(np.float32).tobytes(),check=True)
def rms(x):return np.sqrt(np.mean(x*x))
def add(o,x,t):i=(int(t*SR)+np.arange(len(x)))%N;np.add.at(o,i,x)
def room(o,g=.34):
    y=o.copy()
    for d,a in((.041,.5),(.073,.44),(.117,.38),(.173,.32),(.251,.27),(.367,.21),(.511,.15),(.73,.1)):y+=g*a*np.roll(o,int(d*SR))
    return y
T=rd(B+'tanpura-soft.m4a');T/=rms(T)
# murali: low octave, raga Yamuna Kalyani-like (S R G M' P D N with a touch of M), every note reached by a slow glide
R={'S':1,'R':9/8,'G':5/4,'m':4/3,'M':45/32,'P':3/2,'D':5/3,'N':15/8,'s':2,'r':9/4,'g':5/2,'n':15/16,'d':5/6,'p':3/4}
PH=['p d S','S R G','G R S','G M P','P D P','P M G R','G m G R S','n R S','P D N s','s N D P','D P M G','R G R S','G P D P','S n d p','p S R G']
f=np.zeros(N);q=np.random.default_rng(21);t=3.;last=''
while t<84:
    k=PH[q.integers(len(PH))]
    if k==last:continue
    last=k;P=k.split();ds=[float(q.choice([1.1,1.5,2.0])) for _ in P];ds[-1]+=1.9;L=int(sum(ds)*SR);tt=np.arange(L)/SR
    lf=np.concatenate([np.full(int(d*SR)+1,np.log2(SA*R[n])) for n,d in zip(P,ds)])[:L];w=int(.19*SR);lf=np.convolve(np.pad(lf,(w//2,w-w//2-1),'edge'),np.hanning(w)/np.hanning(w).sum(),'valid')[:L]
    fr=2**(lf+.0055*np.sin(2*np.pi*4.6*tt)*np.clip((tt-.7)/1.2,0,1));ph=2*np.pi*np.cumsum(fr)/SR
    e=np.minimum(1,tt/.3)*np.minimum(1,(tt[-1]-tt)/.9)*(.84+.16*np.sin(2*np.pi*.31*tt+1));
    nz=rg.normal(size=L);nz=np.convolve(nz,np.hanning(7)/3.5,'same')-np.convolve(nz,np.hanning(41)/20.5,'same')
    x=np.sin(ph)+.34*np.sin(2*ph+.3)+.13*np.sin(3*ph)+.05*np.sin(4*ph)+.02*np.sin(5*ph)
    add(f,e*(x*.8+nz*.055*(.6+.4*np.sin(ph))),t);t+=L/SR+1.8+q.random()*2.2
f=room(f);murali=T*.75+f/rms(f)*1.05
# ksheera: two slow swells of soft noise, never the same length, wrapped so that the loop is even
def swell(lo,hi,per,ph,seed):
    z=np.random.default_rng(seed).normal(size=N);F=np.fft.rfft(z);h=np.fft.rfftfreq(N,1/SR);F*=np.exp(-.5*((np.log(h+1)-np.log((lo*hi)**.5))/(np.log(hi/lo)/2.2))**2);z=np.fft.irfft(F,N);tt=np.arange(N)/SR;a=np.clip(np.sin(2*np.pi*tt/per+ph),-.35,1)+.35;return z/rms(z)*a**1.6
sea=swell(90,700,96/9,0,1)+.6*swell(250,1900,96/7,2.1,2)+.35*swell(60,240,96/5,4,3);sea/=rms(sea);ksheera=T*.7+sea*.75
S={'tan':T,'flute':rd(B+'flute-soft.m4a'),'veena':rd(B+'veena-soft.m4a'),'dawn':rd(B+'dawn-soft.m4a'),'river':rd(B+'kaveri.m4a'),'murali':murali,'ksheera':ksheera}
for k,x in S.items():
    x=x/rms(x)
    for i,db in enumerate((-37,-30,-23),1):
        y=x*10**(db/20);p=np.abs(y).max();enc(O+f'{k}-{i}.m4a',y/p*.9 if p>.9 else y)
enc(B+'quiet.m4a',rg.normal(size=60*SR)*1e-4,'24k')
