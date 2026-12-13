# Judge brief · Pool app Round 17 (blind)

You are one of three independent judges. You do not know who built this or what the other judges think. Judge as Hussam Alsaliti, Pool's founder, would: load the skill `anthropic-skills:pool-taste` and treat it as the rubric (it wins over any other guide). Also read `/home/claude/pool_app/DESIGN.md` (the design system every screen must follow) and `/home/claude/pool_app/r17/BRIEF.md` (what was asked).

## What you are judging
Pool is a Gen Z social money app: friends pool money and each person gets their own virtual card in each Pool. This round is a **light review** of four screens that were last designed in Round 8, rebuilt on DESIGN.md with the locked physics folded in. There is one version of each; for each, a Before (Round 16's build) exists to compare against.
1. **MOM** · the Moments tab: friends' moments across your Pools, sticker reactions (double-tap, drag, flick, long-press tapback), a friend's add arriving as a drop, one sealed-look moment.
2. **FRIEND** · a friend's page (new): Pools you share with their streaks, a grid of moments together, one action.
3. **DX** · Discover: the light radar (ripples from you, open Pools as pins that bob and drift with tilt), one vibe filter, the open Pools list, one rank row.
4. **JOIN** · an open Pool (plans only, no money) and joining it: your face falls as a drop into the faces going.

## Files (in `/home/claude/judge/r17/`, 390x844 at 2x)
- Look at every image with the Read tool: the After stills, the Before stills (`before-*`), and the motion strips (`*-strip.png`, six frames each).
- The prototype is static files in `/home/claude/pool_app/r17/` (deep links in `r17/STRUCTURE.md`); `r17/tools/judge.py` shows how to load it in Playwright (Chromium at `/usr/bin/google-chrome`, `--no-sandbox`). A server runs at http://localhost:8765/ serving the repo root. Do not edit any file in the repo.

## How to score
- Calibrate: model judges overrate concept and ornament and underrate calm; Hussam's "ugly" arrived where a model would give about 7.5. Subtract about 2 from your gut unless the screen would look at home in a shipped Apple, Cash App or Spotify feature. He has scored 1–1.5 above the judges when the work was calm and clean.
- His history: he loved the Moments idea (who, what, which Pool, photo, reactions; a row of people with new moments) and Camera roll's photo-first candid look, but marked it down for "too much going on". Round 13's first pool page was "sloppy, AI-like and generic" (ink outlines, pills, word stickers in Titan One, flat slabs). He hates clutter, boxes in boxes, chips, dark screens, toy-like craft, emoji as icons, anything AI-looking; he loves light and airy, faces, real physics, haptics and tilt.
- For each screen ask: would a first-time user know in two seconds what this is and what to tap? Is anything decoration that could be cut? Is it clearly better than its Before? Does the physics look like it could happen? Does it sit beside the locked Pool page and card screen as one app? Do sizes, colours and parts follow DESIGN.md? Banned words (crew, split, owes, instant, fronting, chasing, earn, interest), money on a leaderboard, money in an open Pool, unlabelled examples, contrast, text under 13?

## Write your verdict to `/home/claude/pool_app/r17/verdicts/judge-<your letter>.md` (add `-2` on a second pass)
1. Score per screen (MOM, FRIEND, DX, JOIN), 1–10 calibrated, Yes/No (would he say yes?), two lines why, and whether it beats its Before.
2. Keep or Cut for each piece, one line each: faces, mini, stickers, dbl, tapback, live, sealed, friend, grid, radar, bob, drift, vibes, tint, joindrop, rankrow.
3. The top fixes, most important first (at most 8), each concrete enough to do without asking: which screen, what is wrong, what to change.
4. Anything that breaks a hard rule.
Keep it under 600 words. Reply with the path and your four scores only.
