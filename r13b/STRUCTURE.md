# Round 13b: the pool page, v4 (+ fixes)

Built on `r13/` (copy). Home, Fill the card, the landing and the unlock stay Round 12 A. Names, photos, places and amounts are examples ("Example" sits in the header). Brief: `BRIEF.md`.

Deep links: `?opt=1&s=pool&p=fd` (or `opt=2`) plus `&r13=friend|spend|drippy|approve|stickers`.

v4 is the last pass before Hussam sees it: deeper water, a white bar, a round glass for approving, object stickers, a popover for Drippy, a 20pt grid, and options that differ in more than the chat.

## The two options
- **1 · Messages.**
  - **Header**: a centred title (Fraunces 22) over the nav row, then "$240 · 5 of 6 added" on one quiet line, then the plan.
  - **Chat**: Messages-grade bubbles (runs, name on top, face at the foot).
  - **Money**: receipt rows between hairlines (face, "Nia spent on hot pot", time, and the amount on the right).
  - **Photos**: image bubbles.
  - **Drippy**: replies in sky bubbles, with the vote and the approval inside its bubble.
- **2 · Moments first.**
  - **Header**: the balance is the hero (Titan One 36), with the name and plan to its left.
  - **Moments**: photos (300pt) and money are the big objects, with a reaction row ("Tess stuck one on"). An add without a photo is a big "+$40".
  - **Messages and Drippy**: plain, unboxed lines. Drippy is told apart only by its sky-blue name.
- The difference is real in the header, the money moments and Drippy's messages. What they share (water, bar, glass, stickers, drop) is the same by design.

