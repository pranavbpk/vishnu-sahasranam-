# Guru Test build 491: six ideas from other apps (owner, 29 Nov 2026)
# 1 Today as a checklist + week rings   2 mini players restyled (dark card, gold play, progress line)
# 3 settings as simple lists            4 My journey rings
# 5 "You were interrupted" sheet        6 special days month calendar in Satsang
import sys
F=sys.argv[1]
s=open(F,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a)
    assert c==n,(c,a[:80])
    s=s.replace(a,b)

rep('APPV=490,','APPV=491,')

# ---------- 1. Today checklist (D layout, before the day is done) ----------
rep("else if(S.doneDay!==tdy()&&tdL()==='D'){h+=tdCompact(rvL,nwL)}",
    "else if(S.doneDay!==tdy()&&tdL()==='D'){h+=tdCheck(rvL,nwL)}")
rep("(tdL()==='D'&&!(rvL.length+nwL.length)?'':'<span class=\"mins\">\\u23f1 '",
    "(tdL()==='D'&&S.doneDay!==tdy()?tckHead(rvL,nwL):tdL()==='D'&&!(rvL.length+nwL.length)?'':'<span class=\"mins\">\\u23f1 '")
rep("if(part)h+=rvL.length?","if(part&&tdL()!=='D')h+=rvL.length?")
rep("+ydLine()+'<button class=\"pacel2\"","+ydLine()+(tdL()==='D'?wkRings():'')+'<button class=\"pacel2\"")
rep("function dhTiles(){var L=S.learned.length,sw=dhSw(),",
    "function dhTiles(){var tsw=TCKSW;TCKSW=false;var L=S.learned.length,sw=tsw?'':dhSw(),")

