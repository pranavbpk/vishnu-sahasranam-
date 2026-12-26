# Build 661: the same painting of the Lord in five skies from the hymns. usage: python3 tools/narayana-vedic.py tools/narayana-cut.png DIR   (DIR holds ds-*.png made by tools/deep-sky.c)
src_=open('tools/narayana-galaxy.py').read();exec(src_[:src_.index("for name,img,bg in")])
D=sys.argv[2]+'/ds-%s.png'
def sv(n,i,q=84):cv2.imwrite('img/home/%s.webp'%n,np.clip(i,0,255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,q])
rd=lambda n:cv2.imread(D%n).astype(np.float32)
d=np.hypot(X-600,Y-338);a=np.arctan2(Y-338,X-600)
R=lambda r:np.exp(-(d/r)**6)[...,None]
rays=(np.clip(np.cos(a*18)+.1,0,1)*.6+np.clip(np.cos(a*11+1),0,1)*.4)*np.exp(-d/200)
body=np.exp(-(((X-600)/215)**2+((Y-760)/330)**2))
H_={}
for n,gc,g0,rk,nr in [('padam','#ffe3a6',.50,.34,205),('aditya','#ffd98a',.0,.0,150),('megha','#cfe0ff',.42,.26,185)]:
    s=rd(n);g=np.clip(np.exp(-(d/290)**2)*g0+body*.30*(g0>0)+rays*rk,0,.95)[...,None];s=255-(255-s)*(1-g*hx(gc)/255)
    s=np.maximum(s,out*R(nr)+s*(1-R(nr)));H_[n]=s*(1-lord)+out*lord;sv('nar-deep-'+n,H_[n])
s=rd('ksheera');h=np.exp(-(d/165)**4)[...,None];tight=np.clip((lord-.35)/.5,0,1);s=s*(1-h*.75)+hx('#fff3c4')*h*.75;ring=np.exp(-((d-150)/2.4)**2)[...,None]*.8;s=s*(1-ring)+hx('#dca43a')*ring
# a soft shade on the water under the lotus
sh=np.exp(-(((X-600)/250)**2+((Y-1035)/26)**2))[...,None]*.35;s=s*(1-sh)+hx('#7fa3c0')*sh
H_['ksheera']=s*(1-tight)+out*tight;sv('nar-sky-ksheera',H_['ksheera'])
# the wheel: the galaxy turns by itself in the page, the Lord stands in front of it with His own light
g=np.clip(np.exp(-(d/260)**2)*.34+rays*.24+body*.12,0,.9)[...,None];w=np.clip(lord+R(195)*(1-lord),0,1);al_=w+(1-w)*g;c=(out*w+hx('#fff0d2')*(1-w)*g)/np.maximum(al_,1e-3)
cv2.imwrite('img/home/nar-deep-wheel.webp',np.dstack([np.clip(c,0,255),al_[...,0]*255]).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,84])
q=rd('wheel');m=np.clip(q.max(2)/255*1.15,0,1);cc=q/np.maximum(m,1e-3)[...,None]
from PIL import Image
Image.fromarray(np.dstack([np.clip(cc,0,255)[...,::-1],m*255]).astype(np.uint8),'RGBA').resize((800,800),Image.LANCZOS).save('img/home/gal-wheel.webp',quality=66,alpha_quality=55,method=6)
M=cv2.getRotationMatrix2D((500,500),0,1);S=1536*1.28/1200*1200/1000;th=np.radians(-10);A=np.float32([[np.cos(th),-np.sin(th)*.56],[np.sin(th),np.cos(th)*.56]])*1.55;T_=np.float32([600,440])-A@np.float32([500,500]);gw=cv2.warpAffine(q,np.hstack([A,T_[:,None]]),(W,H),flags=cv2.INTER_AREA)
H_['wheel']=np.clip(gw+8,0,255)*(1-al_)+c*al_
for n in ['padam','aditya','megha','wheel']:sv('sky-'+n,rd('calm-'+n),72)
for n in ['milky','nebula','night']:H_[n]=cv2.imread('img/home/nar-deep-%s.webp'%n).astype(np.float32)
for n,i in H_.items():sv('th-'+n,cv2.resize(i[120:720,60:1140],(504,280),interpolation=cv2.INTER_AREA),78)
s=np.vstack([np.hstack([cv2.resize(H_[n],(600,535)) for n in r]) for r in (['wheel','padam','aditya'],['megha','ksheera','milky'])]);cv2.imwrite(sys.argv[2]+'/nv.jpg',s)
