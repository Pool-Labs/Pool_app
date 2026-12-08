"""Round 13c default stickers: face and object cut-outs from the app's own photos (rembg isnet-general-use + u2net_human_seg,
refined with OpenCV GrabCut), cleaned (largest piece, holes filled, smoothed contour), cut along a soft curve where the person
leaves the sticker (a neck, a wrist), and given a white die-cut edge. The soft shadow is CSS. Names are examples.
usage: python3 r13c/tools/make_stickers.py [name ...]   (writes r13c/img/stk-<name>.png and /tmp/c13/sheet.png)"""
import sys, pathlib
import numpy as np, cv2
from PIL import Image
from rembg import remove, new_session

ROOT = pathlib.Path(__file__).resolve().parents[2]
SRC, OUT = ROOT / 'img', ROOT / 'r13c' / 'img'
UP = 3  # work at 3x the source so the contour is smooth

# name: source photo, crop box (source px), keep shapes (ellipses cx, cy, rx, ry, deg; polygons) in source px, rotation for the file
SPECS = {
    # Jules, tongue out: a big head (hair, face, tongue, a little neck)
    'jules': dict(src='flash.webp', box=(70, 85, 280, 305), band=0, keep=[('p', [(160, 100), (195, 98), (225, 108), (248, 125), (262, 150), (268, 180), (266, 210), (262, 238),
              (252, 258), (232, 272), (210, 282), (190, 288), (170, 293), (150, 293), (135, 286), (122, 268), (108, 252), (95, 236), (88, 210), (86, 180), (92, 152), (108, 128), (130, 110)])]),
    # Nia laughing, hand on her cheek, forearm to the elbow
    'nia': dict(src='laugh.webp', box=(100, 50, 360, 320), keep=[('e', 226, 176, 120, 124, 0), ('p', [(250, 150), (300, 160), (322, 196), (318, 232), (296, 246), (262, 240)])]),
    # Owen, peace sign: head and the hand
    # Owen, a big head at a jaunty angle (glasses, hair)
    'owen': dict(src='peace.webp', box=(205, 105, 335, 265), band=3, keep=[('p', [(255, 118), (284, 119), (300, 128), (310, 144), (314, 168), (318, 185), (312, 205), (300, 228), (285, 244),
              (268, 251), (250, 247), (236, 233), (226, 212), (221, 190), (222, 160), (230, 138), (240, 124)])]),
}


def seg(img, sessions):
    ms = [np.asarray(remove(img, session=s, only_mask=True)).astype(np.float32) / 255 for s in sessions]
    return np.maximum.reduce(ms) if len(ms) > 1 else ms[0], ms


def keep_mask(spec, shape):
    k = np.zeros(shape, np.uint8); x0, y0 = spec['box'][:2]
    for s in spec['keep']:
        if s[0] == 'e':
            _, cx, cy, rx, ry, a = s
            cv2.ellipse(k, ((cx - x0) * UP, (cy - y0) * UP), (rx * UP, ry * UP), a, 0, 360, 255, -1, cv2.LINE_AA)
        else:
            pts = np.array([((x - x0) * UP, (y - y0) * UP) for x, y in s[1]], np.int32)
            cv2.fillPoly(k, [pts], 255, cv2.LINE_AA)
    k = cv2.GaussianBlur(k, (0, 0), 6 * UP / 3)
    return (k > 127).astype(np.uint8)


def largest(b):
    n, lab, st, _ = cv2.connectedComponentsWithStats(b, 8)
    if n <= 1:
        return b
    i = 1 + int(np.argmax(st[1:, cv2.CC_STAT_AREA]))
    return (lab == i).astype(np.uint8)


def fill_holes(b):
    h, w = b.shape; f = b.copy() * 255; m = np.zeros((h + 2, w + 2), np.uint8)
    cv2.floodFill(f, m, (0, 0), 128)
    return ((f != 128)).astype(np.uint8)


def smooth(b, r):
    g = cv2.GaussianBlur(b.astype(np.float32), (0, 0), r)
    return (g > 0.5).astype(np.uint8)


