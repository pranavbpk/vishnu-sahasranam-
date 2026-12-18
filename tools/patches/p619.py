#!/usr/bin/env python3
# Build 619 (18 Dec 2026, evening): no more freeze while a language font loads; an old saved copy can't come back. See p619.js.
import sys
P = sys.argv[1] if len(sys.argv) > 1 else 'index-dev.html'
s = open(P, encoding='utf8').read()
if "var APPV=618," not in s: sys.exit('APPV 618 not found')
def rep(a, b, n=1):
    global s
    c = s.count(a)
    if c != n: sys.exit('%d× (wanted %d): %s' % (c, n, a[:90]))
    s = s.replace(a, b)
rep("var APPV=618,", "var APPV=619,")
rep("if(document.fonts&&document.fonts.status!=='loaded')document.fonts.ready.then(function(){delete RAC[key];raFill()})", "b19Font('ra',function(){RAC={};raFill()})")
rep("if(document.fonts&&document.fonts.status!=='loaded')document.fonts.ready.then(function(){delete C[key];b17Fill()})", "b19Font('b17',function(){C={};b17Fill()})")
rep("function raFill(){", "/* b619: see tools/patches/p619.js */\nvar B19F={};function b19Font(k,fn){if(!document.fonts||document.fonts.status==='loaded'||B19F[k])return;var n=0;B19F[k]=1;(function t(){setTimeout(function(){if(document.fonts.status!=='loaded'){if(++n<40)t();else B19F[k]=0;return}B19F[k]=0;try{fn()}catch(e){}},250)})()}window.b19Font=b19Font;\nfunction raFill(){")
e = s.rindex('</script>\n</body>')
s = s[:e] + "/* ===== b619 ===== */\n" + open('tools/patches/p619.js', encoding='utf8').read() + "\n" + s[e:]
open(P, 'w', encoding='utf8').write(s)
# service worker: Guru Dev page always checked with the server; saved copy only when offline
W = 'sw-proto.js'; w = open(W, encoding='utf8').read()
a = "  if(req.method!=='GET'||!isProto(req))return;\n"
if w.count(a) != 1: sys.exit('sw')
w = w.replace(a, """  /* b619: Guru Dev page: always ask the server (a quick "has it changed?"), so a phone can never bring back an old build; saved copy only when offline */
  if(req.method==='GET'&&req.mode==='navigate'&&/\\/index-dev\\.html$/.test(new URL(req.url).pathname)&&new URL(req.url).origin===self.location.origin){
    e.respondWith(fetch(req.url,{cache:'no-cache',credentials:'same-origin'}).then(function(r){if(r.redirected)return fetch(req);if(r.ok){var cp=r.clone();e.waitUntil(caches.open(CORE).then(function(c){return c.put('index-dev.html',cp)}).catch(function(){}))}return r})
      .catch(function(){return caches.match('index-dev.html',{ignoreSearch:true}).then(function(h){return h||fetch(req)})}));
    return;
  }
""" + a)
open(W, 'w', encoding='utf8').write(w); print('ok')
