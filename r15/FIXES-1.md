# R15 · fix pass 1 (from the three blind judges, `verdicts/judge-A|B|C.md`)

Pass 1 scores: option 1 · 6.5 / 6 / 6.5 (all Yes) · option 2 · 5 / 5 / 5.5 (all No) · option 3 · 5.5 / 5.5 / 5 · the tap 7 / 7 / 6.5.
Real iPhone 15 Safari (BrowserStack, iOS 17): all three options and the tap render and run; same findings as below, plus the prototype handle covers "Example" at the right edge of the balance line.

Agreed fixes, most important first. Every fix keeps DESIGN.md as is.

## All options
1. **Freeze, rebuilt (all three judges).** The noise-displaced front reads as torn paper and the frozen card reads faded/disabled, not frozen; white words drop to 3.6:1.
   - The front is smooth and feathered (about 16pt soft edge, no noise, no ragged hole), closing in from the four edges.
   - At rest frozen, the ice is a frosted rim, not a wash: white about 30% at the edge fading to 0 about 40pt in, with the water still and the red kept saturated. Any whole-face cooling is capped so every white word on the card stays at or above 4.5:1 (measure it; the frozen top must stay at or darker than about #C93A4B).
   - It must read as ice on a still card, like a shipped Apple feature. No texture, no glow, no snowflake art.
2. **The covered card's tilt peek** never crosses the card's words. Cap how far the surface dips (about 20pt at the high corner, measured), so the peek stays in the corner clear of "Friday dinners" and "Pool".
3. **The covered card reads as a flat red slab (all three).** Make it a physical card without decorating its face:
   - On the card screen it takes DESIGN.md's float shadow (0 10px 30px −12px ink 28%), plus a 1px inner top edge at white 16%.
   - The water deepens toward red 3 at the bottom, as on Home's front card.
   - The Pool's cover photo shows faintly through the water (multiply, about 10%), because the water is water. Every white word stays ≥ 4.5:1, measured. If the photo looks muddy or AI-like in your screenshots, leave it out and say so.
4. **The minus in Titan One** reads as a detached hyphen ("- $86") in the bubble and the receipt rows. Kern it shut (about −0.06 to −0.08em after the sign) and match its weight, so "−$64" reads as one word. Check it on the bubble, the rows and option 3's strips.
5. **Your tap amount becomes $64** (Nia's "$86 on hot pot" is already on Home and the Pool page, so your $86 read as the same spend). Seoul Garden −$64; the water lowers 0.3 × 64 = 19.2pt; the header reads $176. Update the banner, the snap line, the bubble, option 1's row, the checks and the copy everywhere.

## The tap
6. **The rise path.** The photo and the bubble rise centred, cross "Message" red-on-red, then jump about 30pt sideways. Rise them as **one right-aligned group** from the first frame (both at the 20pt right margin the whole way), clipped at the composer's top edge so they never pass through the water or over the field. Your face sits in the right gutter, overlapping the bubble's bottom-right corner, and never pushes the group.
7. **The Pool header** must be the locked 82% page colour plus blur in r15 too (judge B saw chat text through it in tap-3/4). Check it against r13c2/r14 and match.

## Option 1 · Wallet
8. Remove the ••• menu: Freeze becomes a 44 quiet round button beside the sun "Show card details" (as option 3), and **Who can use it** becomes one 56 row under the balance with the six faces trailing and a chevron (opens the same small sheet). With both on screen and Card number as the sun button, nothing is left for •••.
9. At 390 × 664 the third spend row is cut hard by the dock: end the list cleanly above the dock (a 24pt white scroll-edge fade at the dock's top edge, the list scrolls under it).

## Option 2 · Cash App
10. Close the dead space: the card 24pt under the header, the balance line under it, the rows 32pt under the balance. Nothing floats in empty white.
11. Label the two controls: "Details" and "Freeze" captions (13, ink 2) under the icons, or as text in the pill if that reads cleaner; keep 44 targets. Chevrons on the tappable rows.
12. Keep it without a sun button (its idea is that the card's controls are the actions); say so in STRUCTURE.md.

## Option 3 · Everyone's cards
13. **Calm the red wall.** The five friends' strips take the Pool's tint (#FCE7E9) with ink names and ink amounts (DESIGN: amounts in ink), separated by line-tint hairlines and hairline-soft shadows (no dark band under each strip), 44pt strips. Only your card is the red water.
14. **One face layout on every card.** A friend's card forward uses yours: Pool name top left, "Pool" top right, the friend's name bottom left, their last 4 bottom right. When a friend's card is forward, your strip reads "You" with your face.
15. A friend's latest moment under the stack shows as a photo moment (about 240 wide, radius 24) when they snapped one, never reusing your Seoul Garden photo or amount. Nia's is her hot pot ($86, the existing m1, with its own photo); friends without a photo show the amount and place only.
16. At 390 × 664 "Example" must still be visible (it was dropped).

## Checks
Re-run judge.py: every check, plus new ones: frozen white words ≥ 4.5:1 (all options), the peek never crosses the top words at the tilt the clip uses, the rise stays right-aligned (x of the group's right edge constant ±1pt) and never overlaps the composer field, option 1 has no •••, option 2's gaps, option 3's strips in the tint with ink amounts, $64/19.2pt/$176. Regenerate every still, clip and strip in `/home/claude/judge/r15/`. Update STRUCTURE.md (a "Fix pass 1" section at the top that wins over the rest). Commit (do not push). Reply under 150 words with checks n of n and anything not done.
