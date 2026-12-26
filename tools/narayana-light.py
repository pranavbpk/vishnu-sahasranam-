# Build 659: light, bright skies in Vedic colours. Only the sky changes; the Lord, His light and the lotus are the same painting.
# usage: python3 tools/narayana-light.py tools/narayana-cut.png   (writes img/home/nar-sky-*.webp)
src_=open('tools/narayana-galaxy.py').read();exec(src_[:src_.index("for name,img,bg in")])
def light(mid,top,low):
    # dark sky -> clear colour, galaxies and stars -> white-gold light; softer towards the bottom
    t=np.clip((lum-.10)/.62,0,1)**.8;v=np.clip(Y/float(H),0,1)[...,None]
    base=hx(top)*(1-v)+hx(mid)*v;r=base*(1-t)+hx('#fffaf0')*t
    # thin outline of the same colour around the Lord so that He stands clear
    keep=np.clip((lord-.35)/.5,0,1);o=out*keep+r*(1-keep)
    halo=np.exp(-(((X-600)/150)**2+((Y-338)/150)**2))[...,None]*(1-keep)*.55;o=o*(1-halo)+hx('#fff6cf')*halo
    return o
for n,(top,mid) in {'haldi':('#f6bf3f','#fbe08c'),'chandan':('#dcae74','#f3dcb4'),'kesari':('#f59a4a','#fccf97'),'padma':('#ee9bb4','#fbd3dd'),'tulasi':('#97c37c','#d6eabc'),'neela':('#7fbfe6','#cfe9f7')}.items():
    im=light(mid,top,mid);cv2.imwrite('img/home/nar-sky-%s.webp'%n,np.clip(im*(1-f)+hx('#fdf6e6')*f,0,255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,84])
