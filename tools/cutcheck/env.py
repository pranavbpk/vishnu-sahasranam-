import json,subprocess,numpy as np,sys
A='audio/'
P=json.load(open(A+'pada.json'));E=json.load(open(A+'segends.json'));C=json.load(open(A+'cuts.json'))
SR=16000;FR=0.01
def env(f):
    raw=subprocess.run(['ffmpeg','-v','quiet','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout
    x=np.frombuffer(raw,np.float32);n=int(SR*FR);m=len(x)//n
    r=np.sqrt((x[:m*n].reshape(m,n)**2).mean(1)+1e-12);db=20*np.log10(r);return db-db.max(),len(x)/SR
def lvl(db,a,b):
    i,j=max(0,int(a/FR)),max(int(a/FR)+1,int(b/FR));return float(db[i:j].max())
def onset_after(db,t,th):  # first time >= t where level > th
    i=int(t/FR)
    while i<len(db) and db[i]<=th:i+=1
    return i*FR
def offset_before(db,t,th): # last time <= t where level > th (end of previous sound)
    i=int(t/FR)
    while i>0 and db[i]<=th:i-=1
    return (i+1)*FR
TH=-32
rows=[];bad=[]
src=sys.argv[1] if len(sys.argv)>1 else ''
for n in range(1,109):
    db,dur=env(A+src+'v%03d.m4a'%n);c=C[str(n)];e=E[str(n)];p=P[str(n)]
    ce=e['c'] if e['c']>=c and e['c']<c+0.5 else c
    pe=[(e['p'][k] if e['p'][k]>=p['t'][k] and e['p'][k]<p['t'][k]+0.5 else p['t'][k]) for k in (0,1)]
    # boundaries: (name, stop of earlier part, start of next part)
    for nm,stop,start in [('L1|L2',ce,c),('p1|p2',pe[0],p['t'][0]),('p3|p4',pe[1],p['t'][1])]:
        end_prev=offset_before(db,min(stop,start)+0.0,TH)   # where previous sound really ends (search back from earlier of the two)
        on_next=onset_after(db,max(start,0),TH)
        # stop clips if sound still going at stop: level in [stop-0.02, stop] > TH
        stopL=lvl(db,stop-0.03,stop); startL=lvl(db,start,start+0.03)
        # also: is there sound between start and stop window boundaries that belongs to next part before start?
        prev_end=offset_before(db,stop,TH); nxt_on=onset_after(db,start,TH)
        pre=lvl(db,start-0.04,start)
        r=dict(n=n,b=nm,stop=round(stop,2),start=round(start,2),stopdB=round(stopL,1),preStartdB=round(pre,1),gapAfterStop=round(nxt_on-stop,2),soundEnd=round(prev_end,2))
        rows.append(r)
        if stopL>TH: bad.append(('END CLIPPED',r))
        if pre>TH: bad.append(('START LATE (first sound cut)',r))
    tail=lvl(db,dur-0.12,dur)
    if tail>TH-3: bad.append(('FILE END still sounding',dict(n=n,taildB=round(tail,1))))
    head=lvl(db,0,0.05)
    if head>TH-3: bad.append(('FILE START sounding at 0',dict(n=n,headdB=round(head,1))))
json.dump(rows,open('/home/claude/segchk/rows%s.json'%src.strip('/'),'w'))
print(len(rows),'boundaries;',len(bad),'flags')
for b in bad:print(b)
