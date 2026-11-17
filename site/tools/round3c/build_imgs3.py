"""Round 3 redo images: download each chosen Unsplash photo (images.unsplash.com, 1280 px), save it 640 px wide as webp.
Q1 and Q2 stay as shot; Q3 is converted to black and white with a soft film curve and fine grain. Writes credits.json."""
import json, pathlib, urllib.request, concurrent.futures as cf
import numpy as np
from PIL import Image
from sets3 import NEW
rows = {l.split('|')[1]: l.strip().split('|') for l in open('cands.txt') if '|' in l and not l.startswith('#')}
RAW, OUT = pathlib.Path('raw'), pathlib.Path('img')

def fetch(uid):
    f = RAW / f'{uid}.jpg'
    if not f.exists():
        url = f'https://images.unsplash.com/photo-{rows[uid][2]}?w=1280&q=85&fm=jpg'
        f.write_bytes(urllib.request.urlopen(url, timeout=60).read())
    return f

def bw(im):
    a = np.asarray(im).astype(np.float32) / 255
    y = a @ np.array([.2126, .7152, .0722], np.float32)
    y = np.clip((y - .03) / .94, 0, 1)
    y = y + .18 * (y - .5) * (1 - np.abs(2 * y - 1))          # gentle S-curve
    rng = np.random.default_rng(7)
    y = np.clip(y + rng.normal(0, .022, y.shape).astype(np.float32), 0, 1)
    return Image.fromarray((y * 255 + .5).astype(np.uint8), 'L').convert('RGB')

def make(uid, mode):
    im = Image.open(fetch(uid)).convert('RGB')
    w, h = im.size
    im = im.resize((640, round(640 * h / w)), Image.LANCZOS)
    if mode == 'bw': im = bw(im)
    name = ('bw-' if mode == 'bw' else 'u-') + uid + '.webp'
    im.save(OUT / name, 'WEBP', quality=80, method=6)
    return name

jobs = [(u, mode) for s, _, mode in NEW.values() for u, _ in s]
with cf.ThreadPoolExecutor(8) as ex: list(ex.map(lambda j: fetch(j[0]), jobs))
index = {f'{u}|{m}': make(u, m) for u, m in jobs}
credits = {u: {'name': rows[u][3], 'user': rows[u][4], 'photo': f'https://unsplash.com/photos/{u}'} for u, _ in jobs}
json.dump(index, open(OUT / 'index.json', 'w'), indent=1)
json.dump(credits, open('credits.json', 'w'), indent=1, ensure_ascii=False)
print(len(index), 'images', sum(f.stat().st_size for f in OUT.glob('*.webp')) // 1024, 'KB')
