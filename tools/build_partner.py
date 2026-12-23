"""The public demo page (main branch, dungeon-janitor-test Pages site), built from ui-test/moon.html.

usage (repo root): python3 tools/build_partner.py OUT.html
The demo has no ads, so the "watch an ad" buttons give their reward straight away, without ad marks and with the
same caps as the GameMonetize package (gm_rewards). Only main's ui-test/moon.html is this output; the branch keeps
the normal source, which the platform packages are built from.
"""
import re, sys
from pathlib import Path
from build_platform import ROOT, gm_rewards, sub


def partner(html):
    html = sub(html, '<div id="adfake"></div>', '')
    html = re.sub(r'#adfake\{[^}]*\}', '', html)
    for old in ('<button id="bAdd">🧪<i class="ad">📺</i></button>', '<button id="bHint">💡<i class="ad">📺</i></button>'):
        html = sub(html, old, old.replace('<i class="ad">📺</i>', ''))
    for i in ('wnDbl', 'dailyDbl'):
        html = sub(html, '<button class="btn ad" id="%s">📺 ×2</button>' % i, '<button class="btn" id="%s">×2</button>' % i)
    for i in ('cardAgain', 'lsRevive'):
        html = sub(html, '<button class="btn ad" id="%s"' % i, '<button class="btn" id="%s"' % i)
    tag = '<script id="gamesrc" type="text/plain">'
    a = html.index(tag) + len(tag)
    b = html.index('</script>', a)
    s = html[a:b]
    s = sub(s, """    // test build: placeholder
    var f=$('adfake'); f.textContent=tl('adTest'); f.style.display='flex';
    setTimeout(function(){ f.style.display='none'; done(true); }, 1200); },""", "    done(true); },")
    s = re.sub(r"^\s*adTest:\[.*\],?\s*\n", '', s, count=1, flags=re.M)
    s = gm_rewards(s)
    out = html[:a] + s + html[b:]
    for bad in ('adTest', 'adfake', 'test build', 'class="ad"', 'btn ad"'):
        if bad in out:
            raise SystemExit('build_partner: left in the page: ' + bad)
    return out


if __name__ == '__main__':
    Path(sys.argv[1]).write_text(partner((ROOT / 'ui-test/moon.html').read_text(encoding='utf-8')), encoding='utf-8')
