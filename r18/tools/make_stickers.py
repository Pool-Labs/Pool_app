"""Round 13c default stickers, cut from the app's own sharp photos only (no hand tracing).
rembg (isnet-general-use, with alpha matting through pymatting) gives a soft matte and decontaminated colours; the matte is cleaned
(largest piece, holes filled), its alpha smoothed, and an even white die-cut stroke is grown from a smoothed silhouette with a distance
transform. The soft shadow is CSS. Only cut-outs that come out clean are kept in the set. Names are examples.
usage: python3 r13c/tools/make_stickers.py [name ...]   (writes r13c/img/stk-<name>.png and /tmp/c13/sheet.png)"""
import sys, pathlib
import numpy as np, cv2
from PIL import Image
from rembg import remove, new_session

ROOT = pathlib.Path(__file__).resolve().parents[2]
SRC, OUT = ROOT / 'img', ROOT / 'r13c' / 'img'

# name: source photo (sharp sources only), crop box in source px; model
SPECS = {
    'nia':     dict(src='laugh.webp', box=(126, 40, 530, 380), model='u2net_human_seg'),     # Nia, hand on her cheek
    'hiker':   dict(src='r8/trail.webp', box=(268, 118, 494, 470), model='u2net_human_seg'),  # a friend on the trail, grinning
    'thermos': dict(src='hotpot.webp', box=(80, 330, 145, 480), model='isnet-general-use'),
}
# Tried and left out (not clean): Kayla (laugh.webp: the matte broke), Jules (flash.webp: a second person cut by the frame),
# the cards (games.webp) and the hot pot (hotpot.webp). The backpack sticker is Round 13b's (rembg isnet-general-use from trail.webp).


def largest(b):
    n, lab, st, _ = cv2.connectedComponentsWithStats(b, 8)
    if n <= 1:
        return b
    return (lab == 1 + int(np.argmax(st[1:, cv2.CC_STAT_AREA]))).astype(np.uint8)


def fill_holes(b):
    h, w = b.shape; f = b.copy() * 255; m = np.zeros((h + 2, w + 2), np.uint8)
    cv2.floodFill(f, m, (0, 0), 128)
    return (f != 128).astype(np.uint8)


def cut(name, sessions):
    sp = SPECS[name]
    im = Image.open(SRC / sp['src']).convert('RGB').crop(sp['box'])
    k = 2 if max(im.size) < 300 else 1
    if k > 1:
        im = im.resize((im.width * k, im.height * k), Image.LANCZOS)
    rgba = remove(im, session=sessions[sp['model']], alpha_matting=True, alpha_matting_foreground_threshold=235,
                  alpha_matting_background_threshold=12, alpha_matting_erode_size=8, post_process_mask=True)
    a = np.asarray(rgba).astype(np.float32)
    rgb, al = a[..., :3], a[..., 3] / 255
    # the silhouette: the largest piece, holes filled, its contour smoothed
    b = fill_holes(largest((al > 0.5).astype(np.uint8)))
    sil = (cv2.GaussianBlur(b.astype(np.float32), (0, 0), 2.2 * k) > 0.5).astype(np.uint8)
    # the matte: kept soft at the edge (hair), zero outside the smoothed silhouette grown by 1px
    keep = cv2.dilate(sil, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (3, 3)))
    al = cv2.GaussianBlur(al * keep, (0, 0), 0.6)
    al = np.clip((al - 0.12) / 0.76, 0, 1)
    return rgb, al, sil, k


def diecut(rgb, al, sil, k, size=360, edge=0.045):
    ys, xs = np.nonzero(sil)
    S = max(xs.max() - xs.min(), ys.max() - ys.min()); e = max(6, int(round(S * edge))); pad = e + 8
    H, W = sil.shape
    P = lambda x, v=0: np.pad(x, ((pad, pad), (pad, pad)) + (((0, 0),) if x.ndim == 3 else ()), constant_values=v)
    rgb, al, sil = P(rgb), P(al), P(sil)
    # the white stroke: an even width around a smoothed silhouette (distance transform), anti-aliased
    d = cv2.distanceTransform((1 - sil).astype(np.uint8), cv2.DIST_L2, 5)
    stroke = (d <= e).astype(np.float32)
    stroke = cv2.GaussianBlur(stroke, (0, 0), e * 0.45)
    stroke = np.clip((stroke - 0.5) * 3 + 0.5, 0, 1)
    stroke = cv2.GaussianBlur(stroke, (0, 0), 0.7)
    out_rgb = rgb * al[..., None] + 255 * (1 - al[..., None])
    out_a = np.maximum(stroke, al)
    out = np.dstack([out_rgb, out_a * 255]).clip(0, 255).astype(np.uint8)
    ys, xs = np.nonzero(out_a > 0.01)
    out = out[ys.min():ys.max() + 1, xs.min():xs.max() + 1]
    img = Image.fromarray(out, 'RGBA'); img.thumbnail((size, size), Image.LANCZOS)
    return img


if __name__ == '__main__':
    names = [n for n in sys.argv[1:] if n in SPECS] or list(SPECS)
    sessions = {m: new_session(m) for m in set(SPECS[n]['model'] for n in names)}
    OUT.mkdir(parents=True, exist_ok=True)
    tiles = []
    for n in names:
        img = diecut(*cut(n, sessions))
        img.save(OUT / ('stk-%s.png' % n), optimize=True)
        print(n, img.size); tiles.append(img)
    W = Image.new('RGB', (len(tiles) * 380, 380), (221, 244, 255))
    for i, t in enumerate(tiles):
        W.paste(t, (i * 380 + (380 - t.width) // 2, (380 - t.height) // 2), t)
    pathlib.Path('/tmp/c13').mkdir(exist_ok=True); W.save('/tmp/c13/sheet.png')
