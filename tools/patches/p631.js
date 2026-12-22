/* ===== b631 ===== */
/* b631 (22 Dec 2026). Owner's list of 22 Dec. Reader part: pictures always whole; no line cut on the left; one-line meaning
   above the verse, full meaning below (Reading page: default in Tiruppāvai, chosen per stotra in Aa › Layout, S.ly31[id]);
   letters / Easy / Scroll / Full screen always on the page; All › One page builder (code inside b620). */
(function(){
 var W=window;
 function T(e,t,h){return S.lang==='te'&&t?t:S.lang==='hi'&&h?h:e}
 function id(){var a=W.b20At&&b20At();return a?a.c:'tp'}
 function mode(){var v=(S.ly31||{})[id()];return v==='page'||v==='one'?v:id()==='tp'?'page':'one'}
 var lay30=W.lay28,fit30=W.fit28;
 W.lay28=function(n,p,g,v,h,mn,m,l){if(mode()!=='page')return lay30.apply(this,arguments);
  var gt=(/<p class="g26">([\s\S]*?)<\/p>/.exec(g||'')||[])[1]||'',i=v.indexOf('</div>',v.indexOf('class="t20-n"')),
   nm=(/<\/span>([\s\S]*)$/.exec(v.slice(v.indexOf('<div class="t20-n">'),i))||[])[1]||'',a=v.indexOf('<div class="t20-n">'),v2=a>=0?v.slice(0,a)+v.slice(i+6):v;
  return '<div class="ly31">'+(p?'<div class="l31-p">'+p+'</div>':'')+'<div class="l31-h"><b>'+nm+'</b>'+(h?'<button class="l3-hw" data-l30="how">🗣 '+T('How to read','ఎలా చదవాలి','कैसे पढ़ें')+'</button>':'')+'</div>'
   +(gt?'<p class="l31-g">'+gt+'</p>':'')+v2+(mn||'')+'<div class="ly30" hidden><div hidden>'+(h||'')+'</div></div></div>'};
 W.fit28=function(O){if(!O||O.querySelector('.ly31'))return;return fit30.apply(this,arguments)};
 W.aa29=function(){var o=mode(),b=function(k,t){return '<button data-a28p="ly:'+k+'"'+(o===k?' aria-pressed="true"':'')+'>'+t+'</button>'};
  return '<div class="aa-s"><small>'+T('Layout of this stotra','ఈ స్తోత్రం అమరిక','इस स्तोत्र का रूप')+'</small><div class="aa-g">'+b('page',T('Reading page','చదివే పేజీ','पढ़ने का पेज'))+b('one',T('One screen','ఒకే స్క్రీన్','एक स्क्रीन'))+'</div></div>'};
 var c=document.createElement('style');c.id='b631css';c.textContent=
  /* nothing cut on the left */
  '#b20tp .ly30 .t20-v .t20-l{padding:1px 0 1px 18px!important;text-indent:-18px!important}#b20tp .ly30 .t20-v.ez .t20-l,#b20tp.nk .ly30 .t20-v .t20-l{padding-left:0!important;text-indent:0!important}#b20tp .ly30 .t20-v.au .t20-l{padding-left:0!important;text-indent:0!important}'
  /* whole pictures */
  +'#b20tp .l3-p{background:transparent!important;border:0!important;display:flex;justify-content:center}#b20tp .l3-p img{width:auto!important;max-width:100%!important;object-fit:contain!important;object-position:50% 50%!important;border-radius:14px!important}'
  +'#b20tp.nk .t20-g .t20-i,#b20tp .t20-g .t20-i{object-fit:contain!important;object-position:50% 50%!important;background:#f3e6c8}'
  +'#b20tp .l31-p{display:flex;justify-content:center}#b20tp .l31-p img.t20-i{width:auto!important;height:auto!important;max-width:100%!important;max-height:30vh!important;aspect-ratio:auto!important;object-fit:contain!important;background:transparent!important;border-radius:14px;cursor:zoom-in}'
  +'#b20tp .ly31{display:flex;flex-direction:column;gap:10px;width:100%;min-width:0}#b20tp .ly31>*{flex:none}#b20tp .ly31>[hidden]{display:none}'
  +'#b20tp .l31-h{display:flex;align-items:center;gap:8px;min-height:36px}#b20tp .l31-h b{flex:1;font-size:1.12rem;color:#7a1f2b}#b20tp .l31-h small{display:inline-block;margin-left:4px;padding:2px 9px;border-radius:99px;background:#ffedbd;color:#7a5200;font-size:13px}'
  +'#b20tp .l31-g{margin:0;padding:9px 14px;border-radius:14px;background:#fff3d6;border-left:4px solid #d9a62e;color:#6d1a27;font-weight:700;font-size:calc(var(--f) - 1px);line-height:1.45}'
  +'#b20tp .ly31 .t20-v{margin:0;padding:12px 14px}#b20tp .ly31 .t20-m{margin:0}#b20tp .ly31 .t20-m:not(.t23-h) summary .t20-sg{display:inline-flex!important}'
  +'#b20tp:has(.ly31) .g26{display:none}#as27{display:none!important}'
  +'#b20tp.chant .t20-c>.t20-i{width:auto!important;height:auto!important;max-width:100%!important;max-height:26vh!important;aspect-ratio:auto!important;object-fit:contain!important;margin:8px auto 0;border-radius:14px;background:transparent!important;display:block}#b20tp.chant .t20-k{min-height:200px;padding:12px}#b20tp.chant .t20-k p{overflow-wrap:anywhere;max-width:100%}#b20tp.chant .t20-k .c{font-size:calc(var(--f)*1.3)}#b20tp.chant .t22-w{white-space:normal}'
  /* the tool row */
  +'#b20tp .tb31{display:flex;align-items:center;gap:7px;flex-wrap:nowrap;margin-top:4px;padding-bottom:3px}#b20tp .tb31 .t20-sg button{min-height:38px;padding:0 11px}#b20tp .tb31-b{min-height:40px;padding:0 11px;border:1.5px solid #d9b56a;border-radius:99px;background:#fff;white-space:nowrap}#b20tp .tb31-b[aria-pressed="true"]{background:#0f6b6b;color:#fff;border-color:#0f6b6b}#b20tp .tb31-b.i{margin-left:auto;width:42px;padding:0;font-size:18px}'
  +'@media(max-width:359px){#b20tp .tb31{gap:4px}#b20tp .tb31 button{padding:0 7px!important;font-size:13px}}'
  /* one page */
  +'#b20tp .o31-s{display:flex;border:1.5px solid #d9b56a;border-radius:99px;overflow:hidden;background:#fff;margin:0 0 10px}#b20tp .o31-s button{flex:1;min-height:42px}#b20tp .o31-s button[aria-pressed="true"]{background:#7a1f2b;color:#fff}'
  +'#b20tp .o31-p{background:#fff;border:1.5px solid #d9b56a;border-radius:16px;padding:4px 14px 6px;margin-bottom:12px}#b20tp .o31-h{display:flex;width:100%;align-items:center;gap:10px;text-align:left;min-height:52px}#b20tp .o31-h span{flex:1;min-width:0}#b20tp .o31-h b{display:block;font-size:1rem;color:#7a1f2b}#b20tp .o31-h small{display:block;font-weight:500;font-size:.84rem;color:#6b5443}#b20tp .o31-h i{font-style:normal;color:#fff;background:#0f6b6b;border-radius:99px;padding:9px 14px}'
  +'#b20tp .o31-l{margin:8px 0 6px;font-weight:700;font-size:.84rem;color:#6b5443}#b20tp .o31-g{display:flex;flex-wrap:wrap;gap:7px;margin-bottom:6px}#b20tp .o31-c{min-height:42px;padding:0 13px;border:1.5px solid #e0c890;border-radius:12px;background:#fffdf8}#b20tp .o31-c[aria-pressed="true"]{background:#e2f1ee;border-color:#0f6b6b;color:#0b5050}#b20tp .o31-r{margin:6px 0 10px;font-weight:600}#b20tp .o31-r select{font:600 16px system-ui;min-height:42px;padding:0 10px;border-radius:10px;border:1.5px solid #d9b56a;background:#fff;color:#2e2220}'
  +'#b20tp .o31-n{display:grid;grid-template-columns:repeat(auto-fill,minmax(46px,1fr));gap:6px;margin-bottom:8px}#b20tp .o31-n button{border:1.5px solid #ecdcb8;border-radius:10px;background:#fff}#b20tp .o31-n button[aria-pressed="true"]{background:#0f6b6b;color:#fff;border-color:#0f6b6b}'
  +'#b20tp .o31-v{padding:8px 14px 14px;margin-bottom:12px}#b20tp .o31-nm{display:flex;width:100%;align-items:center;gap:8px;text-align:left;font-size:1.02rem;color:#7a1f2b;font-weight:700}#b20tp .o31-nm small{padding:2px 9px;border-radius:99px;background:#ffedbd;color:#7a5200;font-size:13px}#b20tp .o31-nm i{margin-left:auto;font-style:normal;color:#b08a45}'
  +'#b20tp .o31-im{display:flex;justify-content:center;margin:2px 0 10px}#b20tp .o31-im .t20-i{width:auto!important;height:auto!important;max-width:100%!important;max-height:26vh!important;aspect-ratio:auto!important;object-fit:contain!important;border-radius:12px;background:transparent!important}'
  +'#b20tp .o31-gl{margin:0 0 8px;font-weight:700;color:#6d1a27;font-size:calc(var(--f) - 2px);line-height:1.45}#b20tp .o31-ls .g{display:block;height:12px}#b20tp .o31-t{font:600 var(--f)/1.5 "Noto Serif Telugu","Tiro Devanagari Sanskrit",system-ui,serif;color:#3b1d12;overflow-wrap:anywhere;margin-top:5px}#b20tp.lat .o31-t{font-family:system-ui,-apple-system,sans-serif}#b20tp .o31-a{font:500 calc(var(--f) - 3px)/1.45 "Noto Serif Telugu","Tiro Devanagari Sanskrit",system-ui,sans-serif;color:#0b5c5c;overflow-wrap:anywhere}#b20tp .o31-a.big{font-size:var(--f);margin-top:5px}#b20tp .o31-ls .in{padding-left:16px}#b20tp .o31-f{margin:10px 0 0;padding-top:9px;border-top:1px dashed #ecdcb8;font-size:calc(var(--f) - 2px);line-height:1.6}#b20tp .o31-e{text-align:center;color:#6b5443}';
 document.head.appendChild(c);
})();

