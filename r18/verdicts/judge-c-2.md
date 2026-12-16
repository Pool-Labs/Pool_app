# Judge C · Round 18 · pass 2 (18b)

## 1. Scores
- **OPT-1 · 6.5 · No.** The soft button now matches Home's. Still two places to look: Pool chats in Pools, DMs on Moments.
- **OPT-2 · 7.5 · Yes.** Messages' group avatar plus the mini card reads "group" at a glance. Home stays calm; DMs stay one tap deep.
- **OPT-3 · 7.5 · Yes.** A quiet "See all chats", and Pool rows that no longer look like chips. Home is still long.
- **NEW · 8 · Yes.** The keyboard view, Color, the drop and the Wallet veil all landed, and the creator's first minute now shows the card you made. Step 3 at 664 still shows only two people.
- **INVITE · 7.5 · Yes.** The og card fills the bubble and reads, "3 in" is left-aligned, and faces show once. Calm, Luma-like, one sun.
- **JOIN · 8 · Yes.** The name stays through the surge, one slosh shows the cover, and the trust line leaves.
- **DM · 7.5 · Yes.** The DM shows the Pool's card (no holder or number), bubbles have no ring, the pill floats above the held bubble, and new-DM context stays. But "2 in" is off-centre on the DM card.

**Pick: option 3.** Messaging is core, so it belongs on Home; option 2 if Home feels long on his phone.

## 2. Keep or Cut
colourdrop Keep · facesdrop Keep · intowallet Keep · cardfill Keep · sayhi Keep · plusmenu Keep · requests Keep · **dmcard Keep (as rebuilt)** · often Keep

## 3. Did each fix land?
1. Landed, but "2 in" is centred under "$0" (fix 4's leak in the DM bubble).
2. Landed; faces now show twice (card stack and faces line).
3. Group avatars: landed.
4. "3 in" left: landed on the sheet and web, not the DM card.
5. Faces once: landed.
6. og image and "get in": landed.
7. Name kept, slosh: landed.
8. Trust line fades: landed.
9. Step 1 with the keyboard: landed.
10. Step 2: landed.
11. Partly: the card size, "Friends on Pool" and the field landed; four rows at 664 did not (the harness check fails too).
12. Wallet veil: landed.
13. "Example" under titles: landed.
14. No ring, sky 3: landed.
15. New-DM intro stays: landed.
16. Header context: landed.
17. Pill above the held bubble: landed.
18. Drippy's rows: landed.
19. Photos: landed.
20. Option 1's soft button: landed.
21. "See all chats" text button: landed.
22. Seven circles: landed.
23. Partly: "Plan" still reads faintly behind "‹ Discover".
24. Landed; Discover's "Your plans" summary still reads "Fri 8 pm".

## 4. Remaining fixes
1. **Step 3 at 390×664:** still two people. Under 700 tall, put "Who's in?" in the header's title slot (with "Example" under it), drop the 26 title, and move "Invite with a link" to the end of the list. That frees about 140pt, enough for four rows.
2. **DM card:** "2 in" is centred under "$0". Reset `text-align: left` on every `.r18-card`, not only the invite's.
3. **Search fields on white sheets** ("Search people", "To:"): the white field with the hairline-soft shadow nearly vanishes on white. On a sheet, use the soft fill (#F4F6F8) and no shadow, as iOS's search bar on white. Keep white with the shadow on sky pages. Pass it through the gate as a `search-field` variant.
4. **Creator's first minute:** drop the separate faces line under the card (the card already has its faces stack) and caption the card "Nia, Tess and Kayla are in" (13 ink 3), as the DM does.
5. **Start an open Pool's header:** "Plan" still reads through at 82%. Use 93% as the DM header does, or fade the form out over the 8pt under the header.
6. **Discover's "Your plans" summary:** "Karaoke night · Fri 8 pm" should read "Every Fri · 8 pm" with the repeat glyph, matching the list it opens.
7. **Imani's DM:** "No Pools together yet" shows in both the header and the intro. Keep it in the header and give the intro just the faces and "You and Imani".

## 5. Hard rules
None broken. The DM shows no card number, the og words read at bubble size, and words, suns, emoji and Pool's capital P all pass.
