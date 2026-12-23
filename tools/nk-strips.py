# Build 633: the Nārāyaṇa Kavacham pictures that are four (or three) small paintings in one square become one wide strip.
from PIL import Image
def comp(n,parts):
    im=Image.open(f'img/nk/v{n}.webp').convert('RGB');W,H=im.size;H0=460;xs=[]
    for x0,x1,y0,y1 in parts:
        c=im.crop((int(x0*W),int(y0*H),int(x1*W),int(y1*H)));xs.append(c.resize((round(c.width*H0/c.height),H0),Image.LANCZOS))
    g=6;S=Image.new('RGB',(sum(c.width for c in xs)+g*(len(xs)-1),H0),(217,166,46));x=0
    for c in xs:S.paste(c,(x,0));x+=c.width+g
    S.save(f'img/nk/v{n}w.webp',quality=80,method=6);print(n,S.size)
comp(17,[(.09,.42,.03,.49),(.55,.93,.0,.49),(.07,.43,.53,.99),(.54,.97,.55,.99)])
comp(20,[(.02,.33,.0,.535),(.65,.97,.02,.525),(.28,.745,.545,.925)])
comp(21,[(.05,.385,.12,.5),(.63,.92,.12,.5),(.06,.39,.655,.99),(.61,.99,.655,.99)])
comp(22,[(.08,.37,.09,.5),(.62,.91,.09,.5),(.10,.37,.605,.99),(.62,.91,.605,.99)])
