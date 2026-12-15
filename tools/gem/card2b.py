from PIL import Image
import numpy as np, cv2
a=np.load('c2a.npy');c=np.load('c2c.npy');X0,Y0=60,255
img=c.copy();rng=np.random.default_rng(2)
def interp(x0,x1,y0,y1,k=4,grain=1.1):
  x0-=X0;x1-=X0;y0-=Y0;y1-=Y0
  src=img.copy()
  for y in range(y0,y1):
    L=src[y,x0-k:x0].mean(0);R=src[y,x1:x1+k].mean(0);t=np.linspace(0,1,x1-x0)[:,None];img[y,x0:x1]=L*(1-t)+R*t
  blk=cv2.GaussianBlur(img,(0,0),1.4);img[y0-2:y1+2,x0:x1]=blk[y0-2:y1+2,x0:x1]
  img[y0:y1,x0:x1]+=rng.normal(0,grain,(y1-y0,x1-x0,1))
import sys
interp(668,1098,418,500)
interp(1110,1455,398,538)
interp(985,1125,312,364,k=3,grain=.8)
o=np.dstack([np.clip(img,0,255),a*255]).astype(np.uint8)
ys=np.where(a.max(1)>0.3)[0];o=o[ys[0]:ys[-1]+1]
xs=np.where(a.max(0)>0.3)[0];o=o[:,xs[0]:xs[-1]+1]
print('offset',xs[0]+X0,ys[0]+Y0,o.shape)
Image.fromarray(o,'RGBA').save('card2.png')
im=Image.fromarray(o,'RGBA');pv=Image.new('RGBA',im.size,(240,235,222,255));pv.alpha_composite(im);pv.convert('RGB').save('c2chk.png')
