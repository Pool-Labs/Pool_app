# Round 16 · rewards and unlocks (12 Dec 2026) · builder brief

You build Round 16 of the Pool app prototype: **rewards and unlocks**. `r16/` is already a copy of `r15/` (the locked card screen, the R14 landing, the R13c2 Pool page); `index.html` already loads everything with `?v=16a`. Build on it in a new `r16.js` and `r16.css` (load them last, before `switcher.js`); patch older files only where you must. Keep `r15/` untouched. Grep, don't read whole files.

## Read first, in this order
1. `/home/claude/pool_app/DESIGN.md`: the single source of truth. Every colour, size, radius, spacing and part comes from it. Body text only 16/14/13; display 34/26, money 34/20 apart. Never invent a token it defines. Light only.
2. Skill `anthropic-skills:pool-taste` (the rubric; it wins). Skill `anthropic-skills:modern-web-guidance` (mandatory: `npx -y modern-web-guidance@latest search "<pattern>"` then `retrieve` for each pattern you touch: sheet/dialog, switch, progress, live region, reduced motion, focus, scroll position).
3. `r16/REFS.md` (Mobbin references; name the source of every familiar pattern in code comments and STRUCTURE.md).
4. `r15/STRUCTURE.md` (top sections), `r15/r15.js` (`Covered`, `Ice`, `openSheet`/`closeSheet`/`dragSheet`, Card present, `tick`/`thump`), `r15/r12.js` (`Peel(el, onDone)` around line 533, the fold-line peel; `R12.kit`: `Liquid`, `Fluid`, `tick`, `thump`, `anim`, `spring`), `r15/r14.js` (Fill the card's ticks near the marks, ~line 262), `r15/tools/judge.py` (the paused-clock Playwright harness: reuse it).

## Hard rules for this round
- Rewards have **no cash value**: no coins, points, credits, balances or "earn", nothing bought, nothing staked. No reward number that looks like a currency. Progress counts **real things**: moments you're part of (an add, a spend, a photo, a plan done) and weeks together. **Never dollars**: a $5 add counts the same as $500 (say so once, on the path). Unlocks are reached, never spent.
- Surprises are fair and visible: the whole set is shown before you open one, each unopened look is equally likely, **no repeats**. Say it in one line: "One of these six. Each is equally likely, and you never get one twice."
- Banned words (crew, split, owes, instant(ly), fronting, chasing, interest, earn, yield). No hard no's: anything not ready is "coming" or an unlock. Drippy is never an AI agent and is never redrawn (`img/drippy-die.png` as is). Examples labelled ("Example", once per screen).
- Not C's look from R12 (cut, "sloppy"): no chips, no badges-as-pills, no progress bars in a header, no stacked rows of mini sealed cards, no streak chip. Each idea is one clean surface. No flames, no emoji, no 3D toy buttons, no glows, no gradient washes, no confetti.

## Locked parts you must reuse, as they are
- **The covered card** and **Card present** (R15, 350×221, the spring ω 21 ζ 0.8, the water lagging).
- **The sheet** (white, radius 30, grabber, the page behind at 0.94 with an ink 10% dim, drag down / Esc / X to close, `<dialog>` with an inert page).
- **The peel** (R12 `Peel`, the fold-line peel from the lab): the only way to put on an unlock. Rebuild its cover in DESIGN.md's language: a plain white sheet over the card with the sticker part's even white edge and soft shadow, its back side (the flap) a slightly darker white with the fold's shading only; on it, centred, "A new look" (body-strong 16) and "Peel from the corner" (13 ink 3). No seal graphic, no text effects.
- **The water** (`R12.kit.Liquid` / `Fluid`, `R14.Fluid`) for any liquid: the path's water and the looks.
- **The R15b freeze look** (`Ice` in `r15.js`: nucleating lobes from the corners and edges, fronds, the even pane, words turning ink by a wipe) for a frozen streak, scaled to the streak's mark. Melt from the middle out to thaw.
- **Haptics**: `R12.kit.tick()` (the iOS 18 Safari switch trick, `navigator.vibrate` on Android) and `thump()`.

## Shared by all three options

**1 · The name, in context.** "Drip" is a placeholder. `&name=drip|drops|floaties|waves` swaps the word everywhere at once (default `drip`), with its own grammar:
| key | the place on You | an unlock | what's next | the sheet's caption |
|---|---|---|---|---|
| drip | Your Drip | New Drip | 4 moments to your next Drip | Drip has no cash value. |
| drops | Your Drops | New drop | 4 moments to your next drop | Drops have no cash value. |
| floaties | Your Floaties | New floatie | 4 moments to your next floatie | Floaties have no cash value. |
| waves | Your Waves | New wave | 4 moments to your next wave | Waves have no cash value. |
Use one table in code (`NAMES`) so nothing is hard-coded. The switcher shows the four as a control.

**2 · The looks: a visible set** (Apple Fitness awards: unearned as quiet outlines, [eb8d00f1]; "close to earning" [385c1711]). "Summer set" (example), six looks for your card, each a different behaviour of the **Pool's own water in the Pool's own colour** (never a new colour, never a texture image), built on the covered card's fluid:
1. **Caustics**: the light net of a pool floor drifting slowly over the card (thin white lines at about 16%, 1pt, slow).
2. **Fizz**: a few fine bubbles rising slowly (2–4pt, white 35%, at most 12 at once).
3. **Clear**: the water turns clear enough for the cover photo to show at 35%.
4. **Ripple**: a ring spreads from one point every 4s and fades.
5. **Tide**: the level breathes a few pt over 6s, the surface line showing for a moment, never across a word.
6. **Deep**: the deepening goes further, to red 3 at the bottom.
Every look keeps the card's words ≥ 4.5:1 and the R15 rules (no line across a word). The set shows as a 3×2 grid of small cards (about 104×66, radius 12): the ones you have live and in colour with their names, the unopened ones as quiet outlines (1px ink 12%, the card's shape, the name under in 13 ink 3). Reduced motion: each look as a still.

