# Round 13b: the pool page, v3

Built on `r13/` (copy). Home, Fill the card, the landing and the unlock stay Round 12 A. Names, photos, places and amounts are examples ("Example" sits in the nav bar). Brief: `BRIEF.md`.

Deep links: `?opt=1&s=pool&p=fd` (or `opt=2`) plus `&r13=friend|spend|drippy|approve|stickers`.

v3 (after two rounds of blind judging) is a deeper redesign. The water now sits only at the bottom, where gravity puts it ("water on top" was physics that can't happen). The two options now differ in **how the chat is built**.

## The two options
- **1 · Messages.** Text uses Messages-grade bubbles: runs, one name on top, one face at the foot, tighter corners where bubbles touch. Money moments are clean receipt rows between hairlines: face, "Nia spent on hot pot", "Pool card · 7:42 pm", and the amount in Titan One on the right ("+$40" in the Pool's colour, "−$86" in ink). Photos are image bubbles, with a 44pt sticker button beside them.
- **2 · Moments first.** Photos and money are the big objects. A photo moment shows the face, "Nia spent $86 on hot pot", time, caption, then a 300pt photo with its stickers and a reaction row ("Tess stuck one on"). An add without a photo is a big "+$40" in Titan One. Plain messages are quiet lines: a small face and name, then the text, with no bubble.

## The same in both
- **Header**: compact and solid. It holds back, "Example", the card button, the name (Fraunces), the balance (Titan One), the plan line and "5 of 6 added". The chat fades out under it.
- **Water**: a shallow layer at the bottom, about 36pt at rest, with a living surface: an idle swell, slosh on tilt and waves that bounce off the walls. **The balance sets the level** at half a point per dollar (+$40 is 20pt up, −$60 is 30pt down).
- **Message bar**: a frosted glass capsule floating on the water. It sits about a third under, rides the waves and rises and falls with the level; the water shows through it and around it. Its left edge lines up with the chat column, so the water stays open under the faces. The chat ends just above it and fades out there (iOS scroll edge), so text is never cut or crossed.
- **A friend's add**: Owen's moment arrives just above the water. The chat's scroll locks, and a bead swells under his face, pinches off and falls into the open water. It digs a crater, round crown droplets fly, and a tapered jet pinches into a round droplet and a satellite; every droplet falls under gravity and leaves ring ripples. Then the level rises with the count-up and the bar lifts.
- **A friend's spend**: the moment posts and the level goes down quietly.
- **Drippy**: the button in the bar. Its asks pop up above the bar as a solid menu; the chat dims, but the water and the bar don't. The menu never offers what the chat already did: "Hold a table at the winner" disappears once the approval exists, and "Ideas for after dinner" appears. Drippy's messages carry its name, never a face, so in the chat area Drippy only ever appears as a sticker, plus the bar button.
- **Drippy's vote**: three plain lines. Once "Seoul Garden won", the radios go and the winner gets a check in the Pool's colour.
- **Hold to approve**: at rest it is an empty glass, a light tint of the Pool's colour with an ink label. Holding fills it with the Pool's colour, tilt-aware, with the label drawn in two layers clipped by the liquid (ink above, white in it). Full shows ✓ Approved, then Tess approves live (3 of 3). After that the faces and the full button fold into one quiet line, "✓ Paid $60 deposit · Kayla, you and Tess approved", "Needs 3 of 6" goes, the level drops $60, the plan line changes and Drippy confirms. No red Paid button stays.
- **Stickers**: real die-cut cut-outs of people from the app's own photos, cut with rembg (isnet-general-use) and given a white die-cut edge and a soft shadow (Apple Live Stickers): the peace sign, the tongue out, the wow face, the laugh. Drippy is the existing image, die-cut on its own outline.
  - The smiley button opens a row of stickers right under the photo. Flick one up: it lifts, flies over the photo and settles on a face-free spot inside it. It lands with a slap: it overshoots, then its shadow tightens. Its slot empties while it flies (no ghost) and pops back after.

## Borrowed ideas (Mobbin, iOS)
- **Option 1 structure**
  - Grouped bubbles: [Luma group chat](https://mobbin.com/screens/f0f8e0f3-6cb9-4c41-8bc9-05122ff973ac) and [Messenger](https://mobbin.com/screens/4d8d206b-7b60-4ce3-a375-dd3637349bb1).
  - Receipt rows: [Venmo payment detail](https://mobbin.com/screens/4775f1eb-932b-4baa-8c9a-e4001a1d5485) ("You paid … for … · date"), as a line between bubbles like the system rows in an [Instagram group DM](https://mobbin.com/screens/16ab9db6-6d06-4e20-a321-f2bb6a866189).
- **Option 2 structure**
  - Activity layout, with the photo as the big object, plus a reaction row: [Partiful activity](https://mobbin.com/screens/efc1f705-6938-4018-8fb6-c5a40c02bcf8) (avatar, "X added to Photo Album", caption).
  - Smiley-plus reaction on a photo: [Locket](https://mobbin.com/screens/c80cbd3b-ceeb-436d-a029-c4b50526bff1).
- **Frosted glass message bar floating over content**: [Muse](https://mobbin.com/screens/07ab0e0c-2a06-4996-8e88-08576e76546c) and [Partiful comment bar](https://mobbin.com/screens/fdb62215-e72b-49e1-b827-7f448d84bad6).
- **Drippy's asks, a solid menu with line icons**: [Instagram long-press menu](https://mobbin.com/screens/d0d7bc4b-4d39-426d-b517-6db337dce599).
- **Vote as plain lines with who voted**: [Instagram poll in DM](https://mobbin.com/screens/576f2ef0-2bcf-4021-8810-8060e35b54b5), without the bars.
- **Die-cut white edge and soft shadow**: [WhatsApp sticker maker](https://mobbin.com/screens/ca44a516-efd6-457d-b28d-063f477a36dc) and Apple Live Stickers.
- **People as stickers**: [BeReal RealMojis](https://mobbin.com/screens/e612b336-aa31-47e1-b440-155b2bbae1bf).

## Files
- **`r13b.js`**: the round.
- **`r13b.css`**: the `b-` classes.
- **`r12.js`**: adds `Fluid`, a linear shallow-water model with constant volume, idle swell, tilt as a body force, crater, crown droplets, a tapered jet that pinches into round droplets, and ring ripples. It also calls vibrate only after a first tap.
- **`app.js`**: hooks `renderPool` → `R13B.render`, `pushChat` → `R13B.push` and `showAsks` → `R13B.drippy`; no automatic friend add on this page.
- **`switcher.js`**: options 1 Messages and 2 Moments first, See it 1–6, Rate, Keep or cut, and Copy my ratings.
- **`img/stk-*.png`, `img/drippy-die.png`**: the stickers.
- **`tools/judge.py`**: the 16 judge files at 390x844, device scale 2, on Playwright's paused fake clock, with Playwright routes and no server. Run it as `python3 r13b/tools/judge.py [OUT_DIR] [page friend drippy approve sticker clips]`.

## Not checked here
- A real iPhone: tilt permission, iOS haptics, and Safari's backdrop blur on the glass bar.
- What was checked, at 390x844 in Chromium with mouse gestures: the drop, a spend, Drippy and an ask, hold to approve (down and up), a sticker flick, vote, typing and send, + into the add flow, and back to Home. There were no console errors, also with `?still=1`.
