# Judge B · R14 the landing, second look

## 1. Scores
- **Option 1 · In the card: 6 · No.** Better: the card lifts at its own size (~200ms, no stretch), and Done slides it down into the Pool page. Still a generic success screen, though. The water covers ~65% of the presented card, so the faces drown in a red block, and nothing lands in the Pool.
- **Option 2 · In the Pool: 7 · Yes.** Better: the bubble leaves the composer like a Messages send, with a one-line caption. The drop falls from your face, and the sheet drags down to cancel. Still wrong: the page behind the sheet dims to mauve-grey, rgb(190,178,185).
- **Option 3 · The whole screen: 6 · No.** Better: no maroon band, Example is labelled, and the drain into the Pool's water is the round's best physics. Still: ~55% of the screen is flat #D93042 under a dark window crop, close to the R13 slab. +$40 is still 64px.

## 2. Fill the card: 7
In Playwright it tracks and leans toward the thumb. Let go at $38 and it drains with one ~9pt undershoot, settling in ~0.9s. All 56 of the prototype's checks pass. The faces are now visible, "Drag up to add" stays to ~20% of the travel, and the edge ticks make the line findable. Weak spots: the ghost "+$40" only goes from 55% to 100% opacity (~2.3:1 at rest) and never shows progress. The travel is 157pt. **After is clearly better.**

## 3. Keep / Cut
1. follow: **Keep**.
2. count: **Keep** the ticks; the fade is too faint.
3. line: **Keep** the edge ticks.
4. drain: **Keep**.
5. twotone: **Keep** on the Pool page only.
6. tilt: **Keep**.
7. present: **Keep**, now it lifts.
8. sheet: **Keep**, and fix the dim.
9. moment: **Keep**.
10. flood: **Keep** the drain, and rework the settled screen.

## 4. Top fixes
1. **Option 2 sheet:** dim with ink at 20% (rgba(23,43,71,.2)), or use no dim and scale the page back (iOS page sheet).
2. **Review, all:** stack a 40%-white "+$40" under a solid one. Clip the solid one from the bottom by (L−L0)/(LL−L0), so the number fills with the water and passes 3:1 at half.
3. **Option 1 present:** lower the line to ~45% of the card's height (move L0 down to keep the travel), or crop the photo so the faces sit in its top 35%.
4. **Option 1 Done:** clip the card at the Pool's waterline as it enters and fire the crown there (~280ms), instead of sliding it over the composer.
5. **Option 3 settled:** crop to the faces, not the dark window (≤300pt). Set +$40 to 34, or gate 64. Keep flat #D93042 behind the ink Done: a red-2 deepening there would drop it to ~1.8:1.
6. **Option 2 moment:** fade your avatar out ~600ms after the drop; own bubbles in Messages carry none.
7. **Review, all:** cut the travel to ~120pt, and brighten the edge ticks with the haptic crescendo within $4 of the line.

## 5. Hard rules
No banned words. Money is never shown as arrived. Examples are labelled everywhere. These need the gate: the red money bubble (option 2) and 64px Titan (option 3). Contrast: the resting ghost "+$40" is ~2.3:1.
