/* b617 (18 Dec 2026, night). Owner: one box like Gemini's as a choice on H K L N R V; practice / revision: no guru-śiṣya picture on top,
   verse and Read aloud from the left, no big gaps between the lines, Read aloud a little bigger but never more than 4 rows. */
(function(){
var de=document.documentElement;
function T(en,te,hi){return S.lang==='te'?te:S.lang==='hi'?hi:en}

/* ---------- 1. one box: Sloka Guru + ring + bar, joined to Learning now ---------- */
var BX=/^gx[HKLNRV]$/;
function prog(){var L=S.learned.length,N=TOTAL,pc=Math.round(L/N*100);try{if(nf83()){var F=b84Fc();L=F.L;N=F.T;pc=F.pc}}catch(e){}return {L:L,T:N,pc:pc}}
window.b17Box=function(){de.removeAttribute('data-bx17');if(S.bx17!=='b'||!BX.test(S.hds||'')||!de.hasAttribute('data-gn'))return;
 var dh=document.querySelector('#app .dh.dh-circ'),g=dh&&dh.querySelector('.gx5'),l=dh&&dh.querySelector('.dh-slk3');if(!g||!l)return;
 var P=prog(),n=S.pace||1,w=Math.max(2,Math.min(100,P.pc));de.setAttribute('data-bx17','1');
 g.insertAdjacentHTML('afterend','<span class="gx-x bx17 notr"><span class="bx-h"><img src="img/gem2/lotus-pink.webp" alt=""><b>Sloka Guru</b></span><span class="bx-p" data-act="sdo" role="button" aria-label="My progress: '+P.pc+'%, '+P.L+' of '+P.T+'"><i class="bx-r" style="background:conic-gradient(#c98f24 '+w+'%,#eadfc6 0)"><b>'+P.pc+'%</b></i><span class="bx-q"><u><s style="width:'+w+'%"></s></u><em><span><b>'+P.L+'</b> '+T('of','/','/')+' '+P.T+' '+T('learned','నేర్చుకున్నవి','सीखे')+'</span><span>'+T(n+' a day','రోజుకు '+n,'रोज़ '+n)+'</span></em></span></span></span>');
 var r=l.getBoundingClientRect(),b=dh.querySelector('.bx17');b.style.width=r.width.toFixed(1)+'px'};
window.b17Set=function(){if(!BX.test(S.hds||''))return '';return '<h2>🪷 '+T('Sloka Guru and progress','Sloka Guru, ప్రగతి','Sloka Guru और प्रगति')+'</h2><div class="chips">'+[['',T('Name plate ★','పేరు పలక ★','नाम पट्टिका ★')],['b',T('One box (like Gemini)','ఒకే పెట్టె (Gemini లాగా)','एक बॉक्स (Gemini जैसा)')]].map(function(x){return '<button class="chip" data-b617="bx" data-v="'+x[0]+'" aria-pressed="'+((S.bx17||'')===x[0])+'">'+x[1]+'</button>'}).join('')+'</div>'};
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-b617="bx"]');if(!b)return;S.bx17=b.getAttribute('data-v')||'';sv();render()});

/* ---------- 2. practice: verse box ---------- */
var C={};
window.b17Fill=function(){
 document.querySelectorAll('#app .rpsheet .rpverse').forEach(function(rv){if(rv.closest('.recg,.dvsh,.dmsh,.vcomp,.peek'))return;
  var pb=rv.querySelector('.prb'),sc=rv.querySelector(':scope>.te,:scope>.sa,:scope>.enb'),pOn=!!(pb&&pb.offsetHeight),sOn=!!(sc&&sc.offsetHeight);if(!pOn&&!sOn)return;
  var sh=rv.closest('.rpsheet'),dk=sh.querySelector('.g2-dock');rv.style.zoom='';rv.style.setProperty('min-height','0','important');rv.style.setProperty('flex','none','important');
  var top=rv.getBoundingClientRect().top+(sh.scrollTop||0)+(getComputedStyle(sh).position==='fixed'?0:scrollY),lim=innerHeight;
  if(dk&&getComputedStyle(dk).position==='fixed'){var t=1e9;dk.querySelectorAll('button').forEach(function(b){var r=b.getBoundingClientRect();if(r.height)t=Math.min(t,r.top)});if(!sh.classList.contains('g3-par'))t=Math.min(t,dk.getBoundingClientRect().top+6);if(t<1e9)lim=t-12}else lim=innerHeight-(dk?dk.offsetHeight+12:14);
  var H=Math.max(230,lim-top);
  rv.classList.toggle('b17v',sOn&&!pOn);rv.classList.toggle('b17r',pOn&&!sOn);
  var cs=getComputedStyle(rv),W=rv.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight)-2,big=innerWidth>=700;rv.classList.toggle('b14big',W>=560);
  var P=pOn?[].slice.call(pb.querySelectorAll('.pd')):[],Q=sOn?[].slice.call(sc.querySelectorAll('.pd')):[],LN=pOn?[].slice.call(pb.querySelectorAll('.ln')):[];
  var set=function(a,f){a.forEach(function(e){e.style.setProperty('font-size',f.toFixed(1)+'px','important')})};
  if(pb){pb.classList.remove('b99t','b16n');pb.querySelectorAll('.wd').forEach(function(x){x.style.removeProperty('font-size')});pb.querySelectorAll('.b596i').forEach(function(l){l.classList.remove('b596i')})}P.forEach(function(e){e.classList.remove('b85w','b14w')});
  var wOf=function(e){var g=document.createRange();g.selectNodeContents(e);return g.getBoundingClientRect().width},mx=function(a){return Math.max.apply(null,a.map(wOf))||1};
  var rows=function(e){return Math.max(1,Math.round(e.getBoundingClientRect().height/parseFloat(getComputedStyle(e).lineHeight)))};
  var pct=function(k){var v=parseFloat(de.style.getPropertyValue(k));return v>0&&v<1?v:1};
  var key=[(RP&&RP.n)||vi,S.main,S.rd,S.rde,S.prshow,S.gsty,S.enst,S.vsz,innerWidth,innerHeight,Math.round(H),Math.round(W),pOn,sOn,pb?pb.textContent.length:0].join('|'),c=C[key];
  var gap=function(g){rv.style.setProperty('--g17',g.toFixed(1)+'px')},nat=function(){return rv.getBoundingClientRect().height};
  if(!c){gap(0);var F=0,G=0,wr=false,i;
   if(P.length){var U=W>=560?LN:P,cap=(big?44:34)*pct('--b90r');set(P,20);F=Math.min(cap,20*W/mx(U)*.995);for(i=0;i<10;i++){set(P,F);if(mx(U)<=W)break;F*=.985}
    if(F<12.5){F=Math.min(16,cap);wr=true;P.forEach(function(e){e.classList.add('b14w')});set(P,F)}}
   if(Q.length){set(Q,20);var q=20*W/mx(Q)*.98,ind=/[\u0900-\u097F\u0C00-\u0C7F]/.test(sc.textContent);
    if(F){G=Math.min((big?38:28)*pct('--b90v'),q);if(G<16)G=17;G=Math.min(G,F*(ind?.96:.84));set(Q,G)}
    else{G=(big?44:32)*pct('--b90v');for(i=0;i<40;i++){set(Q,G);if(G<15||!Q.some(function(e){return rows(e)>2||e.scrollWidth>e.clientWidth+1}))break;G*=.975}}}
   /* too tall: both a little smaller */
   i=0;while(nat()>H+1&&i++<26&&(F||G)>14.5){F*=.97;G*=.975;if(F)set(P,F);if(G)set(Q,G)}
   /* spare room: a little air between the rows, then the box ends where the words end */
   var n=P.length+Q.length,x=(H-nat())/Math.max(1,n),b=F||G;
   c={F:F,G:G,wr:wr,g:Math.max(0,Math.min(x,b*(pOn&&sOn?.5:pOn?.75:.6)))};C[key]=c;
   if(document.fonts&&document.fonts.status!=='loaded')document.fonts.ready.then(function(){delete C[key];b17Fill()})}
  if(c.F){set(P,c.F);P.forEach(function(e){e.classList.toggle('b14w',c.wr)})}if(c.G)set(Q,c.G);gap(c.g)})};
