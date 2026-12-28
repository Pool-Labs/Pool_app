# Judge pass 7 (focused) · R19 at 19m

Load the pool-taste skill first. Then read `r19/BRIEF-19m.md` (his 19l ratings and what 19m changes) and `r19/FIXES-19m.md`.

Judge only the new screen: the empty Home before your first Pool. His note on the old one: "bland and boring ... the background is weird ... make sure there's some excitement, there's some stuff going on (the pools, the water)".

Stills are in `/home/claude/judge/r19/`, each at 844 and as `s664-*` at 664; clips are `ex-r19-*.webp` there, with their `-strip.png`.
- **Before (19l):** `b19-empty1.png`.
- **Option 1, example Pools on the water (`&empty=1`):**
  - stills `r19-home-empty1.png`, `r19-home-empty1-drag.png`;
  - clips `ex-r19-empty1` and `ex-r19-kfacedrops`.
- **Option 2, his own picks as tiles (`&empty=2`):**
  - stills `r19-home-empty2.png`, `r19-home-empty2-nopicks.png`, `r19-home-empty2-tap.png`;
  - clips `ex-r19-empty2` and `ex-r19-ktiles`.

Ask of each: would a first-time user know in two seconds what this screen is and what to tap? Does it still feel empty or bland anywhere? Is anything toy-like, busy or AI-looking? Would it look at home in a shipped top-tier app?

For EMPTY give Yes or No and a score from 1 to 10 for each option, one line each, and which one you'd ship. For each of facedrops and tiles, say keep or cut, with half a line on why. Then give at most 5 fixes, most important first, each concrete (name the option).

Write `/home/claude/pool_app/r19/verdicts/judge-<letter>-7.md`, under 300 words. Reply with the path and your scores only.
