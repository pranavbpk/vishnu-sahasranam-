/* Preview only (16 Dec 2026): Home top designs copied from the owner's new Gemini pictures.
   D = peacock + gold circle + slim bar (his picture sent 5 times), E = peacock + lotus mandala,
   F = lotus pond, no frame, G = Lakshmi-Narayana with Garuda, jewel bar.
   Only the top picture area changes: chip, icons, cards below, texts and numbers stay the app's own.
   Use: inject after load, then GX('D'|'E'|'F'|'G'|'') */
(function(){
var I='img/gem2/';
function prog(){var L=S.learned.length,T=TOTAL,pc=Math.round(L/T*100);try{if(nf83()){var F=b84Fc();L=F.L;T=F.T;pc=F.pc}}catch(e){}
 var day=S.pace+' a day';try{var r=document.querySelector('#app .scb.r small');if(r&&r.textContent.trim())day=r.textContent.trim()}catch(e){}
 return {L:L,T:T,pc:pc,day:day}}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function bar(P,kind){var w=Math.max(4,Math.min(100,P.pc));
 if(kind==='jewel')return '<span class="gx-x gx-jb" data-act="sdo" role="button" aria-label="My progress: '+P.pc+'%"><span class="gx-jr"><svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="18" fill="none" stroke="rgba(255,230,170,.25)" stroke-width="4"/><circle cx="22" cy="22" r="18" fill="none" stroke="#f3cf73" stroke-width="4" stroke-linecap="round" stroke-dasharray="'+(P.pc/100*113.1).toFixed(1)+' 113.1" transform="rotate(-90 22 22)"/></svg><b>'+P.pc+'%</b></span><span class="gx-jt"><span class="gx-tr"><i style="width:'+w+'%"></i><img src="'+I+'lotus-gold.webp" alt="" style="left:'+w+'%"></span><small>'+P.L+' / '+P.T+' · '+esc(P.day)+'</small></span></span>';
 return '<span class="gx-bi"><img class="gx-lp" src="'+I+'lotus-pink.webp" alt=""><b>'+P.pc+'%</b><span class="gx-tr"><i style="width:'+w+'%"></i><img src="'+I+'lotus-gold.webp" alt="" style="left:'+w+'%"></span><small><b>'+P.L+'</b> / '+P.T+' · '+esc(P.day)+'</small></span>'}
var SCN={"H": {"ar": "764/862", "card": [26.83, 11.52, 51.7, 16.49], "row": [9.16, 31.41, 81.81, 6.54], "pct": [12.17, 95.94, 7.85, 4.84], "num": [71.99, 99.08, 16.75, 3.66], "rib": [46.34, 4.19, 7.33, 4.19], "theme": "dark"}, "I": {"ar": "824/800", "card": [33.98, 14.32, 37.86, 14.08], "row": [18.45, 31.55, 64.08, 6.07], "pct": [4.61, 90.41, 7.77, 4.25], "num": [78.64, 85.19, 17.48, 3.4], "rib": [46.36, 6.31, 7.52, 4.13], "theme": "light", "plq": 48.54}, "J": {"ar": "824/800", "card": [33.98, 14.32, 36.41, 14.08], "row": [18.45, 31.55, 64.08, 6.07], "pct": [4.61, 90.41, 7.77, 4.25], "num": [78.64, 85.19, 17.48, 3.4], "rib": [46.36, 6.31, 7.52, 4.13], "theme": "light", "plq": 48.54}, "K": {"ar": "824/800", "card": [33.98, 14.32, 36.41, 14.08], "row": [18.45, 31.55, 64.08, 6.07], "pct": [4.61, 90.41, 7.77, 4.25], "num": [78.64, 85.19, 17.48, 3.4], "rib": [46.36, 29.0, 7.52, 4.0], "theme": "light", "plq": 48.54}, "L": {"ar": "664/720", "card": [32.83, 14.46, 38.7, 15.06], "row": [11.3, 35.24, 79.07, 6.93], "pct": [16.87, 99.4, 8.13, 4.52], "num": [66.27, 101.81, 19.28, 3.61], "rib": [45.78, 9.64, 8.73, 4.82], "theme": "light", "plq": 38.86}};

function sp(e,k,v){e.style.setProperty(k,v,'important');var l=(e.getAttribute('data-gxp')||'').split(',');if(l.indexOf(k)<0){l.push(k);e.setAttribute('data-gxp',l.join(','))}}
function unsp(e){(e.getAttribute('data-gxp')||'').split(',').forEach(function(k){if(k)e.style.removeProperty(k)});e.removeAttribute('data-gxp');['marginTop','paddingTop','marginLeft','marginRight'].forEach(function(k){e.style[k]=''})}
function scene(v,P){var g=SCN[v],app=document.querySelector('#app'),dh=document.querySelector('#app .dh.dh-circ'),cd=document.querySelector('#app .tdnT');
 document.documentElement.setAttribute('data-gxs',g.theme);
 if(getComputedStyle(app).position==='static')app.style.position='relative';
 var ar=app.getBoundingClientRect(),W=ar.width,f=function(x){return (x*W/100).toFixed(1)+'px'};
 if(cd){['left','top','width','height'].forEach(function(k,i){sp(cd,k,f(g.card[i]))});sp(cd,'position','absolute');sp(cd,'margin','0');sp(cd,'transform','none');sp(cd,'border-width','0');sp(cd,'border-image','none');sp(cd,'filter','none');
  var rb=cd.querySelector('.tdnG-rib');if(rb){sp(rb,'left',f(g.rib[0]-g.card[0]));sp(rb,'top',f(g.rib[1]-g.card[1]));sp(rb,'width',f(g.rib[2]));sp(rb,'height',f(g.rib[3]));sp(rb,'line-height',f(g.rib[3]));sp(rb,'transform','none');sp(rb,'background','none');sp(rb,'box-shadow','none')}}
 sp(dh,'margin-top','0');var r=dh.getBoundingClientRect();
 sp(dh,'margin-top',(-(r.top-ar.top))+'px');sp(dh,'margin-left',(-(r.left-ar.left))+'px');sp(dh,'margin-right',(-(ar.right-r.right))+'px');
 var hw=g.ar.split('/'),HH=W*hw[1]/hw[0];sp(dh,'padding','0 0 4px');sp(dh,'padding-top',HH.toFixed(1)+'px');sp(dh,'height','auto');sp(dh,'min-height','0');sp(dh,'background','url(img/gem2/hero-'+v.toLowerCase()+'.webp) center top/100% auto no-repeat,#f7f1e3');sp(dh,'border-radius','0');sp(dh,'box-shadow','none');
 var tp=dh.querySelector('.dh-top');if(tp){sp(tp,'position','absolute');sp(tp,'left',f(g.row[0]));sp(tp,'top',f(g.row[1]));sp(tp,'width',f(g.row[2]));sp(tp,'height',f(g.row[3]));sp(tp,'padding','0');sp(tp,'margin','0');sp(tp,'display','flex');sp(tp,'align-items','center');sp(tp,'justify-content','space-between')}
 var c=dh.querySelector('.dh-c');if(c){sp(c,'position','absolute');sp(c,'left','30%');sp(c,'width','40%');sp(c,'top',f(g.row[1]+g.row[3]+2));sp(c,'height',f(Math.max(10,g.pct[1]-g.row[1]-g.row[3]-6)));sp(c,'margin','0');sp(c,'background','none');sp(c,'filter','none');sp(c,'aspect-ratio','auto')}
 var box=function(b,cls,html){return '<span class="gx-x '+cls+'" data-act="sdo" role="button" style="left:'+f(b[0])+';top:'+f(b[1])+';width:'+f(b[2])+';height:'+f(b[3])+'">'+html+'</span>'};
 dh.insertAdjacentHTML('beforeend',box(g.pct,'gx-sp',P.pc+'%')+box(g.num,'gx-sn','<b>'+P.L+'</b> / '+P.T+' · '+esc(P.day)));
 if(g.plq&&c)c.insertAdjacentHTML('afterend','<span class="gx-x gx-splq" style="width:'+f(g.plq)+'"><img src="img/gem2/plaque-'+v.toLowerCase()+'.webp" alt="Sloka Guru"></span>');
}
function deco(){var v=window.GXV||'',de=document.documentElement;
 if(v)de.setAttribute('data-gx',v);else de.removeAttribute('data-gx');de.removeAttribute('data-gxs');
 document.querySelectorAll('#app [data-gxp]').forEach(unsp);
 document.querySelectorAll('#app .gx-x').forEach(function(x){x.remove()});
 var dh=document.querySelector('#app .dh.dh-circ');if(!dh||!v)return;
 unsp(dh);
 var P=prog(),c=dh.querySelector('.dh-c'),t=dh.querySelector('.dh-t');
 if(SCN[v]){scene(v,P);return}
 /* full bleed, and the picture runs up behind Today's name */
 var r=dh.getBoundingClientRect(),ar=document.querySelector('#app').getBoundingClientRect(),top=r.top+window.scrollY-(ar.top+window.scrollY);
 dh.setAttribute('data-gxp','x');dh.style.marginTop=(-top)+'px';dh.style.paddingTop='calc('+top+'px + var(--gxpt))';dh.style.marginLeft=(-(r.left-ar.left))+'px';dh.style.marginRight=(-(ar.right-r.right))+'px';
 var under='';
 if(v==='D')under='<span class="gx-x gx-bp" data-act="sdo" role="button" aria-label="My progress: '+P.L+' of '+P.T+'"><img src="'+I+'barplaque-d.webp" alt="Sloka Guru">'+bar(P)+'</span>';
 if(v==='E')under='<span class="gx-x gx-b9" data-act="sdo" role="button" aria-label="My progress: '+P.L+' of '+P.T+'"><img src="'+I+'bar-e.webp" alt="">'+bar(P)+'</span><span class="gx-x gx-pl"><img src="'+I+'plaque-e.webp" alt="Sloka Guru"></span>';
 if(v==='F')under='<span class="gx-x gx-fb" data-act="sdo" role="button" aria-label="My progress: '+P.L+' of '+P.T+'">'+bar(P)+'</span><span class="gx-x gx-pl gx-plf"><img src="'+I+'plaque-f.webp" alt="Sloka Guru"></span>';
 if(v==='G')under=bar(P,'jewel')+'<span class="gx-x gx-pl gx-plf"><img src="'+I+'plaque-f.webp" alt="Sloka Guru"></span>';
 if(t)t.insertAdjacentHTML('beforebegin',under);else if(c)c.insertAdjacentHTML('afterend',under)}
window.GX=function(v){window.GXV=v||'';render(1)};
var _r=render;render=function(){var x=_r.apply(this,arguments);try{deco()}catch(e){console.log(e)}return x};
var H='html[data-gx] body #app ',D='html[data-gx="D"] body #app ',E='html[data-gx="E"] body #app ',F='html[data-gx="F"] body #app ',G='html[data-gx="G"] body #app ',DE='html[data-gx="D"] body #app .X,html[data-gx="E"] body #app .X';
function de(s){return DE.replace(/\.X/g,s)}function fg(s){return (F+s+','+G+s)}
var st=document.createElement('style');st.id='gx2';st.textContent=
/* shared: hero box */
H+'.dh.dh-circ{--gxpt:8px;border:0!important;border-radius:0 0 18px 18px!important;box-shadow:0 6px 16px rgba(40,50,50,.16)!important;overflow:visible!important;position:relative;z-index:1}'+
H+'.dh.dh-circ::before,'+H+'.dh.dh-circ::after{display:none!important}'+
H+'.dh .scb{display:none!important}'+
H+'.dh .dh-top{padding:0 14px!important;position:relative;z-index:3}'+
H+'.dh .dh-t{position:absolute!important;width:1px!important;height:1px!important;overflow:hidden!important;clip:rect(0 0 0 0)!important;margin:0!important;padding:0!important}'+
H+'.dh .dh-pill{background:linear-gradient(180deg,#fffdf5,#f6ecd2)!important;border:1.5px solid #d4a64a!important;color:#7a1f2b!important;box-shadow:0 2px 6px rgba(0,0,0,.22),inset 0 0 0 2px rgba(255,255,255,.6)!important}'+
H+'.dh .dh-ic{background:radial-gradient(circle at 50% 35%,#fffdf6,#f3e5c3)!important;border:1.5px solid #d4a64a!important;box-shadow:0 2px 6px rgba(0,0,0,.22),inset 0 0 0 2px rgba(255,255,255,.55)!important}'+
H+'.dh .dh-c{border:0!important;border-radius:0!important;box-shadow:none!important;background-color:transparent!important;position:relative!important;overflow:visible!important}'+
H+'.dh .dh-c::before,'+H+'.dh .dh-c::after{display:none!important}'+
H+'.dh .dh-c>*{display:none!important}'+
/* Today's name: Gemini's cream card (stretches in the middle only) */
H+'.tdnT.tdnG{position:relative!important;z-index:5!important;background:none!important;aspect-ratio:auto!important;transform:none!important;margin:2px auto 0!important;width:calc(100% - 6px)!important;height:66px!important;box-sizing:border-box!important;border-style:solid!important;filter:drop-shadow(0 3px 6px rgba(0,0,0,.28))}'+
de('.tdnT.tdnG')+'{border-width:22px 46px 15px 46px!important;border-image:url('+I+'card-a.webp) 60 125 40 125 fill stretch!important}'+
fg('.tdnT.tdnG')+'{height:64px!important;border-width:9px 28px 9px 52px!important;border-image:url('+I+'card-f.webp) 20 60 20 100 fill stretch!important;filter:drop-shadow(0 2px 5px rgba(0,0,0,.18))}'+
H+'.tdnG .tdnG-rib{position:absolute!important;left:50%!important;top:-31px!important;right:auto!important;bottom:auto!important;padding:0!important;transform:translateX(-50%)!important;width:64px!important;height:30px!important;background:url('+I+'ribbon.webp) center/100% 100% no-repeat!important;color:#fff7e0!important;font:800 11px/31px system-ui,sans-serif!important;text-align:center!important;letter-spacing:.06em}'+
fg('.tdnG .tdnG-rib')+'{top:-20px!important;width:46px!important;height:20px!important;line-height:20px!important;font-size:10px!important;background:#c8423b!important;border-radius:10px!important;box-shadow:0 0 0 2px #f3d9b0}'+
H+'.tdnG .tdnG-tx{position:absolute!important;inset:-8px -6px -4px -6px!important;display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;gap:1px!important;white-space:nowrap}'+
fg('.tdnG .tdnG-tx')+'{inset:-4px 0 -4px 4px!important;align-items:flex-start!important}'+
H+'.tdnG-tx small,'+H+'.tdnG-tx b{background:none!important;-webkit-text-fill-color:currentColor!important;filter:none!important}'+
H+'.tdnG-tx small{color:#7b5a22!important;font:700 .72em/1.1 system-ui,-apple-system,sans-serif!important;letter-spacing:.07em;text-transform:uppercase}'+
H+'.tdnG-tx b{color:#5a3a12!important;font-size:1.5em!important;line-height:1.15!important}'+
fg('.tdnG-tx b')+'{color:#3e2a10!important}'+
H+'.tdnG .tdnG-ar{display:none!important}'+
fg('.tdnG .tdnG-ar')+'{display:block!important;position:absolute!important;left:auto!important;right:-14px!important;top:50%!important;transform:translateY(-50%)!important;width:22px!important;height:22px!important;background:none!important;box-shadow:none!important;color:#8a6a2e!important;animation:none!important}'+
fg('.tdnG .tdnG-ar::before')+'{display:none!important}'+fg('.tdnG .tdnG-ar::after')+'{display:none!important}'+
/* D and E: peacock feathers fading to cream */
de('.dh.dh-circ')+'{background:linear-gradient(180deg,rgba(247,242,228,0) 0,rgba(247,242,228,0) 62%,#f8f3e6 82%),url(img/gem/peacock-bg.webp) center top/100% auto no-repeat,#f8f3e6!important}'+
de('.dh .dh-c')+'{width:min(48vw,190px)!important;height:auto!important;margin:-4px auto 0!important;filter:drop-shadow(0 8px 14px rgba(60,40,10,.30))}'+
D+'.dh .dh-c{aspect-ratio:524/607!important;background:url('+I+'art-d.webp) center/contain no-repeat!important}'+
E+'.dh .dh-c{aspect-ratio:463/520!important;width:min(47vw,184px)!important;background:url('+I+'art-e.webp) center/contain no-repeat!important}'+
/* slim bar (inside Gemini's frame) */
H+'.gx-bi{position:absolute;display:flex;align-items:center;gap:5px;font:600 11px/1 system-ui,-apple-system,sans-serif;color:#5c3d14;white-space:nowrap}'+
H+'.gx-bi>b{font-weight:800;font-size:12px}'+H+'.gx-bi small{font-size:11px;font-weight:500}'+H+'.gx-bi small b{font-weight:800}'+
H+'.gx-lp{width:17px;height:auto}'+
H+'.gx-tr{position:relative;flex:1;height:7px;border-radius:9px;background:#eadfc6;box-shadow:inset 0 1px 1px rgba(0,0,0,.12);margin:0 6px}'+
H+'.gx-tr i{position:absolute;left:0;top:0;bottom:0;border-radius:9px;background:linear-gradient(180deg,#f6dc8a,#d6a640 55%,#b98626)}'+
H+'.gx-tr img{position:absolute;top:50%;width:19px;transform:translate(-50%,-56%);filter:drop-shadow(0 1px 1px rgba(90,60,10,.4))}'+
D+'.gx-bp{display:block;position:relative;width:86%;margin:2px auto 0;cursor:pointer}'+D+'.gx-bp>img{display:block;width:100%;height:auto}'+
D+'.gx-bp .gx-bi{left:15%;right:14.5%;top:14.5%;height:17.5%}'+
E+'.gx-b9{display:block;position:relative;width:84%;margin:6px auto 0;cursor:pointer}'+E+'.gx-b9>img{display:block;width:100%;height:auto}'+
E+'.gx-b9 .gx-bi{left:9.5%;right:9.5%;top:22%;bottom:22%}'+
H+'.gx-pl{display:block;width:84%;margin:2px auto 2px}'+H+'.gx-pl img{display:block;width:100%;height:auto}'+
/* F: lotus pond, no frame */
F+'.dh.dh-circ{--gxpt:4px;background:radial-gradient(ellipse 60% 55% at 50% 42%,rgba(255,236,180,.55),rgba(255,236,180,0) 70%),#f6f2e9!important;box-shadow:none!important}'+
F+'.dh .dh-c{width:100%!important;aspect-ratio:624/356!important;height:auto!important;margin:-40px 0 0!important;background:url('+I+'band-f.webp) center/100% 100% no-repeat!important}'+
F+'.gx-fb{display:block;position:relative;width:calc(100% - 24px);height:30px;margin:-22px auto 0;border-radius:9px;background:rgba(255,253,247,.88);border:1px solid #e3cd9a;box-shadow:0 2px 8px rgba(90,70,20,.14);cursor:pointer;backdrop-filter:blur(2px)}'+
F+'.gx-fb .gx-bi{left:10px;right:10px;top:0;bottom:0}'+F+'.gx-fb .gx-bi>b{font-size:14px;color:#9a6b1f}'+F+'.gx-fb .gx-bi small{color:#6b5535}'+
fg('.gx-plf')+'{margin:6px auto 4px;width:calc(100% - 16px)}'+G+'.dh .dh-c{aspect-ratio:684/280!important}'+
/* G: Lakshmi-Narayana with Garuda, jewel bar */
G+'.dh.dh-circ{--gxpt:0px;background:url('+I+'band-g.webp) center top/100% auto no-repeat,linear-gradient(180deg,#2c6763,#e9ddc0 75%,#f6efe0)!important}'+
G+'.dh .dh-c{width:100%!important;aspect-ratio:684/300!important;height:auto!important;margin:0!important;background:none!important}'+
G+'.dh .dh-pill,'+G+'.dh .dh-ic{background:rgba(255,251,240,.92)!important}'+
G+'.gx-jb{display:flex;align-items:center;gap:10px;position:relative;width:calc(100% - 22px);margin:-6px auto 0;padding:5px 12px 5px 5px;box-sizing:border-box;border-radius:12px;background:radial-gradient(circle at 85% 30%,rgba(255,255,255,.10),rgba(255,255,255,0) 40%),linear-gradient(180deg,#a8182c,#7d0f1f);border:2px solid #d9ad55;box-shadow:0 0 0 1px #7a4b12,0 4px 12px rgba(120,10,20,.35),inset 0 1px 0 rgba(255,220,180,.35);cursor:pointer}'+
G+'.gx-jr{position:relative;flex:none;width:40px;height:40px;border-radius:50%;background:radial-gradient(circle,#8f1325,#5e0a17);box-shadow:0 0 0 2px #d9ad55}'+G+'.gx-jr svg{position:absolute;inset:1px}'+
G+'.gx-jr b{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:800 11px/1 system-ui,sans-serif;color:#fde6a8}'+
G+'.gx-jt{flex:1;display:flex;flex-direction:column;gap:5px;min-width:0}'+G+'.gx-jt .gx-tr{flex:none;width:100%;margin:2px 0 0;height:7px;background:rgba(0,0,0,.3)}'+
G+'.gx-jt .gx-tr i{background:linear-gradient(90deg,#c7922d,#fbe08a 70%,#fff1c0)}'+
G+'.gx-jt small{align-self:flex-end;font:500 11px/1 system-ui,sans-serif;color:#f6d9a0}'+
/* scene designs H..L: the whole Gemini picture, app texts on top */
'html[data-gxs] body #app .tdnG .tdnG-tx{inset:0!important;align-items:center!important}'+
'html[data-gxs] body #app .tdnG .tdnG-ar{display:none!important}'+
'html[data-gxs="light"] body #app .tdnG-tx small{color:#8a6a2e!important}html[data-gxs="light"] body #app .tdnG-tx b{color:#5b3a12!important;font-size:1.7em!important}'+
'html[data-gxs="dark"] body #app .tdnG-tx small{color:#e8cf8f!important}html[data-gxs="dark"] body #app .tdnG-tx b{color:#f6dc97!important;font-size:1.7em!important;text-shadow:0 1px 3px rgba(0,0,0,.5)}'+
'html[data-gxs] body #app .gx-sp,html[data-gxs] body #app .gx-sn{position:absolute;display:flex;align-items:center;justify-content:center;white-space:nowrap;cursor:pointer;font:800 12px/1 system-ui,-apple-system,sans-serif}'+
'html[data-gxs] body #app .gx-sn{justify-content:flex-end;font-weight:500;font-size:10.5px}'+
'html[data-gxs="light"] body #app .gx-sp{color:#6b4a14}html[data-gxs="light"] body #app .gx-sn{color:#5c4520}'+
'html[data-gxs="dark"] body #app .gx-sp{color:#fff1c8;font-size:13px}html[data-gxs="dark"] body #app .gx-sn{color:#f1e6c8}'+
'html[data-gx="L"] body #app .gx-sp{color:#fff6d8;text-shadow:0 1px 2px rgba(80,40,0,.6)}'+
'html[data-gxs] body #app .dh .dh-pill{white-space:nowrap!important}'+'html[data-gxs] body #app .gx-splq{display:block;margin:2px auto 4px}html[data-gxs] body #app .gx-splq img{display:block;width:100%;height:auto}'+
'html[data-gxs="dark"] body #app .dh .dh-pill{background:linear-gradient(180deg,#8a4a12,#5e300c)!important;color:#ffe2a0!important;border-color:#e2b452!important}'+
'html[data-gxs="dark"] body #app .dh .dh-ic{background:radial-gradient(circle at 50% 35%,#2f6e6a,#163f40)!important;border-color:#e2b452!important}'
;
document.head.appendChild(st);
})();
