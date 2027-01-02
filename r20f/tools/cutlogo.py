"""cutlogo.py IN.png OUTDIR : the logo's own pieces, cut from the 600 px original in his pitch deck (RGBA). Nothing is redrawn: each piece is the
file's pixels. The one repair is under the liquids, where the pool's back rim and the money behind them were hidden (copied from beside them).
Together the pieces make the logo exactly."""
import sys, json, numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage as N
src, out = sys.argv[1], sys.argv[2]; im = Image.open(src).convert('RGBA'); P = np.array(im)
lab, n = N.label(P[..., 3] > 100); size = N.sum(np.ones_like(lab), lab, range(n + 1))
for i in range(1, n + 1):
    if size[i] < 200: P[lab == i] = 0
near = N.binary_dilation(np.isin(lab, [i for i in range(1, n + 1) if size[i] >= 200]), iterations=2); P[~near] = 0
def poly(pts, grow=3):
    m = Image.new('L', (600, 600)); ImageDraw.Draw(m).polygon([(x / 2, y / 2) for x, y in pts], fill=255)
    return np.array(m.filter(ImageFilter.MaxFilter(grow))) > 127
BC = poly([(530,243),(560,190),(585,140),(610,95),(645,54),(700,64),(777,95),(742,135),(707,185),(682,235),(658,302),(600,278)])
BR = poly([(838,326),(890,352),(952,382),(917,430),(882,480),(852,530),(834,568),(790,543),(720,508),(758,455),(795,395)])
BD = poly([(630,556),(638,508),(663,476),(690,472),(705,488),(697,515),(672,537)])
LQ = poly([(355,400),(360,378),(385,364),(420,370),(460,393),(500,428),(530,468),(546,505),(543,480),(533,420),(531,350),(538,300),(550,258),(618,286),(610,302),(598,352),(640,314),(668,276),(690,253),(725,240),(754,248),(769,275),(764,305),(737,337),(692,372),(652,412),(627,462),(612,512),(609,560),(613,600),(620,630),(638,613),(658,583),(685,562),(707,568),(712,590),(702,607),(682,620),(664,642),(645,672),(575,643),(528,702),(515,716),(498,714),(520,693),(533,660),(543,610),(538,570),(523,530),(498,495),(468,472),(428,457),(393,447),(363,427)], 9) & ~BC
# the liquids are pink and yellow with an ink line: nothing green or blue from behind them comes along
r_, g_, b_ = [P[..., i].astype(int) for i in range(3)]; warm = (r_ > 200) & LQ; warm = N.binary_opening(warm, iterations=1); LQ = LQ & N.binary_dilation(warm, iterations=4) & ((r_ > 120) | (r_ + g_ + b_ < 190) | N.binary_dilation(warm, iterations=1))
c2 = lambda pts: poly([(2 * (150 + x / 3.41), 2 * (245 + y / 3.41)) for x, y in pts]) # points read off a 3.41x view of the pool's mouth
ell = lambda x, y, rx, ry: [(x + rx * np.cos(t), y + ry * np.sin(t)) for t in np.linspace(0, 6.28, 60)]
PIECE = {'bill': c2([(138,432),(300,360),(478,432),(400,532),(340,536),(318,522),(300,500),(232,494),(232,474)]), 'front': c2([(470,262),(692,352),(645,428),(560,430),(505,458),(470,425),(385,402)]), 'coin': c2(ell(168, 324, 102, 68)), 'coin2': c2(ell(938, 392, 103, 82))}
HEAP = [('bill', 306, 308, 88, -6, 0), ('bill', 262, 319, 80, 8, 1), ('front', 319, 317, 66, 0, 1), ('coin', 290, 311, 50, 0, 0), ('bill', 268, 343, 70, 10, 1)]
FRONT = c2([(470,262),(692,352),(650,425),(706,470),(700,545),(510,545),(505,470),(470,450),(400,540),(200,540),(140,435),(300,362),(385,402)])
bodyc = lab == int(np.argmax(size[1:]) + 1)
parts = {}
def save(name, m):
    q = P.copy(); q[~m] = 0; ys, xs = np.where(q[..., 3] > 0); b = (int(xs.min()), int(ys.min()), int(xs.max()) + 1, int(ys.max()) + 1)
    Image.fromarray(q).crop(b).save('%s/%s.webp' % (out, name), quality=92, method=6); parts[name] = [b[0], b[1], b[2] - b[0], b[3] - b[1]]
