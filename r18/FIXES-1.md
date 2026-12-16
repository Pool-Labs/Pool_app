# Round 18 · fix pass 1 (after three blind judges and a real iPhone 15 Safari check)

Judges, pass 1 (A / B / C): OPT-1 6.5/7/6 · OPT-2 7.5/7.5/7 · OPT-3 7/6.5/7.5 · NEW 8/7.5/7.5 · INVITE 7/7/7 · JOIN 7.5/7/7.5 · DM 7.5/7.5/7. Picks: A and B option 2, C option 3. Every piece kept except `dmcard` as built (A and C: cut; B: keep the moment, change the card). The real iPhone (BrowserStack, iPhone 15, iOS 17 Safari) showed step 2, the invite sheet and Nia's DM as the stills do, and the "3 in" bug below.

Do all of these, in this order. Don't change anything else. Then re-run the harness (stills, clips, strips, review assets, checks, including the new checks listed), bump everything to `?v=18b`, update STRUCTURE.md with a short "18b · fix pass 1" section at the top, commit (don't push), and reply in under 200 words.

## The Pool's card, wherever a Pool is born or shown small
1. **The DM card is the Pool's card, not yours** (all three; it showed your name and •• 4417 to Nia). In the DM after "Start Cabin weekend", post **Home's front-card look** at 240 wide (the cover above, the Pool's water band with the name, "$0", the faces stack and "2 in"), radius 22, right-aligned as your message, with "You started Cabin weekend · Nia is in" (13 ink 3) under it. It says only who started it and who's in, never a holder or card number. A tap opens the Pool. Fix the caption's people to match who was actually ticked.
2. **The creator's first minute** (`s=pool&p=mine&first=1`): the same 240 card as the first moment (centred, under "You started Cabin weekend"), then the faces line, then the invite row. It fills the empty tint with the thing you just made.
3. **Chats' Pool rows (options 2 and 3)**: the flat 44 × 28 colour bars read as chips. Use **Messages' group avatar**: two of the Pool's people as overlapping faces (30, a 2pt white ring, the second offset down-right inside the 44 slot), with the **mini Pool card** (`fill-card-mini`, 24 × 15, as is) as a badge at the slot's bottom right with a 2pt white ring. The mini card is the locked "which Pool" mark from Moments.

## The invite
4. **"3 in" is centred under "$340"**: `.r18-inv { text-align: center }` leaks into the card. Left-align the card's words as on Home (sheet, web page, og image).
5. **Faces said once**: hide the card's faces stack on the invite sheet and the web page; the going row under the card carries the faces. Keep Kayla's face at the top (Luma's inviter).
6. **The og image** (`img/og-cabin.png`, 1200 × 630): the card edge to edge, the cover filling the frame and the band at the bottom with "Cabin weekend" and "$340" big enough to read at bubble width (the name at about 72px, the amount at about 120px in the 1200 frame); no white ground, no "Kayla invited you" inside it (Messages prints the title under the image). Re-render the Messages mock's bubble from it, and fix the widow "in" in Kayla's bubble ("made us a Pool for the cabin, get in" may wrap, but never with "in" alone: use a non-breaking space before "in").

## Jump in
7. **Your card fills, and stays alive** (all three: words vanish mid-rise, and it ends as a flat sky slab duller than it started):
   - "Cabin weekend" stays visible through the whole surge (only "$340" and the faces stack fade out as the water passes them); "Pool", "Jordan" and "•• 4417" write in as the water covers their places (the locked 120ms wipe).
   - At the top, the water settles with **one R15b tilt slosh**: the level drops on one side to show the cover for about 400ms, then flows back over (the locked tilt behaviour, played once). After that the sheet's card follows the phone's tilt as the card screen's does.
8. **After joining**, the trust line ("You get your own card…") fades out with the old buttons (160ms); "Your card for Cabin weekend" and the going row are enough.

## New Pool
9. **Step 1 with the keyboard up** (the 390 × 330 view and any short visual viewport): the card's top is clipped under the header. Scale the card to fit whole (down to 200 × 126); hide the three ideas when there is no room for them above the keyboard.
10. **Step 2**:
    - "Colour" gets a 22 line glyph (a drop) like "Cover photo" and "Goal", so the three labels line up. The label reads **"Color"** (US English: Pool is US), here and in the code's strings.
    - The swatches are 40 (in 44 targets) and the chosen one's 2pt ring stays inside the 20pt page padding.
    - **The colour drop is about 20pt** (it was lost over the photo), and no sky sliver is left at the band's corner mid-bloom (clip the bloom to the band's own rounded shape).
11. **Step 3**: the card is 200 × 126 under 700 tall so four people show at 390 × 664. "Search people" uses the `search-field` look exactly (white, the hairline-soft shadow, no 1px outline). "On Pool" reads **"Friends on Pool"**.
12. **Into the Wallet**: hide the words of the cards behind the moving card while it passes over them (they show through now).
13. **"Example" in the sheet headers** sits where Done usually goes. Move it to the header's second line, centred under "New Pool" / "New message" (13 ink 3).

## DMs
14. **Their bubbles**: no 1px ring. The DM page's background ends at **sky 3** (#DDF4FF) instead of white, so white bubbles separate with the hairline-soft shadow alone (as on a Pool's tint).
15. **A new DM after the first sticker** (Imani): the two faces, "You and Imani" and "No Pools together yet" stay at the top of the thread (Instagram does this); only "Say hi with a sticker", the pill and "Start a Pool together" fade.
16. **Headers for Imani and Dani**: the second line is context, never "Example": "No Pools together yet" (Imani), "Regular at Pickup basketball" (Dani). "Example" sits once above the first message, as in Nia's DM.
17. **Long-press a bubble**: the held bubble stays sharp on its white plate (R17's focus) and the sticker pill floats **above** it, never over it; under it only when there is no room above.
18. **Drippy's popover in a DM**: "Start a Pool for this" duplicates the +. The rows are "Find a time for you two", "Find a spot near you both", "Plan something together" (each an example toast).
19. **One photo, three captions**: the trail photo is the cover, Nia's DM photo and Tess's photo moment. Keep it as the cover and in Nia's DM, with her caption "this trail is 20 min from the cabin". Tess's photo moment in the first minute uses another photo of friends together (`img/laugh.webp` or `img/peace.webp`, whichever shows no drink or logo), captioned "last year's trip".

## Options
20. **Option 1**: the Moments message button is `icon-button-soft` like Home's New Pool button (not white with a shadow).
21. **Option 3**: "See all chats" is a text button like Home's "See all" (14 body-strong ink, 44 tall, right-aligned under the last row), not a full-width pill.

## Open Pool start and Discover
22. **Weekly**: the seven weekday pills wrap onto two rows. Use one row of seven 44 circles with the day's letter (S M T W T F S, aria-labels with the full names), as iOS Clock's repeat picker; the line under it reads "Every Saturday".
23. **"Plan" reads through the header** when the form scrolls (inherited): the header takes the page colour blurred with the 8pt fade (DESIGN.md's header rule).
24. **After Post**: the "Posted · Example" toast covers Discover's title; show it just above the tab bar. Your plans' hosted row reads "You're hosting · Every Fri · 8 pm" with the iOS repeat glyph (14, ink 3) as the other repeating rows.

## New checks
- No card number or holder name anywhere in a DM or a chat.
- The invite card's words left-aligned; one faces group on the invite sheet.
- The og image: no white margin; its name text at least 60px tall in the 1200 frame.
- Jump in: "Cabin weekend" visible on every frame of the fill; the slosh shows cover pixels for 300–500ms; the trust line gone at the end.
- Step 1 at 390 × 330: the card fully inside the view. Step 3 at 390 × 664: four people rows visible.
- No ring on DM bubbles; a new DM's header context still there after the first sticker; the long-press pill above the held bubble.
- Weekly: seven circles on one row.
