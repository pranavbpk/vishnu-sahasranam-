#!/usr/bin/env python3
"""Build 700: python3 tools/patches/p700/build.py  (starts from build 699 in git, so it can be run again)"""
import os,subprocess,re
H=os.path.dirname(os.path.abspath(__file__));RT=os.path.abspath(H+'/../../..')
s=subprocess.run(['git','-C',RT,'show',os.environ.get('BASE699','bc31945')+':index-dev.html'],capture_output=True,check=True).stdout.decode()
def r(a,b,n=1):
    global s;c=s.count(a);assert c==n,(c,a[:140]);s=s.replace(a,b)
r('APPV=699','APPV=700')
# ---- people on one phone: each has an own prefix, dev_u_<id>~ ; the first person keeps the old names
r("(function(){var P=ENV==='prod'?'':ENV+'_';try{var G00=","""(function(){var EP=ENV==='prod'?'':ENV+'_',P=EP,WID='';
 /* b700: who is here (see the people module). Raw names, before anything is wrapped. */
 (function(){var L=null,g,w,d,o,x;try{L=window.localStorage;g=Storage.prototype.getItem;w=Storage.prototype.setItem;d=Storage.prototype.removeItem;o=IDBFactory.prototype.open;x=IDBFactory.prototype.deleteDatabase;WID=g.call(L,EP+'who100')||''}catch(e){}if(!/^[a-z0-9]+$/.test(WID))WID='';
  window.WHO={id:WID,ep:EP,get:function(k){try{return g.call(L,EP+k)}catch(e){return null}},set:function(k,v){try{w.call(L,EP+k,v);return true}catch(e){return false}},idb:function(n,v){return o.call(indexedDB,n,v)},
   wipe:function(id){if(!/^[a-z0-9]+$/.test(id)||id===WID)return;var p=EP+'u_'+id+'~',K=[];for(var i=0;i<L.length;i++){var k=L.key(i);if(k&&k.indexOf(p)===0)K.push(k)}K.forEach(function(k){d.call(L,k)});try{indexedDB.databases().then(function(A){A.forEach(function(b){if(b.name&&b.name.indexOf(p)===0)x.call(indexedDB,b.name)})})}catch(e){}}}})();
 if(WID)P=EP+'u_'+WID+'~';window.ENVE=EP;try{var G00=""")
r("var tag=function(){if(document.getElementById('envtag')","var tag=function(){if(!EP||document.getElementById('envtag')")
r("if(ls){try{if(G.call(ls,P+'__init')===null){","if(ls){try{if(!WID&&G.call(ls,P+'__init')===null){")
r("if(k&&!/^(dev|test)_/.test(k))ks.push(k)}","if(k&&!/^(dev|test|pre)_|^u_|^(who|people)100$/.test(k))ks.push(k)}")
r("CacheStorage.prototype.open=function(n){return CO.call(this,P+n)}","CacheStorage.prototype.open=function(n){return CO.call(this,EP+n)}")
r("if(ls&&ENV==='dev'){try{if(G.call(ls,P+'__fromtest')","if(ls&&ENV==='dev'&&!WID){try{if(G.call(ls,P+'__fromtest')")
r("&&!/^test___/.test(q))","&&!/^test_(__|u_|who100|people100)/.test(q))")
r("if(IO&&ls&&indexedDB.databases){","if(IO&&ls&&!WID&&indexedDB.databases){")
r("KEEP=/^(__|sg_st31_|","KEEP=/^(__|u_[a-z0-9]+~|who100$|people100$|sg_st31_|")
r("if(!P||h.indexOf('class=\"ls95\"')<0)return h;","if(!W.ENVE||h.indexOf('class=\"ls95\"')<0)return h;")
r("if(!W.ENVP){H.say(T('Only in the test app'","if(!W.ENVE){H.say(T('Only in the test app'")
# ---- children: four small steps, the garland, bhajans
r("""'data-act="stopen" data-v="'+x[0]+'" data-ks94="1"')
   +(S.ks95===0?'':row(2,dn,""","""'data-act="stopen" data-v="'+x[0]+'" data-ks94="1"')+(W.kq100?W.kq100(row,2,x[0],a):'')
   +(S.ks95===0?'':row(3,dn,""")
r("+row(S.ks95===0?2:3,off,","+row(S.ks95===0?3:4,off,")
r("""'data-m86="ks:l"')+line('child')""","""'data-m86="ks:l"')+(W.kg100?W.kg100():'')+line('child')""")
rd=lambda f:open(H+'/'+f).read()
i=s.rindex('</body>');s=s[:i]+'<style id="b700css">\n'+rd('t.css')+rd('k.css')+'</style>\n'+''.join('<script>\n'+rd(f)+'</script>\n' for f in('t.js','p.js','k.js'))+s[i:]
open(RT+'/index-dev.html','w').write(s)
for n,x in enumerate(re.findall(r'<script(?![^>]*src)[^>]*>(.*?)</script>',s,re.S)):
    f=f'/tmp/b700-{n}.js';open(f,'w').write(x);c=subprocess.run(['node','--check',f],capture_output=True,text=True);assert not c.returncode,(n,c.stderr[:600])
print('ok',len(s))
