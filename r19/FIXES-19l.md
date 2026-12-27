# 19l · what changed from his 19k ratings (27 Dec)

Brief: `BRIEF-19l.md`. Built on 19k in `r19/`. Version `?v=19l`; switcher KEY `r19l-ratings`, handle `19l`. Not judged again. Every 19k behaviour not named below is kept.

## 1 · INVITE: a pile you play with
He asked for "fun and somewhat interactive", haptics and the gyro. Each piece does one physical, familiar thing. There are no new buttons, hints or tutorial text. Every haptic goes through `hap()`; the sound is R18's kept splash sound, played quietly (`R18.splashSoft`).

- **Tilt (gyro).**
  - Each piece drifts downhill on the water, up to 10pt, eased. Each moves at its own rate by weight: the print is lightest (fastest), then her note, her sticker, and her card (heaviest, slowest).
  - The water under the pile sloshes toward the low side, as the welcome's does (gentle, `tiltK 0.06`). The card still clears it: the 18-frame check now includes a tilt, and the words stay at least 6pt above the surface.
  - A light tick plays when a piece's drift crosses its midpoint: 5pt out on the way down, or back across the centre when the tilt turns.
  - With reduced motion or no motion permission, nothing drifts. During the arrival nothing drifts either.
- **Drag and toss (the print, the sticker and the card).**
  - **Lift:** touch a piece and it lifts to 1.04 with a deeper shadow and a light tap. It rises above the other pieces while held.
  - **Follow:** it follows the finger with a slight lag and leans into the drag, at most 6°.
  - **Drop:** let go and it drops onto the water. You get a small splash ring, the splash sound (quiet), a medium haptic (`hap('drop')`) and a 2pt bob that settles. A dropped piece lands on top of the others, but always under Kayla's note, so her words always read.
  - **Flick:** above 520pt/s it skims along the water, over the other pieces. It slows with friction and bounces softly off the screen's edge (16pt in, with a tick). Then it glides back to its own place in the pile (within 14pt of it; 0.26–0.6s, by distance) and drops.
  - **Where pieces can go:**
    - Nothing ever goes off-screen. Nothing ever goes over the headline or the plan lines. The free region runs from under the last plan line (+6pt) to above Jump in (−8pt), 16pt in from each side.
    - That region allows for the lift and the lean, so a lifted piece never touches a word.
    - Pieces always settle in the pile's area: their own places ±14pt.
  - **The card:** it lifts too but stays within the pile's area, and it springs back to its place when you let go (240ms, a little overshoot).
- **Pieces touch.** A piece that lands on another nudges it. The pieces are treated as circles of about half their short side, and the push is at most 14pt, with a tick.
- **Tap Kayla's sticker.**
  - She waves: a quick squash as she pushes off, then she lifts 6pt to 1.08 and rocks twice before settling.
  - Her note pops once (0.96 → 1).
  - You feel a light double tap (90ms apart).
- **Jump in.** The cannonball is kept. On press-down, a ripple runs out from under the button across the water, with a ring from the button and a light tap.
- **Shake: not added.**
  - It's too much on top of tilt, drag, flick and tap.
  - It triggers by accident: a phone shakes in a pocket, on a bus or while walking.
  - It's hard to discover with no hint, and we add no hints.
  - The tilt already does the gentle version of the same idea.
  - He agreed in the brief: "don't add it".
- **Kept:**
  - Each piece's own bob.
  - The arrival order: the card, the print, her words, then the sticker slap.
  - One "Example".
- **Reduced motion:**
  - Drag still works.
  - There's no skim (a flick just drops), no bob, no drift and no rings.
  - The card returns without the overshoot.
- **Mid-drag still:** `r19-invite-drag` shows Kayla's sticker held mid-drag over the card's photo.

## 2 · ASK: "Other" with your own words, and two ways in
- **"Other", a sixth row.**
  - The same row style, with a pencil icon.
  - Picking it opens a text field inside the row, focused so the keyboard comes up. The placeholder is "What else? e.g. Gym, Church group", and it takes 40 characters at most.
  - When you leave the field (or press Return), what you typed becomes the row's label.
  - Continue works with Other plus text, or with Other alone. Other's text joins the line built from the picks on Home.
