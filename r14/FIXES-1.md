# R14 · fix pass 1 (after three blind judges)

Scores: option 1 · 5 / 5 / 5 (all No) · option 2 · 6 / 6.5 / 6 (all Yes) · option 3 · 4 / 5.5 / 4.5 (all No). Fill the card 6 / 6.5 / 6, and all three say after is clearly better than before. Verdicts: `/home/claude/judge/r14/verdicts/`. Do every item below, then re-render every still, pair, clip and strip in `/home/claude/judge/r14/` (same names) and amend nothing: make a new commit "R14 fix pass 1: …". Same rules as BRIEF.md.

## Fill the card (all options)
1. **No "+$0" at rest.** The card shows "+$40" (Titan One 34, white at 55%) with "Drag up to add" under it. As the water rises the "+$40" firms up to 100% white by the line, with a tick each $10 and the crescendo near the line (no digits counting). "Drag up to add" stays until 20% of the travel, then fades over 140ms.
2. **Cut the full-width target line** (it reads as a scratch across faces). The target becomes two short marks at the card's edges, like a measuring cup: 14 × 2pt, white, with a 1px ink-24% edge so they read on the photo, at the $40 level. When the surface reaches them they're swallowed.
3. **One colour in the card.** The card's water is the Pool's glossy water only (#D93042 → #A3101F), no second band. The two-layer look lives only on the Pool page's water (the 12pt layer on top, which the judges agree is right). This also fixes the "flag" stripes in option 1's end and option 3's flood.
4. **Close the dead gap above the card**: make the card taller (about 360) so it sits about 24 below the rows, still in the thumb zone. More travel, calmer page.
5. Copy: the first row says "5 friends will see it" (it said 6 members, then "Kayla, Nia and 3 others" elsewhere). Use the same people line everywhere.

## Option 1 · In the card
6. Keep the card's shape when it lifts: scale it uniformly (about 1.06) with the water in proportion, never stretch it taller.
7. "+$40 on its way" and "Lands when your bank sends it" are there from the first frame of the lift (fade with it, 200ms), not after.
8. Close the gap above "Add a photo"; "Add a photo" is DESIGN.md's quiet button (soft, 44 tall), with Done (sun) under it.
9. Done: the card slides down into the Pool page (the page comes in under it) instead of a 100ms crossfade.

## Option 2 · In the Pool
10. **The bubble**: the water's own red (#D93042 at the top deepening to #A3101F, the Pool page's water gradient), radius 22, holding only "+$40" in Titan One 34 white. Under it, outside the bubble, one caption line in 13 ink 3: "On its way · lands when your bank sends it". Your face at its foot as now.
11. It **rises from the composer** like a sent message (iMessage), never out of the water; the chat glides up to make room.
12. The bar levels out within about 1s after the drop (cap its tilt at 2° and damp it): tilted at rest reads as broken.
13. The sheet's dim: ink at 20% (34% turned mauve on the pink). The grabber drags the sheet down to cancel (familiar), and the sheet has `user-select: none`. Only one "Example" on the screen.

## Option 3 · The whole screen
14. **No dark bottom.** The flood's water is one layer: #D93042, deepening only gently (to no darker than #C42438 at the bottom edge). Done (ink button) sits on #D93042, check it reads (3:1 for the button against the water).
15. A soft top scrim (about 120pt, ink fading to clear) behind "Friday dinners" and "$240" so they read on the photo's bright wall; nudge them below the status bar.
16. "Example" is on screen from the first flood frame.
17. Keep +$40 at the proposed 64 (it's the gate question for him), but check its weight against the rest of the screen.

## Pool page after the landing (options 1 and 3)
18. The landing leaves the chat scrolled so "hot pot round two" ghosts through the header and the sticker button is cut. Scroll so the chat ends at the bar and the header's edge falls between messages.

Final reply under 150 words: what changed, anything not done, the new commit hash.
