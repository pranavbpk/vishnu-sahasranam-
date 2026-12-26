// Build 660: realistic deep-sky pictures, drawn from scratch (no photographs). gcc -O3 -march=native -ffast-math deep-sky.c -o deep-sky -lm
// deep-sky mode w h seed tile out.raw   mode: milky | nebula | calm-milky | calm-nebula | calm-night   (rgb24)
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
int main(int c,char**a){char*m=a[1];W=atoi(a[2]);H=atoi(a[3]);sd=atoi(a[4])*7919+13;TILE=atoi(a[5]);B=calloc(W*H*3,4);WG=calloc(W*H,4);int calm=!strncmp(m,"calm",4),neb=!!strstr(m,"nebula"),ngt=!!strstr(m,"night");int s=atoi(a[4]);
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
