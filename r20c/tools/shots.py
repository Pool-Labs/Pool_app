"""Quick stills of R20c's states: python3 r20c/tools/shots.py OUT.png [h=664] name=link[|js]..."""
import sys, io
from playwright.sync_api import sync_playwright
from PIL import Image, ImageDraw
a = sys.argv[1:]; H = 844; L = []
for x in a[1:]:
    if x.startswith('h='): H = int(x[2:])
    else: n, q = x.split('=', 1); L.append((n, q))
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox']); ims = []
    for n, q in L:
        q, *js = q.split('|'); pg = b.new_page(viewport=dict(width=390, height=H), device_scale_factor=2, has_touch=True, is_mobile=True)
        er = []; pg.on('pageerror', lambda e: er.append(str(e)[:160])); pg.goto('http://localhost:8765/r20c/?' + q); pg.wait_for_timeout(3200)
        for j in js:
            if j.isdigit(): pg.wait_for_timeout(int(j))
            else: pg.evaluate(j); pg.wait_for_timeout(1100)
        ims.append((n, Image.open(io.BytesIO(pg.screenshot())).convert('RGB').resize((312, int(312 * H / 390))))); print(n, er); pg.close()
W = 320; o = Image.new('RGB', (W * len(ims), ims[0][1].height + 16), 'white'); d = ImageDraw.Draw(o)
for i, (n, im) in enumerate(ims): o.paste(im, (i * W, 16)); d.text((i * W, 2), n, fill='black')
o.save(a[0])
