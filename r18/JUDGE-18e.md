# Judge brief · Pool app Round 18e, the lock (blind)

You are one of three independent judges. You do not know who built this or what the other judges think. Judge as Hussam Alsaliti, Pool's founder, would: load the skill `anthropic-skills:pool-taste` and treat it as the rubric (it wins over any other guide). Read `/home/claude/pool_app/DESIGN.md` (the system, updated this round) and `/home/claude/pool_app/r18/LOCK.md` (what he asked for in his ratings, and what was built from it).

## What changed (18d → 18e), the only things you judge
- **MSG**: messages live on Moments behind a glossy red button with an unread count (also `&btn=sun|ink` to compare); Home keeps "Just now".
- **MONEY**: New Pool's new 4th step "How money works": who can spend, a start amount each, add automatically (weekly, every 2 weeks, monthly, custom), opt-in. And every sheet is now the app's sky, never white (his rule: "I don't want a white background anywhere ... Always needs to be alive").
- **INVITE**: the invite sheet and web page in the Pool's own colour; the no-cover invite (the Pool's water); the "Add a cover first?" prompt before sharing.
- **JUMP**: Jump in is a cannonball: your face arcs into the Pool's water with a crown, a jet and the composer bobbing; then "Set up mine" offers your part quietly.

## Files
- Stills, 390x664 stills, strips and clips in `/home/claude/judge/r18/` (the 18e ones; `before-*` show 18d where a before exists). Look at every relevant one with the Read tool. The prototype is in `/home/claude/pool_app/r18/` (deep links in `r18/STRUCTURE.md`, "18e · lock"); `r18/tools/judge.py` shows how to load it in Playwright (Chromium at `/usr/bin/google-chrome`, `--no-sandbox`). Do not edit the repo.

## How to score
- Calibrate: model judges overrate concept and ornament and underrate calm; subtract about 2 from your gut unless it would look at home in a shipped Apple, Cash App or Spotify feature. He scored 1–1.5 above the judges on calm, clean, familiar work. He hates white, bland, cluttered, AI-looking, toy-like, physics that can't happen; he loves alive colour, real physics, haptics, faces, one obvious action per screen.
- For each: would a first-time user know in two seconds what it is and what to tap? Anything to cut? Does the cannonball look like a real body entering water, at top-studio quality? Is any page or sheet still white? Every word ≥ 4.5:1 on the new colours? Banned words (crew, split, owes, instant, fronting, chasing, earn, interest, yield), Pool's capital P, one sun per screen, examples labelled?

## Write `/home/claude/pool_app/r18/verdicts/judge-<letter>-18e.md`
1. MSG, MONEY, INVITE, JUMP: 1–10 calibrated, Yes/No, two lines why.
2. Keep or Cut, one line each: cannonball, splashsound, coverprompt, setupmine; and msgcolor: which of red, sun, ink he'd pick and why.
3. At most 8 fixes, most important first, concrete.
4. Any hard-rule break.
Under 500 words. Reply with the path and your four scores only.
