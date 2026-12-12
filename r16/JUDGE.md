# Judge brief · Pool app Round 16 (blind)

You are one of three independent judges. You do not know who built this or what the other judges think. Judge as Hussam Alsaliti, Pool's founder, would: load the skill `anthropic-skills:pool-taste` and treat it as the rubric (it wins over any other guide). Also read `/home/claude/pool_app/DESIGN.md` (the design system every screen must follow) and `/home/claude/pool_app/r16/BRIEF.md` (what was asked).

## What you are judging
Pool is a Gen Z social money app: friends pool money and each person gets their own virtual card in each Pool. This round is **rewards and unlocks**. Rewards have no cash value (no points, coins or credits; progress counts moments and weeks, never dollars). Shared parts: the name (Drip is a placeholder; Drops, Floaties, Waves are candidates, `&name=`), a visible set of six card looks opened as a fair surprise, putting one on by peeling a white cover off your card (the locked fold-line peel) with a haptic build-up near the line, weekly streaks per Pool with a soft penalty (`thaw`: a missed week freezes it, one add thaws it; `melt`: a second missed week melts it to zero), and a path on You that the water fills from the bottom. The three options differ in where rewards live:
1. **In the Pool**: earned together; the streak under the Pool's name; a sealed look arrives as a moment in the chat; anyone opens it for everyone.
2. **In your Wallet**: yours; a sealed card waits at the back of your Home Wallet stack and rises as you go; you peel it and pick which card wears it.
3. **On You**: the You tab is the path; one dot on the tab when something's ready; nothing elsewhere.

## Files (in `/home/claude/judge/r16/`, 390x844 at 2x)
- Per option N: `optN-you.png`, `optN-home.png`, `optN-pool.png`, `optN-unlock-1-cover.png`, `optN-unlock-2-peel.png`, `optN-unlock-3-revealed.png`.
- Streaks: `streak-thaw-1..3.png`, `streak-melt-1..3.png`. Looks: `looks-1..6.png`. Names: `names-*.png`.
- Motion: `ex-*-strip.png` (six frames of each piece in a row).
- Look at every image with the Read tool. The prototype is static files in `/home/claude/pool_app/r16/` (`?opt=N&s=you`, `&r16=unlock|peel|freeze|thaw|melt|rise|sealed`, `&name=`, `&streak=`); `r16/tools/judge.py` shows how to load it in Playwright (Chromium at `/usr/bin/google-chrome`, `--no-sandbox`, routes, no server). Do not edit any file in the repo.

## How to score
- Calibrate: model judges overrate concept and ornament and underrate calm; Hussam's "ugly" arrived where a model would give about 7.5. Subtract about 2 from your gut unless the screen would look at home in a shipped Apple, Cash App or Spotify feature. He has scored 1–1.5 above the judges lately when the work was calm and clean.
- His history on this topic: in Round 12 he liked surprise looks, streak penalties and a haptic crescendo as ideas but called their first version (chips, mini sealed cards, progress bars and stacked rows in a header) "not proper clean design, sloppy" (3/10). He loves visible progress toward the next unlock. He hates clutter, toy-like or childish craft, dark screens, anything AI-looking.
- For each screen ask: would a first-time user know in two seconds what this is and what to tap? Is anything decoration that could be cut? Does a reward ever read as money, points or gambling? Does the physics look like it could happen (water filling the path, ice on a streak, a cover peeling)? Do text sizes, colours and parts follow DESIGN.md? Banned words (crew, split, owes, instant, fronting, chasing, earn, interest), unlabelled examples, contrast failures, text under 13?

## Write your verdict to `/home/claude/pool_app/r16/verdicts/judge-<your letter>.md` (add `-2` on a second pass)
1. Score per option, 1–10 (calibrated), with Yes/No (would he say yes?) and two lines why.
2. Scores 1–10 for: the streak penalty `thaw`, the streak penalty `melt`, the path on You, the look set and the peel. Which name reads best in context, and why, in one line.
3. Keep or Cut for each piece: peel, set, looks, streakmark, frozen, warn, buildup, path, rise, moment (opt 1), wallet (opt 2), dot (opt 3), one line each.
4. The top fixes, most important first (at most 8), each concrete enough to do without asking: which screen, what is wrong, what to change.
5. Anything that breaks a hard rule.
Keep it under 650 words. Reply with the path and your three option scores only.
