# pictures of build 674: Narayana 16:9 and square (from the Home picture), and a marigold garland drawn in code
from PIL import Image,ImageDraw,ImageFilter,ImageChops
import math,random
R=''
n=Image.open(R+'img/home/nar-deep-night.webp').convert('RGB')
n.crop((0,110,1200,785)).resize((960,540),Image.LANCZOS).save(R+'img/story/nar.webp',quality=84)
n.crop((330,130,870,670)).resize((320,320),Image.LANCZOS).save(R+'img/story/nar-s.webp',quality=86)
random.seed(7);Z=1200;G=Image.new('RGBA',(Z,Z),(0,0,0,0))
def mix(a,b,t):return tuple(int(a[i]+(b[i]-a[i])*t) for i in range(3))
def petal(L,W,c0,c1):
    p=Image.new('RGBA',(W*2,L*2),(0,0,0,0));d=ImageDraw.Draw(p)
    for k in range(24):
        t=k/23;w=W*(1-t*.72);l=L*(1-t*.6);d.ellipse((W-w/2,L*.08+t*L*.12,W+w/2,L*.08+t*L*.12+l),fill=mix(c0,c1,t)+(255,))
    return p
def flower(cx,cy,r,dark,lite):
    f=Image.new('RGBA',(Z,Z),(0,0,0,0))
    for ring in range(7):
        t=ring/6;rr=r*(1-.86*t);m=int(17-ring*1.6);L=int(r*(.52-.25*t));W=int(L*.62)
        for k in range(m):
            a=2*math.pi*(k+.5*(ring%2))/m+random.uniform(-.08,.08);sh=.5+.5*math.cos(a+math.pi*.75)
            b=mix(dark,lite,min(1,.12+.5*t+.3*sh));e=mix(dark,lite,min(1,.45+.45*t+.25*sh));p=petal(L,W,mix(b,(70,15,0),.28),e)
            q=p.rotate(-math.degrees(a)-90,resample=Image.BICUBIC,expand=True);x=cx+math.cos(a)*rr*.72;y=cy+math.sin(a)*rr*.72
            s=Image.new('RGBA',q.size,(60,10,0,0));s.putalpha(q.getchannel('A').point(lambda v:v*70//255));f.alpha_composite(s.filter(ImageFilter.GaussianBlur(5)),(int(x-q.width/2)+5,int(y-q.height/2)+8));f.alpha_composite(q,(int(x-q.width/2),int(y-q.height/2)))
    return f
def leaf(cx,cy,a,L):
    p=Image.new('RGBA',(L*2,L*2),(0,0,0,0));d=ImageDraw.Draw(p)
    for k in range(20):
        t=k/19;w=L*.42*(1-t*.8);d.ellipse((L-w/2,L*.0+t*10,L+w/2,L*1.0-t*14),fill=mix((22,74,34),(104,168,72),t)+(255,))
    d.line((L,14,L,L-6),fill=(190,220,140,255),width=4);p=p.rotate(-math.degrees(a)-90,resample=Image.BICUBIC);G.alpha_composite(p,(int(cx-L),int(cy-L)))
C=600;RR=375
for k in range(7):
    a=-math.pi/2+2*math.pi*(k+.5)/7;x=C+RR*math.cos(a);y=C+RR*math.sin(a)
    for da in(-.5,.5,0):leaf(x+math.cos(a)*30,y+math.sin(a)*30,a+da,190 if da==0 else 165)
    d=ImageDraw.Draw(G)
    for j in range(9):
        jx=x+math.cos(j*.7)*62+random.uniform(-8,8);jy=y+math.sin(j*.7)*62+random.uniform(-8,8);d.ellipse((jx-24,jy-24,jx+24,jy+24),fill=(214,208,190,255));d.ellipse((jx-20,jy-23,jx+18,jy+15),fill=(255,253,244,255))
for k in range(7):
    a=-math.pi/2+2*math.pi*k/7;G.alpha_composite(flower(C+RR*math.cos(a),C+RR*math.sin(a),168,*(((205,72,0),(255,158,22)) if k%2==0 else ((222,140,0),(255,222,60)))))
b=G.getbbox();G=G.crop(b);m=max(G.size);O=Image.new('RGBA',(m,m),(0,0,0,0));O.alpha_composite(G,((m-G.width)//2,(m-G.height)//2));O=O.resize((220,220),Image.LANCZOS);O.save(R+'art/sty/sym/mal.webp',quality=88)
S=Image.new('RGB',(1300,560),'#f6e6ee');S.paste(Image.open(R+'img/story/nar.webp').convert('RGB'),(5,5));S.paste(Image.open(R+'img/story/nar-s.webp').convert('RGB'),(970,5));S.paste(O,(970,335),O);o=O.resize((60,60),Image.LANCZOS);S.paste(o,(1210,340),o);S.save('/tmp/art.png')
