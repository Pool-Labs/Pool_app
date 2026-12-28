# Round 19 · Onboarding and sign-up (19m)

Built from `BRIEF.md` (20 Dec), on the R18 final (`r18/`, 18i). `r19.js` and `r19.css` load after `r18.*`; everything is `?v=19m` (`index.html`, `j/`, `j2/`, `j3/`, the panel, the share link). R18's switches stay at their defaults (Messages sun 1 Sunlight, Hangouts, and since 19j Deposit $50; the params still work, the panel never shows them). Not committed.

## 19m · his 19l ratings (`BRIEF-19m.md`, 28 Dec; every change in `FIXES-19m.md`); everything not named stays as 19l
1. **The empty Home** (solo, no Pools; `buildEmptyHome`, `R19.eh()`):
   - It stands on the welcome's sky and water: the gradient, the welcome's fluid from 52% down, tilting. The tab bar stays.
   - The heading and the picks line sit on the sky. "Start a Pool" (the one sun) rides the water in the thumb zone, with "Join a Pool" under it.
   - **`&empty=1`** (default): the welcome's two example cards, Friday dinners in front and Cabin weekend behind, with "Example" in the header. Every 6–9s a friend's face drops into one.
   - **`&empty=2`:** your picks (up to 3, Other's words too) as small Pool cards in the Pool's colours. Tapping one opens New Pool named after it. With no picks: Dinners, Trips, Your place.
   - Both have the invite's physics: drift by weight, drag-lift-drop, a flick from the finger's speed, nudges.
   - Both stay clear: nothing ever covers the heading, the picks line or the buttons, no piece rests on another's words, and the pieces ride the swell together.
   - Reduced motion: still.
2. **Option 3 is the only default** (`OB` defaults to 3); `&ob=1|2` still work.
3. **Jump in's press ripple is cut.**
4. **Judge pass 7 (in 19m), option 1 is the pick:**
   - Lower water (64%), the cards riding it down. "Start your first Pool". "Example Pools · yours will look like this" on the water, with no header "Example".
   - Face drops at 38pt with a 12pt drop; the band rises and the amount steps +$20, then resets.
   - The back card always under the front one (`guard()` nudges, then holds). Tap a card to start one like it (`startTile`, `IDEAS19`), cards chosen from the picks (`examplePools`).
   - Option 2's tiles are sky, red and ink, with their own water band. New Pool's ideas follow the pick.

**Deep links (19m):**
- `&empty=1|2`.
- `?new=1&picks=trips,nights&empty=2`: an empty Home with picks, no sign-up.

**Checks (19m, after judge pass 7): 2386 of 2386 pass** (`/home/claude/judge/r19/checks.json`), R19's own plus all of R18's as regression, at 390 × 844 and 664. The quick kind is `python3 r19/tools/judge.py m19`; a full `checks` run includes it.

**The harness (19m):**
- The Before stills come from 19l (`/tmp/r19l-wt`).
- The new states: `home-empty1`, `home-empty1-drag`, `home-empty2`, `home-empty2-nopicks` and `home-empty2-tap`, each also at 664.
- The new clips: `empty1`, `empty2`, `kfacedrops`, `ktiles` and `noripple`. 19l's `kripple-19l` is kept for the panel.
- `EhS` measures every frame (`EHCLEAR` for the words and buttons, `EHWORDS` for each other's words). `EHGEO` checks the geometry.

## 19l · his 19k ratings (`BRIEF-19l.md`, 27 Dec; every change in `FIXES-19l.md`); everything not named stays as 19k
1. **The invite you play with** (`buildPile`, `R19.pile()`):
   - **Tilt:** each piece drifts downhill up to 10pt at its own rate (print, note, sticker, card), with a tick at the midpoint; the pile's water sloshes to the low side.
   - **Drag:** the print, the sticker and the card lift (1.04, a deeper shadow, a tap), follow with a lag and lean up to 6°. On release they drop with a splash ring, the quiet splash sound, `hap('drop')` and a 2pt bob.
   - **Flick:** a flick skims, bounces off the screen's edge and comes back. The card stays in the pile's area and springs home (240ms). A landing piece nudges another (a tick).
   - **Tap and press:** tapping Kayla's sticker makes her wave, and her note pops (a double tap). Jump in's press-down sends a ripple across the water.
   - **Not added:** no shake (why: FIXES-19l).
   - **Reduced motion:** drag only.
2. **The ask:**
   - A sixth row, "Other": a pencil icon, an inline field of 40 characters, and what you type becomes its label.
   - **Home, solo** (and `&ask=0`): "Start a Pool", with a quiet "Join a Pool" under it.
   - **The Join sheet:** Paste an invite link (the example link, then Kayla's invite), Scan a code (an example camera, then her invite), and "Or send your @ to a friend…" with a share button. Behind it and the Scan sheet, the page steps back on R16's neutral backdrop with Home's sun still in its slot (`joinBack()`).
3. **Wallet first:**
   - "Your card is ready" says "Add it to Apple Wallet to start using it."
   - Until the card is in Wallet, the card screen's line reads "Add it to Apple Wallet to start using it. There it shows our card partner's design for now." and Home's card row ends "· add to Apple Wallet". Freeze works.
   - **Android** (`&os=android`): Google's black "Add to Google Wallet" pill (its glyph a stand-in), plus Samsung's "Add to Samsung Wallet" badge (a stand-in) with `&oem=samsung`. The partner's app link is drawn as three example screens (`&wstep=gpart|gadd|gdone`).
4. **Quiet notifications cut:** nothing at the join; the soft ask is 19i's (Turn on / Not now), then the system prompt.

5. **Judge pass 6 (in 19l):**
   - Pieces never rest on the card's words: a print tucks back under the card, the sticker slides clear.
   - A daylight print (`img/print-jam.webp`).
   - On Android, the partner line sits under the sub, Samsung's badge is a stand-in under `&oem=samsung`, and the card screen's line is 14 ink 2 regular.
   - The empty Home's sun sits 60% down again (19c's `placeSlot`).
   - Join's paste and scan open Kayla's full-screen invite (`joinInvite()`, `U.joining`: Jump in is the cannonball, Not now goes Home).
   - The scan stand-in is a real-looking QR.
   - The wave is bigger (10pt, 1.12, ±8°), and the ripple is R17's ring out to both walls in about 400ms.

**Deep links (19l):**
- `&os=android` (`&oem=samsung`) and `&wstep=gpart|gadd|gdone`.
- The Join sheet: Home's "Join a Pool" on a new person's empty Home (`?new=1`), after the ask (`?s=signup&at=ask`, then Continue) or with `&ask=0`.
- Other: the ask's sixth row.

**Checks (19l, after judge pass 6): 2314 of 2314 pass** (`/home/claude/judge/r19/checks.json`), R19's own plus all of R18's as regression, at 390 × 844 and 664. `python3 r19/tools/judge.py l19` runs only the 19l checks (pile play, Other, Join, Wallet, Android); a full `checks` run includes them.

**The harness (19l):**
- The Before stills come from 19k (8c6af38, unpacked at `/tmp/r19k-wt`).
- The new states: `invite-drag` (the sticker held mid-drag), `ask-other`, `join`, `join-scan`, `home-card-wallet`, `android-ready`, `android-card` and `android-gpart|gadd|gdone`, each also at 664.
- The new clips: `invite3`, `join`, `android`, and the keep-or-cut crops `kdrift`, `ktoss`, `kwave`, `kripple`.
- `CoverS` measures, every frame, how close each resting piece above the card comes to the card's words (`COVERJS`, box to box at the card's angle).

## 19k · fix pass 5 (`FIXES-19k.md`, judge pass 5 on 19j: INVITE 7/6.5/7, ASK 8/7.5/7, TEAM 7.5/7.5/8, WALLET 8/8/8; not judged again); everything not named stays as 19j
1. **The Pool team's face** is Pool's wordmark tile (sky 2, "Pool" in Titan One), never Drippy: the chat's header, the pinned Messages row, You's row. `r19/img/team.webp` and `r19/img/hussam.webp` are swap-in points, used once they exist. Hussam's "H" is ink on white with a hairline.
2. **The invite pile:** three pieces and her note: the card (its name and most of its photo showing), one print (the flash photo, behind the card at its top left), Kayla's re-cut round sticker, and her note above-left of it. The card sits so "$340" and "3 in" clear the water by 10pt or more; the pile's water is calmer and stays level on tilt (swell under the card ≤ 4pt).
3. **The Messages sun's badge:** flat #FF3B30, its centre on the rim at 45°, a 2pt ring in Moments' own colour there (a cut-out); the highlight (14 × 6.5) stops at the badge's edge.
4. **The team reply:** Sam ("Sam · Pool team", her own face from the Jam night photo), a verified tick after each team name, the reply answers the question.
5. **The ask:** rows on the sky with line-tint hairlines, no "Example".
6. **The Wallet step:** "In Wallet, your card shows our card partner's design for now." under Apple's button; "Your card is ready" right under the card, Show card details under its line.
7. **The empty Home:** the slot right under "Pools".
8. **The soft ask:** its line under the title, before the notifications.
9. **The card face:** "Pool" steps down to 16 when it would sit closer than 16pt to the Pool's name (option 3's card at 664).

