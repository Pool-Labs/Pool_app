# R19 · 19j: what changed, from his 18g and R19 ratings (BRIEF-19j.md, 25 Dec 2026)

Everything not named stays as 19i. Version `?v=19j` on every file and link (`index.html`, `j/`, `j2/`, `j3/`, the panel, the share link); the panel's KEY is `r19j-ratings`, its handle `19j`. All three options still work; option 3 is the QR's (`&ob=3`).

## 1 · The Messages sun, Sunlight, crisp at 3× (MSG yes 7)
Every change to the sun, in `r19/r18.css` and `r19/r18.js` (r19's own copies; `r18/` is untouched):

1. **The ball's colour:** the radial gradient (a lit sphere: #FFE680 at the top left fading through #FFD83A to #F2C80F) is now a flat top-to-bottom gloss, the way iOS draws a glossy control: `linear-gradient(180deg, #FFE680 0%, #FFD83A 46%, #FFD83A 72%, #F2C80F 100%)`. The middle of the ball is DESIGN.md's sun #FFD83A, and every stop is a sun tone (no orange, no brown, no grey mix), so it can't go muddy.
2. **The highlight:** the soft 14 × 9 radial blob (white 70% fading to nothing, so its edge blurred) is now one hard-edged reflection: a 16 × 7 ellipse, white 90% at its top to 45% at its foot, with no blur, no filter and no shadow.
3. **Where it sits:** in the top band of the ball (its centre 3pt left of the ball's centre and 14pt above it), clear of the speech-bubble glyph at rest and at every tilt.
4. **A clip in the ball's own shape:** the highlight sits inside a new layer (`.r18-msgbtn__gl`, `inset 0`, `border-radius 50%`, `overflow hidden`), so no part of it can ever show past the rim, even mid-ease. Nothing glows outside the button.
5. **The tilt:**
   - The highlight slides opposite the tilt, up to 10pt across and from 2pt up to 1.5pt down.
   - Before each frame, the move is clamped so the highlight's whole outline stays 1pt inside the rim. The clamp is exact, not an estimate: 24 points round the ellipse, found by a 14-step bisection.
   - Because the rest position sits left of centre, it travels about 3pt toward the left rim and about 8pt toward the right.
   - It eases at the display's frame rate with a 100ms time constant (`1 − e^(−10·dt)`), snaps the last hundredth of a point so it settles without jitter, and moves with `translate3d` so it stays on the GPU. It writes the style only when the value changes.
6. **Unchanged:** the 1px white 30% top edge, the hairline-soft shadow (it still shifts at most 2pt the other way with the tilt), the press (a squish to 0.9 with a tick), the zoom into Messages, and the iOS red count (glossy red, "2" in white Figtree 13 bold, 22 tall, a 2pt ring in the page's sky).

Checked at 3× (the harness's Sunlight check samples every frame of a tilt right, back, left, and the two diagonals): the furthest point of the highlight stays inside the 22 radius on every frame, it moves in small steps, and it holds still once the phone does.

## 2 · Deposit (WORDS yes 7)
- `MINEW` defaults to `'deposit'`. The first minute's offer reads **"Deposit $50"**, and the add sheet it opens confirms with its sun **"Deposit $50"**. Options 2 and 3's trust flow, reached from it, ends on an add step whose sun is also "Deposit $50".
- `&mine=add` gives back 18g's words ("Add my $50", "Add $50"), for comparison.
- The app's + and the moments ("Kayla added $40", "You added $50") are unchanged. That is open for R20 (STRUCTURE.md).
- Hangouts stays.

## 3 · The first-Pool question is gone (QUESTION 5)
- **Gone:** "What's your first Pool for?" and its six rows, `PRE`, the pre-filled New Pool, and "Just looking → Discover". `&at=question` now lands on the new screen.
- **`&ask=1` (default): "What do you share money for?"** "Pick any. It helps us suggest Pools and Hangouts. Change it any time in You."
  - Five rows in an iOS Settings list: an icon, the label, and a check at the right only when picked. No chevrons, no chips. A tick on each pick.
  - The rows: Trips · Roommates and home · Dinners and nights out · Clubs and teams · Family.
  - Dock: the sun Continue (on once one is picked) and a quiet Skip. The picks are kept in `U.share`.
- **`&ask=0`:** the birthday goes straight to Home.
- **Home after it:** the slot keeps "Your first Pool goes here". Its line is built from the picks ("Start one for your trips, your place or nights out."; nothing picked: "Start one for any group you share money with."). Its sun reads **"Start a Pool"** and opens New Pool blank.
- No "gift" anywhere in r19.
- **You** (someone signing up on their own) gets the row "What you share money for", which opens the same list with the picks kept.
- `&picks=trips,nights` sets the picks for a deep link.

## 4 · Kayla's invite, messier and more fun (`&inv=2` default; `&inv=1` is 19i)
The words stay; only the single card changes. It becomes a loose pile riding the water:
- **Her Pool's card:** 250 wide (230 on a short screen), turned −4°. Its name is hidden on the pile, because the headline says it and a print crosses the card's name line.
- **Two prints from the Cabin weekend set** (Golden hour and Couch day, never the card's trail cover), 3pt white borders, radius 7, a soft two-part shadow:
  - 134 × 96 at +7° over the card's top-left (124 × 89 on a short screen);
  - 120 × 120 at −9° tucked under its bottom-right (120 × 108 on a short screen).
- **Kayla's face as a die-cut sticker**, 64pt (60 on a short screen) at 10° on the card's top-right corner, replacing the circle. It is `img/stk-kayla.png`, cut from the repo's `laugh.webp` (where her face is the frame's edge, the cut follows an oval), with R17's white outline and a drop shadow.
- **Her words**, in a white bubble tilted −2° beside the sticker: "get in, the cabin's booked". Two lines; nothing crosses its words.
- **Motion:**
  - The card follows the water under it (the welcome's physics).
  - Each other piece adds its own bob: amplitude 0.9–1.4pt, its own period of 3.1–4.4s and its own phase.
  - Each piece rolls at most 4° off its angle.
  - A tilt spreads them 3–5pt each, in different directions.
- **Arrival:**
  - The card comes first (0–0.32s).
  - The prints are flicked on at 0.36s and 0.44s (80ms apart), each from its own side with a small turn.
  - Her words arrive at 0.56s.
  - The sticker slaps on last at 0.7s: 1.45× down to 0.9× and back to 1, with a light tap at the squash.
- **Reduced motion:** the pile is laid down at rest.
- **Rules kept:**
  - The mess comes only from angles and overlap.
  - Nothing crosses the headline, the going row or the plan lines. This is checked over 18 frames through the arrival, the bob and a tilt, at 844 and 664.
  - Jump in stays where it was.
  - One "Example" (in the going row).
- **Notifications:**
  - From the join, Pool registers iOS provisional authorization, so notifications arrive quietly in Notification Center with no prompt (logged `notif:provisional`).
  - The soft ask's sub is "These already arrive quietly in Notification Center. Turn on to see them on your Lock Screen.", with the sun "Turn on" and a quiet "Keep them quiet".
  - Turn on still opens the iOS prompt.
  - Its notifications use a crisp 180px app icon (`img/app-icon-180.png`; the 64px one was soft).
- **Android 13+** has no quiet tier: it asks for `POST_NOTIFICATIONS` at the same moment. This belongs in BUILD-NOTES.md (not edited here: this pass works only in `r19/`). The text to add is in the report.

## 5 · Message the founder, the Pool team chat (replaces Mia)
- **"Message the founder"** replaces "Talk to a person" on every trust screen. It is a quiet button and never pops up. On the closer-look screen it was the sun, so the sun is now "Got it" (it closes the sheet; in option 1 it finishes sign-up) and the founder button sits quiet under it.
- **It opens the Pool team chat** (`openTeam()`, the old person sheet's shape):
  - The header holds the X and "Example", then Pool's app icon, "Pool team" and "Hussam and the team see every message". There's no reply-time promise.
  - Hussam's hello comes first: "Hussam · Founder" above his bubble, with an "H" monogram (ink on sun) until his photo.
  - The composer says "Message the Pool team".
  - Sending shows your bubble, typing dots at 0.7s, then at 2.1s "Got it, looking at it now." from "Dani · Pool team (example)", her name above her first bubble.
  - Dani's face is 19i's Mia photo: `go-dani.webp` is R18's "Dani from Pickup basketball" in Messages' requests.
- **The same thread from:**
  - You: the row "Chat with the Pool team".
  - Messages: "Pool team" pinned at the top of the inbox, with the app icon, its last line and "Pinned".
- It opens only from a tap. The harness checks every invited path and first add for a sheet that opened by itself.

## 6 · Add to Apple Wallet is the main step (WALLET yes), option 3's "Your card is ready"
- **The dock:**
  - Apple's Add to Apple Wallet (the 19i stand-in, black) is the main action, full width.
  - There's no sun Continue until the card is added.
  - Under it, a quiet "Not now" (on to the bank) and "Message the founder", both at 14.
- **Under the card:** only Show card details. Apple's button left the frame.
- **The sub:** "Add it to Apple Wallet to tap to pay in stores."
- **After the Wallet flow:** the App Clip's "Back to Pool" (or `&wallet=native`'s Done) lands back on this step, never on the card screen. "Added to Apple Wallet" shows under the card, the sub reads "Add money to start spending.", and the sun Continue goes to the bank.
- The card screen is as 19i.

## 7 · The link preview in Messages moves
- In the in-app Messages mock (`R18.imsg`), the link plays the Pool's mp4 when it exists (`../r18/img/og-cabin.mp4`, `-red.mp4`, `-water.mp4`, checked with a HEAD request): muted, autoplay, looping, playsinline, with the png as its poster.
- With `&still=1` or reduced motion it stays the png.
- `r19/j/`, `j2/` and `j3/` carry the same `og:video` tags as r18's link pages (pointing at `r18/img/*.mp4`).

## The panel
Only what's new and unrated:
- **The options:** the three, with their trust moments moving.
- **Five Before | After compares (19i | 19j, the same state):** the invite, the question, the founder sheet, the ready step and the soft ask, each with its clip or the pictures beside it.
- **Rate:** INVITE, ASK, TEAM, WALLET, OPT.
- **Keep or cut, each with a picture of that piece alone:** quiet, kaylanote, sticker, teamreply.
- Rated pieces (WELCOME, TRUST, the sign-up and trust screens, the card, the 19i Wallet flow) are off the panel.