/* ---------- b631 stotra engine: every stotra learns with the Sahasranamam screens ----------
   A stotra is one more "track" (see b338): practice, revision, recordings, journey, Today and Revise are the same code; only the
   text, meanings, pictures, sound and progress change. TO ADD A STOTRA: put its files in content/stotras, pictures in img/<id>,
   recordings later in audio/<id>, and add ONE entry to ST31 (skill: add-stotra-sloka-guru). b = number base for recordings (never reuse).
   text: {parts:[{k,lb,chip,l:[lines],t:[Telugu lines]}]}, script 'sa' (Devanagari l) or 'te' (Telugu l).
   mean: {m:{"1":{c,ct,ch,en,te,hi}}} by position (1 = first part). audio: {"1":[start of each line in seconds]} + audio/<id>/p01.m4a.
   No recording: a silent clip of the right length keeps every screen, turn and highlight working ("read along"). */
var ST31={hc:{id:'hc',st:1,b:6000,p:0,c:43,name:'Hanuman Chalisa',te:'హనుమాన్ చాలీసా',hi:'हनुमान चालीसा',ic:'🙏',im:'img/hc/c1.webp',sub:'40 verses and 3 dohās · Tulasīdās',script:'sa',
 text:'content/hanuman-chalisa.json',mean:'content/stotras/hanuman-chalisa-meanings.json',audio:'content/stotras/hanuman-chalisa-audio.json',dir:'audio/hc',pic:function(k){return 'img/hc/'+k+'.webp'},nopic:{d2:1}}};