**Checks (19k): 2199 of 2199 pass** (`/home/claude/judge/r19/checks.json`), R19's own plus all of R18's as regression, at 390 × 844 and 664.

**The harness (19k):** probe 404s (`r18/img/og-cabin*.mp4`, `r19/img/team.webp`, `hussam.webp`) aren't console errors; the pile's checks (three pieces, the name and half the photo showing, the 18 frames with the words ≥ 6pt above the water and the swell ≤ 4pt, the arrival, the sticker's round edge), the badge (flat red, on the rim at 45°, ≤ a quarter of the ball, the ring within ΔE00 3 of the page), the highlight never under the badge, the team's tile, monogram, tick and reply, the ask on the sky, the Wallet line and the title under the card, the slot under "Pools", the soft ask's order, "Pool" ≥ 16pt from the name.

## 19j · his 18g and R19 ratings (`BRIEF-19j.md`, 25 Dec; every change in `FIXES-19j.md`); everything not named stays as 19i
1. **The Messages sun, crisp:** a flat top-to-bottom gloss in sun tones, one hard-edged 16 × 7 reflection inside a clip the ball's shape, its tilt clamped exactly inside the rim (r19's `r18.css`, `r18.js`).
2. **Deposit:** `MINEW` defaults to `deposit` ("Deposit $50" on the offer, its sheet and the trust flow's add); `&mine=add` gives back "Add my $50". **Open for R20:** the app's + ("Add") and the moments ("Kayla added $40", "You added $50") still say add; whether they follow Deposit is his call.
3. **The ask:** "What do you share money for?" (`&ask=1`; `&ask=0` skips it) replaces the first-Pool question, `PRE`, the pre-filled New Pool and Just looking. Home's slot line comes from the picks (`U.share`), its sun "Start a Pool" opens New Pool blank. You (on your own) has "What you share money for".
4. **The invite:** `&inv=2` (default) is the pile (her card −4°, two prints, her face as a die-cut sticker, her words), riding the water with its own bobs; `&inv=1` is 19i's single card. (19l: the quiet notifications from the join were cut; the soft ask is 19i's again.)
5. **Message the founder:** on every trust screen (quiet; the closer look's sun is "Got it"). It opens the Pool team chat (`openTeam()`): Hussam's hello, your message, typing, Dani's example reply. Also from You ("Chat with the Pool team") and pinned at the top of Messages. Mia is gone.
6. **Option 3's "Your card is ready":** Apple's Add to Apple Wallet is the dock's main action (no Continue until added), "Not now" goes to the bank; back from the Wallet flow lands on this step with "Added to Apple Wallet" and Continue.
7. **The link preview** in the in-app Messages mock plays `r18/img/og-cabin*.mp4` when it exists (the png when `&still=1` or reduced motion); `j/`, `j2/`, `j3/` carry `og:video`.

**Notifications (19l):** nothing at the join; after the first moment, 19i's soft ask (Turn on / Not now), then the system prompt.

**New deep links (19j):** `&ask=0` (no ask), `&picks=trips,home,nights,clubs,family` (the picks), `&inv=1` (19i's invite card), `&mine=add` (18g's words), `?s=signup&at=ask`, `&r19=team` (the team chat, typed and sent; `&r19=person` opens it), `&r19=ready` (option 3's ready step through the Wallet flow and Continue), `?s=inbox` (Messages, with the pinned Pool team).

**Calls I made (19j):**
- The pile's card hides its name (the headline says it; a print crosses its name line), so the card shows its photo, $340 and "3 in".
- The prints are Golden hour (`r18laugh`) and Couch day (`r18peace`) from the Cabin weekend set; the cover (`r18trail`) is never used.
- Kayla's sticker (`img/stk-kayla.png`) is cut from `laugh.webp`, where her face meets the frame's edge, so the die-cut follows an oval on that side.
- The order on arrival: card, prints, her words, then the sticker slaps last (the brief's order puts the sticker last; her words come before it).
- Dani's face is 19i's Mia photo (`img/mia.webp`), not `go-dani.webp`, which is R18's "Dani from Pickup basketball" in Messages' requests. The name Dani still matches that requester (the brief's name); a different name would avoid it.
- "Chat with the Pool team" and "What you share money for" are rows on a new person's You (the 19b path page); R16's full You is unchanged (the R18 regression covers it).
- On the ready step, "Not now" and "Message the founder" share one row under Apple's button, both quiet at 14.
- Option 1's trust screens sit in the sign-up layer, so the founder sheet opens over it the same way.

## 19h · fix pass 4 (`FIXES-4.md`, judge pass 4 on 19g); everything not named stays as 19g. Both looks (`&art=partner`) and all three options stay
1. **The digit fields** are flat bands of the card's water colour (a lighter tint of it, so they read without a ring), radius 8, no ring. "Expires" and "CVV" (13) sit above those two values, and the number has no label. The board's label shows only with `&review=1`; the panel carries the same note.
2. **Your name** moves to its own line above the number while the details show, so the bottom row is only the expiry and CVV. Pool's water rises to just above the name so all four lines sit in it, and the Pool's name and wordmark stay on the photo. It's whole at 844 and 664 (no "Jor…").
3. **R15's "Pool" wordmark** (Titan One 20, white, top right) is on every Pool face: the card sheet, option 3, and small on the tiny cards (the 56pt row, Home's strip).
4. **Option 3**: Show card details and Add to Apple Wallet moved to "Your card is ready", under the card, with Continue as the one sun. The linked step does one job: the card, the bank's drop into its water, the title and Continue.
5. **The card screen: the fallback.** R15's own screen is built for Friday dinners (its photo, balance, six cardholders, spends and its frozen-water engine), so routing a new person's Cabin weekend card there would show another Pool's data or mean reworking `r15.js`, which the R18 regression covers. Instead the card sheet takes R15's locked layout:
   - the top row: close, "Card", and Details and Freeze at the right (R15's labelled round controls);
   - one card (350, Pool's face), its line ("Works once your $50 clears · Wed, Dec 30") and "Your card for Cabin weekend · Example";
   - Add to Apple Wallet while the card isn't in Wallet ("In Apple Wallet" once added);
   - the sun "Tap to pay".
   Details asks Face ID first (in the prototype a 0.6s scrim with the glyph over the card), then the three fields wipe in (0.28s). Freeze frosts the card and the sun reads "Unfreeze to pay". Home's strip and the Pool page's card button open it.
6. **Small print**: while details show, only "Secured by our card partner" and the Wallet line sit under the card (the card's line and the example line step aside).
7. **The partner fallback's "Card partner" mark** is plain 13 text in white at 60%, with no pill and no ring.

## 19g · Pool draws its own card; the card partner fills in only the digits (`CARD.md` and its addendum); everything not named stays as 19f
The partner's Secure Elements put each card field (number, expiry, CVV) in its own small sandboxed frame inside Pool's layout, with no PCI scope for Pool. So Pool draws the card and only the digits are the partner's.
1. **The card face is Pool's own**, everywhere in the app: R15's locked look, `R18.Card` (the Pool's photo above, its water below, the Pool's name, "Pool", your name and "•• 4417"; the amount and faces hidden). The 19d iPhone structure is back on it (it clips at its root and on each layer, no blend layer, nothing transformed; R16's cover is an overlay beside it). No partner frame and no "Card partner" mark.
2. **Show card details** is a quiet control under the card. It fills three fields in place on the face: the number in 4 groups, the expiry and the CVV. Each is its own small box on a flat band of the card's water colour, in Figtree in the card's word colour, drawn where the partner's frames go. While they show, two lines sit under the card: "Secured by our card partner" and the board's label, "Example · these three fields are the card partner's secure frames". "Hide details" masks them again, and they hide by themselves after 60s. There's no copy button. The fields are added to the page only while shown, so no number is ever drawn anywhere else.
3. **Option 3** peels R16's white cover to show Pool's own card for Cabin weekend, your name on it. While covered, the sheet holds sky 2 behind it again (19b/19d) and eases to sky 3 as it peels. The title is "Getting your card" (with "Getting your card…" under the card for 0.7s) until the cover is off, then "Your card is ready". The 56pt row (bank, handoff, account, add) is in Pool's card style: a tiny Pool card, "Your card •• 4417", then "Add money to start spending" or, on the add step, "works Wed, Dec 30". On linked, the bank's drop falls from under its initials into the card's own water and arrives as the lighter on-its-way band (sky 2 over the settled water, the Pool page's band).
4. **Add to Apple Wallet** is Apple's black button under the card (inside no partner frame), with one line under it: "In Wallet, your card shows our card partner's design for now."
5. **Options 1 and 2**: Home's "Your card" strip is the Pool's sky with a tiny Pool card ("Your card •• 4417 · works Wed, Dec 30"). Tapping it, or the Pool page's card button, opens the card sheet: "Your card for Cabin weekend", the works line, Pool's card, Show card details, Add to Apple Wallet. `&r19=cardsheet` opens it.
6. **The check's fallback widget** (`&idv=widget`) keeps its white partner frame: it's their check, not the card.
7. **`&art=partner`** (the addendum: the partner's plan says launch cards use its standard design, and a face showing Pool's brand goes through bank and network review): the 19f face everywhere, the partner's standard ink card (its "Card partner" mark) in Pool's sky frame with the frame's water on option 3. The digit fields, Show card details, Wallet and option 3's flow are the same; only the face changes.
8. **Harness**: new checks for both modes: the card's structure on six steps at 844 and 664, option 3's frame/row states on eight steps at both heights, the drop and the band, Show/Hide/60s, the fields' contrast and font, the number only inside its box, the Wallet button under the card, and every card surface in both modes with at most one sun. New stills: `r19-home-card-details`, `r19-t3-ready-details` (19h; was `-linked-details`), `r19-art-t3-why`, `r19-art-t3-check-ok`, `r19-art-t3-ready-details`, `r19-art-home-card-details` (and 664s of the first two).

## 19f · fix pass 3 (`FIXES-3.md`, judge pass 3 on 19e); everything not named stays as 19e
All three options stay. Option 3 gets its best version so it can be compared fairly.
1. **The partner's frames are white** with a 1px ink 14% hairline (no beige): their check (`&idv=widget`, the placeholder inside in a neutral grey, #E9EBEE), the 56pt row, the card sheet. "Secured by our card partner" shows only on a frame that holds their card or check, never around Pool's cover.
2. **Option 3's best version.** The cover is R16's locked white peel cover again (your name writing on, "Your card for Cabin weekend" under it). Around the partner's card Pool draws its own frame in the Pool's sky (#86CBEB) with a thin band of the Pool's water at its foot (a live KT.Fluid, behind the card: Pool never draws over their card). While covered, the partner's card under the cover is hidden, so the cover sits on the Pool's sky with no dark rim. Before and during the peel the title is "Getting your card · From our card partner."; "Your card is ready" comes once the cover is off. The full frame shows on the confirm steps (covered), "Your card is ready" and the linked step; on the bank, handoff, account and add steps it shrinks to a 56pt white row, "Your card •• 4417 · Secured by our card partner". The sheet is flat sky 3 (the sky-2 hold behind the covered card is gone; the cover now sits on the frame's sky). Home's option-3 strip before the check ("Your card · Ready after the check · Get your card") is in the same Pool's sky, ink words, no photo.
3. **Water on its way**: the settled water keeps its own colour in both states. Only the incoming band is lighter (sky 2, a new `o.band` mode in `r14.js`'s draw, used only by a new person's Pool page), and as the money clears the band fades into the same water.
4. **"$0 to spend now" is gone.** The card row says why: "Works once your $50 clears · Wed, Dec 30" (the card sheet, the Pool page's card button's label); Home's strip is one line, "Your card •• 4417 · works Wed, Dec 30"; settled, "$50 to spend". The tile keeps "+$50 on its way".
5. **The ready date** is 5 business days, skipping weekends and Dec 25 / Jan 1: from Tue Dec 22 it's Wed, Dec 30. "Money from your bank takes 5 business days to clear. Everyone in the Pool sees your add right away." `&hold=cal` switches everything to 5 calendar days (Sun, Dec 27) for when the partner confirms.
6. **Timing in one voice**: the check is "Usually right away" everywhere; the why's intro says "A minute or two in all".
7. **Mismatch**: until an edit, the sun reads "Fix my address" ("Fix my name") and opens the field with the address kept (focused, the caret at its end, so a first keystroke never clears it). Then it reads "Check again", which lights only for a whole address (street, city, state, ZIP; a first and last name), never after one character.
8. **The 5-day explainer** sits straight under the "ready to spend" line, above Add automatically, in view above the dock at 844 and 664 with the switch on or off. "The day before" and "Stop any time" are one row: "We'll remind you. Stop any time in settings".
9. **Option 3, linked**: no water at the sheet's foot any more (nothing near Talk to a person). The bank's drop starts under its initials in the header and falls a short way (about 180pt) into the frame's own water.
10. **The card's mark** is a small labelled wordmark placeholder ("Card partner"); Home's strip has no mark.
11. **Options 1 and 2 reach the component**: tapping Home's "Your card" strip (or, for a new person, the Pool page's card button) opens a sheet, "Your card for Cabin weekend" with its row, then the partner's white frame: their card, Show card details and Add to Apple Wallet inside it, "Secured by our card partner".
12. **"Example" once** in the new Home's top row (pending, settled and new). The welcome's two cards are centred (the back card sits straight up behind the front one; tilting still slides it out a little).
13. **Harness**: `r19-t1|t2|t3-check` are now "Checking…", shot 400ms after Confirm; new stills `r19-t*-mismatch-fixed`, `r19-home-card`, `r19-home-card-settled`, `r19-t2-add-cal`; the 664 set adds check, account, add-on, mismatch-edit and home-card; new checks for 1–12.

## 19e · fitted to our card partner's rules (`FLUZ.md` sections 1–6; 7–8 are build work); everything not named stays as 19d
All three options and every 19d lock stay. The partner is never named on a screen ("our card partner").
1. **One sign-up.** The name screen says "First and last, as on your ID. It goes on your card." A new screen after the name, **What's your email?** ("Receipts and card updates go here.", `type=email` with iOS AutoFill), so the invited path is now the invite plus seven screens (phone, code, name, email, face, @, birthday). Under the birthday's Continue, one line: "Continuing creates your Pool account and your wallet with our card partner. Terms · Privacy" (hidden under 18). No fee anywhere.
2. **The ID check.** The why rows: "Confirm your details · We fill them in from sign-up", "The check · Usually right away", "Link a bank account in your name · You sign in at your bank". **Confirm your details**: the home address is the only thing typed (first, with the autocomplete); name, birthday, phone and email come filled in, each with Edit; no SSN; the sun is Confirm. The check takes about a second ("Usually takes a second."). New pages:
   - `&idv=mismatch` (`&miss=name` for the name): "We couldn't match your address", what was sent with Edit, "Check it matches your bank statement, or try another way", then **Other ways to check**: Add your Social Security number, Scan your ID, Check with our card partner. "Check again" turns on after an edit; Talk to a person stays.
   - `&idv=ssn`: all 9 digits, masked as 9 dots, the eye shows 123-45-6789; "Used once for this check. Never shown in Pool."
   - `&idv=scan` (ID photo, selfie, Checking your photos) is now reached from the mismatch page; `&idv=review` stays.
   - `&idv=widget`: Pool's sheet around a bordered partner area ("Secured by our card partner · Example"), a neutral placeholder of their check in their own warm neutral look (#ECE7E0, no sky, no sun).
3. **Cards.** A card exists only once you're checked and in a Pool. Home's "Your card •• 4417" strip appears then (option 1 after the check at the door, option 2 after the first add's check); option 3 shows the cover strip ("Ready after the check") before that. The card face is the partner's standard design: ink, a generic mark, "Example · partner's standard design". No Pool card art, and nothing says ATM or cash.
4. **Option 3's card lives in the partner's secure frame** ("Secured by our card partner", the warm neutral). Show card details and Add to Apple Wallet are only inside it; Pool's own black Wallet button is gone. Pool never draws a card number (only "•• 4417" in Pool's own rows). The cover is the Pool's photo with "Your card for Cabin weekend" and your name writing on as you confirm it. After the check: "Getting your card · From our card partner", a short loading state on the frame ("Loading your card…", 0.7s), then the peel. On the linked page the bank's drop falls into the Pool's water at the foot of the sheet.
5. **Adding money.** The bank step is "Link a bank account in your name" ("Bank accounts only. You'll sign in at your bank, not here."); the manual route "Takes 1–2 business days to confirm". "1–3 business days" is gone everywhere. The add: "From Example Bank •• 4321 · ready to spend Sun, Dec 27" (the device's date + 5 days); the timeline "Today · $50 leaves your bank", "Sun, Dec 27 · Ready to spend"; with Add automatically on, "Every Friday · $20 leaves your bank, ready 5 days later" (then the day before, stop any time); once, under it: "Money from your bank takes 5 days to clear. Everyone in the Pool sees your add right away."
   **Money on its way** (`&pend=1`; `&settle=1` settled; `&r19=settle` plays it): the Pool page's big number is what's ready ($340) with "+$50 on its way · ready Sun" under it, and R14's lighter layer on top of the water. When it clears, the layer merges into the water with a soft drop sound and a light tick, and the number becomes $390. Home's tile says "+$50 on its way" and your card's row "$0 to spend now · $50 ready Sun, Dec 27"; the moment on the Pool page says "You added $50 · ready to spend Sun"; in Moments your row reads "Cabin weekend · ready to spend Sun" in place of "Just now".
6. **Option 3 after the peel**: "Your card is ready." / "Add money to start spending." Nothing says "ready to spend" before the money clears.
7. **Panel and harness**: `?v=19e`; new panel steps (email; the mismatch page, SSN, the partner's check; money on its way on the Pool page, Home and settled) and two new "See it" plays ("When the details don't match", "Money on its way, then settled"). The harness clock is now pinned to Tue 22 Dec 2026, 10:00 Central, so the dates read true (Playwright's Python clock takes seconds; before, the pages ran in the year 58943).

## 19d · the iPhone 15 ghost (iOS 17 Safari only; Chromium was clean)
On option 3's covered card, Safari painted a piece of the card's under-layer (its water and "Jo…") about 45pt to the left of the card, outside its rounded edge, and a faint ring above it. The pieces Safari misplaced were exactly the card's clipped layers (the water canvas and the holder's write-on words). This is the R15 lesson: Safari stops honouring a card's radius clip once filtered or transformed layers share its stacking context. Here the R16 cover (two `drop-shadow` filters and the flap's matrix transform) was a child of the R18 card.
- **The cover is now an overlay beside the card**, in the host `#r19cw`, not inside `.r18-card`. The float shadow moves to the host, and the peel and the bank's drop play the same.
- **The card clips at its root**: `clip-path: inset(0 round 22px)`, `contain: paint`, `overflow: hidden` and `isolation: isolate`. Every painted layer (bg, photo, water, fx, the words layer, the edge, the inner row) has its own `inset(0 round …)` clip.
- The multiply blend layer (at opacity 0 here anyway) is removed, and no layer carries a transform.
- **While covered**, the card's words, faces and fx canvas are hidden. Only the rim and the turned-up corner show, which is all that showed before. They come back as the peel starts.
- The same card is used on every option-3 step (why, details, check, verified, bank, handoff, account, linked, add). A new check runs on six of them at 844 and 664. Home's "Your card" strip (19b) is a plain block with no card layers, so nothing needed changing there.
- Not reproducible here: no WebKit engine is reachable from this sandbox, so the fix is checked in Chromium (unchanged look, the new structural checks) and needs the real iPhone to confirm.

## 19c · fix pass 2 (`FIXES-2.md`, judge pass 2 and the iPhone 15); everything not named stays as 19b
1. **Welcome cards**: two, not three. Friday dinners (red) in front rides the water (its bottom about 9pt under the mean surface). Cabin weekend sits behind it, 86% of its width, its right edge on the front card's (so it reads further back, up and to the right). It sits up by its amount's foot plus 12pt, so its name and "$340" read whole; its faces and "3 in" (behind the front card) are hidden so nothing reads cut. Apartment 4B is gone. The swell is lower (2.6, from 3.6) and the roll is capped at 3°. The check samples 18 frames of the motion: water never reaches a word, a face or "3 in", the swell under the stack stays under 8pt, and the back card's words stay whole (by hit-testing every corner).
2. **Welcome water**: Get started is fixed low in the thumb zone, where it was: its top at 681 at 844, 540 at 664. The waterline sits 96pt above it (64 on a short screen, less if the words need room). The stack rides that line and the words come down to meet the stack, never leaving more than about 116pt under the logo. At 844 the bands are about 90 (logo to headline), 46 (the words to the stack) and 96 (the water above Get started).
3. **Option 3, "You're verified"**: the subline, left-aligned under the title, is "It's really you. Next, your bank." The lone centred line is gone. The sun Continue sits low like every step (off while checking, on once verified) and goes to the bank; Talk to a person stays under it. Option 3 no longer moves on by itself; options 1 and 2 still do, with the circle check.
4. **Empty Home**: the slot is anchored low, so the New Pool sun's centre is about 60% down (about 500 at 844, about 390 at 664), at least 24pt clear of the tab bar. The invited variant sits in the same place.
5. **Invite welcome**: the card's face stack is hidden on this screen only. The going row says who's in; Kayla's face says who invited you.
6. **Faces**: the selfie, the camera and the picker's first photo use `img/you-face.webp`, re-cut tight from the repo's `peace.webp`: one front-facing face, eyes to camera, nobody else. It is the same person as `you.webp`, at 280px. Mia is `img/mia.webp`, a front-facing crop of `img/r8/trail.webp` (168px).
7. **The question**: the six answers are list rows on the sky with line-tint hairlines between them (iOS's list). The icon circles are white; there are no white boxes. The same 60pt target and the same tap haptic.
8. **New Pool ideas**: three other ideas for each kind, never the pre-filled name:
   - a trip: Beach house, Spring trip, Lake days
   - roommates: Our place, House stuff, Move-in day
   - nights out: Karaoke night, Game nights, Taco Tuesdays
   - a gift: Coach's gift, Graduation gift, Wedding gift
   - an event: Birthday party, Tailgate, Spring formal
9. **Option 3 at 390 × 664**: Continue already shows without scrolling on the details and bank steps (dock top 540 of 664), so the card keeps its size (200 × 126). A check now asserts this. The SSN field and the bank list's manual route scroll under the dock (see doubts).
10. **Harness**:
    - The code stills (`r19-code`, `kb-r19-code`, `s664-code`) are now shot as the autofill lands (`lead19()`), and a check asserts they show the code screen.
    - The sign-up clip starts on the welcome.
    - `r19-jump` is R18f's filled crown. The splash code is identical to `r18/r18.js`, and the frame matches R18's own `after-jump-3`. A check reads the crown's peak (50–70pt) on the cannonball after sign-up.

## 19b · fix pass 1 (`FIXES-1.md`, from the three judges); everything not named stays as 19a
1. **New Pool after the question**: the pre-filled name is real text in the field, selected (typing replaces it), so the card reads "Cabin weekend" and Next is live; the placeholder is "Pool name" again. Step 2 shows the suggested goal (trip $1,200, gift $150, event $600).
2. **The welcome's cards ride the water**: every card's bottom sits 9pt under the surface (the fan's foot at `--sea − 9`), it bobs with the mean surface under it and rolls with its slope, clamped at 4° (no fixed tilts, no card floating above the water); "3 in", the faces and every word stay above the line. The stack sits about 40pt under the words: the water's height follows (28–42% of the screen) and past that the words come down to meet it (at most 96pt). **Friday dinners (red) in front**, Apartment 4B (ink) and Cabin weekend (sky) behind, kept inside the screen; every visible edge passes ΔE00 ≥ 12.
3. **Back to the add**: with Add automatically off only "Today · $50 from your bank, on its way" shows; turning it on slides in Every Friday $20, the day before, Stop any time (240ms; the rows are hidden from assistive tech while collapsed). The trust sheet's switch is R18's; r19 follows its flip from R18's log.
4. **Option 2's header** is one line: the sheet's close at the left (back once you've moved on), "Before your first add", "Example" at the right; the thin bar under it has no labels (its steps are in its accessible name). Option 3 shares the line ("Your card for Cabin weekend") above the card.
5. **The why screen**: three plain rows, no numbers, each with one line: Your details (legal name, birthday, address, last 4 of your SSN) · The check (usually under a minute) · Your bank (you sign in there). "The check" everywhere: "Ready after the check", "Your card · after the check".
6. **Talk to a person**: the X at the left (white, the hairline shadow, no ring; focus goes to Mia's name), "Example" on the header line at the right; Mia's face (56), "Mia from Pool" and "Usually replies in a few minutes" centred under it, 12pt+ clear of the X.
7. **Camera and selfie**: light, never dark. The camera is a sky-3 page with the viewfinder in sky 2 like the ID frame, your face in a 140 circle, the shutter low and centred. The face is `img/you-face.webp`, a 240px crop of the repo's `peace.webp` (the same person as `you.webp`), so the 120–140pt circles are about 2×; it is the camera's photo and the picker's first. "Example ID", not caps.
8. **Option 3**: no bank pill on the card. On the linked step the bank's row takes the header line ("EB Example Bank •• 4321", the title fading out), a drop forms under the row's right end and falls through the photo into the card's water (R13's teardrop; the water rises 6pt), then the title comes back. "You're verified" has no circle: the peel is the success, "It's really you." under the words. Linked has no tick circle; "It opens nothing in this prototype" is gone (Apple Wallet still toasts "Example").
9. **Option 3's Home**: no card without a Pool. In a Pool, "Your card" is a back card in the Wallet whose top strip (58pt) shows in the Pool's sky (#5FAFD7 → #6DB9DE), "Your card · Ready after the check" and a quiet "Get your card" (text, 44 tall); no white slab, no pill. The 340pt sky-2 hold and the ink hint from 19a are gone.
10. **The empty Home (all options)**: "Your first Pool goes here", one line and the New Pool sun sit inside a card-shaped sky-2 slot (350:221, a 1px line inset) where the first card will land; the page eases to sky 3 by 76pt so the slot reads. The 19a dock above the tab bar is gone.
11. **The invited path**: the invite welcome is the yes: the going row (three faces, "Kayla, Tess and Jules are in · Example"), the plan line ("$50 each to start · then $20 every week, if you opt in"), the trust line, Jump in. After the birthday (option 1: after "is linked"), **Continue plays the cannonball straight into her Pool** (R18e's Jump in, now `R18.jumpIn(btn, { close })`, leaving from that screen's button while the sign-up fades and the Pool rises behind); no second invite sheet. Reduced motion: the crossfade. The tab bar returns only on a tab's root screen. The invited clip starts on the welcome.
12. **You**: the locked R16 path (DESIGN.md's `path-node`): step 1 at the bottom, rows reading upward; reached 28 ink with a white check, the next a 44 ring (3pt ink), ahead 28 outlines; the line ink where reached. The water (sky 2 deepening) fills from the bottom to the gutter under the next step and reaches the page's bottom; no icons; the drop is motion only (it falls from the next ring into the water when You opens). On your own: On Pool · Done, Start your first Pool · Next, Your first moment, A week together (1 of 4). Invited: On Pool, Jumped in (Done), Say hi (Next), Your first moment, A week together (2 of 5).
13. **Small fixes**: the code's digits at 26 (Figtree 600, tabular); the face's bead is 20pt (R13's teardrop, R = 10); the `t1`/`t2` "Checking…" stills are shot mid-check (1s in).
14. **Panel, harness, checks**: `?v=19b`, the panel's steps and keeps reworded (the invite steps: the welcome, the cannonball, the soft ask, You); new stills `r19-jump`, `r19-jumped`, `r19-t2-add-on`, `r19-t3-add-on`; new checks for the pre-fill's real value, the welcome's riding (dip, roll, words above the line, sampled over 2.4s, and at 664), the collapsed timeline and its slide-in, no bank name on any card, no card on Home without a Pool, New Pool's slot, the path order and its nodes and water, the one-line headers, the person sheet, the light camera and selfie, the why rows, "The check", the cannonball after the birthday.

**The one choice, `?ob=1|2|3` (default 2), when the trust moment happens:**
- **1 · At the door** (Cash App, Chime): sign-up runs straight on into the trust steps (why · your details · the check · your bank), full screens in the same stack, then the destination. An invited friend does the same before the invite sheet.
- **2 · At the first add** (Partiful): sign-up ends after the one question (or the birthday, invited). The first time money is added (Add my $50 after jumping in, the + at its Review, New Pool's own start amount at Start), one tall sky sheet over whatever you were doing: "Before your first add" with a thin three-step bar (Your details · The check · Your bank), ending on the add with the amount kept.
- **3 · With your card** (Pool's own): the same trigger; the sheet's header is your card for that Pool under the locked R16 peel cover. Your name writes onto the cover as you type the legal name; the check passing peels it (the R16 peel and its crescendo, 0.62s drawn + 0.42s away, under 1.2s) and the peel is the success; on the linked screen the bank's row takes the header line and a drop falls from it into the card's water, which rises a little; "Add to Apple Wallet" and Continue to the add. A new person in a Pool sees "Your card" as a back-card strip in the Wallet with a quiet "Get your card" (the same sheet).

## Screens: one job, the step in the loop, the eye path
The signature action is an add or a spend the group sees (cue → action → outcome → learning). Sign-up is before the loop; the trust moment is the gate in front of the first action.

| Screen | Its one job | Loop step | Eye path (1 · 2 · 3) |
|---|---|---|---|
| Welcome (`?s=welcome`) | Say what Pool is and start | Before the loop (shows the outcome: Pools full of friends) | Headline · the cards riding the water · Get started |
| Welcome as Kayla's invite (`&path=invited`) | The yes: who invited you to what, who's in, the plan | Cue (a friend's Pool) | "Kayla invited you to Cabin weekend" · the going row and the plan · Jump in |
| What's your number? | Get a number to text | Before the loop | Title · +1 and the field · Send code |
| Enter the code | Prove the number (iOS fills it in) | Before the loop | Title · six boxes filling · (moves on) |
| What's your name? | So friends know it's you; as on your ID (it goes on your card) | Before the loop | Title · First · Last |
| What's your email? (19e) | Receipts and card updates | Before the loop | Title · the field (AutoFill) · Continue |
| Add your face | Put your face on your moments and card | Before the loop (the drop is the first taste of the outcome) | The 120 circle · Take a photo · Choose from photos |
| Pick your @ | Be findable | Before the loop | Title · the @ and its tick · Continue |
| When's your birthday? | 18+; the line that this creates your account and your wallet | Before the loop | Title · the wheel · Continue (the consent line under it) |
| What's your first Pool for? | Choose the next screen | Cue (it opens New Pool already filled in) | Title · the six rows |
| Home + New Pool, filled in | Start the first Pool | Action (start), the group joins next | The card with the name · the name, selected · Next |
| Discover (Just looking) | Look around | Cue | The radar of hangouts around your face · "Hangouts near you" in view under it · the list |
| The cannonball (after the birthday) | Join | Action (join) → outcome (you're in her Pool) | Your face leaving the button · the splash · "You jumped in" |
| The soft ask (after the first minute; after starting a Pool) | Ask for notifications once there's something to know | Cue (future adds and plan changes) | Title · two example notifications · Turn on |
| Why, in one screen | Say why before asking | Gate before the action | Title · the three plain rows · Start |
| Confirm your details (19e) | Confirm, not re-type: only the address is typed | Gate | Title · the address · the four filled rows with Edit · Confirm |
| The check | Wait honestly (about a second) | Gate | The water rising · "Usually takes a second" · the tick (option 3: the card loads, then peels) |
| We couldn't match your address (`&idv=mismatch`, 19e) | Fix it or try another way | Gate (never a dead end) | Title · what we sent, Edit · the three other ways |
| Your Social Security number (`&idv=ssn`, 19e) | One more fact, once | Gate | Title · 9 masked digits · Continue |
| Check with our card partner (`&idv=widget`, 19e) | Their own check, framed by Pool | Gate | Title · the partner's area · their Continue |
| A photo of your ID · the selfie (`&idv=scan`) | Only when details don't match; auto-capture | Gate | The frame · the live tip · (auto-captured) |
| Checking your photos | Let you leave | Gate (never a dead end) | Title · "We'll message you here" · Got it |
| A closer look (`&idv=review`) | Never "failed": a time and a person | Gate | Title · "Usually within a day" · Talk to a person |
| Link a bank account in your name | Pick your bank (bank accounts only) | Gate | The search · the example banks · the manual route |
| Sign in at Example Bank | Hand off (Pool never sees the password) | Gate | The two logos · the line · Continue |
| The bank's own sign-in (grey sheet) | The bank's own look | Gate | Example bank screen · the fields · Sign in |
| Choose the account | Which money | Gate | Checking •• 4321 · Continue |
| Example Bank •• 4321 is linked | Done | Gate (option 3: the drop from the bank's row falls into the Pool's water) | The tick (option 3: the frame with Show card details and Add to Apple Wallet, the drop) · Continue |
| Back to the add | The add, with honest timing | Action → outcome ("On its way", the drop into the Pool's water) | The amount · From Example Bank, ready to spend Sun, Dec 27 · Today / Sun, Dec 27 (the schedule when Add automatically is on) · Add $50 |
| Money on its way (`&pend=1`, 19e) | Show what's ready and what's coming | Outcome (the group sees your add at once) | $340 · "+$50 on its way · ready Sun" · the lighter layer, merging when it clears |
| Use Face ID to open Pool | Ask after the first add, never before | After the action | The glyph · the title · Use Face ID |
| Talk to a person (every trust screen) | A real person, a real time | — | Mia's face and name · the bubble · the field |
| A new person's Home | Show only your Pools (option 3, in a Pool: Your card behind it) | Outcome (the joined Pool) or cue (empty: the slot) | The card(s) · Get your card / the slot's New Pool |
| You: your path | Progress already started | Learning (1 of 4, or 2 of 5 invited) | Your face · "Your path · 1 of 4" · the next ring above the water |
| I have an account | Back in, nothing else | — | Phone · code · Face ID |

## Deep links (each takes `&ob=1|2|3`, `&still=1`, `&review=1`)
- `?s=welcome` · `?s=welcome&path=invited` · the web page's "Get Pool to jump in" (`?s=invite&app=0`) now opens the invite welcome (a deferred deep link; R18's toast is gone).
- `?s=signup&at=phone|code|name|email|face|at|bday|ask` (`question` lands on `ask` since 19j; `&path=invited`; `&code=wrong` the shake; `&handle=taken`; `&age=16` under 18).
- Trust steps: option 1 `?ob=1&trust=why|details|check|bank|handoff|account|linked|scan|selfie|photos|review`; options 2 and 3 over the first minute `?ob=2&new=1&path=invited&s=pool&p=cabin&first=1&trust=…` (`&trust=add` the end). `&idv=mismatch` (the details don't match; `&miss=name` for the name), `&idv=ssn`, `&idv=scan` (both from the mismatch page), `&idv=widget` (the partner's own check), `&idv=review` (a closer look).
- `&art=partner` (19g): the partner's standard card face instead of Pool's own. `&r19=cardsheet` (19g): open your card's sheet.
- `&new=1` a new person's Home (`&path=invited`: with Cabin weekend; `&pend=1` your $50 on its way, `&settle=1` cleared; with `&s=pool&p=cabin` on the Pool page). `&hold=cal` (19f): the hold in calendar days, not business days; `?s=you&new=1` (`&path=invited`) the path.
- Plays: `&r19=signup` (on your own; 19j: it picks Trips and Dinners and nights out), `&r19=invited`, `&r19=firstadd` (from the first minute), `&r19=returning`, `&r19=softask` (`&kind=made`), `&r19=faceid`, `&r19=question` (the ask), `&r19=team`, `&r19=ready`, `&r19=settle` (with `&pend=1`: it clears after 2.6s).

## Hooks into older files (all in `r19/`)
- `r18.js`: `H19()` hooks: the first add's gate (`act('mine')`, `startPool()` with a start amount), the add sheet's bank line and timeline (`mineHTML`), New Pool's pre-fill (`NP.pre`: the placeholder, the ideas, a suggested goal, the cover examples' order), the web page's Get Pool; more on `window.R18` (addMine, Card, startPool, npState…).
- `r16.js`: exports `Peel`, `coverHTML`, `Build` (option 3's cover). `app.js`: `renderHome()` handles a person with no Pool (r19 fills the empty Wallet).
- The + gate is a capture listener on the Amount screen's Review (`[data-review]`) in `r19.js`.
- `r14.js` (19f): the water's draw takes an optional `o.band` (money on its way as a lighter band over the settled water, which keeps its colour); only a new person's Pool page sets it, so R18's own water is unchanged. `r17.js` (19e): your add still clearing says "ready to spend …" in place of "Just now" in Moments.

## Calls I made (where the brief was silent)
- **Default option 2** (fastest to value; my pick). The panel's options switch `&ob=`.
- **Titles at 26** (display-pool, New Pool's step size) on every sign-up and trust screen so title, field and sun fit above the keyboard at 390 × 330; the welcome's headline at 34.
- **Code digits at 26** (19b: Figtree 600, tabular, the code's own size; 19a had 16); the code moves on by itself 0.5s after it fills, as Cash App does.
- **Face screen**: before a face, the sun is "Take a photo" (one sun); after, "Continue" with "Change photo". "Later" shows your initials. The drop is R13's locked teardrop (a bead swells under the circle for 0.55s, necks, lets go as a tear with a small satellite, falls under gravity) and lands in a strip of the water at the bottom with the engine's splash and rings (the splash haptic).
- **Error colour** is red 2 (#A3101F): glossy red is 4.2:1 on sky 3.
- **The one question's colours**: only "Nights out: red" was specified; I gave a trip sky, roommates ink, a gift sun, an event red. "A gift: Once" = Add automatically off (private Pools have no dates). Roommates: Add automatically on, Monthly (the creator's plan; each person still opts in).
- **Invited count**: the invite welcome (the yes), then exactly six screens (phone, code, name, face, @, birthday); the birthday's Continue is the cannonball (19b; no second invite sheet).
- **The soft ask after Jump in** comes 1.6s after Kayla's reply and the Add my $50 offer (the first minute settled); after starting a Pool, 2.6s after the Wallet settles. Once per day (in memory for the prototype).
- **Option 3's card** is your own card for that Pool (the Pool's name, your name, •• 4417), not the Pool's balance; no bank name ever sits on it (19b): the bank's row takes the header line above the card and its drop falls down through the photo into the water (falling up would be physics that can't happen).
- **Option 3's sky behind the covered card**: the white cover reads on sky 2 (ΔE00 18.2) but not on sky 3 (9.4), and the uncovered sky card reads on sky 3 (about 20) but not on sky 2 (10.7). So the sheet holds sky 2 behind the header while the card is covered, and eases to sky 3 (0.5s, a registered `--r19-hd` colour) as the cover peels; each trust page picks up the header's colour and eases to sky 3 over 64pt, so there is no seam. (19b: Home's "Your card" is now a strip in the Pool's sky, so Home needs no hold.) 19f: the hold is gone; the white cover now sits on Pool's own frame in the Pool's sky, and the sheet is sky 3 throughout.
- **The soft ask is never on top of the first add**: if they tap Add my $50 before the ask arrives (it waits 1.6s after the first minute), the trust sheet holds it for a later moment (`softask:held`); Face ID still comes after the add lands, once.
- **"Your card" on a new person's Home** (19b) is a back card in the Wallet whose top strip shows in the Pool's sky with "Get your card" as quiet text; with no Pool there is no card.
- **An empty Home** (no Pool yet, on your own; 19b): a card-shaped sky-2 slot where the first card will land, with "Your first Pool goes here", one line and the New Pool sun inside it; invited (a deep link before jumping in): "Kayla's Pool shows up here", no sun. "Just now" is hidden until there are friends' moments. A new person's Home and Discover stay sky to the bottom (sky 2 → sky 3, `html.r19-fresh`); the rest of the app's white pages are R21's pass (r18/STRUCTURE.md's audit), so the same Home with Pools in the R18 states still fades to white.
- **Just looking** opens Discover at its top, never scrolled for you: the radar is already the hangouts around your face, and "Hangouts near you" sits in view under it at 390 × 844.
- **The sign-up pages keep a stepped-back page for Back but park its ids** (`data-pid`), so only the page in view has `#r19go`, `#r19ssn`…
- **19e: "The check" stays** as the why row's title (the 19b lock), with the brief's "Usually right away" under it, rather than "A quick check".
- **19e: the date.** 27 Dec 2026 is a Sunday, so the copy read "Sun, Dec 27". 19f: 5 business days (Wed, Dec 30); `&hold=cal` gives back the calendar date.
- **19e: the partner's look** was a warm neutral (#ECE7E0); 19f makes it white with a 1px ink 14% hairline (FIXES-3). White on sky 3 is ΔE00 9.4, under the 12 line used for cards, so the contrast check for these frames asks for the hairline and at least 9.
- **19e: the pending line** takes the place of the Pool page's plan line while money is on its way (the header's height is fixed by R13's metrics), rather than adding a line.
- **19e: option 3's sheet** keeps "Before your first add" as its title; the cover carries "Your card for Cabin weekend".
- **Example labels**: "Example" once in each screen's top row (the sheet's top row in options 2 and 3). The bank names label themselves (Example Bank, Sample Credit Union, Demo Savings, Example Federal), so the bank list carries no second label; the address list ends with "Example addresses", the photo picker says "Example photos", the camera "Example camera" and the bank's own grey screen "Example bank screen", because each sits over its page's top row.
- **The ID frame, the selfie and the camera** (19b) sit on a light sky-2 viewfinder (never a dark screen); the face is a 2× crop of the repo's own `peace.webp`.
- **Talk to a person** was Mia (19c: a front-facing crop of the repo's `trail.webp`, `img/mia.webp`), a quiet text button on every trust screen, the sun on the closer-look screen. 19j: "Message the founder" and the Pool team chat replace her; her photo is now Dani's, the teammate's example reply.
- **The bank's own sign-in** is a neutral grey sheet (#E9EBEE) with the bank's dark grey button: the one sheet that isn't Pool's sky, on purpose (it is the bank's screen, labelled).
- **The +**: the trust sheet opens at Review with the amount kept; it ends with Continue back to the Review (the add lands the usual way).

## Doubts
- (19a: I deleted `r19/JUDGE.md` by mistake while copying; the coordinator rewrote it.)
- Option 1's invited path is long (the brief's own "against"): about 13 screens before Kayla's Pool.
- Option 3's card takes 151pt (128 under 700 tall) at the top of every trust step; on the details step at 390 × 664 the fields scroll under it.
- The welcome (19b): with every card riding the same waterline, the back two show only as slivers beside Friday dinners (about 47pt each at 390 wide), their names mostly behind it; floating them higher to show more would be the physics the judges cut. The water is 28–42% of the screen and Get started sits in it.
- Haptics are faked through R12's tick (the switch trick, up to iOS 26.4); the build uses Core Haptics (BUILD-NOTES.md).
- The ID and selfie capture and the code autofill are timed mocks; nothing reads a camera.
- Not checked on a real iPhone.
- The 2× face comes from a film-look photo (`peace.webp`, 480px): the tight 19c crop is a 126px source upscaled to 280, so it is soft and grainy at 140pt. The repo has no larger front-facing face.
- Mia is the same young woman as R18's "Dani" (Requests; `go-dani.webp`), re-cut from `trail.webp`. She is the only other front-facing, eyes-forward face in the repo that isn't the flash photo's open-mouthed party shot. R19's screens never show Dani, but the prototype as a whole does.
- 19c's empty Home: anchoring the slot low leaves about 285pt of empty sky between "Pools" and the slot at 844. That is the trade for the thumb.
- 19c, option 3 at 664: Continue is in view, but the SSN field scrolls under the dock. Fitting it would need the card at about 120 wide, where its cover's words drop below 13pt.
- The "You" path's water and the Home slot use sky 2 on sky 3 (ΔE00 about 7): a soft difference by design (a slot, not a card), with a 1px line inset.
- The empty Home's New Pool now sits high, in the slot (19b, the judges' call), out of the thumb's easiest reach; the + in the tab bar is still there low.
- A new person's Home and Discover are sky to the bottom while the same screens elsewhere in the prototype still fade to white (R21's pass).
- If someone taps Add my $50 within 1.6s of Kayla's reply, the notification ask is held for a later moment that this prototype doesn't show.
- 19e, open with the partner (BUILD-NOTES): whether the 5 days are calendar or business days; 9 SSN digits or the last 4; the exact KYC fields (email at sign-up is assumed); the consent wording and the Terms and Privacy pages; whether Pool may show the last 4 and the holder's name on its own rows.
- 19e: on R14's water, money on its way shows as the lighter layer over the settled water, which deepens one step under it; once it clears there is one gradient, so the settled water reads lighter overall than the pending one. The brief says "settle deepens": here the new layer deepens into the water.
- 19e: "Droplets have no cash value" (the rewards line) is kept; it's not cash as money.
- 19e: the partner's check page shows "Example" twice (the sheet's top row and the partner area's caption), on purpose: the area is theirs.
- 19e: Show card details only shows a toast, and the card component's load is a 0.7s mock. The welcome's floating cards and R15's card screen still use Pool's art (they're Pool tiles, outside this pass).
- 19g: whether Pool may draw its own card face in the app before the partner's card art is approved is open, so both looks stay behind `&art=partner`. Also open with the partner: a transparent background for the Secure Elements frames (so they'd sit on the water itself, not a flat band), copy, their exact font allowlist (Figtree assumed), and whether "•• 4417" and the holder's name may be drawn by Pool (we do).
- 19g: the example digits (4000 1234 5678 4417, 08/29, 713) sit only inside the three field boxes and only while shown; in the build the partner's frames draw them.
- 19g: at 664 (the 200pt card) the holder's name shortens to "Jor…" while the details show, to make room for the expiry and CVV boxes.
- 19g: under Pool's face, option 3's covered card shows its own rim (the photo at the top) round the white cover, as 19d did; the frame water of 19f is gone.
- 19f: option 3's bank drop now falls in front of the partner's card (from the initials, which sit over the card, to the frame's water under it). It's Pool's own animation crossing their component for under a second; if the partner objects, it can fall behind the card or start from the frame's edge.
- 19f: on the mismatch page the field keeps the address with the caret at its end, not selected: FIXES-3 says "selected, not cleared", but a selection is what a first keystroke clears, which was the judges' complaint.
- 19f: the Pool page's card button is an icon, so "the same line" goes in its label (read by VoiceOver) and on the card sheet it opens, not on screen beside it.
- 19f: the fallback pages (mismatch, SSN, their check, scan) still carry option 3's covered card in its full frame above them (FIXES-3 shrinks it only after the peel), so on their check at 664 the partner's Continue sits under the dock until you scroll.
- 19e: Home's "Your card" strip now shows in option 1 too, as soon as the check at the door passes and you're in a Pool; option 2 has none until the first add's check.

## The harness (`tools/judge.py`, from r18's)
`stills` (r19-*, s664-*, kb-r19-* at 390 × 330, plus R18's og images), `clips` (ex-r19-ob1|ob2|ob3|signup|invited|facedrop|codefill|fancards), `review` (the panel's assets), `checks` (R19's, the new surfaces' contrast, then all of R18's as regression). Stills and clips in `/home/claude/judge/r19/`.

**Checks (19h): 2034 of 2034 pass** (`/home/claude/judge/r19/checks.json`), at 390 × 844 and 664: 1251 of R19's own (19g's, reworked for the ready step and the R15 layout, plus 19h's: the fields' bands, radius and labels, the name whole above the number at both heights in both looks, Face ID before the wipe, Freeze, Wallet once added, the wordmark, the board's label only with `&review=1`, the partner's plain mark) and all 783 of R18's as regression. Clips are encoded with Pillow's animated WebP, a keyframe every 6 frames.

## 19i · Add to Apple Wallet (24 Dec)
- From your card (`&r19=cardsheet`): until the card is in Wallet the dock holds Apple's own button (a PKAddPassButton stand-in, `walletBtn()`), then Tap to pay.
- `&wallet=clip` (default): the partner's App Clip card → its App Clip → Apple's sheet (iPhone or Apple Watch, terms, adding, Card Ready) → "Pool" back. `&wallet=native`: Apple's sheet straight from the button.
- `&wallet=added`: already in Wallet ("Added to Apple Wallet", Tap to pay). `&wstep=clip|app|intro|terms|adding|done|back|pay` opens on that step. `R19.wallet.go(step)`, `.at()`, `.close()`.
- Apple's and the partner's screens are white and in the system font, as iOS draws them, each labelled as an example; the harness skips them in the no-white check and allows the system font at 13/15/17/22/28.
