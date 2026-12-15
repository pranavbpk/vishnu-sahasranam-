from PIL import Image
import numpy as np, cv2
g=np.array(Image.open('/mnt/user-data/uploads/c4176e02-image.jpg').convert('RGB')).astype(np.float32)
X0,X1,Y0,Y1=60,1990,255,625
c=g[Y0:Y1,X0:X1].copy();H,W=c.shape[:2]
R,G,B=c[...,0],c[...,1],c[...,2]
yy=np.repeat(np.arange(H)[:,None]+Y0,W,1)
bg=np.median(g[320:340,110:140].reshape(-1,3),0);print('bg',bg)
d=np.sqrt(((c-bg)**2).sum(2))
# region masks
warm=(R>110)&(R-B>35)
# panel teal fill: seed inside panel
teal=((G>B-5)&(R<120)&(G>70)).astype(np.uint8)
n,lab=cv2.connectedComponents(teal,connectivity=4)
seed=lab[ (470-Y0), (1000-X0)];print('seed',seed)
panel=(lab==seed)
# cream keyed by floodfill from edges among near-bg pixels in middle band
near=(d<28).astype(np.uint8)
n2,lab2=cv2.connectedComponents(near,connectivity=4)
mid=(yy>=306)&(yy<549)
edge_ids=set(np.unique(lab2[(306-Y0):(549-Y0),0]))|set(np.unique(lab2[(306-Y0):(549-Y0),-1]))|set(np.unique(lab2[(306-Y0)+2,:]))
edge_ids-= {0}
creamreg=np.isin(lab2,list(edge_ids))
alpha=np.zeros((H,W),np.float32)
# middle band: everything except cream region
alpha[mid]=1
alpha[mid & creamreg]=np.clip((d[mid&creamreg]-8)/30,0,1)
# pockets of cream outside the panel
n4,lab4,st4,_=cv2.connectedComponentsWithStats((d<22).astype(np.uint8),connectivity=4)
for i in range(1,n4):
  x,y,w,h,ar=st4[i]
  if ar<120: continue
  cx=x+w/2+X0
  if 470<cx<1600: continue
  mm=(lab4==i)&mid
  alpha[mm]=np.minimum(alpha[mm],np.clip((d[mm]-8)/24,0,1))
# status bar shadow line
sl=(yy<318)&mid&~warm
alpha[sl]=np.minimum(alpha[sl],np.clip((d[sl]-10)/30,0,1)*0)+alpha[sl]*((d[sl]<40)&(~((G>B)&(R<120)))[sl] if False else 0)
# top band (status bar): warm only
top=yy<306
alpha[top & warm]=1
# bottom band (peacock): panel or warm-connected to above
bot=yy>=549
keep=(panel|warm).astype(np.uint8)
n3,lab3=cv2.connectedComponents(keep,connectivity=8)
ids=set(np.unique(lab3[(546-Y0):(549-Y0),:]))-{0}
conn=np.isin(lab3,list(ids))
alpha[bot & conn & (d>30)]=1
alpha[bot & panel]=1
# small cleanups: fill holes inside panel+frame in bottom band
m=(alpha>0.5).astype(np.uint8)*255
m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((3,3),np.uint8))
al2=alpha.copy();al2[bot]=(m[bot]>0)
alpha=cv2.GaussianBlur(al2,(0,0),0.7)
np.save('c2a.npy',alpha);np.save('c2c.npy',c)
o=np.dstack([c,alpha*255]).astype(np.uint8)
im=Image.fromarray(o,'RGBA');pv=Image.new('RGBA',im.size,(30,30,30,255));pv.alpha_composite(im);pv.convert('RGB').save('c2chk.png')
