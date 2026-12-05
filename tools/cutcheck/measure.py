import json
exec(open('tools/cutcheck/env.py').read().split('TH=-32')[0])
QT=-34
def runs(db,a,b):
    i0,i1=max(0,int(a/FR)),min(len(db),int(b/FR));out=[];i=i0
    while i<i1:
        if db[i]<QT:
            j=i
            while j<len(db) and db[j]<QT:j+=1
            k=i
            while k>0 and db[k-1]<QT:k-=1
            if j-k>=5:out.append((k*FR,j*FR))
            i=j
        else:i+=1
    return sorted(set(out))
res={};rep=[]
for n in range(1,109):
    db,dur=env(A+'v%03d.m4a'%n);c=C[str(n)];e=E[str(n)];p=P[str(n)]
    r={}
    for key,cur in [('c',c),('p0',p['t'][0]),('p1',p['t'][1])]:
        R=runs(db,cur-0.7,cur+0.7)
        if not R: rep.append((n,key,'NO PAUSE FOUND',cur));continue
        # prefer run containing cur, else nearest; tie -> longer
        def score(x):a,b=x;d=0 if a<=cur<=b else min(abs(cur-a),abs(cur-b));return (round(d,2),-(b-a))
        a,b=min(R,key=score);d=score((a,b))[0]
        gapl=b-a
        stop=min(a+0.10,b-0.14);stop=max(stop,a+0.02) if gapl>0.16 else a+min(0.03,gapl/3)
        start=max(a+0.02,b-0.08) if gapl>0.16 else a+gapl*0.5
        r[key]=(round(stop,2),round(start,2),round(a,2),round(b,2))
        if d>0.05 or gapl<0.12: rep.append((n,key,'check: moved %.2fs, pause %.2fs'%(d,gapl),cur,r[key]))
    res[n]=r
json.dump(res,open('newb.json','w'))
for x in rep:print(x)
