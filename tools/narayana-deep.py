# Build 660: the same painting of the Lord in the drawn deep skies. usage: python3 tools/narayana-deep.py tools/narayana-cut.png milky.png nebula.png calm-milky.png calm-nebula.png calm-night.png
src_=open('tools/narayana-galaxy.py').read();exec(src_[:src_.index("for name,img,bg in")])
P=[cv2.IMWRITE_WEBP_QUALITY,84];sv=lambda n,i,q=84:cv2.imwrite('img/home/%s.webp'%n,np.clip(i,0,255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,q])
d=np.hypot(X-600,(Y-338));a=np.arctan2(Y-338,X-600)
near=np.exp(-(d/215)**6)[...,None]                      # His own light from the painting stays around the crown
leg=np.exp(-(((X-600)/150)**2)**2)*np.clip((Y-330)/60,0,1)
for k,n in enumerate(['milky','nebula']):
    s=cv2.imread(sys.argv[2+k]).astype(np.float32)
    rays=(np.clip(np.cos(a*18)+.1,0,1)*.6+np.clip(np.cos(a*11+1),0,1)*.4)*np.exp(-d/210)*.42
    g=np.clip(np.exp(-(d/300)**2)*.62+np.exp(-(((X-600)/215)**2+((Y-760)/330)**2))*.30+rays,0,.95)[...,None]
    s=255-(255-s)*(1-g*hx('#ffd98a')/255)
    w=np.clip(lord+near*(1-lord),0,1);sv('nar-deep-'+n,s*(1-w)+out*w)
sv('nar-deep-night',out)                                 # the first galaxy painting without the fade into a flat colour
for k,n in enumerate(['milky','nebula','night']): sv('sky-'+n,cv2.imread(sys.argv[4+k]).astype(np.float32),72)
