#!/usr/bin/env python3
# Build 655: Narayana of Kavacham verse 31 (img/nk/v31.webp) without the seated person and the galaxies, standing on a lotus.
# usage: narayana-hero.py cut.png   (cut.png = the Lord cut out, 1000 x 896 with alpha). Legs and lotus come from img/gem2/hero-v16.webp (right half mirrored).
import sys,cv2,numpy as np
cut=cv2.imread(sys.argv[1],-1).astype(np.float32);src=cv2.imread('img/nk/v31.webp').astype(np.float32)
W,H=1200,1070;DX,DY=100,178;S=1.3
al=cut[...,3]/255
# chakra: gold ring on a dark sky, taken by its light
l=src.max(2);r=np.zeros_like(al);r[184:222,280:384]=np.clip((l[184:222,280:384]-95)/90,0,1);ey,ex=np.mgrid[0:896,0:1000];q=((ex-332)/47.)**2+((ey-202)/14.)**2;src[184:222,280:384]=np.where((r[184:222,280:384]>0)[...,None]&(ey[184:222,280:384]<217)[...,None]&(np.abs(ex[184:222,280:384]-332)>9)[...,None],src[184:222,280:384]*.45+np.float32([40,165,225])*.55,src[184:222,280:384]);r*=np.clip((1.12-q)/.2,0,1)*(np.clip((q-.3)/.15,0,1));al=np.maximum(al,r)
yy=np.arange(896)[:,None];xx=np.arange(1000)[None,:]
mid=(xx>421)&(xx<581)
al=np.where(mid,al*np.clip((590-yy)/22,0,1),al)
# base: legs, lotus and pond
b=cv2.imread('img/gem2/hero-v16.webp')[200:945,250:950].astype(np.float32);cx=351
m=b.copy();k=np.minimum(2*cx-np.arange(cx),699);m[:,:cx]=b[:,k]
M=np.float32([[S,0,DX+500-cx*S],[0,S,DY+570-500*S]])
wb=lambda x:cv2.warpAffine(x,M,(W,H),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
def poly(ps):
    z=np.zeros(b.shape[:2],np.float32)
    for p in ps:cv2.fillPoly(z,[np.array(p,np.int32)],1.)
    return z
half_leg=[(cx,470),(392,470),(400,520),(411,560),(404,600),(396,632),(408,668),(cx,700)]
half_lot=[(cx,640),(395,640),(404,612),(432,602),(462,612),(466,640),(504,655),(496,690),(506,712),(478,738),(455,746),(cx,746)]
mir=lambda p:[(2*cx-x,y) for x,y in p]
fg=np.full(b.shape[:2],cv2.GC_BGD,np.uint8);z=poly([half_leg,half_lot,mir(half_leg),mir(half_lot)]);fg[cv2.dilate(z,np.ones((7,7)))>0]=3;fg[cv2.erode(z,np.ones((21,21)))>0]=1
u=m.astype(np.uint8);cv2.grabCut(u,fg,None,np.zeros((1,65)),np.zeros((1,65)),4,cv2.GC_INIT_WITH_MASK)
g=((fg==1)|(fg==3)).astype(np.uint8);g=cv2.morphologyEx(g,cv2.MORPH_CLOSE,np.ones((7,7)));g=cv2.GaussianBlur(g.astype(np.float32),(0,0),.9)
LA,LC=wb(g),wb(m)
LA*=np.clip((np.arange(H)[:,None]-(DY+556))/22,0,1)
pond=wb(m);hx=lambda s:np.array([int(s[i:i+2],16) for i in (5,3,1)],np.float32)
Y,X=np.mgrid[0:H,0:W].astype(np.float32);cxx,cyy=DX+500,DY+160
def hero(name,stops,ray,glow,pmix):
    t=Y/H;B=np.zeros((H,W,3),np.float32)
    for i in range(3):B[...,i]=np.interp(t,[s[0] for s in stops],[hx(s[1])[i] for s in stops])
    d=np.hypot(X-cxx,Y-cyy);a=np.arctan2(Y-cyy,X-cxx)
    rays=(np.clip(np.cos(a*18)+.15,0,1)*.6+np.clip(np.cos(a*11+1),0,1)*.4)*np.exp(-d/430)*np.clip(d/110,0,1)
    gl=np.exp(-(d/235)**2)*.95+np.exp(-(d/470)**2)*.45
    k=np.clip(gl+rays*ray,0,1)[...,None];B=B*(1-k)+hx(glow)*k
    ring=np.exp(-((d-150)/2.2)**2)*.75+np.exp(-((d-162)/1.3)**2)*.55;ring*=(Y<cyy+150);B=B*(1-ring[...,None])+hx('#d99c25')*ring[...,None]
    # pond: only its darker marks, so any colour of sky works
    pk=np.clip((Y-(DY+600))/90,0,1)*np.clip((H-Y)/60,0,1);pk*=np.clip((X-110)/170,0,1)*np.clip((1090-X)/170,0,1);pk=(pk*pmix)[...,None];mul=np.clip(pond/np.array([236,246,250],np.float32),0,1);mul=np.where(((Y<695)&(np.abs(X-cxx)<225))[...,None],1,mul);B=B*(1-pk)+(B*.25+hx('#fdf6e6')*.75)*mul*pk
    f=np.clip((Y-(H-70))/66,0,1)[...,None]
    out=B*(1-LA[...,None])+LC*LA[...,None]
    A=np.zeros((H,W),np.float32);C=np.zeros((H,W,3),np.float32);h2=min(896,H-DY);A[DY:DY+h2,DX:DX+1000]=al[:h2];C[DY:DY+h2,DX:DX+1000]=src[:h2]
    out=out*(1-A[...,None])+C*A[...,None]
    out=out*(1-f)+hx('#fdf6e6')*f
    cv2.imwrite('img/home/'+name+'.webp',np.clip(out,0,255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,88])
hero('nar-peacock',[(0,'#0f4a4c'),(.35,'#2f7a74'),(.62,'#c9d3a6'),(1,'#fdf6e6')],.7,'#ffe9a8',1)
hero('nar-ivory',[(0,'#f9e3ac'),(.45,'#fdeec8'),(1,'#fdf6e6')],.8,'#fff8e0',1)
hero('nar-sunrise',[(0,'#7a1f2b'),(.3,'#c2501f'),(.62,'#f5b75a'),(1,'#fdf6e6')],.7,'#ffe39a',1)
