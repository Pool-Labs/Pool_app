# Round 13b: the pool page, redone

Built on `r13/` (copy). Home, Fill the card, the landing and the unlock stay Round 12 A. `?opt=1|2` switches only where the pool's water lives; everything else on the pool page is identical. Names, photos, places and amounts are examples (labelled once, under the pool's name). Brief: `BRIEF.md`.

Deep links: `?opt=1&s=pool&p=fd` (or `opt=2`) plus `&r13=friend|spend|drippy|approve|stickers`.

v2 (after the first blind judging): no tank, no slab, no toast, a stronger drop, a clean hold button, photo stickers, a calmer chat, and the copy fixes below.

## The two options
- **1 · Water on top.** The pool's water runs edge to edge along the bottom of the header, under the name (Fraunces), the plan, "Example" and the balance (Titan One). No box and no glass: just the water and the page. A friend's add: their face peeks just above the waterline, in the clear gap between the name and the balance (it never covers Back, the name or the card button). An 18pt drop swells under it, pinches off and falls in.
- **2 · Water at the bottom.** A shallow, living layer of water at the bottom of the phone, with the message bar sitting in it. A friend's add: their moment arrives at the bottom of the chat, just above the water, and the drop falls a short, clear way from their face. The chat always ends a little above the water and follows it up and down.

In both options, **the balance sets the level**: about half a point per dollar, so +$40 raises the water about 20pt and −$60 lowers it about 30pt. A spend posts its moment and the level goes down quietly. Adding money has one way in: the composer's +.

## The liquid (`r12.js` → `R12.kit.Fluid`; `Liquid` is unchanged for Home and Fill the card)
Linear shallow water in flux form on a ~3pt column grid:
- **Constant volume**: water only moves between columns, so a crater on one side lifts the rest.
- **Waves travel to both walls and bounce back**: wave speed 430–460pt/s, light damping.
- **An idle swell** (two slow travelling waves, about 3pt high), so the surface is never a ruled line.
- **Inertia on tilt**: the phone's tilt (iOS asks on the first tap) enters as a body force, so the water reaches its new slope through the walls: it lags, overshoots and settles.
- **The drop**: an outward push digs a crater with a rim, about seven splash droplets fly and fall back with their own ripples, and the crater closes into a rebound jet whose tip pinches into a droplet.
- **Look**: flat, one colour plus a thin lighter surface line. No glow, no gradient, no fake 3D.

## The chat (`r13b.js` + `r13b.css`, `b-` classes)
`app.js` hands the pool page to `R13B.render` and chat posts to `R13B.push` (4 small hooks).
- **Bubbles**: friends' bubbles are `#F1F3F6`, yours are ink, Drippy's are the website's lightest sky `#DDF4FF`. A run of bubbles shows one name on top and one face at its foot, with tighter corners where bubbles touch. Drippy shows once per message (its image), plus the composer button. The header is solid and the chat fades as it slides under it.
- **Money moments**: the photo and the money form one bubble ("$86 · Spent on hot pot · Pool card · 7:42 pm"; adds read "+$40 · Added to the Pool"). The caption is the person's own bubble underneath. A sticker button (44pt) sits beside a photo.
- **Drippy's vote**: three plain lines (check circle, place, "Korean BBQ · 10 min away", voters' faces, count). No bars, no boxes.
- **Message bar**: the + (the only way to add money), the field, Drippy's button inside it (the existing image, never redrawn), and a send button that appears when you type. Every target is 44pt.
- **Drippy's asks**: a solid white menu springs up above the bar from Drippy's button, and the page dims behind it. "Find a table…" brings an answer, then the approval.
- **Hold to approve**: Drippy's bubble asks the question and shows "$60 · Deposit from the Pool card · Needs 3 of 6 to approve". Under the bubble, on the page, are the approvers' faces (clear, with a check) with "Kayla approved · 1 of 3", then the button. Hold it and it fills from the bottom like a glass, tilt and all. The label is drawn in two clipped layers (ink above the water, white in it), and the ticks speed up as it fills.
  - The states stay in the pool's colour: Approved, then Tess approves live (3 of 3), then Paid. "Needs 3 of 6" goes away, the level drops $60, the balance counts down, the plan line becomes "Friday 8 pm · Seoul Garden", and Drippy confirms.
- **Stickers**: real faces cut round with a white die-cut border (RealMojis: You, Kayla, Jules, Owen, Nia) and Drippy die-cut along its own outline (`img/drippy-die.png`, the existing image used as is, with a white border made from its alpha).
  - The sticker button opens a tray right under the photo. Flick a sticker up: it lifts, flies over the photo and lands on a clear spot (a face-free list per photo, skipping other stickers) fully inside the photo. It lands with a slap (overshoots, presses flat, settles while its shadow tightens), then the tray closes. A weak flick springs back to the tray.

