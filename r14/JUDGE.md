# Judge brief · Pool app Round 14 (blind)

You are one of three independent judges. You do not know who built this or what the other judges think. Judge as Hussam Alsaliti, Pool's founder, would: load the skill `anthropic-skills:pool-taste` and treat it as the rubric (it wins over any other guide). Also read `/home/claude/pool_app/DESIGN.md` (the design system every screen must follow).

## What you are judging
Pool is a Gen Z social money app: friends pool money, every add becomes a moment the group sees. This round is **the landing**: what happens after you add $40 to a Pool called "Friday dinners" with a gesture called Fill the card (you drag the water up inside the Pool's card). All three options share the same rebuilt Fill the card; they differ in where the money lands:
1. **In the card**: the card lifts and grows like Apple Wallet presenting a card; the water sloshes inside it; "+$40 on its way", who sees it, Done.
2. **In the Pool**: the review is a sheet over the Pool's chat; the sheet drops away, your red money bubble glides into the chat, a drop falls from your face into the Pool's water and it rises.
3. **The whole screen**: the card opens into the whole screen and the water surges up it (one full-colour moment, a big +$40), Done drains it into the Pool page.
While money is on its way the water shows two flat layers (your $40 on top in the Pool's red, the settled money deeper below).

## Files (in `/home/claude/judge/r14/`, 390x844 at 2x)
- Per option N: `optN-1-review.png`, `optN-2-fill.png`, `optN-3-land.png`, `optN-4-end.png`, `optN-5-pool.png`.
- `before-review.png` / `after-review.png`, `before-fill.png` / `after-fill.png`: the swipe before and after the system.
- Motion: `ex-*-strip.png` (six frames of each piece in a row): follow, count, line, drain, twotone, tilt, present (opt 1), sheet (opt 2), moment (opt 2), flood (opt 3).
- Look at every image with the Read tool. If you want to feel the motion yourself, the prototype is static files in `/home/claude/pool_app/r14/` (`?opt=N&s=review&p=fd&amt=40`); `r14/tools/judge.py` shows how to load it in Playwright (Chromium at `/usr/bin/google-chrome`, `--no-sandbox`, routes, no server). Do not edit any file in the repo.

## How to score
- Calibrate: model judges overrate concept and ornament and underrate calm; Hussam's "ugly" arrived where a model would give about 7.5. Subtract about 2 from your gut unless the screen would look at home in a shipped Apple, Cash App or Spotify feature.
- For each screen ask: would a first-time user know in two seconds what this is and what to tap? Is anything decoration that could be cut? Does anything look AI-made, toy-like, sloppy, crowded, dark, or like a flat slab with hard edges? Does the physics look like it could happen? Do text sizes, colours and parts follow DESIGN.md? Any banned word (crew, split, owes, instant, fronting, chasing), money shown as arrived, unlabelled examples, contrast failures?

## Write your verdict to `/home/claude/judge/r14/verdicts/judge-<your letter>.md`
1. Score per option, 1–10 (calibrated), with Yes/No (would he say yes?) and two lines why.
2. The shared swipe (Fill the card) on its own: score 1–10, and before vs after: is after clearly better?
3. Keep or Cut for each of the ten pieces, one line each.
4. The top fixes, most important first (at most 8), each concrete enough to do without asking: which screen, what is wrong, what to change.
5. Anything that breaks a hard rule.
Keep it under 600 words. Reply with the path and your three option scores only.
