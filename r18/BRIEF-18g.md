# Round 18 · 18g, from his ratings of the lock (18 Dec 2026)

His ratings of the "Round 18e: the lock" board:
- **MSG yes** (no score): "Let's do yellow instead so it almost mimics the sun ... implementing any of the design features we've been working on, the unique stuff like the ones relating to haptics and gyroscopic stuff ... not a main focus ... a cool animation if you press it, or it might be moving a little bit here and there ... or maybe having it upside down ... something unique."
- **MONEY yes 8**: "this looks good, so let's keep it going." Locked as is.
- **INVITE yes 7**: he meant how it looks **outside the app** (the link in a text, the page for someone without Pool): unique and not white. "Let's just always have contrast between the background and the cards. If it's a red card with red liquid and then a red background, there's no contrast ... using the same colors of the app so far, when it's within the app and when it's outside. However we have it right now is fine."
- **JUMP yes 6**: "Keep everything that makes sense there, but change the wording. 'Setup mine' seems a bit confusing ... something like 'deposit money' or 'pay my portion.' Not 'put in.'"
- **KEEPCUT** cannonball, splashsound, coverprompt, setupmine = keep.
- **Naming** public plans on Discover: "Open swim" is out, "Splash" is out; **Hangouts** or **Public Pools**. Our pick: Hangouts (the app already says "Plans only. Money stays in private Pools.": a public plan holds no money, so calling it a Pool is the confusion he flagged; with Hangouts, "Pool" always means money and cards). Default Hangouts, with a switch so he can see Public Pools too.

Build this in `r18/` as **18g**. First copy the current `r18/` to `r18f/` as the pinned before (fix its asset versions so it runs on its own, as `/r18d/` does). Everything not named here stays exactly as 18f. Version every file `?v=18g`.

## 1. The Messages button is the sun, and it's alive (three ways, `&sun=1|2|3`, default 1)
- Remove `&btn` and the red and ink variants (code, panel, deep links). The button is **sun**: a glossy sun 44 at the right of Moments' title row, same corner. Gloss like the website's glossy red but in sun: a top-left highlight #FFE680 → #FFD83A → a #F2C80F lower edge, a 1px white 30% top edge, the float shadow. The glyph is ink (the speech bubble 22, 2pt). The unread count is the **iOS red badge** (glossy red, white 11 Figtree bold, 2pt ring in the page colour), top right. No glow, no rays, no outline.
- Three ways it comes alive (each truly different; reduced motion = still in all three; haptics through the kit's switch trick, as the rest of the app):
  1. **Sunlight** (the gyroscope): at rest nothing moves; the gloss highlight (a soft white ellipse on the sphere, 45% → 0) slides across the button opposite the phone's tilt (up to 6pt), like light on a real ball. Press: it squishes to 0.9 with a light haptic; release: **Messages grows out of the button** (the iOS zoom transition: the page scales from the button's frame, ~320ms spring), and closing shrinks it back into the button.
  2. **Sunrise** (a new message arrives): at rest it's still. When a message arrives (in the demo 1.2s after Moments opens, and `&r18=sunrise` replays it), the sun dips 6pt and rises back over ~700ms with one gentle overshoot, then the count drops in from above like the locked drop (120ms) with a tick haptic and one tiny ring. Press: the sun sinks 4pt (it sets) with a light haptic and Messages opens as now.
  3. **Afloat** (on the water, as the composer floats): it bobs ±1.5pt on a slow ~4s rhythm and drifts up to 3pt with tilt. Press: it dips as if pushed into water (down 4pt, scale 0.94), one ring ripples out from it (R17's radar ring: 1pt white 50%, 360ms) with a light haptic, then Messages opens.
- Tilt uses the kit's existing motion source and the same iOS permission the water asks for; without permission, 1 rests and 3 only bobs.
- Moments keeps the tab bar's sun +: the Messages button stays 44 (the + is bigger), so check that the eye path on Moments still reads title → friends → first moment.
- Not built: "upside down" (a flipped bubble reads as a bug). We tell him.

## 2. Hangouts: the name for public plans (`&name=public` shows Public Pools)
- Every user-visible "open Pool(s)" becomes **hangout(s)** in sentences and **Hangouts** as a heading: Discover's section heading and count ("6 this week", "6 hangouts"), "Start a hangout" (buttons, the start screen's title, its aria label), the radar's label "Hangouts around you", "Hangouts are 18+. You approve everyone who asks.", the line "Hangouts are for plans. Money stays in Pools." and "Plans only. Money stays in Pools." (drop "private": every Pool is private now), "Money only moves inside Pools, never in hangouts.", New Pool's open path ("Start a hangout", How often stays), Your plans' hosting line. Code names stay as they are.
- `&name=public`: the same places read Public Pools / "Start a public Pool" / "Money stays in private Pools."
- Grep every R18 screen's text (including r17.js, discover.js, data.js and the panel) so nothing visible says "open Pool".

