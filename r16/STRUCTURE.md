# Round 16 · rewards and unlocks

A copy of `r15/` (the locked card screen, the R14 landing, the R13c2 Pool page) with rewards added in `r16.js` and `r16.css`. `r15/` is untouched. Brief: `BRIEF.md`. References: `REFS.md`. Names, photos, places, moments and amounts are examples ("Example" once per screen). Rewards have no cash value: no coins, points, credits or balances, nothing bought, nothing staked; progress counts moments you're part of and weeks together, never dollars.

## The ice, louder (16e, after the iPhone check: "frozen" at arm's length in a second; this section wins over 16d below)
- **The frost band**: white 55% at the very edge under a 25% sky-3 tint (with the grain and the 6px blur), feathered to nothing over 40pt.
  - It is light by the first bubble at 20pt; no frond is ever over a bubble, the title or the $240 (checked on the frond canvas).
  - Fronds are white 70% settling to 45%, still 1pt.
  - The header has its sides and a soft wash in its top corners only (radius 104).
- **The water's skin**: white 30%, about 10pt, a 1px white top edge, and three crystal fronds riding the moving surface. The red underneath stays saturated and swelling.
- **The frozen mark (lock only)**: no pane or box. The drop glyph itself turns to ice, freezing from the bottom up and melting from the top down (`iceDrop`): sky 3, a 1px white rim over a sky line, a tiny frond. The number stays as it was.
- Version 16e. The lock stills and the panel's before | after are re-rendered. DESIGN.md says the same; lint 0/0. Checks: 301 of 301.

## Lock fixes (16d, `FIXES-LOCK.md`, after three blind judges and an iPhone check; this section wins over everything below)
1. **The ice is the R15b pane, nothing hand-drawn** (`r16c.js`, `PageIce` rewritten).
   - The frost is two CSS panes: white 22% over a 14% sky-3 wash, the R15 grain and a 6px backdrop blur, masked into a band feathered in from the page's edges over its whole width. It is gone by 20pt, before any bubble or face.
   - The top corners reach 84pt. In the header the pane lies over the Pool's tint, its top band stops short of the title, and nothing is behind the $240.
   - Fronds: 1pt stems with 0.75pt branches, white 45% settling to 25%. At most 10 per edge, mostly in the top corners, inside 17pt, clear of the buttons, title, balance and bubbles.
   - The glint is a gradient in the pane at `--gx`, which follows R12's tilt.
2. **The money is never iced.** The water keeps its colour and swell (the old freeze-the-water code is gone). A 7pt skin of the same pane with a 1px white top edge rides the moving surface, growing in from the walls. No fronds or cracks in the water.
3. **The header stays three lines** (meta: "7 weeks · frozen · Example"); the header trust line is gone.
   - The chat's frozen row: "Friday dinners froze at 7 weeks. Share a moment to thaw it." / "Your money and cards work as normal." (13 ink 3).
   - "Share a moment" is said once on the page.
4. **The frozen mark** in the lock is one crisp rounded pane 2pt round the drop and the number, with a 1px white edge and the same veils (`MiniIce`, `crisp`).
   - The reminder keeps the unit: "7 weeks · ends tonight". "a photo or a plan keeps it" appears only if the line still fits; at 390 it doesn't.
5. **The thaw** is one feathered radial clearing from the page's middle (a `mask-composite: intersect` layer).
   - Four drips run low in the band into the water with a plink each.
   - The skin splits in three places and fades as the water breaks free, with a crack and a small wave. Ticks and the sounds are as before.
6. **No layout shift.** The header's height and `--b-top` don't change, and nothing in the chat moves in its layout (checked frame by frame). Only the locked glide to the new row remains.
7. **Your photo.**
   - Its tile shows a real photo through the Pool's colour: the example is `flash`, the first example photo that isn't the Pool's own cover (`hotpot`, which Clear shows).
   - It is lighter than Clear: a brighter picture under a 42% multiply.
   - The fair line sits right under the six, then a hairline, then Your photo.
   - Picking opens its sheet with Wear it (sun) and Pick another (quiet, a real picker). Nothing is worn until Wear it.
8. **Your looks**: the worn look keeps its ring and gets "Wearing" under its name (13 ink 3).
9. **You** fades the list out over the last 8pt under the collapsed title (the R15 header rule), so nothing reads through its blur.
10. **`clear.png`**: Clear owned and worn, its card presented.
- **Version 16d** everywhere. The panel's frozen, thaw, reminder and Your looks notes are rewritten, and every before | after is re-rendered.
- **DESIGN.md**: the reminder, the frozen streak and the iced Pool page, the look set and Your looks now say the above. Lint is 0/0.
- **Checks**: 301 of 301. New:
  - The ice's footprint is the difference between screenshots with and without it. Nothing lands inside the 20pt band, on the $240, the title, the meta line or any visible bubble.
  - The skin is ≤ 8pt; the water keeps its swell.
  - No layout shift; the crisp mark fills its rounded box.
  - The trust line is in the row; the meta line reads "7 weeks · frozen".
  - The radial thaw; Your photo's preview, its sheet and Wear it; Wearing; the You fade; 16d.
- **Doubt**: on the light Pool tint the R15b pane is quiet. It reads mostly at the corners, through the skin on the water, the crisp mark and the row. Say if it should be stronger.

