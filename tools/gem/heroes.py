from gemlib import *
import json
from PIL import Image
U='/mnt/user-data/uploads/'
def area(img,zones,r=7):
    mk=np.zeros(img.shape[:2],np.uint8)
    for (a,b,c,d) in zones: mk[b:d,a:c]=255
    return cv2.inpaint(img,mk,r,cv2.INPAINT_TELEA)
def txt(img,zone,kind):
    a,b,c,d=zone; z=img[b:d,a:c]; h=cv2.cvtColor(z,cv2.COLOR_BGR2HSV)
    if kind=='bright': m=((h[:,:,2]>200)&(h[:,:,1]<110))
    else: m=(h[:,:,2]<150)
    mk=np.zeros(img.shape[:2],np.uint8); mk[b:d,a:c]=m.astype(np.uint8)*255
    mk=cv2.dilate(mk,np.ones((3,3),np.uint8),iterations=2)
    return cv2.inpaint(img,mk,5,cv2.INPAINT_TELEA)
S={
 'H':dict(f='6b4a6408-image.png',crop=(50,0,814,862),area=[(255,88,650,214),(118,240,236,290),(580,235,745,292),(606,756,730,786)],rib=(412,38,452,58),pct=(143,733,203,770,'bright'),
   card=(255,88,650,214),row=(120,240,745,290),pctR=(143,733,203,770),num=(600,757,728,785),plq=None,theme='dark'),
 'I':dict(f='f7fc0230-image.png',crop=(20,0,844,800),area=[(30,8,140,42),(730,8,845,42),(300,118,612,234),(168,258,298,312),(533,256,702,312),(668,702,812,730)],rib=(410,58,456,80),pct=(58,745,122,780,'dark'),
   card=(300,118,612,234),row=(172,260,700,310),pctR=(58,745,122,780),num=(668,702,812,730),plq=(25,808,425,866),theme='light',cf=(296,124,616,234)),
 'J':dict(f='a8711dac-image.png',crop=(20,0,844,800),area=[(30,8,140,42),(730,8,845,42),(300,118,600,234),(168,258,298,312),(533,256,702,312),(668,702,812,730)],rib=(410,58,456,80),pct=(58,745,122,780,'dark'),
   card=(300,118,600,234),row=(172,260,700,310),pctR=(58,745,122,780),num=(668,702,812,730),plq=(25,808,425,866),theme='light',cf=(296,123,604,234)),
 'K':dict(f='a1a3e9ff-image.png',crop=(20,0,844,800),area=[(30,8,140,42),(730,8,845,42),(300,118,600,234),(168,258,298,312),(533,256,702,312),(668,702,812,730)],rib=(410,245,456,266),pct=(58,745,122,780,'dark'),
   card=(300,118,600,234),row=(172,260,700,310),pctR=(58,745,122,780),num=(668,702,812,730),plq=(25,808,425,866),theme='light',cf=(296,123,604,234)),
 'L':dict(f='2065997a-image.png',crop=(100,0,764,720),area=[(318,96,575,196),(172,232,278,276),(543,230,702,282),(380,616,515,642),(540,676,668,700)],rib=(412,70,454,90),pct=(212,660,266,690,'bright'),
   card=(318,96,575,196),row=(175,234,700,280),pctR=(212,660,266,690),num=(540,676,668,700),plq=(172,730,430,810),theme='light',cf=(314,99,580,203)),
}
out={}
for k,s in S.items():
    im=cv2.imread(U+s['f'])
    im=area(im,s['area'])
    if s.get('cf'): flatfill(im,s['cf'],6)
    a,b,c,d=s['rib']; z=im[b-4:d+4,a-6:c+6]; hh=cv2.cvtColor(z,cv2.COLOR_BGR2HSV)
    m=(~isred(hh)).astype(np.uint8)*255
    # only letters: inside the pill rows/cols
    mk=np.zeros(im.shape[:2],np.uint8); mk[b:d,a:c]=m[4:4+(d-b),6:6+(c-a)]
    im=cv2.inpaint(im,cv2.dilate(mk,np.ones((3,3),np.uint8)),4,cv2.INPAINT_TELEA)
    p=s['pct']; im=txt(im,p[:4],p[4])
    x0,y0,x1,y1=s['crop']; hero=im[y0:y1,x0:x1]
    cv2.imwrite(f'hero{k}.png',hero)
    Image.open(f'hero{k}.png').save(f'/home/claude/repo/img/gem2/hero-{k.lower()}.webp','WEBP',quality=86,method=6)
    W,H=x1-x0,y1-y0
    def rel(r): return [round((r[0]-x0)/W*100,2),round((r[1]-y0)/W*100,2),round((r[2]-r[0])/W*100,2),round((r[3]-r[1])/W*100,2)]
    o=dict(ar=f'{W}/{H}',card=rel(s['card']),row=rel(s['row']),pct=rel(s['pctR']),num=rel(s['num']),rib=rel((s['rib'][0]-8,s['rib'][1]-6,s['rib'][2]+8,s['rib'][3]+6)),theme=s['theme'])
    if s['plq']:
        a,b,c,d=s['plq']; pl=cv2.imread(U+s['f'])[b:d,a:c]; m=fillholes(cv2.morphologyEx(keybg(pl,5),cv2.MORPH_OPEN,np.ones((3,3),np.uint8)))
        cv2.imwrite(f'plq{k}.png',rgba(pl,cv2.GaussianBlur(m,(3,3),0))); Image.open(f'plq{k}.png').save(f'/home/claude/repo/img/gem2/plaque-{k.lower()}.webp','WEBP',quality=88)
        o['plq']=round((c-a)/W*100,2)
    out[k]=o
json.dump(out,open('heroes.json','w')); print(json.dumps(out))