## Copy
Plan line "Friday 8 pm · Picking a spot" while voting (then "· Seoul Garden"); no per-person prices ("10 min away"); one card name, "the Pool card"; Pool with a capital P ("Added to the Pool", "What's left in the Pool?"); "Example" once under the pool's name. Never crew, split, owes, instant(ly), fronting or chasing; no interest, earn or yield.

## Borrowed ideas (Mobbin, iOS)
- Grouped bubbles, name on the first, face on the last, day line: [Luma group chat](https://mobbin.com/screens/f0f8e0f3-6cb9-4c41-8bc9-05122ff973ac)
- Grey incoming bubbles with small faces: [Instagram DM](https://mobbin.com/screens/408a78c4-3757-4abc-b97f-2173dfdd8bbd)
- Tighter corners inside a run, round side button beside a photo: [Messenger](https://mobbin.com/screens/4d8d206b-7b60-4ce3-a375-dd3637349bb1)
- Money moment as one bubble (amount big, what and when under it): [Google Pay chat payment card](https://mobbin.com/screens/bdf8121f-8486-448d-9de9-cc6dec3e4a99)
- Photo plus footer card in a chat: [Instagram DM shared post](https://mobbin.com/screens/2b3616fc-bcdb-4fc4-b75a-86b2facdeb96)
- Smiley-plus sticker button on a photo: [Locket](https://mobbin.com/screens/c80cbd3b-ceeb-436d-a029-c4b50526bff1)
- Add-reaction button: [Slack](https://mobbin.com/screens/353af987-cfa9-4474-a66a-9edbde631378)
- Drippy's vote as plain lines with who voted: [Instagram poll in DM](https://mobbin.com/screens/576f2ef0-2bcf-4021-8810-8060e35b54b5), with the bars removed
- Drippy's asks, a solid menu with line icons over a dimmed page: [Instagram long-press menu](https://mobbin.com/screens/d0d7bc4b-4d39-426d-b517-6db337dce599) and [Messenger menu](https://mobbin.com/screens/d5f6630c-68d3-4b83-8cc5-9697cee7210b)
- Message bar (+ left, pill field, round send): [Muse](https://mobbin.com/screens/698df56a-71eb-442f-bca0-a756231b8563)
- Approval as a button under the message: [Discord game invitation](https://mobbin.com/screens/5c43edd3-d7a7-480f-b1e6-7934163e0a09)
- Die-cut white border and soft shadow: [WhatsApp sticker maker](https://mobbin.com/screens/ca44a516-efd6-457d-b28d-063f477a36dc) and Apple Live Stickers
- Faces as stickers: [BeReal RealMojis](https://mobbin.com/screens/e612b336-aa31-47e1-b440-155b2bbae1bf)
- Face reactions row: [Snapchat](https://mobbin.com/screens/fa105000-f35c-488d-be53-cd032c368b30)

## Files
- `r13b.js`: the round.
- `r13b.css`: the `b-` classes.
- `r12.js`: adds `Fluid` and calls vibrate only after a first tap.
- `app.js`: `?opt=1|2`; hooks `renderPool` → `R13B.render`, `pushChat` → `R13B.push`, `showAsks` → `R13B.drippy`; no automatic friend add on this page.
- `switcher.js`: the right-edge handle with options 1 and 2, See it 1–6, Rate, Keep or cut, and Copy my ratings. The closed panel no longer casts a shadow on the page.
- `img/drippy-die.png`, `index.html`.
- `tools/judge.py`: stills and looping clips of both options at 390x844, device scale 2, served through Playwright routes (no local server). It runs on Playwright's paused fake clock, so stills land on the same frame every run and clips play at real speed. The friend clip opens with a small simulated tilt so the slosh shows. Run it as `python3 r13b/tools/judge.py [OUT_DIR] [page friend drippy approve sticker clips]`.

## Not checked here
- A real iPhone: tilt permission and iOS haptics. What was checked, at 390x844 in Chromium with mouse gestures: a friend's drop, a spend, Drippy's button and an ask, hold to approve (down and up), a sticker flick, vote, typing and send, + into the add flow, and back to Home. There were no console errors, also with `?still=1`.
- The face stickers are round cut-outs (RealMojis), not silhouette cut-outs: no segmentation model could be fetched here that kept hair reliably on the 128px face photos.
