# Round 17 · the lock (17d) · builder brief

All four screens are Yes (MOM 8, FRIEND 8, DX 8, JOIN 7); every piece is kept except **vibes** (cut). Build the lock as **17d** in `r17/` (don't start r18). Everything in BRIEF.md, FIXES-1.md and FIXES-2.md still holds unless this file changes it. Keep 17c reachable for the Before: copy its state as `?lock=0` (or keep a pinned copy) so the panel can show 17c | 17d of the same state.

## 1 · Moments: simpler, with one way into stickers (his note: "a bit cluttered… one option for stickers, then if it's selected it shows options")
- **One sticker button per moment, and it's the only way in.** Every moment, photo or money row, gets the same quiet sticker button (the Pool page's icon, 44 target, ink 3) at the right of its caption line, or at the far right of a money row's second line. Tapping it opens **a small popover above the button** with the set: your recent four, then "+" to make one. It's the iOS context-menu look the tapback already uses, with the white pill and the float shadow. Pick one and it slaps on: onto the photo at a free spot, or onto a row as the 28 die-cut on the avatar. The popover closes.
- **Long-press opens the same popover** (with the feed dimmed, as now). Double-tap a photo still slaps your latest sticker. Drag and flick start from the popover.
- **The inline tray that replaced the caption is gone.** It was the "all the stickers" he saw.
- **Remove the "Tess stuck one on" lines**: the stickers themselves say it.
- **At most two stuck stickers on any photo** in the example data, and none on two of the photos, so the feed breathes.
- Keep everything else (faces, mini card, receipt headers, the live drop, the sealed moment, double-tap).

## 2 · A friend's page: three main actions to try (his note: "they will most likely already be in a Pool together… message or something else")
Add an options picker to the review panel for this one button only (opt 1, 2, 3; default 1). Each must do something real enough to judge, from existing parts:
1. **"Make a plan with Nia"** (sun). Opens a sheet "Plan with Nia in…" listing the Pools you share (the 44×28 card, the name) and, last, "A new Pool with Nia". Picking a Pool shows the toast "Example · plans open in that Pool's chat" (plans themselves come later).
2. **"Message Nia"** (sun). This is Instagram's profile Message: a chat with just the two of you, which in Pool is **a Pool of two with no money needed**. It opens a Pool page shell titled "You and Nia", with the composer, an empty state "Say hi, share a moment or plan something. Money is optional here." and Drippy's button. Add no new parts.
3. **"Start a Pool with Nia"** (today's, unchanged).
- **The smart rule, in all three** (behaviour only, no text about it in the UI): when you share no Pool with them, the button is always "Start a Pool with [name]". Show it with an example friend you share no Pool with (Imani, reachable from the faces row): her page has no "Pools you share" and no grid. In their place goes one line, "No Pools together yet" (14 ink 2), and the sun "Start a Pool with Imani".

## 3 · Discover: no vibe filter (vibes = cut)
- Remove the "All vibes" menu and the filtering code. The radar shows the nearest five; the list shows all.
- Ripples: three on arrival and one on pull to refresh (the filter trigger is gone).
- Remove the menu's Keep/Cut row and its clip from the panel.

## 4 · Open Pools can repeat or happen once (his note: "those hangouts could be continuous or once")
- Data: each open Pool is `repeat: 'weekly'` (or `'monthly'`) or `once`. Pickup basketball and Morning trail loop repeat weekly; Open mic night, Card game night and Finals study session happen once; Hot pot night repeats monthly.
- **List rows**: repeating ones read "Every Sat · 10 am · Tower Grove · 1.5 mi", with the iOS repeat glyph (two arrows in a loop, 14, ink 3) before "Every". Once ones read "Tonight 8 pm · …" as now.
- **The open Pool page's When row**: repeating shows "Every Saturday · 10 am" with the second line "Next: Sat, Dec 19 · about 2 hours"; once shows the date as now. The title meta line adds "Weekly" or "One time" ("Sports · 18+ · Weekly").
- **Joining**: a repeating Pool you join is a group you're now in (the going row reads "7 regulars · 3 spots left"; the toast says "Dani let you in · see you every Saturday"; Add to calendar → "Added every Saturday to your calendar"). A once Pool keeps today's copy.
- Radar pins: no change.

## 5 · DESIGN.md through the gate (edit it now; lint 0/0)
1. **The mini Pool card**: a stretch, as a variant of the covered card: `fill-card-mini` (24×15, radius 4 as `rounded.xs`, the Pool's water at its level with the deepening, a 1px white 16% top edge, no words), used in receipt rows to show which Pool.
2. **The light radar**: a new part, `radar`, with its spec as built in 17d. The field fades to the page, the rings are line-tint 1pt with labels at 6 o'clock, you sit at 56 with a 3pt white ring, there are at most five pins (44 + 2pt ring, name 13/600 inside the padding), and 1 mi = 84pt. Ripples are 2pt sky at 70% fading to 0 before the edges, three on arrival plus one on refresh, with no idle loop. Bob is k 190 ζ 0.5, ≤ 1 tick per 400ms. Drift is ≤ 6pt with tilt. Reduced motion: still.
3. **A friend's page**: a screen of existing parts, so no new part. Add `photo-tile` as a variant of `photo-moment` (square, radius 12, 4pt gaps; 3 columns, or 2 when there are four or fewer).
4. **The sticker popover** (it replaces the inline tray everywhere this round touched): a variant of `sticker`. The white pill with the float shadow holds recent four plus "+", opens from the sticker button or a long-press, and dims the rest (white 60%). A pick lands at 56 on a photo or at 28 on a row's avatar. Note that the Pool page still uses its inline tray until R21 conforms it.
5. **Tints**: an open Pool page uses the Pool's tint, but only sky and red tints are used as whole pages for now. The sun tint reads cream and the ink tint grey; this stays open, so log it under open questions.
6. **The tab bar**: frost 88% and ink 3 labels (the contrast fix) become the tab bar's spec.
7. **Colors**: note that ink 3 is 4.45:1 on sky 2 at the very top of the page sky, so lines there use ink 2.
- Then `npx -y @google/design.md lint DESIGN.md` (0 errors, 0 warnings).

## Review panel and checks
- `V = '?v=17d'`. The panel opens on **What changed in the lock**: 17c | 17d drag-compare for (1) Moments, a photo moment, (2) Moments, the sticker popover vs the old tray, (3) Discover top without the menu, (4) the open Pool page for a weekly Pool, (5) the list rows with "Every". Then **the friend's action**: the three options as phone previews, rated like options (Yes/No, 1–10, note), and Imani's page for the smart rule. One sun button: Copy my ratings.
- Re-run `tools/judge.py` (stills, strips, checks, the 390×664 view). Update STRUCTURE.md with a **Lock (17d)** section at the top. Commit (don't push), then reply under 200 words.