def comp(x, y): return N.binary_dilation(lab == lab[y, x], iterations=2)
def inked(name, m, w, grow=0): # the colour inside the piece, and the logo's ink line around it again, even where a neighbour hid that line
    l2, k2 = N.label(m); big2 = np.isin(l2, [i for i in range(1, k2 + 1) if (l2 == i).sum() > 150]); m = N.binary_fill_holes(big2); q = P.copy(); q[~m] = 0; q[m, 3] = 255
    f = Image.fromarray(q).resize((2400, 2400), Image.BICUBIC); al = np.array(Image.fromarray(np.uint8(m) * 255).resize((2400, 2400), Image.BICUBIC).filter(ImageFilter.GaussianBlur(6))) > 127
    d2 = N.distance_transform_edt(~al); ink = np.zeros((2400, 2400, 4), np.uint8); ink[..., :3] = (4, 24, 52); ink[..., 3] = np.uint8(np.clip((w * 4 - d2) * 255, 0, 255)); ink = Image.fromarray(ink); ink.alpha_composite(f); q = np.array(ink.resize((600, 600), Image.LANCZOS))
    ys, xs = np.where(q[..., 3] > 3); b = (int(xs.min()), int(ys.min()), int(xs.max()) + 1, int(ys.max()) + 1); Image.fromarray(q).crop(b).save('%s/%s.webp' % (out, name), quality=92, method=6); parts[name] = [b[0], b[1], b[2] - b[0], b[3] - b[1]]
green = (g_ > r_ + 12) & (g_ > b_ + 12) & (g_ > 110)
save('billl', comp(200, 100)); save('coinr', comp(448, 80)); save('coinl', comp(128, 165)); inked('billc', BC & green, 4); inked('billr', BR & green, 4)
inked('liquid', LQ & warm & (r_ > 200) & (b_ < 225), 3.6) # its tip is hidden under billc in the logo, so the two always move as one (r20e.js, rise)
k = 0
for i in range(1, n + 1):
    if 200 <= size[i] < 1200:
        k += 1; save('d%d' % k, N.binary_dilation(lab == i, iterations=2))
save('d%d' % (k + 1), BD)
# the pool without what flies out of it
B = P.copy(); B[~N.binary_dilation(bodyc, iterations=2)] = 0; gone = N.binary_dilation(LQ | BC | BR | BD, iterations=4); above = np.zeros((600, 600), bool); above[:272] = True
B[gone & above] = 0
B[:263] = 0 # nothing of the pool itself is above its back rim
L0, R0 = 232, 440
# What the splash hid: (1) the back rim's three curves, fitted to where the rim shows on both sides, in its own colours;
# (2) the money, from whole bills and coins of his logo laid in the gap (nothing sliced), under the front bill that is really there.
def first(x, f, y0=262, y1=330):
    for y in range(y0, y1):
        if P[y, x, 3] > 128 and f(P[y, x].astype(int)): return y
dark = lambda q: q[:3].sum() < 170; light = lambda q: q[2] > 225 and 60 < q[0] < 110 and q[1] > 180; deep = lambda q: q[2] > 200 and q[0] < 60 and 130 < q[1] < 175
T0, T1, T2 = {}, {}, {}
for x in list(range(150, 236)) + list(range(432, 470)):
    a_, b_2 = first(x, dark), first(x, light); 
    if a_ and b_2 and b_2 > a_: T0[x], T1[x] = a_, b_2; c_ = first(x, deep, b_2 + 3)
    if a_ and b_2 and c_ and c_ - b_2 < 26: T2[x] = c_
def curve(T, lo=235, hi=432): # a smooth curve that meets the real rim on both sides
    xs = np.array(sorted(T)); ys = np.array([T[x] for x in xs]); w = np.where((xs > 205) | (xs > 400), 1., .6); f = np.polyfit((xs - 300) / 100., ys, 2, w=w); g = lambda x: np.polyval(f, (x - 300) / 100.)
    l, r = [x for x in xs if x <= lo][-9:], [x for x in xs if x >= hi][:9]; el, er = np.mean([T[x] - g(x) for x in l]), np.mean([T[x] - g(x) for x in r])
    return lambda x: g(x) + el + (er - el) * (x - lo) / (hi - lo)
