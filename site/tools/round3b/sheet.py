import sys, io, pathlib, urllib.request
from PIL import Image, ImageDraw, ImageFont
rows=[l.strip().split('|') for l in open('cands.txt') if l.strip() and not l.startswith('#')]
start=int(sys.argv[1]) if len(sys.argv)>1 else 0
rows=list(enumerate(rows))[start:]
th=pathlib.Path('thumbs'); th.mkdir(exist_ok=True)
font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',15)
tw,thh=300,200; cols=6
sh=Image.new('RGB',(cols*tw,((len(rows)+cols-1)//cols)*(thh+20)),'white'); d=ImageDraw.Draw(sh)
for j,(i,(s,uid,key,name,user)) in enumerate(rows):
    f=th/f'{uid}.jpg'
    if not f.exists():
        url=f'https://images.unsplash.com/photo-{key}?w=400&q=70&fm=jpg'
        f.write_bytes(urllib.request.urlopen(url,timeout=30).read())
    im=Image.open(f).convert('RGB'); im.thumbnail((tw-4,thh-4))
    x=(j%cols)*tw; y=(j//cols)*(thh+20); sh.paste(im,(x+2,y+2)); d.text((x+3,y+thh),f'{i} {s} {uid}',fill='black',font=font)
sh.save('/tmp/cand_sheet.jpg',quality=80); print(sh.size,len(rows))
