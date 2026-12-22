# R19 · fix pass 3 (19f), from judge pass 3 on 19e (A, B, C)

All three judges now pick option 2 (8 · 8.5 · 7.5). Option 3 scored 6.5 · 6.5 · 7: its peel takes away the Pool's photo to reveal the partner's plain card with $0 to spend. Keep all three options. Give option 3 its best version (item 2) so he can compare fairly. Not judged again; keep every change small, clean and checked.

1. **Partner frame (A, B, C).** #ECE7E0 reads beige, which DESIGN.md bans.
   - Make the frame white, with a 1px ink 14% hairline, on every step and in the widget.
   - Show "Secured by our card partner" only on the frame that holds the partner's card or widget, never around Pool's own cover.
   - Inside the widget placeholder, keep their look, but not beige (a neutral grey such as #E9EBEE).
2. **Option 3's best version (C1, C8, C9, A2).**
   - The cover is R16's locked white peel cover (the one he loves), not the Pool's photo.
   - Around the partner's card, Pool draws its own frame in the Pool's sky with a thin band of the Pool's water at the bottom, so the peel reveals your card in your Pool's world.
   - Before the peel, the step title is "Getting your card", never "Your card is ready".
   - The full frame shows only on "Your card is ready" and the linked step. On the bank, account and add steps it shrinks to a 56pt row: "Your card •• 4417 · Secured by our card partner".
   - Remove the dark 150pt block from the other steps' headers.
3. **Water on its way (A3, B6, C5).** The settled water keeps its own colour in both states. Only the incoming band is lighter, and on settle it merges into the same settled colour (no darkening and no colour jump).
4. **"$0 to spend now" next to "$340" (B1, C3).** Say why on the card row: "Works once your $50 clears · <date>".
   - Home's strip: "Your card •• 4417 · works <date>".
   - Home's tile keeps "+$50 on its way".
   - Settled: "$50 to spend".
   - The same line goes on the Pool page's card button, if one shows there.
5. **The ready date (B2).** Compute it conservatively, as 5 business days that skip weekends and Dec 25 / Jan 1. From Tue Dec 22 that gives Wed, Dec 30.
   - Copy: "Ready to spend Wed, Dec 30" and "Money from your bank takes 5 business days to clear. Everyone in the Pool sees your add right away."
   - Add `&hold=cal` to switch everything to 5 calendar days, for when the partner confirms.
6. **Timing copy, one voice (B7).** The check is "Usually right away" everywhere. Why's intro says "A minute or two in all". Drop "Usually takes a second" and "about a minute".
7. **Mismatch (B8, C7).**
   - The edit keeps the address (selected, not cleared).
   - Until an edit, the sun reads "Fix my address" and focuses the field.
   - After a full address (street, city, state, ZIP) it reads "Check again". It never lights after one character.
8. **The 5-day explainer always shows (A6, C4).** Put it directly under the "ready to spend" line, above the Add automatically switch, so it's read before the sun at 844 and 664 with the switch on or off. Merge the timeline's "The day before" and "Stop any time" into one row.
9. **Option 3 linked (A5, B5, C10).**
   - The waterline sits at least 24pt below "Talk to a person".
   - The bank's drop starts under the bank's initials in the header and falls a short, clear distance into the water.
10. **The card's mark (A7, B4).** Replace the grey dot-in-a-circle on the partner's standard card with a small labelled wordmark placeholder ("Card partner"). Drop the dot from Home's strip.
11. **Options 1 and 2 reach the component (B9).** Tapping Home's "Your card" strip opens a sheet with the partner frame: the partner's card, Show card details and Add to Apple Wallet, all inside the frame.
12. **Labels and small things.**
    - "Example" once on the pending, settled and new Homes (A8).
    - Centre the welcome's two-card stack (A9).
13. **Harness.**
    - Shoot "Checking…" at 400ms for t1, t2 and t3 (A10, C9).
    - Re-shoot everything changed at 844 and 664, and add checks for 1–11.

Version `?v=19f`. Re-run all checks plus the R18 regression. Don't commit; report briefly (what changed, doubts, key stills). Keep BRIEF.md, JUDGE*.md, FIXES-*.md, FLUZ.md and verdicts/ as they are.
