# Local server that allows jumping in a sound (python -m http.server does not): python3 tools/serve.py
import http.server,os,re
class H(http.server.SimpleHTTPRequestHandler):
    protocol_version='HTTP/1.1'
    def log_message(s,*a):pass
    def do_GET(s):
        r=s.headers.get('Range');p=s.translate_path(s.path)
        if not r or not os.path.isfile(p):return super().do_GET()
        n=os.path.getsize(p);m=re.match(r'bytes=(\d*)-(\d*)',r);a=int(m[1] or 0);b=int(m[2]) if m[2] else n-1;b=min(b,n-1)
        s.send_response(206);s.send_header('Content-Type',s.guess_type(p));s.send_header('Accept-Ranges','bytes');s.send_header('Content-Range',f'bytes {a}-{b}/{n}');s.send_header('Content-Length',str(b-a+1));s.end_headers()
        with open(p,'rb') as f:
            f.seek(a);
            try:s.wfile.write(f.read(b-a+1))
            except Exception:pass
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));http.server.ThreadingHTTPServer(('',8765),H).serve_forever()
