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
