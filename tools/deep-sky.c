// Build 660: realistic deep-sky pictures, drawn from scratch (no photographs). gcc -O3 -march=native -ffast-math deep-sky.c -o deep-sky -lm
// deep-sky mode w h seed tile out.raw   mode: milky | nebula | calm-milky | calm-nebula | calm-night | wheel | padam | aditya | megha | ksheera | calm-padam | calm-aditya | calm-megha | calm-wheel (build 661)   (rgb24)
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>
#include <stdint.h>
static int W,H,TILE;static float*WG;static float*B;static uint32_t sd;
static float rnd(){sd^=sd<<13;sd^=sd>>17;sd^=sd<<5;return (sd&0xffffff)/16777216.f;}
static uint32_t hs(int x,int y,int s){uint32_t h=x*374761393u+y*668265263u+s*2147483647u;h=(h^(h>>13))*1274126177u;return h^(h>>16);}
static float vn(float x,float y,int s,int py){int X=floorf(x),Y=floorf(y);float fx=x-X,fy=y-Y;fx=fx*fx*fx*(fx*(fx*6-15)+10);fy=fy*fy*fy*(fy*(fy*6-15)+10);
 int Y1=Y+1;if(py){Y=((Y%py)+py)%py;Y1=((Y1%py)+py)%py;}
 #define G(a,b) ((hs(a,b,s)&0xffff)/65535.f)
 float a=G(X,Y),b=G(X+1,Y),c=G(X,Y1),d=G(X+1,Y1);return a+(b-a)*fx+(c-a+(a-b-c+d)*fx)*fy;}
static float fbm(float x,float y,int o,int s,int py){float v=0,a=.5,t=0;for(int i=0;i<o;i++){v+=a*vn(x,y,s+i*17,py);t+=a;a*=.52;x*=2;y*=2;py*=2;}return v/t;}
static float rdg(float x,float y,int o,int s,int py){float v=0,a=.5,t=0;for(int i=0;i<o;i++){float n=1-fabsf(2*vn(x,y,s+i*31,py)-1);v+=a*n*n;t+=a;a*=.55;x*=2;y*=2;py*=2;}return v/t;}
static float ss(float a,float b,float x){x=(x-a)/(b-a);x=x<0?0:x>1?1:x;return x*x*(3-2*x);}
static void add(int x,int y,float r,float g,float b){if(TILE)y=((y%H)+H)%H;if(x<0||y<0||x>=W||y>=H)return;float*p=B+3*(y*W+x);p[0]+=r;p[1]+=g;p[2]+=b;}
static void star(float x,float y,float I,float t,int sp){float r=1,g=.96,b=.9;if(t<.35){r=.72;g=.84;b=1.1;}else if(t<.7){r=.98;g=.98;b=1.03;}else if(t<.9){r=1.05;g=.9;b=.68;}else{r=1.08;g=.72;b=.5;}
 float s=.55+.28*sqrtf(I);int R=ceilf(s*4)+1;for(int j=-R;j<=R;j++)for(int i=-R;i<=R;i++){float dx=(int)x+i-x,dy=(int)y+j-y,d=dx*dx+dy*dy,k=I*expf(-d/(2*s*s))+I*.05/(1+d*.35)*ss(R*R,0,d);add((int)x+i,(int)y+j,r*k,g*k,b*k);}
 if(sp){int L=9+I*7;for(int i=-L;i<=L;i++){float k=I*.33*powf(1-fabsf(i)/(float)(L+1),2.4f);add(x+i,y,r*k,g*k,b*k);add(x,y+i,r*k,g*k,b*k);}
  int Q=16+I*5;for(int j=-Q;j<=Q;j++)for(int i=-Q;i<=Q;i++){float d=sqrtf(i*i+j*j)/Q;if(d<1){float k=I*.05*(1-d)*(1-d);add(x+i,y+j,r*k,g*k,b*k);}}}}
