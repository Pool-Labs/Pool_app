# Judge brief · Pool app R15 lock pass (blind)

Same rubric and calibration as `r15/JUDGE.md` (load `anthropic-skills:pool-taste`; DESIGN.md is the system; subtract about 2 from your gut unless it would look shipped by Apple, Cash App or Spotify). Hussam rated R15 and locked option 1 (yes 8). He asked for four changes; `r15/LOCK.md` has his exact words and what was asked of the builder. Judge only these four, each against its "before":

1. **OPT-1** · option 1 with Cash App's labelled Details and Freeze at the top right and the one sun button now **Pay**. Before: `v1-card.png`; after: `v2-card.png`, `v2-details.png`, `v2-card-664.png`; clips `ex-opt1-before/after-strip.png`.
2. **PAY** · new: Card present to an Apple Pay-style presentment (Face ID, Hold near reader, Done, the water drops), then the snap sheet. `pay-1-ready.png`, `pay-2-done.png`, `pay-3-snap.png`, `ex-pay-strip.png`.
3. **FREEZE** · his note: "make it more obvious that the liquid is being frozen … needs to be better executed". Before: `v1-frozen.png`, `ex-freeze-before-strip.png`; after: `v2-frozen.png`, `v2-frozen-tilt.png`, `ex-freeze-after-strip.png`.
4. **TILT** · his note: "have the level go lower when the phone tilts because only the edges is too little of a gap". Before: `v1-tilt.png`, `ex-tilt-before-strip.png`; after: `v2-tilt.png`, `ex-tilt-after-strip.png`.

Files are in `/home/claude/judge/r15b/` (390x844 at 2x). The prototype is `/home/claude/pool_app/r15/` (`?opt=1&s=card&p=fd`, `&r15=pay|freeze|tilt`); `r15/tools/judge.py` shows how to load it in Playwright. Do not edit any repo file.

Write `/home/claude/pool_app/r15/verdicts/judge-<letter>-lock.md`, under 450 words:
- For each of the four: score 1–10 (calibrated), Yes/No, does it answer his note (yes/partly/no), and one line why.
- The top fixes, most important first (at most 6), each concrete enough to do without asking.
- Anything that breaks a hard rule (words, contrast, text under 13, examples labelled, dark, glow, AI-looking ornament).
Reply with the path and the four scores only.
