#!/usr/bin/env python3
"""Build 698: python3 tools/patches/p698/build.py  (starts from build 697 in git, so it can be run again)"""
import os,subprocess
H=os.path.dirname(os.path.abspath(__file__));RT=os.path.abspath(H+'/../../..')
s=subprocess.run(['git','-C',RT,'show',os.environ.get('BASE697','af5154f')+':index-dev.html'],capture_output=True,check=True).stdout.decode()
def r(a,b,n=1):
    global s;c=s.count(a);assert c==n,(c,a[:110]);s=s.replace(a,b)
r('APPV=697','APPV=698')
r("""<p class="sy89">'+say+'</p>';""","""'+(W.ln98&&W.ln98()||'<p class="sy89">'+say+'</p>');""")
i=s.index('/* b694: the first screen.');j=s.index('</script>',i);s=s[:i]+open(H+'/f.js').read()+s[j:]
i=s.rindex('</body>');s=s[:i]+'<style id="b698css">\n'+open(H+'/h.css').read()+'</style>\n<script>\n'+open(H+'/j.js').read()+'</script>\n'+s[i:]
open(RT+'/index-dev.html','w').write(s);print('ok',len(s))
