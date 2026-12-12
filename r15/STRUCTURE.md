# Round 15 · the card

A copy of `r14/` (the locked R14 app: Fill the card landing as option 2, the R13c2 Pool page), with the card screen added in `r15.js` and `r15.css`. `r14/` is untouched. Brief: `BRIEF.md`. References: `REFS.md`. Names, photos, places, card numbers and amounts are examples ("Example" is on every screen, once).

## Lock fixes (12 Dec, after the three judges): this section wins over everything below, the Lock section included
Brief: `FIXES-LOCK.md`; verdicts: `verdicts/*-lock.md`. Before and after in `/home/claude/judge/r15b/` (after re-rendered; before unchanged, from 0d55013). Checks: 85 of 85 (`tools/judge.py`).

**The freeze** (`Ice()` in `r15.js`, `.r15-ice` and `.r15-xtal` in `r15.css`)
- **Fronts (fix 1).** One seeded arrival map: frost nucleates in the four corners (first, 1.4× faster) and at points every 30–50pt along each edge (each starting 4–30 later, growing 0.72–1.22×). Each grows as a rounded lobe; the lobes merge and meet unevenly, with a fine seeded wobble; the last water is a small irregular pool off centre. The mask feathers 16pt. When it closes there is no box: the pane is one colour edge to edge (checked: centre and six edge points within 0.4% luminance).
- **Colour (fix 2).** The pane is one even colour over the water: Pool red (#D93042) under a 22% white veil, then a 14% sky-3 (#DDF4FF) wash, opaque, with the faint grain and a 6px backdrop blur. The red is cooled 14% (within 15%).
  - **Sky 14%, not ~10%**: with 22% white and 10% sky over the card's red gradient, the top band lands where neither white (about 3.6:1) nor ink (about 4.3:1) passes 4.5:1. An even colour at 14% puts every ink word at 4.73:1.
- **Crystals (fix 3).** A 2x canvas of short fronds (10–60pt from the edges, 22–60pt fans in the corners), 1pt stems and 0.75pt side branches every 2.2–4pt, at most 7pt long. Dense along the edges and corners; nothing grows in the middle except the longer fronds reaching in; no stars. White 45% as they grow, settling to 25% when the ice closes. None within 12pt of a word box (kept 13.5pt from each box so no antialiased pixel lands inside 12; checked: 0 pixels).
- **Words (fix 4).** Each word is a white copy and an ink copy. A word switches once, as a whole word, in a 120ms left-to-right wipe across its own box, starting only when the ice has covered all of the box (its latest point plus half the feather). Checked frame by frame: never partly switched under open water, 2–3 frames each, never back. Unfreeze reverses it. Reduced motion: a 200ms crossfade, every word cuts at the midpoint.
- **Frozen after a tilt (fix 5).** Over the photo gap the pane is a light veil (white with a touch of sky) at 10% and the 6px blur, so the photo keeps its colour, never grey, never desaturated; the water below is the even ice colour. The words over the photo stay white (5.06 and 4.71:1); the words on the ice turn ink (4.73:1).
  - **Veil 10%, not ~20%**: white "Friday dinners" on the blurred photo gets 4.53:1 at 12% and fails at 20%; 10% gives 4.71.

**Pay**
- **Done shows the drop (fix 6).** On Done the slosh dips the surface into view and it holds 18pt below the card's top (the scrimmed photo above it) for the 900ms Done beat, its waves settling so the line is even; then the presentment drops to the snap and the locked tap moment follows. Checked: held 18.0pt, no frame across a word.
  - **18, not 19.2**: the top words' boxes start 19.2pt down, so a line at 19.2 would touch them. 18 is within the brief's 19 ± 2.
- **"Example" (fix 7)** (13, ink 3) under the subline on "Hold near reader" and on "Done". The glyph-and-words block is centred between the card and Cancel (checked within 0.5pt).
- **"Tap to pay" (fix 8)** replaces "Pay" on the sun; frozen, it still reads "Unfreeze to pay".

**The tilt (fix 9)**
- The surface line never sits across a word. For each word, the levels that would put the line inside its box (1.2pt margin, using the surface's real shape over the box) are forbidden; the water holds at the edge and crosses in one frame once it is meant to be past.
- As the phone levels, the slope flattens first (the tilt's pull off and the waves relaxed, about 150ms) with the level held, then the level rises fast across the top row. Checked: 0 frames with the line across a word box, tilting, holding or refilling.

**Not taken** (per the brief): moving money at Done on the Pool page; one pill for Details and Freeze.

## Lock (12 Dec): his ratings in; this section wins over everything below
Ratings: option 1 yes 8 (locked), option 2 yes 7 (folded into 1), option 3 no 4 (cut), the tap yes 8. Keep or cut: stack cut, the rest kept. Brief: `LOCK.md`.
Before and after (from 0d55013 by `git worktree`, never by hand), clips and strips: `/home/claude/judge/r15b/`. Renderer: `tools/lock.py`.

**1 · Option 1 is the card screen**
- `/r15/` opens option 1. Options 2 and 3 stay reachable by `?opt=2|3` for the record only. The switcher marks 1 locked, 2 folded into 1, 3 cut, and has a fresh board (`r15-lock-ratings`).
- The header is option 2's, as he rated it: X (44, round) left, "Card" centred, and on the right the two labelled 44 round controls, Details (eye) and Freeze (line snowflake). Captions are 13 ink 2, inside the 20pt margin (measured 365). The labels change to "Hide" and "Unfreeze"; pressed, the circle turns ink.
  - They are two soft circles, not one pill, as in option 2 when he rated it.
- The body as before: the card, the balance with "Example", the Who can use it row, Your spends. The old sun "Show card details" and the round Freeze beside it are gone.
- One sun, Pay, low and full width (350 × 52). Frozen, it reads "Unfreeze to pay": one tap melts the ice, then Pay goes on (checked).
  - **52 tall, not the brief's 56**: 52 is DESIGN.md's primary button and every other sun in the app. Say if you want 56.

**2 · Pay: your card, ready at the reader** (Apple Pay's presentment in Apple Wallet, [f6094101](https://mobbin.com/screens/f6094101-de0a-445d-bb32-19b0f938bdc3); the "You paid" sheet, [25fc692d](https://mobbin.com/screens/25fc692d-19a1-4de4-a63f-b0a6ecca0bd6))
- The sequence:
  1. Tap Pay. The sheet's content steps back (fades and drops 12pt, 180ms) as a plain white screen comes up (the page bg, not grey, not dark). Card present lifts the card to the top (56 under the safe area) on its spring, its water lagging.
  2. Under it, the Face ID glyph (the one Details uses, in ink, 64) draws and resolves to a check.
  3. Then "Hold near reader" (16 bold) and "Pay with your Pool card •• 2048" (14 ink 2), with a quiet ink contactless glyph (28) breathing in opacity, 70–100% every 1.6s. A quiet Cancel (44) sits low.
  4. The demo reader answers after 1.6s: a success haptic, an ink check in a circle that draws in, "Done" and "$64 at Seoul Garden". The card's water drops 19.2pt (0.3pt a dollar) with one slosh.
  5. After 900ms the presentment drops away (the screen fades, the card slides down, 240ms). The snap sheet comes up over the Pool page with no banner, because you paid inside Pool. From there it is the locked tap moment: the shutter, your photo and −$64 rise, the water lowers 19.2pt, $176.
- Before the snap, the Pool page is drawn again with your vote on Seoul Garden: you voted, you went, you paid.
- Cancel and Esc bring the card screen back.
- Deep link `?opt=1&s=card&p=fd&r15=pay`. Switcher: "Pay at Seoul Garden".
- **The 19.2pt drop on a covered card**: the covered card's surface rests 28pt above the top, so after the drop it still rests 8.8pt above it. The money leaving shows only as the slosh, which dips the surface into the card for a moment. A visible resting gap of 19.2pt would put the waterline across "Friday dinners", which the locked card never allows.
- **How it works for real**:
  - On iPhone, Pay opens Apple Wallet with the Pool card ready (an issuer app can present its own card in Wallet), and Apple's own sheet looks like this.
  - A presentment drawn fully by Pool needs Apple's NFC & SE Platform entitlement: iOS 18.1 or later, the United States is an eligible territory, and it requires an agreement with Apple that "includes commercial terms and any applicable fees" (checked on [Apple's NFC & SE Platform page](https://developer.apple.com/support/nfc-se-platform), 12 Dec).
  - On Android: Google Wallet, or Pool in-app through host card emulation (HCE).
  - If the card isn't in Apple Wallet yet, the sun reads "Add to Apple Wallet" first. Not built: the prototype assumes the card is added, as its "In Apple Wallet ✓" row said in option 2.

**3 · Tilt: a real gap** (his note: "have the level go lower when the phone tilts")
- At rest the card stays covered (locked). Tilting now drops the level as well as sloping it.
  - The gap grows with the tilt to a third of the card at 25° (measured: mean 74pt, 33%; least 56pt).
  - In the gap is the Pool's cover photo at full strength, under a top scrim. The surface line is the Pool page's (white 62%, 1.2pt).
- The slope is gentler than before (tilt gain 0.24): about ±20pt across the card at 25°, so the line stays under the top words.
- Level the phone and the water flows back up and covers the card, on a spring with one slosh (ω 8, ζ 0.55). The same rule runs in Card present and the Pay presentment.
- `&r15=tilt` and the switcher drive a scripted tilt (25° over 600ms, held), so it shows on a desktop with no motion permission.
- **The scrim is darker than Home's**. With Home's (64% → 30% by 48pt), "Friday dinners" measured 3.9:1 against the photo's brightest pixel. It now holds ink 62–66% through the word band (to 50pt) and clears by 100: "Friday dinners" 6.0:1, "Pool" 6.8:1.
- Reduced motion: no tilt motion, as before (the card stays covered).

**4 · Freeze: the liquid visibly freezes** (about 1.4s; ticks as the ice advances, a thump when it closes)
1. **The water slows and stops.** The press gives a small slosh: the surface drops about 20pt into the card, a small gap like the tilt.
   - The motion then damps out fast, and at 260ms the water stops: it is no longer stepped at all, so it holds the exact shape it had.
   - Frozen, tilting moves nothing. Freeze it while tilted, level the phone, and the surface stays slanted (checked: the gap and the slant unchanged to 0.01pt).
2. **Frost crystals grow in from the edges and corners.**
   - They are feathery fronts like frost on a window: about 3,800 thin strokes from a fixed seed (the same every time).
   - A slightly curving stem grows from each edge every 16–32pt, with short side branches on alternate sides every 2.5–4pt that lean forward and shorten toward the tip. The corners fan in denser.
   - Strokes are white 70% at the front, 46% just behind it, and 24% once the pane has passed, so the pattern stays faintly visible. The stems from the top and bottom edges reach the middle.
3. **The water turns to ice.** Behind the fronts there is a frosted pane: a 6px backdrop blur and a pale veil (white cooled 15% toward the Pool's tint) with a faint fine grain.
   - It is a little thicker at the edges (55%) than in the middle (40%), as frost is. Its front follows the crystals: a slow seeded wobble of ±9pt, feathered 22pt, so it never comes in as a rectangle.
   - The card ends as a frosted pane, with the crystals faintly visible.
4. **The words turn ink as the ice reaches them**: a wipe with the front, from the top edge down over the top row and from the bottom edge up over the bottom row.
   - Measured: white could not keep 4.5:1 on the pane. Ink keeps 6.2 on "Friday dinners" and "Pool", 5.1 on "Jordan" and "•• 2048". Frozen after a tilt: 5.0 and more.
   - Details on a frozen card print in ink.
5. The Freeze control turns ink with a white snowflake, reading "Unfreeze". The frozen line shows under the balance, and Pay reads "Unfreeze to pay".
- **Unfreeze**: the ice melts from the middle out (700ms; the pane and the crystals recede to the edges and vanish). The words go back to white with the same wipe, then the water moves again with one slosh and a soft haptic.
- Reduced motion: frozen appears in place (a 200ms crossfade of the pane and the crystals, the words switching at the midpoint), with no fronts and no slosh.
- Reference: Revolut's frozen card ([0566b7f8](https://mobbin.com/screens/0566b7f8-5da1-4e91-a6b8-74c9f2c48ab1)), frost over the whole card.

**5 · Cut**: option 3 and its stack, and option 2 as an option. Their code stays for the record; nothing links to them by default.

**Checked (Playwright, Chromium, paused clock, 390x844 @2x and 390x664): 79 of 79**
- Option 1:
  - Card present; one Example; text ≥ 13; every word ≥ 4.5:1 at rest.
  - The header controls labelled, 44, inside the margin. One sun, Pay (350 × 52). The Who row's hairlines and the 24pt gaps.
  - The tilt gap ≥ 30% (74pt) with the photo and scrim, words ≥ 4.5:1 on it, and the water covers the card again once level.
  - Details and copy, and the 60s hide.
  - The freeze, stage by stage:
    - The press moves the surface about 20pt, then it stops and holds.
    - Crystals grow (26k → 38k pixels).
    - The pane closes in the middle, with a 6px blur.
    - The words go ink at ≥ 4.5:1.
    - Pay reads "Unfreeze to pay".
    - Unfreezing melts it from the middle out, and the words go back to white.
  - Who can use it; Esc, X and drag close; `&still=1`; reduced motion (frozen in place, no fronts).
  - At 664: the card, the balance, Pay and Freeze in view, and the list under the dock's edge.
  - The tap path to $176, Post without a photo, the add flow, and DESIGN.md lint 0/0.
- Lock:
  - `/r15/` defaults to option 1.
  - Pay: face → ready → done → snap with no banner, Seoul Garden picked, then −$64, 19.2pt and $176. Cancel.
  - "Unfreeze to pay" melts the ice, then Pay goes on. The frozen tilt holds its slant, with words ≥ 4.5:1.
  - Pay at 390x664: the card, "Hold near reader" and Cancel in view.
  - Options 2 and 3 open cleanly (smoke checks).
- No console errors or overflow on any path. The older checks for options 2 and 3 (their stack, their gaps) no longer apply and were dropped.

**Doubtful**
- No real iPhone in this pass: the 6px backdrop blur on Safari, the per-frame mask on the pane, and real tilt are all unchecked.
- The crystals are drawn every frame for about a second (3,800 strokes at 2x). It is smooth in Chromium; a real iPhone should be checked.
- The frozen card is pale (the pane over red), closer to Revolut's frozen card than to a red card with frost on it. A lighter veil would put the words in the 4.5:1 dead zone, where neither white nor ink passes.
- The press slosh before the freeze is short (about 0.25s). In the clip it reads as a twitch, then the ice.

## Real iPhone check (11 Dec, BrowserStack iPhone 15, iOS 17, Safari)
- All three options, details, freeze and the tap ran on a real iPhone 15. One bug found and fixed: with the multiply layer in the card, Safari stopped clipping the card's layers to its 22 radius (square corners). Each painted layer now clips itself (`clip-path: inset(0 round 22px)`; option 3's water `round 23px`). Checks: 149 of 149.

## Final polish (after the second judging, `FIXES-2.md`; this section wins over everything below, fix pass 1 included)
1. **Option 3: the card in front is always the covered water card**, in your face layout: "Friday dinners" top left, "Pool" top right, the friend's 28 face and name bottom left, their last 4 bottom right, in white.
   - The tint is only for strips in the stack. A friend's card fills with the water as it comes forward (a 240ms wipe up). Your card drains to a tint strip reading "You" with your face (a wipe down).
   - Words on red arrive with a wipe, never an opacity fade.
   - Checked for Kayla, Nia, Jules, Owen and Tess: the water is shown, the layout is right and every word is ≥ 4.5:1.
2. **The Pool header in the tap path** computes the same as the Pool page's own, and as r13c2/r14: `#FCE7E9` at 82%, blur 24 with saturate 1.5. The blur was already above the asked 20px.
   - In Chromium the scrolling chat's text draws through the header's backdrop blur at any radius. Tested: 24px, 60px and none look the same, while a plain test page blurs fully. So raising the radius could not fix it.
   - The fix is an iOS scroll edge: the chat fades out under the header (a mask on the scroller, transparent above 8pt from the header's edge). Nothing behind the header reads; measured flat with the header's own words hidden, stddev 0.05.
   - The header itself is unchanged (82% plus blur 24, the locked part). The 8pt fade is a value DESIGN.md does not set. It applies to every Pool page in r15.
3. **The freeze is frosted glass on the rim**, not a glow: an element over the water with a 4px backdrop blur and white at 22%, masked to an 18pt rim (solid to 10, an 8pt feathered inner edge).
   - It closes in from the edges as the rim grows 0 → 18 (650ms, thump), and melts back on unfreeze (500ms).
   - The words sit 16–20pt in, so the rim never reaches them: frozen "Friday dinners" 5.7:1, "Pool" 6.0:1.
   - Reduced motion: the rim as a 200ms crossfade.
4. **The cover photo in the water**: 6% with a 2px blur. In the screenshots it reads as a soft texture under the water, not faces, so it stays.
5. **The spend rise** (Messages' send): the group appears whole, its bottom 8pt above the bar's top edge, at 0.92, and rises to its place at 1.0. It is aimed at its final place once the chat has glided up, so it never dips.
   - It is never clipped, never over the field, and right-aligned at 370 the whole way (measured).
   - It sits over the water and the fade, under the header and the bar.
6. **Drippy's vote**: the tap demo starts with your vote on Seoul Garden (checked, 3 votes), so the story reads: you voted, you went, you paid. Checked before your moment lands.
7. **Option 1**: the Who can use it row has hairlines above and below. It is 24 under the balance, and "Your spends" is 24 under it.
8. **Option 2**: the control row ends at the 20pt margin. The two columns are 64 wide with no gap, so "Unfreeze" ends at 365 (measured ≤ 370). The structure is unchanged.
9. **Option 3**: "Example" sits at the right end of the balance line, as in option 1. With a friend in front, it sits at the end of their latest line.
   - At 390 × 664 the caption under the stack ends under the dock's 24pt white scroll edge. The balance and its "Example" stay in view.
10. **The tap starts on the Pool page**, whose header carries "Example". The banner arrives over it.

**Not doable here**: a second candid table photo. The repo has one dinner photo (`img/hotpot.webp`) and the network is closed, so the snap, your Seoul Garden moment, Nia's hot pot and the card's faint cover share it. A real build would use the photo you take.

## Fix pass 1 (from the three blind judges, `FIXES-1.md`; this section wins over everything below)
**All options**
1. **Freeze, rebuilt.**
   - The ice is a frosted rim, not a wash: white 30% at the card's rounded edge, fading to nothing 40pt in (`(1 − d/40)^1.8`).
   - It grows in from the four edges on a smooth front feathered over 16pt, with no noise. It closes at 650ms with the thump and melts back the same way (500ms).
   - The water stills over 300ms. The red stays saturated: the whole-face cooling is gone.
   - Measured, frozen: "Friday dinners" 5.0:1, "Pool" 5.4:1, "Jordan" 9.1:1, "•• 2048" 8.9:1 (unfrozen: 5.7 / 6.1 / 10.5 / 10.6).
   - Reduced motion: the rim as a 200ms crossfade.
2. **The tilt peek is capped**: heavier water (damping 3.2) and a lower tilt gain (0.46).
   - At a hard tilt (0.45 rad, by hand over 600ms, or the clip's ±0.45 rock) the high corner shows 15–19pt.
   - The surface stays 3–6pt above "Friday dinners" and "Pool", measured every frame.
   - The unfreeze slosh shows about 9pt in the corner and stays 12pt clear of the words.
3. **A physical card**: on the card screen your card takes DESIGN.md's float shadow, plus a 1px inner top edge at white 16% (drawn above the water).
   - The water deepens to red 3 at the bottom, as on Home's front card.
   - The Pool's photo shows faintly through it (multiply, 10%). In the screenshots it reads as the photo under the water, not mud, so it stays. Every white word measures ≥ 4.5:1 with it.
4. **The minus in Titan One** amounts is still U+2212. It is drawn as one bar at the figures' weight (0.16em) and kerned shut (−0.04em), so "−$64" reads as one word on the bubble, the receipt rows (the Pool page's too), and the friends' moments. Option 3's strips set their amounts in Figtree 14, where the minus already reads.
5. **Your tap is $64**: the banner, the snap line, the bubble, option 1's row, the water down 19.2pt (measured 19.2), and the header $176.

**The tap**
6. **The rise**: the photo and the bubble rise as one group, right-aligned at the 20pt margin from the first frame (the right edge measured constant at 370).
   - They come up from behind the water: a clip at the surface's highest point under the group, so they never pass through the water or over the bar.
   - Your face sits in the right gutter over the bubble's bottom-right corner and fades in place. It never pushes the group, so nothing slides sideways.
7. **The Pool header**: its computed style is the locked one, the same as r13c2 and r14 (`#FCE7E9` at 82%, blur 24 with saturate 1.5). Side by side with r14 at the same scroll it renders identically.
   - What judge B saw was text straddling the header's edge after the landing. A bounded tidy now puts the edge between lines of text: it pushes a line under (at most 48pt of room at the end) or brings it out below. Checked after every tap.

**Option 1 · Wallet**
8. The ••• menu is gone.
   - Freeze is a 44 quiet round button beside the sun "Show card details" (as in option 3). Frozen, the sun reads "Unfreeze card" and the round button goes.
   - Who can use it is one 56 row under the balance, the six faces trailing and a chevron. It opens the same small sheet.
9. At 390 × 664 the list ends cleanly: the dock is white, with a 24pt white scroll edge at its top, and the spends scroll under it.

**Option 2 · Cash App**
10. The card is 24 under the header, the balance under it, and the rows 32 under the balance. The rest of the sheet is plain white below the rows; nothing floats in the middle.
11. The two controls carry their names: a 44 round button each with "Details" / "Hide" and "Freeze" / "Unfreeze" under it (13, ink 2), as in Apple Wallet's round card buttons ([0e2e86c6](https://mobbin.com/screens/0e2e86c6-9a79-4c9f-8197-6c59fba6bdb2)). Each control is a fixed 64 wide, so a longer label never moves the circles. "Who can use it" has a chevron.
12. Still no sun button. The idea of this option is that the card's own controls are the actions; it is the comparison against options 1 and 3.

**Option 3 · Everyone's cards**
13. The friends' cards are the Pool's tint (`#FCE7E9`) with ink names and ink amounts, in 44pt strips. They are separated by a line-tint hairline above each top edge and the hairline-soft shadow, with no dark band. Only your card is the red water.
14. One face layout on every card. A friend's card forward shows "Friday dinners" top left, "Pool" top right, their name bottom left and their last 4 bottom right, in ink on the tint. When a friend's card is forward, your strip (red) reads "You" with your face.
15. A friend's latest under the stack:
    - With a photo: a photo moment (240 × 140, radius 24), then the amount (Titan One 20, ink), the place and when. Nia: her existing hot pot, m1, −$86, today 7:42 pm.
    - Without a photo: the amount and the place only (Kayla −$62 Smoke & Co, Jules −$24 Dessert run). Owen "hasn't tapped yet".
    - Never your spend or amount.
16. "Example" now sits in the top row at the right, so it shows in every state and at 390 × 664. The balance line and the caption no longer carry it.
    - At 664 the strips close in to 36–42 so your card and the balance stay clear of the dock's scroll edge. The caption scrolls.

**Not done or doubtful in this pass**
- **Nia's photo and your snap are the same file** (`img/hotpot.webp`). m1's photo is the hot pot table, and the brief's snap is too. No other table photo is in the repo, and the network is closed, so there was no new photo. Her amount ($86) and words differ from yours ($64, Seoul Garden).
- The header's 18% see-through is the locked design. Ghost text under it still shows faintly in Chromium, exactly as in r14.
- The ••• menu's Mobbin source (4c236223) is no longer used; option 1's references are now a0767397 and 717476ca.

## Deep links
- `?opt=1|2|3&s=card&p=fd`: the Pool page, then the card screen with Card present.
- `&still=1`: the same, settled, no motion and no switcher. With `&r15=details|freeze|people|friend` it opens in that state.
- `?opt=N&s=pool&p=fd`: the Pool page; the card button (top right) opens the card screen.
- `?opt=N&r15=tap`: a tap at Seoul Garden (the banner on Pools, tapped by the demo after 1.4s; the snap; the shutter fires by itself after 0.9s). `&r15=nophoto` takes "Post without a photo" instead.
- `?opt=` now picks the card screen. Adding money always lands as the locked R14 option 2 (`r14.js` and `r13c.js` in this folder fix their option at 2).

## The card (shared by all three options)
- **The covered card** (`fill-card`, locked R14): the Pool's water covers the whole card, its surface 28pt above the top, so no waterline crosses the words. It is R14's water engine (`R14.Fluid`) at the card's size, glossy #D93042 → #A3101F, radius 22, the hairline shadow at rest. The Pool's photo lies under the water.
- **Size: 350 × 221**, Home's front card (a real card's 1.586). DESIGN.md's Card present line says "350×300"; Home's card measures 350 × 221. **Gate question:** correct DESIGN.md's Card present size to 350 × 221.
- **The face** (white words, one colour, no outlines, chips, network logo or bank name): "Friday dinners" (16 bold) and "Pool" (Titan One 20, the card wordmark) on top; "Jordan" (14, 600) and "•• 2048" (14, tabular) at the bottom. The balance is not on the card.
- **Its only idle life**: tilt the phone hard and the surface peeks in at the high corner (checked: 33–35pt at 0.45 rad, a hand's tilt over 600ms), then hides as you level it (−18 to −20pt). At rest it is still.
- **The way in: Card present** (kept R14, option 1; [Apple Wallet presenting a card, a0767397](https://mobbin.com/screens/a0767397-5473-4536-944a-d4d3bdc48958)). The Pool page header's card button opens the card screen as the sheet.
  - The card rides a beat ahead of the sheet on one spring (ω 21, ζ 0.8: about 95% by 240ms, an 8pt settle) and grows 0.94 → 1.0. The sheet follows on its 240ms ease-out, 70ms later. The card is never behind its place in the sheet. Option 3 presents the whole stack.
  - The water lags behind the card's acceleration (R14's damped offset, measured from the card's actual path on screen): the surface dips about 14pt into view at the top for about two frames, then surges back above it and settles.
- **The sheet** (R14 option 2, locked): white, radius 30, grabber. The Pool page behind steps back to 0.94 with rounded corners and an ink 10% dim (light only, never iOS black). For this tall sheet the page scales about a point under its own top, so a 12pt sliver of it shows above the sheet (an iOS page sheet). Short sheets (the snap, who can use it) keep R14's bottom origin, so the Pool's header stays in view above them.
  - A `<dialog>` opened with `show()`, the page and tab bar inert (as in r14, so the rating panel stays usable).
  - X (44, round, soft) top left; drag down (the top row and any place that is not a control; a body that scrolls keeps its own drag); tap above; Esc. Focus goes back to the card button.
- **The balance on the screen**: "$240" (money-hero 34, ink) with "in Friday dinners" (14 ink 2) on its baseline.
- **Show card details** (Apple Wallet's Card Information behind Face ID, [717476ca](https://mobbin.com/screens/717476ca-4ca8-414e-9dfa-889e04ab4113); Revolut prints the details on the card, [97998372](https://mobbin.com/screens/97998372-fc15-4fde-82a3-c1afa10991b0)):
  - Tap → the bottom row wipes out → the iOS Face ID glyph (four corner brackets, a simple face that resolves into a check; 64, white, centred; drawn stroke by stroke, about 720ms) → the details are printed on the card: "4242 8150 3378 2048" in Titan One 20, "Exp 08/29" and "CVC 314" (14) under it. All arrive and leave with a wipe, never an opacity fade.
  - Tap the number (the copy icon is part of the same 44 row) to copy: the Async Clipboard on a secure page, else the old selection copy inside the click. Then the toast "Card number copied" (Revolut, [74f597f0](https://mobbin.com/screens/74f597f0-182b-4bd5-b5ed-497a7e6e4eb0)): an ink pill at the top of the sheet that is also the polite live region, and a tick haptic.
  - They hide by themselves after 60 seconds and when the sheet closes. The control then reads "Hide details" (option 2: the eye's label and an eye-off icon).
- **Freeze** (Cash App's lock, [9142bf33](https://mobbin.com/screens/9142bf33-bb09-45f3-900a-8e5f9971b161); Revolut's Freeze, [0566b7f8](https://mobbin.com/screens/0566b7f8-5da1-4e91-a6b8-74c9f2c48ab1); Pool's own: the water freezes):
  - The swell, sway and tilt go to nothing over 300ms (ice doesn't slosh).
  - Frost grows from the card's four rounded edges inward: a flat white layer at 20%, its front soft (5pt) and slightly irregular (two octaves of value noise, ±9pt). It closes at about 650ms with one firm haptic. The red cools 8% toward the Pool's tint. No crystals, flakes, glow or texture.
  - The screen says it once: "Frozen. Your card won't work until you unfreeze it. Friends' cards still work." (14 ink 2). The control reads "Unfreeze card".
  - Unfreeze: the frost melts back to the edges over 500ms (the middle clears first). The water moves again with one small slosh: a 320ms push shows the surface about 8pt into the high top corner for half a second.
  - Only your card freezes; friends' cards in option 3 stay as they are.
- **Who can use it**: everyone in the Pool has their own card ("each member gets a virtual card to spend from the pool").
  - You (Jordan) •• 2048, Kayla •• 7319, Nia •• 5502, Jules •• 8846, Owen •• 1190, Tess •• 3627 (example last 4s).
  - "Drippy pays with a one-time card when you all approve." and, labelled Example, "Anyone can tap up to $100. Over that, 2 people hold to approve."
  - Options 1 and 2: a small sheet over the card sheet (the card sheet dims and steps back to 0.94, as iOS stacks sheets). Rows like Apple Wallet's "Family members can use it" ([0e2e86c6](https://mobbin.com/screens/0e2e86c6-9a79-4c9f-8197-6c59fba6bdb2)). Option 3 makes it the structure.

## The three options

**1 · Wallet: the card and your spends** (Apple Wallet's Apple Card screen [a0767397](https://mobbin.com/screens/a0767397-5473-4536-944a-d4d3bdc48958), its ••• menu [4c236223](https://mobbin.com/screens/4c236223-264b-41bc-89ba-bee98aa99b49), Card Information [717476ca](https://mobbin.com/screens/717476ca-4ca8-414e-9dfa-889e04ab4113))
- Top: X left; a 44 round ••• right that opens a popover menu. It is Drippy's popover part (254 wide, radius 12, float shadow, no scrim, plain rows): "Freeze card" (or "Unfreeze card"), "Who can use it", "Card number" (or "Hide card number").
  - A native `popover="auto"` right after its button, the button its command invoker, CSS anchor positioning, focusgroup rows with arrow keys where focusgroup is missing. This is the same wiring as Drippy's popover.
- The card; the balance line with "Example" at its end; the frozen line when frozen.
- "Your spends" (16 bold), then receipt rows (the locked part): Seoul Garden −$86 (the table photo as its 40 round image), Pho 88 −$54, Corner market −$31 (line icons). Seoul Garden opens that moment in the chat. The older two say "Older moments are coming".
- Low and wide: the sun "Show card details" ("Hide details"; "Unfreeze card" while frozen).
- Eye path: the card → your spends → Show card details.

**2 · Cash App: the card and its controls** (Cash App's card tab [c9368d84](https://mobbin.com/screens/c9368d84-07c0-481e-b049-b21287a34558) and its rows [0a8698a2](https://mobbin.com/screens/0a8698a2-132e-4a64-8d1d-364a339f4963); Revolut's details on the card [97998372](https://mobbin.com/screens/97998372-fc15-4fde-82a3-c1afa10991b0); iOS Settings rows)
- Top: X left, "Card" centred (16 bold), and on the right one pill with two 44 icon buttons: show details (eye) and freeze (a line snowflake), where Cash App puts copy and lock. Each is a toggle (`aria-pressed`). Pressed, it turns ink with a white icon.
- The pill is the soft grey, not white: on the white sheet a white pill does not show. The X matches it.
- The card is centred in the room above the rows (the upper half breathing around it). Its place is worked out once with room kept for the frozen line, so the card never moves when the line appears.
- Three rows (56 tall, line icons 20, hairlines, ink 16): "In Apple Wallet" with a check (done; the real first-run row is "Add to Apple Wallet"); "Who can use it" with the six faces trailing (opens the small sheet); "Up to $100 a tap" with "Example" trailing.
- **No sun button**: the card's own two controls are the actions. This is a deliberate test of "one obvious action": the action is not a big low button but two icons at the top, as in Cash App. If the judges find that it fails the thumb-zone rule, the eye can move to a quiet row.
- Eye path: the card → its two controls → the rows.

**3 · Everyone's cards: who can use it is the screen** (Apple Wallet's stacked passes; Pool's own Home stack, locked R11)
- The Pool's six cards as a Wallet stack in the sheet. Your card is in front (350 × 221, covered, the live water). The five friends' cards are stacked above it, each showing a 52pt strip of its top edge.
  - Each strip shows the same covered water (one Pool, one colour), the friend's face (28), their name (16 bold white) and their latest spend at the right ("−$62 · Smoke & Co", 14 white; Owen: "No taps yet").
  - The cards are told apart by a soft ink shadow above each top edge.
- The order never changes (you, Kayla, Nia, Jules, Owen, Tess); only the card in front does (Home's rule). Tap a strip and that card comes forward on the Card present spring. Your card's water lags as it moves.
- Under the stack: their latest moment, "Nia's latest" with "Example", then a receipt row with their photo (or face), the amount and when. Your controls hide, and "Your card" (quiet) brings yours back.
- With your card in front: the balance line, then one 13 caption with the Drippy line, the rule and "Example". Low: the sun "Show card details" with a 44 quiet round freeze (snowflake) beside it. Frozen, the sun reads "Unfreeze card" and the round button goes.
- On a short screen (390 × 664) the sheet's own margins close in and the strips go to 42 (36 at the least), so your card, the balance and the action stay in view. The caption scrolls.
- Eye path: your card in front → your friends' cards and their spends → Show card details.

## A tap becomes a moment (all options)
1. **The banner** (iOS standard): it slides down from the top on a spring over Pools. Light material (white 84% with blur), radius 24, the app icon (`../favicon.ico` as is, on a 38 rounded sky-3 tile), "Pool" and "now" (13 ink 3), "You paid $86 at Seoul Garden" (16 bold), "Snap the table for Friday dinners" (14). It stays until tapped; the demo presses it after 1.4s.
   - The image's URL carries `?app` only so it has its own cache entry apart from the tab icon request; it is the same file.
2. **The snap**: the Pool page (a cut, as a notification opens an app) with the locked sheet up. It holds "Snap the table" (display-pool 26), "You paid $86 at Seoul Garden · 5 friends will see it" (14 ink 2), and a camera viewfinder (photo-moment radius 24, `../img/hotpot.webp`, cover crop; `clamp(260, 100dvh − 330, 470)` tall). The iOS shutter (a 68 white disc in a 4pt white ring, 84 across) sits on the photo's bottom centre. Under it is a quiet "Post without a photo" (44). One main action: the shutter.
3. **The shot**: a 120ms ink blink over the viewfinder (to 90%), a thump, the frame holds.
4. **The moment**: the sheet drops away (240ms ease-out). Your moment rises from the bar into the end of the chat on your side, like a sent message, with no fade on the red. It is the photo first (240 × 300, radius 24), then your `bubble-money-mine` with "−$86" (true minus, the sign in Figtree as on the Pool page), and its caption "Seoul Garden · your card •• 2048" (13 ink 3). Your face sits at its foot and goes about 600ms later, so the column glides to the edge.
5. **The water lowers** 0.3pt per dollar (86 → 25.8pt, measured 25.8), on the water's own spring with one slosh, under your moment. The header reads $154 at once, with no rolling digits.
6. "Post without a photo" skips the shot and posts only the bubble.
- The chat is not tidied after the landing (R14's tidy would add a spacer and glide the tall photo moment up under the header). It stays at its end on the water.

## Motion and reduced motion
- Interface transitions 140–240ms on `cubic-bezier(.2,.9,.25,1)`, solved in the frame loop so the sheet, the card and the judge's paused clock share one time. Physics (the water, the present spring, the stack spring) are real springs.
- Reduced motion:
  - The card appears in place (no ride, no lag).
  - No slosh: the water is still.
  - The frost is a 200ms crossfade of the flat 20% layer, nothing moving.
  - The Face ID glyph shows its check for 320ms, then the details cut in.
  - The tap posts in place, and the water steps to its new level.
  - Demo pacing (the banner's 1.4s, the shutter) keeps its time.

## Keep or cut, one piece each (clips in `/home/claude/judge/r15/ex-*.webp`, strips `ex-*-strip.png`)
- `present`: Card present from the Pool page.
- `covered`: the card tilted hard, the surface peeking at the high corner.
- `details`: Face ID → the number → copy.
- `freeze`: freeze, hold, unfreeze (option 2).
- `stack`: option 3, Nia's card comes forward and yours comes back.
- `banner`, `snap`, `spend`: the tap at Seoul Garden.
- `addlift`: "Card present when you add from Home or +", the same motion as `present` for the add flow. It has no clip of its own; its See button plays `present`.

## Proposed for the gate (DESIGN.md is unchanged and lint-clean; brought up to date after the final polish)
1. **Card present size**: 350 × 221 (Home's front card), not the 350 × 300 DESIGN.md says.
2. **`fill-card`, a frozen state**: the water still; a frosted rim about 16–20pt deep (backdrop blur 4px plus white 22%, an 8pt feathered inner edge) that closes in from the edges; every word ≥ 4.5:1. A state of an existing part, not a new part.
3. **The card face**: the Pool's name, "Pool" in Titan One 20, the holder and the last four; details printed in place of the bottom row; the cover photo at 6% (2px blur) under the water; the float shadow and a 1px white 16% top edge on the card screen.
4. **A toast**: an ink pill, 44 tall, 16 bold white, at the top of the sheet; it is also the live region.
5. **`bubble-money-mine` after a spend**: the same part, with a photo moment (240 wide, radius 24) stacked above it, rising as one right-aligned group.
6. **The Pool header**: the chat fades out over 8pt under it (a value DESIGN.md doesn't set), because the locked 82% plus blur still let text read through in Chromium.

## Checked (Playwright, Chromium, 390x844 @2x, routes, no server, paused clock): 149 of 149 after the final polish (132 after fix pass 1, 112 before)
- Added in the final polish:
  - Every friend forward is the water card in your face layout with words ≥ 4.5:1, and yours is a "You" strip.
  - Nothing reads behind the Pool header after the tap (stddev 0.05).
  - The ice's rim depth: full at 0 and 9, partial at 14, none at 18 and in the middle; white 22% with a 4px blur.
  - The cover at 6% with a 2px blur.
  - The rise: never clipped, starts at 0.92, never over the bar, right edge constant.
  - Seoul Garden picked before the moment.
  - Option 2's captions inside 20pt, also as "Unfreeze". Option 1's row hairlines and 24 gap.
  - "Example" on tap-1, and on option 3's balance line at 844 and 664.
- Added in fix pass 1, per option:
  - Every white word ≥ 4.5:1 at rest and frozen (measured from pixels with the words hidden).
  - The peek ≤ 22pt and never across the top words (hand tilt and the clip's rock).
  - The ice is a rim (edge 66–78 of 255, none 40pt in, none in the middle), and it melts inner side first.
  - Option 1: no •••; Freeze beside the sun; Who can use it as a 56 row with a chevron; the list scrolls under a 24pt white edge at 664.
  - Option 2: card 24 under the header, rows 32 under the balance, labelled controls, a chevron.
  - Option 3: tint strips (44) with ink names and amounts; a friend forward in your face layout; their photo moment (240, radius 24, −$86); "You" with your face; one Example at 664.
  - The tap: the group's right edge constant at 370 and never over the bar; $64, 19.2pt, $176; the header's locked style; and its edge between lines of text.
- Each option, from the card button:
  - Card present: the card leads the sheet by up to 335pt, the water dips about 14pt into view, then the card is covered at 350 × 221.
  - One Example on screen. Text never under 13 (sizes 13, 14, 16, 20, 34).
  - The tilt peek, and it hides when level.
  - Show details: Face ID, then the number, Exp and CVC. Copy shows the toast in a `role=status` region. The control reads Hide. The details hide after 60s.
  - Freeze: the water stills; the frost is 20% white at the middle and the edge; the frozen line; "Unfreeze card". Unfreeze: the middle clears before the edges, then nothing is left, and the water moves.
  - Who can use it: options 1 and 2 open a small sheet with one Example and text ≥ 13. Esc closes only it and focus stays in the card sheet. In option 3 Nia comes forward with her latest moment, your controls hide, one Example, and "Your card" brings yours back.
  - Esc closes the card and focus goes back to the card button.
- Each option, by other ways in:
  - Opens from the deep link. X closes with focus back. Drag down closes. `&still=1` is settled.
  - Reduced motion: in place, frost as a 200ms crossfade, details show, closes with focus back.
  - 390 × 664: the card, the balance and the main action are in view (option 2: the eye and freeze, and all three rows; option 3: the strips stay at least 36).
- The tap, in each option:
  - Banner, snap sheet, a shutter 84 across, text ≥ 13 and one Example.
  - The blink, the fly, the photo (240, radius 24), "−$86", the caption, the bubble's radius 20, and the face gone.
  - The water down 25.8pt and $154.
- Post without a photo: only the bubble, the water down 25.8pt, $154. Reduced-motion tap: the same.
- Option 1: the Seoul Garden row lands on that moment in the chat.
- The add flow is still the locked R14 sheet in options 1 and 3 (`R14.opt` is 2).
- No console errors and no horizontal overflow on any path.
- `npx -y @google/design.md lint DESIGN.md`: 0 errors, 0 warnings (DESIGN.md not edited).

## Not checked, or doubtful (after the final polish and the real iPhone check)
- **Checked on a real iPhone 15** (iOS 17, Safari, BrowserStack): the three card screens, the freeze, the tap. Not checked there: real tilt and the motion permission, the haptic switch trick, the clipboard.
- **One dinner photo**: the snap, your Seoul Garden moment, Nia's hot pot and the Pool's cover share `hotpot.webp`. The repo has no other table photo and this session's network can't fetch one.
- **"5 friends will see it"** (the brief said 6): the Pool has six members including you, so five friends see it, as in R14.
- **Option 2 has no sun button**: its labelled controls are the actions. All three judges scored it lowest for that.
- **Option 3's strips** go down to 36–42pt on a 664-tall screen so the balance stays above the dock.
- **A non-modal `<dialog>`** with an inert page, not `showModal()`, as in r14, so the prototype's rating panel stays reachable.
- **The haptic switch trick takes focus**; Round 15 puts focus back after each tick.

## Files
- **`r15.js`**: the covered card (`Covered`, `Frost`), the sheets (open, rise, close, drag, Esc, stacking), the three option screens, Card present, the menu, the stack, details and copy, freeze, who can use it, the tap flow, deep links, and `window.R15` for the switcher and the judge.
- **`r15.css`**: colours, type, radii, spacing, shadows and durations are tokens from `tokens.css`. Sizes the brief fixes are written as numbers: the 350 × 221 card, the 64 glyph, the 84 / 68 shutter, the 240 × 300 photo. Two values are local: the card face's 600 weight (the brief's) and the banner tile's 10 radius (an app icon's).
- **`r14.js`**: the landing's option is fixed at 2. The water engine takes `o.bias`, a brief outside push (the unfreeze slosh).
- **`r13c.js`**: `L14` is fixed at 2.
- **`index.html`**: title "Pool · Round 15 · the card"; loads `r15.css` and `r15.js` (after `r13c.js`).
- **`switcher.js`**: "Round 15 · the card"; options 1 Wallet · 2 Cash App · 3 Everyone's cards.
  - See it: open the card, show details, freeze, a tap at Seoul Garden.
  - Rate, and Keep or cut for the eight pieces plus `addlift`, each with a See button that plays it.
  - Copy my ratings (`r15-ratings`, a `KEEPCUT present=keep …` line).
- **`tools/judge.py`**: the stills, the eight clips and strips, and the 112 checks, on Playwright's paused clock in 1/24s steps. Output goes to `/home/claude/judge/r15/`.
- **`sources.json`**: a `card` section (R15-card-01…12, R15-tap-01…03).