**3 · Putting one on** (the unlock): the sheet comes up; your card (or the Pool's card in option 1) comes in by Card present with the white cover on it; under it, the set (above) with "One of these six. Each is equally likely, and you never get one twice." Peel from the bottom-right corner along the fold line. **The haptic build-up as you near the line**: a tick every 10% of the way to the release line, closing in to every 3% from 75%, doubles (two ticks 40ms apart) in the last 8%; past the line the cover comes away with a thump, and the look is revealed on the card in motion. Its tile in the set fills in. Then one sun button: **Put it on** (it's on your card from then; a toast "Caustics is on your Friday dinners card"). Fire the ticks from inside the drag's pointer handlers (WebKit wants user activation), not from timers.

**4 · Streaks: weekly, per Pool** (Duolingo's streak and freeze [801382ea] [1755644a] [3b18d128]; Snapchat's count beside the name). A Pool's streak grows each week that anyone in it adds money or posts a moment. Its mark: a small drop glyph (the Pool's colour, flat) and the number in Titan One 20, with "weeks" in 13 ink 3 where there is room. One quiet warning, never a chip: when nobody has added by the week's last day, the line under it reads "Ends tonight · add anything to keep 7 weeks" (13 ink 2). The **soft penalty**, as a switch `&streak=thaw|melt` for him to decide (default `thaw`):
- **thaw** (his idea): miss a week and the streak freezes where it is: the R15b ice grows over the mark and the number (the number turns ink under it), and it stops growing. It stays frozen as long as it takes; **one add from anyone thaws it** (the melt from the middle out, a soft haptic) and it carries on. Never lost.
- **melt**: miss a week and it freezes the same way; miss the next week too and the ice melts away and the number drains to 0 (a firm haptic, the drop glyph empties). One add in the frozen week thaws it.
Make both playable: "Skip a week" freezes it, "Add $20" thaws it (through the locked add flow where the option allows; otherwise a direct demo), and for `melt` "Skip another week" drains it. Your friends see a frozen streak too: one line in the Pool's chat, "Friday dinners froze at 7 weeks. Add anything to thaw it." (receipt-row style, no box).

