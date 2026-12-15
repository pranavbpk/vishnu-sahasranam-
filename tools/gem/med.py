from PIL import Image
import numpy as np, cv2
def proc(src,box,erase,out,size=900):
  g=np.array(Image.open(src).convert('RGB').crop(box)).astype(np.float32)
  H,W=g.shape[:2]
  hsv=cv2.cvtColor(g.astype(np.uint8),cv2.COLOR_RGB2HSV)
  lum=g.mean(2)
  fg=((hsv[...,1]>55)|(lum<150)).astype(np.uint8)
  fg=cv2.morphologyEx(fg,cv2.MORPH_OPEN,np.ones((3,3),np.uint8))
  n,lab,st,_=cv2.connectedComponentsWithStats(fg,8)
  big=1+np.argmax(st[1:,4]);m=(lab==big).astype(np.uint8)
  m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((9,9),np.uint8))
  cs,_=cv2.findContours(m,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE)
  sil=np.zeros((H,W),np.uint8);cv2.drawContours(sil,[max(cs,key=cv2.contourArea)],-1,255,-1)
  a=cv2.GaussianBlur(sil.astype(np.float32)/255,(0,0),1.0)
  img=g.astype(np.uint8)
  for (x0,y0,x1,y1,kind) in erase:
    x0-=box[0];x1-=box[0];y0-=box[1];y1-=box[1]
    sub=img[y0:y1,x0:x1].astype(np.float32);l=sub.mean(2)
    mm=(l<125) if kind=='dark' else ((l>100)&(sub[...,0]>sub[...,2]+10))
    mm=cv2.dilate(mm.astype(np.uint8)*255,np.ones((7,7),np.uint8))
    fm=np.zeros((H,W),np.uint8);fm[y0:y1,x0:x1]=mm
    f=img.astype(np.float32);k=(1-fm.astype(np.float32)/255)
    num=cv2.GaussianBlur(f*k[...,None],(0,0),7);den=cv2.GaussianBlur(k,(0,0),7)[...,None]
    fill=num/np.maximum(den,1e-3)
    w=cv2.GaussianBlur(fm.astype(np.float32)/255,(0,0),1.5)[...,None]
    f=f*(1-w)+fill*w
    img=np.clip(f+np.random.default_rng(3).normal(0,1.0,f.shape)*w,0,255).astype(np.uint8)
  o=np.dstack([img,a*255]).astype(np.uint8)
  ys,xs=np.nonzero(a>0.05);o=o[ys.min():ys.max()+1,xs.min():xs.max()+1]
  im=Image.fromarray(o,'RGBA');H2,W2=o.shape[:2];s=size/max(W2,H2);im=im.resize((round(W2*s),round(H2*s)),Image.LANCZOS)
  im.save(out+'.webp',quality=86,method=6);im.save(out+'.png')
  pv=Image.new('RGBA',im.size,(40,90,90,255));pv.alpha_composite(im);pv.convert('RGB').resize((im.width//2,im.height//2)).save(out+'_chk.png')
  print(out,im.size,'crop origin',box[0]+xs.min(),box[1]+ys.min(),'scale',s)
P='/mnt/user-data/uploads/'
proc(P+'5e3cd67d-image.jpg',(150,150,1900,1860),[(925,1555,1125,1630,'light'),(800,1670,1245,1755,'light')],'med_pk')
proc(P+'3b8716c0-image.jpg',(250,110,920,795),[(445,699,775,759,'dark')],'med_ck')
proc(P+'3b8716c0-image.jpg',(1330,110,2010,790),[(1480,650,1950,780,'dark')],'med_lt')
