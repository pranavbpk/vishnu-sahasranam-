# Nārāyaṇa Kavacham pictures: cut the painting out of the owner's posters (title above, scroll below, frame at the sides).
# Usage: python3 tools/nk-crop.py <folder with the 50 Gemini files>. Coordinates are for a 386x516 view of each poster.
import sys
from PIL import Image
D=sys.argv[1].rstrip('/')+'/Gemini_Generated_Image_'
G=[('98cdb7199655261e',[1]),('893e1e0ae1d8f357',range(4)),('f389c840550c5207',range(2)),('edfd495bcb25e4c4',range(5)),('043f56cbb065b619',range(5)),('0f4529a7a66e94be',range(10)),('3036c175f08d4db4',range(10)),('75bd2f7390f9679d',range(10)),('449c568dc7af3424',range(3))]
F=[D+g+(f' ({i})' if i else '')+'.jpeg' for g,r in G for i in r]   # in the order they were made
Y={0:(78,498),1:(100,380),2:(92,398),3:(88,386),4:(92,382),5:(86,397),6:(95,398),7:(86,398),8:(92,410),9:(88,396),10:(84,407),11:(86,402),12:(90,366),13:(86,404),14:(86,402),15:(86,397),16:(86,402),17:(88,402),18:(88,402),19:(103,383),20:(88,409),21:(88,405),22:(94,408),23:(94,395),24:(87,402),25:(84,405),26:(80,408),27:(86,385),28:(79,402),29:(92,383),30:(83,395),31:(94,390),32:(79,398),33:(83,396),34:(86,402),35:(96,396),36:(84,400),37:(88,388),38:(86,395),39:(85,395),40:(94,375),41:(86,392),42:(83,402)}
X={0:(14,372)}
sz=[]
for n,(a,b) in Y.items():
    im=Image.open(F[0] if n==0 else F[n+6]).convert('RGB');k=im.width/386
    l,r=X.get(n,(28,358));c=im.crop((round(l*k),round(a*k),round(r*k),round(b*k)));h=round(1000*c.height/c.width)
    c.resize((1000,h),Image.LANCZOS).save(f'img/nk/v{n}.webp',quality=76,method=6);sz.append(h)
print(sz)