JS = r"""
/* ===== b491: six ideas from other apps (owner 29 Nov 2026) ===== */
var TCKSW=false;
function tckRows(rvL,nwL){var dl=dvT('l'),dr=dvT('r').filter(function(n){return dl.indexOf(n)<0}),dv=(S.dayv||{})[tdy()]||{},dk=(dv.k||[]),fm=S.main||'sa',cl=fm==='te'?'te':fm==='en'?'enb':'sa',R=[];
 var rn=rvL.map(function(x){return V[x.i].n});
 if(rn.length||dr.length){var dn=!rn.length;R.push({k:dn?2:0,ic:'🔁',t:'Revise',s:dn?'Verse'+(dr.length>1?'s ':' ')+dr.join(', ')+' · done':'<span class="tck-c">'+rn.map(function(n){return '<i role="button" data-act="mvopen" data-v="'+n+'">'+n+'</i>'}).join('')+'</span>'+(dr.length?' <small>'+dr.length+' done</small>':''),act:'start'})}
 dl.forEach(function(n){R.push({k:2,ic:'🌱',t:'New verse '+n,s:'Learned today',act:'mvopen',v:n})});
 nwL.forEach(function(x){var v=V[x.i];R.push({k:0,ic:'🌱',t:'New verse '+v.n,s:'<span class="'+cl+' tck-v">'+(v[fm]?v[fm][0]:'')+'</span>',act:'start'})});
 var rv=nwL.length?V[nwL[0].i].n:dl.length?dl[dl.length-1]:0;
 if(rv)R.push({k:dk.length?2:0,ic:'🎙',t:'Record your take',s:dk.length?'Recorded today':'Chant verse '+rv+' on your own',act:'start'});
 if(OWN||(S.swinv&&S.swok)){var m=swMin(tdy()),g=swGoal(),p=Math.min(1,m/g);R.push({k:p>=1?2:p>0?1:0,p:p,ic:'📿',t:'Swamy’s class',s:m+' of '+g+' min',act:'ownp',v:'sw',play:1});TCKSW=true}
 return R}
function tckHead(rvL,nwL){var R=tckRows(rvL,nwL),d=R.filter(function(r){return r.k===2}).length;TCKSW=false;return R.length?'<span class="tck-n">'+d+' of '+R.length+'</span>':''}
function tdCheck(rvL,nwL){var R=tckRows(rvL,nwL);if(!R.length)return '';
 return '<div class="tck">'+R.map(function(r){var ck=r.k===2?'<span class="tck-k ok">✓</span>':r.k===1?'<span class="tck-k pt" style="--p:'+Math.round(r.p*100)+'%"></span>':'<span class="tck-k"></span>';
  return '<div class="tck-r'+(r.k===2?' dn':'')+'" role="button" data-act="'+r.act+'"'+(r.v!=null?' data-v="'+r.v+'"':'')+'>'+ck+'<span class="tck-t"><b>'+r.t+'</b><small>'+r.s+'</small></span><span class="tck-i">'+r.ic+'</span>'+(r.play?'<i class="tck-pl" role="button" data-act="swhplay" aria-label="Play">▶</i>':'<span class="tck-a">›</span>')+'</div>'}).join('')+'</div>'}
function wkRings(){var d=new Date(),wd=(d.getDay()+6)%7,c='';d.setDate(d.getDate()-wd);
 for(var i=0;i<7;i++){var ds=dstr(d),k=dayKind(ds),td=ds===tdy();c+='<button class="wkr'+(td?' td':'')+'" data-act="wkday" data-v="'+ds+'"><small>'+'MTWTFSS'[i]+'</small><span class="rg k-'+(k||'n')+'"><i>'+d.getDate()+'</i></span></button>';d.setDate(d.getDate()+1)}
 return '<div class="wkrs">'+c+'</div>'}
/* 5: interrupted sheet before practice / parayanam */
var INTRA=null,INTRDS=false;
function intrEl(){var d=document.getElementById('intrsh');if(!d){d=document.createElement('div');d.id='intrsh';document.body.appendChild(d);d.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-ib]');if(!b)return;e.preventDefault();e.stopPropagation();var a=b.dataset.ib;
  if(a==='ds'){INTRDS=!INTRDS;intrSync();return}
  var x=INTRA;INTRA=null;S.intr=0;if(INTRDS)S.intrOff=1;sv();intrSync();
  if(a==='go'&&x){try{QTSH=true}catch(e){}var t=document.createElement('button');t.dataset.act=x[0];if(x[1]!=null)t.dataset.v=x[1];t.style.display='none';app.appendChild(t);t.click();t.remove()}})}return d}
function intrSync(){var d=intrEl();if(!INTRA){d.className='';d.innerHTML='';return}var fc=INTRA[0]==='fcbegin';
 d.className='on';d.innerHTML='<div class="ish-bg" data-ib="x"></div><div class="ish"><div class="ish-g"></div><svg class="ish-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/><path d="M18 8a6 6 0 0 0-9.3-5"/><path d="M6.3 6.3A6 6 0 0 0 6 8c0 7-3 9-3 9h14"/><path d="M18 13.5V8"/><path d="M2 2l20 20"/></svg><h2>You were interrupted last time</h2><p>For a calm chant, turn on <b>Do Not Disturb</b> or <b>Airplane mode</b> before you begin.</p><small>On iPhone: swipe down from the top-right corner → Focus → Do Not Disturb.</small><button class="ish-ds" data-ib="ds"><span class="'+(INTRDS?'on':'')+'">'+(INTRDS?'✓':'')+'</span>Don’t show again</button><button class="btn ish-go" data-ib="go">'+(fc?'🪔 Begin pārāyaṇam':'▶ Start practice')+'</button><button class="ish-x" data-ib="x">Not now</button></div>'}
var FCHID=0;
document.addEventListener('visibilitychange',function(){try{if(document.visibilityState==='hidden'){FCHID=(FCA&&FCA.k&&!FCA.pz)?1:0}else if(FCHID){FCHID=0;setTimeout(function(){try{if(FCA.k&&fcEl&&fcEl.paused&&!FCA.pz){S.intr=1;sv()}}catch(e){}},700)}}catch(e){}});
/* 6: special days month calendar */
var SDM=0,SDSEL='';
function p2(n){return ('0'+n).slice(-2)}
function sdMarks(){var mk={},add=function(k,ky,t){(mk[ky]=mk[ky]||[]).push({k:k,t:t})};
 (SAT.days||[]).forEach(function(d){add(/^pu/.test(d.id||'')?'pu':'ek',d.date,d.name)});
 (SAT.events||[]).forEach(function(e){var t=new Date(e.start);if(isNaN(t))return;add('sat',t.getFullYear()+'-'+p2(t.getMonth()+1)+'-'+p2(t.getDate()),(e.title||'Satsang')+' · '+t.toLocaleTimeString([],{hour:'numeric',minute:'2-digit'}))});return mk}
function sdCal(){var b=new Date();b.setDate(1);b.setMonth(b.getMonth()+SDM);var y=b.getFullYear(),m=b.getMonth(),first=(new Date(y,m,1).getDay()+6)%7,days=new Date(y,m+1,0).getDate(),mk=sdMarks(),n=new Date(),tk=n.getFullYear()+'-'+p2(n.getMonth()+1)+'-'+p2(n.getDate()),c='',has={};
 'MTWTFSS'.split('').forEach(function(x){c+='<span class="sdc-h">'+x+'</span>'});for(var i=0;i<first;i++)c+='<span></span>';
 for(var d=1;d<=days;d++){var ky=y+'-'+p2(m+1)+'-'+p2(d),L=mk[ky]||[];L.forEach(function(x){has[x.k]=1});c+='<button class="sdc-d'+(ky===tk?' td':'')+(SDSEL===ky?' sel':'')+(L.length?' on':'')+'" data-act="sdsel" data-v="'+ky+'"><span>'+d+'</span><span class="sdc-t">'+L.map(function(x){return '<i class="'+x.k+'"></i>'}).join('')+'</span></button>'}
 var sel=SDSEL&&mk[SDSEL]?'<div class="sdc-s"><b>'+new Date(+SDSEL.slice(0,4),+SDSEL.slice(5,7)-1,+SDSEL.slice(8)).toLocaleDateString([],{weekday:'short',day:'numeric',month:'short'})+'</b> · '+mk[SDSEL].map(function(x){return oEsc(x.t)}).join(' · ')+'</div>':'';
 var lg=[['ek','Ekādaśī'],['pu','Pūrṇimā'],['sat','Satsang']].filter(function(x){return has[x[0]]}).map(function(x){return '<span><i class="'+x[0]+'"></i>'+x[1]+'</span>'}).join('');
 return '<div class="sdc"><div class="sdc-n"><button class="chip" data-act="sdm" data-v="-1"'+(SDM<=-1?' disabled':'')+'>‹</button><b>'+b.toLocaleDateString([],{month:'long',year:'numeric'})+'</b><button class="chip" data-act="sdm" data-v="1"'+(SDM>=6?' disabled':'')+'>›</button></div><div class="sdc-g">'+c+'</div>'+(lg?'<div class="sdc-l">'+lg+'</div>':'')+sel+'</div>'}
/* new actions; returns true when handled */
function b491(a,v){
 if(a==='wkday'){view='home';HT='me';OWNP=null;HMS='jr';panel='';try{histFill()}catch(e){}CALM=0;CALD=v;render(1);scrollTo(0,0);return true}
 if(a==='sdm'){SDM=Math.max(-1,Math.min(6,SDM+(+v)));SDSEL='';render();return true}
 if(a==='sdsel'){SDSEL=SDSEL===v?'':v;render();return true}
 if((a==='start'||a==='fcbegin')&&S.intr&&!S.intrOff&&!INTRA){INTRA=[a,v];INTRDS=false;intrSync();return true}
 return false}
"""
rep("var TDM='';","var TDM='';"+JS)