## The lock (16c, `?opt=4`, his ratings in `RATINGS.md`, built from `LOCK.md`; this section wins over everything below)
Options 1 and 3 together, his notes applied. `?opt=4` is the default; options 1–3 stay exactly as he rated them, for the record. The lock lives in `r16.js` (gated by `L4`, `IN_POOL` = 1 or 4, `ON_YOU` = 3 or 4), `r16.css` (the section at the end) and a new `r16c.js` (the iced Pool page and its sounds).
1. **Both places.** The Pool keeps option 1's streak in the meta line and the sealed look as a chat moment anyone opens; You keeps option 3's path and the tab dot. Group moments count on everyone's path, said once above it: "Moments with your Pools count for everyone in them." Home is untouched (no pass, no streaks on labels); the Wallet pass is cut.
2. **Droplets.** `NAMES.droplets` is the lock's default: "Your Droplets", "New droplet", "4 moments to your next droplet", "Droplets have no cash value." The panel's name picker is gone.
3. **Streaks are about doing things together, never money.** Every streak string the lock can show is in one table, `LK` in `r16.js` (between `LOCK-COPY` and `END-LOCK-COPY`). The checks grep it, and every streak line shown in each state, for "add", "$" and "+": none.
   - Thaw: "Share a moment to thaw it"; the chat: "Friday dinners froze at 7 weeks." / "Share a moment to thaw it."
   - Any moment from anyone thaws it. The demo is Tess sharing a photo (`R16.share`). An add still counts ("Your moment thawed it."), but nothing asks for one.
4. **The reminder**, in the meta line only: "7 · Ends tonight · a photo or a plan keeps it · Example" (13 ink 2, one line, 324pt). The rows on You show no reminder; a frozen row reads "Frozen · share a moment to thaw it".
5. **The iced Pool page** (`r16c.js`, `PageIce`), about 1.4s:
   - Frost nucleates along the header's top edge and the sides, the top corners first. Rounded lobes, fronds at white 45% settling to 25%.
   - It fills the header under its words: sky 3 a little toward sky 2, a lobed lower edge, a 1px white rim.
   - Down each side it is a lobed band 6–14pt deep: inside the outer 24pt, never over a bubble (both checked pixel by pixel).
   - The water's swell eases out over 0.3s and the water stops being stepped. Its ice is then measured on the frozen surface and grows from the surface and the walls: the R15b pane, a whiter top 5pt, a 1px white rim, fronds and faint cracks.
   - Sounds, synthesised in Web Audio: crack = band-passed noise snaps over a low knock; creak = stick-slip sawtooth through a resonant band. Quiet, unlocked on the first tap.
   - A tick on every crack (6), a firm haptic as it closes. Frozen, a faint glint moves with the gyroscope (R12's `T`).
   - The trust line under the header: "Streak frozen · your money and cards work as normal" (13 ink 2).
   - The thaw, about 2.6s: the frost melts from the middle out, beads of melt water run down the side frost in little slips and drop into the water with a plink. At 45% the water breaks free (a soft crack, a rush, a few cracks, its ice fading, a little wave, the swell back), with ticks as it goes. Then 7 becomes 8 and the chat says "Friday dinners thawed · 8 weeks in a row" / "Tess’s photo thawed it."
   - No melt: `melt` does nothing in the lock, and `&streak=melt` is ignored.
   - A Pool page opened while frozen comes up iced and silent. Reduced motion: a 200ms crossfade with one crack.
6. **The path is plain circles on one thin line** (the R12-era You):
   - The line is 2pt: ink where reached, ink 12% ahead.
   - Reached: a 28 ink circle with a white check. Next: a 44 ring with its progress (60%: 46 between 40 and 50); it fills during the rise and closes at the crossing. Ahead: 28 outlines (2pt ink 12%).
   - No icons. Drippy's face only in the Full Drippy circle.
   - The look waiting at 40 is a 44 circle with the Pool's red as a 3pt rim and the white cover inside, its curl at half the width. The water, "At N moments", the rise and its build-up are kept.
7. **Looks.** The set, the six looks and the peel are kept.
   - Clear in the lock is the Pool's photo sharp through the card's colour at 50%.
   - Your photo · always yours is a seventh tile in Your looks: a real `<input type="file" accept="image/*">`. The picture becomes the card's cover through the Pool's colour, like Clear (`Look(…, 'photo', { src })`).
8. **After the peel:** Wear it (sun) and Keep it for later (quiet), stacked.
   - A group look opened in the Pool goes into everyone's set (toast: "Caustics is in everyone’s set in Friday dinners").
   - A look from the path: "Caustics is on your Friday dinners card", or "Caustics is in Your looks".
   - **Your looks** on You is the set grid under the streaks. Tap one of yours: a tick, and the card presents with it on (Card present in a sheet, "On your Friday dinners card · change it any time"). The one you wear is ringed and reads "· On".
9. **Haptics and the gyroscope everywhere they fit:** the freeze's cracks, the thaw, the peel's build-up, the rise, wearing a look, the set's reveal; the ice's glint. The panel's Feel it adds "Hear and feel the ice".
- **Version 16c** everywhere: `index.html` (every css and js, `r16c.js` added), the panel's `V` and `LINK`. The panel's ratings live under `r16c-ratings`.
- **The review panel** is config only, plus two generic guards: an option marked `before` is faded; an empty keep-or-cut hides its section.
  - It opens on the lock, with options 1 and 3 faded as Before.
  - Eight changes, each a before | after of the same state: the Pool page frozen (with both freeze clips), the thaw (with both clips), the path, the reminder, Your looks with Your photo, after the peel, Clear, the name.
  - Feel it keeps the iPhone note.
- **DESIGN.md**: the R16 parts are in Components through the gate: Droplets, the streak mark, the frozen streak and the iced Pool page, the path, the white peel cover (a state of the peel), the sealed look moment (a state of photo moment), the look set with Your photo, Your looks, haptics and the gyroscope, and Cut in R16. Two tokens were added: `path-node` (28) and `look-tile` (104 × 66). Lint is 0/0. `DESIGN-PLAN.md` is left for the coordinator, whose edits to it are uncommitted.

## Fix pass 2 (the last loop, `FIXES-2.md`; this section wins over everything below; version 16b)
1. **The frozen mark reads as ice.** A frost pane grows over the drop and the number: the glyphs grown 3pt with a seeded lobed wobble, so its edge is never a rounded box.
   - The pane is sky 3 deepened a little toward sky 2 so it reads on white, at 92%, with a 1px white rim and two or three fronds at white 45%.
   - The drop keeps its colour under a lighter pane (42%); the number reads in ink under a white 50% veil. It is covered by design, about 2–3:1; the row's line says "Frozen" and the screen reader says "Frozen at 7 weeks".
   - The R15b nucleation plays as it freezes: frost starts at points along the pane's edge and grows inward.
   - The mark is 20pt (drop 16 × 20). The frost reaches 4pt past the glyphs at most, never past the row's padding.
2. **Sealed things are stickers on cards.**
   - The white cover is inset 3pt (2pt on a path node), so the Pool's red shows as an even rim all round.
   - It rests with its corner turned up about 15% of its width: 52pt on the sheet, 35pt on the chat moment, 10pt on a node, 16pt at the top of option 2's pass.
   - The flap is the cover's own rounded corner reflected across the fold (a CSS reflection matrix), so the curl is curved, never a square.
   - The cover's shadow is a drop shadow on a wrapper, so it follows the clipped, rounded shape (no square grey corner).
   - Option 1's moment is 240 wide at the card's ratio (radius 22). The path's node and option 2's pass are the Pool's red.
3. **Option 1's header**: the name stands alone; the meta line leads with the mark ("7 weeks · 1 moment to a new look · Example").
   - Progress joins only at 3 moments or fewer; otherwise the line reads "7 weeks · 5 of 6 added · Example".
   - A warning takes the unit's place ("7 · ends tonight · add anything to keep it"); frozen reads "7 weeks · Frozen · add anything to thaw it".
   - The plan stays in the chat.
4. **You.**
   - Rows are 84 apart, so the gutters are 44.
   - The count ("46 moments", body-strong 16 ink) rides with the surface, in whichever gutter clears the rows' words.
   - The rise holds the surface in the gutter under the next row, the count stepping 47, 48, 49. At the row's line the water crosses its words in one frame with a thump, then settles in the gutter above (the R15 rule).
   - The list ends above the tab bar, so nothing sits under it; the band under the bar takes the colour at the list's edge (white, or the water's own colour).
