# Round 19 · 19l: his 19k ratings (27 Dec 2026)

Build on 19k in `r19/`. Version every file `?v=19l`. Switcher KEY `r19l-ratings`, handle `19l`. Keep every 19k behaviour not named here. Not judged again unless I ask; run stills, clips and checks as before.

## His ratings
- INVITE yes 7: "that works, as long as its fun and somewhat interactive. If we can build in any haptics or gyroscopic elements, or anything else of that nature that I'm not thinking about, then that'll be a nice way of making the experience fun and unique (and unlike any invite someone could ever receive)."
- ASK yes 7: "make sure we have another option that says 'Other,' or just leave a blank option where they could write down whatever they want. Let's do 'Start a poll' or 'Join an existing poll.'" (voice dictation: "poll" = Pool)
- TEAM yes 8: keep as it is.
- WALLET yes: "they have to add it to their Apple Wallet or the Samsung or Google Wallets in order to use them". Using the card inside the app without Wallet comes later, if our card partner allows it.
- OPT: he asked what it means (I'm explaining it to him in chat; keep option 3 as the default).
- Keep or cut: **quiet = cut**; kaylanote, sticker and teamreply kept.

## 1 · INVITE: make the pile something you play with (`&inv=2`)
Each piece does one thing, each physical and familiar. No new buttons, no hints, no tutorial text. Use the existing kit's `hap()` and the R18 splash sound (it's kept).
- **Tilt (gyro):**
  - The pile drifts downhill on the water: up to 10pt, eased, each piece at its own rate by "weight" (print lightest, card heaviest).
  - The water sloshes toward the low side, as the welcome's does.
  - When a piece's drift crosses the midpoint, a light tick.
  - Reduced motion or no gyro permission: no drift.
- **Drag and toss (the print, the sticker and the card):**
  - Touch a piece and it lifts: scale 1.04, a deeper shadow, a light haptic.
  - It follows the finger with a slight lag and tilts toward the drag direction (at most 6°).
  - Release it and it drops back onto the water: a small splash ring and the splash sound (quiet), a medium haptic, a 2pt bob.
  - Flick it fast and it skims along the water and bounces softly off the screen edge back into the pile. Never off-screen, never over the headline or the plan lines (clamp the region).
  - The card can't be dragged out of the pile's area. It returns to its place when you let go (springy, 240ms).
- **Pieces touch:** a tossed piece that lands on another nudges it. Simple circle or box overlap and a small push, with a tick.
- **Tap Kayla's sticker:** it squashes and lifts a little, as if she's waving. Her note bubble pops once more (scale 0.96 → 1), with a light double tap haptic.
- **Jump in:** keep the cannonball. On press-down, a ripple runs out from under the button across the water, with a light haptic.
- **Shake:** don't add it (it's too much); note why in FIXES.
- **Keep:** each piece's own bob; the arrival order (card, print, her words, then the sticker slap); one "Example".
- **Checks:**
  - Dragging and tossing never puts a piece over the headline or the plan lines, and pieces always settle back into the pile's area.
  - Haptics fire through `hap()` only.
  - Reduced motion: drag still works without the skim and the bob.

## 2 · ASK: "Other" with your own words, and two ways in
- **A sixth row, "Other":** the same row style with a pencil icon. Picking it opens an inline text field inside the row (placeholder "What else? e.g. Gym, Church group"), with the keyboard up and 40 characters max. Typed text shows as the row's label once you leave the field. The `ask` check stays valid with Other plus text, or with Other alone.
- **Home after the question, solo path:** the slot keeps "Your first Pool goes here" and the line built from the picks.
  - The sun is "Start a Pool" (blank New Pool), with a quiet "Join a Pool" right under it.
  - "Join a Pool" opens a sheet:
    - Title: "Join a Pool".
    - Sub: "Pools are invite-only. Open the link a friend sent you, or scan their code."
    - Two rows: "Paste an invite link" (it reads the clipboard when you tap it; in the prototype it pastes the example link, then opens Kayla's invite at Jump in) and "Scan a code" (a camera stand-in labelled "Example", like 19's ID photo step).
    - At the bottom, quiet: "Or send your @ to a friend so they can add you" and a share button.
  - With `&ask=0`, the same two buttons.

## 3 · WALLET: the card works once it's in Wallet
- On option 3's "Your card is ready": the sub becomes "Add it to Apple Wallet to start using it."
  - Apple's button stays the main action. "Not now" stays: they can add it later from the card. Keep "Show card details" and the partner line.
- Card screen (R15, 19i):
  - Until the card is in Wallet, the line under the card reads "Add it to Apple Wallet to start using it. There it shows our card partner's design for now."
  - The Freeze button still works.
- Home's card row ("Your card ·· 4417 · …"): until the card is in Wallet, the tail reads "add to Apple Wallet" instead of "works Mon, Jan 4". It opens the card screen.
- **Android (prototype only, `&os=android`):**
  - The same places show Google's "Add to Google Wallet" button: the official black pill, a Google Wallet glyph built from simple shapes and labelled as a stand-in, "Add to Google Wallet". It follows Google's brand rules: never recoloured, never a homemade label.
  - Below it, a quiet "Samsung Wallet" link appears when `&oem=samsung`.
  - The flow behind it is our card partner's app link (per their docs), drawn as stand-ins like the App Clip: a labelled partner screen, then Google's "Add card" sheet, then "Card added", then back to Pool.
  - Keep it minimal: two or three screens, all labelled "Example".

## 4 · Quiet notifications: cut
- Go back to the 19i behaviour: nothing at the join. After the first moment, the soft ask uses its 19i copy and buttons (Turn on / Not now), then the system prompt.
- Remove the `.provisional` mention from STRUCTURE.md; I'll fix BUILD-NOTES.
- The kc-quiet keep item goes away.

## Panel and harness
- **CHANGES:**
  - INVITE (19k → 19l): before and after the same still, plus a clip `k-invite3`: tilt drift, a drag-lift-drop, a flick that skims and comes back, a tap on the sticker.
  - ASK: Other typed in, plus Home's two ways in.
  - The Join a Pool sheet.
  - WALLET: the card-ready sub, plus Home's card row.
  - The Android button (`&os=android` stills).
- **RATE:** `INVITE` "The invite you can play with"; `JOIN` "Start a Pool or Join a Pool, and Other"; `GWALLET` "Add to Google Wallet on Android"; `OPT` "When the ID check and bank happen: 1, 2 or 3 (my pick 3)".
- **KEEPS:** `drift` (the tilt drift), `toss` (drag and toss), `wave` (tapping Kayla's sticker), `ripple` (Jump in's ripple), each with its own short clip.
- **Stills** (each also as s664-*): `r19-welcome-invite`, `r19-invite-drag` (mid-drag), `r19-ask-other` (Other typed in), `r19-home-new-solo` (the two buttons), `r19-join`, `r19-ready-wallet`, `r19-home-card-wallet`, `r19-android-ready`, `r19-android-card`.
- Clips: `k-invite3`, `k-join`, `k-android`.
- Write `FIXES-19l.md` and a 19l section in `STRUCTURE.md`. Work only in r19/. Don't commit or deploy.
