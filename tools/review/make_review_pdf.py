"""Make the review copy of the whole Vishnu Sahasranamam (for printing and checking with Swamy).

Usage: python3 tools/review/make_review_pdf.py FONTDIR [style]
  style: uni (Universal, default) or sv (Sri Vaishnava template, later).
FONTDIR holds TiroDevanagariSanskrit-Regular.ttf, NotoSerifTelugu.ttf, Inter.ttf (github.com/google/fonts, ofl/).
Loads index-dev.html (the app's own verse data), runs tools/review/review_build.js, prints A4 with Playwright.
Output: docs/review/sahasranamam-<style>-review.pdf
"""
import sys, threading, http.server, socketserver, functools, pathlib, datetime

from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent.parent
FONTS = pathlib.Path(sys.argv[1]).resolve()
STYLE = sys.argv[2] if len(sys.argv) > 2 else 'uni'
OUT = ROOT / 'docs' / 'review'
OUT.mkdir(parents=True, exist_ok=True)
NAMES = {'uni': 'Universal', 'sv': 'Sri Vaishnava'}

CSS = """
@font-face{font-family:Deva;src:url('%(f)s/TiroDevanagariSanskrit-Regular.ttf')}
@font-face{font-family:Tel;src:url('%(f)s/NotoSerifTelugu.ttf')}
@font-face{font-family:Ui;src:url('%(f)s/Inter.ttf')}
*{box-sizing:border-box}
body{font-family:Ui,Tel,Deva,sans-serif;color:#2b1a0c;font-size:9.6pt;line-height:1.4;margin:0}
.sa{font-family:Deva,serif}.te{font-family:Tel,serif}
h2{color:#7a1f1f;font-size:15pt;margin:0 0 6px;font-weight:650}
h3{color:#7a1f1f;font-size:11.5pt;margin:12px 0 5px}
.sm2{font-size:9pt;color:#5a4630;margin:2px 0 8px}
.cover{height:255mm;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;page-break-after:always;border:2px solid #d4a23c;border-radius:10px;padding:16mm}
.cover .om{font-family:Deva;font-size:46pt;color:#a8431a;line-height:1}
.cover h1{font-size:23pt;color:#7a1f1f;margin:10px 0 2px;font-weight:600}
.cover .t2{font-size:15pt;color:#6b3a10}
.cover .stp{margin-top:14px;display:inline-block;background:#7a1f1f;color:#fff;border-radius:20px;padding:4px 16px;font-size:12pt;font-weight:600}
.cover .sub{font-size:10.5pt;color:#6b4a1a;margin-top:8px}
.cover .parts{text-align:left;margin:16px auto 0;font-size:11pt;color:#3a2600}
.cover .draft{margin-top:22px;font-size:10pt;color:#8a6a3a;font-style:italic}
.cover .brand{margin-top:6px;font-size:10pt;color:#a8431a;letter-spacing:.06em}
.pg{page-break-after:always}
table{border-collapse:collapse;width:100%%}
.rt th{background:#7a1f1f;color:#fff;font-weight:600;text-align:left;padding:4px 5px;font-size:8.8pt}
.rt td{border:1px solid #e6d3ad;padding:4px 5px;vertical-align:top;font-size:8.8pt}
.rt tr{page-break-inside:avoid}
.rt tr.ask td{background:#fffbea}
.rt td.dl{color:#0f5c55;font-weight:600}
.qt2 td.ans{min-width:30mm}
.qt2 td.wh{font-size:7.6pt;color:#5a4630}
.kt th{background:#f3e3bf;text-align:left;padding:4px 6px}
.kt td{border-bottom:1px solid #ecdcb8;padding:6px;vertical-align:top}
.ech{color:#a8431a;font-size:.72em;vertical-align:super;line-height:0;margin-left:1px;font-weight:700}
.part{page-break-before:always}
.sec{border-bottom:2px solid #d4a23c;padding-bottom:3px;margin-bottom:6px}.sec small{font-size:9.5pt;color:#8a6a3a;font-weight:400}
.it{padding:6px 0 7px;border-bottom:1.5px solid #e2c98f;page-break-inside:avoid}
.hd{display:flex;align-items:center;gap:8px;margin-bottom:2px}
.no{min-width:24px;height:24px;border-radius:12px;background:#7a1f1f;color:#fff;font-weight:600;font-size:9pt;display:inline-flex;align-items:center;justify-content:center;padding:0 5px}
.sp{color:#a8431a;font-weight:600;font-size:9.5pt}
.tx{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.vt{font-size:12.3pt;line-height:1.5}.vt.te{font-size:11.2pt}.vt.sm{font-size:11pt}
.en{font-size:8.8pt;color:#5a4630;font-style:italic;margin-top:1px}
.ra{margin-top:4px;background:#e9f5f1;border-left:4px solid #0f7a6f;border-radius:5px;padding:3px 8px 4px}
.ra.mini{margin:0}
.rah{font-size:7pt;color:#0f5c55;letter-spacing:.08em;font-weight:700}
.rl{display:flex;gap:6px;align-items:baseline}
.lg{flex:0 0 18px;font-size:7.5pt;color:#6b8a84;font-weight:700}
.dl{color:#0d4f49;font-weight:600;font-size:10pt;line-height:1.75}
.dl.te{font-size:10.4pt}.dl.sa{font-size:10.6pt}
.dl .fw{display:inline-block;border-bottom:1.2px solid rgba(15,92,85,.45);line-height:1.25;margin:0 .14em .1em 0;padding:0 1px}
.dl .fwm{color:#8a6a3a;font-weight:400}
.qq{border-radius:3px}
.qf{background:#ffd76a}.qn{background:#c9dcff}.qs{background:#ffc9c2}.qg{background:#e3c8ff}.qd{background:#ffb877}
.qt{font-size:6.3pt;color:#7a1f1f;vertical-align:super;line-height:0;margin-left:1px;font-weight:700}
.qkey{display:inline-block;border-radius:3px;padding:0 5px;font-size:8.5pt;font-weight:600;min-width:14px}
.qn.qkey{background:#c9dcff}
div.qn{background:#fff4d6;border-radius:5px;padding:2px 7px;margin-top:4px;font-size:8.3pt;color:#5a3a10}
.vn{background:#f1ecff;border-radius:5px;padding:2px 7px;margin-top:4px;font-size:8.3pt}
.nm{margin-top:4px;font-size:8.2pt;color:#4a3420;line-height:1.5}
.nm b{color:#7a1f1f}
.nn{display:inline-block;background:#f3e3bf;color:#7a1f1f;border-radius:7px;padding:0 4px;font-size:7pt;font-weight:700}
.tip{margin-top:3px;font-size:8.2pt;color:#5a4630}
.rf .vt{color:#6b4a1a}
"""

