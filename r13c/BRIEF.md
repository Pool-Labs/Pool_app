# R13c brief: the pool page, merged (8 Dec 2026)

Read first: the `anthropic-skills:pool-taste` skill (the rubric; it wins over any other guide), `r13b/STRUCTURE.md`, `r13b/BRIEF.md`, and his ratings below. Use `anthropic-skills:impeccable` and `anthropic-skills:design-taste-frontend` as anti-slop checklists.

## His R13b ratings (8 Dec, verbatim)
- OPT-1 yes 7 "Looks nice and clean and people are used to it."
- OPT-2 yes 6 "Its nice and clean but too blank and white. Maybe with a different background and a more lively one and better energy it could look better. Let's see if we can merge the two."
- KEEP water at the bottom, 0.3pt per dollar, the white bar floating in the water, the drop from their face (crater, crown, jet), receipt rows for money (1), moments as the big objects (2), Drippy's popover from its button, the round glass you hold to approve, die-cut object stickers from the photos, throw a sticker in an arc · CUT nothing.
- "Just change the stickers to something custom or more clean or funny, maybe users can import their stickers or cutouts of their faces or whatever and make the drag and drop more smooth. Let's make the typing bar match more with the fluid either by raising the fluid level a bit or merging the two."

## Build (start from r13b/, copy it to r13c/)
1. **Merge 1 and 2 into one page.** Option 1 is the base (bubbles, because people are used to it) plus option 2's photo and money moments as the big objects, and option 1's receipt rows for money. One header with the balance clearly readable. Everything kept above stays as it is unless a point below changes it.
2. **More life: the background.** "Too blank and white." The options this round are three backgrounds on the same merged page, `?opt=1|2|3`, each truly different and tasteful (light only, never dark, no gradient washes, no glows):
   - 1 · Sky: the website's sky (#DDF4FF / #A9E4FF) as the page, white bubbles.
   - 2 · The Pool's own colour, as a soft light tint of it, carrying the room's energy (red Pool → a light warm tint).
   - 3 · Photo-led: the Pool's cover photo (a candid group photo from the app's photos) at the top of the page, softened behind the header, fading to the page colour. No blur glow; it must read as a real photo, like a profile or group cover in a shipped app.
   Each must still keep money readable and the chat calm. Label the references you take from (Mobbin: `mcp__Mobbin__search_screens`, for example group chats with wallpapers, Telegram/WhatsApp chat backgrounds, Partiful, iMessage group photos).
3. **The bar and the fluid as one.** Raise the fluid so the white bar floats fully inside the water, with water visibly above and around it at rest ($240), or merge the bar into the surface so it reads as one object. Keep 0.3pt per dollar for how much the level moves.
4. **Stickers: custom, clean, funny.**
   - Users make their own: a "+" tile in the sticker tray opens the phone's photo picker (`<input type="file" accept="image/*">`) and cuts the person out on the device: try MediaPipe's in-browser image segmenter (`@mediapipe/tasks-vision` from cdn.jsdelivr.net; selfie or person model). The result is a clean die-cut sticker with a white edge and a soft shadow, added to the tray. If segmentation fails, fall back to a clean rounded die-cut of the photo, never a broken mask.
   - Default set: a few face cut-outs of the Pool's members (clean edges, sharp sources; rembg is installed and works) and the best object cut-outs, plus Drippy (the existing image, never redrawn). Make the set feel funny and alive: for example a big-head cut-out, a face at a jaunty angle. No emoji copies, no word stickers.
5. **Smooth drag and drop.** Pick a sticker up from the tray with your finger: it lifts (scales up, shadow grows) and follows the finger with a slight spring lag, tilting with velocity. Drop it on a photo and it slaps in place (overshoot, shadow tightens, a haptic tick). A quick flick still throws it in an arc. Drop it outside a photo and it springs back to the tray. 60 fps; `touch-action: none` on the dragged element.
6. Keep: the drop from a friend's face (crater, crown, jet), Drippy's popover from its button, the round glass you hold to approve, the bare + as the only way to add, website fonts and colours, every pool-taste hard rule, "Example" labels.

## Check and deliver
- Render with Playwright routes (no local server): `/home/claude/tools/shot.py`, `frames.py`, `clips.py`; `r13b/tools/judge.py` makes the judge files. Test drag, flick, drop outside, import (use a sample photo with `set_input_files`), the drop, the hold, Drippy.
- Judge files in `/home/claude/judge/r13c/`, all 390x844 at 2x: for each option N in 1, 2, 3: `optN-page.png`, `optN-friend.png`, `optN-sticker.png`; plus once (they're the same on every background, so use option 1): `make-sticker.png` (an imported photo cut out into a sticker in the tray), clips `optN-friend.webp`, `drag.webp` (pick up, drag, slap), `import.webp`, `approve.webp`.
- Switcher: options 1–3 named Sky, Pool colour, Photo; See it: friend, spend, Drippy, approve, stickers, make a sticker. `r13c/STRUCTURE.md` lists what was borrowed from where.
- Commit on branch app-prototypes; do not push or deploy.
