/* Offline support for the live app (index.html), Guru Test (index-proto.html) and, from build 630, Guru Dev (index-dev.html) and index-pre.html.
   Old benchmark pages (index-vNN.html) are never touched. */
var CORE='gt-core-v5', AUD='gt-audio-v2';
var CORE_FILES=['index.html','manifest.webmanifest','index-proto.html','manifest-test.webmanifest','icon-180.png','icon-192.png','icon-512.png','audio/cuts.json','audio/pada.json','audio/segends.json','satsang.json','vishnu-sahasranamam-108-verses.pdf'];

self.addEventListener('install',function(e){
  e.waitUntil(caches.open(CORE).then(function(c){
    return Promise.all(CORE_FILES.map(function(f){return fetch(f,{cache:'no-store'}).then(function(r){if(r.ok)return c.put(f,r)}).catch(function(){})}));
  }).then(function(){return self.skipWaiting()}));
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(ks){
    return Promise.all(ks.filter(function(k){return k.indexOf('gt-')===0&&k!==CORE&&k!==AUD}).map(function(k){return caches.delete(k)}));
  }).then(function(){return self.clients.claim()}));
});

function page(u){var p=u.pathname;if(/index-proto\.html$/.test(p))return 'index-proto.html';if(/index-dev\.html$/.test(p))return 'index-dev.html';if(/index-pre\.html$/.test(p))return 'index-pre.html';if(/\/index\.html$/.test(p)||/\/$/.test(p))return 'index.html';return null}
function isProto(req){
  var u=new URL(req.url);
  if(u.origin!==self.location.origin)return false;
  if(page(u))return true;
  try{return !!(req.referrer&&page(new URL(req.referrer)))}catch(e){return false}
}
function rel(u){return new URL(u).pathname.replace(/^.*\/vishnu-sahasranam-\//,'').replace(/^\//,'')}

/* Safari asks for audio in byte ranges; answer from the cached file. */
function ranged(req,resp){
  var range=req.headers.get('range');
  if(!range||!resp)return resp;
  return resp.arrayBuffer().then(function(buf){
    var m=/bytes=(\d*)-(\d*)/.exec(range)||[],size=buf.byteLength;
    var start=m[1]?parseInt(m[1],10):0,end=m[2]?parseInt(m[2],10):size-1;
    if(!m[1]&&m[2]){start=Math.max(0,size-parseInt(m[2],10));end=size-1}
    end=Math.min(end,size-1);
    return new Response(buf.slice(start,end+1),{status:206,statusText:'Partial Content',headers:{
      'Content-Type':resp.headers.get('Content-Type')||'audio/mp4','Content-Range':'bytes '+start+'-'+end+'/'+size,
      'Content-Length':String(end-start+1),'Accept-Ranges':'bytes'}});
  });
}

function sliced(req,resp){
  return resp.blob().then(function(b){
    var m=/bytes=(\d*)-(\d*)/.exec(req.headers.get('range')||''),n=b.size,ty=resp.headers.get('Content-Type')||'audio/mp4';
    if(!m)return new Response(b,{status:200,headers:{'Content-Type':ty,'Content-Length':String(n),'Accept-Ranges':'bytes'}});
    var st=m[1]?+m[1]:Math.max(0,n-+m[2]),en=m[1]&&m[2]?Math.min(+m[2],n-1):n-1;
    return new Response(b.slice(st,en+1,ty),{status:206,statusText:'Partial Content',headers:{'Content-Type':ty,'Content-Range':'bytes '+st+'-'+en+'/'+n,'Content-Length':String(en-st+1),'Accept-Ranges':'bytes'}});
  });
}

self.addEventListener('fetch',function(e){
  var req=e.request;
  /* b619: Guru Dev page: always ask the server (a quick "has it changed?"), so a phone can never bring back an old build; saved copy only when offline */
  if(req.method==='GET'&&req.mode==='navigate'&&/\/index-dev\.html$/.test(new URL(req.url).pathname)&&new URL(req.url).origin===self.location.origin){
    e.respondWith(fetch(req.url,{cache:'no-cache',credentials:'same-origin'}).then(function(r){if(r.redirected)return fetch(req);if(r.ok){var cp=r.clone();e.waitUntil(caches.open(CORE).then(function(c){return c.put('index-dev.html',cp)}).catch(function(){}))}return r})
      .catch(function(){return caches.match('index-dev.html',{ignoreSearch:true}).then(function(h){return h||fetch(req)})}));
    return;
  }
  if(req.method!=='GET'||!isProto(req))return;
  var u=new URL(req.url),p=rel(req.url);
  /* b597: server calls (reminders, backup, sign-in) always go to the internet, never a saved copy */
  if(/^(api|\.auth)\//.test(p))return;
  /* the version check (?vc=) always goes to the network */
  if(u.searchParams.has('vc'))return;
  /* the app page: network first, fall back to the saved copy */
  if(req.mode==='navigate'||page(u)){
    var key=page(u)||'index.html';
    e.respondWith(fetch(req).then(function(r){if(r.ok){var cp=r.clone();caches.open(CORE).then(function(c){c.put(key,cp)})}return r})
      .catch(function(){return caches.match(key,{ignoreSearch:true})}));
    return;
  }
  /* audio: saved copy first, then network (and save it) */
  /* the big 108 file streams straight from the internet (never stored here) */
  if(/^audio\/(v2\/)?(all108|full[23]?)\./.test(p)){
    /* b631: Guru Dev only: when the user saved the Parayanam for offline use, answer from that copy (in slices, never the whole file at once) */
    if(!/\/index-dev\.html/.test(req.referrer||'')||!/\.m4a$/.test(p))return;
    e.respondWith(caches.open(AUD).then(function(c){return c.match(p)}).then(function(hit){return hit?sliced(req,hit):fetch(req)}).catch(function(){return fetch(req)}));
    return;
  }
  if(/^audio\/.*\.(m4a|mp3)$/.test(p)){
    e.respondWith(caches.open(AUD).then(function(c){
      return c.match(p).then(function(hit){
        if(hit)return ranged(req,hit);
        /* not saved yet: play from the internet right away, save a copy quietly */
        e.waitUntil(fetch(p).then(function(r){if(r.ok)return c.put(p,r)}).catch(function(){}));
        return fetch(req);
      });
    }).catch(function(){return fetch(req)}));
    return;
  }
  /* small data files: network first, saved copy when offline */
  if(/\.(json|webmanifest)$/.test(p)){
    e.respondWith(fetch(req).then(function(r){if(r.ok){var cp=r.clone();caches.open(CORE).then(function(c){c.put(p,cp)})}return r})
      .catch(function(){return caches.match(p,{ignoreSearch:true})}));
    return;
  }
  /* pictures: newest from the internet, saved copy when offline */
  if(/^img\//.test(p)){
    e.respondWith(fetch(req).then(function(r){if(r.ok){var cp=r.clone();caches.open(CORE).then(function(c){c.put(p,cp)})}return r})
      .catch(function(){return caches.match(p,{ignoreSearch:true})}));
    return;
  }
  /* icons, PDF and anything else of ours: saved copy first */
  e.respondWith(caches.match(p,{ignoreSearch:true}).then(function(hit){return hit||fetch(req).then(function(r){if(r.ok){var cp=r.clone();caches.open(CORE).then(function(c){c.put(p,cp)})}return r})}));
});

/* the page sends the list of guide audio files to keep on the phone */
self.addEventListener('message',function(e){
  var d=e.data||{};
  /* b630: keep the text files (stotras, meanings) on the phone: refresh from the internet, keep the old copy if offline */
  if(d.t==='pre'&&d.urls){e.waitUntil(caches.open(CORE).then(function(c){return Promise.all(d.urls.map(function(f){return fetch(f,{cache:'no-cache'}).then(function(r){if(r.ok)return c.put(f,r)}).catch(function(){})}))}));return}
  if(d.t!=='audio'||!d.urls)return;
  e.waitUntil(caches.open(AUD).then(function(c){
    return d.urls.reduce(function(pr,f){return pr.then(function(){
      return c.match(f).then(function(hit){if(hit)return;return fetch(f).then(function(r){if(r.ok)return c.put(f,r)}).catch(function(){})});
    })},Promise.resolve());
  }));
});

/* b555: phone reminders (Web Push). The server sends {t: title, b: body, u: page to open, tag}. */
self.addEventListener('push',function(e){var d={};try{d=e.data?e.data.json():{}}catch(x){d={b:e.data?e.data.text():''}}
 e.waitUntil(self.registration.showNotification(d.t||'Sloka Guru',{body:d.b||'',icon:'icon-192.png',badge:'icon-192.png',tag:d.tag||'sg',renotify:true,silent:false,vibrate:[200,100,200],data:{u:d.u||'./'}}))});
self.addEventListener('notificationclick',function(e){e.notification.close();var u=(e.notification.data&&e.notification.data.u)||'./',abs=new URL(u,self.registration.scope).href;
 e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(function(L){for(var i=0;i<L.length;i++){var c=L[i];if(c.url.split('#')[0]===abs.split('#')[0]&&'focus' in c){try{c.postMessage({sgnav:abs})}catch(x){}return c.focus()}}return self.clients.openWindow?self.clients.openWindow(abs):null}))});
