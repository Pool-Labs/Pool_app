# R15 lock pass · agreed fixes (three blind judges, `verdicts/judge-A|B|C-lock.md`)

Scores: OPT-1 7 / 7 / 7 (all Yes) · PAY 6.5 / 6 / 6.5 · FREEZE 6 / 5 / 5.5 · TILT 7 / 6.5 / 7. All three said the freeze answers his note only partly. One fix pass, then it goes to Hussam.

## Freeze (all three)
1. **The front**: replace the shrinking inset rectangle with organic, seeded growth from each edge: noise-shaped, rounded fronts, a little faster from the corners, meeting unevenly. It ends on a **uniform pane** edge to edge, with no darker box left in the centre.
2. **The colour reads as ice, not faded pink**: a white veil of about 22% plus a sky-3 (#DDF4FF) wash of about 10%, the red cooled at most 15%, even across the card. It should read as the Pool's red frozen, not washed out.
3. **The crystals**: shorter (at most 60pt), thin (0.75–1pt), short side branches, about 45% white while they grow, settling to about 25% once the ice closes. Dense at the edges, sparse in the middle, and **none within 12pt of any word**. They must not look like decoration.
4. **The words**: each word switches white to ink **once, as a whole word**, in a 120ms left-to-right wipe across its own box, after the front has covered that box. Never a word split across the front.
5. **Frozen after a tilt**: the photo gap keeps its colour under the same ice (blur 6, veil about 20%, no desaturation, never grey).

## Pay
6. **Make the spend visible at Done** (all three): on Done, the slosh dips the surface into view and it **holds about 19pt below the card's top** (the scrimmed cover photo above it) for the 900ms Done beat, then the presentment drops away to the snap. Keep the locked tap moment after it as it is (the Pool page's water lowers when your moment posts; he rated that 8).
7. **"Example"** (hard rule): one caption (13, ink 3) under the subline on Hold near reader and on Done. Centre the glyph-and-words block between the card and Cancel so the empty space is split, not stacked low.
8. **The button**: "Tap to pay" in place of "Pay" (a judge noted that "Pay" alone in a group money app can read as paying a friend; "tap to pay" is how people say it in a shop). Frozen: "Unfreeze to pay" stays.

## Tilt
9. **The refill never draws a line through a word**: as the phone levels, flatten the slope first (about 150ms), then raise the level fast across the top row of words; no still frame shows the surface line crossing a word box.

## Not taken
- Moving money at Done on the Pool page (judge B): the locked tap moment lowers the Pool's water when your moment posts, and he rated it 8.
- One pill for Details and Freeze (judge C): two soft circles are what he rated in option 2.

Re-run checks plus: uniform pane (centre and edge luminance within 5%), no crystal pixels within 12pt of a word box, words switch whole, frozen words ≥ 4.5:1, "Example" on both Pay screens, the Done hold shows the surface 19 ± 2pt below the top, no tilt-refill frame with the line across a word box, "Tap to pay". Regenerate the after stills and clips (`v2-*`, `pay-*`, `ex-*-after`, `ex-pay`) in `/home/claude/judge/r15b/`. Add a "Lock fixes" note at the top of STRUCTURE.md. Commit only `r15/`; do not push. Reply under 120 words.
