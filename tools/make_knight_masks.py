"""Region masks that let the game dress the knight piece by piece -> img/knight-masks.webp

All knight pictures share one pose, so the look of one part can be taken from any set's picture. Every pixel belongs to one
gear slot; the seven soft masks of a pose add up to 1. Atlas: 7 columns (SLOTS order below) x 2 rows (standing, striking), 256 px tiles.
Coordinates below are on the 512 px pictures. The ring's region is everything left over: the horse's armour and cloth.
usage (repo root): python3 tools/make_knight_masks.py [preview.png]
"""
import sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

IMG = Path(__file__).resolve().parents[1] / 'img'
SLOTS = ['hat', 'top', 'glv', 'pnt', 'sho', 'rng', 'amu']   # helmet, torso, hands, leg, feet and hooves, horse, cape
# later entries win where they overlap
IDLE = [
    ('amu', [(0, 190), (142, 196), (150, 222), (175, 236), (205, 262), (236, 236), (248, 250), (234, 296), (232, 322), (228, 352), (196, 356), (190, 318), (160, 308), (125, 320), (100, 342), (55, 382), (0, 382)]),
    ('top', [(126, 194), (160, 206), (188, 192), (196, 164), (236, 203), (268, 218), (290, 224), (318, 218), (336, 205), (336, 252), (322, 256), (283, 252), (284, 298), (240, 300), (196, 296), (234, 292), (248, 250), (236, 236), (205, 262), (175, 236), (150, 222), (130, 216)]),
    ('pnt', [(192, 290), (240, 297), (292, 297), (291, 330), (272, 360), (230, 364), (229, 328), (192, 322)]),
    ('sho', [(235, 353), (262, 351), (287, 374), (284, 392), (236, 392)]),
    ('sho', [(95, 438), (445, 438), (445, 511), (95, 511)]),
    ('glv', [(112, 112), (180, 112), (194, 160), (188, 192), (160, 207), (126, 196), (118, 160)]),
    ('glv', [(282, 250), (322, 250), (324, 292), (284, 296)]),
    ('hat', [(198, 122), (222, 108), (250, 90), (285, 74), (345, 70), (345, 150), (326, 186), (318, 221), (290, 225), (268, 218), (236, 204), (204, 184), (197, 150)]),
]
STRIKE = [
    ('amu', [(0, 100), (165, 108), (180, 125), (182, 165), (180, 178), (168, 192), (164, 240), (160, 272), (148, 284), (118, 286), (62, 346), (0, 346)]),
    ('top', [(154, 196), (156, 160), (182, 160), (218, 185), (235, 200), (262, 205), (276, 200), (278, 246), (245, 212), (205, 222), (218, 262), (205, 274), (164, 254)]),
    ('pnt', [(152, 246), (218, 262), (238, 292), (238, 352), (198, 354), (190, 312), (152, 302)]),
    ('sho', [(202, 352), (232, 349), (251, 372), (249, 383), (202, 382)]),
    ('sho', [(75, 428), (250, 428), (250, 511), (75, 511)]),
    ('sho', [(392, 246), (436, 200), (511, 236), (511, 342), (392, 342)]),
    ('glv', [(203, 222), (245, 211), (273, 246), (277, 292), (238, 294), (217, 262)]),
    ('glv', [(270, 170), (303, 170), (303, 201), (270, 201)]),
    ('hat', [(172, 78), (293, 72), (292, 130), (298, 150), (282, 172), (270, 178), (262, 206), (235, 201), (218, 186), (182, 166), (174, 122)]),
]


def masks(polys):
    lab = Image.new('L', (512, 512), SLOTS.index('rng'))
    d = ImageDraw.Draw(lab)
    for s, p in polys:
        d.polygon(p, fill=SLOTS.index(s))
    lab = np.array(lab)
    m = [np.array(Image.fromarray(((lab == i) * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(2.2)).resize((256, 256), Image.BOX), float) for i in range(7)]
    t = sum(m)
    return [x / t for x in m]


rows = [masks(IDLE), masks(STRIKE)]
atlas = np.zeros((512, 7 * 256, 4), 'uint8')
atlas[:, :, :3] = 255
for r, ms in enumerate(rows):
    for c, m in enumerate(ms):
        atlas[r * 256:(r + 1) * 256, c * 256:(c + 1) * 256, 3] = np.round(m * 255)
Image.fromarray(atlas).save(IMG / 'knight-masks.webp', lossless=True, method=6)
print('knight-masks.webp', (IMG / 'knight-masks.webp').stat().st_size)

if len(sys.argv) > 1:   # try some mixtures
    def pic(q, a):
        n = 'knight-0' if q < 0 else f'knight-set{q}'
        x = np.array(Image.open(IMG / f"{n}{'-attack' if a else ''}.webp").convert('RGBA'), float) / 255
        x[:, :, :3] *= x[:, :, 3:]
        return x
    mixes = [[0, -1, -1, -1, -1, -1, -1], [-1, 1, -1, -1, -1, -1, -1], [-1, -1, 2, -1, -1, -1, -1], [-1, -1, -1, 4, -1, -1, -1], [-1, -1, -1, -1, 1, -1, -1], [-1, -1, -1, -1, -1, 3, -1], [-1, -1, -1, -1, -1, -1, 2],
             [3, 1, 4, 2, 0, 5, 1], [5, 0, 1, 1, 3, 4, 2], [1, 1, 1, 2, 2, 2, 2]]
    out = Image.new('RGB', (5 * 330, 4 * 330), (60, 52, 70))
    for i, mx in enumerate(mixes):
        for a in (0, 1):
            acc = np.zeros((512, 512, 4))
            for s in range(7):
                k = np.array(Image.fromarray((rows[a][s] * 255).astype('uint8')).resize((512, 512), Image.BILINEAR), float) / 255
                acc += pic(mx[s], a) * k[:, :, None]
            al = np.clip(acc[:, :, 3:], 1e-6, 1)
            im = Image.fromarray((np.clip(np.concatenate([acc[:, :, :3] / al, al], 2), 0, 1) * 255).astype('uint8')).resize((330, 330), Image.LANCZOS)
            out.paste(im, ((i % 5) * 330, (i // 5) * 660 + a * 330), im)
    out.save(sys.argv[1])
