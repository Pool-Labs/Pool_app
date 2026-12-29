# Round 20a · Money out and money rules, plus the new rating link (29 Dec 2026)

Load the pool-taste skill. Read `DESIGN.md`, `DESIGN-PLAN.md` (the R20a row and the Fluz note under the table), `BUILD-NOTES.md` (its 29 Dec section), `r19/FLUZ.md`, and in `FLUZ-SANDBOX.md` tests 3 and 6. The Fluz Solution Plan, as summarised in those files, is the law for money here:
- Every card draws on one Pool balance.
- The organizer's settings become per-card limits and merchant-category limits.
- A decline webhook says why.
- A withdrawal goes only to the member's own bank, costs $3.00, and is capped at their share from Pool's own ledger.
- Closing a Pool runs one withdrawal per member, unless the money stays for the group's next Pool.

**Setup.** Copy `r19/` to `r20/` as `r20.js` / `r20.css` on top of the r19 shell (pin r19's own switches as the R16 lesson says, and delete the copied `verdicts/`). Keep this `BRIEF.md` and anything else I put in `r20/`. Version `?v=20a`.

## Part 1 · The rating link (build this first: it's how he rates this round)
His note, 29 Dec: "Make these rating rounds more intuitive and less confusing and also a proper way to test on phone and stop repeating the features that I already kept or cut."

**One link, every round:** `https://pool-app-prototypes.vercel.app/rate/`. A Home Screen web app named "Pool test":
- a manifest;
- `apple-mobile-web-app-capable`;
- the Pool icon from the website's logo files, never redrawn;
- a sky status bar.

Added to his Home Screen once, it opens full screen like an app. It always loads the current round:
- `rate/` reads `rate/current.json`, which names the round folder and its `rate.json`;
- `vercel.json` sends `Cache-Control: no-cache` for `/rate/*` and every `rate.json`.

This ends the stale-QR problem. In Safari, before he adds it, a one-time line on the start screen says how: Share, then Add to Home Screen.

**The flow, one thing at a time** (familiar: an iOS onboarding pager, with Apple's own sheet over the live screen):
1. **Start screen.** "Round 20a · 7 things, about 10 minutes", the list of titles, and one sun "Start". If he left halfway, it resumes where he left off (localStorage, try/catch).
2. **Each item:**
   - **Try it.** The real prototype screen, live and full size, in that item's exact state. A small frosted pill sits at the bottom, clear of the prototype's own sun: "2 of 7 · Rate". Tilt, haptics and sound must still work, so if the prototype runs in a same-origin iframe, prove that motion permission and haptics work there on the real iPhone. If they don't, run the flow inside the prototype page instead.
   - **Rate it.** The pill opens a sheet over the live screen:
     - a title in plain words (a question, never an id);
     - one line on what to look at;
     - Yes / No;
     - 1 to 10 as one row of buttons;
     - a note field (dictation works);
     - Back and Next.
   - **A pick item** (two or three options): a segmented control on the sheet ("1 · 2 · 3") swaps the live screen behind it, and the question is "Which one, and how good?".
   - **Keep or cut:** the live piece plays by itself, and the sheet has two big buttons, Keep and Cut.
   - **"Show what changed."** Only on an item that changes something he already rated: one quiet link that flips the live screen to the before state while held. No drag-compare and no numbered markers.
3. **End screen.** His answers in a short list he can tap to change, then one sun "Copy my ratings". It copies the same text format he pastes now (`LIMITS 1 yes 8 "note"`, `KEEPCUT x=keep`), and below it says "Paste it in our chat".

**Never ask twice.** Create `LOCKED.json` at the repo root: every RATE and KEEPS id from `r11/` to `r19/` switcher configs, with the round and his answer where DESIGN-PLAN records it. `judge.py` fails a round whose `rate.json` names a locked id, or names a keep-or-cut item for a piece that is already locked. No "Locked so far" recap lines anywhere in the flow either: it shows only what's new.

The old `&review=1` panel and the canvas board pages stop with R19. Keep `switcher.js` working on r19 and older, but don't use it in r20.

## Part 2 · The round: money out and money rules
Every new screen is light (the app's sky, or a Pool's tint inside a Pool), uses DESIGN.md's parts, has one sun, and says Deposit for money in and Withdraw for money out. Example names, photos, banks and amounts are labelled. Banned words still apply (never "owes", "split", "fronting" or "instant"). Take the familiar patterns from Mobbin and name the app and screen in `r20/REFS.md`:
- Cash App's Cash Out;
- Apple Card's declined notification and its card screen;
- Step's or Greenlight's per-card controls;
- Apple Screen Time's limits;
- Spotify Wrapped and Instagram stories for the recap;
- Partiful's event recap.

The example Pool is Cabin weekend, organised by Kayla (6 people). The money is labelled as an example:
- $480 deposited in all, $140 spent, $340 left;
- you deposited $120, so your share is 25%, or $85.

### 1 · LIMITS: the organizer's spending rules (pick: 2 options)
They live in the Pool's settings (Pool page header, then Pool settings, then Spending). New Pool's "How money works" step seeds them: who can spend and, new, an optional "Spending limit" row.
- **Option 1, one rule for everyone:**
  - one row, "Each card can spend up to $50 a week", with the locked keypad and a Week / Purchase segment;
  - "Where cards work": iOS switches for Food and drinks, Groceries, Travel and stays, Rides, Fun, Shopping, Everything else;
  - an "Exceptions" list under it (a face, then their own limit).
- **Option 2, each person's card:**
  - the members as a row of small Pool cards with their faces;
  - tap one to set that card's limit and where it works;
  - one "Same for everyone" switch at the top.
- **Shared by both:**
  - Only the organizer edits. Everyone else sees their own rule, read-only, on their card screen: "$32 of $50 left this week".
  - A change becomes one line in the Pool chat ("Kayla set cards to $50 a week"), never a moment.

### 2 · DECLINE: a declined card says why (one design, five states)
- **The notification** (an iOS Lock Screen notification, drawn as in R19): "Declined at Trader Joe's · $64 · Your card's limit is $50 a week. Ask Kayla to raise it." It's private: never a moment, never in the chat unless you ask.
- **Opening it shows your card screen.** One quiet row sits at the top, with one action per reason:
  - over your limit, "Ask Kayla to raise it" (it opens the Pool chat with the ask written; Kayla approves it with the locked hold-to-approve glass, and that raises the limit);
  - not enough in the Pool, "Deposit";
  - a place this Pool's cards don't work, "Ask Kayla";
  - card frozen, "Unfreeze";
  - a deposit not cleared yet, "Works Wed, Dec 30".
- Write each reason's line short and kind. They map to Fluz's decline codes, which test 3 records, so list them in `BUILD-NOTES.md` as placeholders.

### 3 · SHARE and WITHDRAW: your share, and taking it out (one design)
**Your share** is on your card screen and in Pool settings: "Your share · $85". Tapping it opens one plain line: "What's left comes back the way it came in. You deposited 25% of this Pool, so 25% of what's left is yours."

This is the rule I propose: what's left, in proportion to what each person deposited. The alternatives are worse:
- **What you deposited minus what your card spent** punishes whoever paid for the group dinner on their card.
- **An even share** punishes whoever deposited more.

Put the rule in the item's question so he confirms it or changes it.

**Withdraw** (Cash App's Cash Out pattern):
- the locked keypad, at most your share;
- "To · Your bank ••••4417" (an example);
- "Fee $3.00 · You'll receive $57.00", shown before the confirm;
- the arrival as a conservative date, labelled until test 6 decides it;
- Face ID, then done;
- the Pool's total drops with the water.

The group sees one line in the Pool chat ("Sam withdrew $60"), not a moment.

### 4 · LEAVE: leaving a Pool (one design)
Pool settings, then Leave Pool, opens a sheet: "Leave Cabin weekend?". With a share it offers:
- "Withdraw $85" (the $3.00 fee shown, "You'll receive $82.00");
- "Leave it for the group", a quiet second line.

Your card closes and comes off Apple Wallet, and the sheet says so. The organizer can't leave before handing the Pool to someone (a list of faces).

### 5 · ENDING: closing a Pool and its recap (pick: 3 options; the signature moment of the round)
Kayla ends the Pool (Pool settings, then End Cabin weekend). Everyone gets "Cabin weekend is ending" and opens the recap:
- the best photos;
- who was in (faces);
- the plan;
- "$1,240 spent together · 14 moments · 6 of you".

It ends with each person's own choice:
- "Keep $85 for our next Pool", the sun choice: no fee, and the money waits in a Pool called "Next plan" that anyone can rename;
- "Withdraw $85", the $3.00 fee and "You'll receive $82.00" shown.

Something to keep and share: "Save" makes an image, "Share" uses the iOS share sheet.
- **Option 1, the water drains** (Pool's own): the Pool page's water drains slowly while the moments' photos float up out of it one by one. It ends on the still, empty Pool with the line, the faces and the choice.
- **Option 2, the story** (Spotify Wrapped and Instagram stories): full-screen pages you tap through, with a progress bar on top. The best photo, then who was in, the plan, the numbers, and last the choice and Share.
- **Option 3, the pile** (the invite's locked physics, which he rated "very interactive and unique"): every photo from the Pool lands on the water as a loose pile you can drag and flick. The numbers line, the faces and the choice sit under it.

### 6 · RETURNED: a deposit that came back (one design)
This is private to the member, as a notification and on the card screen: "Your $50 deposit came back. Your bank sent it back. Your card is paused until you deposit $50 again." The action is "Deposit $50". Their share drops by $50, and the group sees only the Pool's total correct itself. Never "owes", "debt" or "recover".

### 7 · CARD: the card screen with our card partner's frames (one design, one pick)
This is R15's locked card screen with the R19 Wallet rule:
- Add to Apple Wallet is the sun until the card is added, then Tap to pay.
- Details, top right, sits behind Face ID and opens the number, expiry and CVV in our card partner's secure fields, drawn as labelled stand-ins on Pool's card face.
- The limit line from item 1 and the share row from item 3 sit under the card.
- "Your card is ready" drops "Show card details". Its one job is Add to Apple Wallet.

**The pick: Freeze or Lock.** R15 froze the card into ice, but since R16 ice means a missed streak week ("Your money and cards work as normal").
- **a.** Keep "Freeze" with R15's ice.
- **b.** "Lock", with a padlock that closes over the card and no ice (Apple Card's lock).

Show both on this item's segmented control.

## Keep or cut
Only the small new pieces each item adds, each with its own clip (for example the drain's photos floating up, or the limit line on the card). None of R19's pieces.

## Checks (speed rule: targeted checks while iterating, the full suite once at the end)
- 390×844 and 390×664 stills of every state; clips of the moving ones; one sun per screen; the contrast rule; 16/14/13 body text; the banned words, plus "owes", "debt" and "recover".
- The rate flow on a real iPhone 15 in Safari through BrowserStack: the start screen, an item, the sheet, the end screen, and tilt and haptics working inside it.
- `LOCKED.json` enforced.
- R19's suite still passes.

Then write `r20/JUDGE.md` (pool-taste is the rubric, and judges see only the new screens) and report to me with the stills. Don't commit or deploy.
