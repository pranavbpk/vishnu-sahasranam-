import cv2,numpy as np,sys
I='/home/claude/repo/img/gem2/'
# name: source, list of mask rects (x0,y0,x1,y1) in file px, polygons, protect crown ellipses
J={
 'f16':('f15',[(30,0,1150,212),(30,200,470,250),(700,200,1150,250)],[(250,246,236)]*3,14),
 'g16':('g15',[(135,25,1060,232)],None,14),
 'r16':('r15',[(80,0,1100,185)],[(17,62,92),(32,96,108),(17,70,92)],16),
 'v16':('v15',[(95,12,1105,232)],None,14),
 'k16':('k14',[(0,0,1200,448),(540,440,680,468)],[(226,122,38),(240,150,52),(226,122,38)],16),
}
for o,(src,rs,tc,sg) in J.items():
    im=cv2.imread(I+f'hero-{src}.webp');h,w=im.shape[:2]
    m=np.zeros((h,w),np.uint8)
    for a in rs: m[a[1]:a[3],a[0]:a[2]]=255
    s=8;sm=cv2.resize(im,(w//s,h//s),interpolation=cv2.INTER_AREA);mm=cv2.resize(m,(w//s,h//s),interpolation=cv2.INTER_NEAREST);mm=cv2.dilate(mm,np.ones((3,3),np.uint8))
    if tc is not None:
        c=np.array(tc,np.float32)[:,::-1];xs=np.linspace(0,2,sm.shape[1]);row=np.stack([np.interp(xs,[0,1,2],c[:,j]) for j in range(3)],1);sm[0]=row.astype(np.uint8);mm[0]=0
    # smooth harmonic fill: repeated blur with the outside fixed (no streaks)
    f=sm.astype(np.float32);k=mm>0;f[k]=cv2.inpaint(sm,mm,3,cv2.INPAINT_NS)[k]
    for _ in range(4000):
        g=cv2.blur(f,(3,3),borderType=cv2.BORDER_REFLECT);f[k]=g[k]
    big=cv2.resize(f,(w,h),interpolation=cv2.INTER_CUBIC)
    rng=np.random.default_rng(1);big+=cv2.GaussianBlur(rng.normal(0,5,(h,w,1)).astype(np.float32),(0,0),1.1)[...,None] if big.ndim==3 else 0
    al=cv2.GaussianBlur(m,(0,0),sg).astype(np.float32)/255;al=np.maximum(al,(m>0)*1.0)[...,None]
    out=np.clip(im*(1-al)+big*al,0,255).astype(np.uint8)
    cv2.imwrite(I+f'hero-{o}.webp',out,[cv2.IMWRITE_WEBP_QUALITY,86]);cv2.imwrite(f'a/{o}.png',cv2.resize(out,(600,int(h*600/w))))