## 3. Contrast: a card never sits on its own colour (in the app and outside it)
- **Rule** (his words): always contrast between the background and the cards, using the app's colours. Measure it: for every place a Pool card sits on a page or sheet, sample the page just outside each edge of the card (top, both sides at the band's height, bottom) and the card just inside; compute CIEDE2000. First report the numbers for the 18f red invite sheet (red on red: he called this out) and the 18f sky invite sheet (he called it fine), set the pass line between them (at least 12), and make every combination pass:
  - 4 Pool colours (red, sky, ink, sun) × cover and no cover ×: the in-app invite sheet, the web page, the og images, the Messages mock, the Wallet's front card on Home, New Pool's card on its sheet with each colour picked, the Pool's card in a DM.
- **Pairing** (the app's colours only): a red, sun or ink Pool's invite sheet and web page are the app's sky (sky 2 → sky 3, ink words); a sky Pool's invite sheet stays the lighter sky as 18f (he called it fine, if it passes), and outside the app a sky Pool's surfaces are **sun** (#FFD83A at the top easing to sun tint #FFF6CF, ink words). No red page or sheet for an invite any more. If a combination still fails, deepen the card's water (never a new colour) and list it.
- **Outside the app, unique and not white** (where he meant it):
  - **The web page** (for someone without Pool): the page colour above, and at the bottom **the Pool's own water** (the Pool page's water: KT.Fluid in the Pool's colour, its slow swell, tilting with the phone once motion is allowed on the first tap), about the bottom fifth; the sun **Get Pool to jump in** floats on it the way the composer floats on a Pool's water. Kayla's face, "Kayla invited you · Example", the card, the going row, the plan and trust lines stay as 18f above the water. Nothing crosses words. On a sun page the sun button sits on the water, never on the sun.
  - **The Messages preview** (og images, 1200 × 630): no longer the card edge to edge. The page colour (sky, or sun for a sky Pool) with the Pool's water along the bottom (~110px, a soft waterline), Kayla's face 112 with a 4px white ring and "Kayla invited you" in Fraunces 900 (56, the website's headline settings) with "Cabin weekend · 3 in" (Figtree 30, ink 2) at the left, the card at the right (~500 wide, radius as the card, the float shadow, a 2px white edge), above the water. Keep the important parts inside the centre square (some apps crop to a square). Render og-cabin.png (sky, the trail cover), og-cabin-water.png (sky, no cover) and og-cabin-red.png (red) with the harness; add `/r18/j3/` for the red Pool. Update the in-app Messages mock to the new images.

## 4. JUMP: the words
- **"Set up mine" → "Add my $50"**: Pool's verb for money in is Add (the bar's +, "Add $50"), and the amount says exactly what happens. `&mine=deposit` shows **"Deposit $50"** so he can compare. Not "pay my portion": it reads as a bill between friends (a hard rule). Not "put in" (his no).
- The line above it ("Kayla set $50 each to start, then $20 every week") and the "Your part" sheet stay as 18f. Everything else in Jump in stays.

## 5. DESIGN.md through the gate, then lint 0/0
- The messages button: variant `messages` is now the glossy sun with an ink glyph and the iOS red count; its motion is open (the three ways, his pick).
- **Contrast rule** (new, under the colour roles): a card never sits on its own colour; the pairing above; the CIEDE2000 line.
- The invite's outside surfaces: the web page with the Pool's water and the floating sun; the og composition.
- Naming: public plans on Discover are **hangouts** (pending his pick between Hangouts and Public Pools); a Pool always holds money and cards.
- Copy: your first add reads "Add my $[amount]".
- Run `npx -y @google/design.md lint DESIGN.md` until 0 errors, 0 warnings.

## 6. The review panel (18g) shows only what's new
- **Options**: sun=1 Sunlight · sun=2 Sunrise · sun=3 Afloat, as phone previews he taps, each with its clip (the press, and for 1 a tilt, for 2 the arrival, for 3 the bob and the ripple). Feel it on.
- **Before | after** (18f → 18g, same state, numbered markers): the red invite sheet (red on red → red on sky); the web page (18f → the water and the floating sun); the Messages preview (the card edge to edge → the card on colour); Discover's heading and start button (Open Pools → Hangouts, with the Public Pools still beside it); the first minute's button (Set up mine → Add my $50, with Deposit $50 beside it).
- **Rate**: MSG (the sun button; which of the three in the note), NAME (Hangouts or Public Pools, in the note), OUTSIDE (the web page and the preview), WORDS (Add my $50). **Keep or cut**, each with its own clip or still: `webwater` (the web page's water and floating sun), `ogcard` (the card on colour in the preview), `zoomopen` (Messages growing out of the button).
- Nothing already locked shows (MONEY, the cannonball, the cover prompt).

## 7. Checks (add to the harness, then run all)
No `btn` param and no red or ink messages button; the button is sun with a red count; each `sun` mode moves as specified (sample transforms over time) and is still under reduced motion; no visible "open Pool" by default and "Public Pool" under `&name=public`; no "Set up mine", "Add my $50" by default and "Deposit $50" under `&mine=deposit`; the contrast matrix passes (write the table to checks.json and to STRUCTURE.md); no white page or sheet; the og images are 1200 × 630 and not the card edge to edge; banned words, capital P, labelled examples as before. Stills at 390 × 844 and 390 × 664, the clips for the panel, everything at `?v=18g`.
