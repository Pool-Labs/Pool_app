# Topiary renderer

Renders leafy topiary shapes after the founder's hedge reference: spheres, arches, blocks, cones and a garden-wall row. Each one is a dark core with hundreds of thousands of small cupped leaves scattered through a shallow shell around it. Deeper leaves are darker, outer leaves are lighter, and upward-facing leaves catch the sky light. The output is a transparent PNG with a soft contact shadow. The leaf method is the same as `tools/hedge-render`, which grows words instead of shapes.

Serve the repo root and open the page in a browser with WebGL. three.js 0.160.0 loads from jsDelivr.

    python3 -m http.server 8766          # from the repo root
    # then load tools/topiary/topiary.html?scene=row&w=2800&h=1000&leaf=.024&dens=5200&fluff=.09
    # and save the canvas when window.done is true

The query parameters are:
- `scene`: `row`, `ball`, `arch`, `cone` or `block`
- `w` and `h`: the output size
- `leaf`: the leaf size
- `dens`: leaves per unit of surface area
- `fluff`: how deep the leaf shell is
- `seed`: the random seed

In headless Chromium, launch with `--use-angle=swiftshader --enable-unsafe-swiftshader`. The row takes about 30 seconds at 2800×1000.
