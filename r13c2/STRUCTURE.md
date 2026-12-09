# Round 13c · after: the Pool page, merged, following DESIGN.md

A copy of `r13c/` (kept untouched as the before), rebuilt to follow `DESIGN.md`: same page, same options, same deep links, same parts; only the rules applied. Every change and the rule behind it, with before → after counts, is in `CHANGES.md`. Home, Fill the card, the landing and the unlock stay Round 12 A. Names, photos, places and amounts are examples ("Example" sits in the header line). Brief: `BRIEF.md`.

Deep links: `?opt=1|2|3&s=pool&p=fd`, plus `&r13=friend|spend|drippy|approve|stickers`. Add `&still=1` for no motion and no switcher.

## The system in this build
- **`tokens.css`** defines every token once, named after DESIGN.md (`--color-*`, `--spacing-*`, `--rounded-*` exactly as `design.md export --format css-vars` gives them; `--text-*`, `--font-weight-*`, `--leading-*`; the hairline and float shadows; `--ease` and 140/200/240ms). `kit.css` maps its `--k-*` names onto them.
- **Text**: 16 body, 14 secondary (ink 2), 13 caption (ink 3), Pool title Fraunces 26, money Titan One 34 (balance) and 20 (rows). Nothing under 13, nothing lighter than ink 3.
- **Radii**: 12 (run corners, the popover, vote rows), 20 bubbles, 24 photos, full for pills, avatars and round buttons. **Spacing** on the 4px steps.
- **Shadows**: the hairline shadow on bubbles and round buttons; the float shadow on the composer, the tray, the popover and a lifted sticker.
- **Motion**: interface transitions 140–240ms ease-out on named properties; the physics (water, drop, drag, slap, flick) as it was. Reduced motion: the water still, the drop and the slap shortened, the flick's arc short with no spin.

