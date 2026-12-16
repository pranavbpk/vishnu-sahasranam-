import cv2, numpy as np
U='/mnt/user-data/uploads/'
def load(n): return cv2.imread(U+n+'-image.png')
def gcut(img,rect,it=6):
    m=np.zeros(img.shape[:2],np.uint8); b=np.zeros((1,65),np.float64); f=np.zeros((1,65),np.float64)
    cv2.grabCut(img,m,rect,b,f,it,cv2.GC_INIT_WITH_RECT)
    return np.where((m==1)|(m==3),255,0).astype(np.uint8)
def fillholes(m):
    h,w=m.shape; ff=m.copy(); mm=np.zeros((h+2,w+2),np.uint8)
    for (x,y) in [(0,0),(w-1,0),(0,h-1),(w-1,h-1)]:
        if ff[y,x]==0: cv2.floodFill(ff,mm,(x,y),128)
    return np.where(ff==128,0,255).astype(np.uint8)
def show(rgba,name,bg=(90,60,40)):
    a=rgba[:,:,3:4]/255.0; o=(rgba[:,:,:3]*a+np.array(bg)*(1-a)).astype(np.uint8); cv2.imwrite(name,o)
def clean(sub,zones,pred,dil=4,rad=6):
    mk=np.zeros(sub.shape[:2],np.uint8); hsv=cv2.cvtColor(sub,cv2.COLOR_BGR2HSV)
    for (a,b,c,d) in zones:
        z=pred(sub[b:d,a:c],hsv[b:d,a:c]); mk[b:d,a:c]=np.maximum(mk[b:d,a:c],z)
    mk=cv2.dilate(mk,np.ones((dil,dil),np.uint8),iterations=2)
    return cv2.inpaint(sub,mk,rad,cv2.INPAINT_TELEA)
dark=lambda s,h:((h[:,:,2]<200)|(h[:,:,1]>90)).astype(np.uint8)*255
isred=lambda h:(((h[:,:,0]<12)|(h[:,:,0]>165))&(h[:,:,1]>110))
def redfill(sub,zone):
    a,b,c,d=zone; z=sub[b:d,a:c]; h=cv2.cvtColor(z,cv2.COLOR_BGR2HSV); r=isred(h)
    for y in range(z.shape[0]):
        px=z[y][r[y]]
        if len(px): 
            med=np.median(px,axis=0); z[y][:]=np.where(r[y][:,None],z[y],med) if False else med
    sub[b:d,a:c]=cv2.GaussianBlur(z,(5,5),0)
def rgba(img,m): o=cv2.cvtColor(img,cv2.COLOR_BGR2BGRA); o[:,:,3]=m; return o
def keybg(sub,tol=7,seeds=None):
    h,w=sub.shape[:2]; mm=np.zeros((h+2,w+2),np.uint8); f=sub.copy()
    seeds=seeds or [(0,0),(w-1,0),(0,h-1),(w-1,h-1),(w//2,0),(w//2,h-1),(0,h//2),(w-1,h//2)]
    for s in seeds:
        if mm[s[1]+1,s[0]+1]==0:
            cv2.floodFill(f,mm,s,(0,0,0),(tol,)*3,(tol,)*3,cv2.FLOODFILL_MASK_ONLY|(255<<8)|4)
    bgm=mm[1:-1,1:-1]
    return 255-bgm
def rowfill(img,zone,ref_rows):
    a,b,c,d=zone
    top=img[b-1,a:c].astype(float); bot=img[d,a:c].astype(float)
    # use median color per edge for smooth cream
    for y in range(b,d):
        t=(y-b)/(d-b); img[y,a:c]=(np.median(img[b-2:b,a:c].reshape(-1,3),axis=0)*(1-t)+np.median(img[d:d+2,a:c].reshape(-1,3),axis=0)*t)
def colfill(img,zone):
    a,b,c,d=zone
    top=img[b-2:b,a:c].astype(float).mean(0); bot=img[d:d+2,a:c].astype(float).mean(0)
    top=cv2.GaussianBlur(top[None],(1,0) if False else (31,1),0)[0] if True else top
    bot=cv2.GaussianBlur(bot[None],(31,1),0)[0]
    for y in range(b,d):
        t=(y-b)/(d-b); img[y,a:c]=(top*(1-t)+bot*t)
def flatfill(img,zone,fe=10):
    a,b,c,d=zone; z=img[b:d,a:c].astype(float); g=z.mean(2)
    bg=np.median(z[g>=np.percentile(g,65)],axis=0)
    m=np.zeros(img.shape[:2],np.float32); m[b:d,a:c]=1
    m=cv2.GaussianBlur(m,(2*fe+1,2*fe+1),0); m[b+fe:d-fe,a+fe:c-fe]=1
    m=m[...,None]; img[:]=(img*(1-m)+bg*m).astype(np.uint8)