window.addEventListener('resize',function(){C={}});

var Z=':not(#z1):not(#z2):not(#z3):not(#z4):not(#z5):not(#z6):not(#z7):not(#z8):not(#z9)',SH=' body .rpsheet.rpsheet.rpsheet.rpsheet.rpsheet ',R='html[data-b14ra]'+Z+SH+'.rpverse.rpverse',N=R+':not(.b14big)',SCR=':is(.te,.sa,.enb)',B='html[data-bx17]'+Z+' body #app ';
var st=document.createElement('style');st.id='b17css';st.textContent=
/* the guru & śiṣya picture above the strip */
'html'+Z+' body .rpsheet.rpsheet.rpsheet.rpsheet:not(.recg):not(.g2d) .g3-pic2{display:none!important}html'+Z+' body .rpsheet.g3-gem.g3-gem.g3-gem .g3-st{margin-top:8px!important}'+
R+'{padding-left:9px!important;padding-right:7px!important;justify-content:flex-start!important;padding-bottom:16px!important}'+R+'>*{flex:0 0 auto!important}'+
R+'>'+SCR+','+R+'>.prb{flex:0 0 auto!important;max-height:none!important;min-height:0!important;justify-content:flex-start!important;align-items:flex-start!important;text-align:left!important}'+
N+' .ln{flex:0 0 auto!important;justify-content:flex-start!important;align-items:flex-start!important;text-align:left!important;height:auto!important;min-height:0!important;margin-top:0!important;margin-bottom:0!important;padding-top:0!important;padding-bottom:0!important}'+
N+' .ln .pd{text-align:left!important;margin:0!important;padding-top:0!important;padding-bottom:0!important;text-wrap:wrap!important}'+
N+' .ln .pd+.pd{margin-top:var(--g17,0)!important}'+N+' .ln+.ln{margin-top:calc(var(--g17,0px)*1.35 + 3px)!important}'+
N+' .prb .ln .pd{letter-spacing:-.012em!important;word-spacing:.06em!important;line-height:1.5!important}'+N+' .prb .ln .pd .wd{margin-left:0!important;margin-right:0!important;padding-left:1px!important;padding-right:1px!important}'+N+' .prb .ln .pd:not(.b14w){white-space:nowrap!important}'+N+' .prb .ln .pd.b14w{white-space:normal!important}'+
R+' .ln,'+R+' .ln .pd{text-align:left!important}'+
/* lotus, label, first row: close together, label at the left like the Verse label */
R+'>.prb{padding-top:31px!important;margin-top:12px!important;background-size:auto 28px!important;background-position:50% 0!important}'+R+'>.prb::before{align-self:flex-start!important;margin:0 0 5px 1px!important}'+R+'>.prb::after{display:none!important}'+
R+'.b17r>.prb{padding-top:0!important;background-image:none!important;margin-top:0!important}'+R+'.b17r>.prb::before{margin-bottom:12px!important}'+
R+'>'+SCR+'{padding-top:9px!important}'+N+'>'+SCR+' .pd{text-wrap:balance!important}'+R+'>'+SCR+' .pd{line-height:1.45!important}'+
/* one box */
B+'.gx5{display:none!important}'+B+'.bx17{display:block;position:relative;z-index:3;box-sizing:border-box;margin:-4px auto 0;padding:8px 13px 0;height:90px;border:1.5px solid #dcb05a;border-bottom:0;border-radius:16px 16px 0 0;background:linear-gradient(100deg,#fffdf6,#fdf0cd);color:#4a2a10;text-align:left}'+
'html[data-bx17][data-s14=N]'+Z+' body #app .bx17{margin-top:8px}'+
B+'.dh-slk3{margin-top:0!important;border:1.5px solid #dcb05a!important;border-top:0!important;border-radius:0 0 16px 16px!important;background:linear-gradient(100deg,#fffdf6,#fdf0cd)!important;position:relative!important;z-index:3!important;overflow:visible!important;box-shadow:0 5px 10px rgba(60,40,10,.14)!important}'+
B+'.dh-slk3 .slk3-c{position:absolute!important;top:-81px!important;right:11px!important;bottom:auto!important;left:auto!important;margin:0!important;padding:4px 11px!important}'+
'.bx-h{display:flex;align-items:center;gap:8px;height:29px}.bx-h img{width:28px}.bx-h b{font:700 23px/1 Georgia,"Times New Roman",serif;color:#7c3f10}'+
'.bx-p{display:flex;align-items:center;margin-top:5px;cursor:pointer}.bx-r{flex:none;width:44px;height:44px;border-radius:50%;display:flex;align-items:center;justify-content:center;z-index:1;margin-right:-12px;box-shadow:0 1px 4px rgba(60,40,10,.25)}.bx-r b{width:35px;height:35px;border-radius:50%;background:#fffaf0;font:800 12px/35px system-ui,sans-serif;text-align:center;color:#6b3410}'+
'.bx-q{flex:1;min-width:0;border:1px solid #e5c987;border-radius:10px;background:#fffaf0;padding:6px 10px 3px 21px;font:500 12px/1.5 system-ui,sans-serif}.bx-q u{display:block;text-decoration:none;height:6px;border-radius:9px;background:#eee0c4;overflow:hidden}.bx-q s{display:block;height:100%;border-radius:9px;background:linear-gradient(90deg,#f0c552,#e58a3b)}.bx-q em{font-style:normal;display:flex;justify-content:space-between;white-space:nowrap}';
document.head.appendChild(st);
render(1);
})();