## One page (all three options)
- **Header**: compact and frosted (translucent white at 84% with a 24px backdrop blur), so rows scroll under it blurred instead of sliced; its hairline fades in over the first 8pt of scroll (a scroll-driven animation; a scroll listener where that is missing). It has 44pt round white buttons with the hairline shadow (back, card), the Pool's name (Fraunces 26) in the nav row, the balance (Titan One 34, ink), and one quiet caption line: "5 of 6 added · Friday 8 pm · Picking a spot · Example".
- **Chat**: Messages-grade bubbles from 13b option 1 (runs, name on top, face at the foot; 20 radius, 12 where bubbles touch). Friends' and Drippy's bubbles are white with the hairline shadow; yours are ink. Drippy is told apart by its sky-link name and its own face (the existing image) at the foot of its runs. Radio rings are ink 3.
- **Money**: receipt rows, 56 tall between hairlines (face, "Owen added to the Pool" at 14, time at 13, the amount in Titan One 20 on the right, always ink). The sign is drawn in Figtree at the same size, because Titan One's minus has the same shape as its hyphen; the text is still U+2212.
- **Photo moments are the big objects** (13b option 2): the receipt line, the photo across the chat (350x296, 24 radius), then the caption (16), "Tess stuck one on" (13) and the sticker button.
- **Water and bar as one**:
  - The water is the website's glossy red, #D93042 at the surface deepening to #A3101F (vertical only, no glow), with a thin light surface line (1.2pt, white at 62%). It has a slow idle swell of about 4pt, tilt and wall waves.
  - The level is 44pt plus 0.3pt per dollar: $240 is 116pt, +$40 is +12pt, −$60 is −18pt (measured: 116 → 128 → 110), with a slosh each time. It never drops below the bar's floating line.
  - The white bar (the composer: a white pill, 48 tall, the float shadow) rests 32pt above the bottom edge whatever the balance (the thumb's spot), with water on all four sides. It rides the surface over it: it bobs with half of the surface's movement and tilts with its slope (up to 4°), with a soft shadow under it in the water.
  - The bar holds the bare + (the only way to add money), the field and Drippy's button.
- **The chat never jumps**: new rows arrive and the chat glides up on a critically damped spring. The chat's end moves up only if the water rises more than 14pt past where it started, and never slides down. The largest move of an old row between two frames is now 12pt in a friend's add and 18pt in the approval (both are glides).
- **A friend's add**: the receipt row glides in at the end of the chat, just above the water (no gap opens). A bead swells under Owen's face and necks, then lets go as a teardrop whose tail pulls in as it falls straight down into the water: crater, crown, jet.
- **Hold to approve**: Drippy's white bubble, with the hold row under a hairline. The glass (56) is the Pool's light tint with the rim at 24% ink drawn over the liquid, and the Pool's water sitting at a quarter, with its surface line. Hold and it fills. Once all three approve, the row reads "Approved · 3 of 3", and the $60 lands as a receipt row like every other money row ("Drippy paid the deposit · Seoul Garden · 3 approved · −$60"), followed by Drippy's confirmation.
- **Drippy's popover**: a native popover (`popover="auto"`) right after Drippy's button, which is its command invoker; anchored to the button with CSS anchor positioning (it follows the bar as it rides the water), 254 wide, 12 radius, the float shadow, no scrim, three plain rows in a focusgroup menu. Light dismiss, Esc and focus return come from the browser; a keyboard open focuses the first row. Script placement covers browsers without anchor positioning, and a hidden div covers those without popovers.
- **Kept from 13b**: the vote.

## The three backgrounds
1. **Sky**: the page is sky 3 (#DDF4FF), with white bubbles for everyone (Drippy included) and white round buttons. The red water against the sky carries the energy.
2. **Pool colour**: the Pool's own light tint from DESIGN.md (red Pool → pool-red-tint #FCE7E9), with white bubbles. It reads `--t-pool-tint`, so a sky or sun Pool gets its own tint.
3. **Photo**: the sky page, with the Pool's own cover photo (the hot pot group photo, its cover in `data.js`) at the top of the chat history (24 radius), captioned "Friday dinners · 6 in · Example". It scrolls away with the history. The header stays small and frosted. The judge still `opt3-page.png` is scrolled up to it; the page opens at the latest message like every chat.

## Stickers
- **Default set** (`tools/make_stickers.py`):
  - The set: Nia laughing, hand on her cheek (`laugh.webp`); a friend on the trail, grinning (`r8/trail.webp`); the thermos (`hotpot.webp`); the backpack (13b); and Drippy, the existing image, die-cut on its own outline and never redrawn.
  - Cut from sharp sources only, with rembg plus alpha matting (pymatting), which keeps a soft matte and clean colours.
  - Cleaned: the largest piece is kept, holes are filled and the alpha is smoothed. An even white stroke is grown from a smoothed silhouette with a distance transform. The soft shadow is CSS.
  - The hand-traced Jules and Owen are gone. Kayla (the matte broke), Jules (a second person cut by the frame), the cards and the hot pot were tried and left out as not clean.
  - A sticker is never offered on the photo it was cut from.
- **The tray**: a 56pt white pill with the float shadow right under the photo, in the caption's place, so it never covers a face and nothing moves. It holds "+" (a quiet round button), your stickers, then the set, then ×. Every sticker is 56 on a photo.
- **Make your own**: "+" opens the phone's photo picker (`<input type="file" accept="image/*">`).
  - The page loads `@mediapipe/tasks-vision@1.3.0` from cdn.jsdelivr.net and runs its ImageSegmenter on the phone (CPU delegate) with the selfie segmenter.
  - The model is vendored as `models/selfie_segmenter.tflite`. It is the Apache-2.0 `selfie_segmentation.tflite` from npm `@mediapipe/selfie_segmentation`, with segmenter metadata added by `tools/add_seg_metadata.py`, because storage.googleapis.com is not reachable from here.
  - The mask is cut with a firm threshold (0.62, since the model's soft edge is mostly background), cleaned (largest piece, holes filled) and smoothed, then pulled in a touch. Where the frame cuts the person, it is cut along a soft oval. The person's colours are kept as they are, and a chamfer distance gives the white edge.
  - Sanity checks fall back to a clean rounded die-cut of the photo (as do a failed load or 20s with no answer), never a broken mask.
  - While it works, the page dims (ink at 34%, never white) and the photo sits in the middle with "Cutting you out…" in a white pill with a native indeterminate progress ring (slower, never stopped, under reduced motion). Then the background falls away, the person lifts off with the white edge and shadow, and shrinks into the tray just after "+".
- **Drag and drop** (the judges' favourite part, kept):
  - The flying copy starts exactly where the tray's sticker is (a clone of its decoded image, so nothing pops) and lifts to 1.15× on a quick spring (k 900, about 0.12s) while its shadow grows.
  - It follows the finger on a slightly under-damped spring, a touch behind and riding up 10pt, tilting with its speed.
  - Let go over a photo and it slaps on in about 0.16s: it presses to 0.92, snaps back, and its shadow goes tight on contact, with a double tick.
  - A flick (over 520pt/s) throws it in an arc onto a clear spot. Anywhere else it springs back into its slot.
  - Without dragging: a tap, or Enter/Space, sends it along the same arc onto a clear spot of the tray's photo (a single-pointer and keyboard alternative).
  - `touch-action: none` is on the tray stickers and the flying one, and everything runs on one rAF loop.

## Borrowed (Mobbin, iOS)
- **Sky and Pool colour (a chat on a coloured page, white bubbles, round buttons)**:
  - [Instagram chat theme](https://mobbin.com/screens/8505b6e8-2e0b-4fd3-a821-f98489348916)
  - [Telegram wallpaper chat](https://mobbin.com/screens/fa4d7b65-d5d2-48ec-8d44-05f24fd70df5)
  - The theme colour carrying the room: [WhatsApp chat theme](https://mobbin.com/screens/d70c8844-0265-4e71-93b2-4d32bb891d7d) ("the chat color and wallpaper will both change")
- **Photo (the group's cover as a rounded card at the top of the history)**:
  - The group's own photo with its name and count under it: [Once](https://mobbin.com/screens/1a66ff61-25eb-49b5-9b72-62165dede5aa)
  - A rounded cover card at the top of a page: [Luma event](https://mobbin.com/screens/3fa03c62-92d7-4913-8e49-ea5bea6be281)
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
- **`tokens.css`**: DESIGN.md's tokens, once. **`CHANGES.md`**: every change with its rule, and the counts.
- **`r13c.js`**: the round.
  - The header, the merged chat, the water and bar, Drippy, the hold, and stickers (tray, drag, flick, slap).
  - Making a sticker: MediaPipe, mask cleaning, die-cut, fallback, reveal.
- **`r12.js`** (13c copy): `Fluid` takes `deep` (a vertical gradient from the surface colour), `lineW`, and `swellS` (swell speed).
- **`r13c.css`**: the `b-` classes, all on tokens; `[data-bopt]` sets each background.
- **`app.js`**: accepts `?opt=3`; still hands the Pool page to `R13B.render`.
- **`switcher.js`**:
  - Titled "Round 13c · after"; its ratings save apart from Round 13c's (`r13c2-ratings`).
  - Options 1 Sky, 2 Pool colour and 3 Photo.
  - See it 1 to 7: the page, friend, spend, Drippy, approve, stickers and make a sticker.
  - Rate, Keep or cut, and Copy my ratings.
- **`img/stk-nia.png`, `stk-hiker.png`, `stk-thermos.png`** (cut by `tools/make_stickers.py`); `stk-backpack.png`, `drippy-die.png` (from 13b).
- **`models/selfie_segmenter.tflite`**: the person model for "make a sticker".
- **`tools/make_stickers.py`, `tools/add_seg_metadata.py`, `tools/sample-you.jpg`**: the sticker maker, the model metadata, and the import test photo (Kayla, a crop of the app's `laugh.webp`).
- **`tools/judge.py`**: the before/after pairs (`r13c/` and `r13c2/` in the same state and scroll) and the Keep/Cut clips of this build, at 390x844 (device scale 2) on Playwright's paused fake clock, with routes and no server. Output: `/home/claude/judge/r13c2/`.
  - It routes cdn.jsdelivr.net to a local copy of the same pinned npm package when it exists, because the sandbox cannot reach jsdelivr.
- **`tools/audit.py`**: measures the rendered page against DESIGN.md (distinct text sizes, colours, radii, transition durations; text under 13; overflow; console errors) for `r13c` or `r13c2`.

## Not checked here
- A real iPhone:
  - tilt permission, iOS haptics and Safari's backdrop blur on the tray;
  - the photo picker;
  - how long the 15MB MediaPipe wasm takes to load over cellular (it starts loading on the "+" tap; after 20s it falls back).
- jsdelivr itself (blocked from this sandbox): the code path was tested with the identical package served by a Playwright route.
- What was checked, at 390x844 in Chromium with mouse gestures, on all three backgrounds:
  - the drop, a spend, Drippy (pointer, keyboard, Esc, light dismiss, an ask sent), the hold;
  - drag and slap, a flick, a drop outside, a tap, Enter on a sticker;
  - making a sticker (a real cut-out);
  - reduced motion (the short drop and slap, the water still);
  - back to Pools, and + into the add flow.
  - No console errors (also with `?still=1`), no horizontal overflow, no text under 13px.
