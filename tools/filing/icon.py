"""Candidate WeChat mini-game icon (512x512 and 144x144) cropped from the knight on the 1920x1080 cover."""
from pathlib import Path
from PIL import Image
root=Path(__file__).resolve().parents[2]; out=root/'docs/申报材料'
im=Image.open(root/'covers/cover-1920x1080.png').convert('RGB').crop((280,320,760,800))
im.resize((512,512),Image.LANCZOS).save(out/'图标-512.png'); im.resize((144,144),Image.LANCZOS).save(out/'图标-144.png')
