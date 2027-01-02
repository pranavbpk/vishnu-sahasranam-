#!/usr/bin/env python3
"""Local test server that answers Range requests, so the sound can jump like on the real site: python3 tools/rserve.py 8765"""
import http.server,os,re,sys
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
    def do_GET(s):
        r=re.match(r'bytes=(\d+)-(\d*)$',s.headers.get('Range',''));p=s.translate_path(s.path)
        if not r or not os.path.isfile(p):return super().do_GET()
        n=os.path.getsize(p);a=int(r[1]);b=min(int(r[2] or n-1),n-1)
        if a>=n:s.send_error(416);return
        s.send_response(206);s.send_header('Content-Type',s.guess_type(p));s.send_header('Accept-Ranges','bytes');s.send_header('Content-Range',f'bytes {a}-{b}/{n}');s.send_header('Content-Length',str(b-a+1));s.end_headers()
        with open(p,'rb') as f:
            f.seek(a);k=b-a+1
            while k>0:
                d=f.read(min(65536,k))
                if not d:break
                try:s.wfile.write(d)
                except OSError:return
                k-=len(d)
http.server.ThreadingHTTPServer(('',int(sys.argv[1])),H).serve_forever()
