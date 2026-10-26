# Hedge renderer

Grows any word as a 3D topiary hedge using three.js, and exports a transparent PNG. Used for the Pool hedge wordmark, the hedge "p" icon and the hedge card texture.

    npm i three@0.169.0 opentype.js@1.3.4 playwright
    python3 -m http.server 8765 --bind 127.0.0.1   # from this folder
    node grab.js "font=fraunces7&n=600000&cam=low&ground=0&bevel=4&fluff=3.5&leaf=2.0&track=34&margin=1.42" out.png 2400 1000

The query parameters set the font file in `fonts/`, the text, the leaf count (`n`), leaf size, how fluffy the hedge is, the letter tracking, the camera (`front`, `low`, `three`), the sun position (`sx`, `sy`, `sz`) and `shape=rect` for a flat card-shaped slab.

Fonts are Fraunces and Caprasimo from Google Fonts (SIL Open Font License).
