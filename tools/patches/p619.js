/* b619 (18 Dec 2026, evening). Owner: (1) the app froze when changing language / read aloud while a verse plays; (2) the screen jumped to build 551 by itself.
   b19Font: run fn once when the web fonts have arrived. Never use document.fonts.ready for this: on Safari before iOS 18-ish it stays "done" while a new
   language font is still loading, so "wait, measure, wait again" went round for ever and locked the whole app. Plain timers, at most 10 s, one at a time. */
(function(){
/* a saved old copy must never stay on screen: remember the newest build seen on this phone; if this page is older, get the newest (once) */
try{if(window.top===window&&!/[?&](code|state)=/.test(location.search)){var K='sg_build',m=+localStorage.getItem(K)||0;
 if(APPV>=m){if(APPV>m)localStorage.setItem(K,APPV);sessionStorage.removeItem('sg_newer')}
 else if(!sessionStorage.getItem('sg_newer'))fetch(location.pathname+'?vc='+Date.now(),{cache:'no-store'}).then(function(r){return r.ok?r.text():''}).then(function(x){var b=/var APPV=(\d+)/.exec(x||'');if(!b)return;
  if(+b[1]>APPV){sessionStorage.setItem('sg_newer','1');location.replace(location.pathname+'?v='+b[1]+location.hash)}else localStorage.setItem(K,b[1])}).catch(function(){})}}catch(e){}
})();
