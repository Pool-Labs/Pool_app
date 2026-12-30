# Round 20b · judges' brief (one blind pass)
You are one of three blind judges. Judge as Hussam would: calm, clear, premium; show less by default; one obvious action per screen; no clutter; nothing AI-looking. Rubric: the pool-taste skill (load `anthropic-skills:pool-taste` with the Skill tool). Calibration: judges overrate helpful extras (he cut three of the four they kept last round) and underrate calm.

**Look at** `/home/claude/judge/r20b/`: `r20b-<name>.png` (390×844) and `s664-<name>.png` (390×664). Don't open the source or change anything in the repo.
- **WATER (pick 1 or 2):** `w1-0 w1-3 w1-60 w1-max` (1: the water is what you take out, up is more) against `w2-0 w2-60 w2-max` (2: it's the Pool's water, pull it down to take some out). Shared: `w-keys w-confirm share`. Filling water upward already means depositing in this app. The surface follows the thumb 1:1, ticks every $5, a thump at the most.
- **KEPT:** `choice` (after a Pool ends) → `kept-home` → `kept-sheet` → `bring` (New Pool). His idea: "Keep / withdraw any time, so your next plan is ready and you don't have to wait" (deposits take 5 business days to clear).
- **NOLIMIT:** `np4 np4-more firstdep set-kayla-end limits-off card`. His rule: everyone spends equally, limits are a small extra.
- **ASKED:** `dec-limit dec-asked asked-lock asked-kayla asked-done`.
- **MAC (the rating page itself, 1440 and 1280):** `mac*-1 -2 -end -screens -move`, and the phone's `phone-start phone-screens phone-item phone-sheet`. His ask: "look at the features and screens and rate from my phone or mac".

**Answer** in under 350 words: for each id a score out of 10, Yes or No, and the one or two fixes that matter most (exact screen, exact change). For WATER, which one and why in a sentence. Say what you would cut. No praise.
