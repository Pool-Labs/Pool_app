# Round 15 · the card (11 Dec 2026) · builder brief

You build Round 15 of the Pool app prototype: **the card screen**. `r15/` is already a copy of `r14/` (the locked R14 app: option 2 landing, the R13c2 Pool page). Build on it; patch only what this topic needs (grep, don't read whole files). Keep `r14/` untouched.

## Read first, in this order
1. `/home/claude/pool_app/DESIGN.md`: the single source of truth. Every colour, size, radius, spacing and part comes from it. Body text only 16/14/13; display 34/26 and money 34/20 apart. Never invent a token it already defines.
2. Skill `anthropic-skills:pool-taste` (the rubric; it wins over every other guide). Skill `anthropic-skills:gemini-frontend-design` (anti-slop and the screenshot check). Skill `anthropic-skills:modern-web-guidance` (mandatory: `npx -y modern-web-guidance@latest search "<pattern>"` then `retrieve "<id>"` for each pattern you touch: sheet/dialog, popover menu, switch, toast/live region, copy to clipboard, reduced motion, accessible names, focus).
3. `r14/STRUCTURE.md` (what the parts are and where they live), `r14/r14.js` (`Card`, `present()`, `sheetOpen()`, `inPool()`), `r14/r13c.js` (the Pool page: its header's card button `data-t="card"`, `R13B.sent`, `R13B.drip`, `holdPend`, the water level), `r14/tools/judge.py` (the paused-clock Playwright harness: reuse it).
4. `r15/REFS.md`: the Mobbin references. Name the source of every familiar pattern in the code comments and in STRUCTURE.md.

## Locked parts you must reuse, as they are (DESIGN.md · Components)
- **Card present** (R14 option 1): the card lifts and grows on one spring (ω 21, ζ 0.8: about 95% by 240ms), its water lagging behind the move (damped offset from the card's acceleration) and sloshing. It is the way into the card screen.
- **The covered card** (`fill-card`, locked R14): the Pool's water covers the whole card (surface 28pt above the top, so no waterline crosses the words), glossy #D93042 → #A3101F, radius 22, hairline shadow at rest, tilt with the phone. On the card screen the card is **Home's proportion, 350 × 221** (Home's front card, a real card's 1.586). Note: DESIGN.md says "350×300" for Card present; Home's card actually measures 350×221. Use 350×221 and say so in STRUCTURE.md (a gate question for later).
- **The sheet** (R14 option 2): white, radius 30, grabber; the page behind scales to 0.94 with rounded corners and an ink 10% dim (light only, never iOS black); drag down or tap above to close; `<dialog>` with an inert page as in r14.
- **`bubble-money-mine`** (R14): your money message, the Pool's red deepening to red 2, radius 20, padding 12, the amount in Titan One 34 white, its caption under it outside the bubble (13 ink 3). It rises from the composer like a sent message; your face sits at its foot and fades ~600ms later.
- The Pool page, its water (0.3pt per dollar), receipt rows, photo moments (24 radius), the composer floating in the water: all as in r14.

## What every option shares

**The card face** (white words on the covered card; one colour in the card, no outlines, no chips, no network logo, no bank name):
- Top left "Friday dinners" (body-strong 16). Top right "Pool" in Titan One 20 (the card wordmark; the logo itself is never redrawn).
- Bottom left "Jordan" (secondary 14, weight 600). Bottom right "•• 2048" (secondary 14, tabular).
- The balance is not on the card face; it sits on the screen (below).
- At rest the card is still and calm. Tilt the phone hard and the surface peeks in at the high corner (it is 28pt above the top), then hides again as you level it. That is the card's only idle life.

**The way in** (Card present): the Pool page header's card button (top right, already there: `data-t="card"`) opens the card screen as the sheet. The card rides a beat ahead of the sheet on the Card present spring and grows 0.94 → 1.0 into its place; the water lags and sloshes, so the surface dips into view at the top for a moment and settles back above it. Deep link `r15/?opt=N&s=card&p=fd`; `&still=1` shows it settled. Close: X (44 round, top left), drag down, Esc; focus back to the card button.

**The balance on the screen**: "$240" in money-hero 34 ink with "in Friday dinners" (14 ink 2) on its baseline, where each option puts it. Every screen shows "Example" once (caption ink 3).

**Show card details** (Apple Wallet's Card Information behind Face ID; Revolut prints the details on the card):
- Tap → a Face ID glyph (the iOS one: four corner brackets and a simple face that resolves into a check; 64, white, centred on the card, ~700ms) → the details are printed on the card itself, replacing the bottom row: the number "4242 8150 3378 2048" in Titan One 20 (money-row) with "Exp 08/29" and "CVC 314" (secondary 14) under it. All labelled example by the screen's "Example".
- Tap the number (or a copy icon button, 44 target) to copy: a toast "Card number copied" (Revolut) and a tick haptic. A polite live region announces it.
- The details hide by themselves after 60 seconds and when the sheet closes. "Hide details" where "Show card details" was.
- Words on red arrive with a wipe, never an opacity fade (white over red passes through pink).

**Freeze** (Cash App's lock and Revolut's Freeze; Pool's own: the water freezes):
- Freeze: the card's water stills (the swell and tilt stop over ~300ms: ice doesn't slosh), then frost forms **from the card's four edges inward** over ~700ms: a flat white layer at about 20% with a soft, slightly irregular front (noise-displaced edge), and the red cools a little toward the Pool's tint. No snowflake art, no crystals, no glow, no texture photo. It must look like a shipped Apple feature. One firm haptic when the ice closes.
- The screen says it once, plainly: "Frozen. Your card won't work until you unfreeze it." (14 ink 2). The control reads "Unfreeze card".
- Unfreeze: the frost melts back to the edges (~500ms), the water moves again with one small slosh.
- Only your card freezes; friends' cards still work (say so in the frozen line only if it fits: "Friends' cards still work.").

**Who can use it**: everyone in the Pool has their own card (Pool's pitch: "each member gets a virtual card to spend from the pool"). Six people: You (Jordan) •• 2048 first, then Kayla, Nia, Jules, Owen, Tess (use `D.people` faces; invent last-4s and label them example). One line: "Drippy pays with a one-time card when you all approve." Spending rule, labelled example: "Anyone can tap up to $100. Over that, 2 people hold to approve." Options 1 and 2 show this in a small sheet or section; option 3 makes it the structure.

**A tap becomes a moment** (shared by all three; the plan: "a card tap becomes a moment (snap the table)"). Switcher "See it: a tap at Seoul Garden", deep link `&r15=tap`:
1. **The banner**: an iOS notification banner slides down from the top (iOS standard: light material, radius 24, the app icon is `../favicon.ico` as is on a 38 rounded tile, "Pool" + "now", then "You paid $86 at Seoul Garden" (body-strong) and "Snap the table for Friday dinners" (14)). It stays until tapped (the demo taps it after ~1.4s).
2. **The snap**: the Pool page with the **sheet** up (the locked one). In it: "Snap the table" (display-pool 26), "You paid $86 at Seoul Garden · 6 friends will see it" (14 ink 2), a camera viewfinder (photo-moment radius 24, an example table photo `../img/hotpot.webp`, cover crop), the shutter (iOS camera: a 68 white disc inside a 4pt white ring, sitting on the photo's bottom centre), and under it a quiet "Post without a photo" (44). One main action: the shutter.
3. **The shot**: a 120ms dark blink over the viewfinder (iOS camera's shutter), a thump haptic, the frame holds.
4. **The moment**: the sheet drops away (240ms ease-out) and your moment rises from the composer into the end of the chat, on your side, like a sent message: the photo first (photo-moment, 24 radius, your side, about 240 wide), then your `bubble-money-mine` with "−$86" (true minus), its caption "Seoul Garden · your card •• 2048" (13 ink 3). Your face at its foot, fading ~600ms later.
5. **The water lowers**: a spend takes water out, 0.3pt per dollar (86 → 25.8pt), on a spring with one slosh, under your moment. The header balance reads $154 after (no rolling digits). Never physics that can't happen: no drops rising out of the water.
6. "Post without a photo" skips 3 and posts only the bubble.

## The three options (`?opt=1|2|3`), truly different in structure
All three are the same sheet with the same card at the top; they differ in what the screen is built around.

**1 · Wallet: the card and your spends** (Apple Wallet's Apple Card screen [a0767397], its ••• menu [4c236223], Card Information [717476ca])
- Top: X left; a 44 round "•••" right that opens a popover menu (Drippy's popover part: 254 wide, radius 12, float shadow, no scrim, plain rows): "Freeze card", "Who can use it", "Card number" (the last also reachable from the button below).
- The card; under it the balance line.
- "Your spends" (body-strong 16) and receipt rows (the locked part) of what you paid with this card: Seoul Garden −$86 (the snapped photo as the row's 40 round image), Pho 88 −$54, Corner market −$31 (examples; no real brands). Tapping one opens that moment in the chat.
- Low and wide: the sun button "Show card details". Who can use it opens as a small sheet over this one (faces, names, last-4s, the Drippy line, the rule).
- Eye path: the card → your spends → Show card details.

**2 · Cash App: the card and its controls** (Cash App's card tab [c9368d84], [0a8698a2]; Revolut's details on the card [97998372]; iOS Settings rows)
- Top: X left, "Card" centred (body-strong 16), and on the right one white pill holding two 44 icon buttons: show details (eye) and freeze (a plain line snowflake icon, not emoji), exactly where Cash App puts copy and lock.
- The card, larger presence (centred, the whole upper half breathing around it), then the balance line.
- Three rows (56 tall, line icons 20, hairlines, ink 16): "In Apple Wallet" with a check (done state; the real first-run action is Add to Apple Wallet), "Who can use it" with the six faces trailing (opens the small sheet), "Up to $100 a tap" with "Example" trailing.
- No sun button: the card's controls are the actions (say this choice in STRUCTURE.md; the judges will test it against "one obvious action").
- Eye path: the card → its two controls → the rows.

**3 · Everyone's cards: who can use it is the screen** (Apple Wallet's stacked passes; Pool's own Home stack, locked R11)
- The six cards of the Pool as a Wallet stack in the sheet: your card in front (full, 350 × 221, covered), the five friends' cards stacked above it, each showing a 52pt strip of its top edge: the same covered water (one Pool, one colour), the friend's face 28, name (body-strong 16 white) and their latest spend at the right ("−$54 · Pho 88", 14 white).
- Tap a friend's strip: their card comes forward (Home's "tap a card to bring it forward"), and under the stack their latest moment shows (the photo if they snapped one, the amount, when). Your controls hide while a friend's card is in front; "Your card" (quiet) brings yours back.
- With your card in front: the balance line, then the sun "Show card details" with a 44 quiet round Freeze button beside it. The Drippy line and the rule sit as one 13 caption under the stack.
- Eye path: your card in front → your friends' cards and their spends → Show card details.

## Rules that never break (pool-taste)
Words never used: crew, split, owes, instant(ly), fronting, chasing. Pool with a capital P. No interest, earn, yield; no real bank or card network named; no FDIC. Examples labelled ("Example" on every screen). No dark screens, gradients washes, glows, gradient text, eyebrow labels, chips, stat strips, nested cards, emoji icons, em-dashes in UI copy, ink outlines on chrome. Light only. Transitions 140–240ms ease-out `cubic-bezier(.2,.9,.25,1)` with explicit properties; physics uses real springs; honour reduced motion (no slosh, frost as a 200ms cut, the card appears in place). Touch targets ≥ 44. Text never under 13. Amounts in ink on white, tabular figures, true minus.

## Check (Playwright, `r15/tools/judge.py`, adapted from r14's: paused fake clock, 1/24s steps, routes, no server, 390×844 @2x)
- Every option: opens from the Pool page's card button and from the deep link; Card present plays; details show and copy; freeze and unfreeze; who can use it opens; the tap → banner → snap → moment → water lowers 25.8pt and the balance reads $154; "Post without a photo" path; reduced motion path; close returns focus. No console errors, no horizontal overflow, no text under 13. Also at **390 × 664** (Safari's visible screen with the toolbar): nothing important hidden, the main action visible without scrolling.
- `npx -y @google/design.md lint DESIGN.md` still 0/0 (do not edit DESIGN.md).

## Deliver (to `/home/claude/judge/r15/`, 390×844 @2x)
1. Stills per option N: `optN-1-open.png` (mid Card present), `optN-2-card.png` (settled), `optN-3-details.png`, `optN-4-frozen.png`, `optN-5-people.png` (who can use it; option 3: a friend's card forward). Shared tap stills (option 1's build): `tap-1-banner.png`, `tap-2-snap.png`, `tap-3-moment.png` (mid rise), `tap-4-pool.png` (settled, water lowered). Plus `optN-2-card-664.png` at 390 × 664.
2. Keep/Cut clips, one piece each, looping animated WebP 390 wide, and a six-frame `ex-NAME-strip.png`: `present` (the way in), `covered` (the covered card tilted hard: the surface peeks at the corner), `details` (Face ID → numbers → copy), `freeze` (freeze, hold, unfreeze), `stack` (option 3: a friend's card comes forward), `banner`, `snap` (the sheet, the shutter, the blink), `spend` (photo and −$86 rise, the face's fade, the water lowering).
3. `r15/STRUCTURE.md` (the parts, eye paths, sources by Mobbin id, deep links, checks, what's doubtful), `r15/sources.json` updated, `r15/REFS.md` kept.
4. Switcher (`r15/switcher.js`): titled "Round 15 · the card"; options 1 Wallet · 2 Cash App · 3 Everyone's cards; See it: open the card, show details, freeze, a tap at Seoul Garden; Rate, Keep or cut for the eight pieces plus `addlift` ("Card present when you add from Home or +"), Copy my ratings (`r15-ratings`, a `KEEPCUT present=keep …` line). `index.html` title "Pool · Round 15 · the card"; the hub `/index.html` lists r15 first.
5. Commit on `app-prototypes` with a clear message (end with the attribution lines below). **Do not push or deploy.** Final reply under 200 words: what was built, checks passed (n of n), anything not done or doubtful, the commit hash.

Attribution lines for the commit message:
Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_018xBraWzM1vx3UhQuC7hmEe