var ST31D={},ST31S={};
function st31O(id){return (ST31&&ST31[id])||null}
function st31On(){return !!(typeof ST31!=='undefined'&&ST31&&ST31[TRK])}
function st31T(e,t,h){return S.lang==='te'&&t?t:S.lang==='hi'&&h?h:e}
function st31V(n){return V[vIdx(+n)]||{}}
function st31Nm(n){return st31V(n).lb||'Verse '+n}
function st31Sil(n){var v=st31On()&&st31V(n);return !!(v&&v.sil)}
function st31Lbl(n){var t=trkO(TRK);return '<div class="g7-lbl"><span class="g7-lo">'+t.ic+'</span><b>'+st31T(t.name,t.te,t.hi)+'</b><i>·</i><span><em class="g7-vn">'+st31Nm(n)+'</em></span></div>'}
/* a quiet clip of the right length (plain <audio>, 8 kHz), shared between verses of the same length */
function st31Wav(sec){var k=Math.round(sec*4)/4;if(ST31S[k])return ST31S[k];var sr=8000,n=Math.round(sr*k),ab=new ArrayBuffer(44+n),v=new DataView(ab),u=new Uint8Array(ab),w=function(o,t){for(var i=0;i<t.length;i++)v.setUint8(o+i,t.charCodeAt(i))};
 w(0,'RIFF');v.setUint32(4,36+n,true);w(8,'WAVE');w(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,sr,true);v.setUint32(28,sr,true);v.setUint16(32,1,true);v.setUint16(34,8,true);w(36,'data');v.setUint32(40,n,true);u.fill(128,44);
 return ST31S[k]=URL.createObjectURL(new Blob([ab],{type:'audio/wav'}))}
