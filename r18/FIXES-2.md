# Round 18 · fix pass 2, the last loop (after the second pass of the same three blind judges)

Judges, pass 2 (A / B / C): OPT-1 7/7/6.5 · OPT-2 8/8/7.5 · OPT-3 7.5/7/7.5 · NEW 8.5/8/8 · INVITE 8/8/7.5 · JOIN 8/7.5/8 · DM 8/8/7.5. All of FIXES-1 landed except item 11 (four rows at 664) and item 23 (the Start header) in part. Picks: A and B option 2, C option 3.

Do these, in order, and nothing else. Then re-run the harness (stills, clips, strips, review assets, checks; the "four people rows at 664" check must now pass), bump everything to `?v=18c`, add a short "18c · fix pass 2" section at the top of STRUCTURE.md, commit (don't push), and reply in under 150 words.

1. **Cards' words are left-aligned everywhere** (B, C): "2 in" sits under "$0" off-line on the DM card (the right-aligned message's `text-align` leaks in, as the invite's did). Reset `text-align: left` on every Pool card the round draws (`.r18-card` or whatever the shared class is), in DMs, chats, sheets and the web page.
2. **Step 3 at a view under 700 tall shows four friends and Start** (A, B, C):
   - "Who's in?" moves into the sheet header's title slot (with "Example" under it), and the 26 title is dropped at that height only;
   - the sticky card is 168 × 106, its cover cropped faces-first (`object-position: 50% 30%`, for every small card of the round);
   - "Invite with a link" moves to the end of the list, after the friends, at every height (A, C: the friends come first).
3. **Said once** (A, B, C):
   - **Imani's new DM**: "No Pools together yet" stays in the header; the intro under the faces is only "You and Imani" (and "Example" once above the first message, as now).
   - **Dani's request**: the header keeps "Regular at Pickup basketball"; the bar says only "Dani wants to message you." above Accept and Delete.
   - **The creator's first minute**: drop the separate faces line under the card; caption the card "Nia, Tess and Kayla are in" (13 ink 3), as the DM card is captioned.
4. **Start an open Pool's header** (A, B, C): "Plan" still reads through it. The header is the page colour at 93% with the blur (as the DM header), and the form fades out over the 8pt under it (DESIGN.md's header rule).
5. **Your plans on Discover** (B, C): the summary row under "Your plans" reads "Karaoke night · Every Fri · 8 pm" with the iOS repeat glyph, as in the list it opens.
6. **Into the Wallet** (A, B): the cards behind lose their words before the moving card reaches them, leaving blank slabs. While the moving card passes, dim the words under it to 25% only where it overlaps them, and bring them back as it leaves.
7. **Jump in, the end** (B): when the trust line fades, the sheet shrinks and the card drops about 15pt. Keep the sheet's height: "Your card for Cabin weekend" takes the trust line's place, and nothing above it moves.
8. **Search fields on white sheets** (C): on a white sheet ("Search people", "To: name or @username") the white field with the hairline-soft shadow nearly vanishes. On sheets, use the soft fill (#F4F6F8), no shadow, as iOS's search bar on white. On sky pages the field stays white with the shadow. Note it in STRUCTURE.md as a gate question (a `search-field` variant for sheets).
9. **The Posted toast** (A): it sits on the "Pickup basketball" row beside the sun +. Lift it 8pt clear of the tab bar's top edge and give it the float shadow.

Not doing (say so in STRUCTURE.md's doubts): a dim behind the DM's + and Drippy popovers (B's item 4; the locked `drippy-popover` has no scrim), and option 3's row line matching its card's label (A's item 3; the card shows the latest money moment, the row the latest message: both true, his call).