# dispatcher hook
rep("var t=e.target.closest('[data-act]');if(!t)return;var a=t.dataset.act,v=t.dataset.v;\n",
    "var t=e.target.closest('[data-act]');if(!t)return;var a=t.dataset.act,v=t.dataset.v;\n if(b491(a,v))return;\n")

# 5: practice paused because you left the app -> interrupted
rep("function rpAway(){if(!(RP.on&&GS.on&&(RP.phase==='listen'||RP.phase==='turn')))return;LOCKP=true;",
    "function rpAway(){if(!(RP.on&&GS.on&&(RP.phase==='listen'||RP.phase==='turn')))return;LOCKP=true;S.intr=1;")

# ---------- 2. mini player: progress line on the chant bar ----------
rep("<button class=\"fb-c\" data-fb=\"x\" aria-label=\"Stop\">■</button>'}\n d.className='on'}",
    "<button class=\"fb-c\" data-fb=\"x\" aria-label=\"Stop\">✕</button><i class=\"np-bar\"><u id=\"fb-u\"></u></i>'}\n d.className='on';try{var fu=document.getElementById('fb-u');if(fu)fu.style.width=fcTime().p.toFixed(1)+'%'}catch(e){}}")
rep("'+(pl?'❚❚':'▶')+'</button><button class=\"fb-c\"","'+(pl?'⏸':'▶')+'</button><button class=\"fb-c\"")

