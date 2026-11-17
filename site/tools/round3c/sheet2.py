import sys, pathlib, urllib.request, concurrent.futures as cf
from PIL import Image, ImageDraw, ImageFont
rows = [l.rstrip('\n').split('|') for l in open(sys.argv[1]) if '|' in l]
a, b = int(sys.argv[2]), int(sys.argv[3]); sub = list(enumerate(rows))[a:b]
def get(r):
    f = pathlib.Path('thumbs') / f'{r[1]}.jpg'
    if not f.exists():
        try: f.write_bytes(urllib.request.urlopen(f'https://images.unsplash.com/photo-{r[2]}?w=400&q=70&fm=jpg', timeout=40).read())
        except Exception: Image.new('RGB', (40, 30), 'grey').save(f, 'JPEG')
    return f
with cf.ThreadPoolExecutor(10) as ex: files = list(ex.map(lambda x: get(x[1]), sub))
font = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 15)
tw, th, cols = 300, 200, 6
sh = Image.new('RGB', (cols * tw, ((len(sub) + cols - 1) // cols) * (th + 20)), 'white'); d = ImageDraw.Draw(sh)
for j, ((i, r), f) in enumerate(zip(sub, files)):
    im = Image.open(f).convert('RGB'); im.thumbnail((tw - 4, th - 4))
    x, y = (j % cols) * tw, (j // cols) * (th + 20); sh.paste(im, (x + 2, y + 2)); d.text((x + 3, y + th), f'{i} {r[0]}', fill='black', font=font)
sh.save('/tmp/sheet.jpg', quality=78); print(sh.size, len(sub))
