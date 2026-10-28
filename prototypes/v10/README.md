# Pool v10: Spiral and Tunnel, with the real 3D pool

The founder kept versions A and C from v9 and dropped B, except B's captioned hangout cards, which now close both heroes.

| Page | Hero | Background | Default font |
|---|---|---|---|
| `a.html` · Spiral | Hangout photos and vertical Pool cards (every third spot) on a turning helix, after Grail's hero. Scrolling turns it faster and lifts it; then the four hangout cards come forward. | A real sky over a rendered topiary garden | Bubble (Sniglet) |
| `c.html` · Tunnel | The tunnel of hangouts, with no logo in the middle; then the four hangout cards come forward. | Pink, with real clouds keyed out of a sky photo | 70s (Fraunces Black, SOFT 100, WONK 1) |

`index.html` is the chooser page and the artifact's main page. The review bar at the top of each version switches between them and between five fonts:
- **Bubble:** Sniglet, the closest match to the founder's POOL lettering
- **Modak**
- **Titan**
- **70s:** Fraunces, after the "pure hot yoga" sign
- **Bagel**

## The 3D pool (Hungry Tiger)

`src/pool3d.js` builds the logo as a real three.js object:
- three glossy torus rings: blue, yellow, pink
- a mound of coins with `$` faces and curled bills, drawn on canvases
- tapered splash tubes ending in drops
- loose drops, and coins and bills floating above

`src/gl.js` renders it in the journey section:
- **Scroll:** `site.js` turns the scroll position into a pose (place, size and rotation on three axes) for each of three beats. The pool turns, tilts and tumbles between beats and drops out of view at the end.
- **Falling money:** 3D coins and bills fall through the scene at different depths.
- **Drag:** sideways drag spins the pool, with momentum.
- **Fallbacks:** if WebGL can't start, the flat logo image follows the same path. With reduced motion, the journey becomes a plain three-column section.

three.js 0.160.0 loads from jsDelivr through an import map. `src/pool-test.html` renders the model alone at a given rotation, for checking it.

## Backgrounds

- **Topiary:** `assets/garden/row.webp`, `ball.webp`, `arch.webp` and `cone.webp` are rendered with `tools/topiary/topiary.html`, after the founder's hedge reference. The core shapes are covered in hundreds of thousands of small leaves and saved as transparent PNGs.
- **Skies:** `sky-soft` and `sky-cumulus` are Unsplash photos.
- **Clouds:** `clouds.webp` is keyed out of a third Unsplash sky (`sky-deep`) with `tools/sky-grass/clouds.py`, and is credited under that photo.
- **Sections:** every section below the hero sits on a pastel field (sky, bubblegum or mint), not white.

## Changes in the body

- **How a pool works:** now repeats the "Money is social now" layout three times, with the photo switching sides. Each photo carries a small slice of the app.
- **One card per crew:** shows the people only, with no card over the photo.
- **Meet Drippy:** new. Tap an ask (ski weekend, Friday dinner, rent) and the reply types in:
  - suggestions within the budget
  - booking and paying from the pool
  - chip-in reminders
  - a low-balance heads-up

  The places and prices are examples.
- **Collect droplets:** replaces the card maker. The crew spends droplets on card styles; styles it can't afford show what they unlock at. Droplets have no cash value. "Points" is renamed "droplets" everywhere.
- **Footer:** the giant wordmark takes its letter colours from the founder's POOL image.

## Building

```bash
python3 prototypes/v10/build.py
```

## Checks run

- **Inspector:** the taste-skill inspector reports 0 FAIL at 1440, 768 and 390 for both versions, with `--allow text-shadow` for the requested 3D lettering. The warnings left are Klarna's glass rows and card rows, and headlines over the hero photos.
- **Lint:** clean apart from zero-padding in a helper.
- **Interaction tests:** run at desktop and phone sizes in both versions. They cover:
  - the font switch
  - the hero email carrying into the waitlist
  - the 3D pool starting
  - drag-to-spin
  - the Drippy asks
  - droplet styles and the lock
  - waitlist validation and the crew link
  - the feature list and FAQ
  - the no-WebGL fallback
  - reduced motion
  - no broken images and no sideways scroll
