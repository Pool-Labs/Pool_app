# Pool homepage v14

The "bigger ideas" version. It's built on v13, and v12 and v13 stay as they were for comparison.

## What's new

| Change | What it does |
|---|---|
| **The pool fills** (hero, round 7) | The page still lands on the tunnel of hangouts around the headline, as in v12 and v13. Scrolling then sends the tunnel rushing past and the water comes up. |
| **The pool fills, continued** | Six friends drop into the water one by one, each with "+$40". The water rises with every chip-in, and the "Friday dinners" chip counts up to 6 of 6, then reads "Booked". Scrolling floods the screen: the headline lifts away, the water rises past the top, and "Everyone's in. Now spend it together." comes up through it. The water is the deep chapter's colour, so it becomes the next section's ground with no seam. The nav switches to the water's colours while it's flooded. |
| **One pool in How a pool works** | One pool sits pinned beside the three steps and follows the scroll. Step 1 shows the group gathered on the edge. In step 2, each friend's "+$40" drops in and the water rises to $240. In step 3, the virtual card dips in and pays Nori House $154.20, leaving $85.80. It's an illustration, not an app screen, because the founder asked for no fake app UI. |
| **Chapters** | Light hero, then deep for Money is social now and Drippy (the flood), light for How, deep for the card, then light to the end. Pours happen only where the chapter changes. |
| **Logo** | The original Pool logo, the inflatable pool full of money. A flat redraw was tried in the first v14 build and taken out at the founder's request. |
| **One photo grade** | One warm grade on every photo, so they read as one shoot. |
| **Eleven colourways** | Each colourway uses three colours, and all three appear on the page: the ground, the deep chapter (also the type and the water) and a pop colour for buttons and money chips. Bubblegum (pink and navy, the default), Lagoon, Sunset, Grape, Matcha, Citrus, Cherry, Ocean drive, Mango, Y2K and After dark. |

## Build and test

```bash
python3 prototypes/v14/build.py
node tools/site-qa/v14test.js
VER=v14 PALS=pink,lagoon,sunset,grape,matcha,citrus,cherry,drive,mango,y2k,afterdark node tools/site-qa/drip-check.js
bash tools/site-qa/deploy-phone.sh v14
```

The localStorage keys are `pool-v14-*`.

## Reduced motion and no script

- **Reduced motion:** the hero shows the still tunnel and headline, with no water and no flood. The How pool shows step 3, and nothing moves.
- **No script:** the hero shows the tunnel layout without water.

## Round 7 fixes

- **Original logo back.**
- **Tunnel landing back:** the pool filling and the flood now play as you scroll past it.
- **Card rack repaired.** v14's hero water used the class `water`, which the rack's "water" card also uses, so it broke that card. The hero water is now `.pwater`. Each rack card also carries its own perspective now, because iPhone Safari can flatten a shared one.
- **Smoother phone scrolling:**
  - Positions are cached, so scrolling never reads layout mid-frame.
  - The water is one layer moved by transform, with a CSS-animated wave.
  - The tunnel updates only the photos facing you, and checks overlaps every few frames instead of every frame.
  - Pours follow the scroll only with a mouse.
  - On touch devices the liquid edges pause while a finger is scrolling.
- **Measuring smoothness:** `node tools/site-qa/perf.js http://localhost:8765/v14/index.html hero how card` scrolls each section on a 390px page with the CPU slowed 4x and reports frame times. Headless Chrome has no real phone GPU, so confirm on an iPhone.