5. **Looks.**
   - Ripple: two 1.5pt rings at white 20–25% at rest, on the card and the tile.
   - Fizz: 10–12 bubbles of about 4pt.
   - Tide on the card screen rests at full level (covered) and dips at most 6pt.
6. **After a reveal** the set's line says what you got: "Caustics is yours · 5 of 6 in the Summer set".
7. **Option 1 has one count.** The path shows only your personal unlocks (Founding badge, Full Drippy, the app icon, events, the tee, a say), and You has a "New looks" list with a row per Pool for its next look ("Friday dinners · 1 moment to a new look", the same count as the header).
8. **Melted (options 1 and 2)**: a chat row, "Friday dinners’ streak melted. Add anything to start again." (receipt-row style, an empty drop). The meta line drops the mark at 0.
9. **Option 2.**
   - 15–16pt of the pass's top edge shows above the stack (moved up into the space under "Pools"), so nothing on Home moves; "4 moments to your next Drip" is in 13 on that edge, with its red dog-ear.
   - The streak shows only on the front card's label, and on another card only while its line shows ("3 · ends tonight").
- The version is now 16b: `index.html` (every css and js), the panel's `V` and `LINK`.

## Fix pass 1 (after three blind judges and a real iPhone 15 check, `FIXES-1.md`; this section wins over everything below)
1. **The card screen** is always R15's locked option 1 (Details, Freeze, Tap to pay): `r15.js` no longer reads `?opt=`, so R16's option only picks where rewards live. `looks-1..6` are reshot on it.
2. **The frozen streak is not a chip.** No tile, fill or padding: the ice is drawn on a canvas the size of the glyphs and clipped to their shapes. It nucleates along the drop's and the number's edges and grows inward in lobes (2.2pt feather). The drop keeps its colour under a 16% veil, with fronds at white 45% settling to 25% and a thin white rim. The number is veiled at most 34% while the ice covers it, then wipes back to ink. On a Home card label the drop turns to ice (sky 2) and the label reads "7 · frozen".
3. **Melt in one move.** The line reads "Melted" as the drain starts. The ice cracks and fades while the drop empties under it, then the number becomes 0 in one step, with a firm haptic. Thaw is still the default.
4. **The path has no number column.** Each row's second line says it: "At 100 moments" (13 ink 3), the next row "4 moments to go", reached rows "Yours". There is one row per count: "Full Drippy and a new look" at 50 and "A Pool app icon and a new look" at 60.
5. **Sealed things are sealed cards**, not blank boxes: a covered card under the white cover, its corner turned up at rest so the colour under it shows (28pt on the sheet and in the chat moment, 10pt on a path node).
   - Option 1's moment uses the Pool's card. The path's sealed node uses a neutral ink card. Option 2's pass curls at the top-right, where its edge shows.
   - The sheet's cover has a soft edge shadow so it reads on the white sheet.
   - Unopened looks in the set (and on the path) are the quiet outline with a small folded corner.
6. **Each look reads as a still at 104 × 66.**
   - Fizz: 3–4pt bubbles with a white 35% rim.
   - Deep: reaches the Pool's deepest colour by the middle.
   - Ripple: two rings at about 20% at rest.
   - Tide (small cards): a lighter tint of the water above a soft breathing edge, with no photo strip and no hard line.
   - Caustics: 3 × 3 wider cells at 10% and 5%.
   - Checked: every tile differs from the plain card in pixels.
7. **The fairness line counts what's left**: "One of these two." / "One of these three." (from the unopened count).
8. **Option 1's header is three lines**: the name with its streak beside it (drop and number, Snapchat), the balance, and one meta line. Progress joins the meta line only at 3 moments or fewer ("5 of 6 added · 1 moment to a new look · Example"). A warning or frozen line takes the meta line's place while it lasts.
   - **Doubtful**: there's no room for "weeks" beside the name. The name takes 195pt of the header's 262pt between the round buttons, and drop + 7 + "weeks" needs 267. So the header mark has no unit; its accessible name is "7 weeks in a row".