- **Home, solo path (and with `&ask=0`).**
  - The slot keeps "Your first Pool goes here" and the line from the picks.
  - The sun "Start a Pool" opens a blank New Pool. A quiet "Join a Pool" sits right under it.
- **The "Join a Pool" sheet.**
  - The title is "Join a Pool". The sub is "Pools are invite-only. Open the link a friend sent you, or scan their code."
  - **Paste an invite link:** in the prototype it pastes the example link ("poolapp.co/j/cabin-weekend · Example"), closes, and opens Kayla's invite full screen at Jump in (judge pass 6). The app would read the clipboard (build).
  - **Scan a code:** a camera stand-in labelled "Example camera". After 1.5s it finds the example code, says "Kayla's Pool · Cabin weekend" (a success haptic), and opens her invite.
  - At the bottom, quiet: "Or send your @ to a friend so they can add you", with a "Share @handle" button. It uses the share sheet, or "Copied" where there's no share sheet.
  - Behind the Join and Scan sheets, the page steps back on the plain pages' neutral backdrop (as New message does), not the empty Home's red Pool tint. Home's "Start a Pool" stays in its slot, dimmed: these sheets have no sun of their own, so hiding it left a hole.

## 3 · WALLET: the card works once it's in Wallet
- **"Your card is ready" (option 3):**
  - The sub is "Add it to Apple Wallet to start using it."
  - Apple's button stays the main action. "Not now", "Show card details" and the partner line stay.
- **The card screen:**
  - Until the card is in Wallet, the line under the card reads "Add it to Apple Wallet to start using it. There it shows our card partner's design for now." Once it's in Wallet, the line goes back to the card's usual row.
  - Freeze still works.
- **Home's card row:** until the card is in Wallet, it reads "Your card •• 4417 · add to Apple Wallet", and it opens the card screen. After Wallet, it goes back to the 19k tail.
- **Android (`&os=android`, prototype only):**
  - Wherever Apple's button shows, Google's "Add to Google Wallet" shows instead.
    - It's a black pill, 48pt tall, in Roboto 500 16, with a Google Wallet glyph built from four simple shapes in Google's colours.
    - It's labelled as a stand-in (`data-standin`), and it's never recoloured.
    - The real artwork comes from Google's brand kit at build.
  - With `&oem=samsung`, Samsung's "Add to Samsung Wallet" badge sits under it (a labelled stand-in; at first a quiet link, changed in judge pass 6).
  - The flow behind it is our card partner's app link, drawn as stand-ins:
    1. Their page ("Add your card to Google Wallet", Continue).
    2. Google's "Add this card?" sheet (Accept and continue).
    3. "Card added".
    4. Back to Pool, which shows "Added to Google Wallet".
  - Every screen is labelled "Example". `&wstep=gpart|gadd|gdone` opens each one.
  - Every Wallet line says Google Wallet on Android.

## 4 · Quiet notifications: cut
- Back to 19i: nothing happens at the join, and nothing is provisional.
- After the first moment, the soft ask uses its 19i copy ("Only your Pools and your friends. Turn any of it off in You."), with Turn on and Not now. Turn on opens the system prompt.
- STRUCTURE.md no longer mentions `.provisional`. BUILD-NOTES is his.
- The kc-quiet keep item is gone from the panel.

## Panel
- **CHANGES:**
  - INVITE (19k → 19l) with clip `k-invite3`.
  - ASK: Other typed in, plus Home's two ways in.
  - The Join a Pool sheet (its steps and clip `k-join`).
  - WALLET: the card-ready sub and Home's card row.
  - The Android button and flow (its steps and clip `k-android`).
- **RATE:** INVITE, JOIN, GWALLET, OPT.
- **KEEPS:** drift, toss, wave and ripple, each with its own short clip (`kc-*`).

