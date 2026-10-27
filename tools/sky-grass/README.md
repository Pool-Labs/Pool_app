# Sky and grass assets

How the v7 assets were made from stock footage (Coverr, free for commercial use).

- **Clouds** (`clouds-a.webp`, `clouds-b.webp`): a frame of a blue-sky timelapse with the sky keyed out. Alpha comes from how far a pixel's red channel rises above the sky's (sky red is about 45 to 90, cloud red about 240), so the real clouds can float over any sky colour. The keying code is short numpy and lives in the session notes. See the `key()` function described in `prototypes/v7/README.md`.
- **Grass** (`grass.webp`): `grass.py` cuts thousands of tapered, bent blade shapes and fills them with a real lawn frame, darker blades behind and lit blades in front.
- **People** (`crew-*.webp`): `cutout.py` runs rembg with the `isnet-general-use` model on stills, then the PNGs are trimmed, lifted slightly and saved as WebP.

The scripts point at scratch paths from the session that made them; change `S` and `A` at the top before reusing them. rembg needs `pip install "rembg[cpu]"`.
