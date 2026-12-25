# Round 19 · 19j: his ratings of 18g and R19 (25 Dec 2026)

Build on 19i in `r19/`. Version every file `?v=19j`. Switcher KEY `r19j-ratings`, handle `19j`. Keep every 19i behaviour not named here.

## His ratings (verbatim notes are in DESIGN-PLAN once locked)
- **18g:** MSG yes 7 (Sunlight, "make sure it looks crisp ... doesn't look sloppy and AI-generated as far as the color and when it shines or tilts"); NAME yes 7 (Hangouts for now, verdict pending); OUTSIDE yes 7 ("I like having the water moving, so if we can do that with the red"); WORDS yes 7 (**Deposit**); keep webwater, ogcard, zoomopen.
- **R19:** WELCOME yes 8 (keep as is); QUESTION yes 5 (remove the question; no one-time uses like a gift; maybe ask what they share money for, to understand them); INVITED yes 7 (the invite card is "too polished ... a tiny bit messier and just more fun"; notifications on already if possible, else after they join); TRUST yes 7 (standard, follow Fluz's docs); WALLET yes ("make sure this is the main thing they do so they can easily tap to pay"); all seven keep-or-cuts kept.
- **New asks:** the real person is **him**, with his name, never popping up, very accessible on the trust screens ("Send a message to the founder"); and a **Pool team chat** where any teammate can reply and the whole team sees it, instead of email support.
- OPT-1..3 were not rated. Keep option 3 as the default (`ob=3` on the QR), all three still work.

## 1 · 18g locks inside r19
- `sun=1` Sunlight stays the default. **Crispness pass** on the Messages sun at 3× zoom: the gloss must read like a shipped iOS control, not a render.
  - One clean highlight, hard-edged enough to look like a reflection. No blurry blobs, no halo or glow outside the button, no rainbow tint.
  - The colour is DESIGN.md's sun #FFD83A. The shading stays inside sun tones and must never go muddy or orange-brown.
  - The tilt moves the highlight smoothly, clamped, never past the rim, at 60 fps, and settles without jitter.
  - The red count stays iOS-exact.
  - Write down every change in `FIXES-19j.md`.
- **Deposit:** make `MINEW` default `'deposit'` ("Deposit $50"; `&mine=add` keeps "Add my $50" for comparison). The trust flow's add step reached from it confirms with "Deposit $50" too. The app's + and moments ("Kayla added $40") stay as they are; note this in `STRUCTURE.md` as open for R20.
- Hangouts stays.

## 2 · QUESTION: remove the first-Pool question (`&ask=1` default, `&ask=0`)
- **Gone:** "What's your first Pool for?" and its rows, `PRE`, the pre-filled New Pool and "Just looking → Discover".
- **`ask=1`: "What do you share money for?"**
  - A multi-select list in iOS Settings style. Rows have an icon, a label, and a check on the right when picked. No chevrons, no chips. A light tick haptic on each pick.
  - The rows, all recurring and none one-time: Trips · Roommates and home · Dinners and nights out · Clubs and teams · Family.
  - Sub: "Pick any. It helps us suggest Pools and Hangouts. Change it any time in You."
  - Dock: sun "Continue" (on once at least one row is picked) and a quiet "Skip".
- **`ask=0`:** no question. The birthday goes straight to Home.
- **Home after it:**
  - The empty slot keeps its words, but the sub is built from the picks, e.g. "Start one for your trips, your place or nights out." With no picks: "Start one for any group you share money with."
  - The slot's sun reads **"Start a Pool"** and opens New Pool **blank**.
  - Remove "or a gift" everywhere it appears.
- Store the picks in `U.share`. They only reorder suggestions, so nothing visible depends on them beyond the slot line.

## 3 · INVITED: messier and more fun (`&inv=2` default, `&inv=1` = 19i)
The words stay: logo, "Kayla invited you to Cabin weekend", the going row, the plan line, the trust line, Jump in on the water and I have an account. Only the neat single card changes. It becomes a loose pile riding the water:
- **The Pool's card:** a bit smaller (about 250 wide, 230 on a short screen), rotated −4°.
- **Two candid photos from the Pool:** use existing `D.photos` from the Cabin weekend set, never the card's own cover.
  - Prints about 120–140 wide with crisp 3pt white borders and a soft shadow, like R17's photo moments.
  - One at +7° over the card's top-left corner, one at −9° tucked under its bottom-right.
- **Kayla's face as a sticker:** use R17's sticker look, a die-cut white outline. About 64pt, rotated about 10°, slapped on the card's top-right corner. It replaces the neat circle face.
- **Kayla's own words:** a small chat bubble (her face is the sticker, so no avatar) tilted −2° near the pile, in her voice, lowercase: "get in, the cabin's booked".
- **Motion:**
  - Each item rides the water on its own, with different bob phases and rolls of at most 4°.
  - The phone's tilt spreads the pile a few points (parallax).
  - On arrival the card lands first, then the two prints are flicked on (80ms apart), then the sticker slaps on last with a light tap haptic and a tiny squash.
  - Reduced motion: static.
- **Rules:**
  - The mess comes only from angles and overlap. No paper texture, tape, doodles or hand-drawn marks (he has rejected all of those).
  - Nothing crosses the headline or the plan lines. Jump in stays low in the thumb zone.
  - One "Example" for the whole pile.
  - It must read premium, like Locket or BeReal photo stacks and Partiful's photo stickers. Cite these in `REFS.md`.
- **Notifications:**
  - iOS provisional authorization delivers Pool's notifications quietly to Notification Center from the moment they join, with no prompt.
  - The soft ask after the first moment upgrades that to Lock Screen and sound. Sub: "These already arrive quietly in Notification Center. Turn on to see them on your Lock Screen." Buttons: sun "Turn on", quiet "Keep them quiet". The iOS system prompt follows Turn on as before.
  - Android needs its permission prompt (Android 13+), asked at the same moment. Add that to `BUILD-NOTES.md`.

## 4 · The founder and the Pool team chat (replaces Mia)
- **On every trust screen:** the quiet button where "Talk to a person" was now reads **"Message the founder"**. It never pops up on its own. Where "Talk to a person" was the sun (the closer-look state), the sun becomes "Got it" and the founder button goes quiet; one sun per screen.
- **It opens the Pool team chat** (`openTeam()`, the same sheet shape as the old person sheet). One thread for everyone:
  - **Header:** Pool's app icon as the group avatar, "Pool team", and the sub "Hussam and the team see every message". No reply-time promise.
  - **First message:** from **Hussam · Founder**, with a monogram avatar "H" (ink on sun; his real photo later): "Hey Jordan, I'm Hussam. I started Pool. If anything about the check or your bank feels off, message here. The whole team sees it, and whoever's free answers."
  - **Composer:** "Message the Pool team". Sending shows your bubble, typing dots, then a reply from a teammate named "Dani · Pool team" (example): "Got it, looking at it now."
  - Each sender's name sits above their first bubble, so "anyone on the team replies" is visible. One "Example" in the header.
- **Also reachable from:**
  - You: a row "Chat with the Pool team".
  - The Messages inbox (behind the Moments sun): a pinned "Pool team" thread at the top with the app icon.
  - All three open the same thread.

## 5 · WALLET: the main thing they do
- **Option 3's "Your card is ready" step:**
  - The dock's main action becomes Apple's Add to Apple Wallet button (the 19i stand-in, full width, black). The sun Continue goes until the card is added, and a quiet "Not now" continues to the bank.
  - The in-frame Wallet button is removed; keep Show card details under the card.
  - Sub: "Add it to Apple Wallet to tap to pay in stores."
  - After the Wallet flow returns: "Added to Apple Wallet" under the card, and the sun Continue in the dock.
- The card screen stays as 19i.
- Make sure the clip flow's "Back to Pool" returns to this step, not to the card screen.

## 6 · The link preview in Messages
I'm making moving link previews (og:video mp4s, water moving, sky and red) at `r18/img/og-cabin.mp4` and `r18/img/og-cabin-red.mp4`. In the in-app Messages mock (`R18.imsg`), play the matching mp4 (muted, autoplay, loop, playsinline, poster = the png) when the file exists. Show it still when `still=1` or reduced motion is on.

## Panel and harness
- **CHANGES:** before | after for INVITED (19i → 19j), QUESTION (old question → new), the founder sheet (Mia → Pool team), READY (wallet in frame → wallet in the dock) and the soft ask (copy).
- **Clips:**
  - `k-invite2`: the pile lands, bobs and tilts.
  - `k-team`: send, typing dots, then the reply.
  - `k-ready`: Apple's button, the Wallet flow, "Added", then Continue.
- **RATE:**
  - `INVITE` "The invite, messier and fun"
  - `ASK` "What do you share money for (or none: say ask=0)"
  - `TEAM` "Message the founder and the Pool team chat"
  - `WALLET` "Add to Apple Wallet as the main step"
  - `OPT` "When the trust moment happens: 1, 2 or 3 (my pick 3)"
- **KEEPS:** `quiet` (notifications arrive quietly from the start), `kaylanote` (Kayla's note on the pile), `sticker` (her face as a sticker), `teamreply` (the example teammate reply).
- **Harness (`r19/tools/judge.py`):**
  - Stills: welcome-invite (inv 2 and 1), ask, ask-picked, home-new-solo (picks), home-new-ask0, team, team-reply, ready-wallet, ready-added, softask.
  - Checks:
    - one sun per screen;
    - every trust screen has "Message the founder";
    - no "gift" anywhere in the solo path;
    - "Deposit $50" on the first-minute offer;
    - the pile never covers the headline or plan lines in any frame (sample 18 frames);
    - the founder sheet never opens without a tap;
    - Back to Pool lands on the ready step.
  - Keep every 19i check passing.
- Write `FIXES-19j.md` and update `STRUCTURE.md`. Don't touch `r18/` (I'm editing `r18/j*` and `r18/img`).
