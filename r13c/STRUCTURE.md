# Round 13c: the Pool page, merged

Built on `r13b/` (copy). Home, Fill the card, the landing and the unlock stay Round 12 A. Names, photos, places and amounts are examples ("Example" sits in the header line). Brief: `BRIEF.md`.

Deep links: `?opt=1|2|3&s=pool&p=fd`, plus `&r13=friend|spend|drippy|approve|stickers`. Add `&still=1` for no motion and no switcher.

## One page (all three options)
- **Header**: round white buttons (back, card), the Pool's name (Fraunces 21) centred in the nav row, the balance big and clear under it (Titan One 34, ink), then one quiet line: "5 of 6 added · Friday 8 pm · Picking a spot · Example". It is solid, so the chat never shows through it.
- **Chat**: Messages-grade bubbles from 13b option 1 (runs, name on top, face at the foot). Friends are white or light grey, yours are ink, Drippy's are sky.
- **Money**: receipt rows between hairlines (face, "Owen added to the Pool", time, amount on the right; adds in the Pool's colour).
- **Photo moments are the big objects** (13b option 2): the receipt line, the photo across the chat (350x296), then the caption, "Tess stuck one on" and the sticker button.
- **Water and bar as one**: the water sits at the bottom, 44pt plus 0.3pt per dollar ($240 is 116pt; +$40 raises it 12pt, −$60 lowers it 18pt). The white bar floats fully inside it: about 40pt of water over it, 28pt under it and 20pt either side, and it bobs with the surface. The bar has the bare + (the only way to add money), the field and Drippy's button.
- **Kept from 13b**: the drop from a friend's face (crater, crown, jet), Drippy's popover from its button, the round glass you hold to approve, and the vote.

## The three backgrounds
1. **Sky**: the page is the website's sky #DDF4FF, friends' bubbles are white, Drippy's are a deeper sky (#B9E8FF), and the buttons are white circles. The red water against the sky carries the energy.
2. **Pool colour**: the page is a light warm tint of the Pool's colour (7.5% of it over warm white; red Pool → a soft peach). Bubbles are white. It is computed from `--t-pool`, so a sky or sun Pool gets its own tint.
3. **Photo**: the Pool's cover photo (Kayla and Nia laughing, from the app's own `laugh.webp`) sits across the top behind the header. It is sharp at the top and fades into the white page under the name, with white round buttons over it. Bubbles are light grey, as in Messages.

## Stickers
- **Default set**: face cut-outs of the Pool's members, an object and Drippy. The tray shows "+" and then five stickers.
  - Jules as a big head, tongue out (from `flash.webp`), at a jaunty angle.
  - Nia laughing with her hand on her cheek (from `laugh.webp`).
  - Owen as a big head (from `peace.webp`).
  - Drippy: the existing image, die-cut on its own outline, never redrawn.
  - The cards and the thermos from the 13b set.
  - A sticker is never offered on the photo it was cut from.
- **How the defaults were made** (`tools/make_stickers.py`):
  - Nia: rembg (isnet-general-use with u2net_human_seg) on a 3x upscale of the photo.
  - Jules and Owen: the models lose dark hair on a dark background, so their outlines were traced by hand on a grid of the photo, and Owen's was refined with OpenCV GrabCut.
  - Each was then cleaned: the largest piece kept, holes filled, the contour smoothed and cut along a soft curve at the neck or wrist. A smooth white die-cut edge goes around it. The soft shadow is CSS.
- **Make your own**: "+" in the tray opens the phone's photo picker (`<input type="file" accept="image/*">`).
  - The page loads `@mediapipe/tasks-vision@1.3.0` from cdn.jsdelivr.net and runs its ImageSegmenter on the phone (CPU delegate) with the selfie segmenter model.
  - The model is vendored as `models/selfie_segmenter.tflite`. It is the Apache-2.0 `selfie_segmentation.tflite` from npm `@mediapipe/selfie_segmentation`, with the image-segmenter metadata added by `tools/add_seg_metadata.py`, because storage.googleapis.com is not reachable from here.
  - The mask is upsampled and smoothed, then cleaned: the largest piece is kept, holes are filled and the contour is smoothed. Where the frame cuts the person (shoulders at the bottom edge) it is cut along a soft oval instead of a straight line. A chamfer distance gives the white edge.
  - The result is checked: the person must cover 3 to 92% of the photo, the main piece must hold at least 60% of it, and its box must be at least 15% of the photo each way.
  - If loading, segmentation or that check fails (or takes over 20s), it falls back to a clean rounded die-cut of the middle of the photo, never a broken mask.
  - The reveal: the photo appears on a light veil ("Cutting you out…"), the background falls away, the person lifts off it with the white edge and shadow, and then shrinks into the tray just after "+".
- **Drag and drop**:
  - Press a sticker: it lifts (grows to 116% of its size on a photo, its shadow spreads, a tick) and follows the finger on a spring (k 640, slightly under-damped), a touch behind, riding up a little so the finger never hides it. It tilts with its speed.
  - Let go over a photo and it slaps on where it is: it lands a touch big, presses past flat and settles, its shadow snaps tight, and there is a double tick.
  - A quick flick (over 520pt/s) throws it in an arc onto a clear spot of the photo it is aimed at. Let go anywhere else and it springs back into its slot.
  - The tray never closes under a finger. `touch-action: none` is set on the tray stickers and on the flying one. Everything runs on one rAF loop.

