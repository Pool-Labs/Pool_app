# Pool v11: one homepage

This round collapses the earlier versions into one page. The founder's direction:
- the 70s font only
- C's tunnel hero, with the hangout cards that come forward
- the "Money is social now" layout used through "How a pool works"
- the Klarna and Cash App feel, coherent across the whole page
- new college-aged photos
- Drippy as one interactive section
- droplets as Cash App's hanging card rack (from round 12)
- a floating glass nav and menu (from round 12)
- no 3D remodel of the logo, no topiary or clouds, and no giant footer wordmark

`DESIGN.md` holds the colour, type and layout decisions. `index.html` is the artifact page. `standalone.html` is the same page wrapped as a full document, for local testing.

```bash
python3 prototypes/v11/build.py
```

## What's on the page

0. **Nav:** a floating glass bar, detached from the top and rounded, like iOS. The link for the section on screen is lit. On phones a menu button opens a glass dropdown with the links, the waitlist button and the colour switch.
1. **Hero:** a tunnel of 24 hangout photos turns as you scroll. "Spend it together" and the waitlist field sit in the calm centre. Further down, the tunnel blurs and four hangouts come forward with captions: Apt 4B groceries, Tahoe, Theo's 21st and Sunday pickleball.
2. **Money is social now:** the text beside a whirlpool of 14 photos of friends' plans.
   - The photos flow slowly inward into the pool. Scrolling stirs them and dragging spins them.
   - Pointing at a photo, or tapping it, stops the flow and lifts it with its plan. The line under the swirl names the featured plan, for example "Game day with Apt 4B, $36 pooled".
   - A Pause button stops the motion. This section and "How a pool works" share one background, so they read as one.
3. **How a pool works:** the same layout three times, with the photo switching sides. Each photo carries a small slice of the app: the crew's name, chip-ins, the card and a spend.
4. **Your crew's money app:** Klarna's feature list. The photo slides up as each feature turns on.
5. **Meet Drippy:** one full-width interactive panel. After you pick an option, Drippy offers to book and pay ("Go ahead, book it" or "Not yet").
   - Pick an ask: ski cabin, Friday dinner, Sunday court, or rent.
   - Drippy answers with options that fit the pool. Pick one, and a booking receipt appears, showing who has chipped in or who was reminded.
   - Every number adds up against the pool's balance.
6. **A pool for every group you're in:** two drifting rails of long-term groups (weekly dinners, coworker lunches, chapter house, soccer season) with real-sized amounts.
7. **Collect droplets:** laid out like Cash App's card page. A big pink panel holds a rack of card styles hanging from hooks on a rail, fanned in perspective, with the statement beside it. There is no logo on the cards, a few designs are shown as examples, and the copy makes no promise about how much a crew can customize. The rack sways a little when the page moves.
8. **Built for crews, not debt**, then the **FAQ** and the **waitlist**: name, email, optional school and crew, a handle with a platform picker, and a crew link.
9. **Footer:** the logo, links, the fine print and the photo credits.

## Prototype options (colour and font)

The pink accent is the default. The three dots in the nav (inside the menu on phones) switch to **Lime**, or to **Soft rainbow**, which gives each coloured field its own light hue. Every option keeps the same ink and buttons. Below the colours, a **font slider** tries the headings in 12 display faces (Fraunces, Titan One, Unbounded, Bricolage Grotesque, Syne, Dela Gothic One, Shrikhand, Bagel Fat One, Lilita One, Righteous, Rubik Wet Paint, Climate Crisis). Both choices are remembered in the browser.

`FEEDBACK.md` keeps the founder's likes and dislikes. Read it before each round.

## Boards (not part of the site)

- `mockups/liquid.html`: seven subtle drip and liquid backgrounds on pastel pink (round 2).
- `mockups/drippy.html`: eight Drippy character options, at full size and at avatar and icon size.

## Background mockups (round 1)

`mockups/board.html` is a separate board, not part of the site. It shows eight no-white background options as screenshots of this page with only the backgrounds changed:

- **A.** A rainbow wash down the whole page.
- **B.** Pink and sky alternating.
- **C.** Pastel blocks.
- **D.** Bold blocks in the logo's colours.
- **E.** The logo's coins and bills, blurred, in pool water.
- **F.** 70s rings.
- **G.** Pastel blocks with coins.
- **H.** Pastels with bold accents and coins.

The shots come from `mockups/src/shoot.js` (run it with the prototypes folder served on port 8765 and an output folder as its argument). It layers each option's CSS from `mockups/src/options.js` over the real page. The coins, bills and drops in `mockups/fx/` are the cutouts from the logo (also in `../v9/assets/logo/`).

## Photos

All photos are from Unsplash. `assets/photos/credits.json` records the photographer and link for each, and the footer credits every photographer whose photo the page uses (`src/used-photos.json`). Round 11 added 23 new college-aged photos: campus, dorm, studying, pickup basketball, intramural soccer, hiking, pizza and tacos. Round 13 added 11 more for the whirlpool: game day, a beach day, skating, picnics, karaoke, a road trip, a couch movie marathon, a cocoa night, a coffee run and finals week. Photos with drinks or revealing outfits were left out. The four hangout cards the founder picked keep their photos.