static void galaxy(float cx,float cy,float R,float inc,float pa,float wind,int arms,float gain,int s){ // log spiral, dust lanes inside the arms, pink birth clouds, yellow core
 float ca=cosf(pa),sa=sinf(pa),ci=cosf(inc);int M=R*1.75;for(int y=cy-M;y<cy+M;y++)for(int x=cx-M;x<cx+M;x++){if(x<0||x>=W||(!TILE&&(y<0||y>=H)))continue;float r=0,g=0,b=0;
  for(int q=0;q<4;q++){float dx=x+(q&1)*.5f-cx,dy=y+(q>>1)*.5f-cy,u=(dx*ca+dy*sa)/R,v0=(-dx*sa+dy*ca)/R,v=v0/ci,rr=sqrtf(u*u+v*v)+1e-4f;if(rr>1.75)continue;
   float n1=fbm(u*5+9,v*5+3,5,s,0)-.5f,n2=fbm(u*16+4,v*16+8,5,s+5,0),n3=fbm(u*46+2,v*46+7,3,s+9,0),th=atan2f(v,u)+n1*1.15f,ph=arms*(th-logf(rr)*wind);
   float arm=powf(.5f+.5f*cosf(ph),2.1f),arm2=powf(.5f+.5f*cosf(ph*2+1.2f),3)*.35f,dst=powf(.5f+.5f*cosf(ph+.95f),5);
   float disk=expf(-rr*2.35f),edge=ss(1.7f,.75f,rr),in=ss(.05f,.28f,rr);
   float L=(disk*.95f+0.07f*edge)*(.22f+1.75f*(arm+arm2)*in*(.35f+1.25f*n2))*edge;
   float dl=in*(dst*.8f+ss(.5f,.72f,n2)*.55f)*ss(1.35f,.5f,rr);dl*=(.55f+.9f*n3)*(.25f+.75f*ss(1.1f,.35f,rr));float T=expf(-1.75f*dl);
   float old=expf(-rr*2.6f),R1=.62f+.42f*old,G1=.72f+.12f*old,B1=1.02f-.38f*old;
   float h2=arm*in*ss(.60f,.74f,n3)*ss(1.2f,.3f,rr)*disk*3.2f,cl=arm*ss(.64f,.78f,fbm(u*70,v*70,2,s+3,0))*in*edge*(.05f+.16f*disk);
   float bu=expf(-powf(sqrtf(u*u+v0*v0*1.7f/(ci*.6f+.4f))*13.f,.82f))*2.1f,hl=expf(-sqrtf(u*u+v0*v0*2.2f)*5.2f)*.30f;
   r+=(L*R1*T+h2*T*.95f+cl*.7f+bu*1.05f+hl*1.0f)*.25f;g+=(L*G1*powf(T,1.25f)+h2*T*.32f+cl*.85f+bu*.88f+hl*.78f)*.25f;b+=(L*B1*powf(T,1.55f)+h2*T*.55f+cl*1.15f+bu*.62f+hl*.55f)*.25f;}
  add(x,y,r*gain,g*gain,b*gain);}}

// ---- build 661 ----
static float fbr(float x,float y,int o,int s,float gn){float v=0,a=.5,t=0;for(int i=0;i<o;i++){v+=a*vn(x,y,s+i*17,0);t+=a;a*=gn;float X=1.6f*x+1.2f*y+3.1f;y=-1.2f*x+1.6f*y+7.7f;x=X;}return v/t;}
static void bolt(float x,float y,float ang,float len,float I,int dep){float st=1.5f,A=ang;for(float l=0;l<len;){float sg=8+rnd()*26;A=ang+(rnd()-.5f)*1.5f;for(float q=0;q<sg&&l<len;q+=st,l+=st){float nx=x+cosf(A)*st,ny=y+sinf(A)*st,k=I*(1-.75f*l/len);
  int R=30;for(int j=-R;j<=R;j++)for(int i=-R;i<=R;i++){float fx=(int)nx+i-nx,fy=(int)ny+j-ny,d=fx*fx+fy*fy;if(d>R*R)continue;float g=k*(.62f*expf(-d/(.7f+.9f*I))+.020f*expf(-d/34)+.0032f*expf(-d/330));add((int)nx+i,(int)ny+j,g*.80f,g*.90f,g*1.15f);}
  x=nx;y=ny;}if(dep&&rnd()<.30f)bolt(x,y,ang+(rnd()<.5f?-1:1)*(.45f+rnd()*.55f),(len-l)*(.25f+rnd()*.4f),I*(1-.75f*l/len)*.5f,dep-1);}}
