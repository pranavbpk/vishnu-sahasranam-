/* b616 (18 Dec 2026, evening). Owner: the progress bar was too big and beat "Sloka Guru" → back to the small plate (bar inside the
   Sloka Guru plate), a little bigger than on 17 Dec; Today's name in one slim line; D, E picture bigger; 16 designs removed. */
(function(){
var I='img/gem2/',de=document.documentElement;
function T(en,te,hi){return S.lang==='te'?te:S.lang==='hi'?hi:en}
/* pictures with Gemini's big name card painted out: file size w,h · crown tip y · y where the plate starts · own card style (f framed, p pill) */
var S16={F:{f:'f16',w:1180,h:1015,cr:216,cut:877,c:'f'},G:{f:'g16',w:1200,h:1079,cr:276,cut:932,c:'f'},J:{f:'k16',w:1200,h:1198,cr:486,cut:1168,c:'f'},K:{f:'k16',w:1200,h:1198,cr:486,cut:1168,c:'p'},
 R:{f:'r16',w:1180,h:979,cr:222,cut:838,c:'f'},V:{f:'v16',w:1200,h:1089,cr:240,cut:944,c:'f'}};
window.b16Card=function(v){return S.tn16==='f'||S.tn16==='p'?S.tn16:S16[v]?S16[v].c:'p'};
/* called by homeX() for every picture design; true = b616 drew the top */
window.b16Home=function(v,dh,cd,app){
 de.removeAttribute('data-s16');if(!de.hasAttribute('data-gn'))return false;if(v==='N'){de.removeAttribute('data-c16');return false}de.setAttribute('data-c16',b16Card(v));
 var s=S16[v];if(!s)return false;de.setAttribute('data-s16',v);de.setAttribute('data-tn8','s');
 if(getComputedStyle(app).position==='static')app.style.position='relative';
 var ar=app.getBoundingClientRect(),W=Math.min(ar.width,470),k=W/s.w,off=(ar.width-W)/2,dt=Math.min(0,98-s.cr*k),bot=s.cut*k+dt;
 var set=function(e,o){for(var q in o){e.style.setProperty(q,o[q],'important');var l=(e.getAttribute('data-gxp')||'').split(',');if(l.indexOf(q)<0){l.push(q);e.setAttribute('data-gxp',l.join(','))}}};
 set(dh,{'background':'#f7f1e3','padding-top':bot.toFixed(1)+'px','border-radius':'0','box-shadow':'none'});
 var d=dh.getBoundingClientRect().top-ar.top,m=parseFloat(getComputedStyle(dh).marginTop)||0;if(Math.abs(d)>.6)set(dh,{'margin-top':(m-d).toFixed(1)+'px'});
 var lf=dh.getBoundingClientRect().left-ar.left;
 dh.insertAdjacentHTML('afterbegin','<span class="gx-x fr16'+(W<ar.width-2?' in':'')+'" style="left:'+(off-lf).toFixed(1)+'px;width:'+W.toFixed(1)+'px;height:'+(bot-1).toFixed(1)+'px;background:url('+I+'hero-'+s.f+'.webp) center '+dt.toFixed(1)+'px/'+W.toFixed(1)+'px auto no-repeat"></span>');
 var tp=dh.querySelector('.dh-top');if(tp)set(tp,{'position':'absolute','left':(off-lf+10).toFixed(1)+'px','right':'auto','width':(W-20).toFixed(1)+'px','top':'56px','height':'36px','padding':'0','margin':'0','display':'flex','align-items':'center','justify-content':'space-between'});
 return true};
/* settings */
var GONE=['pk','ck','lt','pk2','ck2','lt2','sun','mala','arch','gxM','gxO','gxP','gxQ','gxS','gxT','gxU'];
if(GONE.indexOf(S.hds)>=0){S.hds='';try{sv()}catch(e){}}
if(S.tn8){S.tn8='';try{sv()}catch(e){}}
HDS.splice(1);
(function(){var N={gxJ:'J · Sunrise, framed card',gxK:'K · Sunrise, pill card',gxN:'N · Seated on the lotus',gxR:'R · Garuḍa on the right',gxV:'V · Lotus and feathers',gxI:'I · Petals',gxL:'L · Lakṣmī-Nārāyaṇa, soft sky'};
 for(var i=GX4.length-1;i>=0;i--){if(GONE.indexOf(GX4[i][0])>=0)GX4.splice(i,1);else if(N[GX4[i][0]])GX4[i][1]=N[GX4[i][0]]}})();
window.b16Set=function(){var c=S.tn16||'';return [['',T('Each design’s own ★','డిజైన్‌కు తగ్గట్టు ★','डिज़ाइन के अनुसार ★')],['f',T('Framed','ఫ్రేమ్','फ़्रेम')],['p',T('Pill (like I)','గుండ్రని పట్టీ (I లాగా)','गोल पट्टी (I जैसी)')]].map(function(x){return '<button class="chip" data-b616="tn" data-v="'+x[0]+'" aria-pressed="'+(c===x[0])+'">'+x[1]+'</button>'}).join('')};
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-b616="tn"]');if(!b)return;S.tn16=b.getAttribute('data-v')||'';sv();render()});

var Z=':not(#z1):not(#z2):not(#z3):not(#z4)',N='html[data-p14][data-gn]'+Z+' body #app ',C='html[data-gn][data-c16]'+Z+' body #app ',F='html[data-gn][data-c16=f]'+Z+' body #app ',M='html[data-s16]'+Z+' body #app ';
var K='.tdnT.tdnG';
/* gold corner curls for the framed card */
function cor(r){return "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Cg transform='rotate("+r+" 10 10)' fill='none' stroke='%23c99a3c' stroke-width='1.3' stroke-linecap='round'%3E%3Cpath d='M2 14V7a5 5 0 0 1 5-5h7M2 18c4 0 6-2 6-5s-4-3-4-.5M18 2c0 4-2 6-5 6s-3-4-.5-4'/%3E%3C/g%3E%3C/svg%3E\")"}
var st=document.createElement('style');st.id='b16css';st.textContent=
/* Sloka Guru plate with the small bar inside, a little bigger than on 17 Dec */
N+'.gx5{display:block!important;width:min(75%,296px)!important;margin:-12px auto 3px!important;position:relative;z-index:3}'+
N+'.gx5-b{font-size:11.5px!important;gap:4px!important}'+N+'.gx5-b small{font-size:11px!important}'+N+'.gx5-b .g8-pc{padding-left:6px!important}'+
N+'.gx5-tr{height:5px!important}'+N+'.gx5-tr>img{width:15px!important}'+
N+'.gx5.gx5-s{margin-top:-28px!important}'+M+'.gx5{margin-top:-8px!important}'+
'html[data-s14=N]'+Z+' body #app .gx5{margin-top:8px!important}'+
/* D, E: the Lord bigger */
['D','E'].map(function(v){return 'html[data-gn][data-gx='+v+']'+Z+' body #app .dh .dh-c{width:min(46vw,184px,21.6vh)!important;margin:-12px auto 0!important}'}).join('')+
/* Today's name: slim, one line */
C+K+'{height:42px!important;padding:0 5px 0 12px!important;gap:8px!important;max-width:84%!important}'+
C+K+'::before{width:22px!important;height:22px!important}'+C+K+' .tdnG-ar{width:28px!important;height:28px!important}'+
C+K+' .tdnG-tx b{font-size:1.32em!important}'+
F+K+'{border-radius:9px!important;border:1.5px solid #cfa046!important;background:'+[0,90,180,270].map(function(r,i){return cor(r)+' '+['left 3px top 3px','right 3px top 3px','right 3px bottom 3px','left 3px bottom 3px'][i]+'/13px 13px no-repeat'}).join(',')+',linear-gradient(180deg,#fffdf6,#faf1da)!important;box-shadow:0 2px 8px rgba(60,40,10,.25),inset 0 0 0 2px #fffaf0,inset 0 0 0 3px rgba(207,160,70,.55)!important;padding:0 10px 0 18px!important;min-width:270px!important;justify-content:space-between!important}'+
F+K+' .tdnG-tx small{color:#8a5a1c!important}'+F+K+' .tdnG-tx b{color:#7c3f10!important;text-shadow:none!important}'+
M+'.dh .dh-c{display:none!important}'+M+'.dh .dh-top{translate:none!important;z-index:5!important}'+M+K+'{translate:none!important}'+
'.fr16{position:absolute;top:0;z-index:0;pointer-events:none;-webkit-mask-image:linear-gradient(#000 calc(100% - 14px),transparent);mask-image:linear-gradient(#000 calc(100% - 14px),transparent)}.fr16.in{border-radius:0 0 22px 22px}';
/* practice, revision, record: Read aloud starts from the left (the verse above stays centred) */
(function(){var R='html[data-b14ra]:not(#z1):not(#z2):not(#z3):not(#z4):not(#z5):not(#z6) body .rpsheet.rpsheet.rpsheet.rpsheet.rpsheet .rpverse.rpverse:not(.b14big) ';
 st.textContent+=R+'>.prb{align-items:flex-start!important;text-align:left!important}'.replace(/^/,'')+R+'.prb .ln{text-align:left!important;align-items:flex-start!important}'+R+'.prb .ln .pd{text-align:left!important}'+R+'.prb .ln .pd.b14w{text-wrap:wrap!important}'+
 R+'.prb.b16n .ln .pd{letter-spacing:-.015em!important;word-spacing:-.12em!important}'+R+'.prb.b16n .ln .pd .wd{margin-left:0!important;padding-left:1px!important;padding-right:1px!important}'})();
document.head.appendChild(st);
render(1);
})();
