/* b597: "Back up with your Microsoft account" on the Azure app now uses the app's own server
   (Static Web App built-in Microsoft sign-in + /api/progress, Azure Table Storage), not OneDrive.
   Why: OneDrive needed a fresh Microsoft sign-in every day (24-hour token for web apps). The built-in sign-in keeps a
   session cookie on our own address; Microsoft remembers you, so signing in again is one tap.
   Any Microsoft account works (Outlook, Hotmail, work). On github.io (no server) the OneDrive card stays as before.
   S.b597bk='od' brings back the OneDrive way on Azure too. */
function b97On(){try{return !!pshApi()&&S.b597bk!=='od'}catch(e){return false}}
var B97ME=null,B97MEP=null;
function b97Me(force){if(!force&&B97ME!==null)return Promise.resolve(B97ME);if(B97MEP)return B97MEP;
 B97MEP=fetch('/.auth/me',{cache:'no-store',credentials:'same-origin'}).then(function(r){return r.ok?r.json():{}}).then(function(j){B97ME=(j&&j.clientPrincipal&&j.clientPrincipal.userId)?j.clientPrincipal:false;B97MEP=null;return B97ME})
  .catch(function(){B97ME=false;B97MEP=null;return false});return B97MEP}
function b97Login(after){try{localStorage.setItem('sg_bk97',after||'save')}catch(e){}location.href='/.auth/login/aad?post_login_redirect_uri='+encodeURIComponent(location.pathname+location.search)}
function b97Out(){B97ME=false;location.href='/.auth/logout?post_logout_redirect_uri='+encodeURIComponent(location.pathname+location.search)}
function b97Err(r){if(r.status===401||r.status===403||r.redirected||/login/.test(r.url||''))throw new Error('signin');if(!r.ok)throw new Error('server said '+r.status);return r}
function b97Save(quiet){if(BK93.busy)return;BK93.busy=true;if(!quiet){BK93.msg='Backing up…';render()}
 fetch('/api/progress',{method:'PUT',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:b93Data()}).then(b97Err)
  .then(function(){S.b93bk=Date.now();sv();BK93.busy=false;if(!quiet){BK93.msg='✓ Backed up.';render()}})
  .catch(function(e){BK93.busy=false;if(String(e.message)==='signin')B97ME=false;if(quiet)return;BK93.msg=String(e.message)==='signin'?'Please sign in again (one tap), then back up.':'Could not back up: '+String(e.message||e);render()})}
function b97Load(){BK93.busy=true;BK93.msg='Looking for your copy…';render();
 fetch('/api/progress',{cache:'no-store',credentials:'same-origin'}).then(function(r){if(r.status===404)throw new Error('none');return b97Err(r).json()})
  .then(function(d){BK93.busy=false;if(d&&d.S&&Array.isArray(d.S.learned)){BKP=d;BKL=d.lec||null;BKS=d.slk||null;BK93.msg='';BKMSG=''}else BK93.msg='The saved copy could not be read.';render()})
  .catch(function(e){BK93.busy=false;var m=String(e.message||e);if(m==='signin')B97ME=false;BK93.msg=m==='none'?'No backup yet. Tap Back up now first.':m==='signin'?'Please sign in again (one tap), then restore.':'Could not restore: '+m;render()})}
function b97Card(){if(B97ME===null){b97Me().then(function(){try{render()}catch(e){}});return '<div class="card b93bk"><h2 style="margin-top:0">☁️ Back up with your Microsoft account</h2><div class="mute">Checking…</div></div>'}
 var me=B97ME,h='<div class="card b93bk"><h2 style="margin-top:0">☁️ Back up with your Microsoft account</h2>';
 if(!me)h+='<div class="mute">Optional. Sign in once with any Microsoft account (Outlook, Hotmail or work). Your progress is kept safely by the app; on a new phone, sign in and restore.</div><button class="btn b93ms" data-b97="in"'+(BK93.busy?' disabled':'')+'>Sign in with Microsoft to back up</button><button class="chip" style="margin-top:8px" data-b97="inload">Sign in and restore</button>';
 else h+='<div class="b93who">Signed in as <b>'+oEsc(me.userDetails||'Microsoft account')+'</b></div><div class="mute" style="font-size:.86rem">Last backup: '+b93Ago(S.b93bk)+(S.b93auto!=='0'?' · backs up by itself each day you practise':'')+'</div>'
  +'<div class="chips" style="margin-top:10px"><button class="chip" data-b97="save"'+(BK93.busy?' disabled':'')+'>☁️ Back up now</button><button class="chip" data-b97="load"'+(BK93.busy?' disabled':'')+'>⤓ Restore</button></div>'
  +'<div class="chips" style="margin-top:6px"><button class="chip" data-b93b="auto" aria-pressed="'+(S.b93auto!=='0')+'">Back up by itself</button><button class="chip" data-b97="out">Sign out</button></div>';
 if(BK93.msg)h+='<div class="psh-m" style="margin-top:8px">'+oEsc(BK93.msg)+'</div>';
 return h+'<div class="mute" style="font-size:.78rem;margin-top:8px">Only you can see your copy. Nothing else from your Microsoft account is read.</div></div>'}
var _b97card=b93BkCard;b93BkCard=function(){return b97On()?b97Card():_b97card.apply(this,arguments)};
var _b97save=b93Save;b93Save=function(q){return b97On()?b97Save(q):_b97save.apply(this,arguments)};
var _b97load=b93Load;b93Load=function(){return b97On()?b97Load():_b97load.apply(this,arguments)};
/* the daily auto backup checks b93T(): on Azure that means "signed in here" */
var _b97t=b93T;b93T=function(){if(!b97On())return _b97t.apply(this,arguments);return B97ME?{name:B97ME.userDetails,rt:'swa'}:null};
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-b97]');if(!b)return;e.preventDefault();e.stopPropagation();var a=b.dataset.b97;
 if(a==='in')b97Login('save');else if(a==='inload')b97Login('load');else if(a==='save')b97Save();else if(a==='load')b97Load();else if(a==='out')b97Out()},true);
/* coming back from the Microsoft sign-in page: open Back up and do what was asked */
(function(){var f=null;try{f=localStorage.getItem('sg_bk97')}catch(e){}if(b97On())b97Me();if(!f)return;try{localStorage.removeItem('sg_bk97')}catch(e){}
 b97Me(true).then(function(p){try{OWNP=null;HT='me';HMS='bk';view='home';BK93.msg=p?'':'Sign-in did not finish. Please try again.';render(1);if(p){if(f==='load')b97Load();else b97Save()}}catch(e){}})})();