static int special(const char*m,int s){int cal=!strncmp(m,"calm",4);float cx=W/2.f,k=W/1200.f;
 if(!strcmp(m,"wheel")){ // the galaxy alone, seen from above, on black: it turns in the page
  galaxy(W/2.f,H/2.f,W*.36f,0.f,0.f,3.6f,2,1.05f,s);
  for(int i=0;i<W*H*.050f;i++){float r=powf(rnd(),.75f)*1.30f+.05f,arm=(rnd()<.5f?0:3.14159f);float n=(rnd()+rnd()+rnd()-1.5f)*(.20f+.24f*rnd());float th=logf(r)*3.6f+arm+n/(.35f+r)+ (vn(r*9,arm,s,0)-.5f)*.35f;if(rnd()<.16f)th=rnd()*6.2832f;
   float x=W/2.f+cosf(th)*r*W*.36f,y=H/2.f+sinf(th)*r*W*.36f,e=ss(1.36f,.8f,r);float I=(.05f+.75f*powf(rnd(),9))*e;star(x,y,I,rnd()*.8f,0);}
  for(int i=0;i<W*H;i++){float g=(B[3*i]+B[3*i+1]+B[3*i+2])/3;float x=(i%W-W/2.f)/W,y=(i/W-H/2.f)/W,r=sqrtf(x*x+y*y),q=ss(.02f,.14f,r)*.6f;B[3*i]=B[3*i]*(1-q)+g*q*.95f;B[3*i+1]=B[3*i+1]*(1-q)+g*q*.95f;B[3*i+2]=B[3*i+2]*(1-q)+g*q*1.18f;float ed=ss(.5f,.40f,r);for(int c=0;c<3;c++)B[3*i+c]*=ed;}
  return 1;}
 int pa=!!strstr(m,"padam"),ad=!!strstr(m,"aditya"),mg=!!strstr(m,"megha"),ks=!strcmp(m,"ksheera"),wh=!!strstr(m,"calm-wheel");if(!(pa||ad||mg||ks||wh))return 0;
 for(int y=0;y<H;y++)for(int x=0;x<W;x++){float u=x/(float)W,v=y/(float)W;float*p=B+3*(y*W+x),r=0,g=0,b=0;
  #define P2(k) (TILE?(int)roundf((k)*H/(float)W):0)
  #define V2(k) (TILE?y*(float)P2(k)/H:v*(k))
  if(wh){float n=fbm(u*2.4f,V2(2),6,s,P2(2)),q=ss(.52f,.8f,fbm(u*4+3,V2(4),6,s+50,P2(4)));r=.008f+.016f*n+.030f*q;g=.009f+.016f*n+.022f*q;b=.015f+.030f*n+.050f*q;}
  if(pa){float n=fbm(u*2.4f,V2(2),6,s,P2(2));r=.008f+.012f*n;g=.010f+.016f*n;b=.030f+.060f*n;
   if(cal){float q=ss(.48f,.8f,fbm(u*3+(fbm(u*4,V2(4),4,s+9,P2(4))-.5f)*1.6f,V2(3),7,s+40,P2(3)));r+=q*.045f;g+=q*.055f;b+=q*.20f;}
   else{float dx=(x-600*k)/k,dy=(y-430*k)/k,th=atan2f(dy,dx),d=hypotf(dx/1.10f,dy);float ca=cosf(th),sa=sinf(th);
    float w1=fbm(ca*2.1f+5,sa*2.1f+5+d*.004f,6,s+3,0)-.5f,w2=fbm(dx*.009f+3,dy*.009f+7,7,s+11,0)-.5f;float D=d+w1*150+w2*120;
    float fil=rdg(ca*13+20,sa*13+20+d*.0035f,5,s+21,0),cl=fbm(dx*.013f+w1*2,dy*.013f+w2*2,7,s+31,0);
    float ring=expf(-powf((D-315)/62.f,2)),rim=expf(-powf((D-262)/22.f,2)),out=expf(-fmaxf(D-315,0)/120.f)*ss(230,320,D),in=ss(300,60,D);
    float A=ring*(.25f+1.25f*ss(.3f,.75f,cl))+out*(.10f+.75f*fil*fil)+rim*.35f*ss(.35f,.7f,cl);
    r+=A*(.20f+.55f*rim+.18f*ring)+in*.010f;g+=A*(.30f+.42f*rim+.20f*ring)+in*.016f;b+=A*(1.05f+.10f*rim)+in*.085f;}}
  if(ad){float n=fbm(u*2.6f,V2(3),6,s,P2(3)),q=ss(.42f,.78f,fbm(u*4+n*1.5f,V2(4)+(TILE?0:n),7,s+50,P2(4)));
   if(cal){r=.034f+.040f*n+.050f*q;g=.011f+.014f*n+.019f*q;b=.014f+.014f*n+.010f*q;}
   else{float dx=(x-600*k)/k,dy=(y-338*k)/k,d=hypotf(dx,dy),th=atan2f(dy,dx);float w=fbm(cosf(th)*2.5f+4,sinf(th)*2.5f+4,4,s+7,0);float ry=powf(fbm(cosf(th)*9+30,sinf(th)*9+30,3,s+17,0),2.2f)*2.2f;
    float gl=expf(-d/150.f)*1.6f+expf(-d/(330.f*(.7f+.6f*w)))*.95f*(.55f+ry);float cl=fbm(dx*.0062f+n,dy*.0105f+n*.8f,8,s+60,0),c2=fbm((dx*(1-9/(d+30)))*.0062f+n,(dy*(1-9/(d+30)))*.0105f+n*.8f,8,s+60,0);
    cl=fbr(dx*.0046f+n,dy*.0088f+n,6,s+60,.46f);c2=fbr(dx*(1-26/(d+60))*.0046f+n,dy*(1-26/(d+60))*.0088f+n,6,s+60,.46f);float C=ss(.45f,.74f,cl)*ss(150,400,d)*.92f,lit=.42f+(cl-c2)*-4.2f;lit=lit<0?0:lit>1.3f?1.3f:lit;float dk=expf(-d/520.f);
    r=.055f+gl*1.05f;g=.018f+gl*.62f;b=.022f+gl*.20f;float cr=.045f+dk*(.10f+1.05f*lit),cg=.014f+dk*(.025f+.50f*lit),cb=.022f+dk*(.03f+.15f*lit);float vg=ss(900,330,d);r=r*(.35f+.65f*vg);g=g*(.28f+.72f*vg);b=b*(.4f+.6f*vg);r=r*(1-C)+cr*C;g=g*(1-C)+cg*C;b=b*(1-C)+cb*C;}}
  if(mg){float wx=fbm(u*2.2f+3,V2(2),5,s+70,P2(2))-.5f;
   if(cal){float n=fbm(u*2.5f+wx*1.4f,V2(3),7,s,P2(3)),n2=fbm(u*2.5f+wx*1.4f+.03f,V2(3)-.05f,7,s,P2(3));float L=.5f+(n-n2)*4.5f;L=L<0?0:L>1?1:L;float C=ss(.32f,.72f,n);r=.016f+C*(.018f+.040f*L);g=.027f+C*(.027f+.058f*L);b=.055f+C*(.048f+.090f*L);}
   else{float wy=fbr(u*3+9,v*3+2,4,s+77,.5f)-.5f;wx=fbr(u*3+1,v*3+5,4,s+71,.5f)-.5f;float U=u*3.4f+wx*.9f,VV=v*4.6f+wy*.9f,n=fbr(U,VV,7,s+3,.50f),n2=fbr(U-(u-.5f)*.16f,VV-(v-.05f)*.13f-.03f,7,s+3,.50f);float L=.46f+(n-n2)*4.2f;L=L<0?0:L>1.25f?1.25f:L;float C=ss(.28f,.70f,n),d=hypotf((u-.5f)*1200,(v-.30f)*1200),f=.30f+1.0f*expf(-d/360.f);
    float fl=expf(-powf(hypotf(u-.17f,(v-.34f)*.8f)/.17f,2))*.55f+expf(-powf(hypotf(u-.84f,(v-.30f)*.8f)/.15f,2))*.45f;
    r=.016f+C*(.030f+.16f*L*f)+fl*C*(.12f+.40f*L);g=.028f+C*(.046f+.23f*L*f)+fl*C*(.18f+.50f*L);b=.062f+C*(.085f+.36f*L*f)+fl*C*(.30f+.66f*L);}}
  if(ks){float hy=600*k,t=y/hy;float n=fbm(u*2.6f,v*6,7,s,0),cl=ss(.44f,.74f,n)*ss(1.02f,.55f,t);float d=hypotf((x-600*k)/k,(y-338*k)/k),gl=expf(-d/210.f)*.60f+expf(-d/470.f)*.35f;
   float sr=.46f+.38f*t*t,sg=.66f+.20f*t*t,sb=.88f+.0f*t;sr+=cl*(.97f-sr)*.85f;sg+=cl*(.96f-sg)*.85f;sb+=cl*(.99f-sb)*.85f;sr+=(1-sr)*gl;sg+=(.97f-sg)*gl;sb+=(.88f-sb)*gl*.8f;
   if(y>hy-1){float z=1/((y-hy)/k+9.f),X=(x-600*k)/k*z*3.1f,Z=z*330.f;float w=(fbm(X*1.4f+Z*.25f,Z*2.6f,2,s+90,0)-.5f)*.9f;float a1=rdg(X*1.1f+w,Z*2.1f+w,5,s+101,0),a2=rdg(X*1.1f+w,Z*2.1f+w-.09f,5,s+101,0),sl=(a1-a2)*2.6f;float fo=ss(.70f,.93f,a1);
    float nr=.72f+sl*.55f,ng=.83f+sl*.42f,nb=.95f+sl*.22f;float far=expf(-(y-hy)/k/34.f);nr+=(.88f-nr)*far;ng+=(.93f-ng)*far;nb+=(.98f-nb)*far;nr+=(1.0f-nr)*fo;ng+=(1.0f-ng)*fo;nb+=(1.0f-nb)*fo;float gx=expf(-powf((x-600*k)/k/(150+(y-hy)/k*.5f),2))*.45f;nr+=(1-nr)*gx;ng+=(.98f-ng)*gx;nb+=(.92f-nb)*gx;float m1=ss(hy-1,hy+5*k,y);sr+=(nr-sr)*m1;sg+=(ng-sg)*m1;sb+=(nb-sb)*m1;}
   #define IT(q) (-logf(1-fminf(.985f,powf(fmaxf(q,0)/1.06f,1/.86f)))/1.55f)
   r=IT(sr);g=IT(sg);b=IT(sb);}
  p[0]=r;p[1]=g;p[2]=b;}
 if(!ks&&!(mg&&!cal)){int N=W*(float)H*(cal?.0036f:.0060f)*(mg?.18f:1);for(int i=0;i<N;i++){float x=rnd()*W,y=rnd()*H,I=.05f*powf(1-rnd()*.9985f,-.78f);if(I>(cal?.8f:2))I=cal?.8f:2;if(ad&&!cal&&hypotf(x-600*k,y-338*k)<330*k)continue;star(x,y,I*(ad?.75f:1),ad?.72f+.2f*rnd():rnd(),0);}}
 if(!strcmp(m,"megha")){bolt(235*k,70*k,1.72f,620*k,.95f,2);bolt(1000*k,40*k,1.42f,560*k,.8f,2);}
 return 1;}