## Harness
- New quick kind `l19`: only the 19l checks (pile play, Other, Join, Wallet, Android). The pile checks cover a landing piece nudging another (a tick, at most 14pt) with her note staying on top.
- The Other example typed in is "Run club" (never "crew"). The banned-word check covers the typed Other text and the Home line built from it: an explicit check, and Home after Other runs the full screen check.
- New stills, each also at 664 (`s664-*`):
  - `r19-invite-drag`, `r19-ask-other`, `r19-join`, `r19-join-scan`, `r19-home-card-wallet`
  - `r19-android-ready`, `r19-android-card`, `r19-android-gpart`, `r19-android-gadd`, `r19-android-gdone`
- New clips:
  - `r19-invite3`, `r19-join`, `r19-android`
  - `r19-kdrift`, `r19-ktoss`, `r19-kwave`, `r19-kripple`
- Before stills now come from 19k (8c6af38).

## Judge pass 6 (blind judges on 19l: INVITE 7.5 / 7.5 / 7, JOIN 8 / 8 / 8, GWALLET 7.5 / 7.5 / 7.5, all Yes; `verdicts/judge-*-6.md`)
Folded into 19l (still `?v=19l`). Done:
1. **Pieces never rest on the card's words (all three).**
   - A dropped or flicked piece keeps at least 8pt from "Cabin weekend", "$340" and "3 in". It's measured box to box at the card's angle, and landings are judged with 13pt, because the card's roll and each piece's bob move them a few points.
   - A print that would cover them tucks back under the card, its resting layer.
   - Kayla's sticker slides to the nearest clear spot in the pile; if there's none, it tucks under.
   - A nudge never pushes a piece onto them.
   - A piece that slides under the card nudges nothing.
   - The harness measures every frame of k-invite3's play and of the toss at 844 and 664, plus a print dropped on "$340" and the sticker dropped on "Cabin weekend".
2. **A daylight print (A and C).**
   - The night-flash photo is gone. The print is `r19/img/print-jam.webp`: a crop of the repo's jam photo (one of Cabin weekend's cover suggestions), the friend alone in window light.
   - What it isn't:
     - the cover (trail);
     - laugh.webp (the sticker's source);
     - peace.webp (its people are "you" and Owen);
     - the jam photo's other person (Sam from the Pool team), who is cropped out.
3. **Android's ready dock (all three).**
   - "In Google Wallet, your card shows our card partner's design for now." moves up under the sub, under the card.
   - With `&oem=samsung`, Samsung's "Add to Samsung Wallet" badge replaces the bare link. It's a labelled stand-in: black, 48 tall, Samsung's Wallet mark drawn from simple shapes, white words, and the real artwork comes from Samsung's kit at build.
   - The dock is the button(s), then Not now · Message the founder.
   - The Android card screen does the same: Google's button, plus Samsung's badge with `&oem=samsung`.
   - The card screen's line, while the card isn't in Wallet, is now 14 ink 2 regular. I set it on iPhone too, since it's the same line.
4. **The empty Home is anchored low again (A and C).**
   - 19c's anchor is back: the sun "Start a Pool" has its centre 60% down (506 at 844, 398 at 664), in the thumb zone. "Join a Pool" sits right under it, and the slot is at least 24pt clear of the tab bar.
   - Behind the Join sheet, "Start a Pool" stays dimmed, not removed.
5. **Join opens the full-screen invite (B).**
   - Paste an invite link and Scan a code both open Kayla's invite full screen: the same pile as the welcome's, all of it playable.
   - Jump in is the cannonball straight into her Pool (no sign-up again).
   - "Not now" (in place of "I have an account") goes back to Home.
6. **A QR that reads as one (B).** The scan stand-in is a 25 × 25 module code with three finder squares, timing lines and an alignment square. It encodes nothing and is still labelled "Example camera".
7. **The two small motions, readable (A and B).**
   - **Wave:** a 10pt lift to 1.12, rocking ±8° twice (0.7s), and her note pops to 1.06 and back.
   - **Ripple:** R17's ring, 2pt white at 60%, runs out from under Jump in and reaches both walls in about 400ms, then fades in 150ms.
   - He decides on the ripple on the board (the judges split: two cut, one keep).

**Also fixed in this pass:**
- The card screen lost its "Added to Apple Wallet" line once the card went into Wallet; it's back.
- The 19j ask checks now expect six rows, with Other.
- Option 1's Home strip check expects "add to Apple Wallet" until the card is in Wallet.
