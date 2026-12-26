#!/usr/bin/env python3
# Build 655: square pictures for the Home boxes, cut from the app's own paintings. (file, centre x, centre y, side as part of the shorter edge)
from PIL import Image
B={'st':('img/nk/v41.webp',.36,.36,.62),'pa':('art/sty/guru-scene.webp',.64,.5,1),'dp':('img/mean/v070.jpg',.5,.55,1),'sw':('art/g2-top.jpg',.52,.5,1),'sa':('img/tp3/p27.webp',.5,.5,1),
'ds':('img/nk/v3.webp',.42,.5,.95),'bk':('img/hc/c40.webp',.45,.45,.92),'ka':('img/story/narasimha.jpg',.47,.42,.86),'dd':('img/tp3/p0.webp',.8,.42,.8),'se':('img/story/shabari.jpg',.5,.5,.86),'jo':('img/story/dhruva.jpg',.55,.5,.9),
'ts':('img/hc/c32.webp',.42,.55,.75),'nm':('img/story/govinda.jpg',.62,.55,.8),'vs':('img/story/dhyanam.jpg',.5,.45,.95)}
for k,(f,x,y,s) in B.items():
    im=Image.open(f).convert('RGB');w,h=im.size;a=min(w,h)*s;l=max(0,min(w-a,w*x-a/2));t=max(0,min(h-a,h*y-a/2))
    im.crop((int(l),int(t),int(l+a),int(t+a))).resize((360,360),Image.LANCZOS).save('img/home/b-%s.webp'%k,quality=84)
