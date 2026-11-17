# Pool website (the real site)

The site Hussam's locked design rounds get built into, one section at a time ("build as we go"). It started on
16 Nov 2026 from the M2 phone page (hero X4, type Y0, How sections meet M2, sky with glossy red), converted from the
design board's two copies (desktop and iPhone frames) into one responsive page.

## Build and publish

```bash
python3 site/build.py                     # src/ + assets/ -> dist/ (index.html with CSS and JS inlined, assets/, robots.txt)
python3 site/tools/prune_css.py           # after removing markup: drops CSS rules that match nothing any more
python3 site/tools/to_canvas.py site/dist-canvas/Prototype.dc.html 2170   # the canvas's running prototype, from this site
```

The canvas's running prototype (`project/Prototype.dc.html` on the Claude Design canvas) is built from this site, so
a section that is locked and built here shows there too. Publish it to the canvas with `publish_files` (mode patch).
The last number is the frame height: the page's height at 1440 px wide. A new photo must be uploaded to the canvas
first and its checksum added to `tools/canvas_blobs.json`.

Publishing: copy `dist/` to the top level of `pool-labs/pool-website` (public; Vercel's Hobby plan can't deploy this
private repo) on a branch, deploy a Vercel preview from that branch, check it on the iPhone Simulator, then send
the link. Production (poolapp.co and `pool-website-lovat.vercel.app`): since 17 Nov each section Hussam locks goes live right after it is built in and checked on an iPhone; anything else live still needs his OK.

## Files

| File | What it is |
|---|---|
| `src/page.html` | All markup: nav, hero (curved wall, headline, card that fills), Money is social now, How a pool works (the pool the stream fills), the waitlist. |
| `src/site.css` | The design's CSS, converted from the board: `.v-desk` / `.v-phone` rules became `@media (min-width:760px)` / `(max-width:759.98px)` rules with the same specificity. Sizes are in `cqw` (1% of the page width), as on the board. |
| `src/site-extra.css` | What the board frames never needed: real links, the phone menu, the waitlist field, focus rings. |
| `src/lfx.js` | The liquid engine (the stream, the pool, bubbles). Picks phone or desktop by the window width. It sleeps a few seconds after the last touch, but never while the liquid is still moving, so the water never freezes mid-wave. |
| `src/site.js` | Starts the engine (and restarts it when the window crosses 760 px), the phone menu, the waitlist form. |
| `src/debug.js` | `?lfxdebug` shows a readout of how the liquid runs on a device. |
| `assets/` | Photos (webp), fonts (Fraunces, Titan One, Figtree), the logo and icons. |
| `tools/to_canvas.py`, `tools/canvas_blobs.json` | Builds the canvas's running prototype from this site; the photo checksums map to the canvas's uploaded copies. |
| `tools/from_board_page.py` | The one-time conversion from the board's page, kept to show where the CSS came from. |

## Open

- The waitlist goes to Loops (Hussam's pick and form, 17 Nov; the endpoint is set). To change it, set `data-endpoint` on the form in `src/page.html` to the form endpoint from Loops > Forms > Settings (`https://app.loops.so/api/newsletter-form/<id>`; it is public, not a secret). Until it is set, the form checks the address and says honestly that nothing is saved.
- The nav shows only the sections that exist (How it works, Join the waitlist). Drippy, Groups and FAQ come back as their sections are built.
- Live at https://poolapp.co (17 Nov). Search engines may index the home page (Hussam's call, 17 Nov); /m2, /before and the round pages stay out of search.