FOOT = ('<div style="width:100%%;font-size:7.5pt;color:#8a6a3a;text-align:center;font-family:sans-serif">'
        'Śrī Viṣṇu Sahasranāmam · %s style · review copy for Swamy · <span class="pageNumber"></span> / <span class="totalPages"></span></div>')


def serve():
    h = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(ROOT))
    h.func.log_message = lambda *a: None
    s = socketserver.TCPServer(('127.0.0.1', 0), h)
    threading.Thread(target=s.serve_forever, daemon=True).start()
    return s


def main():
    srv = serve()
    port = srv.server_address[1]
    css = CSS.replace('%(f)s', FONTS.as_uri()).replace('%%', '%')
    with sync_playwright() as p:
        b = p.chromium.launch()
        app = b.new_page()
        app.route('**/*', lambda r: r.continue_() if r.request.url.startswith('http://127.0.0.1') else r.abort())
        app.goto('http://127.0.0.1:%d/index-dev.html' % port)
        app.wait_for_timeout(1500)
        app.evaluate('d=>{window.REVDATE=d}', datetime.date.today().strftime('%d %b %Y'))
        app.add_script_tag(path=str(ROOT / 'tools' / 'review' / 'review_build.js'))
        body = app.evaluate('s=>PDFR(s)', STYLE)
        html = ('<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Vishnu Sahasranamam review</title>'
                '<style>%s</style></head><body>%s</body></html>' % (css, body))
        tmp = pathlib.Path('/tmp/sg_review.html')
        tmp.write_text(html, encoding='utf-8')
        doc = b.new_page()
        doc.goto(tmp.as_uri())
        doc.wait_for_timeout(800)
        out = OUT / ('sahasranamam-%s-review.pdf' % STYLE)
        doc.pdf(path=str(out), format='A4', print_background=True, display_header_footer=True,
                header_template='<div></div>', footer_template=FOOT % NAMES.get(STYLE, STYLE),
                margin={'top': '12mm', 'bottom': '14mm', 'left': '12mm', 'right': '12mm'})
        print(out, out.stat().st_size // 1024, 'KB')
        b.close()
    srv.shutdown()


if __name__ == '__main__':
    main()
