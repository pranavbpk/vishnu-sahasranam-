(D)=>{
const q=s=>document.querySelector(s);
const st=document.createElement('style');st.textContent=`
html body #app .tdnT.tdnG{background-image:url(img/gem/tdn-card2.webp)!important;aspect-ratio:1000/187!important;width:calc(100% + 6px)!important;margin:-14px 0 -14px 50%!important;transform:translateX(calc(-50% + 0px))!important;position:relative!important;z-index:5!important}
#app .tdnG .tdnG-tx{left:30.5%;right:28.5%;top:36%;bottom:30%}
#app .tdnG .tdnG-rib{top:4%;height:22%}
#app .tdnG .tdnG-ar{left:77.4%;top:53.5%;width:6.2%}
html body #app .dh.dh-circ{background:#f7f0e1 url(img/gem/peacock-bg.webp) center top/100% auto no-repeat!important;border-radius:4px!important;border:0!important;box-shadow:0 4px 14px rgba(40,60,60,.18)!important;padding-top:22px!important;overflow:visible}
html body #app .dh.dh-circ::before,html body #app .dh.dh-circ::after{display:none!important}
html body #app .dh .scb{display:none!important}
html body #app .dh .dh-pill{background:#fffaf0!important;border:1.5px solid #d9a74a!important;color:#7a1f2b!important;box-shadow:0 2px 6px rgba(0,0,0,.2)!important}
html body #app .dh .dh-ic{background:#fffaf0!important;border:1.5px solid #d9a74a!important;box-shadow:0 2px 6px rgba(0,0,0,.2)!important}
html body #app .dh .dh-c{width:212px!important;height:auto!important;aspect-ratio:var(--gar)!important;background:url(img/gem/med-${D}.webp) center/contain no-repeat!important;border:0!important;border-radius:0!important;box-shadow:none!important;position:relative!important;margin:8px auto 0!important;filter:drop-shadow(0 6px 10px rgba(0,0,0,.28))}
html body #app .dh .dh-c::before,html body #app .dh .dh-c::after{display:none!important}
#app .gm-rib{position:absolute;inset:0;pointer-events:none}
#app .gm-rib svg{width:100%;height:100%;overflow:visible}
#app .gm-tap{position:absolute;left:20%;right:20%;bottom:0;height:16%;pointer-events:auto}
html body #app .dh .dh-t{position:relative;width:max-content!important;margin:14px auto 2px!important;padding:2px 26px 4px!important;background:linear-gradient(180deg,#fffdf6,#f8efd8)!important;border:2px solid #d9a74a!important;border-radius:999px!important;color:#0f3f3b!important;font-family:"Tiro Devanagari Sanskrit",Georgia,serif!important;font-size:30px!important;font-weight:700!important;box-shadow:0 3px 8px rgba(60,40,10,.18);-webkit-text-fill-color:#0f3f3b!important;background-clip:padding-box!important}
#app .gm-fl{position:absolute;left:-40px;top:-14px;width:96px;transform:rotate(-55deg);pointer-events:none}
#app .gm-fe{position:absolute;right:-58px;top:-30px;width:96px;transform:rotate(-20deg);pointer-events:none}
`;document.head.appendChild(st);
const ar={pk:'600/590',ck:'600/609',lt:'600/655'}[D];
const c=q('.dh-c');c.style.setProperty('--gar',ar);
const R=q('.scb.r'),L=q('.scb.l');
const pct=R.querySelector('b').textContent.trim(),pace=R.querySelector('small').textContent.trim(),cnt=L.querySelector('b').textContent.trim();
let svg='';
if(D==='pk'){
 svg=`<svg viewBox="0 0 600 590"><text x="300" y="${0.868*590+12}" text-anchor="middle" font-family="system-ui,-apple-system,sans-serif" font-weight="800" font-size="46" fill="#f6dc97">${pct}</text>
 <text x="300" y="${0.94*590+8}" text-anchor="middle" font-family="system-ui,-apple-system,sans-serif" font-weight="700" font-size="25" fill="#f6dc97">${cnt} · ${pace}</text></svg>`;
}else{
 const g=D==='ck'?{cx:.515,cy:.955,r:.776,hc:.34,fs:27}:{cx:.517,cy:.945,r:.643,hc:.31,fs:30};
 const W=600,H=+ar.split('/')[1],cx=W*g.cx,cy=H*g.cy,r=W*g.r,hc=W*g.hc,s=r-Math.sqrt(r*r-hc*hc);
 svg=`<svg viewBox="0 0 ${W} ${H}"><defs><path id="gmp" d="M ${cx-hc} ${cy-s} A ${r} ${r} 0 0 0 ${cx+hc} ${cy-s}"/></defs>
 <text font-family="system-ui,-apple-system,sans-serif" font-weight="700" font-size="${g.fs}" fill="#5a3a12"><textPath href="#gmp" startOffset="50%" text-anchor="middle">${pct} · ${cnt} · ${pace}</textPath></text></svg>`;
}
c.insertAdjacentHTML('beforeend',`<span class="gm-rib">${svg}</span><span class="gm-tap" data-act="sdo" role="button" aria-label="My progress"></span>`);
const t=q('.dh-t');t.insertAdjacentHTML('beforeend','<img class="gm-fl" src="img/gem/flute.webp" alt=""><img class="gm-fe" src="img/gem/feather.webp" alt="">');
try{tdnGFit()}catch(e){}
}
