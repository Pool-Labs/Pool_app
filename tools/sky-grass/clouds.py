# Key the blue sky out of a sky photo so the real clouds float over any colour.
# Usage: python3 clouds.py sky-frame.jpg clouds.webp
import sys
import numpy as np
from PIL import Image

def key(src, lo=95, hi=235):
    a = np.asarray(Image.open(src).convert('RGB')).astype(np.float32)
    r = a[..., 0]
    alpha = np.clip((r - lo) / (hi - lo), 0, 1) ** 1.15  # sky red ~45-90, cloud red ~240
    shade = np.clip(a.mean(-1) / 255, 0, 1)[..., None]
    rgb = 255 * (0.8 + 0.2 * shade) * np.ones_like(a)    # keep a little of the cloud's shading
    rgb[..., 2] = np.minimum(255, rgb[..., 2] + 8)
    return Image.fromarray(np.dstack([rgb, alpha * 255]).astype(np.uint8), 'RGBA')

if __name__ == '__main__':
    key(sys.argv[1]).resize((1600, 900), Image.LANCZOS).save(sys.argv[2], 'WEBP', quality=80, method=6)