9. **Units and colours.**
   - Every other mark carries its unit: "7 weeks" on You, and "7 weeks" in 14 600 on Home labels.
   - Drops are ink outside a Pool (You) and the Pool's colour inside it (the header).
   - The You tab dot is sun with a 1px ink 12% rim and a 2pt white ring.
10. **One warning at a time, one line**: "Ends tonight · add anything to keep it". A frozen or melted streak comes first; otherwise the first Pool that ends tonight. On Home it takes the unit's place beside the name ("3 · ends tonight"); the activity line is never replaced.
11. **The rise.**
    - At rest the surface sits in the gap between rows. The "46 moments" label sits at the right edge in that gap and hides while the water moves.
    - The next row counts down "4, 3, 2, 1 moments to go", then reads "Yours".
    - The list is padded so the tab bar clears the last row at the bottom.
12. **Option 2.**
    - The pass at the back is a sealed card (the neutral covered card under the cover, its top corner turned up), its top edge showing "4 moments to your next Drip". It pushes Home down by 46–56pt, its edge only.
    - Tapping it asks "Which card?" first; the peel then happens on that card (Card present of, say, Spring trip in its sky water and ink words), and Put it on finishes there.
13. **Small fixes.**
    - No rolling digits: `r13c.js`'s friend's add and spends now set the balance once.
    - The panel says "Unlocked together".
    - Option 1's toast is "Caustics is on everyone's cards in Friday dinners": the toast can be 374 wide and drops to 10pt padding and −0.01em tracking only if a line would not fit.