def make(name, sessions):
    sp = SPECS[name]
    im = Image.open(SRC / sp['src']).convert('RGB').crop(sp['box'])
    im = im.resize((im.width * UP, im.height * UP), Image.LANCZOS)
    a = np.asarray(im)
    keep = keep_mask(sp, a.shape[:2])
    if 'band' in sp:
        if not sp['band']:
            return a, smooth(keep, 1.5 * UP)
        r = sp['band'] * UP; ker = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * r + 1, 2 * r + 1))
        gc = np.full(keep.shape, cv2.GC_BGD, np.uint8)
        gc[cv2.dilate(keep, ker) > 0] = cv2.GC_PR_BGD; gc[keep > 0] = cv2.GC_PR_FGD; gc[cv2.erode(keep, ker) > 0] = cv2.GC_FGD
        bg, fg = np.zeros((1, 65), np.float64), np.zeros((1, 65), np.float64)
        cv2.grabCut(cv2.cvtColor(a, cv2.COLOR_RGB2BGR), gc, None, bg, fg, 5, cv2.GC_INIT_WITH_MASK)
        b = np.isin(gc, [cv2.GC_FGD, cv2.GC_PR_FGD]).astype(np.uint8)
        b = largest(fill_holes(b)); return a, smooth(b, 1.6 * UP)
    p, _ = seg(im, sessions)
    # GrabCut: sure foreground where both models agree strongly inside the keep shape, sure background outside it
    gc = np.full(p.shape, cv2.GC_PR_BGD, np.uint8)
    gc[p > 0.35] = cv2.GC_PR_FGD
    gc[(p > 0.85)] = cv2.GC_FGD
    gc[keep == 0] = cv2.GC_BGD
    bg, fg = np.zeros((1, 65), np.float64), np.zeros((1, 65), np.float64)
    try:
        cv2.grabCut(cv2.cvtColor(a, cv2.COLOR_RGB2BGR), gc, None, bg, fg, 4, cv2.GC_INIT_WITH_MASK)
        b = np.isin(gc, [cv2.GC_FGD, cv2.GC_PR_FGD]).astype(np.uint8)
    except cv2.error:
        b = (p > 0.5).astype(np.uint8)
    b &= keep
    b = largest(b); b = fill_holes(b)
    b = cv2.morphologyEx(b, cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5 * UP, 5 * UP)))
    b = largest(b); b = smooth(b, 2.2 * UP)
    b = cv2.erode(b, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * UP + 1, 2 * UP + 1)))  # pull the edge in off the background fringe
    return a, b


def diecut(a, b, size=360, edge=0.05):
    ys, xs = np.nonzero(b)
    x0, x1, y0, y1 = xs.min(), xs.max(), ys.min(), ys.max()
    S = max(x1 - x0, y1 - y0); e = int(round(S * edge)); pad = e + 6
    a = a[max(0, y0 - pad): y1 + pad, max(0, x0 - pad): x1 + pad]
    b = b[max(0, y0 - pad): y1 + pad, max(0, x0 - pad): x1 + pad]
    ph, pw = b.shape
    A = np.zeros((ph + 2 * pad, pw + 2 * pad, 3), np.uint8); B = np.zeros((ph + 2 * pad, pw + 2 * pad), np.uint8)
    A[pad:pad + ph, pad:pad + pw] = a; B[pad:pad + ph, pad:pad + pw] = b
    # the white edge: the silhouette grown by e, then rounded so it never follows every hair
    d = cv2.dilate(B, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * e + 1, 2 * e + 1)))
    d = smooth(d, e * 0.6)
    edge_a = cv2.GaussianBlur(d.astype(np.float32), (0, 0), 0.8)
    body_a = cv2.GaussianBlur(B.astype(np.float32), (0, 0), 0.7)
    rgb = A.astype(np.float32) * body_a[..., None] + 255 * (1 - body_a[..., None])
    out = np.dstack([rgb, edge_a * 255]).clip(0, 255).astype(np.uint8)
    ys, xs = np.nonzero(edge_a > 0.01)
    out = out[ys.min():ys.max() + 1, xs.min():xs.max() + 1]
    img = Image.fromarray(out, 'RGBA')
    img.thumbnail((size, size), Image.LANCZOS)
    return img


if __name__ == '__main__':
    names = [n for n in sys.argv[1:] if n in SPECS] or list(SPECS)
    sessions = [new_session('isnet-general-use'), new_session('u2net_human_seg')]
    OUT.mkdir(parents=True, exist_ok=True)
    tiles = []
    for n in names:
        a, b = make(n, sessions)
        img = diecut(a, b)
        img.save(OUT / ('stk-%s.png' % n), optimize=True)
        print(n, img.size)
        tiles.append(img)
    W = Image.new('RGB', (len(tiles) * 380, 380), (221, 244, 255))
    for i, t in enumerate(tiles):
        W.paste(t, (i * 380 + (380 - t.width) // 2, (380 - t.height) // 2), t)
    pathlib.Path('/tmp/c13').mkdir(exist_ok=True); W.save('/tmp/c13/sheet.png')
