"""Source-code deposit for the software copyright filing: the WeChat mini-game code
(entry, runtime, platform, game), blank lines dropped, long lines wrapped, 50 lines a page,
the first 30 and last 30 pages, each headed with the software name, version and page number.
usage (repo root): python3 tools/filing/code_pdf.py OUT_DIR   -> OUT_DIR/source.html (print with print_pdf.js)"""
import html, sys, unicodedata
from pathlib import Path
NAME='药水骑士游戏软件 V1.0'; PER=50; WIDTH=96
root=Path(__file__).resolve().parents[2]; out=Path(sys.argv[1]); out.mkdir(parents=True,exist_ok=True)
files=['wechat/game.js','wechat/runtime.js','wechat/platform.js','wechat/adconfig.js','wechat/original.js']
def cols(ch): return 2 if unicodedata.east_asian_width(ch) in 'WF' else 1
def wrap(line):
    parts=[];cur='';w=0
    for ch in line.replace('\t','  '):
        if w+cols(ch)>WIDTH: parts.append(cur);cur='    ';w=4
        cur+=ch;w+=cols(ch)
    return parts+[cur]
lines=[]
for f in files:
    lines.append('// ==== '+f.split('/')[-1]+' ====')
    for raw in (root/f).read_text().splitlines():
        if raw.strip(): lines+=wrap(raw.rstrip())
pages=[lines[i:i+PER] for i in range(0,len(lines),PER)]
total=len(pages)
if total>60: pages=pages[:30]+pages[-30:]
css="""@page{size:A4;margin:12mm 14mm}body{margin:0;font-family:'WenQuanYi Zen Hei Mono',monospace}
.pg{page-break-after:always;height:270mm;overflow:hidden}.pg:last-child{page-break-after:auto}
.hd{display:flex;justify-content:space-between;font-size:9pt;border-bottom:.6pt solid #000;padding-bottom:1.5mm;margin-bottom:2mm}
pre{margin:0;font:7.6pt/4.95mm 'WenQuanYi Zen Hei Mono',monospace;white-space:pre}"""
body=''.join(f'<div class="pg"><div class="hd"><span>{NAME}</span><span>第 {i+1} 页 共 {len(pages)} 页</span></div><pre>'+'\n'.join(html.escape(l) for l in pg)+'</pre></div>' for i,pg in enumerate(pages))
(out/'source.html').write_text(f'<!doctype html><meta charset="utf-8"><title>{NAME} 源程序</title><style>{css}</style>{body}')
print('code lines',len(lines),'pages',total,'submitted',len(pages))
