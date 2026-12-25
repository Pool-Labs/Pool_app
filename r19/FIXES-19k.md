# 19k · fixes from judge pass 5 (25 Dec)

Verdicts: `verdicts/judge-a-5.md`, `-b-5.md`, `-c-5.md`. Scores (A / B / C):
- INVITE 7 / 6.5 / 7
- ASK 8 / 7.5 / 7
- TEAM 7.5 / 7.5 / 8
- WALLET 8 / 8 / 8

All four are Yes from every judge. This pass fixes what two or more judges agreed on, plus a few safe singles. It isn't judged again. Version `?v=19k`; switcher KEY `r19k-ratings`, handle `19k`. Record what you did under each item, in this file.

## Agreed by all three
1. **The Pool team's face is never Drippy** (complaint #1: "support is AI nonsense").
   - In the header and on the pinned inbox row, use Pool's wordmark tile: a rounded square in sky 2 with "Pool" in Titan One, ink, as on the card (R15). There's no logo file in the repo, and the outlined inflatable-pool logo is never redrawn. Leave `img/team.webp` as a swap-in point (Hussam's and a teammate's real photos, overlapping like a Messages group), used when the file exists.
   - Hussam's monogram: ink "H" on white with a hairline (not a sun disc), until his real photo arrives. Leave `img/hussam.webp` as a swap-in point, used when the file exists.
   - **Done (19k):**
     - The header and the pinned Messages row use Pool's wordmark tile (`teamTile()`): a rounded square in sky 2 with "Pool" in Titan One, ink (56pt at 20 in the header, 44pt at 13 in the inbox). You's "Chat with the Pool team" row uses it too.
     - Drippy is gone from every team surface.
     - `r19/img/team.webp` is probed at boot and replaces the tile wherever it shows, once it exists; `r19/img/hussam.webp` replaces the "H" the same way (`swapIn()`). The harness treats the 404s of these two probes as expected.
     - Hussam's "H" is ink on white with a 1px ink 14% hairline.