function st31Build(id){var o=ST31[id],d=ST31D[id],P=d.text.parts,mx=0,V2=[],C2={},D2={te:{},sa:{}},M2={},MP={},MC={},K=0,mm=(d.mean||{}).m||{};
 P.forEach(function(p){if(/^\d+$/.test(p.chip||''))mx=Math.max(mx,+p.chip)});
 var up=function(l){return l.replace(/ड़|ड़/g,'ౚ').replace(/ढ़|ढ़/g,'ౙ').replace(/[\u0900-\u0963]/g,function(c){return String.fromCharCode(c.charCodeAt(0)+0x300)})},dn=function(l){return l.replace(/ౚ/g,'ड़').replace(/ౙ/g,'ढ़')},
  cl=function(l){return trkCl(l).replace(/(\S)-(\S)/g,'$1 $2')};
 P.forEach(function(p,i){var n=/^\d+$/.test(p.chip||'')?+p.chip:p.chip||mx?mx+(++K):i+1,L=p.l.filter(function(x){return x!=='~'&&x.charAt(0)!=='@'}),te=(o.script==='te'?L:p.t||L.map(up)).map(cl),sa=(o.script==='sa'?L:L.map(function(x){return b10Sc.d(x)})).map(cl),
   h=Math.ceil(L.length/2)||1,two=function(a){return [a.slice(0,h).join(' '),a.slice(h).join(' ')]},syl=function(l){return l.split(/[\s-]+/).filter(Boolean).length};
  te=two(te);sa=two(sa);var pr=te.map(function(l){return b20Ez(l,'l',1)}),a=(d.audio||{})[i+1],t1=syl(pr[0])*.3+.5,t2=syl(pr[1])*.3+.4;
  var v={n:n,sa:sa,te:te,pr:pr,en:te.map(function(l){return b20L(l)}),tip:'',trk:id,key:id+':'+(i+1),lb:/^\d+$/.test(p.chip||'')||!p.lb?'Verse '+n:p.lb,chip:p.chip||String(n),pi:o.pic&&!(o.nopic||{})[p.k]?o.pic(p.k||n):'',pos:i+1};
  if(a){v.au=o.dir+'/p'+('0'+(i+1)).slice(-2)+'.m4a';C2[n]=a[h]||0}else{v.sil=1;Object.defineProperty(v,'au',{get:function(){return st31Wav(t1+t2)},enumerable:true});C2[n]=t1}
  V2.push(v);D2.te[n]=te.map(function(l){return b20Ez(l,'t',1)});D2.sa[n]=sa.map(function(l){return dn(b20Ez(up(l),'d',1))});
  var m=mm[i+1],j=function(c,x){return (c?String(c).replace(/[.।!?]?$/,function(z){return z||'.'})+' ':'')+(x||'')};if(m){M2[n]={w:[],v:[j(m.c,m.en),j(m.ct,m.te),j(m.ch||m.c,m.hi||m.en)]};MC[n]=st31T(m.c,m.ct,m.ch)}
  if(v.pi)MP[n]=1});
 return {V:V2,CUTS:C2,CUTJ:{},DASH:D2,M:M2,PADA:{},BEN:{},GX:{},MPIC:MP,MCAP:MC}}
/* the text is kept on the phone, so the stotra opens at once and offline */
function st31Load(id,cb){var o=ST31[id];if(!o)return;if(ST31D[id]){cb&&cb();return}var ck='sg_st31_'+id,c=null;try{c=JSON.parse(localStorage.getItem(ck)||'null')}catch(e){}
 var get=function(u){return fetch(u).then(function(r){return r.ok?r.json():{}}).catch(function(){return {}})};
 var net=Promise.all([get(o.text),get(o.mean),get(o.audio)]).then(function(r){if(!r[0].parts)return;var d={text:{parts:r[0].parts},mean:{m:r[1].m||{}},audio:r[2]||{}};try{localStorage.setItem(ck,JSON.stringify(d))}catch(e){}
  if(!ST31D[id]){ST31D[id]=d;cb&&cb()}});
 if(c&&c.text&&c.text.parts){ST31D[id]=c;cb&&cb()}return net}
function st31Go(id){var go=function(){if(TRK!==id){if(!st31On())S.vtrk31=TRK;trkUse(id)}S.off31=S.off31||{};delete S.off31[id];LP='';HP='';HMS='';panel='';OWNP=null;view='home';HT='today';RVM.br=0;RVM.sel=[];RVM.rng=-1;RVM.flt='';sv();render(1);scrollTo(0,0);
  var t=trkO(TRK),x=document.createElement('div');x.className='mvtoast t31 notr';x.textContent=st31T('Learning now: ','ఇప్పుడు నేర్చుకుంటున్నది: ','अभी सीख रहे हैं: ')+(st31On()?st31T(t.name,t.te,t.hi):st31T('Vishnu Sahasranamam','విష్ణు సహస్రనామం','विष्णु सहस्रनाम'));document.body.appendChild(x);setTimeout(function(){x.remove()},2600)};
 if(id==='vsn')id=st31On()?S.vtrk31||'vsn':'vsn';if(!ST31[id])return go();st31Load(id,go)}
/* Today's practice: rows for the stotras that are not on screen now, from their saved progress */
function st31Day(id){var p=(S.trk||{})[id]||{},t=parseD(tdy()),dv=(p.dayv||{})[tdy()]||{},L=(dv.l||[]).map(Number),R=(dv.r||[]).map(Number).filter(function(n){return L.indexOf(n)<0}),VV=id==='vsn'?(TRKD.vsn||{}).V:(TRKD[id]||{}).V,nm=function(n){var v=(VV||[]).filter(function(x){return x.n===n})[0];return v&&v.chip||String(n)};
 var due=Object.keys(p.rev||{}).map(Number).filter(function(n){var r=p.rev[n];return (p.learned||[]).indexOf(n)>=0&&r&&r.due&&parseD(r.due)<=t&&L.indexOf(n)<0&&R.indexOf(n)<0}).sort(function(a,b){return a-b}),nw=[];
 if(VV&&p.doneDay!==tdy())for(var i=p.pos||0;i<VV.length&&nw.length+L.length<(S.pace||1);i++)if((p.learned||[]).indexOf(VV[i].n)<0)nw.push(VV[i].n);
 var ok=function(n){return {n:n,d:nm(n),ok:1}},no=function(n){return {n:n,d:nm(n)}};return {rv:R.map(ok).concat(due.map(no)),nw:L.map(ok).concat(nw.map(no))}}
