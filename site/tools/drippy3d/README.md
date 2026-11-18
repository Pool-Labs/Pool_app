# Drippy in 3D

Blender (bpy 5.x, headless) rebuild of the founder's Drippy mockups.

- `gen_mesh.py` inflates the faceless mockup's outline into a mesh (Poisson inflation, marching cubes) and writes `body.obj`.
- `face.py` draws each face (colour + height maps in the mockup's 1254 px space): smug, look, alert, happy, paid, blink.
- `scene.py -- '<json cfg>'` renders: satin navy body, stripe and face projected from the front, sunk eyes and raised mouth via bump.
- `batch.sh`, `batch2.sh` render the board set; `mkboard.py` builds the test page.
- Site frames: `site/assets/drippy-<mood>.webp` (640 px) and `drippy-av.webp`.

Inputs (not in the repo): the mockups he sent on 17 Nov (`Drippy_faceless.png`, `Drippy_pic.png`, the five state animations).
