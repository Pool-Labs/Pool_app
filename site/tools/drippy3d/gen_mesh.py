"""Inflate the faceless mockup's silhouette into a smooth 3D body: solve a Poisson problem inside the outline
(u = 0 on the edge), then height = k*sqrt(u), which makes round parts spheres and the tail a round tube. Export OBJ.
Units: mockup pixel (627, 627) is the origin and 340 px = 1 unit; depth goes along y."""
import numpy as np, sys
from PIL import Image
from scipy import ndimage as ndi, sparse
from scipy.sparse.linalg import spsolve
from skimage import measure
SRC = '/mnt/user-data/uploads/7b8db063-image.png'
SC = float(sys.argv[1]) if len(sys.argv) > 1 else 0.22
DEPTH = float(sys.argv[2]) if len(sys.argv) > 2 else 0.86
W = round(1254 * SC)
al = np.array(Image.open(SRC).convert('RGBA').split()[3].resize((W, W), Image.LANCZOS)) > 110
al = ndi.binary_opening(ndi.binary_fill_holes(al), iterations=1)
pad = 6; m = np.pad(al, pad); H, Wd = m.shape
idx = -np.ones(m.shape, int); ii = np.argwhere(m); idx[m] = np.arange(len(ii))
rows, cols, vals = [], [], []
for k, (y, x) in enumerate(ii):
    rows.append(k); cols.append(k); vals.append(4.0)
    for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        j = idx[y + dy, x + dx]
        if j >= 0: rows.append(k); cols.append(j); vals.append(-1.0)
A = sparse.csr_matrix((vals, (rows, cols)), shape=(len(ii), len(ii)))
u = np.zeros(m.shape); u[m] = spsolve(A, np.ones(len(ii)))
t = ndi.gaussian_filter(np.sqrt(u / u.max()), 18)
t = np.clip((t - .2) / .55, 0, 1); t = t * t * (3 - 2 * t)
fac = 0.72 + (DEPTH - 0.72) * t          # thin tail: round tube; big body: close to a ball
h = np.sqrt(4 * u) * fac
h = ndi.gaussian_filter(h, 0.7)
Hm = int(np.ceil(h.max())) + 3
ys = np.arange(-Hm, Hm + 1, dtype=np.float32)
F = (h[:, :, None].astype(np.float32) - np.abs(ys)[None, None, :])
F = ndi.gaussian_filter(F, 0.6)
verts, faces, _, _ = measure.marching_cubes(F, 0.0)
rgb = np.array(Image.open(SRC).convert('RGB').resize((W, W), Image.LANCZOS)).astype(int)
pk = (rgb[..., 0] > 170) & (rgb[..., 2] > 110) & (rgb[..., 1] < 140)
pk = np.pad(pk, pad); pk = ndi.binary_dilation(pk, iterations=2)
pkf = ndi.gaussian_filter(pk.astype(float), 0.6)
vr = np.clip(np.rint(verts[:, 0]).astype(int), 0, pk.shape[0] - 1); vc = np.clip(np.rint(verts[:, 1]).astype(int), 0, pk.shape[1] - 1)
# the band wraps the ridge: only vertices close to the outline (small depth fraction) get it, front and back
frac = np.abs(verts[:, 2] - Hm) / np.maximum(h[vr, vc], 1)
stripe = ndi.map_coordinates(pkf, [verts[:, 0], verts[:, 1]], order=1)
row, col, k = verts[:, 0], verts[:, 1], verts[:, 2]
X = ((col - pad) / SC - 627) / 340; Z = (627 - (row - pad) / SC) / 340; Y = (k - Hm) / SC / 340
with open('body.obj', 'w') as f:
    f.write(''.join(f'v {x:.5f} {y:.5f} {z:.5f} {st:.3f} 0 0\n' for x, y, z, st in zip(X, Y, Z, stripe)))
    U = ((X * 340 + 627) / 1254); V = 1 - ((627 - Z * 340) / 1254)
    front = Y < 0
    f.write(''.join(f'vt {u:.5f} {v:.5f}\n' if fr else 'vt 2 2\n' for u, v, fr in zip(U, V, front)))
    f.write(''.join(f'f {a+1}/{a+1} {c+1}/{c+1} {b+1}/{b+1}\n' for a, b, c in faces))
print('faces', len(faces), 'max depth (units)', round(2 * h.max() / SC / 340, 3))
