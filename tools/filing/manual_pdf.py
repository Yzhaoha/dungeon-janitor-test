"""User manual for the software copyright filing: tools/filing/manual.md -> OUT_DIR/manual.html
(screenshots from OUT_DIR/shots/*.jpg). Print with print_pdf.js; the header carries name, version, page."""
import html, re, sys
from pathlib import Path
out=Path(sys.argv[1]); md=(Path(__file__).parent/'manual.md').read_text().splitlines()
def inline(t): return re.sub(r'\*\*(.+?)\*\*',r'<b>\1</b>',html.escape(t))
body=[];i=0
while i<len(md):
    l=md[i]
    if l.startswith('!['):
        alt,src=re.match(r'!\[(.*)\]\((.*)\)',l).groups();body.append(f'<figure><img src="{src}"><figcaption>图：{html.escape(alt)}</figcaption></figure>')
    elif l.startswith('|'):
        rows=[]
        while i<len(md) and md[i].startswith('|'):
            if not set(md[i])<=set('|-'):rows.append([c.strip() for c in md[i].strip('|').split('|')])
            i+=1
        body.append('<table>'+''.join('<tr>'+''.join(f'<{"th" if k==0 else "td"}>{inline(c)}</{"th" if k==0 else "td"}>' for c in r)+'</tr>' for k,r in enumerate(rows))+'</table>');continue
    elif l.startswith('### '):body.append(f'<h3>{inline(l[4:])}</h3>')
    elif l.startswith('## '):body.append(f'<h2>{inline(l[3:])}</h2>')
    elif l.startswith('# '):body.append(f'<h1>{inline(l[2:])}</h1>')
    elif re.match(r'^(- |\d+\. )',l):body.append(f'<p class="li">{inline(l)}</p>')
    elif l.strip():body.append(f'<p>{inline(l)}</p>')
    i+=1
css="""@page{size:A4;margin:20mm 18mm 16mm}body{font:10.5pt/1.75 'WenQuanYi Zen Hei',sans-serif;color:#000}
h1{font-size:18pt;text-align:center;margin:0 0 6mm}h2{font-size:14pt;margin:5mm 0 2mm}h3{font-size:12pt;margin:3mm 0 1mm}
p{margin:0 0 1.2mm}p.li{padding-left:2em;text-indent:-1.2em}figure{margin:2mm 0 3mm;text-align:center;page-break-inside:avoid}
img{width:150mm}figcaption{font-size:9pt}table{border-collapse:collapse;margin:2mm 0}td,th{border:.6pt solid #000;padding:1mm 3mm}"""
(out/'manual.html').write_text(f'<!doctype html><meta charset="utf-8"><title>药水骑士游戏软件 V1.0 用户操作手册</title><style>{css}</style>'+'\n'.join(body))
