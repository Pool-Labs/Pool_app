# Pool rebuild plan (2026-10-09)

This is the plan behind the master prompt in `02-master-prompt.md`. The research it draws on is in `research/` (models, stack, market, design, Claude Code workflow), with sources and a list of what could not be verified. Decisions marked **(your call)** are collected in `03-open-questions.md`.

## 0. Read this first

1. **The old stack was standard tools run expensively; the real failure was velocity.** Two always-on AWS environments at zero users is the main waste. Expo, Sentry, Resend and Vercel were fine. Eighteen months for a Splitwise-class app is the problem to fix, and it's a process problem.
2. **New stack:** Expo (React Native) + Supabase + Claude API + Astro on Cloudflare Pages, built with Claude Code. Fixed cost before launch is roughly $10–15/month in infrastructure, plus your Claude plan and Apple's $99/year. Details in section 3.
3. **Product:** keep the vision (shared money for groups, an AI that handles the group's money, eventually an agent that spends), but ship it in stages. Stage 1 holds no money: a pool is a shared ledger with join links, settle-up through Venmo/Cash App/PayPal/Zelle, automatic chasing, and an AI treasurer. Holding money and agent spending come after traction, because they need a banking partner and compliance.
4. **Target user:** the organizer (the "treasurer") of a recurring small group. Trips are the viral hook, not the retention core. Evidence in section 4 and 5. **(your call)**
5. **The name "Pool" has a direct conflict.** Braid's founder relaunched as Pool United (poolmoney.com) in October 2025 with $4.5M, in your exact category. Cash App and PayPal both call their feature "Pools". Rename now, before any code carries the name. **(your call)**
6. **Models:** inside Claude Code, Opus 5.5 is the default and the right default. Sonnet 5.5 for bulk work and subagents. Fable 5.1 only for the hardest architecture and debugging (it's capped at 50% of your weekly limit on Max). "Astra 6" is OpenAI's GPT-6 Astra; it is not available inside Claude Code and is not needed.
7. **Claude Code:** the desktop app and the terminal are the same engine with shared config. Use the desktop app as your daily cockpit, the terminal for scripting, cloud sessions for long background jobs. Start on Max 5x ($100); move to Max 20x the first week you hit the weekly cap.
8. **Website:** a brochure site barely matters. A web page per pool (view what you owe, pay, open in app) matters a lot. That's the growth loop.

## 1. Was the old stack efficient? (honest verdict)

Short answer: the tools were mostly standard, the *way they were run* was expensive, and the real failure was velocity, not technology.

| Piece | What it was | Verdict | Why |
|---|---|---|---|
| Expo / React Native app | Cross-platform mobile app | Keep the idea, restart the code | Still the best fit for a solo, AI-driven build: one codebase, iOS + Android, cloud builds, OTA updates, and the only mobile framework with first-party Claude Code tooling (Expo's official plugin and MCP server). Nothing about Expo explains 18 months. |
| AWS backend with two always-on environments (prod + staging) | ~$150–170/month at zero users | Wrong for this stage | A pre-launch app with no users needs one environment plus free preview/branch environments. Two full AWS environments is an enterprise pattern. AWS also quietly taxes a tiny team with DevOps work (IAM, networking, deploy pipelines) that a managed backend gives you for free. |
| GitHub Actions paid plan + custom deploy pipelines to AWS and Expo | CI/CD automation | Over-built | GitHub Free includes 2,000 Actions minutes/month on private repos. Mobile builds should run on EAS (which has its own free tier), not on expensive macOS runners. A two-person team needs "run tests on PR" and "EAS Update on merge", nothing more. |
| Sentry | Error monitoring | Fine | Free Developer tier is enough pre-launch. Keep. |
| Resend | Transactional email | Fine (unused) | Free tier (3,000/month) is enough. Keep when email is actually needed. |
| Vercel website | Marketing site | Hosting was fine, the site was weak | The content and design were the problem, not the host. Note Vercel's free Hobby tier is non-commercial; Cloudflare Pages is free for commercial use. |
| Miscellaneous monitoring products | Unknown | Cut | Anything beyond Sentry + one product-analytics tool is noise at this stage. |

**The real diagnosis.** In 2026 a vertical slice of this product (create pool → invite → add expense → see balances → settle) is a days-long task for one person driving Claude Code well. The rebuild should optimize for iteration speed (managed backend, one environment, OTA updates, agent-friendly tooling) and near-zero fixed cost until there are users.

## 2. Lock down what you still control (do this this week)

This is not legal advice; raise the IP points with a lawyer.

**Accounts you own**
- **Apple Developer / App Store Connect:** remove your ex-co-founder from Users and Access, revoke his certificates and provisioning profiles, regenerate the push key and any App Store Connect API keys. Check whether the old app record and bundle ID still exist in *your* account. If they do, he cannot ship "the app" under that name or bundle ID.
- **Vercel:** remove him from the team, rotate tokens, and look at the project's deployments and domain settings to see why the site is down (deleted project, removed domain, broken deploy). Put a one-page "coming soon" on the domain immediately.
- **Namecheap:** confirm 2FA is on, the account email is yours, no other authorized users. Check DNS still points where you expect.
- **AWS:** find out whose card is billed. If yours, export anything worth keeping (a database snapshot if there's any real data), then shut the environments down. If his, you have no exposure.
- **Expo/EAS, Sentry, Resend, GitHub org, Google Play (if any):** check who owns each. Anything he owns, treat as gone and recreate under your own org (you've already created `Pool-Labs` on GitHub).

**Secrets.** Assume every secret he ever saw is compromised. The rebuild uses all-new credentials, so this mostly takes care of itself. Don't reuse anything.

**Legal and IP (raise with a lawyer).** Whether you had a founder agreement with IP assignment; if not, the old code may be jointly owned or his, which is one more reason a clean-room rebuild is right. Whether the name/brand is registered anywhere and by whom. Entity status and his equity, especially if there was no vesting.

**Clean-room rule.** Nothing from the old codebase: no code, schema, copy or assets, even if you still have a local copy. New code, new design, probably a new name.

## 3. The new stack

### 3.1 Decision table

| Layer | Choice | Why this and not the alternatives | Cost now |
|---|---|---|---|
| Mobile app | **Expo** (SDK 57 now, 58 when stable) + TypeScript + Expo Router | Cloud builds and signing (no Mac required), OTA updates, Android for free later, and the only framework with vendor-maintained Claude Code skills + MCP. Native SwiftUI gives the best iOS feel but needs a Mac in the loop, has no OTA, and doubles the work for Android. Flutter has the weakest iOS 26 support. | $0 (EAS Free: 15 iOS builds/month, OTA to 1,000 MAU) |
| iOS feel | Native primitives: native stack, **NativeTabs**, `@expo/ui` (SwiftUI views), `expo-glass-effect` for Liquid Glass; **NativeWind 4.1** + **react-native-reusables** for styling; Reanimated 4, `@gorhom/bottom-sheet`, `expo-haptics` | Real UIKit/SwiftUI surfaces hold 60 fps where custom-drawn glass drops to ~45. NativeWind is what the ecosystem (and the training data) assumes. Reusables copy source into your repo, which agents handle well. | $0 |
| Backend | **Supabase** (Postgres + RLS, Realtime, Auth, Storage, Edge Functions) | Ledger data is relational and auditable; row-level security enforces per-pool isolation in the database rather than in every function; Realtime covers "everyone sees the new expense"; one vendor replaces four; official Claude connector and MCP. Convex is the runner-up (nicer reactivity, more lock-in, per-developer pricing). Staying on AWS is the most Claude-friction for the least benefit. | $0 Free during dev; **$25/month Pro** when TestFlight starts (no pausing, backups) |
| Auth | Supabase Auth: native Sign in with Apple + Google + email OTP. Phone OTP later only if needed | Included. Apple requires Sign in with Apple once you offer Google. Phone OTP adds Twilio costs and A2P 10DLC registration delays. | $0 |
| Environments | One production project. Dev = local Supabase CLI. "Staging" = a second free project (pauses when idle) or a Pro branch at ~$0.013/hour. TestFlight for binaries, EAS Update `preview`/`production` channels for JS | Eliminates the two always-on environments. | $0 |
| AI in the app | **Claude API** from Supabase Edge Functions (keys never in the app). Haiku 5.5 for receipt parsing and classification; Opus 5.5 for the treasurer agent at first, Sonnet 5.5 as the step-down once volume matters | Receipt parsing is high-volume and simple; the agent's first impression is quality-sensitive and volume is tiny at launch. | ≈$5/month in dev |
| Web | **Astro on Cloudflare Pages**: static marketing pages + server-rendered share pages (`/p/<token>`) | Free for commercial use; fast; Claude Code handles Astro well. Keep Vercel if you prefer (Pro is $20/month for commercial use). | $0 |
| CI/CD | GitHub Actions (Linux) for typecheck, lint, tests on every PR; EAS Build/Submit for binaries; EAS Update on merge | Drop the paid GitHub plan. | $0 |
| Monitoring | Sentry Developer (free) + PostHog (analytics, feature flags, session replay, all free tiers) | Enough until well past 1k users. | $0 |
| Email / push | Resend (free) / Expo Push (free) | — | $0 |
| Apple | Developer Program | You already have it. | $99/year |
| Claude Code | Max 5x, upgrade to 20x if capped | See section 8. | $100–200/month |

### 3.2 Cost picture

| | Old stack | New stack at 0 users | 1k users | 10k users |
|---|---|---|---|---|
| Infrastructure per month | ~$150–170 + GitHub + Vercel | **≈$10–15** | ≈$60–90 | ≈$170–330 |

Sources and assumptions in `research/02-stack-backend-money-rails.md`.

### 3.3 Architecture rules (these go into CLAUDE.md)

- Money is stored as integer minor units (cents). Never floats. Every split must sum exactly; remainder cents are allocated deterministically and tested.
- The ledger is append-only events (expense added, share assigned, settlement recorded, expense edited = new version). Balances are derived, never hand-edited. This is what makes the audit trail and the "undo" possible.
- Row-level security on every table from day one. Share links are bearer tokens scoped to one pool, rate-limited, revocable by the organizer.
- Secrets live in Supabase and EAS secrets, never in the repo. `EXPO_PUBLIC_*` variables ship inside the app binary; treat them as public.
- Repo layout: `apps/mobile` (Expo), `apps/web` (Astro), `supabase/` (migrations, edge functions, seed), `packages/core` (money math, split algorithms, shared types and Zod schemas, with the heaviest tests). pnpm workspaces.
- Tests: unit tests (including property-based) for every money-math function; a Maestro flow for the core loop (create pool → add expense → balances → settle); Playwright for the web share page. CI must be green before merge.

### 3.4 Money movement, staged (this is the heart of the strategy)

| Stage | What ships | Who holds money | What it needs | Gate to start it |
|---|---|---|---|---|
| **1. Ledger + links** | Pools, expenses, splits, minimal-transfer settle-up, "Pay via Venmo / Cash App / PayPal / Zelle" with amount and note pre-filled, "I paid" / "confirm received", automatic reminders | Nobody (members pay each other) | Nothing regulatory. Deep links are best-effort (Venmo's are undocumented and have broken before), so always include copy-amount fallbacks. | Now |
| **2. Pay the organizer** | Members pay the organizer by card/Apple Pay from the share page; organizer onboards through Stripe Connect Express | The organizer (funds settle to them, never to you) | Stripe Connect, ~2.9% + 30¢. Confirm with Stripe that personal collections for a group are not a restricted category. | Real users asking for it |
| **3. Pooled balance + cards** | Members contribute into a pool balance; organizer (or approved spenders) spend with a virtual card | A partner bank via Stripe Treasury for platforms (US private preview, sales-gated) or Increase/Unit | Per-member KYC, a BSA/AML program, a compliance advisor, months of partner onboarding. This is what killed Braid. | Traction and funding |
| **4. The agent spends** | The group tells the agent what to buy; it proposes options; members approve (quorum, caps, veto window); it pays with a single-use virtual card funded from the pool, enforced by a real-time authorization webhook; every charge posts to the ledger; refunds re-split | The pool (stage 3) | Stripe Issuing for agents (apply-gated), stage 3 in place | After stage 3 |

A version of stage 4 that needs no custody is available at stage 2: **the agent proposes, a human pays.** The agent builds the plan or cart, the group approves, the organizer pays with their own card via a checkout link, and the agent logs and splits it. That is how the "multiplayer agent" appears in the product early without a banking partner.

## 4. Product: what to build

### 4.1 The three shapes, and why the order matters

| Shape | What it is | Who does it today | Reality |
|---|---|---|---|
| Ledger | Track who paid what, settle elsewhere | Splitwise, Venmo Groups, Tricount, Spliit | Commoditized. Splitwise is paywalled and hated for it (Trustpilot 2.0/5), Venmo Groups is free. Winning here means being clearly nicer and free where Splitwise charges. |
| Pool (custody) | Members put money in, the group spends from it | PayPal Pools, Cash App Pools, Pool United, Monzo Split, Revolut Group Bills | Needs a bank partner, KYC, compliance. Braid died of it. The big wallets now do collect-in-advance for free. |
| Agent | The group's AI plans, gets approval, pays | Nobody at the group level | Real white space (no group wallet appears in a16z's or Rye's 2026 agentic-commerce landscapes), but consumer trust is low (8% would let an AI complete a booking) and liability rules for agent errors are unsettled. Right destination, wrong first move. |

### 4.2 What stage 1 is

**Positioning (draft):** *[Name] is the treasurer for your group. Collect, split, settle, and stop chasing people.*

One primitive, a **pool**, with three templates that differ only in defaults:
- **House**: recurring bills (rent, utilities, groceries, subscriptions), monthly cycle.
- **Team / Club**: dues collected in advance, a season budget, the organizer as treasurer.
- **Trip / Event**: one-off, big-ticket, "who fronted the Airbnb".

What every pool has:
1. **Join by link.** The link is a web page. A non-user can see the pool, see what they owe, and pay, with no account. Account creation happens when they want to do more. (This is table stakes now: PayPal, Cash App, Monzo, Revolut all added non-user payer links in 2024–26, and it's the Partiful growth loop.)
2. **Capture that doesn't feel like a form.** Photograph a receipt or paste a screenshot; the AI itemizes and proposes the split. Type "I paid $1,840 for the Airbnb, split by nights"; it's done.
3. **Balances that make sense.** Per-person net ("you owe / you're owed") on top, "who pays whom" rows beneath with one-tap settle, a visible simplify-debts toggle (Splitwise buries it and users hate that), and an explicit "Settled" state.
4. **The app does the nagging.** Reminders with a tone the sender picks (friendly / neutral / firm), escalating on a schedule, with "I paid" and "confirm received" closing the loop.
5. **Settle through the rails people already have.** Venmo, Cash App, PayPal, Zelle, with amount and note pre-filled, and a copy-amount fallback.
6. **The AI treasurer, in the pool.** A shared thread everyone in the pool can talk to (that's the "multiplayer" part: the shared context is the pool). It answers "what do I owe", "what has this trip cost each of us", drafts the budget, proposes splits, writes the reminder, and produces the end-of-pool summary. Every proposal that changes the ledger needs a human tap to apply.
7. **Shareable moments.** An auto-generated "Tahoe 2026: $4,120 total, $515 each, settled in 3 days" card at Stories ratio. Spotify Wrapped logic: design the screenshot.

### 4.3 Monetization (instrument now, charge later)

- Free: pools, members, expenses, links, reminders, settle-up.
- Later, organizer-side (~$4–6/month or a per-pool fee): unlimited AI capture and treasurer, advanced splits, exports, multi-currency.
- Long term: card interchange (stage 3), booking/agent fees (stage 4). Pool United's whole model is interchange on a free account; that's the proof the model exists.

## 5. Target user and go-to-market

### 5.1 Who first (your call, with my recommendation)

The buyer is always the **organizer**. The question is which organizer to market to first.

| Option | For | Against |
|---|---|---|
| **A. Recurring groups: households/roommates** | Monthly recurring = retention. Splitwise's origin, Braid's best cohort, Pool United's stated use case. Pain: Splitwise's daily cap and per-person Pro. | Most crowded with free tools; the full value ("pay the bills from the pool") needs stage 3. |
| **B. Recurring groups: rec-league teams, clubs, youth sports** | A clear persona with a real recurring job (collect dues, pay the league, track the budget). Incumbents are clunky (Cheddar Up charges 3.95% + 95¢; otherwise spreadsheets + Venmo requests). Biggest group per organizer (10–25 members), seasons year-round. | Collection without custody is "reminders + links"; fine for stage 1, better at stage 2. |
| **C. Trips, bachelor/bachelorette** | Sharpest emotional pain (38% of organizers never fully repaid, 52% fronted $500+), best TikTok content, groups of 6–12. | Episodic: Braid's data says trips churned hard. Now served free by Cash App Pools, PayPal Pools, Venmo Groups and Apple Cash. |

**My recommendation:** build the pool primitive with all three templates, but market to **B first (teams and clubs), A second (households), and use C (trips) as the seasonal acquisition hook** (holiday trips in December, spring break in March, bachelor season from May). Reasoning: the treasurer persona is the clearest, the groups are biggest, and the incumbents are weakest there. If you have personal reach into one of these communities (a league you play in, a campus, a club), that beats this analysis; tell Claude Code.

### 5.2 How to reach them (ranked by cost-effectiveness, evidence in the research)

1. **Share links that work for non-users.** Build this first; it's the growth loop (Partiful, Yope: 70–80% of users arrive by invite).
2. **Founder-on-camera content** on TikTok and Instagram showing the magic moment: "collected $600 from the team with one link" / "the friend who always fronts the Airbnb". Costs time, not money.
3. **League and campus ambassadors** at ~$100/month stipends once the product is stable.
4. **ASO and narrow SEO**: "team dues app", "roommate rent tracker", not "Splitwise alternative" (a knife fight).
5. Waitlist with referral position (pre-launch list, not an engine), then Product Hunt / Hacker News for a one-day spike.
6. Paid acquisition: not viable at this budget.

### 5.3 Website verdict

- **Must have:** a share page per pool (view balance, pay your share, "Open in app" via Smart App Banner and universal links so iMessage shares open the right pool), and a minimal landing page for App Store backlinks and a handful of long-tail SEO pages.
- **Later:** an organizer web dashboard once teams/clubs ask for it (treasurers like desktops).
- **Never:** a feature-list brochure.

## 6. Design direction

Full manifesto with sources in `research/04-design-and-ui-tooling.md`. The ten rules Claude Code will put in `DESIGN.md`:

1. Content is the app; chrome floats above it. Glass only on the navigation layer, never on cards or rows. (Apple)
2. One idea per screen, one headline. "Who's in?", "Who paid?", "Settle up." (Apple launch pages)
3. Structure felt, not seen: fewer dividers, dimmer navigation, warmer grays. (Linear, March 2026)
4. Speed is perceived: optimistic writes, local data, animate only transform and opacity. Adding an expense renders instantly. (Linear)
5. Dark-first canvas, one signature color rationed to money-positive states. (Spotify, Cash App)
6. Shareable moments designed in: the end-of-pool card is built for screenshots. (Spotify Wrapped)
7. The link is the onboarding: viewable and payable before any account exists. (Partiful, Cash App Pools, Monzo)
8. The app does the nagging, not you. (Monzo, Monobank)
9. Straightforward kindness in every word; no jargon; no shame framing. (Monzo tone of voice)
10. Rename once, early, and never in public. (The X rebrand, done wrong)

**What to borrow from each inspiration:** Apple: inset capsule tab bar that minimizes on scroll, action sheets that spring from the action, text labels over ambiguous icons. Instagram: famously short onboarding; the social surface is home. Spotify: dark base with elevation steps, pill buttons, Jam's "see who added what" for multiplayer sessions. X: a monochrome single-glyph icon that works in tinted and clear icon modes (and nothing else from that rebrand). Cash App: black plus one neon accent, haptics on money actions. Venmo: reactions and quick actions, not a public feed. Monzo: partial payments, "mark as paid outside", minimal-transfer settlement. Partiful: link-first invites, visible guest list as social proof.

**Process:** mockups in Claude Design (now inside Claude) or Figma; references from Mobbin and Pageflows (Splitwise, Venmo, Cash App, Revolut flows); the `frontend-design` plugin to force an aesthetic direction before coding, because Claude Code "defaults to a generic look" unless you give it one.

## 7. The name

"Pool" is a dictionary word in a crowded category: Pool United (poolmoney.com, Braid's founder, Oct 2025, $4.5M, FDIC accounts and Visa cards), joinpool.app (subscription splitting), Cash App Pools, PayPal Pools, Pool Money (India), Moneypool (Mexico). Expect App Store search collisions and trademark friction in Class 36. PayPal has opposed "PayPool" before.

Candidates from the research (all unverified for trademarks; a USPTO search in Classes 9, 36 and 42 is required before you commit): **Ante** ("ante up"; cleanest first pass), Potluck, Pile, Dibs, Cahoots, Kitty, Tally. If you keep Pool, expect to own it only as a compound ("Pool by Something") and plan for opposition.

The name must be final before the first TestFlight build (bundle ID, App Store record, domain, universal links). Until then the codebase can use a neutral internal name.

## 8. Which AI for what

### 8.1 Building the product (inside Claude Code)

| Job | Model and effort | Why |
|---|---|---|
| Architecture, schema, security design | Opus 5.5 at `xhigh` (or `opusplan`); Fable 5.1 at `high` for the genuinely hard calls | Opus 5.5 performs "at the level of Fable 5.1 on most work" at 2.5x lower cost and without the 50% weekly cap |
| Screens and UI | Opus 5.5 at `medium`–`high`, with the frontend-design plugin and a DESIGN.md | #1 on CursorBench 4.0; drives the iOS simulator with screenshots |
| Bulk feature work, tests, migrations | Sonnet 5.5 (as subagents or via `opusplan`) | Fastest and cheapest per completed task; highest vendor-reported Terminal-Bench 4.0 |
| Code review | `/code-review` on Opus 5.5 before every PR; `ultra` before big merges | Judgment-heavy |
| Hard debugging, outages | Fable 5.1 | "Gets further into a long task before needing input" |
| Copy, App Store text, landing page | Opus 5.5 | — |

**Plans.** Pro ($20) is fine for one session at a time. **Max 5x ($100)** is the right starting point for two to four parallel sessions. **Max 20x ($200)** when `/usage` shows you hitting the weekly cap, which is likely once you run cloud sessions and batches daily. Fable 5.1 is available on Max at up to 50% of the weekly limit; on Pro it bills to usage credits.

**OpenAI.** "Astra 6" is GPT-6 Astra (Sept 3, 2026; $10/$50 per MTok). It is available in Codex and Copilot, not in Claude Code. Independent benchmarks put Codex + GPT-6 Astra and Claude Code + Fable 5.1 in a statistical tie on Terminal-Bench 4.0, and Opus 5.5 at #1 on the independent Vals AI Terminal-Bench 4.0 run. The only first-hand Expo report found says both tools work "amazingly well" with Expo. A $20 ChatGPT Plus seat for a second-vendor code review is a reasonable optional extra; it is not required and not a better primary tool for this project. Gemini 4 Argon is announced but not generally available and not in any coding agent.

### 8.2 Inside the app (Claude API)

| Feature | Model | Note |
|---|---|---|
| Receipt and screenshot parsing, categorization | Haiku 5.5 with structured outputs | ≈$0.0004 per receipt; high-volume, simple |
| The treasurer agent (chat, plans, summaries, reminder drafts) | Opus 5.5 to start; Sonnet 5.5 once volume makes cost matter | Quality is the first impression; volume is tiny at launch |
| Batch jobs (weekly summaries, nudges) | Message Batches at 50% off | — |

All calls go through Supabase Edge Functions with prompt caching on the stable system prompt. Never from the app binary.

## 9. How to use Claude Code for this

### 9.1 Surfaces

Same engine everywhere; configuration, project memory and MCP servers are shared across the local surfaces.

| Surface | Use it for |
|---|---|
| **Desktop app** (daily cockpit) | Parallel sessions in a sidebar, one git worktree per workstream, visual diff review, Browser preview pane for the website, **iOS Simulator pane** for the app, PR CI bar |
| **Terminal** | Scripting (`claude -p`), `--worktree`, background agents, agent teams, `--cloud` and `--teleport` |
| **Web / cloud sessions** (claude.ai/code) | Long, well-specified, device-free tasks that should survive closing the laptop: migrations with tests, dependency upgrades, SEO/copy passes. Needs GitHub; no simulators |
| **Claude in Chrome** | Testing the web share page and landing page against real pages |
| **Routines** | Nightly audits, review-on-PR, unattended |

**Mac question:** the iOS Simulator pane and local dev builds need a Mac. Without one, EAS builds in the cloud and you test on a physical iPhone with a development build and TestFlight. Both work; the Mac is faster. **(your call: do you have one?)**

### 9.2 Working method

1. `/init`, then keep CLAUDE.md under 200 lines: commands, stack, the architecture rules from 3.3, and what never to do.
2. **Plan mode for anything multi-file** (Shift+Tab). Review the plan, then let it run.
3. One worktree per workstream (mobile, backend, web). Two to four live sessions; they share one quota.
4. **Verify with evidence:** tests, then a simulator screenshot or a Maestro run. A Stop hook that blocks until typecheck and tests pass.
5. Cloud sessions for the long boring work; `/batch` for fan-out; `/code-review` before merging.
6. `/clear` between tasks; after two failed corrections, clear and re-prompt instead of arguing.

### 9.3 Project setup to commit (Claude Code will create these in Phase B of the master prompt)

- `CLAUDE.md`, `.claude/settings.json` (deny reads of `.env*` and `secrets/**`; allow the test and lint commands), `.claude/rules/` per area, `.claude/agents/verifier.md` (fresh-context reviewer on Sonnet, read-only), `.claude/skills/` for run-app and release, `.mcp.json`.
- Plugins: `expo` (official Expo skills + MCP), `frontend-design`, `code-review`, `security-guidance`, `typescript-lsp`, `context7`; `supabase` MCP in read-only mode against production; `sentry`; `playwright`; `figma` only if you use Figma. For product and marketing work, `anthropics/knowledge-work-plugins` (product-management, marketing).
- Hooks: a SessionStart hook that installs dependencies (so cloud sessions work), a Stop hook that runs typecheck + tests.

### 9.4 Failure modes to design against

Context bloat, skipping plan mode, no verification gate, "green by suppression" (deleting or skipping failing tests), secrets in the repo, trusting auto mode for database and deploy actions, unvetted MCP servers. Each has a rule in the master prompt.

## 10. Build sequence (slices, not dates)

Each slice is shippable and demoable on a phone. Done means: tests green in CI, reviewed, running on a device, and a one-line entry in `docs/DECISIONS.md` for anything decided along the way.

0. **Foundation.** Monorepo scaffold, Supabase schema and RLS, auth (Apple, Google, email OTP), design tokens and base components, CI, EAS dev build on your phone, Sentry and PostHog wired, `.claude/` setup.
1. **Core loop.** Create pool → invite link → join → add expense (manual) → balances → activity feed. Realtime so everyone sees changes.
2. **Settle and chase.** Minimal-transfer settle-up, pay via Venmo/Cash App/PayPal/Zelle links, "I paid" / "confirm", reminder schedule with tone, push notifications.
3. **Web share page.** `/p/<token>` on the website: view the pool and your balance, pay, open in app (Smart App Banner, universal links). Minimal landing page.
4. **AI treasurer.** Receipt/screenshot capture → itemized split proposal; the pool thread; "what do I owe"; end-of-pool summary card.
5. **Templates and polish.** House (recurring cycle), Team/Club (dues and budget), Trip; empty states; haptics; the Wrapped card; App Store screenshots and icon in Icon Composer.
6. **TestFlight with 5–10 real groups**, fix what they hit, then App Store submission.

After launch, gated by evidence: stage 2 (pay the organizer via Stripe Connect), Android, stage 3 (pool balance + cards with a partner), stage 4 (the agent spends).

## 11. Risks and what I could not verify

- Venmo's deep links are undocumented and have broken before (Splitwise's Android integration was broken as of July 2026). Design settle-up so links are a convenience, not a dependency.
- Expo SDK 58 stable was expected around mid-October; start on 57 and upgrade when it lands.
- Trademark status of every name candidate is unverified; a real clearance search is required.
- Whether Stripe treats personal group collections as a restricted business under Connect was not checked; ask Stripe before building stage 2.
- Anything from the previous brainstorms or the Replit mockups: this session has no memory of earlier conversations. Share them with Claude Code at the start.