function st31Src(id,o){todaySrc({id:'st_'+id,kind:'learn',name:o.name,ic:o.ic,img:function(){return o.im||IMG},zoom:o.im?'cover':'190%',act:'st31go',v:id,who:function(){if(id==='vsn')return st31On();return TRK!==id&&!!(S.trk&&S.trk[id])&&!(S.off31||{})[id]&&!!TRKD[id]},rev:function(){return st31Day(id).rv},nw:function(){return st31Day(id).nw}})}
/* Learn and "Change": cards */
function st31Rows(){return Object.keys(ST31).map(function(k){var o=ST31[k],l=trkProg(k),on=TRK===k||(S.trk&&S.trk[k]);return '<button class="rli lrow" data-act="st31go" data-v="'+k+'"><span class="lci lci-im" style="background-image:url(\''+o.im+'\');background-size:cover;background-position:50% 20%"></span><span class="rlt"><b>'+o.name+'</b><small>'+(on?l+' of '+o.c+' learned':'Not started')+'</small></span><span class="rla">›</span></button>'}).join('')}
function st31Lib(){return '<div class="rlh">MORE STOTRAS</div><div class="vpl">'+Object.keys(ST31).map(function(k){var o=ST31[k],l=trkProg(k),on=TRK===k,en=on||(S.trk&&S.trk[k]);
 return '<button class="vpr'+(on?' on':'')+'" data-act="st31go" data-v="'+k+'"><i style="background:url(\''+o.im+'\') 50% 15%/cover"></i><span><b>'+o.name+'</b><small>'+o.sub+' · '+l+' of '+o.c+' learned</small></span>'+(on?'<u>Learning</u>':'<s>›</s>')+'</button>'+(en&&!on?'<button class="off31" data-act="st31off" data-v="'+k+'">'+((S.off31||{})[k]?'＋ Show on Today again':'✕ Do not show on Today')+'</button>':'')}).join('')+'</div><div class="mute" style="padding:4px 6px 14px;font-size:.86rem">Every stotra has the same daily practice, revision and recording, and keeps its own progress.</div>'}
