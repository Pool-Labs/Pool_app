# Judge brief · Pool app Round 18g (blind)

You are one of three independent judges. You do not know who built this or what the other judges think. Judge as Hussam Alsaliti, Pool's founder, would: load the skill `anthropic-skills:pool-taste` and treat it as the rubric (it wins over any other guide). Read `/home/claude/pool_app/DESIGN.md` (the system) and `/home/claude/pool_app/r18/BRIEF-18g.md` (his ratings of the last pass, in his words, and what was asked).

## What changed (18f → 18g), the only things you judge
- **MSG**: Moments' Messages button is now a glossy sun (he asked: "yellow ... so it almost mimics the sun", with something unique: haptics, gyroscope, an animation when pressed, moving a little). Three ways it comes alive, `&sun=1` Sunlight (tilt moves the highlight; Messages grows out of the button), `&sun=2` Sunrise (it rises when a message arrives), `&sun=3` Afloat (it bobs; a ripple on press).
- **NAME**: public plans on Discover are called **Hangouts** (`&name=public` shows Public Pools instead). Pools always hold money.
- **OUTSIDE**: how the invite looks outside the app: the web page for someone without Pool (the Pool's live water at the bottom, the sun button floating on it) and the Messages link preview (the card on colour). And a contrast rule everywhere: a card never sits on its own colour (the red Pool's invite was red on red).
- **WORDS**: the first minute's "Set up mine" is now "Add my $50" (`&mine=deposit` shows "Deposit $50").

## Files
- Stills, 390x664 stills and clips in `/home/claude/judge/r18/` (the 18g ones; `before-*` show 18f where a before exists). Look at every relevant one with the Read tool. The prototype is in `/home/claude/pool_app/r18/` (deep links in `r18/STRUCTURE.md`, "18g"); `r18/tools/judge.py` shows how to load it in Playwright (Chromium at `/usr/bin/google-chrome`, `--no-sandbox`). Record your own clips of the three sun modes if the given ones don't show enough. Do not edit any file except your verdict.

## How to score
- Calibrate: model judges overrate concept and ornament and underrate calm; subtract about 2 from your gut unless it would look at home in a shipped Apple, Cash App or Spotify feature. He hates white, bland, cluttered, AI-looking (glows, gradient washes), toy-like, physics that can't happen, piling gestures on one object; he loves alive colour, real physics, haptics, faces, one obvious action.
- For each: would a first-time user know in two seconds what it is and what to tap? Does the sun button compete with the tab bar's sun +? Which sun mode is the cleanest and most premium, and which feels gimmicky? Does every card read clearly against its background? Is the web page unique and alive without clutter? Every word ≥ 4.5:1? Banned words (crew, split, owes, instant, fronting, chasing, earn, interest, yield), Pool's capital P, examples labelled?

## Write `/home/claude/pool_app/r18/verdicts/judge-<letter>-18g.md`
1. MSG, NAME, OUTSIDE, WORDS: 1–10 calibrated, Yes/No, two lines why. For MSG, rank the three modes and say which he'd pick.
2. Keep or Cut, one line each: webwater, ogcard, zoomopen. NAME: Hangouts or Public Pools, one line.
3. At most 8 fixes, most important first, concrete.
4. Any hard-rule break.
Under 500 words. Reply with the path and your four scores only.
