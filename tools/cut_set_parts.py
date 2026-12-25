"""Cut the four ChatGPT set-part sheets (branch art/chatgpt-raw, list numbers 12-15 and 24-25) into img/ui2/sp<set>-<part>.webp.

usage (repo root): python3 tools/cut_set_parts.py FOLDER     (holding any of the ui-set-parts-*.png)
Pieces spill over the 384x512 cells, so each is found as a connected shape, cut by its own outline and centred in a square.
"""
import sys
from collections import deque
from pathlib import Path
import numpy as np
from PIL import Image

OUT = Path(__file__).resolve().parents[1] / 'img/ui2'
SETS = ['crypt', 'frost', 'lava', 'demon', 'dragon', 'blood']
PARTS = ['helm', 'body', 'glove', 'legs', 'boots', 'ring', 'amulet']
SIZE, SOLID, S = 160, 40, 4


def labels(mask):
    """8-connected components, on a grid S times smaller than the picture."""
    lab, n = np.zeros(mask.shape, int), 0
    for y, x in zip(*np.nonzero(mask)):
        if lab[y, x]:
            continue
        n += 1
        lab[y, x] = n
        q = deque([(y, x)])
        while q:
            cy, cx = q.popleft()
            for ny in range(max(0, cy - 1), min(mask.shape[0], cy + 2)):
                for nx in range(max(0, cx - 1), min(mask.shape[1], cx + 2)):
                    if mask[ny, nx] and not lab[ny, nx]:
                        lab[ny, nx] = n
                        q.append((ny, nx))
    return lab, n


for si, name in enumerate(SETS):
    if not (Path(sys.argv[1]) / f'ui-set-parts-{name}.png').exists():
        continue
    im = np.array(Image.open(Path(sys.argv[1]) / f'ui-set-parts-{name}.png').convert('RGBA'))
    H, W = im.shape[:2]
    small = (im[:, :, 3] > SOLID).reshape(H // S, S, W // S, S).any(axis=(1, 3))
    lab, n = labels(small)
    # every shape belongs to the cell its centre is in (a pair of gloves is two shapes in one cell)
    cell = np.full(n + 1, -1)
    for i in range(1, n + 1):
        ys, xs = np.nonzero(lab == i)
        if len(ys) >= 6:
            cell[i] = int(ys.mean() * S // (H // 2)) * 4 + int(xs.mean() * S // (W // 4))
    owner = np.kron(cell[lab], np.ones((S, S), int))
    print(name, 'shapes', (cell >= 0).sum(), 'in the empty cell', (cell == 7).sum())
    for pi, part in enumerate(PARTS):
        p = im.copy()
        p[owner != pi] = 0
        ys, xs = np.nonzero(p[:, :, 3] > SOLID)
        y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
        p = p[y0:y1, x0:x1]
        if (name, part) == ('frost', 'amulet'):   # the chain is cut flat at the top: fade it out
            f = np.clip(np.arange(len(p)) / (len(p) * 0.16), 0, 1)
            p[:, :, 3] = (p[:, :, 3] * f[:, None]).astype('uint8')
        side = int(max(p.shape[:2]) * 1.04)
        sq = Image.new('RGBA', (side, side))
        sq.paste(Image.fromarray(p), ((side - p.shape[1]) // 2, (side - p.shape[0]) // 2))
        sq.resize((SIZE, SIZE), Image.LANCZOS).save(OUT / f'sp{si}-{part}.webp', quality=86, method=6)
        print('  ', part, x0, y0, x1, y1)
