# Fluz: questions, business verification and the sandbox plan (24 Dec 2026)

Pool's card partner is Fluz (docs.fluz.app). In the app it is always "our card partner", never Fluz's name. We're running two tracks in parallel (his call, 24 Dec): design keeps going (R19 ratings, then R20), and the Fluz side runs alongside: questions to Vince, Pool Labs Inc's business verification (KYB), then a smoke test and six sandbox tests the day the sandbox opens.

Sources: Fluz's "Solution Plan for Pool" draft (28 Oct; in the Project as `claude/fluz-solution-plan-2026-10-28.md`), Vince's emails (28 Oct to 4 Nov), the Fluz section of `BUILD-NOTES.md`, and Fluz's public docs (read 24 Dec): `kyb-overview.md`, `quickstart/onboard-businesses.md`, `concepts/environments.md`, `digital-wallet-push-provisioning.md`, `build-a-platform/secure-elements-overview.md`.

## Rules for whoever runs this (person or Claude)

- **No secrets in chat.** API keys, OAuth client secrets, SSNs and passwords go straight into Fluz's forms or a local `.env` that is never committed. Never paste them into a chat, a doc or a commit.
- **Staging uses only test data.** Fluz's rule: no real customer details, no real financial data, no PII in staging.
- **Never call `revealVirtualCardByVirtualCardId`.** It returns the card number to our server and needs PCI DSS. Card numbers only ever show through Secure Elements, in Fluz's own frames.
- **Treat a provisioning link as a secret.** `getCardProvisioningUrl` returns a link that works for about 5 minutes. Never log it or store it.
- **Ask before anything that sends, signs or pays:** emails to Fluz, accepting terms, submitting KYB, moving money, even test money.
- Write every result into this file under its test (date, what happened, the raw response with secrets removed), so the design rounds can use it.

## 1. Questions for Vince

The ones that change what we build come first.

**A. Apple Pay and Google Pay** (the plan and the docs disagree)

1. Your plan says members add their card to Apple Pay and Google Pay "from inside the Pool app, so the member never leaves the app." Your docs say `getCardProvisioningUrl` opens an App Clip on iPhone and the Fluz app on Android. Which one is it at launch?
2. If it's the App Clip: whose name and image does it show (Fluz's, or Pool's)? Can it say Pool?
3. On Android, does the member need the Fluz app installed to add the card to Google Pay? Do you support Samsung Wallet too? (Our plan: the card works once it's in Apple Wallet, Google Wallet or Samsung Wallet.)
4. Is there a path for Pool to add the card from inside its own app? On iPhone that's Apple's In-App Provisioning: your side returns the encrypted card data for Apple's add-card sheet. Who would hold Apple's entitlement, and would you ask Apple to allow-list Pool's app (Team ID, Adam ID, bundle ID)?
   - Later, could Pool tap to pay from its own app without Apple Wallet? In the US, Apple's NFC & SE Platform (iOS 18.1+) lets an approved app pay at terminals itself. It needs Apple's entitlement, an agreement with Apple, and the issuer's support (Mastercard's Wallet Services, July 2026, is built for this). Would you support it, and on which card network are Pool's cards?
