# The same pages in other browsers: python3 tools/check-browsers.py firefox|webkit <out>. Firefox from conda-forge, WebKitGTK (the engine of Safari) from apt (webkit2gtk-driver, gstreamer1.0-libav, pulseaudio), selenium from pip.
import os,sys,time,subprocess,json,re
from selenium import webdriver
ME=os.path.dirname(os.path.abspath(__file__));B=sys.argv[1];O=sys.argv[2] if len(sys.argv)>2 else '/tmp/'+B;os.makedirs(O,exist_ok=True)
src=open(ME+'/check-wide.py').read();LOOK=re.search(r'LOOK="""(.*?)"""',src,re.S)[1].replace('\\\\','\\');PG=eval(re.search(r'\nPG=(\[.*?\])',src)[1]);JS=eval(re.search(r'\nJS=(\{.*?\})\n',src)[1])
def drv():
    if B=='firefox':
        from selenium.webdriver.firefox.options import Options;from selenium.webdriver.firefox.service import Service
        o=Options();o.add_argument('-headless');o.binary_location=os.environ.get('FF','/opt/ff/env/bin/FirefoxApp/firefox');o.set_preference('media.autoplay.default',0);return webdriver.Firefox(options=o,service=Service(os.environ.get('GECKO','/opt/ff/env/bin/geckodriver')))
    from selenium.webdriver.webkitgtk.options import Options;from selenium.webdriver.webkitgtk.service import Service
    o=Options();o.binary_location='/usr/lib/x86_64-linux-gnu/webkit2gtk-4.1/MiniBrowser';o.add_argument('--automation');o.add_argument('--autoplay-policy=allow');return webdriver.WebKitGTK(options=o,service=Service('/usr/bin/WebKitWebDriver'))
R=[]
for (w,h) in((500,900),(820,1100),(1280,900)):
  for l,who in(('en','daily.child'),('te','read.learn'),('hi','child')):
    d=drv();d.set_window_size(w,h);d.get('http://localhost:8765/index-dev.html');time.sleep(4);e=lambda j,*a:d.execute_script(j,*a);e("window.ER=[];window.addEventListener('error',e=>ER.push(e.message))")
    def see(n,more=()):
        time.sleep(.7);b=e('return ('+LOOK+')()')+e('const a=ER;ER=[];return a')+list(more);d.save_screenshot(f'{O}/{w}_{l}_{n}.png');R.append([w,l,who,n,b])
        if b:print(w,l,who,n,b)
    try:
        e(f"document.querySelector('#f94 [data-m86=\"fl:{l}\"]').click()");see('first')
        for z in who.split('.'):e(f"document.querySelector('#f94 [data-m86=\"fp99:{z}\"]').click()")
        e("document.querySelector('#f94 [data-m86=fc99]').click()");see('choices');e("document.querySelector('#f94 .go').click()");time.sleep(1.2)
        for p in PG:e("try{x56.shut()}catch(e){}try{x56.sec('')}catch(e){}OWNP=null;HMS='';LP='';view='home';(0,eval)(arguments[0]);scrollTo(0,0)",JS[p]);see(p)
        for i,t in enumerate(('lo','ks','ma','pl','op','sl')):e("x56.shut();x56.sec('');view='home';HT='today';S.tt68=arguments[0];S.tc70=arguments[1];render(1);scrollTo(0,140)",t,'rj hib'[i].strip() or '');see('title-'+t)
        e("act86.kq100('dhruva')");see('picture');e("x56.shut();act86.wh100()");see('people')
        # the real button, pressed as a finger would
        e("x56.shut();S.v88={cw:'only'};S.tt68='';S.fq94='daily';b669.sp().it.v={on:1,w:'m'};sv();x56.sec('');view='home';HT='today';render(1);u76.tap('data-m67','tb:me')");time.sleep(.6);x=d.find_element('css selector','.g89 .go90 .e');e("arguments[0].scrollIntoView({block:'center'})",x);time.sleep(.5);x.click();time.sleep(5)
        T=lambda:e("const a=document.querySelector('#pl86 .a');return a?a.textContent:'no player'");a=T();time.sleep(3);b=T();see('player',[] if a!=b and b!='no player' else [f'SOUND {a} > {b}'])
    except Exception as x:R.append([w,l,who,'?',[str(x)[:200]]]);print('STOP',w,l,str(x)[:200])
    d.quit()
json.dump(R,open(O+'/result.json','w'));print(B,'screens',len(R),'with a note',sum(1 for r in R if r[4]))
