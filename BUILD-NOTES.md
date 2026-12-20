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
- Live Activities and a widget (Round 1b research): a Pool filling toward its goal, a plan today.
- **An App Clip for invites**: today the invite web page says "Get Pool to jump in"; an App Clip could let a friend jump in from the link without installing the full app first. Check what an App Clip may do for identity and money.
- Apple's on-device model for Drippy's small jobs (summarize the chat, tag a spend, pull the details out of a receipt or a typed plan), with a fallback for phones without Apple Intelligence. Bigger jobs on a server model.
- Notifications: ask only after the first useful moment (after Jump in, after starting a Pool), with a soft ask first; every notification deep-links to the exact moment or Pool, never Home.

## Money and trust (locked in the rounds)
- Never "instant"; adds from a bank land as "On its way". The wrong-pool guard (nothing preselected from the +) and the duplicate guard. The $3 withdrawal shows as a partner fee. No real bank named in the design; the build uses the real partner's names where the law requires.
- Streaks and rewards never touch money; celebrate the group, never a dollar amount (Robinhood's Massachusetts settlement is the warning case).
- A card shown in a chat, an invite or a link preview never carries a holder name or card number.

## Onboarding and the trust moment (R19, 20 Dec; the design is in `r19/`)
- **Talk to a person must be real.** Every trust screen promises a named person who replies in minutes (the biggest complaint in `r19/COMPLAINTS.md`: no human). Staff it before launch (founders at first), with an honest reply time shown from live data; never a bot dressed as a person.
- **The code fills itself:** SMS one-time codes with `textContentType = .oneTimeCode` and the domain-bound SMS format, so iOS offers the code above the keyboard. Phone sign-in through the identity partner, with a fallback for a wrong number.
- **The check:** an identity-verification vendor through the card partner (name, birthday, address, SSN last 4 first; a photo of the ID and a selfie only when the data doesn't match; a manual review with a stated time, never a dead end). Pick the vendor for pass rate on young people with thin files. Every state in `r19/` (`idv=scan`, `idv=review`) maps to a real vendor state.
- **Linking a bank:** a bank-linking partner (Plaid-like) in its own handoff, plus the manual route (routing and account number, with small test deposits). The design shows only example banks; the build shows the partner's real list.
- **Timing is always honest:** bank adds say "on its way, usually 1–3 business days" from the partner's real estimate; no "instant" anywhere. Add automatically is off by default, shows its whole schedule, reminds the day before, and stops any time.
- **Invites reach the Pool first:** the invite link is a deferred deep link (and later an App Clip), so a friend who installs from Kayla's link lands on her invite, signs up with only the basics, and is in her Pool before any money step. The trust sheet comes at the first add.
- **Face ID** is asked right after the first add, to open Pool; notifications are asked after the first useful moment with a soft ask first.
- **Under 18:** the birthday step stops sign-up kindly; check what the card partner allows before deciding on teen accounts.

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
