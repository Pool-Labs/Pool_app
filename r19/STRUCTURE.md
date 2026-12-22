# Round 19 · Onboarding and sign-up (19e)

Built from `BRIEF.md` (20 Dec), on the R18 final (`r18/`, 18i). `r19.js` and `r19.css` load after `r18.*`; everything is `?v=19e` (`index.html`, `j/`, `j2/`, `j3/`, the panel, the share link). R18's switches stay at their defaults (Messages sun 1, Hangouts, Add my $50; the params still work, the panel never shows them). Not committed.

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
- `?s=signup&at=phone|code|name|email|face|at|bday|question` (`&path=invited`; `&code=wrong` the shake; `&handle=taken`; `&age=16` under 18).
- Trust steps: option 1 `?ob=1&trust=why|details|check|bank|handoff|account|linked|scan|selfie|photos|review`; options 2 and 3 over the first minute `?ob=2&new=1&path=invited&s=pool&p=cabin&first=1&trust=…` (`&trust=add` the end). `&idv=mismatch` (the details don't match; `&miss=name` for the name), `&idv=ssn`, `&idv=scan` (both from the mismatch page), `&idv=widget` (the partner's own check), `&idv=review` (a closer look).
- `&new=1` a new person's Home (`&path=invited`: with Cabin weekend; `&pend=1` your $50 on its way, `&settle=1` cleared; with `&s=pool&p=cabin` on the Pool page); `?s=you&new=1` (`&path=invited`) the path.
- Plays: `&r19=signup` (on your own; `&q=trip|home|night|gift|event|look`), `&r19=invited`, `&r19=firstadd` (from the first minute), `&r19=returning`, `&r19=softask` (`&kind=made`), `&r19=faceid`, `&r19=question`, `&r19=settle` (with `&pend=1`: it clears after 2.6s).

## Hooks into older files (all in `r19/`)
- `r18.js`: `H19()` hooks: the first add's gate (`act('mine')`, `startPool()` with a start amount), the add sheet's bank line and timeline (`mineHTML`), New Pool's pre-fill (`NP.pre`: the placeholder, the ideas, a suggested goal, the cover examples' order), the web page's Get Pool; more on `window.R18` (addMine, Card, startPool, npState…).
- `r16.js`: exports `Peel`, `coverHTML`, `Build` (option 3's cover). `app.js`: `renderHome()` handles a person with no Pool (r19 fills the empty Wallet).
- The + gate is a capture listener on the Amount screen's Review (`[data-review]`) in `r19.js`.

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
- **Option 3's sky behind the covered card**: the white cover reads on sky 2 (ΔE00 18.2) but not on sky 3 (9.4), and the uncovered sky card reads on sky 3 (about 20) but not on sky 2 (10.7). So the sheet holds sky 2 behind the header while the card is covered, and eases to sky 3 (0.5s, a registered `--r19-hd` colour) as the cover peels; each trust page picks up the header's colour and eases to sky 3 over 64pt, so there is no seam. (19b: Home's "Your card" is now a strip in the Pool's sky, so Home needs no hold.)
- **The soft ask is never on top of the first add**: if they tap Add my $50 before the ask arrives (it waits 1.6s after the first minute), the trust sheet holds it for a later moment (`softask:held`); Face ID still comes after the add lands, once.
- **"Your card" on a new person's Home** (19b) is a back card in the Wallet whose top strip shows in the Pool's sky with "Get your card" as quiet text; with no Pool there is no card.
- **An empty Home** (no Pool yet, on your own; 19b): a card-shaped sky-2 slot where the first card will land, with "Your first Pool goes here", one line and the New Pool sun inside it; invited (a deep link before jumping in): "Kayla's Pool shows up here", no sun. "Just now" is hidden until there are friends' moments. A new person's Home and Discover stay sky to the bottom (sky 2 → sky 3, `html.r19-fresh`); the rest of the app's white pages are R21's pass (r18/STRUCTURE.md's audit), so the same Home with Pools in the R18 states still fades to white.
- **Just looking** opens Discover at its top, never scrolled for you: the radar is already the hangouts around your face, and "Hangouts near you" sits in view under it at 390 × 844.
- **The sign-up pages keep a stepped-back page for Back but park its ids** (`data-pid`), so only the page in view has `#r19go`, `#r19ssn`…
- **19e: "The check" stays** as the why row's title (the 19b lock), with the brief's "Usually right away" under it, rather than "A quick check".
- **19e: the date.** 27 Dec 2026 is a Sunday, so the copy reads "Sun, Dec 27" (the brief's "Sat" was an example); it's the device's date + 5 calendar days.
- **19e: the partner's look** is one warm neutral (#ECE7E0, ΔE00 12.5 on sky 3 and 20.2 on sky 2; every grey or white fails on sky 3) with dark grey buttons (#3A3F47), so their frame and their check never wear Pool's sky or sun.
- **19e: the pending line** takes the place of the Pool page's plan line while money is on its way (the header's height is fixed by R13's metrics), rather than adding a line.
- **19e: option 3's sheet** keeps "Before your first add" as its title; the cover carries "Your card for Cabin weekend".
- **Example labels**: "Example" once in each screen's top row (the sheet's top row in options 2 and 3). The bank names label themselves (Example Bank, Sample Credit Union, Demo Savings, Example Federal), so the bank list carries no second label; the address list ends with "Example addresses", the photo picker says "Example photos", the camera "Example camera" and the bank's own grey screen "Example bank screen", because each sits over its page's top row.
- **The ID frame, the selfie and the camera** (19b) sit on a light sky-2 viewfinder (never a dark screen); the face is a 2× crop of the repo's own `peace.webp`.
- **Talk to a person** is Mia (19c: a front-facing crop of the repo's `trail.webp`, `img/mia.webp`), a quiet text button on every trust screen, the sun on the closer-look screen.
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
- 19e: Home's "Your card" strip now shows in option 1 too, as soon as the check at the door passes and you're in a Pool; option 2 has none until the first add's check.

## The harness (`tools/judge.py`, from r18's)
`stills` (r19-*, s664-*, kb-r19-* at 390 × 330, plus R18's og images), `clips` (ex-r19-ob1|ob2|ob3|signup|invited|facedrop|codefill|fancards), `review` (the panel's assets), `checks` (R19's, the new surfaces' contrast, then all of R18's as regression). Stills and clips in `/home/claude/judge/r19/`.

**Checks (19d): 1633 of 1633 pass** (`/home/claude/judge/r19/checks.json`): 850 of R19's own (19c's plus 12 for 19d: option 3's card structure on six steps at 844 and 664) and all 783 of R18's as regression. Clips are encoded with Pillow's animated WebP, a keyframe every 6 frames.
