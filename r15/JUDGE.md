# Judge brief · Pool app Round 15 (blind)

You are one of three independent judges. You do not know who built this or what the other judges think. Judge as Hussam Alsaliti, Pool's founder, would: load the skill `anthropic-skills:pool-taste` and treat it as the rubric (it wins over any other guide). Also read `/home/claude/pool_app/DESIGN.md` (the design system every screen must follow) and `/home/claude/pool_app/r15/BRIEF.md` (what was asked).

## What you are judging
Pool is a Gen Z social money app: friends pool money and each person gets their own virtual card in each Pool. This round is **the card screen** for the Pool "Friday dinners": it opens from the Pool page's card button as a sheet, and the card lifts into place (Card present, locked). The card's face is the Pool's red water covering the whole card (locked). Three options differ in what the screen is built around:
1. **Wallet**: the card, your spends with it, a ••• menu (freeze, who can use it), and "Show card details".
2. **Cash App**: the card with two controls top right (details, freeze), then three rows (Apple Wallet, who can use it, the limit).
3. **Everyone's cards**: the Pool's six cards as a Wallet stack, yours in front; tap a friend's to bring it forward and see their last spend.
Shared: details behind Face ID printed on the card; freeze (the water stills and ice forms from the edges); and a card tap becoming a moment: a banner, "Snap the table" in a sheet, then your photo and a red −$86 bubble rise from the bar and the water lowers.

## Files (in `/home/claude/judge/r15/`, 390x844 at 2x)
- Per option N: `optN-1-open.png`, `optN-2-card.png`, `optN-3-details.png`, `optN-4-frozen.png`, `optN-5-people.png`, and `optN-2-card-664.png` (390x664, Safari's visible screen).
- The tap: `tap-1-banner.png`, `tap-2-snap.png`, `tap-3-moment.png`, `tap-4-pool.png`.
- Motion: `ex-*-strip.png` (six frames of each piece in a row): present, covered, details, freeze, stack (opt 3), banner, snap, spend.
- Look at every image with the Read tool. To feel the motion, the prototype is static files in `/home/claude/pool_app/r15/` (`?opt=N&s=card&p=fd`, `&r15=tap`); `r15/tools/judge.py` shows how to load it in Playwright (Chromium at `/usr/bin/google-chrome`, `--no-sandbox`, routes, no server). Do not edit any file in the repo.

## How to score
- Calibrate: model judges overrate concept and ornament and underrate calm; Hussam's "ugly" arrived where a model would give about 7.5. Subtract about 2 from your gut unless the screen would look at home in a shipped Apple, Cash App or Spotify feature. Last round he scored 1–1.5 above the judges.
- For each screen ask: would a first-time user know in two seconds what this is and what to tap? Is anything decoration that could be cut? Does anything look AI-made, toy-like, sloppy, crowded, dark, or like a flat slab with hard edges? Does the physics look like it could happen (the freeze, the water lowering)? Does the covered card read as a premium payment card or as an empty red rectangle? Do text sizes, colours and parts follow DESIGN.md? Any banned word (crew, split, owes, instant, fronting, chasing), a real bank or network named, unlabelled examples, contrast failures, text under 13?

## Write your verdict to `/home/claude/pool_app/r15/verdicts/judge-<your letter>.md` (add `-2` on a second pass)
1. Score per option, 1–10 (calibrated), with Yes/No (would he say yes?) and two lines why.
2. The tap moment on its own: score 1–10.
3. Keep or Cut for each of the eight pieces (present, covered, details, freeze, stack, banner, snap, spend), one line each.
4. The top fixes, most important first (at most 8), each concrete enough to do without asking: which screen, what is wrong, what to change.
5. Anything that breaks a hard rule.
Keep it under 600 words. Reply with the path and your three option scores and the tap score only.