## Deep links
- `?opt=1|2|3&s=you` (the path) · `&s=home` · `&s=pool&p=fd` · `&s=card&p=fd&look=caustics|fizz|clear|ripple|tide|deep` (the card screen with a look on)
- `&name=drip|drops|floaties|waves` (default drip) · `&streak=thaw|melt` (default thaw)
- `&r16=unlock` (the sheet) · `peel` (a scripted peel, always Caustics) · `freeze` (the warning, then a missed week) · `thaw` · `melt` · `rise` · `sealed` (option 1: a friend's add, then the sealed moment; option 2: the Wallet card rising to Ready to peel; option 3: the sun dot arriving)
- `&still=1` settled, no switcher. Reduced motion honoured everywhere.

## Shared by all three options

**1 · The name.** One table, `NAMES` in `r16.js` (the place on You, an unlock, what's next, the sheet's caption, with their grammar: "1 moment" / "4 moments"). The switcher's name picker switches it; the app's URL rewrite keeps `&name` and `&streak`.

**2 · The looks: the Summer set** (example; Apple Fitness awards, unearned as quiet outlines [eb8d00f1], close to earning [385c1711]). Six behaviours of the Pool's own water in the Pool's own colour (`Look()` in `r16.js`), on R15's covered card:
1. **Caustics**: a seamless 160pt net of softly warped cells (a fine bright core and a soft halo, brighter in some stretches), drawn once on a canvas; two layers drift slowly in different directions (16% and 7%), so the net shimmers like light on a pool floor.
2. **Fizz**: fine bubbles (2–4pt, white 35%, at most 12 at once) rise slowly with a slight wobble and fade before the top.
3. **Clear**: the cover photo shows at 35% (breathing 32–38% over 7s), multiplied into the water with a 0.5pt blur, so it only deepens the red and the words keep their contrast.
4. **Ripple**: a ring (1pt, white 34% fading) spreads from one of three points every 4s, a fainter ring 0.38s behind it.
5. **Tide**: the level breathes over 6s; at the low point the surface dips about 9pt into the card for about 1.8s (the photo and Home's scrim above it), through R15's own level guard, so the line never crosses a word.
6. **Deep**: the deepening reaches red 3 from the middle down, breathing over 8s.
- **The words**: Caustics, Fizz and Ripple lighten the water, so their layer is masked clear of every word (11pt, a 3pt soft edge). Deep and Clear only deepen it and run edge to edge. Measured with the words hidden, over 6s each: worst 5.15:1 (Tide's photo band), the rest 5.8–5.9:1.
- **The set**: a 3 × 2 grid of 104 × 66 cards (radius 12). Yours are live and in colour, named in 13 ink; unopened ones are quiet outlines (1px ink 12%, the card's shape), named in 13 ink 3. "Summer set" (16 bold) with "Example". Under it: "One of these six. Each is equally likely, and you never get one twice." (14 ink 2) and the name's caption ("Drip has no cash value.", 13 ink 3).
- Reduced motion: each look as one still frame.

**3 · Putting one on** (the unlock). R15's sheet as is (white, radius 30, grabber, the page behind at 0.94 with an ink 10% dim, drag down, Esc, X). `r15.js` was patched only so the sheet can sit over You and Home too (`o.page`), and to export its parts (`R15.kit`).
- Your card (option 1: the Pool's card) comes in by **Card present** (R15's spring, ω 21 ζ 0.8, the water lagging) with the **white cover** on it. Title: the name's unlock ("New Drip").
- **The cover** (rebuilt in DESIGN.md's language): a plain white sheet over the card, overlapping it by a hair so no red shows at the edge, the sticker's soft shadow; "A new look" (16 bold) and "Peel from the corner" (13 ink 3) centred. At rest its bottom-right corner is turned up 22pt (the card's red just shows under it). Its back (the flap) is a slightly darker white with the fold's shading only: a gradient across the flap from the crease (#E1E5EA) to the tip (#FAFBFC), recomputed each frame from the fold line; a soft drop shadow.
- **The peel**: R12's fold-line peel (`Peel` ported to `r16.js` with the same geometry), from the bottom-right corner. **The build-up**, fired from inside `pointermove`: a tick every 10% of the way to the release line, every 3% from 75%, doubles (two ticks 40ms apart) from 93%. The release line is 42% of the card's diagonal. **Past the line the cover comes away by itself** with a thump (you don't have to let go), the look already moving under it. Let go short of the line and it springs back to the corner (the ticks come again on the way back up).
- Then the look's tile in the set fills in (a 240ms scale-in, no confetti), a polite live region says "It's Caustics. The light net of a pool floor.", and one sun comes up low: **Put it on**.
- Put it on: options 1 and 3 put it straight on; option 2 asks which card (a small sheet stacked over this one, R15's pattern: "Which card?", your four Pool cards as 76 × 48 covered cards in each Pool's colour, one tap). The sheets close and a toast (DESIGN.md's ink pill, 44, 16 bold) says it: "Caustics is on your Friday dinners card" (options 2 and 3), "Caustics is on all 6 Friday dinners cards" (option 1).
  - **"all 6", not the brief's "on everyone's cards in Friday dinners"**: that is 352pt at 16 bold, wider than the toast can be. "all 6" says the same and fits (checked: no ellipsis).
- From then the look is on your card: the card screen (R15) shows it whenever it opens.
- **Fair**: the reveal is drawn with `crypto.getRandomValues` from the looks you don't have, each equally likely, never a repeat (checked over 600 draws: 185 / 201 / 214). The scripted peel always shows Caustics so the judges' stills match.

**4 · Streaks, weekly, per Pool** (Duolingo's streak and freeze [801382ea] [1755644a] [3b18d128]; Snapchat's count beside the name). A Pool's streak grows each week anyone in it adds money or posts a moment.
- **The mark**: a drop glyph (14 × 18, the Pool's colour, flat), the number in Titan One 20 and "weeks" in 13 ink 3.
- **The warning** (never a chip): the line under the mark reads "Ends tonight · add anything to keep 7 weeks" (13 ink 2). Spring trip shows it by default.
- **Freeze** (the R15b ice at the mark's scale, `MiniIce`): one seeded arrival map, frost from the corners (first, fastest) and from points along the edges, lobes meeting unevenly, a 5pt feather, fine fronds (0.75 and 0.5pt, sky at 55% settling to 35%), ending as an even ice tile (sky 3 under a white veil, R15's grain, a white inner edge, radius 12). The drop turns to pale ice and each word turns ink by a 120ms wipe once covered (number 13.1:1 on the tile). Ticks as it grows, a thump when it closes. The line: "Frozen at 7 weeks · add anything to thaw it".
- **`&streak=thaw`** (his idea, default): it stays frozen as long as it takes; one add from anyone thaws it, melting from the middle out (a soft haptic), and the streak carries on: this week counts, so 7 becomes 8. Never lost.
- **`&streak=melt`**: the frozen line warns "Frozen · add anything this week or it melts"; a second missed week melts the ice, the number drains to 0 and the drop empties (a firm haptic): "Melted · add anything to start again". One add in the frozen week thaws it as above.
- **Your friends see it** (options 1 and 2): one line in the Pool's chat, receipt-row style with no box, the frozen drop on a 32 ice disc: "Friday dinners froze at 7 weeks." / "Add anything to thaw it." Option 3 leaves the Pool page untouched.
- Playable: the review panel's "Skip a week", "Add $20" (option 1: through the locked add flow, the R14 sheet filling itself by its own keyboard path; options 2 and 3: a direct demo), "Skip another week" (melt).

**5 · The path on You** (Pool's own version of Duolingo's path [a13f2a69]; Burger King's next unlock first, R7-rewards-03; Apple Fitness's quiet outlines [eb8d00f1]).
- Top: "Your Drip" (display 34), one line under it: "Moments you're part of: adds, spends, photos and plans. A $5 add counts the same as $500." (14 ink 2). Then "Streaks" (16 bold) with "Example", and a row per Pool (its 40 round tile, its name, the warning or frozen line when there is one, the streak mark at the right; tap opens the Pool).
- **The path**: one vertical spine (2pt, ink 12%) with a row per unlock, 76pt apart, far at the top: A say in what's next (150), Pool Club tee (100), Members-only events (75), a look and A Pool app icon (60), a look and Full Drippy (50), the look at 40, Deep (30), Custom card looks (25), Tide (20), Fizz (10), Founding badge (0).
- **The water fills it from the bottom** (R14's water engine, sky 2 deepening 30% toward sky, the white surface line, a slow swell, tilt with the phone). Your level is its surface: 46 moments, ridden by "46 moments" (Titan One 20 + 14) just under the surface at the right.
  - Reached rows are under the water in full colour: a white disc with an ink line icon and a hairline shadow; looks you have as live 56 × 36 mini cards; a sealed look as a small white card with its corner turned up.
  - The next sits just above the surface: "Full Drippy · 4 moments to go" (caption in ink, 600), Drippy's own image (`img/drippy-die.png` as is) in the ringed disc.
  - The rest above as quiet outlines (1px ink 12%; icons and captions ink 3; looks as outlined card shapes). Their counts (14, ink 3) sit at the right; under the water they are hidden, since you have them.
  - At rest the surface never crosses a row's words: between two counts it moves from just above the lower node's words to just under the next one's (piecewise, so 46 sits 60% of the way).
- **Opens scrolled** so the surface sits a third up from the bottom (checked: 563 of 844). The large title collapses into a blurred white bar with "Your Drip" and a hairline once scrolled (iOS large title).
- **The rise** (`&r16=rise`): the surface rises the last moments to the next node's line (Full Drippy's centre) over 2s with the same build-up as the peel (ticks every 10%, closing in to 3% from 75%, doubles in the last 8%), the count rolling 46 → 50 under the surface, rows filling to full colour as the water passes their centre; a thump at the line, then the water swells over the node and settles above its words (a spring with one slosh). Then "A Pool app icon · 10 moments to go" is next.

## The three options

**1 · In the Pool: earned together.** Rewards are the group's.
- **Pool page header**: the streak mark under the Pool's name (centred, ink 2 "weeks"); the last line under the cline: "1 moment to a new look" (13 ink 3). The header keeps its blur and hairline.
  - **1, not the brief's 2**: so your add is the one that opens it, and Fill the card shows its line. With 2 nothing on the page connects.
- **A sealed look arrives as a moment in the chat**: the photo-moment width (350), the card's shape (350 × 221, radius 22) under the white cover at rest (its corner turned up, red under it), "A new look" on it; the caption "Friday dinners unlocked a new look" (16) and "Anyone can open it" (13 ink 3), as a photo moment's. Tap it: the sheet, Card present of the Pool's card, the peel, Put it on, the toast; the moment then shows the look live on the card and reads "You opened it · Caustics" (a friend's would read "Nia opened it · Caustics").
- **Fill the card** (locked R14) when your add opens it: "This add opens a new look" (14 bold white) under "Drag up to add", and its closing-in ticks near the marks get the doubles (two ticks 40ms apart from 92%). `r14.js` patched: the doubles, and the water's rest 22pt deeper for that line, only in this case (`R16.fillExtra`).
- You: the path (role: the map). Its look at 40 reads Clear (Friday dinners has opened 4 of the 6).
- Eye path, Pool page: the name and its streak → the chat (the sealed moment) → the composer's +.

**2 · In your Wallet: yours to wear.** Home is locked (R11); only this changes (before and after in the review panel):
- **A sealed card at the back of the Wallet stack**, like a new pass in Apple Wallet: a white card behind your cards, its top edge showing with "4 moments to your next Drip" (14, 600, ink 2). It rises 3pt with each moment (36pt at 10 to go, 54pt at 4); ready, it stands 72pt and reads "Ready to peel" (16 bold ink). Tap it: the unlock (comes forward by Card present); not ready, it opens You.
- **The streak beside each Pool's name** on its card label: the drop in the label's own colour and the number in body-strong 16.
  - **Body-strong 16, not Titan One 20**: on a card label, Titan One 20 sits beside the balance (also Titan One 20) and read as a second amount ("3  $1,180"). Say if you want Titan One.
- The warning replaces that card's latest-moment line while it applies (Spring trip).
- Put it on asks which card (above). You: the path (role: the archive and what's next).
- Eye path, Home: your cards and their streaks → the white card at the back → tap it.

**3 · On You: a path you climb.** Rewards live on You and nowhere else.
- The You tab carries one sun dot (9pt, a 2pt white ring) when something's ready. The rest of the app is as it was (the Pool page untouched).
- You is the path with the streak rows on top; the sealed look waits at 40 on the path ("New Drip · Ready to peel", the whole row a button). Tap it: the sheet, Card present of your card, the peel.
- Eye path, You: the surface and the next unlock → the sealed card under the water → tap it.

**Shared, all options: the Home front card's "$60 to the Sunset look" is gone.** It was R12's dollar mark toward a look, and this round's rule is never dollars. Shown in option 2's before and after; it is the only change to Home in options 1 and 3.

## Example state
- You: 46 moments. Looks every 10. Fizz (10), Tide (20), Deep (30) yours in every option. Option 3: the look at 40 sealed, so 3 unopened (Caustics, Clear, Ripple). Options 1 and 2: Clear at 40, so 2 unopened (Caustics, Ripple).
- Option 1: Friday dinners is 1 moment from a new look. Option 2: the next Drip is 4 moments away.
- Streaks: Friday dinners 7 weeks, Spring trip 3 (ends tonight), Apartment 4B 12, Nia's birthday 2.

## Motion, haptics and reduced motion
- Interface transitions 140–240ms on the DESIGN.md ease, solved in the frame loop (the judge's paused clock steps them). Physics are springs: Card present, the cover springing back, the Wallet card rising, the water.
- Haptics: `R12.kit.tick()` (the iOS 18 switch trick, `navigator.vibrate` on Android) and a thump (two strong ticks 90ms apart). Focus is put back after each tick (the trick clicks a hidden switch).
- Reduced motion: the sheet appears in place, the peel completes at once (the build-up still ticks), the looks are stills, the ice and the melt cut in place, the rise steps to its level.

## Proposed for the gate before the lock (history; the lock's parts are now in DESIGN.md, see the top)
1. **The path** (new part): one spine, rows 76 apart, the water (sky 2 → 30% toward sky) filling from the bottom as your level, reached rows in full colour under it, the next just above the surface, the rest as quiet outlines, counts at the right above the water only. Words on the water: titles ink, captions ink 2 (ink 3 fails on sky 2 at 4.46:1).
2. **The look set** (new part): the 3 × 2 grid of 104 × 66 cards (radius 12, the brief's), live when yours, a 1px ink 12% outline when not, names in 13. And the **mini card** (the covered water as a still gradient, sizes 104 × 66, 76 × 48, 56 × 36 and 350 × 221) as a variant of `fill-card`.
3. **The streak mark** (new part): drop 14 × 18 in the Pool's colour, Titan One 20, "weeks" 13 ink 3; on a card label body-strong 16 in the label's colour. Its frozen state is `fill-card`'s frozen state at a small scale (an ice tile, sky 3 under white).
4. **The white peel cover** (a state of `fill-card`, or of the peel): white, overlapping by 1px, the sticker shadow, "A new look" 16 bold / "Peel from the corner" 13 ink 3, the flap's fold shading (#E1E5EA → #F1F3F6 → #FAFBFC; three local values DESIGN.md doesn't define).
5. **The sealed moment** (a variant of `photo-moment`): the card at the photo width under the cover, the photo moment's caption.
6. **The sealed Wallet card** (a variant of Home's Wallet card): white, its top edge rising 3pt a moment.
7. **A toast outside a sheet**: the same ink pill at the top of the screen (DESIGN.md places it at the top of the sheet).

## Checked (Playwright, Chromium, paused clock, routes, no server): 294 of 294 after the lock (203 after fix pass 2, 187 after fix pass 1, 156 before)
- Added in the lock (section 13 of `check()`, `check_lock`):
  - Option 4 is the default, named Droplets, thaw only (even with `&streak=melt`). The lock's screens at 844 and 664 join section 1: no errors or overflow, text ≥ 13, one Example, one sun.
  - Streak copy: the `LK` table and every streak line shown in each state (the reminder, frozen, thawed, the chat rows, You's rows, the toasts) never say "add", "$" or "+".
  - The reminder: one line in the meta line, 13 ink 2, inside the margins.
  - The freeze: ≥ 6 cracks and ≥ 2 creaks logged from Web Audio, a tick per crack, one firm haptic. The header, sides and water iced; the water stopped. The trust line (13 ink 2); the chat line.
  - Frost placement, pixel by pixel: no frost past the outer 24pt down the sides, and none over any bubble, face, photo or name.
  - Settled: every header word ≥ 4.5:1 on the frost (darkest pixel under each word); the ice changes with a simulated tilt.
  - The thaw: Tess's photo starts it; the ice is gone 2.3–4.5s later; ≥ 3 drips; ticks, the break, a rush and plinks. Then 8 weeks, the water moving, the trust line gone, the chat says who thawed it. Melt does nothing; an add still thaws it ("Your moment thawed it.").
  - Reduced motion: the crossfade and the thaw in place.
  - The path: circles only, no icons. Reached filled ink and ahead quiet outlines; the next ring at 60%; Drippy only at 50; the sealed circle (44, a 3pt rim, the cover with its curl); a 2pt line, ink where reached; the path's line said once. The rise fills the ring with its build-up, and Full Drippy's circle closes.
  - The peel: Wear it (sun) and Keep it for later (quiet), one sun, the set's reveal tick. Wear it from the Pool gives the group toast and the moment; Keep it for later from the path gives "… is in Your looks".
  - Your looks: seven tiles, three tappable, a real image file input. Wearing a look presents the card with it on (ticks); the one you wear is marked.
  - Your photo: a blob URL through the colour at about 50%, sharp, and the card's words ≥ 4.5:1. Clear at about 50%, sharp, words ≥ 4.5:1.
  - Home is untouched. Version 16c everywhere.
  - The panel opens on the lock, with 1 and 3 faded as Before; 8 before | after changes, every picture on disk and versioned; no name picker; Feel it with the switch and the note.
- One older check updated for the coordinator's commit `4bccea1`: the frozen number now reads through a 25% veil, so ink ≥ 4.5:1 (6.4:1).
- Added in fix pass 2: the meta line leads with the mark; option 1's path is personal and its New looks rows match the header; the list ends above the tab bar; the count in body-strong 16 in a gutter; the rise's count 46 → 50 and the surface never across words; Home's marks on the front card and the ending one only, the pass 14–16pt with nothing moved; the set's line after a reveal; the cover inset 3pt; the moment 240 wide; the frozen number covered (1.8–4.5:1) with no box; Tide's dip ≤ 6pt; the melted chat row. (`tools/judge.py checks`)
- Added in fix pass 1: the card screen is option 1 in every option; no number column, one row per count, units and ink drops on You, one warning on one line, the tab bar clears the last row; option 2's pass, its units, the activity lines kept, the pass pushes ≤ 56; option 1's three-line header and one-line meta; Which card? first and the peel on the picked card; the fair line counts what's left; the cover's turned-up corner; the toast copy; the ice the glyphs' own size inside the margin; melt says Melted as the drain starts; the rise counts down 4, 3, 2, 1, Yours; no rolling digits on a friend's add; the sealed moment's card and cover; each look visibly different at 104 × 66.
- Every option's You, Home and Pool page at 390 × 844 and 390 × 664: no console errors, no overflow, text ≥ 13, at most one "Example" and one sun on screen (54).
- You opens with the surface a third up from the bottom (563 of 844), one Example, the next unlock just above the surface. Home: no dollar mark toward a look; option 2's sealed card and four streak marks; options 1 and 3 untouched; option 3's one sun dot, none in 1 and 2. Pool header: option 1's mark and progress line; untouched in 2 and 3.
- The unlock in each option: the sheet with Card present settled and the white cover; six tiles, the fair line, the caption; text ≥ 13, one Example, no sun before the peel; the page behind at 0.94; the build-up logged (7 ticks to 70%, closing in, doubles from 93%, a thump), a real mouse drag in option 3; the cover gone, the look running, its tile filled, one sun; words ≥ 4.5:1 on the revealed look (5.77); Put it on per option (option 1's moment updates, option 2's picker with four cards and the named toast, option 3's node opened and the dot gone); the sheet closed; the toast fits.
- Fair: 600 draws over three unopened looks: 185 / 201 / 214, never an owned one.
- Each look on the card over 6s: words ≥ 4.5:1 (worst 5.15, Tide); Tide shows its surface (up to 12.3pt in) and never crosses a word over 150 frames.
- Streaks: the warning first, the ice, the chat line, the number on the ice 13.1:1; Add $20 through the locked add flow thaws it to 8; melt drains to 0 and empties the drop with a firm haptic.
- The rise: ticks closing in, doubles, a thump; 50 moments, Full Drippy reached, the next 10 away; at rest the surface never across words.
- Option 1: the sealed moment arrives; Fill the card's line inside the card and the doubles armed. Option 2: the Wallet card rises with each moment, then Ready to peel.
- Names: each title and caption. Reduced motion: the unlock in place, the peel completes, the look still, the freeze in place, no errors. `&still=1` on three links. The copy on every screen read (no banned words, no points, coins or credits). `npx -y @google/design.md lint DESIGN.md`: 0 errors, 0 warnings (not edited).

## Judges' files (`/home/claude/judge/r16/`)
- **The lock, in `lock/`** (390 × 844 @2x): `pool`, `pool-frozen` (settled), `pool-thawing` (mid-thaw: drips, the water breaking free), `you`, `set` (Your looks with Your photo), `peel-done` (Wear it / Keep it for later), `yourphoto` (the card presented with a picked photo); `ex-freeze-strip.png`, `ex-thaw-strip.png` with their clips (`ex-freeze.webp`, `ex-thaw.webp`). Make them with `python3 r16/tools/judge.py lock`; the stills alone with `only=pool,pool-frozen,...`.
- Stills (390 × 844 @2x): `optN-you`, `optN-home`, `optN-pool`, `optN-unlock-1-cover`, `-2-peel`, `-3-revealed` (N = 1, 2, 3); `streak-thaw-1..3`, `streak-melt-1..3`; `looks-1..6` (Caustics, Fizz, Clear, Ripple, Tide, Deep on the card screen); `names-drip|drops|floaties|waves`.
- Clips (`ex-*.webp`, 12 fps) and strips (`ex-*-strip.png`, six frames): peel, set, streakfreeze, thaw, melt, rise, moment (option 1), wallet (option 2).

## Not checked, or doubtful
- **The lock's sounds and haptics are unheard and unfelt here.** The Web Audio context is made inside the first tap (pointerdown, touchend, click, keydown), so a freeze that happens with no tap before it is silent; the checks see the calls, not the sound. On iPhone Safari 26.5+ the page's haptics don't fire.
- **The iced page on a real iPhone**: the header frost fills the safe area too (taller there). The panes are worked out per frame at 1pt (about 120k pixels), which is fine in Chromium but not yet measured on a phone.
- **The glint** rests where it is without a gyroscope (desk); with one it moves with the phone's tilt.
- **Your photo** stays for the session only (a blob URL); nothing is uploaded.
- **No real iPhone in this pass.** Not seen on Safari: the haptic switch trick during a drag (WebKit may want user activation for each tick; the ticks fire inside `pointermove`, the doubles' second tick 40ms later from a timer), the masks on the look layers, the backdrop blur on the ice tile, real tilt of the path's water.
- **The peel comes away by itself at the line** (you don't have to let go). It makes the thump land exactly on the line; say if you want it to wait for the release, as R12's did.
- **Option 1's "1 moment" (not 2)** and **the toast's "all 6"** (see above). Option 2's label streak is body-strong 16, not Titan One 20.
- **Example state differs by option** (option 3 has three looks, options 1 and 2 four), so each option's own story holds: option 3's look at 40 waits on the path; option 2's next is 4 moments away.
- **The path is long** (13 rows). It opens at the surface, so the title and the streak rows are a scroll up; the collapsed title shows "Your Drip". The streak demos scroll to the top.
- **Titan One's 0** at 20pt has a very small counter, so a melted "0" reads almost as a pill.
- **Home's front card** is the photo card (R12 A), not the covered card, so a look shows on the card screen and in Card present, not on Home.
- **The ice tile on a white page** is sky 3 under a white veil (R15's pane is the Pool's red under white and sky): a frozen streak on white reads as a pale ice tile with a pale drop, calmer than the card's freeze.
- **The review panel's switch** is a real `<input type=checkbox switch>`; Chromium shows it as a checkbox (no polyfill in the panel); iPhone Safari shows the switch and ticks.
- "Skip another week" under `&streak=thaw` opens the melt version (`&streak=melt&r16=melt`): under thaw a streak is never lost.

## Files
- **`r16c.js`** (the lock): `R16C.Snd` (Web Audio, synthesised: crack, creak, plink, rush; unlocked on the first tap; every call logged) and `R16C.PageIce` (the iced Pool page: the header, the side bands and the water, fronds, cracks, the glint, the freeze, the slow thaw with its drips).
- The lock's code in **`r16.js`**: `L4`, `IN_POOL` and `ON_YOU`; `NAMES.droplets`; the `LK` copy table; `iceUp`, `thawLock`, `shareMoment`, `chatBack`; the circle path (`circleHTML`, `ringHTML`, `spineIn`); Your looks (`looksHTML`, `paintLooks`), `openWear`, `pickedPhoto`, `choose` (Wear it or Keep it for later); the `photo` look; `R16.feelIce`.
- **`r16.js`**: names, looks (`Look`, the caustic tile, the word mask, mini cards), the set, the peel and its cover, the unlock sheet, Put it on and the picker, the toast, streaks (`markHTML`, `MiniIce`, freeze, thaw, melt, the chat line), the path (`renderYou`, `levelY`, `rise`), the three options' decorations (Pool header, sealed moment, Fill the card, the Wallet card, the tab dot), the card screen's look, deep links, `window.R16`.
- **`r16.css`**: tokens throughout; numbers only where the brief fixes them (350 × 221, 104 × 66, 56 × 36, 76 × 48, the 44 nodes, the 76 row) and the fold's three greys.
- **`r15.js`** (patched): the sheet takes `o.page`; `R15.kit` exports the covered card, the sheet and Card present.
- **`r14.js`** (patched): the doubles near the marks (`C.dbl`) and the rest 22pt deeper when `R16.fillExtra` asks.
- **`switcher.js`**: every round-specific hook moved into the config (`V`, `KEY`, `APP`, `LINK`, `NEEDS`), plus R16's content, a picker (the names) and Feel it (the build-up row, a real `<input type=checkbox switch>`, the iOS 26.5 note). Storage `r16-ratings`.
- **`index.html`**: loads `r16.css`, then `r16c.js` and `r16.js` last before `switcher.js`, `?v=16c`.
- **`tools/judge.py`**: stills, clips, strips, the review assets and the checks, on Playwright's paused clock. Output `/home/claude/judge/r16/`, review assets `r16/review/`.