**5 · The path on You** (one design in every option; its role differs). Pool's own version of Duolingo's path [a13f2a69]: one vertical path of unlocks **that the water fills from the bottom**: your level is the water's surface. Unlocks you've reached sit under the water, in full colour; the next sits just above the surface ("Full Drippy · 4 moments to go", Burger King's next-unlock-first); the rest above as quiet outlines (Apple Fitness). The axis is **moments you're part of** (46 now, example). Every 10 moments a new look from the set (shown as a small white sealed card node on the path), plus fixed unlocks: Founding badge (have), Custom card looks at 25 (have), **Full Drippy at 50** (next), a Pool app icon at 60, Members-only events at 75, Pool Club tee (the first clothing drop) at 100, A say in what's next at 150. One line under the title: "Moments you're part of: adds, spends, photos and plans. A $5 add counts the same as $500." Title: the name's "Your Drip" (display 34). The screen opens scrolled so the surface sits a third up from the bottom. Your Pools' streaks sit at the top as rows (Snapchat: beside the name): the Pool's tile, its name, the streak mark; frozen ones show the ice. The water swells slowly and tilts with the phone (as the Pool page's). **Near the line**: after a moment, coming back to You, the surface rises the last moments to the next node with ticks closing in as it nears the node's line, and a thump when it reaches it (`&r16=rise` plays it).

## The three options (`?opt=1|2|3`), where rewards live
They differ in where you meet rewards day to day; the parts above are the same.

**1 · In the Pool: earned together.** Rewards are the group's. The streak mark sits in the Pool page header under the Pool's name (one line, calm; the header's existing blur and hairline). Progress to the Pool's next look shows once, as the last line under the streak: "2 moments to a new look" (13 ink 3). When the group reaches it, a **sealed look arrives as a moment in the chat** (the photo-moment size, the white cover over a mini card, "Friday dinners unlocked a new look", "Anyone can open it", 13 ink 3); whoever opens it peels it for everyone (sheet, Card present of the Pool's card, peel, Put it on → "on everyone's cards in Friday dinners"), and the moment updates: "Nia opened it · Caustics". When your add is the one that crosses the line, Fill the card says it under the amount ("This add opens a new look") and its tick closing-in near the marks gets the doubles. You: the path (role: the map).

**2 · In your Wallet: yours to wear.** Rewards are yours. On Home, a **sealed card sits at the back of your Wallet stack**, like a new pass in Apple Wallet: its white top edge shows behind your cards with "4 moments to your next Drip" on it; it rises a little with each moment; when ready, "Ready to peel". Tap → sheet, it comes forward by Card present, peel, then "Put it on" asks which card (your cards in your Pools, as a row of small covered cards, one tap). The streak sits beside each Pool's name on its Wallet card label (Snapchat). You: the path (role: the archive and what's next). Home is locked (R11): change only what this needs and show before and after.

**3 · On You: a path you climb.** Rewards live on You and nowhere else. The You tab carries one sun dot when something's ready; the rest of the app stays as it is. You is the path (above), with the streak rows on top; sealed looks wait on the path as nodes; tap one → sheet, Card present of your card, peel. Your streak rows are here only (the Pool page is untouched).

## Deep links, still and reduced motion
`?opt=N&s=you`, `&s=home`, `&s=pool&p=fd`; `&name=`; `&streak=thaw|melt`; `&r16=unlock` (the unlock sheet), `&r16=peel` (a scripted peel), `&r16=freeze` (a missed week), `&r16=thaw`, `&r16=melt`, `&r16=rise`, `&r16=sealed` (option 1's moment arriving / option 2's card rising). `&still=1` shows the settled state. Reduced motion honoured everywhere.

## Review panel
Copy `r15/switcher.js`'s panel (already in `r16/switcher.js`) and change only the config at its top; first move the R15-specific hooks below the config (`window.R15`, `s=card`, the `pay` special case, `v=15d`) into the config (`APP`, `LINK`, `V`), so future rounds truly change config only. Storage key `r16-ratings`, `V = '?v=16a'`. Content:
- OPTS: 1 In the Pool, 2 In your Wallet, 3 On You (phone previews).
- CHANGES (before | after, the same state, aligned, numbered markers on exactly what changed): Home (option 2), the Pool page header (option 1), You (the old R12-era You vs the path), the card with a look on vs the covered card, Fill the card with "This add opens a new look" (option 1).
- New flows as steps with clips: the unlock (cover → peel → revealed → Put it on), the streak (frozen → thawed; frozen → melted).
- **A name picker**: the four names, each a still of the same You screen with that name, tap to switch the prototype.
- **Feel it** (the haptics): a row "Feel the build-up" that plays the peel's tick pattern from the tap; and a real, visible `<input type=checkbox switch>` "Tap this switch: you should feel a tick". One line under them: "Feel the switch but not the build-up? Your iPhone is on iOS 26.5 or later, where Apple stopped haptics from a page. The app will use real haptics." 
- RATE: OPT-1, OPT-2, OPT-3, NAME (note which), STREAK-THAW, STREAK-MELT, HAPTIC, PATH, SET.
- KEEPS (each with its own clip): peel, set, looks, streakmark, frozen, warn, buildup, path, rise, moment (opt 1), wallet (opt 2), dot (opt 3).
- One sun button: Copy my ratings. Sentence case, no all-caps.
Assets in `r16/review/` (webp, loaded only when it opens).

## Checks before you report
- Playwright (Chromium, paused clock) at 390x844 @2x and 390x664: every option's You, Home, Pool page; the unlock end to end with the scripted peel; freeze → thaw and freeze → melt; the rise; each name; each look (words ≥ 4.5:1, no surface line across a word); one sun per screen; text ≥ 13; one "Example" per screen; no console errors or overflow; reduced motion; `&still=1`. `npx -y @google/design.md lint ../DESIGN.md` 0/0 (don't edit DESIGN.md).
- Stills and clips for the judges in `/home/claude/judge/r16/` (390x844 @2x PNG; `ex-*-strip.png` six frames per piece): per option `optN-you.png`, `optN-home.png`, `optN-pool.png`, `optN-unlock-1-cover.png`, `-2-peel.png`, `-3-revealed.png`; `streak-thaw-1..3.png`, `streak-melt-1..3.png`; `looks-1..6.png` (the card with each look); `names-drip|drops|floaties|waves.png`; strips: peel, set, streakfreeze, thaw, melt, rise, moment (opt 1), wallet (opt 2).
- Write `r16/STRUCTURE.md`: eye path and main action per screen, what each option changes, every borrowed pattern with its Mobbin id, gate questions for DESIGN.md (new parts: the path, the look set, the streak mark, the white peel cover, the sealed moment, the sealed Wallet card), anything doubtful.
- Commit on `app-prototypes` (don't push). Report in under 200 words: what's built, checks passed, doubts.
