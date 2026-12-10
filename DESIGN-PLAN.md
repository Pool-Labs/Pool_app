# Pool app: the design plan (read this first, every chat)

One plan, in order, until every screen is designed. Then we write the build spec and build. Each chat does the step marked **NEXT**, nothing else, then updates this file.

## How every chat runs
1. Load the pool-taste skill. Read this file, then only the docs the NEXT step names (Project docs live in the claude.ai Project "Pool app", under `claude/`).
2. One topic per round, 3 options max, each truly different. Build on the latest round's folder (copy it to a new `rNN/`, patch only what the topic needs; grep, don't read whole files).
3. Test the gestures in Playwright, deploy (Vercel project pool-app-prototypes, team team_8BjCRXzFPVHoyZcFN9E2TDBM, gitSource Pool-Labs/Pool_app ref app-prototypes, production), one BrowserStack iPhone 15 Safari check with small screenshots.
4. A board on the canvas (https://claude.ai/artifact/Kst1UpNddnM8Fap8Rv9rpW, a new page per round, built from the last round's board generator): Yes/No, 1–10, a note, Copy my ratings.
5. Before finishing: write `claude/app-design-round-NN.md` in the Project, then update this file (the step's status, links, what was locked) and push. Keep the chat lean and say when it's getting full.
6. When he pastes ratings: lock the winners here (Locked so far), then move NEXT to the following step.

## Rules that changed (his call, 6 Dec 2026)
- Showing who has or hasn't added money is allowed.
- Random rewards, surprise unlocks and reasonable streak penalties are allowed (talk penalties through with him). Never real gambling: no money staked, no prizes with cash value. Rewards still have no cash value.
- Everything else in the pool-taste skill stands (light only, Sky day, website fonts and colours, banned words, interest-free, Drippy never called an AI agent, examples labelled).

## Locked so far
Tabs Pools · Moments · + · Discover · You. Sky day, light only; the pool's colour only inside a pool. Home = Wallet with each back card's latest moment and Just now under it (final, R11). Add = + picker (nothing preselected), inside a pool + Add goes straight to it, Amount and the duplicate guard as R9. Pool page = Chat 1 architecture (one stream, balance pinned). Landing = loud "The pool fills". Swipe = **Fill the card** (R11 swipe 2, his 7: make it cleaner, more premium, better physics). Physics language (R12) = **A, the pool is water**: liquid that moves with the phone's tilt (front card; the rim of faces with contribution rings over a liquid band in the pool; a friend's drop falls from their face). Unlocks use **the peel** (from B), not A's rising look. Cut: the card flip and B's card mechanics ("too much, not needed"), all of C's look ("not proper clean design, sloppy", 3). Kept as elements, to redo cleanly in A's language: tilt, peel, contribution rings, surprise looks, streak penalty, haptic crescendo, sticker reactions, Drippy pill and hold to approve, nearby radar. Detail: `claude/app-design-round-10.md`, `-11.md`, `-12.md`.

## The steps, in order
| # | Round | Topic | Status |
|---|---|---|---|
| 1 | R11 | The swipe that adds money (0 nudge, 1 drop it in, 2 fill the card) | Locked 7 Dec: Fill the card (SWIPE-0 yes 7, SWIPE-1 yes 6, SWIPE-2 yes 7) |
| 2 | R12 | The physics language (A water · B the card · C momentum). Doc: `claude/app-design-round-12.md`; app `/r12/` | Locked 7 Dec: A (yes 7) with B's peel; B no 6, C no 3; flip cut, everything else kept |
| 3 | R13 | **The pool page.** Built 7 Dec (A rim on top · B pool at your thumb · C waterline). Rated 8 Dec: A no 5, B no 6, C no 5 ("sloppy, AI-like, generic"). KEEPCUT drop=keep dbtn=keep hold=keep throw=keep; floats, cannon, thumb, pull, dfloat, dpill, words cut. Doc: `claude/app-design-round-13.md` | Rated; redo is R13b |
| 3b | R13b | The pool page, redone (1 Messages · 2 Moments first). Rated 8 Dec: OPT-1 yes 7 "clean, people are used to it"; OPT-2 yes 6 "too blank and white … merge the two". Kept everything: water at the bottom (0.3pt per dollar), white bar floating in it, the drop from their face, receipt rows, moments as big objects, Drippy's popover, the round glass to approve, die-cut stickers, throw in an arc | Rated; merged in R13c |
| 3c | R13c | **Locked 9 Dec.** The Pool page = R13c after the system, option 2: the Pool's own light tint as the page (yes 8: "slightly darker colors … sharper and cleaner"), the header takes the page colour blurred (white frosted band cut), hairlines at ink 12% on tints. Kept: the bar floating in the water, make a sticker from your photo, drag/lift/slap, receipt rows, glossy red water. Sky (no) and Photo (no: "before more legible … font and header") rejected. App `/r13c2/?opt=2` | Locked |
| 4 | R14 | **The landing.** Built 9 Dec on DESIGN.md: Fill the card rebuilt (the Pool's tint, the Pool page's water in the card, +$40 fills with the water, edge marks at $40, ticks closing in, surge or drain), then 1 In the card · 2 In the Pool (sheet, your red +$40 sent from the bar, your drop into the water) · 3 The whole screen (the card opens, the water surges). Blind judges, second pass: 1 · 6/6/5, 2 · 7/7/6.5, 3 · 5/6/5.5, Fill the card 7/7/6.5; then ten agreed fixes. Checked on iPhone 15 Safari. KEEPCUT ids: follow count line drain twotone tilt present sheet moment flood. Gate questions: money-display 64 (opt 3), the red money bubble as a `bubble` variant (opt 2), the two-layer "on its way" water. App `/r14/?opt=N&s=review&p=fd&amt=40`; doc `claude/app-design-round-14.md` | **NEXT**: read his ratings, lock (waiting) |
| 5 | R15 | The card: the virtual card screen (no flip: cut in R12), who can use it, freeze, details; a card tap becomes a moment (snap the table) | To do |
| 6 | R16 | Rewards and unlocks: the name (Drip?), the peel to put on (locked), surprise looks from a visible set, streaks and the soft penalty, the haptic crescendo near the line, the path on You. All kept in R12 but C's version was sloppy: redo cleanly in A's language | To do |
| 7 | R17 | Moments tab: the feed, sticker reactions, a friend's page | To do (exists from R8–R9; review and fold in the physics) |
| 8 | R18 | Discover: open pools nearby (light radar), joining one | To do (exists from R8; review) |
| 9 | R19 | New pool: name, photo, colour, goal, invite | To do |
| 10 | R20 | Joining: an invite link, accepting, a new member's first minute | To do |
| 11 | R21 | Onboarding and sign-up: adapts to why they came, linking a bank, identity check (no real bank named) | To do |
| 12 | R22 | The rest: You and settings, notifications, leaving a pool, moving money out, empty, loading and error states | To do |
| 13 | R23 | Whole-app pass on iPhone: one cohesive look, fix the seams, lock everything | To do |
| 14 | — | Build spec from the locks, then build | After 13 |

He can reorder any time; when he does, change this table first.

## Where things are
Prototypes on this branch: `r6/`–`r14/` (latest app shell: `r14/`, see `r14/STRUCTURE.md` and `r14/BRIEF.md`; Fill the card and the landings live in `r14.js`/`r14.css`, the Pool page is the locked `r13c2` one, `r12.js` exposes the liquid engine as `R12.kit`; `r14/tools/judge.py` renders stills, pairs and Keep/Cut clips), `lab/`. Board generator for the latest round: `project/src/r14_board.py.txt` on the canvas artifact, built from the R13c2 board file (stills and clips uploaded as assets; their ids in `project/src/r14_blobs.json.txt`). Judge brief that worked: `JUDGE.md` pattern in `claude/app-design-round-14.md`. Live: https://pool-app-prototypes.vercel.app/ (Safari). Canvas pages per round on the artifact above.

## The system (from 9 Dec)
- `DESIGN.md` (repo root) is the single source of truth: colours with roles, three body sizes, spacing, radii, every locked part, familiar-vs-Pool's-own, the bar and the gate. Lint: `npx -y @google/design.md lint DESIGN.md` (0 errors, 0 warnings on 9 Dec).
- Rounds stay the playground (`r##/`). A rated winner joins DESIGN.md only through the gate's three questions (use a part as is → stretch a part → add a new part).
- Every builder reads DESIGN.md and pool-taste first, takes familiar patterns from real apps (Mobbin, named), checks at 390x844, runs `npx -y modern-web-guidance@latest search "<pattern>"` for web UI patterns and the design.md lint, then blind judges score it (cap two loops) before Hussam sees it.
- R14 lessons: write the judges' brief as a file (`JUDGE.md`: rubric = pool-taste, calibration, files, verdict format) and re-use the same three judges for the second pass (they stay blind to each other). Check on BrowserStack's real iPhone early: Safari's visible screen is about 390x664 with the toolbar, shorter than the 390x844 renders (it caught option 2's sheet hiding the Pool).
- r14 raised the tab labels from 11 to 13 (DESIGN.md's minimum).
- Text sizes: the Pool page drift is fixed (r13c2: 12 sizes → 16/14/13 plus money 34/20 and Pool title 26, all as tokens; r14 inherits it). Still drifting: Home, Fill the card's shell, Discover and You keep Round 12 A's own sizes and radii; conform them as each screen's round comes up, at the latest in R23.
- 10 Dec: he re-sent the R13c ratings (OPT-1 no, OPT-2 yes 8, OPT-3 no; barin, mine, drag, receipt, glossy keep; frost cut). Checked: all already in code (af17229, carried into r14) and in DESIGN.md. Nothing new to lock; R14 still needs its own ratings.
