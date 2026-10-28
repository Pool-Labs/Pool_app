# Pool v9: three full homepages, Klarna-style

The founder narrowed the heroes to H5, H1 and H2 from v8. Each one is now the top of a complete homepage. Everything below the hero follows Klarna's site: soft off-white and pastel sections, big rounded photo cards, black-pill buttons, an app-slice "how it works", the feature list with sliding photos, rails, FAQ and a giant-wordmark footer.

| Page | Hero | Lead colour | Display font |
|---|---|---|---|
| `a.html` · Orbit | H5. Hangout photos circle the 3D pool logo, with a flat Pool payment card in every third spot. Scrolling sends the logo down the page in the same pinned scene. | Blue | Bagel Fat One |
| `b.html` · Cloud | H1. Hangout photos float around the headline, then four come forward with captions on how their pool paid. | Pink | Modak |
| `c.html` · Tunnel | H2. A tunnel of hangout tiles turns as you scroll, with the 3D pool at the centre. | Yellow | Rubik Doodle Shadow |

`index.html` is the chooser page and the artifact's main page. The bar at the top of each version switches between them and between the four bubbly fonts (Bagel, Modak, Doodle, Titan). That bar is for review only; it doesn't belong on the real site.

## The 3D logo

The founder's 6-second loop (`POOL_logo_loop.mp4`, 1280×1280 on white) is cut out frame by frame:
- **Matting:** `rembg` (isnet-general-use), with the white fringe removed against the white background. The result is 45 frames at 480px in `assets/logo/seq/`.
- **Playback:** the frames are drawn on a canvas. They play at real speed on their own and run faster while the page scrolls or is swiped.
- **The journey:** like the Hungry Tiger jar, the logo moves between three beats ("Every crew gets a pool", "Everyone chips in first", "Then spend it together"). It tilts and flips on the way, while coins, bills and drops cut out of the logo image fall past at different depths. It ends by dropping out of view.
- **Reduced motion:** with reduced motion on, the journey becomes a plain three-column section.
- **Other files:** `pool-960.webp` and `pool-160.webp` are cut from the founder's still logo image. The larger one is used on the chooser page; the small one in the nav and on the cards.

## Colour and type

Colours are sampled from the logo:
- **Ring colours:** the pool's blue (#27BDF8), yellow (#FFD83A) and pink (#FF52B9). Each has a pastel tint used for whole sections.
- **Accents:** the bills' green (#4FBF63).
- **Text and buttons:** the navy of the dollar signs (#172B47), in place of black.

Display headings use a bubbly face with a short solid extrusion in the lead colour, as the founder asked for 3D bubbly lettering. Body text is Figtree.

## Photos

All photos are from Unsplash. Credits are in `assets/photos/credits.json` and in each page's footer.

Removed in this round:
- **Flagged by the founder:** `dinner-table` (low neckline).
- **Same reason:** `pizza-making` (neckline) and `beach-volley` (sports bras).
- **Drinks in frame:** `birthday-confetti`, `picnic-guitar` and `beach-bonfire`.

Five new photos are in use: `friends-couch`, `road-trip`, `cafe-pizza`, `game-day` and `board-game`. Three more were downloaded but aren't used: a movie-night shot and a bowling shot both had drinks in frame, and a cooking shot wasn't needed.

The Unsplash key is in demo mode, which allows 50 requests an hour. Apply for production access before launch.

## Building

```bash
python3 prototypes/v9/build.py
```

The build assembles `a.html`, `b.html`, `c.html`, `index.html` and `index-standalone.html` from `src/`:
- **Shared:** `site.css`, `heroes.css`, `page.html` and `site.js`.
- **Per version:** `hero-a.html`, `hero-b.html` and `hero-c.html`, plus `journey.html` and `beats.html`.
- **Markers in `site.js`:** blocks marked `//#A`, `//#B`, `//#C` and `//#BC` are kept only in the matching versions.
- **Credits:** each page's footer lists only the photographers whose photos that page uses.

## Checks run

- **Inspector:** the taste-skill inspector reports 0 FAIL at 1440, 768 and 390 for all three versions, with `--allow text-shadow` for the requested 3D lettering. The warnings left:
  - Klarna's glass rows and card rows
  - the yellow-tint section in C
  - headlines over the hero photos, which is how the chosen heroes work
- **Lint:** clean apart from zero-padded frame filenames.
- **Interaction tests:** run at desktop and phone sizes. They cover:
  - the font switch
  - the hero email carrying into the waitlist
  - the card maker
  - waitlist validation and the crew link
  - the feature list and FAQ
  - reduced motion
  - no broken images and no sideways scroll