f0, f1 = curve(T0), curve(T1); f2 = curve(T2) if max(T2) > 432 else None
LB, DB, INK = [tuple(int(v) for v in np.median([P[int(round(y)), x, :3] for x, y in pts], axis=0)) + (255,) for pts in ([(x, T1[x] + 7) for x in T1], [(x, T2[x] + 2) for x in T2], [(x, T0[x] + 2) for x in T0])]
Z = 4; big = Image.new('RGBA', (600 * Z, 600 * Z)); d = ImageDraw.Draw(big); X = np.arange(L0 - 1, R0 + 2.1, .5); print('joins', [(round(f(L0), 1), round(f(R0), 1)) for f in (f0, f1, f2)])
band = lambda f, g, col: d.polygon([(x * Z, f(x) * Z) for x in X] + [(x * Z, g(x) * Z) for x in X[::-1]], fill=col)
band(f0, lambda x: f1(x) + .6, INK); band(f1, lambda x: f2(x) - 3, LB); rim = np.array(big.resize((600, 600), Image.LANCZOS))
big = Image.new('RGBA', (600 * Z, 600 * Z)); d = ImageDraw.Draw(big); band(f1, lambda x: f2(x) + .4, LB); band(f2, lambda x: 303, DB); band(lambda x: 302, lambda x: 362, INK); under = np.array(big.resize((600, 600), Image.LANCZOS))
big = Image.new('RGBA', (600 * Z, 600 * Z))
def line(m, at, w): # the logo's ink line around a piece whose own line was cut off
    t = Image.new('L', big.size); t.paste(m.getchannel('A').point(lambda v: 255 if v > 127 else 0), at); a = N.distance_transform_edt(np.array(t) < 128); ink = Image.new('RGBA', big.size, INK); ink.putalpha(Image.fromarray(np.uint8(np.clip((w * Z - a) * 255, 0, 255)))); big.alpha_composite(ink)
for nm, cx, cy, w, rot, flip in HEAP:
    q = P.copy(); q[~(PIECE[nm] & ~N.binary_dilation(LQ, iterations=2))] = 0; m = Image.fromarray(q); m = m.crop(m.getbbox()); m = m.transpose(Image.FLIP_LEFT_RIGHT) if flip else m; k = w * Z / m.width
    m = m.resize((int(w * Z), int(m.height * k)), Image.LANCZOS).rotate(rot, Image.BICUBIC, expand=True); at = (int(cx * Z - m.width / 2), int(cy * Z - m.height / 2))
    if nm != 'coin': line(m, at, 2.3)
    big.alpha_composite(m, at)
heap = np.array(big.resize((600, 600), Image.LANCZOS)); ab = np.zeros((600, 600), bool); ab[:, L0:R0 + 1] = True; yg = np.arange(600)[:, None].repeat(600, 1); xg = np.arange(600)[None, :].repeat(600, 0)
B[gone] = 0; B[ab & (yg < f1(xg) + 4)] = 0; front = P.copy(); front[~(FRONT & ~N.binary_dilation(LQ, iterations=1))] = 0
big = Image.new('RGBA', (600 * Z, 600 * Z)); fr = Image.fromarray(front).resize(big.size, Image.LANCZOS); line(fr, (0, 0), 2.2); big.alpha_composite(fr); front = np.array(big.resize((600, 600), Image.LANCZOS))
front[(yg > 348) & ~FRONT] = 0
base = Image.fromarray(under)
for lay in (B, rim, heap, front): base.alpha_composite(Image.fromarray(lay))
R = np.array(base)
B = R; yy, xx = np.mgrid[0:600, 0:600]; mouth = ((xx - 300) / 197.5) ** 2 + ((yy - 346) / 62.5) ** 2 < 1
Pk = P; P = B; save('pool', B[..., 3] > 0); save('front', (B[..., 3] > 0) & ~mouth & (yy > 330)); P = Pk
im2 = Image.fromarray(P); save('logo', P[..., 3] > 0)
json.dump(parts, open(out + '/parts.json', 'w'))
