# R15 lock pass (12 Dec 2026): his ratings, and what changes

## His ratings
- OPT-1 **yes 8**: "that's pretty good, just maybe add the cash app elements of freeze and details and maybe the main yellow button is if they want to use it to pay for something? That way they can pay through their apple/google wallets if they added the card, or through the app by pressing that button, if it makes sense in terms of design and ui/ux"
- OPT-2 yes 7: "Looks good but not having any action is weird."
- OPT-3 **no 4**: "doesn't make sense to see all that info."
- TAP **yes 8**: "very nice and social, I like it. Let's see if this feature is liked by the users when we release and decide after to keep or remove."
- KEEPCUT present=keep covered=keep details=keep freeze=keep **stack=cut** banner=keep snap=keep spend=keep addlift=keep
- Freeze: "make it more obvious that the liquid is being frozen, that's a nice touch and idea from you but needs to be better executed."
- Tilt: "the card as the pool is cool but have the level go lower when the phone tilts because only the edges is too little of a gap to look good anyway."

## What the builder changes in `r15/` (keep everything else as it is)

### 1. Option 1 is the card screen (locked), with option 2's controls and a Pay button
- `/r15/` opens option 1 by default (`?opt=1`). The switcher marks 1 **locked**, 2 **folded into 1**, 3 **cut**; options 2 and 3 stay reachable by `?opt=2|3` for the record only.
- Header: X (44 round) left, "Card" centred (body-strong 16), and on the right option 2's soft pill with the two labelled 44 icon buttons, **Details** (eye) and **Freeze** (line snowflake), captions 13 ink 2 inside the 20pt margin; "Unfreeze" when frozen; Details becomes "Hide" while the details show.
- Body as now: the card, the balance line with "Example", the Who can use it row, "Your spends".
- The old sun "Show card details" and the round Freeze beside it go (both now live top right).
- Low and wide: the sun **Pay** (Pool's sun button, 56 tall, full width, in the thumb zone). It is the screen's one main action.
- When frozen, the sun reads "Unfreeze to pay": one tap unfreezes (the melt plays), then Pay continues. No dead button, no hard no.

### 2. Pay (new): your card, ready at the reader
Familiar pattern: Apple Pay's presentment in Apple Wallet (card on top, Face ID, "Hold Near Reader", then "Done" with a check; Mobbin f6094101-de0a-445d-bb32-19b0f938bdc3 and the Apple Pay "You Paid" sheet 25fc692d-19a1-4de4-a63f-b0a6ecca0bd6).
1. Tap Pay → the sheet's content steps back (fades and drops 12pt, 180ms) and **Card present** lifts the card to the top of a plain light screen (the page bg, not grey, not dark), its water lagging. Under it: the Face ID glyph (the same one as Details) resolving to a check, then "Hold near reader" (body-strong 16) with "Pay with your Pool card •• 2048" (14 ink 2) and a quiet "Cancel" (44) low.
2. While waiting: one calm cue that the phone is ready (Apple's is a small phone-with-waves glyph; use a quiet ink line glyph of contactless waves, 28, breathing in opacity 70–100% every 1.6s; no rings, no glow).
3. The demo "reader" answers after ~1.6s: a success haptic, the glyph becomes an ink check in a circle (the same family as the Face ID check) and "Done" (16), plus "$64 at Seoul Garden" (14 ink 2). The card's water drops by the spend (0.3pt a dollar, 19.2pt) with one slosh, so the card shows that money left the Pool.
4. After ~900ms the presentment drops away and **the snap sheet** comes up over the Pool page (the locked tap moment from here, no banner, because you paid from inside Pool): "Snap the table", shutter, then your photo and −$64 rise, the water lowers, $176.
5. Deep link `?opt=1&s=card&p=fd&r15=pay`; switcher "See it: pay at Seoul Garden".
6. In STRUCTURE.md, say how it works for real: on iPhone, Pay opens Apple Wallet with the Pool card ready (an issuer app can present its own card) and Apple's own sheet looks like this; a fully Pool-drawn presentment needs Apple's NFC & SE Platform entitlement (iOS 18.1+, US included, an agreement and fees). On Android, Google Wallet or Pool in-app (HCE). If the card isn't in Apple Wallet yet, the sun reads "Add to Apple Wallet" first.

### 3. Tilt: a real gap (his words: "have the level go lower when the phone tilts")
- At rest the card stays covered, as locked.
- Tilting now **drops the level** as well as sloping the surface: the water sloshes away from the high side and a real gap opens, growing with the tilt to about a third of the card's height at a hard tilt (about 25°). In the gap you see **the Pool's cover photo at full strength**, as on Home's front card, with Home's top scrim so "Friday dinners" and "Pool" stay ≥ 4.5:1 on the photo. The surface line is the Pool page's thin surface line.
- Level the phone and the water flows back up and covers the card with one slosh (spring, no snap).
- The same rule in the Card present lift (the lag may now show a little more surface) and in the Pay presentment.
- On a desktop or with no motion permission, the clip and the deep link `&r15=tilt` drive a scripted tilt so he can see it.
- Frozen: tilting moves nothing (it's ice). If the card was tilted when it froze, the frozen surface stays where it was, slanted, even when the phone levels: that is the clearest sign it is ice.

### 4. Freeze: make it obvious that the liquid is freezing
The current rim reads as a frosted edge, not as water turning to ice. Make the change of state unmistakable and physical, in this order (about 1.4s in all, haptic ticks as the ice advances, one firm haptic when it closes):
1. **The water slows and stops**: before any frost, the card gives a small slosh from the press (the surface visibly moves, briefly opening a small gap like the tilt), then the motion damps out fast and the surface **stops mid-wave**: it holds that shape. Still water is the first cue.
2. **Ice grows from the edges as crystals**: fine, branching frost fronts (feathery, like frost on a window, white at about 50–70% on the fronts, thin strokes) grow in from all four edges and the corners, meeting in the middle. Procedural (seeded) so it's the same every time. Thin, crisp and sparse at the fronts; it must look like real frost, not noise, not a texture photo, not clip art.
3. **The water turns to ice**: behind the fronts, the red goes from glossy to frosted: a backdrop blur (about 6px) and a pale icy veil (white about 30–35%), the colour cooled a little toward the Pool's tint, with a faint fine crystalline grain. The whole card ends as a frosted pane with the crystal pattern still faintly visible. The frozen surface line (if any is showing) stays where it froze.
4. **Words stay readable**: every word ≥ 4.5:1 frozen. If white can't pass on the frosted pane, the words turn ink as the ice reaches them (a wipe with the front, never a fade).
5. The Freeze button's icon turns ink-filled (the 44 circle goes ink with a white snowflake, as now) and the frozen line shows under the balance.
- **Unfreeze**: the ice melts from the middle out (the veil and the crystals recede to the edges and vanish, about 700ms), the words go back to white, then the water moves again with one slosh. A soft haptic.
- Reduced motion: frozen appears in place (a 200ms cut), no fronts, no slosh.
- Familiar reference: Revolut's frozen card (frost over the whole card, Mobbin 0566b7f8-5da1-4e91-a6b8-74c9f2c48ab1). Ours must read at least as clearly as frozen, and better crafted.

### 5. Cut
Option 3 and the stack (cut), option 2 as an option (its header controls live on in option 1). Leave their code for the record; nothing links to them by default.

## Deliver (`/home/claude/judge/r15b/`, 390x844 @2x)
- Stills: `v2-card.png` (option 1 locked, settled), `v2-details.png`, `v2-frozen.png`, `v2-tilt.png` (a hard tilt, the gap and the photo), `v2-frozen-tilt.png` (frozen after a tilt: the surface stays slanted), `pay-1-ready.png` (Hold near reader), `pay-2-done.png`, `pay-3-snap.png`, `v2-card-664.png` (390x664).
- Before stills from the R15 build for the same states: `v1-card.png` (option 1 as he rated it), `v1-frozen.png`, `v1-tilt.png` (same tilt angle, old behaviour). Render them from the previous commit (`git worktree add /tmp/r15-before 0d55013`), never by hand.
- Clips (looping animated WebP, 390 wide, plus six-frame strips): `ex-freeze-before.webp` and `ex-freeze-after.webp` (same timing: freeze, hold, unfreeze), `ex-tilt-before.webp` and `ex-tilt-after.webp` (the same scripted tilt), `ex-pay.webp` (Pay to the snap), `ex-opt1-before.webp`/`ex-opt1-after.webp` (the screen opening, settled 1s).
- Checks: all of judge.py's that still apply, plus: option 1 default, header controls labelled and inside the margin, one sun (Pay), the Pay path to $176, "Unfreeze to pay", the tilt gap ≥ 30% of card height at the scripted hard tilt with words ≥ 4.5:1 on the photo, frozen words ≥ 4.5:1, frozen tilt holds its slant, reduced motion. Also at 390x664.
- STRUCTURE.md: a "Lock (12 Dec)" section at the top that wins over the rest. Switcher and hub updated. Commit only `r15/` and `index.html` (I edit DESIGN.md and DESIGN-PLAN.md myself; don't touch them). Do not push.
