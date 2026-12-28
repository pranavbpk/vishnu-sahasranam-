
/* ===== b668 ===== */
/* b668 (28 Dec 2026). Owner's fourth list of 28 Dec, only in Pearl, Moonlight, Lotus, Srirangam night.
   Files: a (Back goes where you came from, one screen for each thing, title, tabs), b (Practice, You), c (Satsang), joined into one function.
   Data (all on this phone): S.tt68 title design '' silk | 'g' garland | 'p' plain; S.nv68 1 = three tabs were made the default once; S.wv68 {videoId:day} talks watched, S.lw68 last talk opened; S.fd68 which groups of You are open.
   Pages: so = organise a satsang (was a second Satsang screen). */
(function(){
 var W=window,H=W.x56,Y=W.x51,Q=W.x54,Z=W.x67,D=document;if(!H||!Z)return;var T=t34,X=Y.X,esc=Y.esc,PG=Q.PG,SY='art/sty/sym/',P='img/story/',pg=Z.pg,st=Z.st,li=Z.li,L3=Z.L3,s6=Z.s6,I=Z.I,IC=Z.IC,dt=Z.dt,tile=Z.tile,me=Z.me,c;
 function $(q,o){return (o||D).querySelector(q)}
 function b(a,t,k){return '<button data-m68="'+a+'"'+(k?' class="'+k+'"':'')+'>'+t+'</button>'}
 if(!S.nv68){S.nv68=1;S.lay67='t'}

 /* ================= where was I: Back returns to the page you came from ================= */
 var ST=[],KD='',PY=0,RQ=0,TM=0,BUSY=0,CN=0;
 function now(){return {v:view,ht:HT,hms:HMS||'',ow:OWNP||'',lp:LP||'',sc:Q.sec()||'',sk:H.sk(),y:0,c:CN}}
 function same(a,b){return !!a&&!!b&&a.v===b.v&&a.ht===b.ht&&a.hms===b.hms&&a.ow===b.ow&&a.lp===b.lp&&a.sc===b.sc}
 function bare(a){return a.v==='home'&&!a.hms&&!a.ow&&!a.lp&&!a.sc}
 function shown(e){return e&&e.getClientRects().length>0}
 function isBack(e){var a=e.getAttribute('data-act')||'',v=e.getAttribute('data-v')||'';return (/hd54/.test(e.parentNode.className)&&e===e.parentNode.firstElementChild)||a==='lpclose'||a==='sorgx'||a==='soout'||(a==='mesub'||a==='ownp')&&!v||a==='ht'&&!!e.closest('.fth')||(!!e.closest('.fth')&&/^\s*(‹|✕|←)/.test(e.textContent))||/^(Back|Close|వెనుక|వెనక్కి|పక్కన|పైకి|पीछे|वापस)/.test(e.getAttribute('aria-label')||'')&&!!e.closest('.fth,.hd54,.fnp,.ovl')||/^\s*(‹|←)\s*(Back|వెన|पीछे|वापस)/.test(e.textContent)}
 W.navA68=function(e){if(!st()||BUSY)return;var t=e.target;if(!t||!t.closest)return;var x=t.closest('button,a,[data-act],[role=button]');if(x&&x.closest('[data-m54^="s:"]')){SORG=false;SOPEN=''}if(!shown(x))return;KD=x.closest('.htabs')?'root':isBack(x)?'back':'fwd';CN++;PY=scrollY;ask()};
 function ask(){if(RQ)return;RQ=1;var f=function(){if(!RQ)return;RQ=0;clearTimeout(TM);try{step();bk()}catch(x){console.log('b668',x)}};requestAnimationFrame(f);TM=setTimeout(f,160)}
 function step(){if(!st()){ST=[];return}if(Q.sec()&&view==='home'&&HT!=='today'&&HT!=='sat')Q.set('');var n=now(),t=ST[ST.length-1],k=KD,i;KD='';
  if(!t){ST=bare(n)?[n]:[home0(),n];return}
  if(same(t,n)){t.sk=n.sk;return}
  if(k==='root'){ST=n.sc&&n.sc!=='sa'?[home0(),n]:[n];return}
  /* an opened thing was closed: a verse, a full chant, a page of You */
  if(k!=='back'&&(t.v!=='home'&&n.v==='home'&&bare(n)||t.lp&&!n.lp&&bare(n)))k='back';
  if(k==='back'){i=ST.length-2;while(i>0&&ST[i].v!=='home')i--;if(i<0){ST=[n];return}
   if(ST[i].v!=='home'){ST=[n];return}
   var p=ST[i];ST=ST.slice(0,i+1);if(!same(p,n))go(p);else{scrollTo(0,p.y)}return}
  if(!k&&t.c===CN){n.y=0;ST[ST.length-1]=n;if(ST.length>1&&same(ST[ST.length-2],n))ST.pop();return}
  t.y=PY;for(i=0;i<ST.length;i++)if(same(ST[i],n)){ST=ST.slice(0,i+1);return}
  ST.push(n);if(ST.length>24)ST.splice(1,1)}
 /* Practice or You opened from another page: show a way back there */
 function bk(){var f=$('#app > .fth'),t=ST[ST.length-1],p=ST[ST.length-2];if(!f||!t||!p||!bare(t)||[].some.call(f.querySelectorAll('button'),shown)||(t.ht!=='prac'&&t.ht!=='me')||bare(p)&&p.ht==='today')return;addBk(f)}
 function addBk(f){var x=D.createElement('button');x.className='bk68';x.setAttribute('data-m68','back');x.setAttribute('aria-label',T('Back','వెనుక','पीछे'));x.textContent='‹';f.insertBefore(x,f.firstChild)}
 function home0(){return {v:'home',ht:'today',hms:'',ow:'',lp:'',sc:'',sk:H.sk(),y:0,c:-1}}
 function go(p){BUSY=1;try{view='home';HT=p.ht;LP=p.lp;OWNP=p.ow||null;HMS='';if(SORG&&p.sc!=='so')SORG=false;H.sk(p.sk);Q.set(p.sc);if(p.hms){X.act('mesub',p.hms)}else render(1)}finally{BUSY=0}scrollTo(0,p.y||0);setTimeout(function(){scrollTo(0,p.y||0)},30)}
 W.nav68=function(){ST=[];KD='';RQ=0;clearTimeout(TM)};
 /* one screen for each thing: the old Satsang page and the old journey open the new pages */
 function remap(){if(!st()||view!=='home')return;var s=Q.sec();
  if(HMS==='jr'&&HT==='me'){HMS='';HT='today';OWNP=null;LP='';Q.set('jo');return}
  if(HT==='sat'&&!LP&&!HMS&&!OWNP){HT='today';Q.set(SORG?'so':'sa');return}
  if(s==='sa'&&SORG)Q.set('so');else if(s==='so'&&!SORG)Q.set('sa');else if(SORG&&s!=='so')SORG=false}
 var rn=render;render=function(){try{remap()}catch(e){}var r=rn.apply(this,arguments);try{if(st()&&!BUSY)ask();late()}catch(e){console.log('b668',e)}return r};
 Z.NP.so=['lot','#1d6fb8','#0d3f7c',function(){return T('Organise a satsang','సత్సంగం నిర్వహించండి','सत्संग आयोजित करें')},'sa'];Q.IC.so=H.K.lamp;PG.so=function(){return {nt:1,L:[],h:'<div class="so68">'+satOrgView().replace(/<div class="sc-bt"[^>]*><button class="chip" data-act="sorgx">[\s\S]*?<\/button><\/div>/,'')+'</div>'}};

 /* ================= after each drawing ================= */
 function late(){var s=st(),de=D.documentElement,f=$('#app > .fth');de.setAttribute('data-tt68',s?S.tt68||'s':'');
  /* a page of You that had no way back */
  if(s&&f&&view==='home'&&![].some.call(f.querySelectorAll('button'),shown)&&(HMS||LP||OWNP||['today','prac','me','sat'].indexOf(HT)<0))addBk(f);
  /* the button that goes back is always on the left */
  if(s&&f&&view==='home'){var q=[].filter.call(f.querySelectorAll('button'),isBack)[0];if(q&&f.firstElementChild!==q&&q.parentNode===f)f.insertBefore(q,f.firstChild)}
  if(W.lateB68)W.lateB68(s)}

 /* ================= Home: title and tabs ================= */
 W.tb68=function(TB){if(!st())return '';return '<div class="tb68" role="tablist">'+[['me','lot',T('My sadhana','నా సాధన','मेरी साधना')],['to','dip',T('Today','ఈరోజు','आज')],['ex','pad',T('Learn','నేర్చుకుందాం','सीखें')]].map(function(a){return '<button role="tab" class="k-'+a[0]+'" data-m67="tb:'+a[0]+'" aria-selected="'+(TB===a[0])+'"><i>'+s6(a[1])+'</i><b>'+a[2]+'</b></button>'}).join('')+'</div>'};
