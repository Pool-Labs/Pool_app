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
| 3c | R13c | **The pool page, merged**: 1's bubbles + 2's big moments and receipt rows; the white bar floats inside glossy red water (0.3pt per dollar); make a sticker from your own photo (cut out on the phone), drag-lift-slap or flick; frosted header. Options = backgrounds: 1 Sky · 2 Pool colour · 3 Photo. Blind judges before him: Sky 6/5/5, Pool colour 4/4/4, Photo 5/4/4, then a fix pass. App `/r13c/`, board page "Round 13c", brief `r13c/BRIEF.md` | Rebuilt on the system as `/r13c2/` (9 Dec): text sizes 12→6, colours 31→15, radii 9→4, timings 5→3, nothing under 13pt; board page "Round 13c: before and after the system" with an example beside every Keep/Cut. **NEXT**: his ratings on the after, then lock and R14 in a fresh chat |
| 4 | R14 | The landing: flat two-colour liquid, continuing from Fill the card (make the swipe cleaner, more premium, better physics here too) | To do |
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
Prototypes on this branch: `r6/`–`r13/` (latest app shell: `r13/`, see `r13/STRUCTURE.md`; its `r12.js` exposes the liquid engine as `R12.kit`), `lab/`. Board generator for the latest round: `project/src/r13_board.py.txt` on the canvas artifact (stills uploaded as assets). Live: https://pool-app-prototypes.vercel.app/ (Safari). Canvas pages per round on the artifact above.

## The system (from 9 Dec)
- `DESIGN.md` (repo root) is the single source of truth: colours with roles, three body sizes, spacing, radii, every locked part, familiar-vs-Pool's-own, the bar and the gate. Lint: `npx -y @google/design.md lint DESIGN.md` (0 errors, 0 warnings on 9 Dec).
- Rounds stay the playground (`r##/`). A rated winner joins DESIGN.md only through the gate's three questions (use a part as is → stretch a part → add a new part).
- Every builder reads DESIGN.md and pool-taste first, takes familiar patterns from real apps (Mobbin, named), checks at 390x844, runs `npx -y modern-web-guidance@latest search "<pattern>"` for web UI patterns and the design.md lint, then blind judges score it (cap two loops) before Hussam sees it.
- Known drift to fix when R13c locks: r13c uses ten text sizes; DESIGN.md allows three (16/14/13) plus display and money.