function st31Now(){if(!st31On())return '';var o=trkO(TRK);return '<div class="rlh">LEARNING NOW</div><div class="vpl"><button class="vpr on" data-act="slkgo"><i style="background:url(\''+o.im+'\') 50% 15%/cover"></i><span><b>'+o.name+'</b><small>'+S.learned.length+' of '+V.length+' learned</small></span><u>Learning</u></button></div>'}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-act="st31off"]');if(!b)return;e.stopPropagation();e.preventDefault();var k=b.getAttribute('data-v');S.off31=S.off31||{};if(S.off31[k])delete S.off31[k];else S.off31[k]=1;sv();render()},true);
(function(){
 /* words and numbers on the shared screens */
 function fix(h){if(!st31On())return h;var N=V.length;V.forEach(function(v){if(v.lb==='Verse '+v.n)return;var n=v.n;
   h=h.replace(new RegExp('\\b[Vv]erse '+n+'\\b(?! of)','g'),v.lb).replace(new RegExp('(data-v="'+n+'"[^>]*>(?:<b>)?(?:▶ Play )?)'+n+'(?=<)','g'),'$1'+v.chip).replace(new RegExp('(<(?:i|span)(?: class="(?:nw|ok|due|vsn)")[^>]*>(?:✓ )?)'+n+'(?=[ <])','g'),'$1'+v.chip)});
  return h.replace(/Any of the 108 verses/g,'Any of the '+N+' verses').replace(/Browse all 108 verses/g,'Browse all '+N+' verses').replace(/All 108 verses/g,'All '+N+' verses').replace(/number from 1 to 108/g,'number from 1 to '+N)
   .replace(/<button data-act="mvrng" data-v="\d+"[^>]*>(\d+)–(\d+)<\/button>/g,function(m,a,b){return +a>N?'':+b>N?(st31V(a).chip!==a?m.replace(a+'–'+b,st31V(a).chip+'–'+st31V(N).chip):m.replace('–'+b,'–'+N)):m})
   .replace(/<button class="rvfc" data-act="paray">[\s\S]*?<\/button>/g,'')
   .replace(/(<div class="mvcf">)([\s\S]*?)(<\/div>)/g,function(m,a,b,c){return a+b.replace(/<span>(\d+)<\/span>/g,function(q,n){return '<span>'+(st31V(n).chip||n)+'</span>'})+c})
   .replace(/Guru chants it/g,RP&&RP.on&&st31Sil(RP.n)?st31T('No recording yet · read along','రికార్డింగ్ లేదు · కలిసి చదవండి','रिकॉर्डिंग नहीं · साथ पढ़ें'):'$&')
   .replace(/The guru chants, you listen/g,RP&&RP.on&&st31Sil(RP.n)?st31T('No recording yet · read along','రికార్డింగ్ లేదు · కలిసి చదవండి','रिकॉर्डिंग नहीं · साथ पढ़ें'):'$&')}
 var _as=appSet;appSet=function(h,t){return _as(fix(h),t)};
 var _rt=rngTxt;rngTxt=function(L){if(!st31On())return _rt(L);var x=L.filter(function(n){return st31V(n).chip!==String(n)});return [_rt(L.filter(function(n){return x.indexOf(n)<0}))].concat(x.map(function(n){return st31V(n).chip})).filter(Boolean).join(', ')};
 var _vp=vPicF;vPicF=function(n){if(st31On()){var v=st31V(n);return v.pi?v.pi+'#':''}return _vp(n)};
 var N=43,U={"Dohā 1":["దోహా 1","दोहा 1"],"Dohā 2":["దోహా 2","दोहा 2"],"Dohā 3":["దోహా 3","दोहा 3"],"Hanuman Chalisa":["హనుమాన్ చాలీసా","हनुमान चालीसा"],"learned":["నేర్చుకున్నవి","सीखे"],
  "Change your verses":["మీ శ్లోకాలు మార్చండి","अपने श्लोक बदलें"],"Already know some? Need more practice? Mark them here":["ముందే వచ్చా? ఇంకా ప్రాక్టీస్ కావాలా? ఇక్కడ గుర్తించండి","पहले से आते हैं? और अभ्यास चाहिए? यहाँ चिह्नित करें"],"Next ›":["తర్వాత ›","आगे ›"],"Tap the verses to change":["మార్చాల్సిన శ్లోకాలు నొక్కండి","जो बदलने हैं वे श्लोक दबाएँ"],"You can choose as many as you like":["ఎన్నైనా ఎంచుకోవచ్చు","जितने चाहें चुनें"],
  "MORE STOTRAS":["మరిన్ని స్తోత్రాలు","और स्तोत्र"],"LEARNING NOW":["ఇప్పుడు నేర్చుకుంటున్నది","अभी सीख रहे हैं"],"✕ Do not show on Today":["✕ ఈరోజు పేజీలో చూపవద్దు","✕ आज में न दिखाएँ"],"＋ Show on Today again":["＋ ఈరోజు పేజీలో మళ్ళీ చూపు","＋ आज में फिर दिखाएँ"]};
 ['Any of the 108 verses · learned or not','Browse all 108 verses','All 108 verses'].forEach(function(k){var x=UIT[k];if(x)Object.keys(ST31).forEach(function(i){U[k.replace('108',ST31[i].c)]=x.map(function(y){return y.replace('108',ST31[i].c)})})});
 for(var k in U)if(!UIT[k])UIT[k]=U[k];
 try{UIP.push([/^(\d+) of (\d+) learned$/,'$2 లో $1 నేర్చుకున్నారు','$2 में से $1 सीखे'],[/^(\d+) chosen$/,'$1 ఎంచుకున్నారు','$1 चुने'])}catch(e){}
 st31Src('vsn',{name:'Vishnu Sahasranamam',ic:'🪷'});Object.keys(ST31).forEach(function(k){st31Src(k,ST31[k])});
 /* old Hanuman Chalisa test progress (S.hc) → its track, once */
 function mig(){var h=S.hc;if(!h||h.mig31||TRK==='hc'||(S.trk&&S.trk.hc)||!TRKD.hc)return;var VV=TRKD.hc.V,p={learned:[],pos:0,steps:{},rev:{},doneDay:'',cheered:null,dayv:{},hist:{},histFill:1,known:[],knownPos:null,extraOpen:'',doneAt:0,mseen:{},startV:1,cuts:{},lastMv:0},
   n=function(i){return VV[+i]&&VV[+i].n};if(!h.on&&!Object.keys(h.lr||{}).length)return;
  Object.keys(h.lr||{}).forEach(function(i){if(!n(i))return;p.learned.push(n(i));p.hist[n(i)]={l:h.lr[i],p:h.lr[i]};var r=(h.rv||{})[i];if(r&&(r.st||0)<3&&r.due)p.rev[n(i)]={stage:r.st||0,due:r.due}});
  Object.keys(h.day||{}).forEach(function(d){p.dayv[d]={l:(h.day[d].l||[]).map(n),r:(h.day[d].r||[]).map(n)}});while(VV[p.pos]&&p.learned.indexOf(VV[p.pos].n)>=0)p.pos++;S.trk=S.trk||{};S.trk.hc=p;h.on=0;h.mig31=1;sv()}
 function ready(k){try{if(!TRKD[k]||TRK!==k)TRKD[k]=st31Build(k)}catch(e){return}if(k==='hc')mig();if(window.ST31W===k){window.ST31W='';if(TRK==='vsn'){trkUse(k)}}render(1)}
 Object.keys(ST31).forEach(function(k){if((S.trk&&S.trk[k])||window.ST31W===k||(k==='hc'&&S.hc&&!S.hc.mig31))st31Load(k,function(){ready(k)})});
 var _r=render;render=function(){var x=_r.apply(this,arguments);try{document.documentElement.toggleAttribute('data-st31',st31On());var q=document.getElementById('b631bg');if(!q){q=document.createElement('style');q.id='b631bg';document.head.appendChild(q)}var t=st31On()?'html[data-st31]{--vimg:url('+trkO(TRK).im+')!important}':'';if(q.textContent!==t)q.textContent=t}catch(e){}return x};
 if(HT==='hc')HT='today';
 var c=document.createElement('style');c.id='b631css2';c.textContent='html[data-st31] .b10-big[data-b10="all"],html[data-st31] .b10-big[data-b10="cab"]{display:none!important}'
  +'.mvtray.mv31{display:flex;align-items:center;gap:12px;padding:10px 16px}.mvtray.mv31 span{flex:1;min-width:0}.mvtray.mv31 b{display:block}.mvtray.mv31 small{display:block;color:#6f6152;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.mvtray.mv31 button{flex:none;min-height:46px;padding:0 20px;border:0;border-radius:99px;background:var(--acc,#0f6b6b);color:#fff;font-weight:700}.mvtray.mv31 button:disabled{opacity:.35}'
  +'.mvbrb{padding-bottom:calc(170px + env(safe-area-inset-bottom,0px))!important}#app .chg31{margin-top:8px}.t31{z-index:100200!important}#app .off31{border:0;background:none;color:#6b5443;text-decoration:underline;font:600 .86rem system-ui,sans-serif;min-height:40px;padding:0 10px;align-self:flex-start}'
  +'#app .vpr>i[style]{color:transparent}';
 document.head.appendChild(c);
})();

