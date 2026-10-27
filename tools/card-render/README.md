# Card renderer

Renders Pool cards as real objects with three.js and exports transparent PNGs. Used for every card on the v5 homepage.

Each pool gets a finish taken from its hangout: golf-ball dimples with gold foil for Saturday 18, a debossed wave on indigo for Sushi Friday, brushed steel for Apt 4B, turquoise glitter for Tulum '27, topo lines on frosted white for Tahoe weekend, black holographic for Front row, tennis-ball felt with the seam for Sunday doubles, pink pearl with a debossed 21 for Maya's 21st and grill lines on ember orange for Backyard cookout. The cards carry no chip and no network logo: the Pool card is virtual at launch and the issuer is not announced.

    npm i three@0.169.0 playwright
    python3 -m http.server 8765 --bind 127.0.0.1   # from this folder
    node grab.js '[["pose=flat&ids=golf&pad=1.01","golf.png",2000,1300]]'

Poses:
- `pose=flat` one card face-on (`rx`, `ry` tilt it slightly, `pad` sets the margin).
- `pose=tilt` one card turned in space (`rx`, `ry`, `rz`).
- `pose=fan&ids=a,b,c` cards fanned on a table with soft contact shadows (`spread`, `tiltx`, `so` for shadow opacity).

Lighting is a small studio built in the scene (`kb` sets the main softbox, `env` the overall reflection strength, `key` the key light). Trim the transparent margin and convert to WebP afterwards (the v5 assets were exported at 900px wide for flat cards, 1000px for tilted ones and 1600px for the fan).

Figtree is from Google Fonts (SIL Open Font License).