5. Can you list Pool's app on each card's Wallet details (Apple's `associatedApplicationIdentifiers`)? That lets Pool show "Added to Apple Wallet" and open the card for Tap to pay from inside Pool.
6. Is there a webhook or a field that tells us when a card has been added to Apple Pay or Google Pay?
7. Is Pool's card program enabled for wallet tokenization? Your docs return `OFFER_NOT_TOKENIZATION_ELIGIBLE` when it isn't.

**B. The card**

8. Can Pool draw its own card face in the app (our art, with your Secure Elements digits placed on it) before the custom card-art review? Wallet would still show your standard design.
9. Can Secure Elements fields have a transparent background? Which origin should a WKWebView in the iPhone app allow-list, or is a native SDK coming? Can a member copy the card number?
10. Can Pool show the last 4 digits and the holder's name in its own screens?
11. When could custom card art ship, and can we see your standard card art as it appears in Wallet?

**C. Money**

12. Does a new member's card spend $0 until their own first deposit clears, even when the Pool's shared balance already has money?
13. Is the hold 5 business days or 5 calendar days, and is it counted per deposit?
14. Which account holds a Pool's shared balance: the organizer's, or a Pool-level account?
15. What are the limits per transaction, per day and per deposit?
16. Can a member link a bank by account number (test deposits) if they can't sign in through Plaid?
17. On a returned ACH deposit: what happens on your side, and can our server freeze that member's card automatically?
18. When a Pool ends and someone keeps their share (his call, 30 Dec: "keep / withdraw any time, so your next plan is ready and you don't have to wait"): where does it sit in the meantime, can it move into another Pool with no withdrawal, fee or new hold, and does it stay spendable the moment it moves? The app says "without the 5-day wait", so this must be true before launch.
18b. When a member deletes their account (R20c): can one withdrawal carry their shares from several Pools and their kept money, for one $3.00 fee, or is it $3.00 per Pool? If a deposit is still clearing, can it go straight to their bank when it settles? How long must you and we keep their records?
18c. A gas station can hold up to $175 on a card. Does the hold lower the Pool's shared balance for everyone until it settles, does a webhook carry both the held and the final amount, and can a card cap the hold?

**D. Onboarding and the sandbox**

19. Which fields exactly do you need for member KYC? Is the SSN all 9 digits or the last 4? Is email required when the wallet is created? Which terms and consents must the member accept, and when?
20. For Pool Labs Inc's KYB: what do you need from us (documents, owners), and how long does it take? Can we get sandbox credentials while KYB is in review?

## 2. Business verification (KYB): what to have ready

From Fluz's KYB docs (`registerBusiness`, `kyb-overview.md`). Reviews "typically resolve within one to two business days". The sandbox opens once KYB is approved.

| Item | For Pool Labs Inc | Status |
| --- | --- | --- |
| Legal name and structure | Pool Labs Inc., Delaware C-corporation | Have |
| State of incorporation | Delaware (September 2026, through Every.io) | Have |
| Tax ID (EIN) | The EIN letter from the IRS | Check that Every.io got one; download the letter |
| Formation documents | Certificate of incorporation (and bylaws) from Every.io | Download |
| Legal address | A real, verifiable street address, not a PO box (Fluz rejects one it can't verify: `BS-0002`) | Decide which |
| Category and nature of business | From Fluz's `getBusinessCategories`; "A group money app: friends pool money for a shared plan, and each member gets their own virtual card per Pool" | Write |
| Intended use of the account | Platform: issuing member wallets and cards, ACH deposits and withdrawals | Write |
| Website | poolapp.co | Have |
| Owners with 25% or more | Everyone at 25% or more must be listed and verify themselves | **See below** |
| Control person | Hussam (CEO and CFO) | Have |
| Applicant's identity | Hussam: SSN check (US person), date of birth, home address, phone, email, typed only into Fluz's own form | Ready on the day |
| Volume expectations | 10,000–20,000 users by month 6, about $100 a month each on cards, $1M–2M monthly volume (the plan's numbers); expected deposit and Pool sizes | Confirm numbers |

**The owners question.** Fluz lists every owner at 25% or more, and each one verifies themselves. Make sure the cap table on the day of submitting matches who really owns the company: any share repurchase still pending should be finished and documented first (board consent, the repurchase notice, the updated cap table). Otherwise that holder has to be listed and verify. A lawyer or Every.io can confirm the paperwork.

## 3. The sandbox: a smoke test and six tests

Fluz's staging: web app `https://uni.staging.fluzapp.com`, developers area `/for-developers`, GraphQL `https://transactional-graph.staging.fluzapp.com/api/v1/graphql`. Staging is a separate sign-up with its own keys; a new staging account starts at $0 (ask the Fluz contact to fund it, or deposit from a test bank). Restricted capabilities (`registerUser`, `VERIFY_KYC`) are switched on per application.

**Test 0 · Smoke.** Create the staging app, OAuth client and scopes (register user, KYC, spend accounts, deposit, funding sources, balance, create/view/update virtual card, withdraw, transactions, declines). Register webhooks (transaction created, updated and declined; KYC status; deposit status; withdrawal status; KYB status) at a public test endpoint. Pass: an authenticated GraphQL call works; a test webhook arrives and its signature verifies.

**Test 1 · One sign-up makes the wallet and the check.** Register a test member with the fields Pool collects at sign-up, then run the KYC autofill. Then run a deliberate mismatch.
- Pass: the wallet exists and KYC passes synchronously (record how many seconds); the mismatch returns a reason we can show, and each fallback (SSN, document, widget) can be started.
- Decides: the exact KYC fields, the SSN question, and the confirm-not-type design in R19.

**Test 2 · Money in, and the hold.** Link a test bank (Plaid sandbox), deposit $50 into a Pool's shared balance, then follow its status until it settles. Two members: A deposits; B, who hasn't deposited, tries a test purchase.
- Record: pending and available amounts at each step, the settle date the API gives, whether the count is calendar or business days, and whether B can spend.
- Decides: questions 12–14 and R19's "Works once your $50 clears · date".

**Test 3 · Cards on one balance, with controls.** Issue a card for each member on the same balance. Set a per-card limit and a merchant-category limit. Make a purchase over the limit and one in a blocked category.
- Pass: both are declined with reason codes, and the decline webhooks arrive; record every code, so R20 can write the message for each.

**Test 4 · Card details through Secure Elements.** Mint a reveal token (`POST /v1/client-token`, `purpose: "reveal"`) and mount the card viewer in a test page on an allow-listed origin. Then run the same page in a WKWebView in an iPhone simulator.
- Try a transparent `backgroundColor` and Figtree (`isAllowedFontFamily`).
- Pass: the number shows in Fluz's frames, and no request to our server ever carries the number (check the server logs).
- Decides: question 9 and how R19's card details look on the real card face.

**Test 5 · Add to Apple Wallet.** For an ACTIVE card, call `getCardProvisioningUrl` and open the link on a real iPhone (and an Android phone).
- Screen-record every step: App Clip or not, whose name, the Apple sheets, how you get back to Pool.
- Then try Google Pay on Android.
- Pass: the card lands in Wallet and can pay at a test terminal if staging allows it.
- Decides: questions 1–7 and the 19i flow in the prototype (`/r19/?r19=cardsheet`, `&wallet=native` for the in-app version).

**Test 6 · Money out, closing, and a returned deposit.** Withdraw a member's share to their test bank (record the $3 fee and what they receive). Close a Pool, with one withdrawal per member. If staging can simulate a returned ACH, run one after a spend.
- Pass: the fee shows before confirming in the response we'd display; every webhook arrives; our ledger stays right after the return.
- Decides: R20's withdrawals, closing a Pool and the returned-deposit message.

## 4. Add to Apple Wallet: what has to happen

The design is in the prototype (19i): `/r19/?ob=2&new=1&path=invited&pend=1&r19=cardsheet` (add `&wallet=native` for the in-app version). Until the card is in Wallet, Apple's own button is the card screen's main action. After that, Tap to pay presents it.

**For launch, through Fluz's link (what their docs describe):**
- Fluz enables tokenization for Pool's program and confirms how the App Clip looks (questions 1–3, 7).
- Pool's server calls `getCardProvisioningUrl` (scope `CREATE_VIRTUALCARD`, the member's user token) when the member taps the button, and hands the link to the app. The link lives about 5 minutes, so it's fetched on tap, never ahead of time.
- The app uses Apple's own `PKAddPassButton`. Apple's rules: never a homemade button, and nothing between the button and the first provisioning screen. Once the card is in Wallet, hide the button and show "Added to Apple Wallet".
- To know the card is in Wallet, and to open it from Tap to pay (`PKPassLibrary.present`), Fluz must list Pool's app IDs on the card's Wallet details (question 5). Without that, Pool can't tell. Tap to pay then explains the side-button double-click instead.

**Later, natively (no App Clip):**
- Apple's In-App Provisioning entitlement and allow list. Apple's page is written for card issuers; it says the issuer requests it, and Apple grants it only for a production app (Team ID, Adam ID, bundle ID).
- So create the App Store Connect app record early to get Pool's Adam ID. Pool Labs Inc already has an Apple Developer organization account.
- Fluz's side returns the encrypted card data for Apple's sheet (question 4).
- Testing happens in production through TestFlight. App Review needs a demo account and a video of the flow.
- Android: Google's push provisioning, or Fluz's app link (question 3).

**Tap to pay without Apple Wallet (his question, 25 Dec):** not at launch. On iPhone, tapping to pay from Pool's own app goes through Apple's NFC & SE Platform (US, iOS 18.1+). It needs Apple's entitlement, a commercial agreement and fees, PCI and security standards, and the issuer's support (question 4). Until then, Apple Wallet is the way, and the app makes adding the card the main step (19j).

## Results

(Filled in as each test runs.)
