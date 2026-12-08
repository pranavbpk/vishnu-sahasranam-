#!/usr/bin/env python3
# Build 555: phone reminders (Web Push) on the Azure address. You › Reminders gets a "Phone notifications" card.
import sys
P = sys.argv[1] if len(sys.argv) > 1 else 'index-dev.html'
s = open(P, encoding='utf8').read()
def rep(old, new, n=1):
    global s
    c = s.count(old)
    if c != n: sys.exit('expected %d, found %d: %r' % (n, c, old[:80]))
    s = s.replace(old, new)

JS = r"""/* ===== b555: phone reminders (Web Push). Server: /api/push/* (Azure Static Web App), sender: GitHub Actions every 15 min. ===== */
var PSH={msg:'',busy:false,sub:null,chk:false,last:'',lastT:0};
function pshApi(){return /github\.io$/.test(location.hostname)||location.protocol==='file:'?'':'/api/push/'}
function pshCan(){return 'serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window}
function pshIOSNeedsHome(){var ios=/iPhone|iPad|iPod/.test(navigator.userAgent);return ios&&!(navigator.standalone||matchMedia('(display-mode: standalone)').matches)}
function pshP(){S.push=S.push||{on:0,t:'07:00',ev:'19:30',day:1,rev:1,stk:1,sat:1,sw:1};return S.push}
function pshPad(d){var m=/^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(d||'');return m?m[1]+'-'+('0'+m[2]).slice(-2)+'-'+('0'+m[3]).slice(-2):''}
function pshState(){var st={},ds=(S.days||[]).map(pshPad).filter(Boolean).sort();st.last=ds[ds.length-1]||'';try{st.stk=streak()}catch(e){st.stk=0}
 st.due=[];for(var k in (S.rev||{})){var r=S.rev[k];if(r&&r.due)st.due.push(pshPad(r.due))}st.due.sort();st.due=st.due.slice(0,60);
 try{var v=V[S.pos];if(v&&S.learned.indexOf(v.n)<0)st.nv=v.n}catch(e){}st.min=10;
 try{if(OWN||(S.swinv&&S.swok))st.sw={g:swGoal(),day:pshPad(tdy()),m:Math.round(swMin(tdy()))}}catch(e){}
 return st}
function pshB64(b){var p='='.repeat((4-b.length%4)%4),r=atob((b+p).replace(/-/g,'+').replace(/_/g,'/')),a=new Uint8Array(r.length);for(var i=0;i<r.length;i++)a[i]=r.charCodeAt(i);return a}
function pshPost(op,extra){var b={sub:PSH.sub,tz:(Intl.DateTimeFormat().resolvedOptions().timeZone||'Australia/Melbourne'),u:location.pathname,env:typeof ENV!=='undefined'?ENV:'',prefs:pshP(),st:pshState()};for(var k in extra||{})b[k]=extra[k];
 return fetch(pshApi()+op,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b)}).then(function(r){return r.json().catch(function(){return {ok:r.ok}}).then(function(j){if(!r.ok||j.ok===false)throw new Error(j.error||('Server '+r.status));return j})})}
function pshCheck(){if(PSH.chk||!pshCan()||!pshApi())return;PSH.chk=true;navigator.serviceWorker.ready.then(function(g){return g.pushManager.getSubscription()}).then(function(x){PSH.sub=x?x.toJSON():null;var p=pshP();if(p.on&&!x){p.on=0;sv()}if(HMS==='rem')render()}).catch(function(){})}
function pshOn(){var p=pshP();if(!pshApi()){PSH.msg='Reminders work in the Azure app. Open it from the Azure address on your Home Screen.';render();return}
 if(!pshCan()){PSH.msg=pshIOSNeedsHome()?'On iPhone: Share › Add to Home Screen, open the app from the Home Screen icon, then turn reminders on there.':'This browser cannot show notifications.';render();return}
 PSH.busy=true;PSH.msg='Asking for permission…';render();
 var perm=Notification.requestPermission();(perm&&perm.then?perm:Promise.resolve(Notification.permission)).then(function(r){if(r!=='granted')throw new Error(r==='denied'?'Notifications are blocked. iPhone: Settings › Notifications › Sloka Guru › Allow.':'Permission not given.');
  return Promise.all([navigator.serviceWorker.ready,fetch(pshApi()+'key').then(function(x){return x.json()})])}).then(function(a){if(!a[1]||!a[1].key)throw new Error(a[1]&&a[1].error||'Server not ready');
  return a[0].pushManager.getSubscription().then(function(o){return o||a[0].pushManager.subscribe({userVisibleOnly:true,applicationServerKey:pshB64(a[1].key)})})}).then(function(x){PSH.sub=x.toJSON();p.on=1;sv();return pshPost('save')}).then(function(){PSH.busy=false;PSH.msg='✓ Reminders are on. A test one is on its way.';PSH.last=JSON.stringify(pshState());PSH.lastT=Date.now();render();return pshPost('test')})
 .catch(function(e){PSH.busy=false;PSH.msg=String(e&&e.message||e);render()})}
function pshOff(){var p=pshP();p.on=0;sv();PSH.msg='Reminders are off on this phone.';var s0=PSH.sub;render();if(s0)pshPost('off').catch(function(){});
 navigator.serviceWorker&&navigator.serviceWorker.ready.then(function(g){return g.pushManager.getSubscription()}).then(function(x){if(x)x.unsubscribe()}).catch(function(){});PSH.sub=null}
function pshSync(force){var p=pshP();if(!p.on||!PSH.sub||!pshApi())return;var j=JSON.stringify(pshState())+JSON.stringify(p);if(!force&&j===PSH.last&&Date.now()-PSH.lastT<6*36e5)return;PSH.last=j;PSH.lastT=Date.now();pshPost('save').catch(function(){PSH.last=''})}
function pshTgl(k,lab,sub){var p=pshP(),on=p[k]!==0;return '<button class="psh-r" data-act="pshk" data-v="'+k+'" aria-pressed="'+on+'"><span><b>'+lab+'</b><small>'+sub+'</small></span><i class="psh-sw'+(on?' on':'')+'"></i></button>'}
function pshCard(){pshCheck();var p=pshP(),on=p.on&&PSH.sub,sw=OWN||(S.swinv&&S.swok);
 var h='<div class="card psh"><div class="psh-h"><span>📲</span><span><b>Phone notifications</b><small>Gentle reminders, even when the app is closed</small></span></div>';
 if(!on)h+='<button class="btn psh-go" data-act="pshon"'+(PSH.busy?' disabled':'')+'>🔔 Turn on reminders</button><div class="psh-n">'+(pshIOSNeedsHome()?'iPhone: open the app from its Home Screen icon first.':'You can change or stop them any time.')+'</div>';
 else{h+='<div class="psh-tm"><label>🌅 Practice reminder<input type="time" data-pshtm="t" value="'+(p.t||'07:00')+'"></label><label>🌙 Evening reminder<input type="time" data-pshtm="ev" value="'+(p.ev||'19:30')+'"></label></div>'
  +pshTgl('day','Today’s practice','Morning: new verse and what to revise')+pshTgl('rev','Revisions due','Counts the verses to revise today')+pshTgl('stk','Keep my streak','Evening nudge, only if you have not practised')+pshTgl('sat','Parayanam and satsang','A day before and an hour before')+(sw?pshTgl('sw','Swamy’s class','Evening, if today’s minutes are not done yet'):'')
  +'<div class="psh-b"><button class="chip" data-act="pshtest">Send a test</button><button class="chip" data-act="pshoff">Turn off</button></div>'}
 if(PSH.msg)h+='<div class="psh-m">'+oEsc(PSH.msg)+'</div>';
 if(!pshApi())h+='<div class="psh-n">Works only in the Azure app, not on the GitHub address.</div>';
 return h+'</div>'}
function b555(a,v){
 if(a==='pshon'){pshOn();return true}
 if(a==='pshoff'){pshOff();return true}
 if(a==='pshk'){var p=pshP();p[v]=p[v]===0?1:0;sv();render();pshSync(1);return true}
 if(a==='pshtest'){PSH.msg='Sending…';render();pshPost('test').then(function(){PSH.msg='✓ Test sent. It should arrive in a few seconds.';render()}).catch(function(e){PSH.msg=String(e.message||e);render()});return true}
 return false}
document.addEventListener('change',function(e){var t=e.target;if(t&&t.getAttribute&&t.getAttribute('data-pshtm')){var p=pshP();p[t.getAttribute('data-pshtm')]=t.value;sv();pshSync(1);PSH.msg='✓ Saved';render()}});
document.addEventListener('visibilitychange',function(){if(document.visibilityState==='hidden')pshSync()});
setInterval(function(){pshSync()},60000);
function pshNav(h){h=h||'';if(h.indexOf('#sat')===0){view='home';HT='sat';HMS='';OWNP=null;render(1)}else if(h.indexOf('#sw')===0&&(OWN||(S.swinv&&S.swok))){view='home';HT='me';OWNP='sw';render(1)}}
try{navigator.serviceWorker&&navigator.serviceWorker.addEventListener('message',function(e){if(e.data&&e.data.sgnav)pshNav('#'+(e.data.sgnav.split('#')[1]||''))})}catch(e){}
setTimeout(function(){try{pshNav(location.hash);if(pshP().on){PSH.chk=false;pshCheck();setTimeout(function(){pshSync(1)},3000)}}catch(e){}},1500);
"""
rep("function b492(a,v){", JS + "function b492(a,v){")
rep("if(b491(a,v)||b492(a,v)||b502(a,v)||b528(a,v))return;", "if(b491(a,v)||b492(a,v)||b502(a,v)||b528(a,v)||b555(a,v))return;")
rep("if(HMS==='rem'&&NEWORG()&&(OWN||S.swinv))b+=", "if(HMS==='rem')b=pshCard()+b;if(HMS==='rem'&&NEWORG()&&(OWN||S.swinv))b+=")
css = ("/* b555 */ .psh{border:2px solid #e0b64a!important;background:linear-gradient(180deg,#fffaf0,#fff)!important;margin-bottom:12px}"
 ".psh-h{display:flex;gap:10px;align-items:center;margin-bottom:10px}.psh-h>span:first-child{font-size:1.6rem}.psh-h b{display:block;font-size:1.05rem}.psh-h small{color:#6b5a3a;font-size:.8rem}"
 ".psh-go{width:100%;min-height:48px;font-weight:800}.psh-n{font-size:.78rem;color:#6b5a3a;margin-top:6px;text-align:center}"
 ".psh-tm{display:flex;gap:8px;margin-bottom:8px}.psh-tm label{flex:1;display:flex;flex-direction:column;gap:4px;font-size:.8rem;font-weight:700;color:#3a2a18;background:#fff6e2;border-radius:12px;padding:8px}.psh-tm input{font:inherit;font-size:1rem;border:1px solid #e3cf9f;border-radius:8px;padding:5px;background:#fff}"
 ".psh-r{display:flex;width:100%;align-items:center;gap:10px;text-align:left;background:none;border:0;border-top:1px solid #f0e4c8;padding:9px 2px;font:inherit;color:inherit;cursor:pointer}.psh-r>span{flex:1}.psh-r b{display:block;font-size:.92rem}.psh-r small{color:#7a6548;font-size:.76rem}"
 ".psh-sw{flex:none;width:44px;height:26px;border-radius:13px;background:#d8cfbf;position:relative;transition:background .2s}.psh-sw::after{content:'';position:absolute;left:3px;top:3px;width:20px;height:20px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.3);transition:left .2s}.psh-sw.on{background:#2f7d4f}.psh-sw.on::after{left:21px}"
 ".psh-b{display:flex;gap:8px;justify-content:center;margin-top:8px}.psh-m{margin-top:8px;font-size:.82rem;background:#eef6f1;border-radius:10px;padding:7px 10px;color:#1f5b38}\n/* b554 */")
rep("/* b554 */", css)
rep("var APPV=554,", "var APPV=555,")
open(P, 'w', encoding='utf8').write(s); print('ok')
