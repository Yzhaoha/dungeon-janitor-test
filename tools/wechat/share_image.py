"""Make the WeChat share card wechat/share.jpg (500x400, 5:4) from the 1920x1080 cover:
the knight, potions and dragon below a Chinese title, over a blurred copy of the cover."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter, ImageFont
root=Path(__file__).resolve().parents[2]
cover=Image.open(root/'covers/cover-1920x1080.png').convert('RGB')
card=cover.resize((711,400)).crop((105,0,605,400)).filter(ImageFilter.GaussianBlur(10))
card=Image.blend(card,Image.new('RGB',card.size,(20,12,28)),0.45)
scene=cover.crop((290,300,1650,1080)).resize((500,287),Image.LANCZOS)
card.paste(scene,(0,113))
fade=Image.linear_gradient('L').resize((500,30)).rotate(180)
card.paste(Image.new('RGB',(500,30),(36,22,40)),(0,113),fade.point(lambda v:v*0.8))
font=next((ImageFont.truetype(f,64) for f in ['/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc','/usr/share/fonts/wqy-zenhei/wqy-zenhei.ttc'] if Path(f).exists()),None)
d=ImageDraw.Draw(card)
d.text((250,62),'药水骑士',font=font,fill=(255,214,96),anchor='mm',stroke_width=5,stroke_fill=(42,22,30))
card.save(root/'wechat/share.jpg',quality=86)
print('wechat/share.jpg',(root/'wechat/share.jpg').stat().st_size,'bytes')