## Borrowed (Mobbin, iOS)
- **Sky and Pool colour (a chat on a coloured page, white bubbles, round buttons)**:
  - [Instagram chat theme](https://mobbin.com/screens/8505b6e8-2e0b-4fd3-a821-f98489348916)
  - [Telegram wallpaper chat](https://mobbin.com/screens/fa4d7b65-d5d2-48ec-8d44-05f24fd70df5)
  - The theme colour carrying the room: [WhatsApp chat theme](https://mobbin.com/screens/d70c8844-0265-4e71-93b2-4d32bb891d7d) ("the chat color and wallpaper will both change")
- **Photo (cover photo behind the header, fading into the page)**:
  - The fade: [Messenger theme preview](https://mobbin.com/screens/4fbde695-e154-458d-9931-f682b7777a89)
  - The white round buttons over the photo: [Shazam concert page](https://mobbin.com/screens/2070c739-c3d7-45d2-96c5-7a9d31e86d4a)
  - The group's own photo as its cover, with the name and counts under it: [Once](https://mobbin.com/screens/1a66ff61-25eb-49b5-9b72-62165dede5aa)
- **Stickers**:
  - The white die-cut edge on a cut-out: [Instagram cutout sticker](https://mobbin.com/screens/b3da75e7-a40e-44b8-a4ac-e05877cc0103) and [Abode selfie sticker](https://mobbin.com/screens/6e0a5379-23e0-4c17-b00c-0abafd8e4a7e)
  - The person lifting off their photo: [Genie new sticker](https://mobbin.com/screens/9bfe75e5-59d4-4f97-b413-e109ce8ad1df)
  - "Drag stickers and cutouts to drop them anywhere": [Instagram sticker drawer](https://mobbin.com/screens/06f680fa-f02f-40bf-b8f9-8007c0f1828c)
- **Kept from 13b**:
  - Bubbles: [Luma](https://mobbin.com/screens/f0f8e0f3-6cb9-4c41-8bc9-05122ff973ac) and [Messenger](https://mobbin.com/screens/4d8d206b-7b60-4ce3-a375-dd3637349bb1)
  - Receipt rows: [Venmo](https://mobbin.com/screens/4775f1eb-932b-4baa-8c9a-e4001a1d5485), laid out as the system rows of an [Instagram group DM](https://mobbin.com/screens/16ab9db6-6d06-4e20-a321-f2bb6a866189)
  - The photo moment and who reacted: [Partiful activity](https://mobbin.com/screens/efc1f705-6938-4018-8fb6-c5a40c02bcf8)
  - The smiley-plus on a photo: [Locket](https://mobbin.com/screens/c80cbd3b-ceeb-436d-a029-c4b50526bff1)
  - A bar floating over content: [Muse](https://mobbin.com/screens/07ab0e0c-2a06-4996-8e88-08576e76546c)
  - Drippy's popover: [Instagram long-press menu](https://mobbin.com/screens/d0d7bc4b-4d39-426d-b517-6db337dce599)
  - The vote: [Instagram poll](https://mobbin.com/screens/576f2ef0-2bcf-4021-8810-8060e35b54b5)
- **Photos**: only the app's own (`img/`).

## Files
- **`r13c.js`**: the round.
  - The header, the merged chat, the water and bar, Drippy, the hold, and stickers (tray, drag, flick, slap).
  - Making a sticker: MediaPipe, mask cleaning, die-cut, fallback, reveal.
- **`r13c.css`**: the `b-` classes; `[data-bopt]` sets each background.
- **`app.js`**: accepts `?opt=3`; still hands the Pool page to `R13B.render`.
- **`switcher.js`**:
  - Options 1 Sky, 2 Pool colour and 3 Photo.
  - See it 1 to 7: the page, friend, spend, Drippy, approve, stickers and make a sticker.
  - Rate, Keep or cut, and Copy my ratings.
- **`img/stk-jules.png`, `stk-nia.png`, `stk-owen.png`** (new); `stk-cards.png`, `stk-thermos.png`, `stk-pot.png`, `stk-backpack.png`, `drippy-die.png` (from 13b).
- **`models/selfie_segmenter.tflite`**: the person model for "make a sticker".
- **`tools/make_stickers.py`, `tools/add_seg_metadata.py`, `tools/sample-you.jpg`**: the sticker maker, the model metadata, and the test photo (a crop of the app's `peace.webp`).
- **`tools/judge.py`**: the judge pack at 390x844 (device scale 2) on Playwright's paused fake clock, with routes and no server.
  - It routes cdn.jsdelivr.net to a local copy of the same pinned npm package when it exists, because the sandbox cannot reach jsdelivr.
  - `fallback` blocks the CDN to test the rounded die-cut.

## Not checked here
- A real iPhone:
  - tilt permission, iOS haptics and Safari's backdrop blur on the tray;
  - the photo picker;
  - how long the 15MB MediaPipe wasm takes to load over cellular (it starts loading on the "+" tap; after 20s it falls back).
- jsdelivr itself (blocked from this sandbox): the code path was tested with the identical package served by a Playwright route.
- What was checked, at 390x844 in Chromium with mouse gestures, on all three backgrounds:
  - the drop, a spend, Drippy, the hold;
  - drag and slap, a flick, a drop outside;
  - making a sticker (a real cut-out, and the offline fallback);
  - back to Pools, and + into the add flow.
  - No console errors, also with `?still=1`.
