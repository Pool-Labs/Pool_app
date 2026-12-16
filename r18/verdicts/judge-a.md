# Round 18 · Judge A

## 1. Scores
| Item | Score | Yes/No | Why |
|---|---|---|---|
| OPT-1 | 6.5 | No | Clean and Instagram-familiar, but conversations are split across two tabs and Pool chats can't be found from the inbox. Its white shadowed button doesn't match Home's soft one. |
| OPT-2 | 7.5 | Yes | Locked Home stays calm, and every chat is in one list (Messenger, Instagram). Pool rows' blank 44×28 colour slabs read flat beside faces. |
| OPT-3 | 7 | Yes | Faces on Home feel alive and WhatsApp-familiar. But Home gets long, each Pool shows twice, and the card's line and the row's line disagree on one screen. |
| NEW | 8 | Yes | The card as the progress is calm and Apple-like, with one sun per step. The colour drop and flying faces are believable physics. Small misalignments, and the keyboard view clips the card. |
| INVITE | 7 | Yes | Clear Luma-style sheet and a good trust line. "3 in" is mis-centred (bug), Kayla shows three times, and the og preview is a tiny card on white. |
| JOIN | 7.5 | Yes | Face, fill, buttons arrive in a clear order. The first minute is warm and asks for no money. The fill wipes the photo into a pale slab, and the words vanish mid-rise. |
| DM | 7.5 | Yes | Messages-familiar thread, requests and New message, plus a nice empty state. The DM card posts your personal card number, and "Start a Pool" appears in both popovers. |

**Pick: OPT-2.** Home stays calm and locked, and every chat is in one familiar place, without each Pool shown twice with conflicting lines.

## 2. Keep or cut
- colourdrop: **Keep.** It reads as dye in water. Remove the sky sliver left at the band's corner mid-bloom.
- facesdrop: **Keep.** Clearest "who's in" feedback.
- intowallet: **Keep.** Shows where the Pool lives.
- cardfill: **Keep.** Words stay on during the rise; end with the cover showing through tilt.
- sayhi: **Keep.** A warm first move with no money ask.
- plusmenu: **Keep.** iMessage's + is the right home.
- requests: **Keep.** Familiar and safe.
- dmcard: **Cut as built.** Rebuild it (fix 1).
- often: **Keep.** A plain iOS segmented control.

## 3. Top fixes
1. **DM card:** post the Pool's Home-card look (cover, band, name, $0, faces, "4 in") instead of the covered "Jordan •• 4417" card. Tapping it opens the Pool.
2. **Invite sheet and web page:** "3 in" is centred because `.r18-inv{text-align:center}` leaks into the card. Add `.r18-inv__cw{text-align:left}`.
3. **Invite sheet:** drop Kayla's 40 face (keep "Kayla invited you · Example") and hide the card's faces stack here. The going row carries the faces.
4. **OG image:** full-bleed cover with "Cabin weekend" and "$340" large, and no white ground. Its card text now renders under 13 in Messages.
5. **Chats Pool rows (opt 2/3):** show the Pool's cover photo in the 44×28 slot (radius 4) with a 3pt band in its colour, not a blank chip.
6. **If OPT-3:** each row's last line matches its card's label, or Home's Chats holds DMs only. Make "See all chats" a text link like "See all", not a full-width pill.
7. **New Pool step 1 with the keyboard (390×330):** the card's top is cut under the header. Show it whole at about 200×126.
8. **New Pool step 2:** give "Colour" a drop glyph so its label lines up with "Cover photo" and "Goal".
9. **New Pool step 3:** "Search people" has a 1px outline. Use the soft fill like the other fields, and rename "On Pool" to "Friends on Pool".
10. **DM and Start:**
    - Remove "Start a Pool for this" from Drippy's popover.
    - After the say-hi sticker, keep "You and Imani · No Pools together yet" above it, so the screen isn't empty sky.
    - On weekly and monthly Start, "Plan" reads through the header; apply the 8pt fade.

## 4. Hard rules
None broken. No banned words, emoji, lowercase pool, dark screens or second sun found. Near-miss: og-image text under 13.
