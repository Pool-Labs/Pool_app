# Round 18 · judge B · second pass (18b)

## 1. Scores
- **OPT-1 · 7 · Yes.** The soft button now matches Home's New Pool button. Still, DMs live on Moments and Pool chats on Pools: conversations split across two tabs.
- **OPT-2 · 8 · Yes.** The group avatars with the mini card read like Messages, and the colour chips are gone. One familiar inbox, and Home stays as locked.
- **OPT-3 · 7 · No.** The rows and "See all chats" are cleaner. But Home is still long, shows each Pool twice, puts a stranger's request on Home and drops "what just happened".
- **NEW · 8 · Yes.** The keyboard state, the Color row, the search field and the veil all landed, and the creator now lands on the card they made. Step 3 at 664 shows one person.
- **INVITE · 8 · Yes.** The og image is a real link preview, the faces show once and "3 in" is aligned. Calm, one sun, honest trust line.
- **JOIN · 7.5 · Yes.** The name holds through the fill, the slosh shows the cover and the trust line leaves. The sheet jumps about 15pt at the end.
- **DM · 8 · Yes.** No rings, it ends on sky 3, the context stays and it posts the Pool's own card. The details that remain: "2 in" is misaligned on that card, popovers slice the caption, and the context line repeats.

**Pick OPT-2:** every conversation in one familiar place, with Pools and Moments left as he locked them.

## 2. Keep or cut
- **Keep all nine**: colourdrop, facesdrop, intowallet (fix 8), cardfill, sayhi, plusmenu (fix 4), requests, dmcard (now the Pool's card) and often (iOS Clock's circles).

## 3. Remaining fixes
1. **DM card (`after-dmcard`, `ex-npdm`)**: "2 in" sits about 12pt right of "$0". The right-aligned message's text-align leaks in, the same bug the invite had. Set `text-align: left` on the card inside `.r18-dmc`.
2. **New Pool step 3 at 390×664**: One person row shows (the one failed check), and the 200×126 card crops the cover at the eyes. Under 700 tall, let the card and "Who's in?" scroll away with the list and pin only Search. Give the cover a faces-first crop (`object-position: 50% 30%`).
3. **Jump in, end**: The sheet shrinks and the card drops about 15pt when the trust line leaves (`ex-cardfill` frame 6). Keep the sheet's height fixed: put "Your card for Cabin weekend" in the trust line's space, or animate the height over the same 160ms.
4. **DM + and Drippy popovers**: Their top edge cuts "this trail is 20 min from the cabin" in half. Add the sticker popover's dim behind them (white 60%), or nudge the anchor so the edge never lands on a text line.
5. **Creator's first minute**: The card's faces stack ("4 in") and the faces line under it ("Nia, Tess and Kayla are in") repeat the faces, the same fault fixed on the invite. Drop the card's faces stack here.
6. **Imani's new DM**: "No Pools together yet" shows in both the header and the intro. Keep it in the header; the intro shows only the faces and "You and Imani". Dani's request does the same ("Regular at…" in the header, "You're both regulars…" in the bar). The bar can say "Dani wants to message you."
7. **Start an open Pool / Discover**: "Plan" still shows faintly through the "‹ Discover" header. Mask the scroller under the header with the 8pt fade. Discover's Your plans line still reads "Fri 8 pm"; show the repeat glyph and "Every Fri · 8 pm".
8. **Into the Wallet (frame 3)**: The yellow card's words disappear before the moving card reaches them, leaving a blank yellow band that looks like a glitch. Hide each word only while the moving card is actually over it.

## Fix pass 1, item by item
- Landed: 1–10, 12–22, 24.
- 11: partial. The look and "Friends on Pool" landed; four rows at 664 did not.
- 23: partial. "Plan" still ghosts through the header.

## 4. Hard rules
- **Breaks**: None. 403/404 checks pass; the fail is a layout check, not a rule.
- **Near miss**: Text crossed by a shape (fix 4).
