# Round 18 · judge B

## 1. Scores
- **OPT-1 · 7 · Yes.** Instagram's inbox button and a calm Messages list. But DMs sit on Moments and Pool chats on Pools: conversations split across two tabs.
- **OPT-2 · 7.5 · Yes.** Home stays as locked except one 44 button. Every chat is in one familiar list (Messenger, Instagram). The two header buttons look alike.
- **OPT-3 · 6.5 · No.** Home gets long and its lower half fills up. Each Pool shows twice, a stranger's request sits on Home, and "what just happened" is gone.
- **NEW · 7.5 · Yes.** The card as progress works, and step 2 reads like Apple Wallet. With the keyboard up, step 1 crops the card under the header.
- **INVITE · 7 · Yes.** A calm sheet with one sun and a good trust line. But the faces show twice (the card's stack and the going row), "3 in" is out of line, and the iMessage preview is a tiny card in white.
- **JOIN · 7 · Yes.** The order is right, and the first minute is warm and asks for no money. But the card goes blank mid-fill and ends as a flat sky slab, duller than it started.
- **DM · 7.5 · Yes.** Familiar Messages parts, plain popovers, and the right new-DM and request patterns. Let down by outlined bubbles, a caption that isn't a bubble, and the context vanishing after the first sticker.

**Pick OPT-2:** one familiar place for every conversation, and Home stays as locked.

## 2. Keep or cut
- **colourdrop**: Keep. Make the drop about 20pt; it's lost over the photo.
- **facesdrop**: Keep.
- **intowallet**: Keep. Hide the text that shows through as the card passes.
- **cardfill**: Keep, with fix 5.
- **sayhi**: Keep. A first move that isn't money.
- **plusmenu**: Keep. iMessage's + with three plain rows.
- **requests**: Keep. "Anyone can message anyone" needs it.
- **dmcard**: Keep the moment, but post the Pool's card, not your covered card (fix 2).
- **often**: Keep. iOS segmented control, correct copy.

## 3. Top fixes
1. **Invite sheet and web page**: Remove the card's faces stack; the going row right under it repeats it. Left-align "3 in" with "$340".
2. **DM card**: "Jordan •• 4417" on flat sky reads as a blank slab. Post Home's front-card look at 240 wide: cover, name, "$0", faces, "4 in".
3. **Step 1 with the keyboard**: The card is cut off under the header. Below 700 tall, show the whole 240×151 card and hide the ideas.
4. **Jump in, end state**: Fade the trust line out with the buttons. Use Apple's official black "Add to Apple Wallet" badge.
5. **Card fill**: Keep "Cabin weekend" visible through the surge (fade only "$340" and the faces). Settle with one R15b tilt slosh that shows the cover for about 400ms.
6. **DM thread**: Remove the 1px ring on their bubbles (`.r18-m:not(.is-me) .r18-bub`). End the page at sky 3, not white, so the shadow alone separates them. Put the photo's caption in a bubble.
7. **New DM after the first sticker**: Keep the faces and "You and Imani" at the top of the thread (as Instagram does). Fade only the hint, the pill and the button.
8. **og image**: Make it the card edge to edge, with no words inside. At preview size they render at about 7pt.
9. **New Pool sheets**:
   - Step 3's search field has a ring; use the `search-field` shadow.
   - Rename "On Pool" to "From your Pools".
   - Move "Example" out of the header's top right, where Done usually sits (New message too).
   - Use "Color" for US users.
10. **Discover after Post**:
    - The "Posted" toast covers the title; move it above the tab bar.
    - Your plans should read "Every Fri · 8 pm" with the repeat glyph.
    - Fade "Plan" out under the header as the form scrolls.

## 4. Hard rules
- **Breaks**: None found (386/386 checks pass).
- **Near misses**:
  - Link-preview text is under 13.
  - The toast crosses the Discover title.
  - Rings on bubbles and fields come close to R13's outlined chrome.
  - One trail photo carries three mismatched captions, so the examples read as fake.
