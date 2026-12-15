from PIL import Image
import numpy as np, cv2
c=np.array(Image.open('/mnt/user-data/uploads/506e8866-image.jpg').convert('RGB')).astype(np.float32)
d=np.sqrt(((c-255)**2).sum(2));a=np.clip((d-14)/40,0,1)
R,G,B=c[...,0],c[...,1],c[...,2];H,W=a.shape
xx=np.repeat(np.arange(W)[None],H,0)
warm=((R>G-5)&(R>B+25)&(a>0.05)).astype(np.uint8)
warm=cv2.morphologyEx(warm,cv2.MORPH_CLOSE,np.ones((5,5),np.uint8))
n,lab=cv2.connectedComponents(warm,connectivity=8)
fid=lab[730,1600];print('fid',fid)
fb=(lab==fid);fbd=cv2.dilate(fb.astype(np.uint8),np.ones((7,7),np.uint8))>0
fl=(xx<1330)|((xx>=1330)&fbd)
feather=(xx>=1330)&~fbd
def save(mask,name):
  al=(a*mask).astype(np.float32)
  rgb=np.clip((c-(1-al[...,None])*255)/np.maximum(al[...,None],0.03),0,255)
  o=np.dstack([rgb,al*255]).astype(np.uint8)
  ys,xs=np.nonzero(al>0.1);o=o[ys.min():ys.max()+1,xs.min():xs.max()+1]
  im=Image.fromarray(o,'RGBA');print(name,im.size);im.save(name+'.png');return im
a1=save(fl,'flute');b1=save(feather,'feather')
o=Image.new('RGBA',(a1.width+b1.width+20,max(a1.height,b1.height)),(30,60,60,255));o.alpha_composite(a1,(0,0));o.alpha_composite(b1,(a1.width+20,0));o.convert('RGB').resize((o.width//3,o.height//3)).save('fl.png')
