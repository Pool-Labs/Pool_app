#!/bin/bash
# A real phone-browser test link: stage only the page and its images, deploy a temporary Vercel preview
# (no login; it lasts 60 minutes unless claimed), and write a QR code PNG for it.
# Needs: npm install -g vercel ; pip install qrcode   Run from the repo root after build.py.
set -euo pipefail
REPO=$(cd "$(dirname "$0")/../.." && pwd); V12="$REPO/prototypes/v12"; STAGE="$REPO/.scratch/vercel-v12"; QR="$REPO/.scratch/qr/pool-v12-vercel-qr.png"
rm -rf "$STAGE" && mkdir -p "$STAGE" "$(dirname "$QR")"
python3 - "$V12" "$STAGE" <<'PY'
import json, os, shutil, subprocess, sys
v12, stage = sys.argv[1], sys.argv[2]
files = json.loads(subprocess.check_output([sys.executable, os.path.join(v12, '../../tools/site-qa/publish-list.py')]))
for f in files:
    dst = os.path.join(stage, f['as']); os.makedirs(os.path.dirname(dst), exist_ok=True); shutil.copy(f['path'], dst)
json.dump({"headers": [{"source": "/(.*)", "headers": [{"key": "X-Robots-Tag", "value": "noindex, nofollow"}]}]}, open(os.path.join(stage, 'vercel.json'), 'w'))
print(len(files), 'files staged')
PY
cd "$STAGE" && OUT=$(vercel deploy --temporary --yes 2>&1 | sed -E 's/\x1b\[[0-9;]*[A-Za-z]//g')
URL=$(echo "$OUT" | grep -o '"url": *"https://[^"]*"' | head -1 | cut -d'"' -f4); CLAIM=$(echo "$OUT" | grep -o '"claimUrl": *"[^"]*"' | head -1 | cut -d'"' -f4)
[ -z "$URL" ] && { echo "$OUT" | grep -v -i token | tail -5; exit 1; }
python3 - "$URL" "$QR" <<'PY'
import sys, qrcode
from PIL import Image, ImageDraw, ImageFont
url, out = sys.argv[1], sys.argv[2]
q = qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_M, box_size=14, border=2); q.add_data(url); q.make(fit=True)
img = q.make_image(fill_color='#172B47', back_color='white').convert('RGB'); W = max(760, img.width + 120); H = img.height + 300
c = Image.new('RGB', (W, H), '#FFC9E3'); d = ImageDraw.Draw(c)
fb = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 40); fs = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 24)
d.rounded_rectangle(((W - img.width) // 2 - 20, 110, (W + img.width) // 2 + 20, 150 + img.height), radius=28, fill='white'); c.paste(img, ((W - img.width) // 2, 130))
for txt, f, y in [('Pool v12 in your phone browser', fb, 36), ('Point your iPhone camera here. No login needed.', fs, H - 130), (url.replace('https://', ''), fs, H - 86)]:
    d.text(((W - d.textlength(txt, font=f)) / 2, y), txt, fill='#172B47', font=f)
c.save(out)
PY
echo "Preview: $URL"; echo "Claim (keeps it past 60 minutes): $CLAIM"; echo "QR: $QR"
