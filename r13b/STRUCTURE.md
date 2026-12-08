# Round 13b: the pool page, redone

Built on `r13/` (copy). Home, Fill the card, the landing and the unlock stay Round 12 A. `?opt=1|2` switches only where the pool's water lives; everything else on the pool page is identical. Names, photos, places and amounts are examples. Brief: `BRIEF.md`.

Deep links: `?opt=1&s=pool&p=fd` (or `opt=2`) plus `&r13=friend|spend|drippy|approve|stickers`.

## The two options
- **1 · Water on top.** The header holds the pool's name (Fraunces), the plan, the balance (Titan One) and, under them, the pool's water in a glass with soft corners (two colours: the glass `#F1F3F6` and the pool's colour, plus a thin lighter surface line). A friend's add arrives at the top; a drop forms under their face, pinches off and falls through the gap between the name and the balance into the glass.
- **2 · Water at the bottom.** The water fills the bottom of the phone (the phone is the glass) and the message bar floats in it; nothing else sits in the water (no Add, no Drippy pill). The same drop falls the length of the chat.

Both: a friend's spend posts its moment and the level goes down quietly (no splash). Adding money has one quiet way in: the composer's +.

## The liquid (`r12.js` → `R12.kit.Fluid`, new; `Liquid` is unchanged for Home and Fill the card)
Linear shallow water in flux form on a ~3 px column grid:
- **Constant volume**: water only moves between columns, so a crater on one side lifts the rest; the level changes only when money moves.
- **Waves travel and reflect**: wave speed `c` (460–520 px/s), closed walls, light damping and a little viscosity.
- **Inertia on tilt**: the phone's tilt (iOS asks on the first tap) enters as a body force, so the new slope arrives through the walls: the water lags, overshoots and settles (about 1.5 s). Without a gyroscope a very small hand sway and an occasional faint ripple keep it alive; still on `?still=1` and reduced motion.
- **A drop**: an outward push makes a crater with a rim, crown droplets fly and fall back with their own ripples, then the crater closes into a rebound jet whose tip pinches into a droplet that falls back. The impact scales with the fall speed (2's long fall hits harder).
- **Meniscus** at the glass walls, one lighter surface line, no glow, no gradient, no fake 3D.
- The same engine fills the hold button, poured from your fingertip.

## The chat (all new, `r13b.js` + `r13b.css`, `b-` classes)
`app.js` hands the pool page to `R13B.render` and chat posts to `R13B.push` (4 small hooks); the chat list and state (`S.ch`, `S.vote`, `S.bal`) stay app.js's.
- **Bubbles**: friends `#F1F3F6`, yours ink, Drippy the website's lightest sky `#DDF4FF`; one name on top of a run, one face at its foot, tighter corners where bubbles touch. Day lines "Today 7:42 pm". The header is solid white; what scrolls under it fades (scroll edge).
- **Money moments**: the photo and the money are one bubble (photo on top, amount in Titan One and what/when under it). Adds show `+$40` in the pool's colour, spends in ink. The caption is the person's own bubble under it. A round sticker button sits beside a photo.
- **Drippy's vote**: one line per place, voters' faces and a count, a thin ink bar, a check circle when you vote; footer "Example · Drippy books the winner when you say go".
- **Message bar**: + (adds money, the only Add on the page), the field, Drippy's button inside the field (the existing Drippy image, never redrawn), send appears when you type.
- **Drippy's asks**: pressed, a frosted menu pops up above the bar from the button with a spring: Ask Drippy · Everyone here sees the answer, then three asks. "Find a table…" gets an answer and then the approval.
- **Hold to approve**: inside Drippy's message: what (Seoul Garden won, hold the table?), `$60` deposit from the pool's card, needs 3 of 6, the six faces (approved ones in colour with a check), "1 of 3 approved". Press and hold the button: the pool's water pours from your finger and fills it (ink label above the water, white below), ticks speed up; full = Approved; Tess approves live; 3 of 3 · paying; paid (button turns ink), the level drops by $60, the balance counts down, Drippy confirms.
- **Stickers**: word stickers are gone. Six die-cut stickers with a white border: your own face (a RealMoji), a glossy red heart, a flame, a sun, a sky sparkle with a sun spark, a sky drop. Flat shapes, website colours only. On the photo: Tess's heart and Jules's face. Tap the sticker button: the tray slides up and the photo moves into view; drag a sticker up and let go: it lifts (shadow grows), flies, a throw toward the photo bends onto it, bounces off its edges (a tick each), slows, lands with a slap and sticks; the tray closes. A slow drop on the photo sticks where you let go; a miss springs back to the tray.

## Borrowed ideas (Mobbin, iOS)
- Grouped bubbles, name on the first, face on the last, day line: Luma group chat · https://mobbin.com/screens/f0f8e0f3-6cb9-4c41-8bc9-05122ff973ac ; incoming grey and small faces: Instagram DM · https://mobbin.com/screens/408a78c4-3757-4abc-b97f-2173dfdd8bbd
- Tighter corners inside a run, round side button beside a photo: Messenger · https://mobbin.com/screens/4d8d206b-7b60-4ce3-a375-dd3637349bb1
- Money moment as one bubble (amount big, what and when under it): Google Pay chat payment card · https://mobbin.com/screens/bdf8121f-8486-448d-9de9-cc6dec3e4a99 ; photo plus footer card in a chat: Instagram DM shared post · https://mobbin.com/screens/2b3616fc-bcdb-4fc4-b75a-86b2facdeb96
- Smiley-plus sticker button on a photo: Locket · https://mobbin.com/screens/c80cbd3b-ceeb-436d-a029-c4b50526bff1 ; add-reaction button: Slack · https://mobbin.com/screens/353af987-cfa9-4474-a66a-9edbde631378
- Drippy's vote (a line per choice, thin bar, who voted): Instagram poll in DM · https://mobbin.com/screens/576f2ef0-2bcf-4021-8810-8060e35b54b5
- Drippy's asks (frosted menu, line icons, rows): Instagram long-press menu · https://mobbin.com/screens/d0d7bc4b-4d39-426d-b517-6db337dce599 ; Messenger menu · https://mobbin.com/screens/d5f6630c-68d3-4b83-8cc5-9697cee7210b
- Message bar (+ left, pill field, round send): Muse · https://mobbin.com/screens/698df56a-71eb-442f-bca0-a756231b8563
- A friend's add arrives at the top (white banner, face, short line): Snapchat in-app banner · https://mobbin.com/screens/91e4e33a-7a7c-4292-93cd-a29cd3a60aaa
- Approval with its button inside the message: Discord game invitation card · https://mobbin.com/screens/5c43edd3-d7a7-480f-b1e6-7934163e0a09 ; Google Pay card (above)
- Die-cut white border and soft shadow on stickers: WhatsApp sticker maker · https://mobbin.com/screens/ca44a516-efd6-457d-b28d-063f477a36dc (and Apple Messages stickers)
- Your face as a sticker: BeReal RealMojis · https://mobbin.com/screens/e612b336-aa31-47e1-b440-155b2bbae1bf ; face reactions row: Snapchat · https://mobbin.com/screens/fa105000-f35c-488d-be53-cd032c368b30

## Files
- `r13b.js` (the round), `r13b.css` (b- classes), `r12.js` (+ `Fluid`, vibrate only after a first tap), `app.js` (`?opt=1|2`; hooks: `renderPool` → `R13B.render`, `pushChat` → `R13B.push`, `showAsks` → `R13B.drippy`; no automatic friend add on this page), `switcher.js` (right-edge handle: options 1 and 2, See it 1–6, rate, keep/cut, Copy my ratings; the closed panel no longer casts a shadow on the page), `index.html`.
- `tools/judge.py`: stills and looping clips of both options at 390x844, device scale 2, served through Playwright routes (no local server). Clips step a paused fake clock 1/24 s per frame, so they play at real speed. `python3 r13b/tools/judge.py [OUT_DIR] [page friend drippy approve sticker clips]`.

## Not checked here
- A real iPhone (tilt permission, the iOS switch haptics, Safari's backdrop blur on the asks menu). Checked at 390x844 in Chromium with mouse gestures: a friend's drop, a spend, Drippy's button and an ask, hold to approve (down/up), a sticker throw, vote, typing and send, + into the add flow and back, back to Home.
