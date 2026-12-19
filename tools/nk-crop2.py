# 19 Dec 2026: the owner's five corrected posters. Coordinates are for a 1659 px wide view. Usage: python3 tools/nk-crop2.py <folder>
import sys
from PIL import Image
D=sys.argv[1].rstrip('/')+'/'
for n,f,b in [(7,'c616a48e',(112,348,1548,1726)),(5,'a81d2e15',(105,318,1555,1756)),(1,'d3f464b5',(88,345,1572,1724)),(33,'3b375e1c',(116,322,1547,1822)),(30,'80da48c4',(100,338,1560,1732))]:
    im=Image.open(D+f+'-image.jpg').convert('RGB');k=im.width/1659;c=im.crop(tuple(round(v*k) for v in b));h=round(1000*c.height/c.width)
    c.resize((1000,h),Image.LANCZOS).save(f'img/nk/v{n}b.webp',quality=76,method=6);print(n,im.size,h)
