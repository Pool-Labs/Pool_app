# Pool: build notes (everything left for the build stage)

Read this with `DESIGN.md` (the system) and `DESIGN-PLAN.md` (the rounds and their locks) before writing the build spec (step 12 of the plan). The design rounds keep adding here whatever belongs to the build, so nothing gets lost between design and code. Sources: the rounds' docs in the claude.ai Project "Pool app" (`claude/app-design-round-*.md`, `claude/retention-and-agent-playbook-notes.md`).

## Decisions
- **Native iPhone first, Android right after** (his call, 20 Dec 2026). Build iOS in SwiftUI with Apple's own controls. The design leans on what native does best: haptics (Core Haptics), tilt (Core Motion), Apple Wallet (push provisioning of the virtual card), App Intents (Siri, Shortcuts, Spotlight), Live Activities and widgets, App Clips, and Apple's on-device model. 88% of US teens own an iPhone (Piper Sandler, spring 2025). Android follows; keep `DESIGN.md`'s tokens platform-neutral so it ports.
- The old Expo / React Native build is retired. The prototypes in `r6/`–`r19/` are the design reference, not code to port.
- **The signature action is "an add or a spend the group sees"** (adopted 20 Dec). Every screen says which step of that loop it serves: a cue (a plan, a friend's add, a reminder they set), the action (add or spend), the outcome (the water rises, a moment posts), what they learn (friends react, the goal gets closer).

## Setting up the agents (from Greg Isenberg's guide, 18 Dec)
- Connect the coding agent to Xcode: Xcode 26.3+ Settings → Intelligence → allow external agents, then `claude mcp add --transport stdio xcode -- xcrun mcpbridge`. Add XcodeBuildMCP (`npx -y xcodebuildmcp@latest init`) to build, run the simulator, tap through and read logs with Xcode closed.
- Skills: SwiftUI Pro (`npx skills add https://github.com/twostraws/swiftui-agent-skill --skill swiftui-pro`); add others from Paul Hudson's Swift Agent Skills list when the agent keeps getting the same thing wrong. The App Store Connect CLI (`asc`) for TestFlight uploads and store text; the agent prepares, Hussam presses submit.
- `AGENTS.md` at the top of the app repo (plus `CLAUDE.md` with one line, "read AGENTS.md"). Rules to start with: read AGENTS.md, DESIGN.md and this file before any task; build and run after every change and check a simulator screenshot before saying it works; Apple's standard controls (no custom tab bars except the locked one); an accessibility identifier on every button, field and screen; a demo mode filled with realistic Pools, people and moments (labelled examples); never edit the Xcode project file by hand; one screen at a time, then "make it simpler"; ask before deleting files, changing prices or submitting anything to Apple.
- A `taste/` folder: the pool-taste skill, `DESIGN.md`, and the locked rounds' stills with one line each on why.
- Review with a different model than the one that built (models go easy on their own work), plus an anti-AI-look pass.

## Native features the design already assumes
- Haptics map (every money moment, the tick of a keypad, ice cracks, the splash); tilt (the water, Sunlight on the Messages sun, the web page's water). Web prototypes fake these; the app uses the real APIs.
- Apple Wallet: add each person's Pool card (push provisioning through the card partner).
- App Intents: "Add $20 to Cabin weekend", "What's in Friday dinners?", "Start a Pool". Add intents for the three things people do most.
- Live Activities and a widget (Round 1b research): a Pool filling toward its goal, a plan today. A widget (not a Live Activity, which can't last 5 days) can also show money on its way and the day it's ready to spend.
- **An App Clip for invites**: today the invite web page says "Get Pool to jump in"; an App Clip could let a friend jump in from the link without installing the full app first. Check what an App Clip may do for identity and money.
- Apple's on-device model for Drippy's small jobs (summarize the chat, tag a spend, pull the details out of a receipt or a typed plan), with a fallback for phones without Apple Intelligence. Bigger jobs on a server model.
- Notifications: ask only after the first useful moment (after Jump in, after starting a Pool), with a soft ask first; every notification deep-links to the exact moment or Pool, never Home.

## Money and trust (locked in the rounds)
- Never "instant"; adds from a bank land as "On its way". The wrong-pool guard (nothing preselected from the +) and the duplicate guard. The $3 withdrawal shows as a partner fee. No real bank named in the design; the build uses the real partner's names where the law requires.
- Streaks and rewards never touch money; celebrate the group, never a dollar amount (Robinhood's Massachusetts settlement is the warning case).
- A card shown in a chat, an invite or a link preview never carries a holder name or card number.

## Onboarding and the trust moment (R19, 20 Dec; the design is in `r19/`)
- **Message the founder, one Pool team chat (19j, his ask 25 Dec).** Every trust screen has a quiet "Message the founder" (never popping up), and it opens one support thread per member, "Pool team": Hussam's hello first, then any teammate can reply and the whole team sees every message (the biggest complaint in `r19/COMPLAINTS.md`: no human). The same thread is pinned at the top of Messages and in You ("Chat with the Pool team"). Build it on Pool's own chat (the DM infrastructure), with a shared team inbox behind it (assignment, internal notes, who's replying, an SLA dashboard), and team members marked with a verified tick so nobody can pose as Pool. No reply-time promise unless it comes from live data. Never a bot dressed as a person; if AI ever drafts, a person sends. Needs Hussam's real photo and the team's.
- **Notifications: ask after the first minute, not at the join (his call 27 Dec: the quiet-from-the-join version was cut).** iOS: request authorization from the soft ask's "Turn on", after the first moment in a Pool. Android 13+: the `POST_NOTIFICATIONS` runtime prompt at the same moment.
- **The card works once it's in a phone wallet (his call 27 Dec).** On iPhone: Apple's `PKAddPassButton` is the main action on "Your card is ready" and on the card screen until it's added; "Not now" continues, and Home's card row says "add to Apple Wallet" until then. On Android: Google's official "Add to Google Wallet" button (brand rules: never recoloured or relabelled) and Samsung Wallet where Fluz supports it (FLUZ-SANDBOX question 3). Google Wallet and Samsung Wallet are two different apps: Google Wallet runs on any Android phone with NFC, Samsung phones included; Samsung Wallet runs only on Samsung Galaxy phones. Each is a separate push-provisioning integration on the issuer's side (Google's push provisioning API, Samsung's own), so Fluz has to support each one. Launch with Google Wallet for every Android phone; add Samsung Wallet only if Fluz supports it. Tapping to pay inside Pool without a wallet is a later path: Apple's NFC & SE Platform in the US (entitlement, agreement, issuer support; question 4). Open: whether "Show card details" (for online checkouts without Apple Pay or Google Pay) stays available before the card is in a wallet.
- **The link preview moves (19j):** every invite link page carries `og:video` (a 5-second 1200×630 mp4 loop of the card with the Pool's water swelling, about 70 KB) beside `og:image`; Messages plays it inline, muted. Generate one per Pool colour (and per cover) server-side when an invite is created.
- **The money-in word is "Deposit" on the first-minute offer (his 18g call, 25 Dec: "Deposit $50").** The + and the moments ("Kayla added $40") still say add; settle one verb app-wide in R20.
- **The code fills itself:** SMS one-time codes with `textContentType = .oneTimeCode` and the domain-bound SMS format, so iOS offers the code above the keyboard. Phone sign-in through the identity partner, with a fallback for a wrong number.
- **The check:** Fluz runs it (see the Fluz section below): Pool sends what sign-up collected, the member confirms, the result comes back right away; the fallbacks are the SSN, an ID document, then Fluz's own widget. Every state in `r19/` (`idv=mismatch`, `idv=ssn`, `idv=scan`, `idv=widget`, `idv=review`) maps to a real Fluz state.
- **Linking a bank:** ACH only, from a bank account in the member's own name (no debit, no instant deposits), through the bank-linking flow Fluz supports, plus the manual route if Fluz allows it. The design shows only example banks; the build shows the real list.
- **Timing is always honest:** every deposit is held 5 days before it can be spent, so the app says "ready to spend <date>" from the real settle date; no "instant" and no "1–3 business days" anywhere. Add automatically is off by default, shows its whole schedule (each add ready 5 days after it leaves the bank), reminds the day before, and stops any time.
- **Invites reach the Pool first:** the invite link is a deferred deep link (and later an App Clip), so a friend who installs from Kayla's link lands on her invite, signs up with only the basics, and is in her Pool before any money step. The trust sheet comes at the first add.
- **Face ID** is asked right after the first add, to open Pool; notifications are asked after the first useful moment with a soft ask first.
- **Under 18:** the birthday step stops sign-up kindly; check what the card partner allows before deciding on teen accounts.

## The card partner: Fluz (from Fluz's "Solution Plan for Pool" draft of 28 Oct, the #fluz-pool flow-of-funds chart and Vince's emails of 28 Oct to 4 Nov; added 22 Dec)
The design side of this is in `r19/FLUZ.md` (19e). The build side:
- **One sign-up.** When Pool's sign-up finishes, the server creates the member's Fluz wallet. There's no separate Fluz account step, and the KYC fee is waived for the MVP. Store the wallet id on the member, and record which terms and consents were accepted and when.
- **KYC through Fluz's autofill path.**
  - Send the fields Pool already holds (likely name, address, date of birth, phone, email). The member confirms; nothing is re-typed. The result comes back right away.
  - On a mismatch, offer the fallbacks in order: SSN, ID document, then Fluz's verification widget (hosted or embedded).
  - Listen for status webhooks for anything that doesn't resolve right away. Nobody adds money or gets a card before KYC passes.
- **Cards.**
  - One virtual card per member per Pool, all drawing on the Pool's one shared balance.
  - Issue it when KYC has passed and the member has joined that Pool.
  - No ATM or cash.
  - Launch cards use Fluz's standard design; Pool's own card art is a later addition (the R16 card looks wait for it).
- **The card component (PCI), from Fluz's docs (docs.fluz.app, read 22 Dec).**
  - **The server-side reveal** (`revealVirtualCardByVirtualCardId`, scope `REVEAL_VIRTUALCARD`) returns the number, CVV and expiry to our server, and needs PCI DSS certification. Never use it.
  - **Use Secure Elements Card Reveal**, the `@fluz/secure-elements` JS SDK. It loads from Fluz's CDN `<script>` (not npm) and exposes `FluzSecureElements`.
    - Our server mints a short-lived token with `POST /v1/client-token` (`purpose: "reveal"`, `virtualCardId`).
    - The client calls `createCardViewer({ clientToken, loadToken, frameHostOrigin, fields: ["pan","expiry","cvv"], style })`, then `mount()` into our own container, then `reveal()` / `reveal("cvv")`, and `setMask(field, true)` to hide again.
    - Each field is its own sandboxed iframe, placed wherever our layout puts it.
    - `style` takes `color`, `fontSize`, `fontWeight`, `fontFamily` (allowlisted system or Google fonts; check Figtree with `isAllowedFontFamily`), `textAlign`, `letterSpacing`, `wordSpacing`, `width`, `height`, `border` and `backgroundColor`. A transparent background isn't documented.
    - Our origins must be allow-listed by Fluz, and the CSP needs `frame-src` and `script-src` entries.
  - **The iPhone app.** No native SDK is documented, so the SwiftUI app hosts the reveal in a WKWebView: a small Pool page with the three fields, laid over or inside Pool's own card view. Ask Fluz which origin a WKWebView should allow-list, or whether a native SDK is coming.
  - **Pool draws the whole card around the digits** (the face, the peel, the water). Only the three fields are Fluz's. Whether Pool may show its own card face in the app before Fluz's custom card art review is open; the prototype has both looks behind `&art=partner`.
  - **Custom card art** (`docs.fluz.app/custom-card-art.md`) is reviewed by Fluz's processor, then the sponsor bank, then the network: 6–8 weeks, plus 1–2 for Visa. Files:
    - virtual: one 1536×969 PNG;
    - Wallet: two 1536×969 PNGs and a 100×100 icon;
    - sample PANs end x3456 (Mastercard).

    Any later change restarts the review. Apple Wallet always shows the approved art, so it's Fluz's standard design until ours is approved.
  - **Push provisioning** to Apple Pay and Google Pay (`docs.fluz.app/digital-wallet-push-provisioning.md`, read 24 Dec; design in `r19/` as 19i, the plan in `FLUZ-SANDBOX.md`):
    - The only call is `getCardProvisioningUrl` (`virtualCardId`, optional `platform`; scope `CREATE_VIRTUALCARD`, the member's user token). It returns a short link that lives about 5 minutes: fetch it on tap, never log or store it.
    - Opened on the phone, it routes itself: an App Clip on iPhone, the Fluz app on Android. Fluz's own plan says the member "never leaves the app", so which one launch uses is open with Vince.
    - The card must be ACTIVE and the program tokenization-eligible (`OFFER_NOT_TOKENIZATION_ELIGIBLE` otherwise).
    - The button is Apple's own `PKAddPassButton` (Apple: never a homemade button, nothing between it and the first provisioning screen). Once the card is in Wallet, hide it for "Added to Apple Wallet".
    - Knowing the card is in Wallet, and Tap to pay opening it (`PKPassLibrary.present`), need Fluz to list Pool's app IDs on the card's Wallet details (`associatedApplicationIdentifiers`). Until the card is in Wallet, the card screen's main action is Apple's button (an iPhone app taps to pay only through Apple Pay).
    - Native in-app provisioning later (`PKAddPaymentPassViewController`, no App Clip) needs Apple's In-App Provisioning entitlement and allow list. Apple grants it to the card issuer's side, for a production app (Team ID, Adam ID, bundle ID), with TestFlight testing and an App Review video. Create the App Store Connect record early for the Adam ID.
  - **Secure Identity Input**, also Secure Elements, can take the SSN in the KYC fallback, so the SSN never touches Pool either.
- **Deposits and the 5-day hold.**
  - A per-member ledger per Pool, with pending and available amounts.
  - Each ACH deposit is pending for 5 days, then settles on Fluz's webhook. The app shows the settle date it's given, never a guess.
  - The group's moment posts at once and the money becomes spendable when it settles.
  - Handle ACH returns, which come after the add has been shown: the moment, the ledger and a kind message to the member.
- **Organizer controls.**
  - Per-member spend limits and merchant-category limits are set as per-card controls through Fluz's API.
  - Every decline comes back with a reason code. Map each code to a short message the member sees, and the organizer where it helps.
- **Returned ACH deposits** (from Fluz's solution plan). A deposit can bounce days after it's credited, after friends may have spent from the Pool. Decide before launch: freeze that member's card, reduce their share, and recover the amount from them. Design the member-facing message (R20).
- **Withdrawals.**
  - Only to the member's own bank, $3.00 each (Fluz keeps the fee), shown with the amount they'll receive before they confirm.
  - Closing a Pool runs one withdrawal per member, and each member confirms their own.
  - Offer "keep it for the group's next Pool" (where that money sits is open with Fluz).
- **Still open with Fluz:**
  - Which account holds the shared balance: the organizer's or a Pool-level one.
  - The limits: per transaction, daily and per deposit.
  - The exact KYC fields, and whether the SSN is all 9 digits or the last 4.
  - Whether the wallet needs email at sign-up.
  - Which consents and terms are needed at wallet creation.
  - Whether the hold is 5 calendar or 5 business days.
  - Whether linking by account number (test deposits) is allowed.
  - Whether a new member's card is really $0 until their own first deposit clears, even when the Pool's shared balance has money.
  - Whether the component can render inside Pool's own view, with Pool's UI around and over it (the option 3 peel needs this).
  - Whether Pool may show the last 4 and the holder's name in its own UI.
  - When custom card art can ship, and whether Pool may draw its own card face in the app before that review.
  - Whether Secure Elements fields can have a transparent background, which origin a WKWebView should use, and whether the card number can be copied.
- **Order of work (Fluz's plan):**
  1. Pool Labs Inc's KYB opens the sandbox. Start it early.
  2. Fluz sets up the Slack channel and docs.
  3. The OAuth app, with scopes for register user, complete KYC, spend accounts, deposit, funding sources, balance, create, view and update virtual card, withdraw, transactions and declines.
  4. Webhooks for transaction created, updated and declined, KYC status, deposit status and withdrawal status.
  5. Then onboarding, pool funding and the ledger; cards, controls and the reveal; withdrawals and close; sandbox testing and go-live.

  The full plan is in the Project (`claude/fluz-solution-plan-2026-10-28.md`).

## Testing before anyone touches it
- One Maestro flow per promise (and per competitor complaint we answer), run on the smallest and largest iPhone; count taps against Venmo and Splitwise for "start a group and add money".
- Sentry (crashes) and TelemetryDeck or PostHog (screens reached, where people stop) in place before the first tester.
- An App Review audit before every submit: no placeholder text or dead buttons; every permission explains what the person gets; **account deletion inside the app**; no other company's name or logo; AI features fail politely without Apple Intelligence; a short note for the reviewer saying where to tap.
- Ask for a rating only right after a win (Apple shows the prompt at most three times a year), never after an error.

## Measuring (from Manu Zürcher's post, 18 Dec)
- Activation: a new person joins a Pool and sees a moment. Repeat: does the signature action twice. Pool retention: Pools with an add or a moment in a week, week over week (the group is the unit). D7 and D30 cohorts by install week. Guardrails: notification opt-outs, blocks, leaving a Pool.
- Experiments: one small change to the core loop at a time, a primary metric and a guardrail, compared by cohort.

## Content and growth (after the build, before launch)
- `complaints.md` (R19 research: what people hate about Venmo, Cash App, Splitwise, Wise, Revolut, in their own words): each App Store screenshot answers one complaint in a few big words; the first slide of every video is one complaint.
- Before launch: 3-slide TikTok slideshows (the problem in their words, a Pool screen, the result) with the Loops waitlist in the bio; judge by comments asking "what app is this?", not views. Track every post in `formats.md`.
- Creators only after one format works three times in a row; Spark Ads only on a video that already won.
- App Store: up to 70 custom product pages, each tied to its own keywords (since July 2025 they show in search); fill the extra US language keyword slots; product page optimization on the first screenshot.
- After launch, three agent departments, each with its own memory (facts, logbook, lessons): customers (reviews, TestFlight feedback, crashes → complaints.md, draft replies), content (the Monday format scrape, hooks, formats.md), the store (rankings, screenshots, releases).

## Still open in design (the build waits on these)
- From the 18g board: which way the Messages sun comes alive (Sunlight, Sunrise or Afloat), Hangouts or Public Pools, Add my $50 or Deposit $50.
- From the R19 board: when the trust moment happens (at the door, at the first add, or with your card); the judges pick "with your card".
- R20: You and settings (account deletion lives here), notifications, leaving a Pool, moving money out, empty, loading and error states, Moments' "You're all caught up", and a Pool's ending with its recap.
- R21: the whole-app pass (the older white screens listed in `r18/STRUCTURE.md`; the rewards shown as one chain: streak → Droplets → looks).

## From his 19m ratings (29 Dec)
- **Card details stay, behind the wallet.** The card works once it's in Apple Wallet (or Google Wallet, or Samsung Wallet where our card partner supports it). Card details (number, expiry, CVV) stay on the card screen as R15 locked them, top right, for online checkouts that don't take Apple Pay. They're behind Face ID and shown only in our card partner's secure fields (Secure Elements), never fetched by Pool's servers. "Your card is ready" keeps one job: Add to Apple Wallet.
- **Deposit and Withdraw are the verbs.** Money in is "Deposit" (the + sheet, the Pool page, moments); money out is "Withdraw". R21 sweeps any leftover "add".
- **The team's photos come later.** The Pool team chat keeps the Pool wordmark tile until he sends real photos (`img/team.webp`, `img/hussam.webp`).
- **A second model as judge:** not per round. One fresh-eyes pass from another model (Gemini, from a one-PDF pack) at R21, before the build, if he wants it.
- **Testing on his phone:** the rating link `/rate/` is a Home Screen web app (full screen, always the latest round). Native testing (real haptics, Apple Wallet, Face ID) starts with TestFlight builds in the build stage.

## Declines: what each card partner code says (R20a; placeholders until sandbox test 3)
The codes below are placeholders. Test 3 in `FLUZ-SANDBOX.md` records the real reason codes from the decline webhook. Each one maps to one of these five messages, and anything unknown falls back to "Declined at <place> · <amount>" with no reason and no action. The notification is private (only the cardholder's phone). The card screen shows one quiet row at the top; its one action is the screen's sun, and Tap to pay waits until the row clears. The group never sees a decline. Only the limit reason is over what's left ($64 against $32); the others are a $24 purchase, so the reason is the only thing wrong.
| Placeholder code | Notification (title · body) | The card screen's row and its one action |
|---|---|---|
| `DECLINE_CARD_LIMIT` (over the card's limit, per purchase or per week) | Declined at Trader Joe's · $64 · Your card's limit is $50 a week. Ask Kayla to raise it. | "Your card's limit is $50 a week, and $32 is left." · **Ask Kayla to raise it** (opens the Pool chat with the ask written; the organizer holds to raise it) |
| `DECLINE_INSUFFICIENT_BALANCE` (the Pool's balance is below the purchase) | Declined at Trader Joe's · $24 · Cabin weekend has $18 left. A deposit is ready to spend Wed, Dec 30. | "Cabin weekend has $18 left. A deposit is ready to spend Wed, Dec 30." · **Deposit · ready Wed, Dec 30** (honest: a deposit doesn't fix today's purchase) |
| `DECLINE_MCC_BLOCKED` (the organizer turned off that kind of place) | Declined at Best Buy · $24 · Cards in Cabin weekend don't work for shopping. Ask Kayla. | "Cards in Cabin weekend don't work for shopping." · **Ask Kayla** |
| `DECLINE_CARD_FROZEN` (the cardholder froze or locked it) | Declined at Trader Joe's · $24 · Your card is frozen. Unfreeze it to pay. | "Your card is frozen." · **Unfreeze** |
| `DECLINE_FUNDS_PENDING` (the cardholder's deposit hasn't cleared) | Declined at Trader Joe's · $24 · Your $50 deposit is still clearing. Your card works Wed, Dec 30. | "Your $50 deposit is still clearing." · the sun is a disabled "Works Wed, Dec 30" (the conservative hold date); the Pool header shows "$290 · +$50 on its way · ready Wed, Dec 30" |
| `ACH_RETURN` (not a decline: a deposit the bank sent back; from test 6) | Your $50 deposit came back · Your bank sent it back. Your card works again once a new $50 deposit clears. | The same row, the card paused · the sun **Deposit $50**. The returned receipt comes off the Pool chat for everyone, so the rows add up; the group sees only the total correct itself. |
- To confirm in test 3: whether the partner tells a per-card limit apart from a merchant-category block, whether "frozen" (paused by us through the API) has its own code, and whether a purchase against money that hasn't cleared declines at all or only shows as pending.
- Withdrawals (test 6): $3.00 each, to the member's own bank only, capped at their share from Pool's ledger. The arrival date stays labelled as an example until the test gives the real timing.

## From his R20a ratings (30 Dec)
- **No limits by default.** Every card in a Pool can spend from the whole Pool balance. Per-card and category limits are sent to Fluz only when the organizer turns them on. Say once, plainly, that anyone in the Pool can spend from it.
- **Withdraw** sits behind "Your share" and is never promoted. The amount is set by dragging the water, or typed exactly.
- **Your share** is your part of the deposits, times what's left. It was in the question he said yes to.
- **Cut:** the ask that writes itself in the chat, the limit line on the card, and the "Next plan" Pool on Home. The replacements are proposals in `r20b/BRIEF.md`, and where kept money waits still needs his answer.
- **Ending a Pool** is the water draining. Pausing a card is Freeze, with R15's ice.

## From R20b (locked 30 Dec)
- **Money you keep** (his idea, 30 Dec): it has already cleared, so the next Pool doesn't wait 5 business days. Called the Pool account ("Keep in Pool account", "Withdraw to bank"); one row on Pools; New Pool can use it; withdraw any time ($3.00). Every "no 5-day wait" line depends on Fluz question 18. Never framed as a reason to leave money in: no reward, no growth, no reminder.
- **The bank stays linked**, so a deposit never asks for it again.
- **No limits by default.** "Anyone in this Pool can spend from it" is said once, on the first deposit.
- **The ask is private:** a push to the organizer only (Fluz: raise that member's per-card control); nothing in the Pool's chat.
- **Withdraw:** the amount is a slider for VoiceOver (whole dollars), with the same stops as the drag.

## From R20c (locked 30 Dec; empty screens and loading are redone in R20d)
- **Resting water is a state, not a decoration.** One flag drives every water surface: live moves, loading and offline rest. In SwiftUI: one environment value, and the swell's clock stops where it is.
- **Loading** (rated No as grey shapes; R20d) shows the last known screen from the phone's cache first. A line says what's loading after half a second, and "Slow connection. Still loading." after about three.
- **Offline:** every Pool opens from the cache with its age ("Updated 2 min ago"). Deposits, withdrawals and approvals wait; a message sends when the phone is back. Apple Pay in stores works with no connection, so "Your card still works" may only show once the card is in Apple Wallet.
- **Deleting an account** (App Review 5.1.1(v)): it starts and finishes inside the app, says how long it takes, and is a real deletion, never only a pause. Order: withdraw every share and the Pool account, close the cards, hand on any Pool they organize, then delete personal data on day 30. A deposit still clearing goes to their bank when it settles. A total of $3.00 or less can't cover the fee: it stays with the Pools, said on the screen. A lawyer should confirm the wording and the time for "payment records stay on file".
- **Notifications:** iOS thread id = the Pool; each payload carries the exact moment to open. Three levels per Pool: Everything, Just money, Off. Card and bank alerts ignore them. "Amounts on the Lock Screen" off sends the text without the number. No push ever asks for a deposit or warns about a streak. The full list is in `r20c/STRUCTURE.md`.
- **Blocking people** is in Privacy and security: Apple requires it for apps with user content (guideline 1.2), along with reporting, which still needs a screen (R21).
- **A pending payment:** gas stations can hold up to $175, which could freeze a small Pool for everyone. Show the hold as Pending, correct the total when it settles, and ask Fluz about capping it (question 18c).
- **A coloured notification:** iOS draws the small Lock Screen card; an app gives it words, its icon and one picture. Press and hold opens a notification content extension, which is fully Pool's own (colour, water, photo, buttons). A Live Activity can take a whole background colour (`activityBackgroundTint`), for up to 8 hours of updates and 12 on the Lock Screen.

## From R20d (locked 1 Jan 2027)
- **A new person's tabs come from one answer.** "What do you share money for?" picks the example photos, the written messages and the hangout ideas. Keep that as one table on the server (a row per answer), so copy and photos can change without an app update.
- **Examples are never data.** Bundle them as content, not as moments: they can't reach a badge, a streak, Droplets, a total or a notification, and the first real moment deletes them for good.
- **Photos:** `PhotosPicker` (up to six, no permission). They stay on the phone until the person starts a Pool or posts one.
- **Contacts:** `CNContactPickerViewController` (no permission; the app gets only who is picked). Invites go through `MFMessageComposeViewController`, filled in; the person presses send.
- **Opening:** show the last saved Home at once, with its age and the water resting. Money older than the save always carries "Updated ... ago". New numbers wake the water. Skip "Getting your Pools" when the first load takes under a second. "Slow connection. Still loading." after three.
- **The held notification:** a Notification Content Extension (`UNNotificationExtensionDefaultContentHidden`, `UNNotificationExtensionUserInteractionEnabled`), a notification service extension to add the photo with the Pool's water drawn on its bottom edge. Extensions have a small memory limit: test the water at 60 frames a second on a real, older iPhone, and fall back to a still wave.
- **The plan tonight:** a Live Activity with `activityBackgroundTint` in the Pool's colour, started on the day of a plan, ended after it. Its water can't slosh by itself: it steps up on each update (iOS animates an update for 2 seconds at most). "I'm in" (his words, 1 Jan) is an App Intent button that joins the plan. Never for money.
- **Test before launch: does anyone take Pool for a photo app?** His condition on START 1. Show a new person's Moments to five people who don't know Pool, for five seconds, and ask "What is this app for?" If two or more say photos, ship the examples feed instead.

## From R20e and R20f (R20f built 1 Jan, waiting for his ratings)
- **Water, everywhere:** never draw the surface as straight steps. A smooth curve, native resolution, 60 to 120 frames a second. On the first-load and people screens it's a formula (`r20f/r20f.js`, `sea`): three long swells, one wide swell per landing, a soft limit on the total. R21: move the other water screens to it, one at a time, checking each still feels the way he rated it.
- **The wait:** only on a phone with nothing saved (first install, or signed back in), only after 1 second, and it ends the moment the Pools are ready. Never stretch a load so the game can be seen. Preload its pictures with the app. SpriteKit or a Canvas; respect Reduce Motion (the finished logo, still). Measure how many first loads pass 1 second: if it's very few, keep it small.
- **The logo's pieces** are cut from his 600 px file (`r20e/tools/cutlogo.py`), so the flying bills are a little soft at 3x. Ask the logo's designer for the layered original (vector) and replace them before launch. The liquid blobs are drawn in the logo's colours and ink line, not cut from it.
- **How many, then who:** `UISlider` with 6 stops and a tick each. The name field: iOS 18's `ContactAccessButton` finds a match as you type without asking for all contacts; below iOS 18, `CNContactPickerViewController`. Check both on a device. Not in contacts: a name and a number. Then one `MFMessageComposeViewController` to all of them; nothing sends until the person taps the arrow. Ask whether one group text or separate ones feels better in the test. Don't keep a typed number of someone who never joins.
