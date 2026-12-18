# Round 18 · lock (18e), from his ratings of 17 Dec 2026

His ratings: OPT-1 yes 7 · OPT-2 no 5 · OPT-3 yes 7 · NEW yes 7 · INVITE yes 8 · JOIN yes 7 · DM yes 7. KEEPCUT colourdrop, facesdrop, intowallet, sayhi, plusmenu, requests, dmcard, often = keep; **cardfill = cut**. Cannonball: **kept** (his call 17 Dec; DESIGN-PLAN's R13 "cut" was wrong). Messaging may get its own tab one day; not now.

Build this in `r18/` as **18e**. First copy the current `r18/` to `r18d/` as the pinned before (fix its asset versions so it runs on its own, as `/r17d/` does), then change `r18/`. Everything not named here stays exactly as 18d. Version every file `?v=18e`.

## 1. Messages live on Moments (option 1 locked); Home keeps "Just now"
- Remove `?msg` and options 2 and 3 from `r18/` (code, panel, deep links): Home is exactly the locked Home with "Just now". Moments carries the messages button; Messages, New message, Requests and DMs as 18d.
- **The button is obvious** (his note: "similar to the other buttons ... hot red or the same yellow ... keep it in the same corner"): a 44 round button at the right of Moments' title row in the website's **glossy red** (#D93042 → #A3101F, the float shadow, a 1px white 16% top edge), the speech-bubble glyph in white (22, 2pt line). Unread: a count, not a dot: a 20-tall pill in sun with the number in ink (13, 700), a 2pt white ring, at the button's top right ("2"). This is the first red outside a Pool: name it in DESIGN.md as the messages button's own colour.
- Add `&btn=red|sun|ink` (default red) so he can compare on his phone; the panel shows the three as one small row of stills. Sun variant: sun with an ink glyph; ink variant: ink with a white glyph.

## 2. No white backgrounds (his rule: "I don't want a white background anywhere ... Always needs to be alive")
- **Every sheet and page this round made is alive**: New Pool (all steps and its cover, goal and amount sheets), New message, Requests and a request, the + and Drippy popovers stay white (they are surfaces on top), Messages and DMs (already sky). Sheets take **the app's sky**: sky 2 (#A9E4FF) at the top to sky 3 (#DDF4FF) by 40%, as Home's page. On them, the `search-field` is the normal white one with its hairline-soft shadow (drop 18c's soft-fill sheet variant), rows sit on the sky with line-tint hairlines, and every word keeps ≥ 4.5:1 (ink 2 at the top of the sky, as DESIGN.md says).
- White stays for surfaces on top: bubbles, cards, fields, the composer, popovers, the tab bar.
- Audit the rest of the app (every screen reachable in `r18/`) and list in STRUCTURE.md each page or sheet that is still white, with the screen and part, for R21's whole-app pass. Don't change locked screens outside this round.

## 3. New Pool: one more step, money
His words: "add members ... the invites, you name it, and select who can spend from it, who gets a card, and how much the initial contribution is for each person ... if people opt in, then automatically every day, every week, every month, or every other week ... a toggle ... and a custom toggle ... instead of showing a million options." No dates or times on a private Pool (Once · Weekly · Monthly stays only on Discover's open Pool start).
- Steps: 1 Name · 2 Make it yours (colour, cover, goal: as 18d) · 3 Who's in (as 18d) · **4 "How money works"** (26). Step 3's sun becomes **Next**; step 4's sun is **Start Cabin weekend**.
- The card stays at the top (240 × 151; 168 × 106 under 700 tall), and under it, once set, one line (13 ink 2): "$50 each to start · then $20 every week".
- **Who can spend**: an iOS segmented control, "Everyone · Some people" (36 tall in a 44 target, as How often). Under it (13 ink 3): "Everyone who can spend gets their own card. Everyone can add." Some people: the faces of who's in (44, names under in 13) in one row, each with a round check; the creator is always on.
- **Start with**: a `list-row` ("Start with", "$50 each" or "Optional", chevron) opening the amount sheet with the locked keypad, sun **Set**, quiet "No start amount".
- **Add automatically**: a row with an iOS switch (off by default). On: an iOS segmented "Weekly · Every 2 weeks · Monthly" and under it a quiet text button **Custom** that opens a small sheet (a stepper "Every 3 days / weeks / months": the number with − and + buttons 44, and the unit as a segmented control; sun **Set**); then a `list-row` "Each time" "$20 each". Under the block (13 ink 3): "Each person opts in when they join. Nobody is charged without saying yes."
- Example: Everyone · $50 each · weekly $20.
- `&r18=create` plays all four steps; `s=new&step=4` opens step 4.

## 4. The invite is colourful, and works without a photo
His note: "colors that grab attention, pop ... not white and bland ... if there's no picture, add an option for the person that's going to invite to add a picture ... if there's no picture, just have it like the water."
- **The invite sheet and the web page take the Pool's own colour, bold**: a sky Pool is sky (#86CBEB) at the top to sky 2 (#A9E4FF) at the bottom; a red Pool is the glossy red with white words (ink on sky, white on red; every word ≥ 4.5:1, and the sun Jump in keeps its ink text). Kayla's face gets a 3pt white ring; the going row and the plan line under the card: "$50 each to start · then $20 every week, if you opt in" (14).
- **No cover**: the card is the Pool's water edge to edge (Home's back-card look with the water's deepening and its slow swell), "Cabin weekend" and "$340" on it, nothing else. Add `&cover=0` for the no-photo invite (sheet, web page, Messages bubble and its og image: render `img/og-cabin-water.png` too, and `/r18/j/?cover=0` can't change OG tags, so add `/r18/j2/` with the water og image).
- **The cover prompt**: when the creator taps "Invite with a link" (step 3 or the creator's invite row) and the Pool has no cover, a small sky sheet first: "Add a cover first?" (26), "Friends see it in the invite." (14 ink 2), the card preview (water), sun **Choose a photo** (opens the cover picker; after a pick, the share opens), quiet **Share without one**.

## 5. Jump in is the cannonball (the card fill is cut)
- Cut the card fill on joining (the surge, the slosh, "Your card for Cabin weekend", the Add to Apple Wallet button there). The sheet's going row does not animate any more for a private invite (R17's row join stays for open Pools).
- **Jump in**: the sun button squashes (0.96, 80ms); your face (56, a 3pt white ring, the float shadow) lifts from the button's centre while the sheet slides down and away (240ms) and the Pool page rises behind it (its tint, header, history, the water at the bottom with the composer floating in it). The face flies on gravity in one arc (apex about 140pt above the button, about 560ms in the air, a slight spin, no more than 20°) and **cannonballs** into the water left of the composer's middle:
  - it pierces the surface and sinks out of sight under it (the water clips it; nothing floats; faces floating on the water stay cut);
  - a **crown** of the Pool's water rises around the entry (about 30pt), breaking into 8–12 droplets that arc and fall back as small drops (each a tiny ring where it lands);
  - 160ms later a **jet** shoots up from the entry point (about 60pt), thins and drops back;
  - rings run out to both walls and reflect once; the **composer bobs** on them (it floats: down about 4pt, a spring ζ 0.5, and settles);
  - a **heavy thump** at impact (R12.kit) and a **splash sound** (Web Audio: a short band-passed noise burst over a low knock, then a few bright plinks for the droplets; quiet; unlocked by the tap itself);
  - the water level doesn't change (a face adds no money).
  Then (500ms) the centred line with your face 28: "You jumped in", and the first minute as 18d (say hi with a sticker, Kayla's reply).
- Reduced motion: the sheet crossfades to the Pool page; no flight, no splash.
- R13's cannonball code (`r13/`, cut there as the way a friend's add arrived) may help; the physics must look like a real body entering water, at top-studio quality.

## 6. The first minute offers your part, quietly
- Under Kayla's reply, one centred quiet line (14 ink 2): "Kayla set $50 each to start, then $20 every week" and a quiet button **Set up mine** (44). Nothing sun, no push.
- It opens a sky sheet "Your part" (26): "$50" in Titan One 34 with a quiet "Change" (the locked keypad); a row with an iOS switch (off): "Add $20 every week"; the line "You can stop any time." (13 ink 3); sun **Add $50**. Add: the sheet drops, **the locked drop** falls from your face's chat avatar into the water (crown, the water rises 0.3pt per dollar), your receipt row "+$50" appears, and the balance reads $390. If the switch was on, the receipt's caption reads "and $20 every week".

## 7. DESIGN.md (the gate), then lint 0/0
Write these as locked (R18, his ratings 17 Dec), each through the gate (an existing part as is, a variant, or a new part with its own spec), in the existing style:
- **Rule**: no white page or sheet backgrounds. Pages are the app's sky or a Pool's tint; sheets are the app's sky; invite surfaces take the Pool's own colour. White is for surfaces on top (bubbles, cards, fields, the composer, popovers, the tab bar). Update the White line and the `sheet` part.
- **Where messages live**: Moments' messages button (`icon-button` variant `messages`: glossy red, white glyph, sun count) → Messages (title 34, New message, search, Requests, DM rows: `list-row` with face 44, bold when unread, time at the right, sun dot 10 under it). Home keeps "Just now".
- **DM thread** (composition of locked parts: the app's sky to sky 3, white bubbles with the hairline-soft shadow, ink mine, the header with the name 26 and how you know each other, the composer with + and Drippy; the + opens `drippy-popover` rows Start a Pool with [name] / Photo / Make a sticker); **a new DM** (faces, "You and [name]", Say hi with a sticker, Start a Pool together); **New message** (sheet: To field, New Pool first row, In your Pools, From your plans); **Requests** (Accept sun / Delete quiet in the thread).
- **New Pool** (`card-builder`, new): the sheet where the card is the progress, four steps (Name · Make it yours · Who's in · How money works), the colour drop and bloom, faces onto the card, the card into the Wallet's front slot or into a DM as the Pool's card; the money step's controls (segmented, switch, rows, Custom).
- **The Pool's card in a chat** (a stretch of `photo-moment`): Home's front-card look at 240, radius 22, never a holder name or card number; captioned with who started it and who's in.
- **The invite** (new): the Messages link (og image), the invite sheet in the Pool's colour over Home, the no-cover water card, the cover prompt, the web page.
- **Jump in** (new motion: the cannonball) and the first minute ("You jumped in", Say hi with a sticker, Set up mine).
- **Open Pools** keep Once · Weekly · Monthly; private Pools have no dates.
- Remove the R18 `search-field` sheet variant and the Pool-row group avatar (options 2 and 3 are cut). Run `npx -y @google/design.md lint DESIGN.md` until it reports 0 errors and 0 warnings.

## 8. The review panel (18e) shows only what's new
- Options: none. Before | after (18d → 18e, the same state, numbered markers): Moments' button; a New Pool step (white → sky); the invite sheet (white → the Pool's colour); Jump in (the card fill → the cannonball, as two clips side by side).
- New (no before): step 4 How money works; the no-cover invite and the cover prompt; Set up mine.
- Rate: **MSG** (the button), **MONEY** (step 4), **INVITE** (colour, no cover, the cover prompt), **JUMP** (the cannonball and Set up mine). Keep or cut, each with its clip or still: `cannonball`, `splashsound`, `coverprompt`, `setupmine`, `msgcolor` (shows red, sun, ink: he names one in the note). One sun: Copy my ratings. Nothing he has already rated.

## 9. Checks (add to the harness, then run all)
No `msg` param anywhere; Home has "Just now"; no white page or sheet background on any R18 screen (sample the background pixel at the sheet's top and bottom); the messages button red with a count; step 4's controls (segmented, switch, Custom stepper, rows) and the summary line on the card; the invite's background in the Pool's colour with every word ≥ 4.5:1 (sky and a red Pool); the no-cover card; the cover prompt before the share; the cannonball's order (face lifts, sheet leaves, entry, crown, jet, composer bob, line) and that no face is visible above the water after entry; Set up mine adds $50 and the balance reads $390; reduced motion; 390 × 664 for every new sheet; every deep link with no console error. Then STRUCTURE.md ("18e · lock" at the top, with the white-page audit list), commit (don't push), reply in under 200 words.
