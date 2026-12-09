# Round 14 · the landing, continuing from Fill the card

A copy of `r13c2/` (the before, untouched). Fill the card is rebuilt on `DESIGN.md`, and three options differ in where the money lands, calm to loud. The Pool page is the locked one (R13c option 2: the Pool's own light tint, the header in the page colour blurred, hairlines at line-tint). The Sky and Photo backgrounds are gone, and `?opt=` now picks the landing. Brief: `BRIEF.md`. Names, photos, places and amounts are examples ("Example" is on every screen).

Deep links:
- `?opt=1|2|3&s=review&p=fd&amt=40` opens the review with Fill the card.
- Add `&r14=land` to play a fill past the line and the landing straight away.
- Add `&still=1` for no motion and no switcher. With `&r14=land`, it shows the settled landing.
- `?opt=N&s=home` starts from Home: + → pick → amount → Review.

## Shared: Fill the card, on the system
- **Page** (options 1 and 3):
  - The Pool's light tint (`--t-pool-tint`, so a sky or sun Pool gets its own).
  - A 44 round white back button with the hairline shadow (the Pool page's), and "Example" in caption ink 3.
  - The title in `display` 34: "Add $40 to Friday dinners".
  - Three rows in 14 ink 2 with 20px icons and `line-tint` hairlines between them: "6 members will see it", "From your bank •• 4321", "Lands when your bank sends it".
  - Nothing else.
- **The card**:
  - 350 × 300, side margins 20, its bottom 32 above the safe area, radius 22.
  - The hairline shadow at rest and the float shadow while held. No outline.
  - On top, the cover photo. The name is 16 body-strong white and the balance is `money-row` 20 Titan One white, on a soft ink scrim at the top only.
  - It is Home's front card: same photo, name and balance placement.
  - The photo keeps its size and place from the top, so tilt and a taller card show more of it, never a gap.
- **The water**:
  - It is the Pool page's water, one engine (`R12.kit.Fluid`, replaced by r14.js and used by r13c.js too).
  - #D93042 at the surface deepens to #A3101F. The surface line is 1.2pt white at 62%.
  - A slow 2.2pt swell, at the Pool page's speed, so the hand-over in option 3 is seamless. Tilt with the phone (asked on the first tap).
  - At rest the level is 40% of the card. The line is at 74% (+$40 = 102pt of thumb travel).
- **The gesture** (iOS Control Center slider; [TIDE volume slider](https://mobbin.com/screens/a0bae066-0204-44b5-b7b6-7b506fbc8531)):
  - Put a thumb anywhere on the card and drag up. A 36 × 5 white grabber at 70% floats on the surface.
  - The level follows the thumb on a critically damped spring (ω 25, so 80ms behind). Past the line the water resists (a quarter of the travel, at most 16pt).
  - The water enters as a volume source at the thumb's x: 17% mounds under the thumb, the rest spreads. Waves run to the walls and back.
  - The level is the volume: what the source adds is what rises.
- **The count**:
  - "+$0" to "+$40" in `money-hero` 34 white, in $1 steps.
  - It rides 22pt under the lowest point of the surface across its width, so the surface never crosses it.
  - One tick per $10. From $34 a stronger tick every $2 ($34, 36, 38, 40): the crescendo. A one-time hint, "Drag up to add" (14 white), goes on touch.
- **The line**: 1.5pt solid white at 50% across the card, under the water, so the water swallows it.
- **Let go past the line** (or flick from beyond half way fast enough to carry it there):
  - The thumb's velocity carries on. The surge spring's damping is chosen so the level runs 6.5–10pt past (faster runs further).
  - At the peak: four flat droplets thrown from the thumb's x (they fall back inside the card and ripple), `thump()`, and the soft plop (WebAudio, ambient, so it follows the silent switch).
  - Then a damped settle (0.8s). Measured: 6.2–8.6pt past, settled inside a second.
- **Let go short**: the source reverses (it drains at the thumb), the level springs back to the balance (ζ 0.68) and sloshes.
- **A tap** (no drag) lifts the water a little and lets it fall: it teaches the gesture and commits nothing.
- **Two colours** (on its way):
  - From the peak, the new $40 is the top layer, flat #D93042. The settled water below deepens #A3101F → #730816.
  - One soft 3pt edge between them, with no line and no glow.
  - The edge moves with the surface in proportion to its depth (linear shallow-water motion). Never mixed with white.
  - The balance stays $240. Copy always says on its way.
- **Reduced motion**: no waves, no crown, no swell. The level eases to its target with a 50ms time constant (about 200ms), and the ticks still fire. Interface steps become cuts or wipes.
- **`data-confirm`**: the visually hidden "Add $40 to Friday dinners" button (keyboard, screen readers) plays the same fill for you. A polite live region says "$40 is on its way to Friday dinners."

## The three landings
Each one continues from the settled card, with no restart. Each one ends on the Pool page: your add is "You added to the Pool · On its way +$40" (a receipt row; option 2 shows its bubble), and the water rises 12pt (0.3pt per dollar, 116 → 128) with the new layer on top.

**1 · In the card** ([Apple Wallet presenting a card](https://mobbin.com/screens/a0767397-5473-4536-944a-d4d3bdc48958), [Cash App's receipt with one Done](https://mobbin.com/screens/105f3eb7-28e8-48b2-9d8b-e38be152fce7))
- Motion:
  - The title, rows and back button fade (140ms), and the count sinks out of the water (a wipe, never a pink fade).
  - The card lifts to the upper middle on a spring (ω 21, ζ 0.8: about 95% there by 240ms, then a 6pt settle).
  - It grows a third taller: 300 → 400. It already spans the full content width, so it grows in height and the page padding stays 20.
  - The water stays where it is, so more of the group shows above it. The water lags (a damped offset driven by the card's acceleration) and sloshes, then settles with the two layers. Tilt still moves it.
- Under the card:
  - "+$40" in `money-hero` 34 ink, with "on its way" in body-strong on its baseline.
  - "Lands when your bank sends it" (14 ink 2).
  - Five faces at 32, overlapping, with "Kayla, Nia and 3 others will see it" (14).
- At the bottom: "Add a photo" (quiet, 44) and Done (sun, 52, full width). Done → the Pool page, where the water rises 12pt as you arrive.
- Eye path: the card (what you have, with your $40 on top) → "+$40 on its way" (what happened) → Done.

**2 · In the Pool** (Apple Pay's sheet over the app; [Revolut's payment bubble](https://mobbin.com/screens/d268bfb6-1acc-4b43-926b-a578672c1e43); Messages' send)
- The sheet:
  - The review is a white sheet (radius 30, grabber) over the Pool page. It holds the title in `display-pool` 26, the rows and the card.
  - The page behind dims itself (ink at 34%) and scales to 0.94 with rounded corners. The frame around it stays the Pool's light tint, not iOS black: light only.
  - It is a `<dialog>` opened with `show()`. The page and tab bar are inert, focus goes to the title, and Esc or a tap above the sheet closes it (focus goes back to the bar's +).
  - Not `showModal()`: the prototype's rating panel has to stay reachable over it (see below).
- On commit:
  - The sheet drops away (240ms ease-out) and the page comes back to 1.0.
  - Your moment glides up out of the bar into the end of the chat, on your side, with no fade. It is the glossy card part as a bubble: red-2 → red-3, radius 22, 240 wide. It holds "+$40" in `money-hero` 34 white, then "On its way" and "Lands when your bank sends it" (14 white, 7.9:1 on red-2). Your face is at its foot.
  - A bead swells under your face and falls as a teardrop into the water (R13c's drop, same physics): crater, crown, jet. The water rises 12pt with the new layer on top.
  - The bar's field reads "Say something about it…" for 6 seconds. No focus, no keyboard. Nothing to tap: you are home.
- Eye path: the balance in the header (what you have) → your bubble and the water rising (what happened) → the bar (what you can do).

**3 · The whole screen** ([Wise "It all adds up"](https://mobbin.com/screens/7454f035-bfdb-44cf-ae59-67a1b02622b5); R9's lock "The pool fills")
- The open:
  - 150ms after the peak the card opens into the screen. Its corners go 22 → 0 and its edges go to the screen's, in 280ms ease-out.
  - It is one canvas, resized every frame. The engine's column count is fixed, so the water never starts over. Droplets in the air keep their place relative to the water.
  - The surge keeps pouring at the thumb's x (13% mounds there, over a 64pt Gaussian). One big wave runs up the screen: its crest reaches 61% of the height (measured). It reflects off the side walls and settles at 56%.
  - The new layer's share grows to 62% of the water.
  - Above the water, the card's photo (its own size, so never blown up) with the name and balance under the status bar.
- Over the water:
  - "+$40" in the proposed `money-display` 64 Titan One white.
  - "heading to Friday dinners" (16 body-strong white).
  - "Lands when your bank sends it" (14 white, 4.72:1 on #D93042, all on the flat top layer).
  - The faces, then "Example".
  - The words arrive with a wipe and an 8pt rise, never an opacity fade (white over red would pass through pink).
- Done:
  - The ink button (DESIGN.md: the one action on coloured backgrounds).
  - Done → the water drains to the Pool page's level as the photo gives way to the page's tint and the Pool page shows through above it, in one motion (a spring of about 0.8s). The swell grows to the Pool page's.
  - Then the Pool page's own water and bar take over at the same level and layers.
- Eye path: "+$40" (what happened) → the Pool's photo, name and balance (where it went) → Done.

## Keep or cut, one piece each (clips in `/home/claude/judge/r14/ex-*.webp`, strips `ex-*-strip.png`)
- `follow`: the water follows the thumb, waves run off it.
- `count`: the amount on the surface. A dot in the clip only marks each tick.
- `line`: reach the line and let go: surge, crown, settle, layers.
- `drain`: let go early: it drains and sloshes.
- `twotone`: the two layers on their way, close up, rocked.
- `tilt`: the card's water tilting.
- `present`: option 1, the card lifts and grows.
- `sheet`: option 2, the sheet drops away.
- `moment`: option 2, the bubble, the drop, the rise.
- `flood`: option 3, the card opens into the screen and the water surges.

## Proposed tokens (gate questions; DESIGN.md is unchanged and lint-clean)
1. **`typography.money-display`**: Titan One 64, line height 1, tabular. Option 3's "+$40" only. In `r14.css` as `--text-money-display`.
2. **`components.water-on-its-way`**: the two layers.
   - The top layer is `{colors.red}` flat. The settled layer runs `{colors.red-2}` → `{colors.red-3}`.
   - One 3pt soft edge between them.
   - A stretch of the existing `water` part: a new state, not a new part.
3. **`components.fill-card`**:
   - `rounded.card`, 350 × 300, the hairline shadow at rest and the float shadow while held.
   - The photo scrim is ink 64% → 30% → 0 over the top 88pt.
   - A grabber 36 × 5 at white 70%, and the line 1.5pt at white 50%.
   - Rest at 40% and the line at 74% of the card's height.
4. **Motion**: a 280ms morph duration (option 3's open) outside the 140–240 interface range, named for that one use.
5. **Tab bar labels**: 11 → 13 (`caption`). They were the last text under 13 on the add flow's path (Home). Applied in `r14.css`, scoped to `html.r14`.

## Files
- **`r14.js`**: the round. Its parts:
  - The extended `Fluid`: a volume source, the crown, two layers, a fixed column count for per-frame resizing, `spread`.
  - `Card`: the gesture, the count, the ticks, the surge, the drain, the tap hint, the scripted thumb.
  - The review page and sheet, the commit, the three landings, Done, deep links, and the switcher's `R14.play`.
  - `R14.hold()`, which the judge uses to keep single-piece clips on the card.
- **`r14.css`**: every value is a token from `tokens.css`, except the proposed `--text-money-display`.
- **`app.js`**: hooks only. `renderReview`, `toReview`, `confirmAdd`, the dupe's "Add another", `showReview` and the `s=review` boot hand over to `R14`. `P8.x()` also exposes `paint` and `commit`.
- **`r13c.js`**:
  - The page background is fixed to option 2, and `L14` is read from `?opt=`.
  - The level counts money on its way (`HOLD` keeps it back until it lands). `layer()` draws the two layers.
  - Option 2 draws your pending add as the bubble (`b-mb`), which glides up with no fade.
  - It exposes `drip`, `level`, `layerB` and `holdPend`.
- **`switcher.js`**:
  - Titled "Round 14 · the landing". Options 1 In the card · 2 In the Pool · 3 The whole screen.
  - See it: the review, a fill (drag up, let go short), the landing.
  - Rate, Keep or cut for the ten pieces, and Copy my ratings (`r14-ratings`, a `KEEPCUT follow=keep …` line).
- **`index.html`**: loads `r14.css`, and `r14.js` between `r12.js` and `r13c.js`.
- **`tools/judge.py`**:
  - Writes the stills, the before/after pairs, the ten clips and strips, and the checks.
  - Uses the paused fake clock in 1/24s steps. CSS transitions are held and stepped with the clock, so every frame is reproducible.
  - Output goes to `/home/claude/judge/r14/`.

## Checked (Playwright, Chromium, 390x844 @2x, routes, no server): 48 of 48
- Each option:
  - Past the line commits. The money is on its way and the balance stays $240.
  - It ends on the Pool page with the receipt, and the water is 128pt with the layer boundary at 116.
  - Short drains back to +$0. A fast flick commits.
  - The keyboard `data-confirm` commits.
  - Reduced motion commits with no crown and reaches the Pool page.
  - Tilt moves the card's water (53–56pt slope at `T.g` 0.3).
  - Home → + → pick → amount → Review → fill commits.
- No console errors, no horizontal overflow.
- No text under 13 on the review, the landing or the Pool page. Sizes in use: 13, 14, 16, 20, 26, 34, and 64 in option 3.
- The surge runs 6–10pt past the line after a fill, a flick, and a slow fill let go at rest, and settles inside a second.
- `npx -y @google/design.md lint DESIGN.md`: 0 errors, 0 warnings (DESIGN.md not edited).

## Not checked, or doubtful
- **No real iPhone**:
  - iOS haptics through the switch trick, the motion permission and real tilt.
  - The WebAudio plop under the silent switch.
  - Safari's per-frame canvas resizing in option 3 (a 780 × 1688 backing store every frame for 280ms).
  - `inert` and `dialog.show()` in Safari 17.
  - Not deployed (as instructed). No BrowserStack.
- **Physics honesty**:
  - The level's overshoot is the pour running past and back. The mean level does go 6–10pt over and returns.
  - Option 1's lag is a damped offset driven by the card's acceleration, a stand-in for inertia that always returns to zero.
  - Option 3's water grows to fill the screen: the card "opens into the Pool". That volume is not conserved, on purpose.
  - The card's layers are a gauge. $40 is 102pt against $240's 120pt, so the add reads at gesture scale, not to scale.
- **The grabber**: white at 70% over the red reads slightly pink (the brief's value, kept).
- **Single pointer without dragging**: a tap only hints. The non-drag path is the hidden keyboard button, so a sighted user who cannot drag has none. Open question: a visible "Add $40" fallback?
- **Option 2's sheet**: a non-modal `<dialog>` with an inert page instead of `showModal()`, so the prototype panel stays usable. In the real app it would be `showModal()`.
- **The photo**: the cover is 480 × 480, so in option 3's full-width top it is upscaled about 1.6× (as on Home's card).
