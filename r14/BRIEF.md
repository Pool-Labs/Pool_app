# R13c after the system (9 Dec 2026)

Goal: the same R13c pool page, rebuilt to follow the new system, so Hussam can compare before (`r13c/`) and after (`r13c2/`) side by side before he rates. Do not redesign or add ideas: apply the rules. Every change must trace to a rule.

## Read first, in this order
1. `/home/claude/pool_app/DESIGN.md`: the single source of truth (tokens, three body sizes 16/14/13 plus display and money, 4px spacing, radii, parts, familiar vs Pool's own, do's and don'ts).
2. Skill `anthropic-skills:pool-taste` (the rubric), skill `anthropic-skills:gemini-frontend-design` (anti-slop rules and the screenshot check), skill `anthropic-skills:modern-web-guidance` (mandatory: run its CLI `npx -y modern-web-guidance@latest search "<pattern>"` then `retrieve "<id>"` for each UI pattern you touch: popover/menu, drag, frosted sticky header, bottom-anchored input, hold/press button, sheet, reduced motion, accessible names, focus).
3. `r13c/BRIEF.md` and `r13c/STRUCTURE.md`.

## Do
- Copy `r13c/` to `r13c2/` (keep `r13c/` untouched as "before"). Same options `?opt=1|2|3` (Sky, Pool colour, Photo) and the same deep links.
- Tokens: replace every ad-hoc colour, size, radius and spacing in `r13c2/` CSS with DESIGN.md values (define them once as CSS variables named after the DESIGN.md tokens). Text: only 16, 14, 13 for body text (weight and colour for hierarchy) plus display 34/26 and money 34/20. Muted text never lighter than ink-3 #56627A. Amounts in ink, tabular figures, true minus.
- Motion: interface transitions 140–240ms, ease-out `cubic-bezier(.2,.9,.25,1)`, explicit properties (never `transition: all`); physics stays physics; honor `prefers-reduced-motion` (water still, drop and slap shortened).
- Anti-slop (Gemini + DESIGN.md): no eyebrow labels, decorative chips or badges, stat lines, fake status dots, nested boxes, glows, gradient text, filler words, em-dashes in UI copy. At most one primary action per section.
- Modern web: use what the guides recommend for the patterns above (for example the popover API or dialog for Drippy's menu, proper accessible names on icon buttons, focus visible, touch-action and pointer capture for drag, `100dvh`/safe areas for the bottom bar). Run `npx -y modern-web-guidance@latest legacy-scan r13c2 --json` and fix verified findings.
- Keep all locked parts working: water (0.3pt per dollar) with the bar floating in it, the drop from a friend's face, receipt rows, big moments, Drippy's popover from its button, the hold glass, make-your-own stickers, drag-lift-slap and flick.

## Check
- Playwright with routes (no local server): `/home/claude/tools/shot.py`, `frames.py`, `clips.py`; `r13b/tools/judge.py`. 390x844 at 2x. Every gesture, no console errors, no horizontal overflow, text never under 13px.
- `npx -y @google/design.md lint DESIGN.md` still clean (only edit DESIGN.md if a rule truly needs a new token; say so).

## Deliver
1. `r13c2/CHANGES.md`: a short list, each line "what changed → which rule (DESIGN.md section / Gemini / Modern Web Guidance guide id)". Also counts before → after: distinct text sizes, distinct colours, distinct radii, transition durations.
2. Before/after pairs in `/home/claude/judge/r13c2/`, 390x844 at 2x, same state and scroll in both: `before-optN-page.png` / `after-optN-page.png` for N=1,2,3; and for option 1 only: `before|after-friend.png`, `-drippy.png` (popover open), `-approve.png` (mid-hold), `-sticker.png`, `-make.png` (an imported photo cut out in the tray).
3. Keep/Cut examples, one per piece he will be asked about, each a short looping clip (animated WebP via clips.py) of the AFTER build showing only that piece: `ex-barin.webp` (the bar floating in the water through a swell and a level change), `ex-mine.webp` (make a sticker from a photo), `ex-drag.webp` (drag, lift, slap; then a flick), `ex-frost.webp` (chat scrolling under the frosted header), `ex-receipt.webp` (a payment landing as a receipt row), `ex-glossy.webp` (the glossy red water close up, with a tilt).
4. Switcher title "Round 13c · after"; `r13c2/STRUCTURE.md`. Commit on app-prototypes; do not push or deploy. Final reply under 150 words with the before → after counts, anything not done, and the commit hash.
