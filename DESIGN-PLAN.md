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
Tabs Pools · Moments · + · Discover · You. Sky day, light only; the pool's colour only inside a pool. Home = Wallet with each back card's latest moment and Just now under it (final, R11). Add = + picker (nothing preselected), inside a pool + Add goes straight to it, Amount and the duplicate guard as R9. Pool page = Chat 1 architecture (one stream, balance pinned). Landing = loud "The pool fills". Detail: `claude/app-design-round-10.md`, `-11.md`.

## The steps, in order
| # | Round | Topic | Status |
|---|---|---|---|
| 1 | R11 | The swipe that adds money (0 nudge, 1 drop it in, 2 fill the card) | Built, board waiting. Its SWIPE-0..2 row is also on the R12 board |
| 2 | R12 | **The physics language**: tilt, haptics, peel, flip, adds that matter (A water · B the card · C momentum). Doc: `claude/app-design-round-12.md`; app `/r12/` (`?opt=a\|b\|c`); board: canvas page "Round 12: the physics language" | **Built, board waiting (NEXT: read his ratings, lock A/B/C, the Keep/Cut list and the swipe here, then move NEXT to R13)** |
| 3 | R13 | (after R12's ratings) The pool page: Chat 1 cleanup, how a friend's add or spend arrives, who's in and who has added, Drippy's pill vs the composer button, hold to approve | To do |
| 4 | R14 | The landing: flat two-colour liquid, continuing from the chosen swipe and physics | To do |
| 5 | R15 | The card: the virtual card screen, flip, who can use it, freeze, details; a card tap becomes a moment (snap the table) | To do |
| 6 | R16 | Rewards and unlocks: the name (Drip?), random and surprise unlocks, streaks and their penalties, peel to put on, the path on You | To do |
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
Prototypes on this branch: `r6/`–`r12/` (latest app shell: `r12/`, see `r12/STRUCTURE.md`), `lab/`. Live: https://pool-app-prototypes.vercel.app/ (Safari). Canvas pages per round on the artifact above.
