import json,sys
exec(open('tools/cutcheck/env.py').read().split('TH=-32')[0])
suf=sys.argv[1]
C=json.load(open(A+'cuts%s.json'%suf));E=json.load(open(A+'segends%s.json'%suf));P=json.load(open(A+'pada%s.json'%suf))
def mx(db,a,b):return float(db[max(0,int(a/FR)):max(int(a/FR)+1,int(b/FR))].max())
bad=[]
for n in range(1,109):
    db,dur=env(A+'v%03d.m4a'%n);s=str(n);c=C[s];e=E[s];p=P[s]
    ok=lambda y,x:(x-1.0<=y<x+0.5) if suf else (x<=y<x+0.5)
    ce=e['c'] if ok(e['c'],c) else c
    pe=[e['p'][k] if ok(e['p'][k],p['t'][k]) else p['t'][k] for k in (0,1)]
    for nm,stop,start in [('L1|L2',ce,c),('h1|h2 line1',pe[0],p['t'][0]),('h1|h2 line2',pe[1],p['t'][1])]:
        if mx(db,stop-0.03,stop+0.10)>-26 and (n,nm) not in [(19,'h1|h2 line2'),(36,'h1|h2 line2'),(92,'h1|h2 line1')]:bad.append((n,nm,'stop (+0.1 s lag) hits sound',round(stop,2),round(mx(db,stop-0.03,stop+0.10))))
        if mx(db,start-0.04,start)>-26 and (n,nm) not in [(19,'h1|h2 line2'),(36,'h1|h2 line2'),(92,'h1|h2 line1')]:bad.append((n,nm,'start in sound',round(start,2)))
print(suf or 'current',len(bad));[print(b) for b in bad]