# ---------- 3. settings: example line under main script ----------
rep("}).join('')+'</div>')+('<h2>Other scripts</h2>",
    "}).join('')+'</div><div class=\"sgex\">Example: <span class=\"'+((S.main||'sa')==='te'?'te':(S.main||'sa')==='en'?'enb':'sa')+'\">'+V[0][S.main||'sa'][0]+'</span></div>')+('<h2>Other scripts</h2>")

# ---------- 4. journey rings ----------
rep("c+='<button class=\"cd cd2'+(td?' td':'')+(CALD===ds?' sel':'')",
    "c+='<button class=\"cd cd2'+(td?' td':'')+(k?' k-'+k:'')+(CALD===ds?' sel':'')")

# ---------- 6. special days calendar ----------
rep("<div class=\"mute\">Chant the full Sahasranamam at home on these days.</div>'+L.map(",
    "<div class=\"mute\">Chant the full Sahasranamam at home on these days.</div>'+sdCal()+L.map(")

CSS = r"""<style id="b491">
/* 1 Today checklist */
.tck{margin:10px 0 12px;background:var(--card,#fff);border:1px solid var(--line,#eadfca);border-radius:18px;overflow:hidden}
.tck-r{display:flex;align-items:center;gap:12px;padding:12px 12px 12px 14px;cursor:pointer}
.tck-r+.tck-r{border-top:1px solid var(--line,#efe6d6)}
.tck-k{flex:none;width:28px;height:28px;border-radius:50%;border:2.5px solid #e2b48c;display:grid;place-items:center;font-weight:800;font-size:15px}
.tck-k.ok{background:#4f8a5b;border-color:#4f8a5b;color:#fff}
.tck-k.pt{border-color:transparent;background:conic-gradient(var(--acc) 0 var(--p),#e9dfcf var(--p) 100%);-webkit-mask:radial-gradient(circle,transparent 9px,#000 10px);mask:radial-gradient(circle,transparent 9px,#000 10px)}
.tck-t{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}
.tck-t b{font-size:1.02rem;line-height:1.25}
.tck-t small{font-size:.86rem;color:var(--mute);line-height:1.35}
.tck-r.dn .tck-t b{color:#8a8f9e;text-decoration:line-through;text-decoration-color:#c3c6cf}
.tck-v{font-size:1rem;color:#7a1f1f;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tck-c{display:inline-flex;flex-wrap:wrap;gap:5px;vertical-align:middle}
.tck-c i{font-style:normal;font-weight:700;font-size:.85rem;background:var(--acc2,#dcefee);color:var(--acc);border-radius:8px;padding:2px 8px}
.tck-i{font-size:1.15rem;flex:none}
.tck-a{color:#c4b8a3;font-size:1.3rem;flex:none}
.tck-pl{font-style:normal;flex:none;width:32px;height:32px;border-radius:50%;background:var(--acc);color:#fff;display:grid;place-items:center;font-size:.8rem}
.tck-n{font-weight:800;color:#c77a00;font-size:1rem;white-space:nowrap}
.wkrs{display:flex;justify-content:space-between;margin:12px 2px 2px;padding:10px 6px 4px;border-top:1px dashed var(--line,#e6dcc8)}
.wkr{background:none;border:0;padding:0;display:flex;flex-direction:column;align-items:center;gap:4px;color:var(--mute);font:inherit;cursor:pointer}
.wkr small{font-size:.72rem;font-weight:700}
.wkr.td small{color:#c77a00}
.rg{width:36px;height:36px;border-radius:50%;position:relative;display:grid;place-items:center}
.rg::before{content:"";position:absolute;inset:0;border-radius:50%;-webkit-mask:radial-gradient(circle,transparent 13px,#000 14px);mask:radial-gradient(circle,transparent 13px,#000 14px)}
.rg.k-f::before{background:var(--acc)}
.rg.k-p::before{background:conic-gradient(var(--acc) 0 50%,#eadfcd 50% 100%)}
.rg.k-x::before,.rg.k-n::before{background:#efe6d6}
.rg i{font-style:normal;font-size:.8rem;font-weight:700;color:var(--ink);position:relative}
.wkr.td .rg{outline:2px solid #c77a00;outline-offset:2px}
/* 2 mini players */
#npbar.on,#fcbar.on{background:#143f40!important;border:0!important;color:#fff;border-radius:18px!important;padding:8px 8px 10px 8px!important;box-shadow:0 8px 22px rgba(0,0,0,.28)!important;overflow:hidden}
#npbar .np-t,#fcbar .fb-t{color:#fff;background:none;border:0}
#npbar .np-i,#fcbar .fb-i{width:42px;height:42px;border-radius:11px;background:linear-gradient(135deg,#f2b53a,#c77a00);display:grid!important;place-items:center;font-size:21px;flex:none}
#npbar .np-x b,#fcbar .fb-x b{color:#fff!important}
#npbar .np-x small,#fcbar .fb-x small{color:rgba(255,255,255,.78)!important}
#fcbar .fb-o{display:none!important}
#npbar .np-p,#fcbar .fb-p{width:42px!important;height:42px!important;border-radius:50%!important;background:#f2b53a!important;color:#143f40!important;border:0!important;font-size:15px!important;flex:none}
#npbar .np-c,#fcbar .fb-c{background:none!important;border:0!important;color:rgba(255,255,255,.75)!important;font-size:17px!important;width:32px;flex:none}
#npbar .np-bar,#fcbar .np-bar{position:absolute;left:0;right:0;bottom:0;height:3px;background:rgba(255,255,255,.15)}
#npbar .np-bar u,#fcbar .np-bar u{display:block;height:100%;background:#f2b53a;width:0}
#fcbar.on{position:fixed}
/* 3 settings as simple lists */
.sgx-b>h2{font-size:.76rem!important;text-transform:uppercase;letter-spacing:.07em;color:#8a7f6c!important;font-weight:700;margin:16px 6px 6px!important}
.sgx-b .chips:has(>.chip[aria-pressed]){display:flex;flex-direction:column;flex-wrap:nowrap;gap:0;background:var(--card,#fff);border:1px solid var(--line,#eadfca);border-radius:14px;overflow:hidden;padding:0}
.sgx-b .chips:has(>.chip[aria-pressed])>.chip{display:flex;justify-content:flex-start;align-items:center;gap:10px;width:100%;margin:0;border:0;border-radius:0;background:transparent!important;color:var(--ink)!important;padding:10px 14px;min-height:44px;font-size:1rem;font-weight:500;text-align:left;box-shadow:none}
.sgx-b .chips:has(>.chip[aria-pressed])>.chip+.chip{border-top:1px solid var(--line,#efe6d6)}
.sgx-b .chips:has(>.chip[aria-pressed])>.chip[aria-pressed="true"]{font-weight:700}
.sgx-b .chips:has(>.chip[aria-pressed])>.chip[aria-pressed="true"]::after{content:"✓";color:var(--acc);font-weight:800;font-size:1.15rem;margin-left:auto}
.sgx-b .chips:has(>.chip[aria-pressed]:only-child)>.chip::after{content:""!important;flex:none;margin-left:auto;width:46px;height:28px;border-radius:14px;background:radial-gradient(circle at 14px 50%,#fff 10px,transparent 11px),#d9d2c5}
.sgx-b .chips:has(>.chip[aria-pressed]:only-child)>.chip[aria-pressed="true"]::after{background:radial-gradient(circle at 32px 50%,#fff 10px,transparent 11px),var(--acc)}
.sgex{font-size:.85rem;color:var(--mute);margin:6px 6px 0}
.sgex .sa,.sgex .te{font-size:1rem;color:var(--ink)}
/* 4 journey rings */
.calc .cd2{position:relative}
.calc .cd2>span:first-child{position:relative;z-index:1}
.calc .cd2.k-f::before,.calc .cd2.k-p::before,.calc .cd2.k-x::before{content:"";position:absolute;left:50%;top:50%;width:34px;height:34px;margin:-19px 0 0 -17px;border-radius:50%;-webkit-mask:radial-gradient(circle,transparent 12px,#000 13px);mask:radial-gradient(circle,transparent 12px,#000 13px)}
.calc .cd2.k-f::before{background:var(--acc)}
.calc .cd2.k-p::before{background:conic-gradient(var(--acc) 0 50%,#eadfcd 50% 100%)}
.calc .cd2.k-x::before{background:#efe6d6}
.calc .cd2 .cdt i.f,.calc .cd2 .cdt i.p,.calc .cd2 .cdt i.x{display:none}
.calc .cd2 .cdt{position:absolute;bottom:1px;left:0;right:0;display:flex;justify-content:center}
.calc .cdl i.f,.calc .cdl i.p,.calc .cdl i.x{width:12px!important;height:12px!important;border-radius:50%;border:0!important;-webkit-mask:radial-gradient(circle,transparent 3px,#000 4px);mask:radial-gradient(circle,transparent 3px,#000 4px)}
.calc .cdl i.f{background:var(--acc)!important}.calc .cdl i.p{background:conic-gradient(var(--acc) 0 50%,#eadfcd 50% 100%)!important}.calc .cdl i.x{background:#e3d8c4!important}
.calc .calg{row-gap:6px}
.calc .cd2.td{border-color:transparent!important;outline:none!important;box-shadow:none!important;background:transparent!important}
.calc .cd2.td>span:first-child{color:#c77a00;font-weight:800}
.calc .cd2.td::after{content:"";position:absolute;left:50%;top:50%;width:40px;height:40px;margin:-22px 0 0 -20px;border-radius:50%;border:2px solid #c77a00}
/* 5 interrupted sheet */
#intrsh{display:none}
#intrsh.on{display:block;position:fixed;inset:0;z-index:200}
.ish-bg{position:absolute;inset:0;background:rgba(20,15,5,.45)}
.ish{position:absolute;left:0;right:0;bottom:0;max-width:560px;margin:0 auto;background:#fffaf0;border-radius:26px 26px 0 0;padding:12px 24px calc(22px + env(safe-area-inset-bottom,0px));text-align:center;color:#1b2340;animation:ishup .25s ease-out}
@keyframes ishup{from{transform:translateY(40%);opacity:.4}to{transform:none;opacity:1}}
.ish-g{width:40px;height:5px;border-radius:3px;background:#d8cdb9;margin:0 auto 18px}
.ish-ic{width:56px;height:56px;color:#8a7a62}
.ish h2{font-family:Georgia,'Tiro Devanagari Sanskrit',serif;font-size:1.55rem;line-height:1.2;margin:10px 0 8px}
.ish p{color:#5c6380;font-size:1rem;line-height:1.45;margin:0}
.ish small{display:block;color:#7a7f95;font-size:.82rem;margin-top:8px}
.ish-ds{display:flex;align-items:center;justify-content:center;gap:10px;margin:18px auto 14px;background:none;border:0;font:inherit;color:#5c6380;font-size:1rem}
.ish-ds span{width:24px;height:24px;border:2px solid #cbbfa8;border-radius:6px;background:#fff;display:grid;place-items:center;font-weight:800;color:#fff}
.ish-ds span.on{background:var(--acc);border-color:var(--acc)}
.ish-go{width:100%;background:#7a1f1f!important;color:#fff!important}
.ish-x{display:block;margin:12px auto 0;background:none;border:0;font:inherit;color:#5c6380;font-weight:700;padding:6px 16px}
/* 6 special days calendar */
.sdc{margin:10px 0 6px;border:1px solid var(--line,#eadfca);border-radius:16px;padding:10px 8px 10px;background:var(--card,#fff)}
.sdc-n{display:flex;justify-content:space-between;align-items:center;padding:0 4px 8px}
.sdc-n b{font-size:1.02rem}
.sdc-g{display:grid;grid-template-columns:repeat(7,1fr);gap:2px 0;text-align:center}
.sdc-h{font-size:.72rem;font-weight:700;color:var(--mute);padding-bottom:4px}
.sdc-d{background:none;border:0;font:inherit;height:40px;border-radius:12px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;color:var(--ink);font-size:.92rem}
.sdc-d.on{font-weight:800}
.sdc-d.td{outline:2px solid #c77a00;outline-offset:-3px}
.sdc-d.sel{background:var(--acc2,#dcefee)}
.sdc-t{display:flex;gap:2px;height:7px}
.sdc-t i,.sdc-l i{width:7px;height:7px;border-radius:50%;display:inline-block}
.sdc i.ek{background:#2e8b57}.sdc i.pu{background:#e0a800}.sdc i.sat{background:var(--acc)}
.sdc-l{display:flex;justify-content:center;gap:14px;font-size:.8rem;color:var(--mute);margin-top:6px}
.sdc-l span{display:flex;align-items:center;gap:5px}
.sdc-s{margin:8px 4px 0;font-size:.9rem;background:#fff6e2;border-radius:10px;padding:8px 10px}
</style>
</head>"""
assert s.count("\n</head>\n")==1
s=s.replace("\n</head>\n","\n"+CSS+"\n",1)
open(F,'w',encoding='utf-8').write(s)
print('patched ok')
