# Round 18e · fix pass (the one loop after the three blind judges)

Judges (A / B / C): MSG 8/7.5/7.5 · MONEY 7.5/7.5/7 · INVITE 7.5/7/7.5 · JUMP 6.5/6.5/6.5. All four pieces kept (cannonball, splashsound, coverprompt, setupmine); all three judges pick **red** for the messages button (sun would be a second sun beside the + tab; ink reads as a dark disc). Verdicts in `r18/verdicts/*-18e.md`.

Do these in order and nothing else. Re-run the harness (stills, clips, strips, review assets, checks, plus the new checks below), bump to `?v=18f`, add an "18f · fix pass" section at the top of STRUCTURE.md, commit (don't push), reply in under 150 words.

1. **The splash is water, not a drawing** (all three; JUMP 6.5 because of it). No stroked outlines anywhere in it.
   - The **crown** is a filled, translucent sheet of the Pool's water (its deepening, a white 40% lit rim on top), about 1.3× the face's width and 60pt tall at its peak, with 8–12 uneven tines; it rises, and then collapses back into the surface (nothing hangs above the water afterwards). Start from R12's friend-drop crown and scale it up.
   - **Droplets** are filled teardrops stretched along their flight (varied sizes), each leaving a small ring where it lands.
   - The **jet** is one tapered column (about 90pt) that pinches off one drop at its tip, then falls back.
   - It must read at arm's length on a phone.
2. **The flight never crosses words** (C): before the face lifts, the chat scrolls so its last item sits at least 160pt above the water's surface; the arc passes only through clear space.
3. **Set up mine lands like every add** (B, C; locked part): no receipt row and no jump to $390. "+$50" rises as your `bubble-money-mine` with "On its way · lands when your bank sends it" over the locked on-its-way layer, and the balance stays $340 until it lands. If the switch was on, the caption adds "· then $20 every week".
4. **Step 4** (all three):
   - **Custom is the fourth segment**: "Weekly · 2 weeks · Monthly · Custom". Choosing Custom opens the stepper sheet; after Set, Custom stays selected and its interval ("Every 4 weeks") is the second line of Each time. Drop the underlined link and the ~80pt gap.
   - "Each time" sits right under the control, and "Each person opts in when they join. Nobody is charged without saying yes." sits right under the Add automatically block, never under the dock, at 844 and 664.
   - The Who can spend line: "Each person who can spend gets a card. Anyone can add." (no widow).
5. **Cards on colour sheets lift off them** (all three):
   - Every card on a sky or coloured sheet (step cards, the invite, the cover prompt) takes the card screen's float shadow and a 1px white 16% top edge.
   - The invite sheet is one step lighter than the card's band: a sky Pool's sheet runs sky 2 (#A9E4FF) → sky 3 (#DDF4FF), so the card's sky band stands out from it. A red Pool's sheet stays glossy red (its card is the Pool's water, so it keeps the shadow and edge).
   - **The no-cover card reads as water**: the surface sits about 25% down from the top with its slow swell and a lighter surface line, the water deepens toward the bottom, and "Cabin weekend", "$340", the faces and "3 in" sit on it. Use this one look everywhere a Pool has no cover (step 3, the cover prompt, the invite, the og image `og-cabin-water.png`).
6. **Invite words**: under the card, the going row, then the plan line in ink 2 ("$50 each to start · then $20 every week, if you opt in", 14), then one 13 line: "Your own card. Money moves only when you add it." Nothing else.
7. **The red web page**: the sun sits docked at the bottom safe area and the group above it is centred in the space left (no empty red field).
8. **Sheet X and back buttons on the sky**: white with the hairline-soft shadow (as "Change"), not soft grey.
9. **"Example" is never alone in a header's title slot** (the cover prompt, Your part): it sits as the second line under the title, as New Pool does.
10. **The share toast** ("Invite link copied") shows just above the sun, never over the sheet's title.
11. The messages button stays **red** by default; keep `&btn=` for his comparison and the panel's row of three stills.

New checks: no stroke on the splash's shapes (fills only); the crown's peak 50–70pt; nothing above the surface 900ms after impact except the jet's last drop falling; the flight's path never intersects a text box; Set up mine leaves the balance at $340 and shows "On its way"; Custom selected after Set; the opt-in line above the dock at 664; every card on a sheet has a shadow; the invite sheet's top pixel lighter than the card's band; the no-cover card's surface line at 20–30% of its height; no lone "Example" in a header title slot.
