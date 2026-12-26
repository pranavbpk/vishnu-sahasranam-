# Build 656: Narayana of Kavacham verse 31 with the galaxies of the painting, without the seated person. usage: python3 tools/narayana-galaxy.py tools/narayana-cut.png
exec(open('tools/narayana-hero.py').read().split("def hero(")[0])
rng=np.random.default_rng(4)
orig=cv2.imread('img/nk/v31.webp').astype(np.float32)
orig[:14,:14]=orig[14:28,14:28];orig[:14,986:]=orig[14:28,972:986]   # small gold corner marks of the frame
# 1. the seated person out: fill, then warm light where he sat
man=np.zeros((896,1000),np.uint8);cv2.fillPoly(man,[np.array([[500,588],[545,610],[560,690],[600,720],[665,820],[672,896],[330,896],[338,815],[400,715],[440,690],[452,612]],np.int32)],255)
man=cv2.dilate(man,np.ones((13,13)))
sm=cv2.resize(orig,(500,448),interpolation=cv2.INTER_AREA).astype(np.uint8);ms=cv2.resize(man,(500,448),interpolation=cv2.INTER_NEAREST)
fill=cv2.inpaint(sm,ms,9,cv2.INPAINT_TELEA);fill=cv2.GaussianBlur(fill,(0,0),7);fill=cv2.resize(fill,(1000,896),interpolation=cv2.INTER_CUBIC).astype(np.float32)
# texture: the clouds from both sides, so the floor is not a smear
L=np.roll(orig,250,1);R=np.roll(orig,-250,1);xs=np.arange(1000)[None,:,None];tex=np.where(xs<500,L,R);wx=np.clip((xs-470)/60.,0,1);tex=L*(1-wx)+R*wx
low=np.clip((np.arange(896)[:,None,None]-770)/70.,0,1);fill=fill*(1-low*.75)+tex*low*.75
a=cv2.GaussianBlur(man.astype(np.float32)/255,(0,0),6)[...,None];o2=orig*(1-a)+fill*a
yy2,xx2=np.mgrid[0:896,0:1000].astype(np.float32);g2=(np.exp(-(((xx2-500)/150)**2+((yy2-740)/130)**2))*.72)[...,None];o2=o2*(1-g2)+hx('#ffe9a0')*g2
# 2. room above the crown and at the sides: the light runs on along its own rays into a night sky
Yc,Xc=Y-DY,X-DX
# sides: the sky itself widens gently towards the edge (nothing mirrored); the Lord is not touched
dl=np.maximum(270-Xc,0);dr=np.maximum(Xc-775,0);Xc=np.where(dl>0,270-(dl-100/370**2*dl**2),np.where(dr>0,775+(dr-100/325**2*dr**2),Xc));cx0,cy0=500.,160.

dx,dy=Xc-cx0,Yc-cy0;eps=1e-3
tx=np.where(dx>0,(997-cx0)/np.maximum(dx,eps),(3-cx0)/np.minimum(dx,-eps));ty=np.where(dy>0,(893-cy0)/np.maximum(dy,eps),(3-cy0)/np.minimum(dy,-eps));k=np.minimum(np.minimum(tx,ty),1.)
bx,by=cx0+dx*k,cy0+dy*k;out_d=np.hypot(Xc-bx,Yc-by)
soft=cv2.GaussianBlur(o2,(0,0),5);edge=cv2.remap(soft,bx.astype(np.float32),by.astype(np.float32),cv2.INTER_LINEAR)
mx=np.clip(np.where(Xc<3,6-Xc,np.where(Xc>996,1992-Xc,Xc)),0,999);my=np.clip(np.where(Yc<3,6-Yc,Yc),0,895);mirr=cv2.remap(o2,mx.astype(np.float32),my.astype(np.float32),cv2.INTER_LINEAR)
night=np.zeros((H,W,3),np.float32)+hx('#0f1230');n=cv2.GaussianBlur(rng.normal(0,1,(H//4+1,W//4+1)).astype(np.float32),(0,0),14);n=cv2.resize(n/n.std(),(W,H));night+=np.clip(n,-1,2)[...,None]*np.array([12,5,8],np.float32)
for _ in range(420):
    x,y=int(rng.integers(2,W-2)),int(rng.integers(2,H-2));cv2.circle(night,(x,y),1 if rng.random()<.85 else 2,[float(v) for v in rng.uniform(120,240)*np.array([1,.97,.92])],-1,cv2.LINE_AA)
night=cv2.GaussianBlur(night,(0,0),.6)
side=(np.abs(Xc-cx0)>300)
m1=np.exp(-out_d/95)[...,None]
ext=edge*m1+night*(1-m1)
tw=np.clip((np.abs(Xc-cx0)-230)/120,0,1)[...,None]*np.clip(1-out_d/150,0,1)[...,None];mt=np.clip((45-out_d)/45,0,1)[...,None]*.6*tw;ext=ext*(1-mt)+mirr*mt
ins=((Xc>=3)&(Xc<=996)&(Yc>=3)).astype(np.float32);full=cv2.remap(o2,np.clip(Xc,0,999).astype(np.float32),np.clip(Yc,0,895).astype(np.float32),cv2.INTER_CUBIC)
wi=np.clip((Yc-3)/22,0,1)[...,None]
B=full*wi+ext*(1-wi)
# 3. legs and lotus, then the painting's own upper part as it is
out=B*(1-LA[...,None])+LC*LA[...,None]
A=np.zeros((H,W),np.float32);C=np.zeros((H,W,3),np.float32);h2=min(896,H-DY);A[DY:DY+h2,DX:DX+1000]=al[:h2];C[DY:DY+h2,DX:DX+1000]=src[:h2]
# only below the waist: above it the painting is untouched
A*=np.clip((np.arange(H)[:,None]-(DY+470))/30,0,1)
out=out*(1-A[...,None])+C*A[...,None]
f=np.clip((Y-(H-78))/74,0,1)[...,None]
# colours of the sky (build 658): the Lord, the lotus and the light keep their own colours
lord=np.clip(cv2.GaussianBlur(np.maximum(cv2.dilate(np.where(np.pad(al,((DY,0),(DX,W-DX-1000)))[:H]>.5,1,0).astype(np.float32),np.ones((5,5))),LA),(0,0),4),0,1)[...,None]
lum=(out@np.array([.114,.587,.299],np.float32))[...,None]/255
def sky(dark,mid):
    t=np.clip(lum/.55,0,1);ramp=hx(dark)*(1-t)+hx(mid)*t;w=(1-lord)*np.clip((.72-lum)/.45,0,1);return out*(1-w)+ramp*w
for name,img,bg in [('',out,'#fdf6e6'),('-maroon',sky('#1c0710','#a4515a'),'#fdf6e6'),('-saffron',sky('#2b1108','#c07a45'),'#fdf6e6'),('-night',out,'#0d0f2b')]:
    cv2.imwrite('img/home/nar-galaxy%s.webp'%name,np.clip(img*(1-f)+hx(bg)*f,0,255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,86])
