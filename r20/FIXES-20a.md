# Round 20a · where the build differs from the brief, and why

1. **The recap says "$140 spent together", not "$1,240".** The brief's example has $480 deposited, $140 spent and $340 left, so $1,240 would contradict the rest of the screens. All the numbers come from one ledger.
2. **"Owen withdrew $60", not "Sam withdrew $60".** Nobody in Cabin weekend is called Sam; Sam is on the Pool team in R19. When you withdraw yourself, the line reads "You withdrew $60". The group sees "Owen withdrew $60" in the totaldrop loop.
3. **The bank is "Example Bank •• 4321", not "Your bank ••••4417".** 4417 is the card's last four, and R19 already linked Example Bank •• 4321. Two different things shouldn't share one number.
4. **A returned $50 deposit takes your share to $47, not $35.** The brief said the share "drops by $50", but that breaks the share rule. Pool's ledger loses the $50, so you deposited $70 of $430, and 16.3% of the $290 left is $47.21. The check names this, and he may want it worded differently.
5. **The decline row doesn't repeat the action.** The notification says "Your card's limit is $50 a week. Ask Kayla to raise it." On the card screen, the row's line says what happened ("Your card's limit is $50 a week, and $32 is left") and its one action says what to do ("Ask Kayla to raise it"). "Clearing" has no button: its row ends with "Works Wed, Dec 30", the date R19 computes.
6. **The ask asks for $100 a week, not $75.** You've spent $18 this week, so a $64 purchase only fits under $82 or more. $100 is the round number that works.
7. **Option 2 of LIMITS lays the cards out two to a row, not in one row.** A single row would hide four of the six cards. Each card is R18's small Pool card with the person's name where the Pool's goes, their limit where the money goes, and their face.
8. **Freeze is drawn for this card, not R15's own ice.** R15's ice engine is built into R15's card markup. R20's is the same idea redrawn for R18's card face: frost grows from the corners and edges, feathered, with fine crystals. It sits under the words, which turn ink as the ice reaches them (R15's lock fix 4).
9. **The Lock Screen is an example of iOS's**, labelled "Example · only on your phone", and it uses R17's iOS banner as it is. The wallpaper is the repo's trail photo, blurred.
10. **The rating flow runs inside the prototype page, not in a frame**, so the motion permission and the haptic switch belong to the page being rated (see STRUCTURE.md).
11. **The 7 things come with 4 keep-or-cuts**, so the start screen reads "7 things, then 4 quick keep-or-cuts · about 12 minutes".
12. **Toasts on Home sit low, above the tab bar** (R18's own option), so they never cover "Pools". On the Pool page they stay at R16's top position.

## From the coordinator's iPhone 15 runs (Safari, iOS 17.4.1 and 17.5.1, on the r20a-wip preview)
13. **The pill covered the keypad's Set** in Safari's toolbar view. The rating's controls now sit in a strip at the top, and the prototype's top inset grows by the strip. A new check loads every item and every state at 844 and 664 and tests the strip's buttons against every visible button of the prototype.
14. **The sheet was taller than the screen.** It now has a kicker, a one-line question, Which one, Yes/No, 1 to 10, a note and Back/Next. What to try moved to a small line under the strip (6 seconds, the i brings it back), and the states moved into the strip as chips. A check confirms every sheet fits at 844 and 664.
15. **The end screen's list sat under Copy my ratings.** It now pads by the dock's own height, checked.
16. **Motion:** the permission is asked synchronously as the first thing in the Start tap (then the first tap on the live screen asks again, and "Turn on tilt" asks directly). On BrowserStack every path answers NotAllowedError, including the dedicated button, because the driver's clicks don't count as a user gesture. On his phone the native "Allow motion" prompt comes on his first tap, as in earlier rounds. The code path is right on paper, and diag (`?diag=1`) shows which tap asked and what it got.

## Judge pass 1 (29 Dec; the coordinator's agreed list, from judges A, B and C)
**The rating link**
1. **Counts.** The things count on their own ("1 of 7") and the keep-or-cuts on theirs ("Quick 1 of 4"), the same on the start screen (two lists), the pill and the end screen. `PoolRate.count`.
2. **What to try** is the sheet's second line, under the item's name. The i in the strip opens the sheet. There's no line over the prototype.
3. **Picks.** The options sit in the strip while trying, as numbered dots (1 2 3, the one on screen in ink), which look nothing like the screens control. Tapping one swaps the live screen in place. The screens are a two-segment control when there are two, and a "Screen ▾" menu (showing the current screen's name) when there are more or when the two don't fit the row. The strip is one row in every item and state at 390, and a check says nothing clips. The sheet asks "Which one?" (preset to the option on screen), "Ship it? Yes / No" and "How good, 1 to 10". Single items get the same "Ship it?".
4. **Scores** are two rows of five, every button at least 44 × 44 (checked).
5. **A keep-or-cut docks as a short bar** with its name, Keep and Cut, plus a small Back. The prototype's bottom inset grows by the bar's height, so the piece stays in view above it (checked).
6. **The Before pill:** held, R19's screen sits where the live one is (under the strip), and its label sits in the strip zone on one line, above the screen's header and never on it (checked).
7. **DECLINE's Lock Screen** keeps the strip to one compact row ("2 of 7 · Rate", "Over limit ▾"), so it still looks like a Lock Screen.
- A fix found on the way: the strip's listeners used `[data-opt]` and `[data-state]`, and the prototype sets `data-opt` on `<html>`, so a tap on the Screen menu read as "pick option a" and reloaded the page. They now use the strip's own classes.

**Money and the numbers**
8. **Exact money.** The example deposits are now multiples of $24: Kayla $120, you $120 ($70 + $50), Owen $96, Tess $72, Jules $48, Nia $24 (= $480). Every share of the $340 left is whole dollars ($85, $85, $68, $51, $34, $17, adding up to $340). Next plan holds exactly $85 + $85 + $51 = $221. A share is now computed from the ledger: what you deposited over everything deposited, of what's left plus what's been withdrawn, less what you've withdrawn. So after you withdraw $60 your share is $25 and everyone else's stays put. Where a figure can't be whole it shows its cents: RETURNED's share is **$47.21** ($70 of $430, of $290), and the funds state's is $4.50. A new check adds up the chat (deposits − spends − withdrawals) on every Pool page the round shows and compares it with the total. Money on its way shows in the header, not as a row.
9. **DECLINE.**
   - Funds, place, frozen and pending are now a $24 purchase, under the $32 left.
   - Funds: Cabin weekend has $18 left (the chat shows Kayla's $322 Airbnb booking, so the rows add up), and the sun reads "Deposit · ready Wed, Dec 30".
   - Pending: the header reads "$290 · Example · +$50 on its way · ready Wed, Dec 30", the sun is a disabled "Works Wed, Dec 30", and the limit line is hidden.
   - The row has no button now. Its action is the screen's sun, and Tap to pay comes back once the row clears.
   - Frozen has one Unfreeze: the control reads "Frozen" while it's frozen, and the sun is the way out.
10. **RETURNED.**
    - After "Deposit $50", the Pool stays at $290 with "+$50 on its way · ready Wed, Dec 30", and your share stays at $47.21 until it clears.
    - The returned receipt comes off the Pool chat for everyone (it fades out on the group's side as the total corrects).
    - The paused card's veil sits under its words and the words turn ink, so the name and number pass 4.5:1.
    - The copy reads "Your card works again once a new $50 deposit clears".
11. **Deposit is the verb** in r20's receipts, chat rows, Home and Moments ("Jules deposited", "Kayla deposited $40"). The edits are in r20's own copies of app.js, data.js, r12.js, r13c.js, r17.js and r19.js. R19's other "Add money to…" button labels (the + sheet, aria labels) stay for R21's sweep, as BUILD-NOTES says.
12. **US spelling** everywhere in r20, in the docs and in BUILD-NOTES's R20 section: organize, organizes, organized, organizer. `r20/BRIEF.md` is the coordinator's and stays as it is.
13. **LEAVE.** "Leave it for the group" ends with the toast "You left Cabin weekend · your $85 stays with the group". Withdrawing is one confirm: the Leave sheet itself shows your share, Fee, You'll receive, To and Arrives by, then Face ID, then done. There's no second review.
14. **The Withdraw keypad** refuses a digit that would pass your share: the amount shakes, a tick, and it stays where it was ($99 stays $9). The red line is gone.
15. **LIMITS-1.** The rule is a plain row on the sky, "Each card · $50 a week ›", and it opens the keypad (A week | Each purchase lives there). Exceptions come before Where cards work. The white slab and the white icon tiles are gone (checked: no white surface over 120 × 60 on the page).
16. **LIMITS-2** (kept to compare) is now a list: a 44pt face, the name, and "$50 a week · everywhere but shopping" (Owen: "$25 a week · only food and drinks and groceries"). There are no card faces and no Titan One money. Tapping a row opens that card's sheet, which has a face and name header and no card.
17. **ENDING.**
    - Option 1: the photos float on the water and ride the surface down as it drains, bobbing and tilting with it. They come to rest on the floor, then lift together only when the choice appears.
    - Option 3 has the Pool's water under the pile, and its prints are 150 wide, every one fully on screen.
    - All options end with "If you don't choose by Sun, Jan 3, your $85 stays in Next plan. Withdraw from it any time."
    - Kayla ends the Pool with R13's locked hold glass ("Hold to end Cabin weekend"), not a sun tap.
    - Next plan's card wears Cabin weekend's cover and the faces of the three who kept their money until it's renamed.
18. **CARD a** now uses R15's locked ice pane, ported from r15.js's `Ice` as it is. That means the same seeded nuclei and front (FE 16), the frozen colour layer with R15's grain and 6px blur, the fronds that keep 12pt clear of every word (checked: the closest is 13.5pt), and every word switching to ink whole under the ice (checked: all four). It also keeps R15's water stopping before the frost grows, the ticks and the thump. One change: over the photo the pane uses R15's veil at 85% rather than 10%, because R15's card was water nearly to its top and this card's top half is a photo. That keeps the ink words at 4.5:1 there. The earlier R20 ice drawing is gone.
19. **totaldrop.** A withdrawal pulls the surface 46pt past its new level with a bigger slosh, then it settles back up to the new level (checked: it dips at least 40pt and settles about 18pt down).
