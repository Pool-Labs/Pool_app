"""Drippy's face as two maps in the mockup's 1254 px space: colour (RGBA) and height (sockets sunk in, mouth raised).
Expressions are parameter sets; draw() renders one at 2x and downsamples."""
import numpy as np, json, sys
from PIL import Image, ImageDraw
from scipy import ndimage as ndi
S = 2; N = 1254 * S
CREAM = (244, 233, 221); PUPIL = (17, 24, 72)
BASE = {  # the mockup's smug face
 'L': dict(c=(632, 527), r=(78, 70), lid=((552, 527), (712, 517)), pupil=(-48, 12, 34)),
 'R': dict(c=(868, 486), r=(80, 62), lid=((786, 498), (950, 459)), pupil=(-54, 10, 31)),
 'mouth': dict(kind='smirk', p0=(796, 626), p1=(884, 588), bend=14, w=15),
}
def poly_eye(e, open_=1.0):
    (cx, cy), (rx, ry) = e['c'], e['r']
    (x0, y0), (x1, y1) = e['lid']
    pts = []
    for a in np.linspace(0, 2 * np.pi, 400):
        x, y = cx + rx * np.cos(a), cy + ry * np.sin(a)
        ly = y0 + (y1 - y0) * (x - x0) / (x1 - x0)
        ly = ly + (1 - open_) * ((cy + ry) - ly)          # closing: the lid comes down
        pts.append((x, max(y, ly) if open_ < 1.5 else y))
    return [(x * S, y * S) for x, y in pts]
def capsule_arc(d, p0, p1, bend, w, fill):
    p0, p1 = np.array(p0, float), np.array(p1, float); mid = (p0 + p1) / 2; t = p1 - p0
    nrm = np.array([t[1], -t[0]]) / np.linalg.norm(t)   # points "down" for a smile drawn left to right
    pts = [p0 + (p1 - p0) * s + nrm * bend * 4 * s * (1 - s) * -1 for s in np.linspace(0, 1, 400)]
    for p in pts: d.ellipse([(p[0] - w / 2) * S, (p[1] - w / 2) * S, (p[0] + w / 2) * S, (p[1] + w / 2) * S], fill=fill)
def draw(ex):
    col = Image.new('RGBA', (N, N), (0, 0, 0, 0)); hgt = Image.new('L', (N, N), 128)
    dc, dh = ImageDraw.Draw(col), ImageDraw.Draw(hgt)
    for k in ('L', 'R'):
        e = json.loads(json.dumps(BASE[k])); e.update(ex.get(k, {}))
        if e.get('closed'):     # happy closed eye: a curved raised line, like ^
            (cx, cy), (rx, ry) = e['c'], e['r']
            dy = e.get('dy', 0); a = (cx - rx * .8, cy + ry * .25 + dy); b = (cx + rx * .8, cy + ry * .25 + dy + e.get('tilt', 0)); cb = e.get('cb', -ry * .55)
            capsule_arc(dc, a, b, cb, e.get('lw', 9), PUPIL + (255,)); capsule_arc(dh, a, b, cb, e.get('lw', 9) + 4, 70)
            continue
        poly = poly_eye(e, e.get('open', 1.0))
        dc.polygon(poly, fill=CREAM + (255,)); dh.polygon(poly, fill=40)
        m = Image.new('L', (N, N), 0); ImageDraw.Draw(m).polygon(poly, fill=255)
        px, py, pr = e['pupil']; (cx, cy) = e['c']
        pup = Image.new('L', (N, N), 0); ImageDraw.Draw(pup).ellipse([(cx + px - pr) * S, (cy + py - pr) * S, (cx + px + pr) * S, (cy + py + pr) * S], fill=255)
        pup = Image.fromarray((np.array(pup) & np.array(m)).astype(np.uint8))
        col.paste(Image.new('RGBA', (N, N), PUPIL + (255,)), (0, 0), pup)
    mo = dict(BASE['mouth']); mo.update(ex.get('mouth', {}))
    if mo['kind'] == 'o':
        (x, y), rr = mo['c'], mo['r']
        dc.ellipse([(x - rr[0]) * S, (y - rr[1]) * S, (x + rr[0]) * S, (y + rr[1]) * S], fill=PUPIL + (255,)); dh.ellipse([(x - rr[0]) * S, (y - rr[1]) * S, (x + rr[0]) * S, (y + rr[1]) * S], fill=60)
    elif mo['kind'] == 'grin':
        p0, p1 = np.array(mo['p0'], float), np.array(mo['p1'], float); dv = p1 - p0; nrm = np.array([-dv[1], dv[0]]) / np.linalg.norm(dv)
        arc = lambda bd: [tuple((p0 + dv * t + nrm * bd * 4 * t * (1 - t) * -1) * S) for t in np.linspace(0, 1, 80)]
        poly = arc(mo['bend'] * .3) + arc(mo['bend'])[::-1]
        dc.polygon(poly, fill=(11, 18, 60, 255)); dh.polygon(poly, fill=55)
        capsule_arc(dc, mo['p0'], mo['p1'], mo['bend'], mo['w'], CREAM + (255,)); capsule_arc(dh, mo['p0'], mo['p1'], mo['bend'], mo['w'], 215)
    else:
        capsule_arc(dc, mo['p0'], mo['p1'], mo['bend'], mo['w'], CREAM + (255,)); capsule_arc(dh, mo['p0'], mo['p1'], mo['bend'], mo['w'], 215)
    h = np.array(hgt).astype(float); h = ndi.gaussian_filter(h, 2.2 * S)
    col = col.resize((1254, 1254), Image.LANCZOS); hgt = Image.fromarray(np.clip(h, 0, 255).astype(np.uint8)).resize((1254, 1254), Image.LANCZOS)
    return col, hgt
EXPR = {
 'smug':      {},
 'look':      {'L': {'pupil': (26, 12, 34)}, 'R': {'pupil': (32, 8, 31)}},
 'alert':     {'L': {'c': (630, 522), 'r': (80, 50), 'lid': ((540, 400), (720, 400)), 'pupil': (2, 0, 27)}, 'R': {'c': (868, 486), 'r': (86, 56), 'lid': ((770, 380), (960, 380)), 'pupil': (0, 0, 29)},
               'mouth': {'p0': (812, 632), 'p1': (870, 622), 'bend': -16, 'w': 13}},
 'happy':     {'L': {'closed': True, 'dy': -14, 'lw': 13}, 'R': {'closed': True, 'tilt': -12, 'dy': -18, 'lw': 13}, 'mouth': {'kind': 'grin', 'p0': (772, 606), 'p1': (902, 578), 'bend': 42, 'w': 17}},
 'paid':      {'L': {'lid': ((552, 506), (712, 500)), 'pupil': (-12, 2, 30)}, 'R': {'lid': ((786, 482), (950, 446)), 'pupil': (-18, 0, 27)}, 'mouth': {'p0': (790, 630), 'p1': (892, 584), 'bend': 18, 'w': 15}},
 'blink':     {'L': {'closed': True, 'cb': 6, 'dy': -12, 'tilt': -6}, 'R': {'closed': True, 'cb': 6, 'dy': -14, 'tilt': -26}},
}
if __name__ == '__main__':
    for name in (sys.argv[1:] or EXPR):
        c, h = draw(EXPR[name]); c.save(f'face_{name}.png'); h.save(f'face_{name}_h.png')
    print('faces', sys.argv[1:] or list(EXPR))
