# Round 15 · the card

A copy of `r14/` (the locked R14 app: Fill the card landing as option 2, the R13c2 Pool page), with the card screen added in `r15.js` and `r15.css`. `r14/` is untouched. Brief: `BRIEF.md`. References: `REFS.md`. Names, photos, places, card numbers and amounts are examples ("Example" is on every screen, once).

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

## Proposed for the gate (DESIGN.md is unchanged and lint-clean)
1. **Card present size**: 350 × 221, not 350 × 300 (see above).
2. **`fill-card`, a frozen state**: frost at 20% white from the edges in, the red 8% toward the Pool's tint, the water still. It stretches an existing part, so it is not a new part.
3. **The card face**: the Pool's name, "Pool" in Titan One 20, the holder and the last four; details printed in place of the bottom row.
4. **A toast**: an ink pill, 44 tall, 16 bold white, at the top of the sheet; it is also the live region. kit.css's older toast (15px) was not used.
5. **`bubble-money-mine` after a spend**: the same part, with a photo moment (240 wide, radius 24) stacked above it.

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

## Not checked, or doubtful
- **No real iPhone** (no deploy, no BrowserStack): the tilt permission and real tilt, the haptic switch trick, Safari's popover, command and anchor fallbacks, `dialog.show()` with `inert`, and the clipboard over https.
- **Frozen contrast**: white words on the frosted red are about 3.6:1 at the top of the card (4.7:1 unfrozen). That passes 3:1 for "Pool" (large) but not 4.5:1 for "Friday dinners" and "Jordan". A frozen card is an inactive component, and the frozen line says it in ink. The judges may still flag it.
- **"6 friends will see it"** (brief) vs **"5 friends"** (built): the Pool has six members including you, so five friends see it. This matches R14's people line.
- **The peek covers words**: a hard tilt shows the photo behind "Friday dinners" or "Pool" for a moment. That is the brief's idle life, but it is the one time a waterline crosses the words.
- **Seoul Garden −$86** is already in option 1's spends (as the brief lists it), and the tap posts it again. Nia's earlier hot pot spend in the chat is also $86 with the same photo. The examples overlap.
- **Option 2 has no sun button** (see above). Its card sits low on a tall screen, with about 120pt of white above it.
- **Option 3's strips** are told apart by a shadow only (one Pool, one colour). On a short screen they go down to 42.
- **The haptic switch trick takes focus**. Round 15 puts focus back after each tick; other rounds' ticks do not.
- **A non-modal `<dialog>`** with an inert page, not `showModal()`, as in r14. The toast lives inside the sheet (the only part that isn't inert).
- **The Pool page after the spend**: the chat never slides down, so 25.8pt of tint stays between your moment and the lowered water.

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
