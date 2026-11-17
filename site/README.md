# Pool website (the real site)

The site Hussam's locked design rounds get built into, one section at a time ("build as we go"). It started on
16 Nov 2026 from the M2 phone page (hero X4, type Y0, How sections meet M2, sky with glossy red), converted from the
design board's two copies (desktop and iPhone frames) into one responsive page.

## Build and publish

```bash
python3 site/build.py                     # src/ + assets/ -> dist/ (index.html with CSS and JS inlined, assets/, robots.txt)
python3 site/tools/prune_css.py           # after removing markup: drops CSS rules that match nothing any more
```

Publishing: copy `dist/` to the top level of `pool-labs/pool-website` (public; Vercel's Hobby plan can't deploy this
private repo) on a branch, deploy a Vercel preview from that branch, check it on the iPhone Simulator, then send
the link. Production (`pool-website-lovat.vercel.app`) only changes with Hussam's OK.

## Files

| File | What it is |
|---|---|
| `src/page.html` | All markup: nav, hero (curved wall, headline, card that fills), Money is social now, How a pool works (the pool the stream fills), the waitlist. |
| `src/site.css` | The design's CSS, converted from the board: `.v-desk` / `.v-phone` rules became `@media (min-width:760px)` / `(max-width:759.98px)` rules with the same specificity. Sizes are in `cqw` (1% of the page width), as on the board. |
| `src/site-extra.css` | What the board frames never needed: real links, the phone menu, the waitlist field, focus rings. |
| `src/lfx.js` | The liquid engine (the stream, the pool, bubbles). Picks phone or desktop by the window width. |
| `src/site.js` | Starts the engine (and restarts it when the window crosses 760 px), the phone menu, the waitlist form. |
| `src/debug.js` | `?lfxdebug` shows a readout of how the liquid runs on a device. |
| `assets/` | Photos (webp), fonts (Fraunces, Titan One, Figtree), the logo and icons. |
| `tools/from_board_page.py` | The one-time conversion from the board's page, kept to show where the CSS came from. |

## Open

- The waitlist isn't connected to a list yet: it checks the address and says so. Needs Hussam's pick of where sign-ups go.
- The nav shows only the sections that exist (How it works, Join the waitlist). Drippy, Groups and FAQ come back as their sections are built.
- `noindex` and `robots.txt` keep search engines away until launch.
