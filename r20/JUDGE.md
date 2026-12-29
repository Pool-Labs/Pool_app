# Judge brief · Pool app Round 20a (blind)

You are one of three independent judges. You don't know who built this or what the other judges think.

Judge it the way Hussam Alsaliti, Pool's founder, would. Load the skill `anthropic-skills:pool-taste` and use it as the rubric; it wins over any other guide. Then read:
- `/home/claude/pool_app/DESIGN.md`, the system;
- `/home/claude/pool_app/r20/BRIEF.md`, what was asked and why (the card partner's rules are in its first section);
- `/home/claude/pool_app/r20/STRUCTURE.md`, what was built, the example's numbers and the deep links;
- `/home/claude/pool_app/r20/REFS.md`, the shipped apps each pattern comes from.

## What you judge (only the new screens)
Money out, and the rules about money, all in one example: Cabin weekend, organised by Kayla, 6 of you, $480 deposited, $140 spent, $340 left, and your share is $85.
1. **LIMITS**, two options: Kayla sets what cards can spend (Pool settings → Spending). Option 1 is one rule with exceptions. Option 2 is each person's card. Also: the read-only line on everyone else's card, the chat line when she changes it, and New Pool's new "Spending limit" row.
2. **DECLINE**, one design in five states: the private Lock Screen notification, then the card screen with one quiet row and one action. Also the ask written into the chat, and Kayla raising the limit with the hold glass.
3. **SHARE and WITHDRAW**: "Your share · $85" and the rule in words, then Withdraw (keypad, fee, what you'll receive, the date, Face ID, done), and the total and water dropping in the chat.
4. **LEAVE**: Leave Cabin weekend? Either withdraw $85 or leave it for the group. The organiser hands the Pool to someone first.
5. **ENDING**, three options for the recap (the signature): **1** the water drains and the photos float up; **2** story pages; **3** a pile of photos with the invite's physics. Each ends in one choice: keep $85 for your next Pool, or withdraw it.
6. **RETURNED**: a deposit the bank sent back. It's private to you; your card pauses; the group sees only the total correct itself.
7. **CARD**, two options: the card screen with the limit line and the share row. Freeze (**a**, R15's ice) or Lock (**b**, a padlock). Also "Your card is ready", which now has one job.

Already locked, so don't score them: the Pool page, the chat, the keypad's look, the sheets, the hold glass, the card face, Apple Wallet, Face ID's look, the toast and the iOS banner.

**The rating link** `/rate/` is new too. It's how he'll rate this round on his phone. Judge whether it's intuitive and not confusing (his words, 29 Dec): does it ask one thing at a time, show the real screen live, and never ask about something he already kept or cut?

## Files
- **Stills** are in `/home/claude/judge/r20/`. `r20-*.png` are 390×844 and `s664-*.png` are Safari's visible 390×664. `rate-*.png` are the rating link. The same folder has the clips (`ex-*.webp`, looping) and their six-frame strips (`ex-*-strip.png`). Look at every relevant one with the Read tool.
- **The prototype** is in `/home/claude/pool_app/r20/`, and the deep links are in STRUCTURE.md. `r20/tools/judge.py` shows how to load it in Playwright (Chromium at `/usr/bin/google-chrome`, `--no-sandbox`, files served by Playwright routes). Record your own clips if the given ones don't show enough.
- Don't edit any file except your verdict.

## How to score
**Calibrate.** Model judges overrate concept and ornament and underrate calm. Subtract about 2 from your gut score, unless the screen would look at home in a shipped Apple, Cash App or Spotify flow.
- **He hates:** white, bland, cluttered, AI-looking (glows, gradient washes), toy-like, physics that can't happen, and gestures piled on one object.
- **He loves:** alive colour, real physics, haptics, faces, one obvious action, and the familiar where it matters.

**For every screen, ask:**
- Would a first-timer know in two seconds what it wants?
- Is there one action, low in the thumb zone?

**For money, ask:**
- Would someone burned by Venmo or Cash App trust it?
- Is the fee shown before you confirm? Is timing honest, never "instant"?
- Does every number add up across screens? ($480 in, $140 out, $340 left; 25% of it is $85; $60 minus $3.00 is $57.00.)
- Does a decline say why, and give exactly one thing to do?
- Is anything private shown to the group?

**Check everywhere:**
- every word has at least 4.5:1 contrast;
- text is 16, 14 or 13 only (display 26 or 34, money 20 or 34);
- no banned words (owes, owe, debt, recover, split, fronting, instant, crew, chasing, earn, interest, yield);
- Deposit and Withdraw are the verbs;
- the card partner is never named;
- examples are labelled;
- there are no white pages.

## Write `/home/claude/pool_app/r20/verdicts/judge-<letter>.md`
1. **Scores.** For LIMITS-1, LIMITS-2, DECLINE, SHARE, LEAVE, ENDING-1, ENDING-2, ENDING-3, RETURNED, CARD-a and CARD-b: a score from 1 to 10 (calibrated), Yes or No, and two lines on why. Then, in three lines each, which LIMITS, ENDING and CARD option he'd pick and why.
2. **The rating link.** A score from 1 to 10, and the three things most likely to confuse him on the phone.
3. **Keep or cut**, one line each: totaldrop (the total and water drop when someone withdraws), askwritten (the ask writes itself in the chat), limitline (the line under your card moves as you spend), nextplan (kept money lands in Next plan on Home).
4. **Fixes.** At most 10, most important first. Make each concrete: the screen, what's wrong, how to fix it.
