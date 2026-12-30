# Round 20c · You and the states

Written 30 Dec 2026, from Part 3 of `r20b/BRIEF.md`. Load the pool-taste skill. Read `DESIGN.md`, `DESIGN-PLAN.md` (the R20 rows), `BUILD-NOTES.md`, `r20b/STRUCTURE.md` and `r20b/RATINGS.md`. Copy `r20b/` to `r20c/` (keep this file; delete the copied `RATINGS.md`). Version `?v=20c`. Point `rate/current.json` at `r20c`, and drop `"rated": true` from its `rate.json`.

**The lessons so far:** show less by default (R20a). Words must be ones people already know from Cash App or Venmo (R20b: "Keep it ready sounds very weird"). Hints stay quiet, "just enough to serve its purpose" (R20b: the arrow).

## What to build
- **You and settings:** the page he locked (Droplets and the path) plus a familiar iOS settings list: your details, linked banks, cards, notifications, privacy, Message the founder, sign out, and **delete account inside the app** (Apple requires it): what happens to your shares first, then the confirm. No dead ends when money is still in a Pool.
- **Notifications:** what each one says and what it opens, grouped by Pool; the settings (per Pool, and money alerts that can't be turned off). Never a push to spend or deposit to keep a streak.
- **Empty, loading and error:** Moments' "You're all caught up", an empty inbox, an empty Discover, no connection, a bank link that broke, a payment still waiting. Loading keeps the screen's shape and the water still, with no spinners on their own. Every error says what happened, whether the money is safe, and one thing to do.
- Keep options to where structure really differs (at most two picks in this part).

**Also place these:** the Pool account's home in You (its row on Pools is locked; You could hold linked banks and the Pool account together), and what account deletion does with money in the Pool account.

## Limits on the round
At most 8 things to rate and 3 keep-or-cuts, 10 minutes.

## Checks
- Targeted checks while building, the full suite once at the end. `LOCKED.json` enforced, the sums check, 844 and 664 stills, plus the wide layout at 1440×900 and 1280×720 and Safari's engine (Playwright WebKit).
- Three blind judges, once, on the new screens and the Mac layout.
- **A real iPhone:** BrowserStack answered "Automate testing time expired" on 29 Dec. Try once; if it's still out, use Playwright WebKit and say plainly that no real iPhone saw it. Tilt permission can't be proven there anyway (its taps aren't real taps); on R20a it was never confirmed on his phone, so ask him whether the water tilted.