/* ---------- b631 offline: You › Use without internet ---------- */
(function(){
 var MF=null,DL={k:'',n:0,t:0,bad:0},HAVE={};
 function T(e,t,h){return st31T(e,t,h)}
 function mf(){return MF?Promise.resolve(MF):fetch('content/offline.json').then(function(r){return r.json()}).then(function(j){MF=j;return j})}
 var AUDC='gt-audio-v2',CORC='gt-core-v5';
 function keys(c){return COPEN(c).then(function(x){return x.keys()}).then(function(k){var o={},b=new URL('./',location.href).pathname;k.forEach(function(r){o[decodeURIComponent(new URL(r.url).pathname).slice(b.length)]=1});return o})}
 function check(){return Promise.all([mf(),keys(AUDC),keys(CORC)]).then(function(r){['learn','par'].forEach(function(k){var p=r[0][k],n=p.audio.filter(function(f){return r[1][f]}).length+p.core.filter(function(f){return r[2][f]}).length;HAVE[k]={n:n,t:p.audio.length+p.core.length,mb:p.mb}});draw()}).catch(function(){draw()})}
 function save(k){if(DL.k||!window.COPEN)return;try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist()}catch(e){}
  Promise.all([mf(),keys(AUDC),keys(CORC),COPEN(AUDC),COPEN(CORC)]).then(function(r){var p=r[0][k],Q=p.audio.filter(function(f){return !r[1][f]}).map(function(f){return [f,r[3]]}).concat(p.core.filter(function(f){return !r[2][f]}).map(function(f){return [f,r[4]]})),all=p.audio.length+p.core.length;
   DL={k:k,n:all-Q.length,t:all,bad:0,full:0};draw();var wl=null;try{navigator.wakeLock.request('screen').then(function(w){wl=w}).catch(function(){})}catch(e){}
   function one(){var q=Q.shift();if(!q||DL.stop)return Promise.resolve();return fetch(q[0]).then(function(x){if(!x.ok||x.status!==200)throw 0;return q[1].put(q[0],x)}).then(function(){DL.n++}).catch(function(e){DL.bad++;if(e&&/Quota/.test(e.name||'')){DL.full=1;DL.stop=1}}).then(function(){if(DL.n%5===0||!Q.length)draw();return one()})}
   Promise.all([one(),one(),one(),one()]).then(function(){var b=DL.bad,f=DL.full;DL={k:'',n:0,t:0,bad:b,full:f};try{if(wl)wl.release()}catch(e){}check()})}).catch(function(){DL={k:'',n:0,t:0,bad:1};draw()})}
 function draw(){var o=document.getElementById('of31');if(!o)return;
  var row=function(k,t,d){var h=HAVE[k]||{n:0,t:0,mb:''},ok=h.t&&h.n>=h.t,on=DL.k===k,p=on?DL.n/DL.t*100:h.t?h.n/h.t*100:0;
   return '<div class="of-r"><b>'+t+'</b><small>'+d+(h.mb?' · '+Math.round(h.mb)+' MB':'')+'</small><div class="of-b"><i style="width:'+p.toFixed(0)+'%"></i></div>'
    +(ok?'<span class="of-ok">✓ '+T('Saved on this phone','ఈ ఫోన్‌లో ఉంది','इस फ़ोन में है')+'</span>':on?'<span class="of-ok">'+Math.floor(p)+'% · '+T('keep this page open','ఈ పేజీ తెరిచి ఉంచండి','यह पेज खुला रखें')+'</span>':'<button data-of31="'+k+'"'+(DL.k||!navigator.onLine?' disabled':'')+'>⬇ '+(h.n?T('Save the rest','మిగిలినవి సేవ్ చేయండి','बाकी सहेजें'):T('Save','సేవ్ చేయండి','सहेजें'))+'</button>')+'</div>'};
  o.innerHTML='<div class="s3-w"><div class="s3-t"><b>📶 '+T('Use without internet','ఇంటర్నెట్ లేకుండా','बिना इंटरनेट')+'</b><button data-of31="x" aria-label="Close">✕</button></div><div class="s3-b">'
   +'<p>'+T('Save once on Wi-Fi. After that the app works with no internet.','ఒక్కసారి Wi-Fi లో సేవ్ చేయండి. తర్వాత ఇంటర్నెట్ లేకుండా పనిచేస్తుంది.','एक बार Wi-Fi पर सहेजें। फिर बिना इंटरनेट चलेगा।')+'</p>'
   +row('learn',T('Practice and stotras','ప్రాక్టీస్, స్తోత్రాలు','अभ्यास और स्तोत्र'),T('All guide voices, stotra texts and pictures','గురువు ఆడియో, స్తోత్రాలు, చిత్రాలు','गुरु की आवाज़, स्तोत्र, चित्र'))
   +row('par',T('Parayanam','పారాయణం','पारायण'),T('The whole chant','పూర్తి పారాయణం','पूरा पाठ'))
   +(DL.bad&&!DL.k?'<p class="of-e">'+(DL.full?T('The phone is full. Free some space and try again.','ఫోన్‌లో స్థలం లేదు.','फ़ोन में जगह नहीं है।'):T('Some files did not load. Tap Save the rest.','కొన్ని రాలేదు. మళ్ళీ నొక్కండి.','कुछ फ़ाइलें नहीं आईं। फिर दबाएँ।'))+'</p>':'')
   +'<p class="of-m">'+T('Still needs internet: class recordings, satsang, reminders and online backup.','ఇంటర్నెట్ కావాలి: క్లాసులు, సత్సంగం, రిమైండర్లు, బ్యాకప్.','इंटरनेट चाहिए: कक्षाएँ, सत्संग, रिमाइंडर, बैकअप।')+'</p></div></div>'}
 document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-of31]'),o=document.getElementById('of31');if(o&&e.target===o){o.remove();return}if(!b)return;e.preventDefault();e.stopPropagation();var a=b.getAttribute('data-of31');
  if(a==='x'){if(o)o.remove();return}if(a==='open'){if(o)o.remove();o=document.createElement('div');o.id='of31';o.className='notr';document.body.appendChild(o);draw();check();return}save(a)},true);
 function row(){if(view!=='home'||HT!=='me'||OWNP||document.querySelector('#app [data-of31]'))return;var a=document.querySelector('#app [data-act="tc27"]');if(!a)return;var c=a.cloneNode(true);c.removeAttribute('data-act');c.setAttribute('data-of31','open');var b=c.querySelector('b'),m=c.querySelector('small'),f=c.firstElementChild;
  if(b)b.textContent=T('Use without internet','ఇంటర్నెట్ లేకుండా','बिना इंटरनेट');if(m)m.textContent=T('Save sound, stotras and pictures on this phone','ఆడియో, స్తోత్రాలు, చిత్రాలు ఫోన్‌లో సేవ్','आवाज़, स्तोत्र, चित्र फ़ोन में सहेजें');if(f&&f!==b&&!f.contains(b))f.textContent='📶';a.insertAdjacentElement('beforebegin',c)}
 var _r=render;render=function(){var x=_r.apply(this,arguments);try{row()}catch(e){}return x};
 var c=document.createElement('style');c.textContent='#of31{position:fixed;inset:0;z-index:100160;background:rgba(30,20,10,.45);display:flex;align-items:flex-end;justify-content:center}#of31 .s3-w{width:100%;max-width:560px;max-height:86vh;overflow-y:auto;background:#fbf6ec;border-radius:24px 24px 0 0;padding:14px 18px calc(18px + env(safe-area-inset-bottom,0px));box-sizing:border-box;font:16px/1.5 system-ui,sans-serif;color:#2e2220}#of31 .s3-t{display:flex;align-items:center}#of31 .s3-t b{flex:1;font:700 1.2rem Georgia,serif;color:#7a1f2b}#of31 .s3-t button{width:44px;height:44px;border-radius:50%;border:1.5px solid #d9b56a;background:#fff}#of31 p{margin:8px 0}#of31 .of-r{background:#fff;border:1.5px solid #ecdcb8;border-radius:16px;padding:12px 14px;margin:10px 0}#of31 .of-r b,#of31 .of-r small{display:block}#of31 .of-r small{color:#6b5443}#of31 .of-b{height:7px;border-radius:9px;background:#efdcb4;overflow:hidden;margin:9px 0}#of31 .of-b i{display:block;height:100%;background:#0f6b6b}#of31 .of-r button{min-height:46px;padding:0 18px;border:0;border-radius:99px;background:#0f6b6b;color:#fff;font:700 1rem system-ui}#of31 .of-r button:disabled{opacity:.4}#of31 .of-ok{font-weight:700;color:#2f6d2b}#of31 .of-e{color:#a02c1c;font-weight:600}#of31 .of-m{font-size:.86rem;color:#6b5443}';document.head.appendChild(c);
})();
