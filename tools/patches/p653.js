/* ===== b653 ===== */
/* b653 (25 Dec 2026). Owner: "shouldn't we still show everything in the app on screen? Are we focusing too much on practice on Home?"
   Homes d18 to d22: the choice (S.wy52) changes only the ORDER and gives a gold edge; every section of BX() is always there. One slim line "For you today" is the next chosen thing, not always practice.
   S.wy52=['n'] = the question was skipped: normal order, the line offers today's name. A new section = one entry in BX() (b651); it appears in all five. */
(function(){
 var W=window,Y=W.x51,Z=W.x52;if(!Y||!Z)return;var HM=Y.HM,T=t34,K={book:'l',mala:'c',lamp:'p',read:'r',ppl:'g',ear:'s'};
 function own(A){return S.wy52&&S.wy52[0]==='n'?[]:A}
 function secs(A){var B=Y.BX();B.forEach(function(b,i){b.k=K[b.i]||'';var j=A.indexOf(b.k);b.on=j>=0;b.o=j>=0?j:50+i;b.big=b.p[0].replace('-s.jpg','.jpg')});return B.sort(function(a,b){return a.o-b.o})}
 function line(A){var k,x,c,i,t,a,b,n=null,l=T('For you today','ఈరోజు మీ కోసం','आज आपके लिए');
  if(!A.length){try{n=S.tdnOff?null:tdnPick()}catch(e){}}
  if(n){var w=n[1][0];c='#a87408';i=Y.IC.lamp;t=T('Today’s name','నేటి నామం','आज का नाम')+' · '+(S.lang==='te'?tdnTe(w):w);a='data-act="tdnsh"';b=T('See','చూడండి','देखें')}
  else{if(!A.length)A=['r'];k=Z.next(A);if(!k)l=T('Today’s sadhana is offered 🙏','ఈరోజు సాధన సమర్పితం 🙏','आज की साधना अर्पित 🙏');k=k||A[0];x=Z.IT[k].g();c=Z.IT[k].c;i=Z.ic(k);a=x.a;
   t=k==='l'?(x.d?x.b:Y.vno(todayV()||1)+' · '+Y.mins()+' '+T('min','నిమి.','मिनट')):x.t;b=x.d?T('Open','తెరవండి','खोलें'):k==='l'||k==='c'?T('Begin','మొదలు','शुरू'):T('Open','తెరవండి','खोलें')}
  return '<button class="sl53" '+a+' style="--t:'+c+'"><i>'+i+'</i><span><small>'+l+'</small><b>'+t+'</b></span><em>'+b+'</em></button>'}
 function pic(b,big){return '<img src="'+(big?b.big:b.p[0])+'" alt="" style="object-position:'+b.p[1]+'">'}
 function bt(b,h,c){return '<button '+b.a+' class="'+(b.on?'on ':'')+(c||'')+'" style="--t:'+b.c+'">'+h+'</button>'}
 function foot(){return Z.foot().replace(/<button data-m52="all">.*?<\/button>/,'')}
 function H(f){return Z.wrap(function(A){A=own(A);return f(secs(A),line(A))+foot()})}
 HM.d18=H(function(B,l){return Y.ban51()+l+'<div class="bx53 n'+B.length+'">'+B.map(function(b){return bt(b,'<i>'+Y.IC[b.i]+'</i><b>'+b.t+'</b>')}).join('')+'</div>'});
 HM.d19=H(function(B,l){return Z.top()+'<div class="sh53"><svg viewBox="0 0 320 190" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><g fill="#f4d79a" stroke="#c98f2c" stroke-width="1.500" stroke-linejoin="round"><path d="M20 190v-88h26v88zM274 190v-88h26v88zM12 102h42l-6-12H18zM266 102h42l-6-12h-30z"/><path d="M52 190V74h216v116h-49v-56a59 59 0 00-118 0v56zM44 74h232l-14-16H58zM70 58h180l-13-15H83zM98 43h124l-13-14H111zM126 29h68l-9-13h-50z"/><path d="M160 16V3M154 16c0-6 12-6 12 0M140 16c0-5 9-5 9 0M171 16c0-5 9-5 9 0" fill="none"/></g></svg><img src="icon-512.png" alt=""></div>'+l+'<div class="dr53 n'+B.length+'">'+B.map(function(b){return bt(b,'<span>'+pic(b,1)+'</span><b>'+b.t+'</b>')}).join('')+'</div>'});
 HM.d20=H(function(B,l){return Z.top()+l+'<div class="ls53">'+B.map(function(b){return bt(b,pic(b)+'<span><b>'+b.t+'</b><small>'+b.s+'</small></span><u>›</u>')}).join('')+'</div>'});
 HM.d21=H(function(B,l){var N=B.length,pt='';for(var i=0;i<16;i++)pt+='<path transform="rotate('+i*22.5+' 100 100)" d="M100 100C84 70 86 36 100 6c14 30 16 64 0 94z"/>';
  return Z.top()+'<div class="lo52 lo53 n'+N+'"><svg viewBox="0 0 200 200" aria-hidden="true">'+pt+'</svg><img src="icon-512.png" alt="">'+B.map(function(b,i){var a=(-90+i*360/N)*Math.PI/180;return '<button '+b.a+' class="'+(b.on?'on':'')+'" style="--t:'+b.c+';left:'+(50+38.500*Math.cos(a)).toFixed(1)+'%;top:'+(50+38.500*Math.sin(a)).toFixed(1)+'%"><i>'+Y.IC[b.i]+'</i><b>'+b.t+'</b></button>'}).join('')+'</div>'+l});
 HM.d22=H(function(B,l){return Z.top()+l+'<div class="wl53 n'+B.length+'">'+B.map(function(b,i){return bt(b,pic(b,1)+'<b>'+b.t+'</b>',i===0?'w1':i<3||B.length>7&&i<5?'w2':'w3')}).join('')+'</div>'});
 var c=document.createElement('style');c.id='b653css';c.textContent=__CSS__;document.head.appendChild(c);
 if(/^d(1[89]|2[0-2])$/.test(S.nh36||''))try{render(1)}catch(e){}
})();
