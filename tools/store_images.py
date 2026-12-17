"""Icons and covers for platform listings, from covers/cover-1920x1080.png (made by tools/make_covers.js) -> store/.
icon-*: the knight, no text; cover-*: the title cover cropped/scaled to common listing sizes."""
from pathlib import Path
from PIL import Image
root = Path(__file__).resolve().parents[1]; out = root / 'store'; out.mkdir(exist_ok=True)
cover = Image.open(root / 'covers/cover-1920x1080.png').convert('RGB')
knight = cover.crop((120, 330, 720, 930))  # the knight on the painted cover (tools/make_covers.js)
for n in (512, 256):
    knight.resize((n, n), Image.LANCZOS).save(out / f'icon-{n}x{n}.png')
def fit(w, h):  # centre crop of the cover to w:h, then scale
    W, H = cover.size; r = w / h
    box = (int((W - H * r) / 2), 0, int((W + H * r) / 2), H) if W / H > r else (0, int((H - W / r) / 2), W, int((H + W / r) / 2))
    im = cover.crop(box).resize((w, h), Image.LANCZOS)
    im.save(out / f'cover-{w}x{h}.png') if w <= 512 else im.save(out / f'cover-{w}x{h}.jpg', quality=90)
for w, h in ((1920, 1080), (1280, 720), (512, 384), (512, 512)):
    fit(w, h)
Image.open(root / 'covers/cover-800x1200.png').convert('RGB').save(out / 'cover-800x1200.jpg', quality=90)
# screenshots from tools/store_assets.js: keep a JPEG copy small enough for upload forms
for p in sorted(out.glob('screenshot-*.png')):
    Image.open(p).convert('RGB').save(p.with_suffix('.jpg'), quality=90); p.unlink()
print(sorted(p.name for p in out.iterdir()))
# GameDistribution thumbnails (their guidelines: JPG; must 512x384, 512x512, 200x120; good to have 1280x720, 1280x550;
# no logo or text on the small ones, typography only on the large ones) -> store/gamedistribution/
gd = out / 'gamedistribution'; gd.mkdir(exist_ok=True)
art = Image.open(root / 'covers/cover-art-src.jpg').convert('RGB')  # the painted cover art, no title
def crop_to(img, w, h, fx=0.5, fy=0.6):
    W, H = img.size; r = w / h
    if W / H > r: cw, ch = int(H * r), H
    else: cw, ch = W, int(W / r)
    x = int((W - cw) * fx); y = int((H - ch) * fy)
    return img.crop((x, y, x + cw, y + ch)).resize((w, h), Image.LANCZOS)
for w, h in ((512, 384), (512, 512), (200, 120)):
    crop_to(art, w, h).save(gd / f'thumb-{w}x{h}.jpg', quality=92)
for w, h in ((1280, 720), (1280, 550)):
    crop_to(cover, w, h, fy=0.0).save(gd / f'thumb-{w}x{h}.jpg', quality=92)
print(sorted(p.name for p in gd.iterdir()))
