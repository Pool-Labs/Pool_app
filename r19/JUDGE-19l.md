# Judge pass 6 (focused) · R19 at 19l

Load the pool-taste skill first. Then read `r19/BRIEF-19l.md` (his 19k ratings and what 19l changes) and `r19/FIXES-19l.md`.

Judge only the new pieces. Stills are in `/home/claude/judge/r19/`; clips are in `r19/review/` (`k-*.webp`) and `/home/claude/judge/r19/ex-r19-*.webp` with their `-strip.png`.
- **INVITE**, the pile you play with:
  - stills `r19-welcome-invite.png` and `r19-invite-drag.png`;
  - clip `k-invite3` (tilt drift, drag-lift-drop, the flick that skims back, the tap on her sticker);
  - keep-or-cut clips `kc-drift`, `kc-toss`, `kc-wave`, `kc-ripple`.
  - Is it fun and premium, or toy-like, busy or AI-looking? Does any piece ever cover a word?
- **JOIN**:
  - stills `r19-ask-other.png`, `r19-home-new-solo.png`, `r19-join.png`, `r19-join-scan.png`;
  - clip `k-join`.
- **GWALLET**:
  - stills `r19-android-ready.png`, `r19-android-card.png`, `r19-android-gpart.png`, `r19-android-gadd.png`, `r19-android-gdone.png`;
  - clip `k-android`.
  - Does it respect Google's button rules, and is every stand-in labelled?

For each of INVITE, JOIN and GWALLET give Yes or No, a score from 1 to 10 and one line. For each of drift, toss, wave and ripple, say keep or cut, with half a line on why. Then give at most 5 fixes, most important first, each concrete.

Write `/home/claude/pool_app/r19/verdicts/judge-<letter>-6.md`, under 300 words. Reply with the path and your three scores only.
