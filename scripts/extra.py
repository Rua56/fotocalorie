import glob, os
from PIL import Image, ImageEnhance, ImageFilter, ImageDraw
os.makedirs('extra', exist_ok=True)
p = sorted(glob.glob('pss/test/pizza/*.jpg'))[3]; s = sorted(glob.glob('pss/test/steak/*.jpg'))[3]
ImageEnhance.Brightness(Image.open(p).convert('RGB')).enhance(0.25).save('extra/scura.jpg', quality=80)
Image.open(s).convert('RGB').filter(ImageFilter.GaussianBlur(6)).save('extra/mossa.jpg', quality=80)
nf = Image.new('RGB', (512, 384), (235, 235, 240)); d = ImageDraw.Draw(nf)
for i in range(8): d.rectangle([30, 30 + i*42, 480, 58 + i*42], fill=(60 + i*20, 80, 120))
d.text((40, 350), "Fattura n. 123 - totale 45,00", fill=(0, 0, 0)); nf.save('extra/non-cibo.jpg', quality=80)