## The same in both
- **Water**: at the bottom only, one flat colour (the Pool's) plus a thin lighter surface line. It is honest about volume: 0.42pt per dollar, so $240 is about 100pt deep, +$40 is 17pt up and −$60 is 25pt down. The surface is alive: an idle swell, slosh on tilt, and waves that bounce off the walls.
- **Message bar**: a clean white bar, 20pt from each edge, floating in the lower part of the water with about 44pt of water above it at $240. It bobs with the surface and is placed by layout, not as a compositor layer, so it never tears while the water moves. Inside it: a bare + (the only way to add money), the field and Drippy's button. The chat ends under a white fade just above the water.
- **A friend's add**: the moment arrives just above the water, the chat's scroll locks, and room opens under it so a drop sized to the add ($40 is about 22pt) falls about 110pt swells under the face, pinches off and falls. It digs a crater, round crown droplets fly, and a tapered jet pinches into a round droplet and a satellite. Every landing makes a travelling surface wave (no stroked rings). The level rises with the count-up.
- **Drippy**: a compact white popover anchored to its button, with a small tail and no scrim. A tap outside closes it. Each ask has its own icon: a calendar with a check for "Hold a table", a bell, a drop, a dessert. "Hold a table" goes away once the approval exists.
- **The vote**: three plain lines. Once Seoul Garden wins, the radios and "Tap one to vote" go and the winner gets a check.
- **Hold to approve**: one Drippy message holds the line, "$60 deposit from the Pool card", and a row with a 56pt round glass. The resting glass holds a few points of water and a soft ring, a hint that it fills. Next to it, in one colour and never crossed: "Hold to approve" with the approvers' faces and "Kayla approved · 1 of 3". The bubble keeps a fixed width, and the faces are already in place (no image pops).
  - Hold and the glass fills with the Pool's water (tilt-aware), with ticks speeding up. Full shows a white check and "You approved · 2 of 3"; then Tess approves ("Approved · 3 of 3").
  - Then the row folds into "✓ Paid $60 deposit · Kayla, you and Tess approved", the level drops 18pt and Drippy confirms.
- **Stickers**: about 56pt die-cut objects cut out of the Pool's own photos with rembg (isnet-general-use): the red thermos and the hot pot from the hot pot photo, the playing cards and a backpack from the Discover photos. A sticker is never offered on the photo it was cut from. Masks are cleaned (largest piece, holes filled, eroded, smoothed contour), with a crisp white die-cut edge and a soft shadow. Drippy is the existing image, die-cut on its own outline.
  - The smiley opens a row overlaid inside the bottom of the photo (the chat never moves; × is 44pt). Flick one up and it flies in a real arc over the photo, growing as it rises with its shadow spreading, and lands on a face-free spot. On impact it overshoots and its shadow snaps tight. No ghost is left behind.
- **Grid**: 20pt side margins everywhere. The header is solid white with a hairline, so nothing shows through it. Option 2's title is smaller so the balance is the one hero. Header plus water plus bar take about 23 to 25% of the screen.

## Borrowed ideas (Mobbin, iOS)
- **Option 1 structure**
  - Option 1 header: the centred title of Apple Messages.
- Option 2 header: the big balance of Cash App.
- Grouped bubbles: [Luma group chat](https://mobbin.com/screens/f0f8e0f3-6cb9-4c41-8bc9-05122ff973ac) and [Messenger](https://mobbin.com/screens/4d8d206b-7b60-4ce3-a375-dd3637349bb1).
  - Receipt rows: [Venmo payment detail](https://mobbin.com/screens/4775f1eb-932b-4baa-8c9a-e4001a1d5485) ("You paid … for … · date"), as a line between bubbles like the system rows in an [Instagram group DM](https://mobbin.com/screens/16ab9db6-6d06-4e20-a321-f2bb6a866189).
- **Option 2 structure**
  - Activity layout, with the photo as the big object, plus a reaction row: [Partiful activity](https://mobbin.com/screens/efc1f705-6938-4018-8fb6-c5a40c02bcf8) (avatar, "X added to Photo Album", caption).
  - Smiley-plus reaction on a photo: [Locket](https://mobbin.com/screens/c80cbd3b-ceeb-436d-a029-c4b50526bff1).
- **A bar floating over content**: [Muse](https://mobbin.com/screens/07ab0e0c-2a06-4996-8e88-08576e76546c) and [Partiful comment bar](https://mobbin.com/screens/fdb62215-e72b-49e1-b827-7f448d84bad6).
- **Drippy's popover with line icons**: [Instagram long-press menu](https://mobbin.com/screens/d0d7bc4b-4d39-426d-b517-6db337dce599).
- **Vote as plain lines with who voted**: [Instagram poll in DM](https://mobbin.com/screens/576f2ef0-2bcf-4021-8810-8060e35b54b5), without the bars.
- **Die-cut white edge and soft shadow**: [WhatsApp sticker maker](https://mobbin.com/screens/ca44a516-efd6-457d-b28d-063f477a36dc) and Apple Live Stickers.
- **Stickers lifted out of your own photos**: Apple Live Stickers.

## Files
- **`r13b.js`**: the round.
- **`r13b.css`**: the `b-` classes.
- **`r12.js`**: adds `Fluid`, a linear shallow-water model with constant volume, idle swell, tilt as a body force, crater, crown droplets, a tapered jet that pinches into round droplets, and ring ripples. It also calls vibrate only after a first tap.
- **`app.js`**: hooks `renderPool` → `R13B.render`, `pushChat` → `R13B.push` and `showAsks` → `R13B.drippy`; no automatic friend add on this page.
- **`switcher.js`**: options 1 Messages and 2 Moments first, See it 1–6, Rate, Keep or cut, and Copy my ratings.
- **`img/stk-thermos.png`, `stk-pot.png`, `stk-cards.png`, `stk-backpack.png`, `img/drippy-die.png`**: the stickers.
- **`tools/judge.py`**: the 16 judge files at 390x844, device scale 2, on Playwright's paused fake clock, with Playwright routes and no server. Run it as `python3 r13b/tools/judge.py [OUT_DIR] [page friend drippy approve sticker clips]`.

## Not checked here
- A real iPhone: tilt permission, iOS haptics, and Safari's backdrop blur on the glass bar.
- What was checked, at 390x844 in Chromium with mouse gestures: the drop, a spend, Drippy and an ask, hold to approve (down and up), a sticker flick, vote, typing and send, + into the add flow, and back to Home. There were no console errors, also with `?still=1`.
