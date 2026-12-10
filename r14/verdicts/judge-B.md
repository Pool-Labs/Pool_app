# Judge B · R14 the landing

## 1. Scores
- **Option 1 · In the card: 5 · No.** A clean success screen, but the "lift" stretches the card from 300 to 390pt, so the water doubles from nowhere and the two flat bands read as a flag. Nothing lands: Done is a ~100ms crossfade.
- **Option 2 · In the Pool: 6.5 · Yes.** It lands where the group lives (an Apple Cash bubble in Messages), the drop from your face matches a friend's add, and there's no extra tap. It's let down by a mauve dim, a dead grabber, and a dark gradient bubble that rises out of the water.
- **Option 3 · The whole screen: 5.5 · No.** The loudest moment, and Done draining the flood into the Pool's water is the round's best physics. But the end screen is dark and heavy (night photo, red slab, maroon, ink Done). The $40 layer is taller than the $240 one, and +$40 is 64px.

## 2. Fill the card: 6.5
In Playwright the water follows 1:1, leans toward the thumb, and the ticks close in near $40. Let go at $38 and it drains with one undershoot. Two gaps: the target line is a faint hairline on the photo's window sill (I found it only by measuring), and the counter starts at "+$0" under "Add $40". **After is clearly better** than before: a light page, ink type, no rim, a wavy surface instead of a slab.

## 3. Keep / Cut
1. follow: **Keep**.
2. count: **Keep**, start from $40.
3. line: **Keep**, make the line visible.
4. drain: **Keep**.
5. twotone: **Keep** (12pt on the Pool page is right), shrink it in the card and flood.
6. tilt: **Keep**.
7. present: **Cut**, it stretches, then cuts away.
8. sheet: **Keep**, fix the grabber and dim.
9. moment: **Keep** the drop, redo the bubble.
10. flood: **Keep** for the drain, lighten the end.

## 4. Top fixes
1. **Review, all:** draw a 2pt white line at 80% with "$40" (Figtree 13/700) at its right end, visible at rest. Re-crop the photo so the line isn't on the sill.
2. **Review, all:** replace "+$0" with "$40" in white at 40% that fills to 100% as you drag. Keep "Drag up to add" until 20% of the travel; it now vanishes on the first pixel.
3. **Option 2 moment:** slide the bubble up from the composer, not out of the water. Make it flat #D93042, not the red-2→red-3 gradient. Use one line under it: "On its way · lands when your bank sends it".
4. **Option 2 sheet:** the grabber doesn't drag, and dragging selects the text in blue. Add swipe-down to cancel and `user-select:none`, and make the dim ink at 20%.
5. **Option 3 end:** lower the deep layer so Done sits on #D93042, cap it at red-2, draw $40 thinner than $240, and bring +$40 to 34.
6. **Option 1, if kept:** scale the card uniformly (~1.05) with the water in proportion. On Done, slide the card into the Pool page.
7. **Pool page after the landing (options 1 and 3):** "hot pot round two" shows through the header under "5 of 6 added", and the sticker button is cut. Raise the header to 92% tint with a stronger blur, or scroll so nothing sits under it.

## 5. Hard rules
No banned words. Money is never shown as arrived. Examples are labelled, except the option 3 flood before its end text. These need the gate: the red money bubble (option 2) and 64px Titan (option 3).