static void put(const char*fn){FILE*f=fopen(fn,"wb");for(int i=0;i<W*H*3;i++){float v=B[i];v=1-expf(-v*1.55f);v=powf(v<0?0:v,.86f)*1.06f;v+=((hs(i,7,1)&255)/255.f-.5f)/255.f*1.4f;v=v<0?0:v>1?1:v;fputc((int)(v*255+.5f),f);}fclose(f);}
int main(int c,char**a){char*m=a[1];W=atoi(a[2]);H=atoi(a[3]);sd=atoi(a[4])*7919+13;TILE=atoi(a[5]);B=calloc(W*H*3,4);WG=calloc(W*H,4);int calm=!strncmp(m,"calm",4),neb=!!strstr(m,"nebula"),ngt=!!strstr(m,"night");int s=atoi(a[4]);
 if(special(m,s)){put(a[6]);return 0;}
 float sc=W/1200.f;
 for(int y=0;y<H;y++)for(int x=0;x<W;x++){float u=x/(float)W,v=y/(float)W,vh=y/(float)H;float*p=B+3*(y*W+x);float r,g,b;
  #define PER(k) (TILE?(int)roundf((k)*H/(float)W):0)
  #define V(k) (TILE?y*(float)PER(k)/H:v*(k))
  if(neb){float cm=calm?.34f:.92f;float wx=fbm(u*3+5,V(3),4,s+40,PER(3))-.5f,wy=fbm(u*3+1,V(3),4,s+60,PER(3))-.5f;
   float X4=u*4+wx*1.7f,Y4=V(4)+wy*1.7f;float n=fbm(X4,Y4,7,s,PER(4)),q=fbm(u*2+wx,V(2)+wy*.8f,5,s+80,PER(2)),k=rdg(X4*1.5f,Y4*1.5f,6,s+20,PER(4)*3/2?PER(4)*3/2:0);
   if(TILE)k=rdg(X4*2,Y4*2,6,s+20,PER(4)*2);
   float d=ss(.40f,.78f,n)*.9f+ss(.45f,.8f,k)*.35f*ss(.35f,.6f,n),dk=ss(.50f,.72f,fbm(X4*2+7,Y4*2,6,s+33,PER(4)*2));
   float te=ss(.40f,.66f,q);d*=cm;r=.022f+d*(.62f*(1-te)+.10f*te);g=.022f+d*(.20f*(1-te)+.34f*te);b=.055f+d*(.34f*(1-te)+.46f*te);
   float gl=ss(.62f,.9f,n)*(1-te)*cm*cm;r+=gl*.55f;g+=gl*.34f;b+=gl*.12f;float T=1-.62f*dk;r*=T;g*=T*T*.4f+T*.6f;b*=T;
  }else{float n=fbm(u*2.4f,V(2),6,s,PER(2)),q=fbm(u*4+3,V(4),6,s+50,PER(4));r=.014f+.030f*n;g=.018f+.034f*n;b=.046f+.075f*n;float o=ss(.5f,.78f,q);r+=o*.045f;g+=o*.02f;b+=o*.055f;
   if(!ngt){float wv=fbm(u*3+2,V(3),4,s+70,PER(3))-.5f,ctr=TILE?.5f+.30f*sinf(6.28318f*vh+.9f):1.02f-u*.92f;float dd=TILE?(u-ctr)*.95f:(v-ctr*.80f)*.80f;dd+=wv*.22f;float bn=expf(-dd*dd/(.020f)),core=expf(-dd*dd/.0055f);
     float cl=fbm(u*7,V(7),7,s+90,PER(7)),du=ss(.47f,.66f,fbm(u*5+wv,V(5),7,s+110,PER(5)))*ss(.0f,.9f,bn);float w=bn*(.07f+.17f*ss(.38f,.72f,cl))+core*(.10f+.20f*ss(.4f,.68f,fbm(u*11,V(11),6,s+130,PER(11))));float T=1-.80f*du;
     w*=calm?.42f:1.15f;float wm=ss(0,1,core);r+=w*(.74f+.36f*wm)*T;g+=w*(.76f+.10f*wm)*T*(.72f+.28f*T);b+=w*(1.10f-.42f*wm)*T*(.55f+.45f*T);if(!calm||1)WG[y*W+x]=w*T;}}
  p[0]=r;p[1]=g;p[2]=b;}
 // stars: very many faint, few bright; more of them along the milky band
 int N=W*(float)H*(calm?.0042f:.0075f);for(int i=0;i<N;i++){float x=rnd()*W,y=rnd()*H,z=rnd();float I=.05f*powf(1-z*.9985f,-.78f);if(I>2.4f)I=2.4f;if(calm&&I>.85f)I=.85f;star(x,y,I*(neb?.95f:1),rnd(),0);}
 if(!neb&&!ngt)for(int i=0;i<W*(float)H*(calm?.03f:.085f);i++){int x=rnd()*W,y=rnd()*H;if(rnd()*.34f<WG[y*W+x]){float I=.05f+.30f*powf(rnd(),7);star(x+rnd(),y+rnd(),I,rnd(),0);}}
 int S=calm?(int)(H/300.f):13;for(int i=0;i<S;i++){float x=rnd()*W,y=rnd()*H;if(!calm&&fabsf(x-W/2)<W*.26f)x=x<W/2?rnd()*W*.22f:W*(.78f+rnd()*.22f);star(x,y,(calm?.65f:1.0f)+rnd()*.9f,rnd(),1);}
 if(!strcmp(m,"milky")){galaxy(238*sc,392*sc,235*sc,1.13f,-.42f,2.5f,2,1.05f,s+1);galaxy(975*sc,500*sc,165*sc,.62f,.6f,2.9f,2,1.0f,s+2);galaxy(1035*sc,215*sc,60*sc,1.25f,.9f,2.4f,2,.8f,s+3);galaxy(150*sc,745*sc,75*sc,.9f,1.1f,2.6f,2,.75f,s+4);}
 if(!strcmp(m,"nebula")){galaxy(985*sc,330*sc,120*sc,.75f,-.5f,2.8f,2,.9f,s+1);galaxy(165*sc,300*sc,66*sc,1.2f,.5f,2.5f,2,.8f,s+2);}
 if(calm){int k=0;float P[6][5]={{.86f,.17f,.075f,1.1f,-.5f},{.10f,.42f,.055f,.7f,.6f},{.90f,.66f,.095f,.85f,.4f},{.12f,.90f,.07f,1.2f,-.3f}};for(k=0;k<4;k++)galaxy(P[k][0]*W,P[k][1]*H,P[k][2]*W*1.5f,P[k][3],P[k][4],2.6f,2,.5f,s+20+k);}
 FILE*f=fopen(a[6],"wb");for(int i=0;i<W*H*3;i++){float v=B[i];v=1-expf(-v*1.55f);v=powf(v<0?0:v,.86f)*1.06f;v+=((hs(i,7,1)&255)/255.f-.5f)/255.f*1.4f;v=v<0?0:v>1?1:v;fputc((int)(v*255+.5f),f);}fclose(f);}
