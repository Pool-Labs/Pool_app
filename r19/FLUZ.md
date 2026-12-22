# R19 · 19e: onboarding fitted to Fluz (22 Dec)

His Fluz requirements (from Fluz's "Solution Plan for Pool" draft of 28 Oct, the #fluz-pool flow-of-funds chart and Vince's emails of 28 Oct to 4 Nov), and what each one changes in R19. Keep all three options. In the UI, Fluz is always "our card partner" (no partner or bank name on screen). Build work (APIs, webhooks, ledgers) is in `BUILD-NOTES.md`, not here.

## 1 · One sign-up (Pool creates the member's Fluz wallet)
- No separate partner-account step anywhere. Sign-up creates both the Pool account and the wallet.
- **Name** becomes first and last name, as on your ID, with the line "It goes on your card." The @ stays the social handle.
- **New: email**, one short screen after the name. It uses iOS AutoFill (keyboard suggestion) and says "Receipts and card updates go here." It's needed for the wallet and the check; whether the wallet needs it at sign-up is still open with Fluz.
- **Under Continue on the last sign-up step (birthday)**, one small line: "Continuing creates your Pool account and your wallet with our card partner. Terms · Privacy" (example links). Which consents Fluz needs, and when, is still open.
- The KYC fee is waived, so no fee is shown anywhere.

## 2 · The check (KYC): confirm, don't re-type; instant; three fallbacks
- **Why:** three plain rows:
  - Confirm your details: we fill them in.
  - A quick check: usually right away.
  - Link a bank account in your name.
- **Confirm your details** replaces the details form. It's a confirm list, not a form:
  - Name, birthday, phone and email come prefilled from sign-up, each row with Edit.
  - The only field to type is the home address, with AutoFill and address suggestions.
  - The SSN is not asked here (it's a fallback, and open with Fluz).
  - The sun says "Confirm".
- **The check** is quick: the water rises for about 1s, then passes. Keep "Checking…" honest and short.
- **New, `&idv=mismatch`: "We couldn't match your address"** (or name). It names the detail that didn't match and shows what was sent, with Edit and "Check it matches your bank statement". Under it, "Other ways to check", three rows:
  1. Add your Social Security number.
  2. Scan your ID.
  3. Check with our card partner.

  Talk to a person stays. Never a dead end.
- **New, `&idv=ssn`: the SSN screen.** Nine digits, masked, with show or hide, and "Used once for this check. Never shown in Pool." Whether it's all 9 or the last 4 is open with Fluz; build all 9.
- **The ID scan and selfie** stay as they are (the second way).
- **New, `&idv=widget`: the partner's own check, framed by Pool.** Pool's sheet chrome, then a bordered partner area labelled "Secured by our card partner · Example" holding a neutral placeholder of their widget (the partner's standard look, not Pool's). Pool never draws inside it.
- **In review** stays as the outcome when the partner needs longer, with a stated time (example) and Talk to a person. Never a dead end.

## 3 · Cards: one per member per Pool, only after the check and joining a Pool
- A card exists only once the check has passed **and** the member is in a Pool:
  - Home with no Pool has no card (already true in option 3).
  - In option 1, the solo path ends on Home with no card. The invited path gets its card when they jump in.
- **The card face at launch is the partner's standard design.** Build it as a neutral standard card (ink, a plain generic mark, "Example · partner's standard design"), never Pool's photo-and-water art.
  - Pool's own card look (the Pool's photo and water on the card) is "Coming".
  - The R16 card looks become a later unlock.
- No ATM or cash anywhere in the copy.

## 4 · Card reveal and Apple Pay go through the partner's component
- **"Show card details" and "Add to Apple Wallet" live inside the partner's secure component:** a framed area in Pool's view, with a small line "Secured by our card partner". Pool's own black Add to Apple Wallet button (r19.js line ~637) is removed; the Wallet button sits inside that frame, as the partner's.
- **Pool never draws the card number.** Pool's own rows may show "•• 4417" (whether Pool may show the last 4 and the holder name is open with Fluz).
- **Option 3:** the cover is Pool's, the card under it is the partner's component.
  - The cover carries the Pool's photo, "Your card for Cabin weekend" and the member's name writing onto the cover as they confirm.
  - When the check passes, the cover peels away to show the partner's standard card in its frame. The peel waits until the component has loaded; in the prototype, a short loading state on the frame.
  - The bank's drop now falls into the Pool's water at the bottom of the sheet, not into the card (the partner's card has no water).

## 5 · Adding money: ACH from your own bank, ready 5 days later
- **Bank step:** "Link a bank account in your name". Bank accounts only: no debit card or "instant" option. The manual route stays ("takes 1–2 business days to confirm", open with Fluz).
- **Replace every "usually 1–3 business days"**, at r19.js lines ~596, 636, 658 and 1022 plus anything else, with honest timing:
  - Headline line: "Ready to spend Sat, Dec 27" (today plus 5 days, from the device date, labelled example).
  - Explainer, once: "Money from your bank takes 5 days to clear. Everyone in the Pool sees your add right away."
  - Calendar or business days is open with Fluz.
- **The add timeline:**
  - "Today · $50 leaves your bank"
  - "Sat, Dec 27 · ready to spend"
  - With Add automatically on: "Every Friday · $20 leaves your bank, ready 5 days later".
- **New: the "money on its way" state** (`&settle=1` shows it settled):
  - **The Pool page:** the big number is what's ready to spend ($340), with a line under it: "+$50 on its way · ready Sat". The Pool's water shows the incoming money as a lighter band on top of the settled water, the same surface and tilt, no dashed lines. When it settles, the band deepens into the water (one soft drop sound, a light haptic).
  - **Home's Pool tile:** "+$50 on its way" under the amount.
  - **The moment in the chat or feed:** "You added $50 · ready to spend Sat". The group sees it now.
  - **The card row:** "$0 to spend now · $50 ready Sat, Dec 27".

## 6 · Option 3 copy: "ready" is true, "ready to spend" isn't yet
- After the peel: "Your card is ready." Subline: "Add money to start spending."
- After the add: "$0 to spend now · $50 ready Sat, Dec 27".
- Never "ready to spend" before the deposit clears.

## 7 and 8 · Organizer controls, declines, withdrawals
Not in onboarding. They go to R20 (see DESIGN-PLAN). Don't build them in 19e.

## Checks for 19e
- No "1–3 business days", "instant", "ATM" or "cash" (as money) in R19 copy.
- No Pool-drawn card number anywhere.
- The Wallet button only inside the partner frame.
- The card face is the partner's standard card on every R19 step.
- A card is shown only after the check passes and a Pool is joined.
- The mismatch, SSN and widget states reachable and stilled at 844 and 664.
- The on-its-way state on the Pool page, the tile, the moment and the card row; and its settled state.
- Every new edge meets the contrast rule (ΔE00 ≥ 12); body text at 16, 14 or 13 only; one sun per screen.
- The R18 regression still passes.

Version `?v=19e`. Update STRUCTURE.md, the panel steps (RATE stays the same 7 ids; add mismatch, ssn, widget and onitsway to the steps), and re-shoot the stills and clips that changed. Don't commit; report briefly with the key stills.
