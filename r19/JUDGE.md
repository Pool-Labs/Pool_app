# Judge brief · Pool app Round 19 (blind)

You are one of three independent judges. You don't know who built this or what the other judges think.

Judge it the way Hussam Alsaliti, Pool's founder, would. Load the skill `anthropic-skills:pool-taste` and use it as the rubric; it wins over any other guide. Then read:
- `/home/claude/pool_app/DESIGN.md`, the system;
- `/home/claude/pool_app/r19/BRIEF.md`, what was asked and why;
- `/home/claude/pool_app/r19/COMPLAINTS.md`, what real people hate about Venmo, Cash App, Splitwise, Wise and Revolut;
- `/home/claude/pool_app/r19/STRUCTURE.md`, what was built, plus the deep links.

## What you judge
Onboarding and sign-up:
- the welcome (the first impression);
- phone and code;
- name and face;
- @username;
- birthday;
- the one question ("What's your first Pool for?") and how it pre-fills New Pool;
- the invited path (Kayla's invite);
- the notification soft ask after the first moment;
- the trust moment: why, your details, the check (with its `idv=scan` and `idv=review` states), linking a bank, back to the add with its timing, and the Face ID ask;
- the rewards path starting at step 1.

There are three options for **when the trust moment happens**:
- `ob=1` **At the door**: everything happens before Home.
- `ob=2` **At the first add**: one sheet, the first time you add money.
- `ob=3` **With your card**: the same timing as 2, but your covered card is the progress, and it peels when you're verified.

## Files
- **Stills** are in `/home/claude/judge/r19/`: 390×844, plus `s664-*` at Safari's visible 390×664 and `kb-*` with the keyboard up. The same folder has the clips (`ex-r19-*.webp`) and their strips. Look at every relevant one with the Read tool.
- **The prototype** is in `/home/claude/pool_app/r19/`. `r19/tools/judge.py` shows how to load it in Playwright (Chromium at `/usr/bin/google-chrome`, `--no-sandbox`). Record your own clips if the given ones don't show enough.
- Don't edit any file except your verdict.

## How to score
**Calibrate.** Model judges overrate concept and ornament and underrate calm. Subtract about 2 from your gut score, unless the screen would look at home in a shipped Apple, Cash App or Spotify flow.
- **He hates:** white, bland, cluttered, AI-looking (glows, gradient washes), toy-like, physics that can't happen, and gestures piled on one object.
- **He loves:** alive colour, real physics, haptics, faces, one obvious action, and the familiar where it matters.

**For every screen, ask:**
- Would a first-timer know in two seconds what this screen wants?
- Is it one question per screen, with the action low in the thumb zone?

**For the trust moment, ask:**
- Would someone who has been burned by Venmo or Cash App trust it?
- Does it answer the complaints (hard ID checks, money held with no reason, no person to talk to, surprise charges)?
- Is it honest about timing? Never "instant".
- Does it ever dead-end?

**Check everywhere:**
- every word has at least 4.5:1 contrast;
- no banned words (crew, split, owes, instant, fronting, chasing, earn, interest, yield);
- Pool always has a capital P;
- examples are labelled;
- no real bank names;
- no white pages.

## Write `/home/claude/pool_app/r19/verdicts/judge-<letter>.md`
1. **Scores.** For OPT-1, OPT-2, OPT-3, WELCOME, QUESTION, INVITED and TRUST: a score from 1 to 10 (calibrated), Yes or No, and two lines on why. Then, in three lines, which option he would pick and why.
2. **Keep or cut**, one line each: facedrop, codefill, softask, autotimeline, talkperson, pathstart, fancards.
3. **Fixes.** At most 10, most important first. Make each concrete: the screen, what's wrong, how to fix it.
4. **Hard rules.** Any hard-rule break.

Stay under 600 words. Reply with the path and your scores only.