2. **The invite pile: fewer pieces, the card readable.**
   - Drop the bottom-right torso print. Three pieces only: the card, **one** print, Kayla's sticker, plus her note.
   - The one print must not be the photo the sticker was cut from; Kayla must not show twice. Pick another Cabin weekend photo with faces.
   - Re-cut Kayla's sticker from a source where her whole head is in frame, so the die-cut outline is round all the way. No straight side.
   - Kayla's note goes above-left of the sticker and off the card's photo. The card's name "Cabin weekend" and at least half its photo must show.
   - **The water never reaches a word:** keep "$340" and "3 in" at least 6pt above the surface on every frame. Limit the slope under the pile as the welcome does, or let the card roll with it, and cap the swell under the card at 4pt. Add the welcome's 18-frame check at 844 and 664.
   - **Done (19k):**
     - Three pieces and her note:
       - her card, its name showing again;
       - one print, the flash photo (Jules and a friend; never `laugh.webp`, the sticker's source, so Kayla shows once), tucked behind the card at its top left, with the faces in the part that shows;
       - her sticker on the card's top-right corner;
       - her note above-left of the sticker and above the card's top edge (off its photo).
     - The bottom-right torso print is gone.
     - The card's name "Cabin weekend" is whole, and about 60–70% of its photo shows.
     - **The sticker:** re-cut (`r19/img/stk-kayla.png`). The repo has no photo with Kayla's whole head in frame (`laugh.webp` cuts the back of her head), so the die-cut follows her head where the photo has it and an oval inside the frame where it doesn't, then a rounded white edge on a padded canvas. It is round all the way; the harness measures the left edge's longest straight run.
     - **The water:**
       - The card sits higher (LIFT: 15–16pt, computed from where "$340" and "3 in" fall at −4° and its roll of ±3°), so the words clear the mean surface by 10pt or more.
       - The water under the pile is calmer (swell 1.2, more damping) and stays level when the phone tilts; the tilt spreads the pile instead.
       - Measured over 40 frames with tilts both ways: the words clear the surface by at least 15pt, and the swell under the card is at most 3.4pt.
       - The welcome's 18-frame check now runs on the pile at 844 and 664: words at least 6pt above the surface, swell at most 4pt, nothing over the headline, the plan lines or Jump in.

## Agreed by two
3. **The Messages sun's badge** (A, B, C on the badge):
   - Make the 2pt ring the page colour under the button (Moments' top), not sky 2, so it reads as a cut-out, not a halo.
   - Fill it with flat iOS red (#FF3B30).
   - Move its centre onto the rim at about 45°, covering at most a quarter of the ball.
   - Stop the highlight's travel at the badge's edge so it never slides under it.
   - **Done (19k):**
     - The ring is #B8E3E5, sampled from Moments' top under the button (the sky with the sun's light), so it reads as a cut-out (within ΔE00 3 of the page there).
     - The fill is flat #FF3B30.
     - Its centre sits on the rim at 45° (`top/right: -4.56px`), covering about 15% of the ball.
     - The highlight is now 14 × 6.5, resting at (−5.5, −13.5) from the centre. Its exact clamp also keeps every point of its outline 13.5pt from the badge's centre, so it stops at the badge's edge.
     - Travel is now about 2.5–3.5pt toward the left and 0.7pt toward the badge.
     - The ease is softer (a 140ms time constant).
4. **The team reply answers the question** (A, C):
   - Rename the teammate. "Dani" collides with "Dani from Pickup basketball" in Requests; use "Sam".
   - Use a face that isn't one already in the app.
   - Show her name as "Sam · Pool team", with no "(example)"; the header's one "Example" covers it.
   - Her reply: "Yes. You sign in at your bank, so we never see your password. Anything look off?"
   - Give team members a small verified tick after their name (ink on sky), so a stranger can't pass as Pool.
   - **Done (19k):**
     - The teammate is Sam, "Sam · Pool team" (no "(example)").
     - Her face is `r19/img/team-sam.webp`, cut from the guitarist in the repo's Jam night photo (`img/r8/jam.webp`); no one in the app has it.
     - Her reply is the brief's.
     - Hussam's and Sam's names carry a 13pt verified tick (an ink check on a sky-2 disc, labelled "Pool team").
5. **ASK** (B, C):
   - Drop "Example" from the ask screen.
   - Put the rows on the sky with line-tint hairlines, as in 19c, not in a white box.
   - Keep `ask=0` working; he'll choose.
   - **Done (19k):**
     - The ask page has no "Example".
     - The rows sit on the sky with line-tint hairlines inset from the label; the icon tiles are sky 2.
     - `&ask=0` still works.

## Singles worth doing
6. **The Wallet step** (B): under Apple's button, restore the honest line "In Wallet, your card shows our card partner's design for now." (13, ink 2). Put "Your card is ready" right under the card.
   - **Done (19k):** under Apple's button, "In Wallet, your card shows our card partner's design for now." (13, ink 2), then Not now and Message the founder. "Your card is ready" now sits right under the card: Show card details (and "Added to Apple Wallet" once it's in) moved into the page under its line, left-aligned.
7. **The empty Home** (B): the slot sits under about 300pt of empty sky. Move it up under "Pools", where the first card lands.
   - **Done (19k):** the slot sits right under "Pools" (19c's low anchor removed); the tab bar's + stays the low way to start one.
8. **The soft ask** (A): move "These already arrive quietly…" under the title, before the example notifications.
   - **Done (19k):** the line now comes right under the title, then "Example" and the two notifications.
9. **Card face at 664** (B): if "Pool" sits closer than 16pt to "Cabin weekend" at 240 wide, set "Pool" at 16 and keep the 16pt gap.
   - **Done (19k):**
     - At 664, option 3's card is 200 wide (not 240), and "Pool" sat 6pt from "Cabin weekend". `fitWm()` now sets "Pool" at 16 whenever the gap is under 16, which brings it to 16pt there.
     - At 844 the card is 240 and the gap is 42, so "Pool" stays at 20.
     - Titan One 16 joins the harness's allowed sizes for this one case.

## Then
- Run stills, clips (`k-invite2`, `k-team`, `k-ready`) and checks. Keep every 19i and 19j check passing.
- Look at each changed still at 390×844 and 390×664 yourself.
- Report: what changed, the check totals and the new stills' paths. Don't commit or deploy.

## Also in 19k (the 19j run's six failures)
- The moving link preview probes only `r18/img/og-cabin*.mp4`. The harness treats the 404s of the probes as expected: those mp4s, plus `team.webp` and `hussam.webp`.
- `sh.split('|')` is gone from r19's `r18.js` (a false "split" hit in the banned-word check).
- The sun's look check measures the glyph's drawn path, and the Sunlight check allows 24fps sampling steps.
- The pile card's contrast is measured flat and on its own, as 19i's invite card was.
