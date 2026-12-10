# Round 14 · the landing, continuing from Fill the card

A copy of `r13c2/` (the before, untouched). Fill the card is rebuilt on `DESIGN.md`, and three options differ in where the money lands, calm to loud. The Pool page is the locked one (R13c option 2: the Pool's own light tint, the header in the page colour blurred, hairlines at line-tint). The Sky and Photo backgrounds are gone, and `?opt=` now picks the landing. Brief: `BRIEF.md`. Names, photos, places and amounts are examples ("Example" is on every screen).

Deep links:
- `?opt=1|2|3&s=review&p=fd&amt=40` opens the review with Fill the card.
- Add `&r14=land` to play a fill past the line and the landing straight away.
- Add `&still=1` for no motion and no switcher. With `&r14=land`, it shows the settled landing.
- `?opt=N&s=home` starts from Home: + → pick → amount → Review.

## After the real-iPhone check (9 Dec)
- On iPhone 15 Safari the visible screen is about 390x664 with the toolbar, and option 2's sheet covered the whole Pool. The sheet's card is now `clamp(260px, 100dvh - 400px, 400px)` (400 at 844 tall, 260 on a short screen), so the Pool's header stays in view above the sheet.
- A short card gets a shorter travel to the marks (`min(120, 36% of the card)`), so less of the photo goes under water. At 260 the front row is still partly covered when full: the cost of a short screen.
- Checked on a real iPhone 15 (iOS 17.3, Safari, BrowserStack): option 1's review, all three landings, option 2's sheet.

## Final polish (after the second and last judging, `FIXES-2.md`; this wins over the sections below)
**Fill the card**
1. "+$40" rests in white at 80%: 3.5:1 on #D93042, passing 3:1 for large text. A solid white copy over it is clipped from the bottom by the fill fraction, so the number fills with the water. Ticks and crescendo are as before.
2. Faces stay dry: the photo is placed from its own landmarks, never scaled below the card's width.
   - The table line under the front row's chins sits at the marks. The front row's eyes are 45–51pt above them (checked).
   - A mirrored copy continues the photo under the water, so a far tilt never shows an empty band.
3. The drag to the marks is 120pt. Rest is the larger of 96pt and 22% of the card.
   - Within $4 of the marks, the edge marks go from white at 70% to full white with the crescendo.
   - The card in option 2's sheet is 400 tall, so the crop has room.

**1 · In the card**
4. The card goes back to Home's proportion: 350 × 300 on screen, with no stretch.
   - Its bottom edge rises on one spring, and the photo moves up to the faces (the standing friends' heads near the top).
   - The water rides the table line, so it settles below the faces: the surface is 72pt under the eyes (checked).

**2 · In the Pool**
5. The bubble takes the `bubble` part's radius (20) and padding (12). Its colour stays the water's red.
6. The drop is the locked teardrop at full size (bead, neck, tear, crater, crown, jet; 22pt for $40). Your moment has 56pt of room under it so the fall reads.
7. Your face fades about 600ms after the drop and its column closes (200ms), so the bubble glides to the edge as your own messages do. The chat then glides so the header's edge falls between messages.
8. The page behind the sheet dims with ink at 10% and scales to 0.94.

**3 · The whole screen**
9. The words sit 32 above Done (checked). The photo block is 300 at most, cropped to the faces (the standing heads to the table).
   - The photo rides on the water as it surges: its table line stays at the surface, and it never comes away from the card's top edge.
   - "+$40" stays 64.

**All landings**
10. The composer is level whenever the water is at rest (no wave above 3.5pt besides the swell and the hand sway) and always while its field has focus, even tilted. Checked after every landing.

## Fix pass 1 (after three blind judges, `FIXES-1.md`)
**Fill the card**
1. At rest the card shows "+$40" (34, white at 55%) with "Drag up to add" under it. No "+$0", no counting digits.
   - The amount firms up to 100% white by the marks. The ticks carry the count: one per $10, then every $2 from $34.
   - "Drag up to add" stays until 20% of the travel, then fades in 140ms. It comes back after a drain.
2. The full-width line is cut. Two 14 × 2 white marks with a 1px ink-24% edge (`--rim`) sit at the card's edges at the $40 level. They are under the water, so the surface swallows them, and they go after the peak.
3. One colour in the card: the Pool's glossy water only (#D93042 → #A3101F). The two layers live only on the Pool page's water (the 12pt layer on top). Option 1's end and option 3's flood have no stripes.
4. The card fills the room under the rows, 24 below them: 300 to 500 tall, its bottom 32 above the safe area.
   - It is 491 at 390 × 844 with no safe areas, and about 415 on an iPhone 15.
   - Rest is 30% and the marks 62% of its height, so the faces stay above the water longer.
   - The photo is cropped from the top (bottom-anchored, 124% tall).
   - In the sheet (option 2) the card is 360.
5. One people line everywhere: "5 friends will see it" (the review row, and next to the faces in options 1 and 3).

**1 · In the card**
6. The card keeps its shape. It gets one uniform scale with its water in proportion, laid out from the bottom (Done, then the words, then the card, 24 apart). The scale is capped at 1.06; it is 1.0 at 390 × 844.
7. "+$40 on its way" and "Lands when your bank sends it" fade in (200ms) from the first frame of the lift. The faces and the buttons follow 80–200ms later.
8. "Add a photo" is DESIGN.md's quiet button (soft, 44, full width), right above Done, with no gap above it.
9. Done: the card slides down (240ms ease-out) into the Pool page, which is already drawn under it. The page's tint clears, then the water rises 12pt.

**2 · In the Pool**
10. The bubble is the water's own red (#D93042 → #A3101F), radius 22, holding only "+$40" (Titan One 34 white, 4.7:1).
    - Under it, outside, one caption in 13 ink 3: "On its way · lands when your bank sends it".
    - Your face is at its foot.
11. It is sent like a message: it leaves the bar (right end, scale 0.84 → 1) and flies to its place while the chat glides up to make room. It never comes out of the water and never fades on red. Then the caption and face fade in, and the drop falls.
12. The bar follows the best-fit line under its whole length (15 points, so short ripples cancel). It tilts at most 2° and is critically damped. Measured: 0.3° a second after the drop, never more than 0.6°.
13. The sheet:
    - The page behind dims with ink at 20%.
    - Its top (grabber, title, rows) drags it down: past a third, or a flick, closes it; otherwise it springs back.
    - `user-select: none`. One "Example" on screen (the Pool page's header line).

**3 · The whole screen**
14. One layer: #D93042 flat to the bottom edge. Ink on #D93042 is 3.02:1, and any deepening (even toward #C42438) drops the ink Done under 3:1, so the water does not deepen.
15. A 120pt soft ink scrim (64% → 30% → clear) sits behind "Friday dinners" and "$240", which now sit 36pt down (below the status bar: safe area + 12, at least 24 + 12).
16. "Example" sits under "Friday dinners" from the first flood frame. The second one in the text block is gone.
17. "+$40" stays at the proposed 64 (the gate question). Against the screen: 64 over 16/14 text and 32pt faces, centred in the clear red under the photo. No other element is above 16.

**Pool page after the landing (all options)**
18. `R13B.tidy()` keeps the chat at its end on the bar. If the header's bottom edge would cut through a line of text, it adds the smallest bottom spacer (at most 48) so the edge falls between messages. A check on every option finds no text crossing the edge.

## Shared: Fill the card, on the system (as first built; where fix pass 1 above differs, it wins)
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

## The three landings (as first built; fix pass 1 above wins)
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
0. **`components.bubble-money`** (option 2): a variant of `bubble`, with the same radius 20 and padding 12, filled with the water's red (`{colors.red}` → `{colors.red-2}`) and holding only the amount in `money-hero` white. A caption in `text-caption` sits under it.
1. **`typography.money-display`**: Titan One 64, line height 1, tabular. Option 3's "+$40" only. In `r14.css` as `--text-money-display`.
2. **`components.water-on-its-way`** (now the Pool page's water only, not the card's): the two layers.
   - The top layer is `{colors.red}` flat. The settled layer runs `{colors.red-2}` → `{colors.red-3}`.
   - One 3pt soft edge between them.
   - A stretch of the existing `water` part: a new state, not a new part.
3. **`components.fill-card`**:
   - `rounded.card`, full content width, filling the room under the review's rows (300–500 tall; 360 in a sheet).
   - The hairline shadow at rest and the float shadow while held.
   - The photo scrim is ink 64% → 30% → 0 over the top 88pt (120 when it opens into the screen).
   - A grabber 36 × 5 at white 70%. Two 14 × 2 white marks with a `--rim` edge at the target.
   - Rest at max(96, 22%) and the marks 120pt above it. The amount rests at 80% white and fills solid from the bottom.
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

## Checked (Playwright, Chromium, 390x844 @2x, routes, no server): 65 of 65 (final polish)
- Added in the final polish: 120pt travel and dry eyes, option 1 at 350 × 300 with the water below the faces, option 3's words 32 above Done with a ≤ 300 photo block, the option 2 bubble's radius, padding and face, and the composer level at rest and with focus.
- Added in fix pass 1:
  - One colour in the card, and the two marks with no full-width line.
  - The flood is flat #D93042 behind the ink Done.
  - The bar is level a second after the drop.
  - One Example on the sheet screen, and dragging the sheet down cancels.
  - The header edge falls between messages on the Pool page after every landing.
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
- **The resting "+$40"**: now white at 80% (3.5:1). It still reads a touch pink at rest.
- **Option 2's room under your moment**: the 56pt that lets the drop fall stays as space above the water after it lands. It does not collapse, because the chat never slides down.
- **Option 1's presented card** sits in the middle, with open tint above it (laid out from Done upward, so there is no gap above the buttons).
- **The cover's landmarks** (table line, heads, eyes) are measured for the hot pot photo. Another Pool's cover would need its own, which a real build would get from a face detector.
- **Thumb travel**: the taller card means 157pt from rest to the marks at 390 × 844 (about 133 on an iPhone 15). It is calmer, but a longer drag.
- **Single pointer without dragging**: a tap only hints. The non-drag path is the hidden keyboard button, so a sighted user who cannot drag has none. Open question: a visible "Add $40" fallback?
- **Option 2's sheet**: a non-modal `<dialog>` with an inert page instead of `showModal()`, so the prototype panel stays usable. In the real app it would be `showModal()`.
- **The photo**: the cover is 480 × 480, so in option 3's full-width top it is upscaled about 1.6× (as on Home's card).
