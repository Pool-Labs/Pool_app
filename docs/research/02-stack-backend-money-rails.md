# Research: mobile framework, backend, auth, money movement, supporting services, costs (as of 2026-10-09)

Produced by a research agent (~60 web searches, ~45 fetches of official pricing/docs pages). Every number carries a source in (e); items not confirmed on a primary page are in (f).

## (a) Bottom line

Build the app in **Expo (SDK 57 today, SDK 58 when it goes stable; beta since Sep 15, 2026) with Expo Router, native tabs and `@expo/ui`/`expo-glass-effect` for iOS 26 Liquid Glass**, using **EAS Build/Update on the Free plan** and the official Expo Claude Code plugin (Skills + MCP server, free since May 2026). Backend: **Supabase**: Free during development, **Pro ($25/mo)** at TestFlight, for Postgres + RLS, Realtime, Auth (native Sign in with Apple + Google + email OTP; phone OTP via Twilio only if contact-based invites require it), Storage for receipts, and the official Claude connector. **No always-on staging**: local Supabase + a second free project (or $0.013/hr branches once on Pro), TestFlight for binaries, EAS Update channels for JS. Money: **ship ledger-only with settle-up deep links** (no money transmission); add **Stripe Connect "pay the organizer"** only after traction; treat pooled wallets (Stripe Treasury for platforms: US private preview, sales-gated) and agent spending (Stripe Issuing for agents: apply-gated) as a funded-stage project. Supporting stack: GitHub Actions free tier, Sentry Developer (free), PostHog (analytics + flags + replay + error tracking, all free tiers), Resend free, Expo Push (free), Astro on Cloudflare Pages (free), Claude Haiku 5.5 for receipt parsing. Expected run-rate: **≈$10/mo at 0 users, ≈$60–90 at 1k, ≈$170–330 at 10k**, versus ~$160/mo today.

## (b) Findings

### 1. Mobile framework

| Criterion | Expo / React Native | Native SwiftUI (Xcode 26) | Flutter |
|---|---|---|---|
| Latest | SDK 57 stable (Jun 30, 2026; RN 0.86; `expo prebuild` by default). SDK 58 beta Sep 15, 2026: RN 0.88 RC, iOS 27, Expo Router loaders/SSR/middleware/native tabs/toolbars stable, `@expo/agent-cli`, Expo Modules 2.0 beta. Legacy architecture dropped in SDK 55 (New Arch only). | Xcode 26.3 (Feb 2026) adds agentic coding: Claude Agent (Claude Agent SDK) and Codex inside Xcode, builds/fixes loops, captures Previews, MCP interface. Xcode 26.6 adds Gemini + ACP; Swift 6.3. | 2026 roadmap: Dart MCP server, agent-aware hot reload. Liquid Glass not in Cupertino yet; community packages only. |
| Claude Code iteration speed | Best tooling: official plugin `claude plugin install expo@claude-plugins-official` (Skills + hosted MCP at mcp.expo.dev: docs, build logs, update channels, TestFlight metadata, simulator screenshots), agent-device (Callstack) and Argent (Software Mansion) for driving the running app, `@expo/agent-cli`. JS/TS = fastest edit-reload loop. | Strong when a Mac is in the loop (Xcode agent verifies via Previews). Without a Mac: no simulator/signing. | Good Google-side agent tooling; Claude-specific integration thinner. |
| UI quality / iOS 26 | Native stack + NativeTabs render system Liquid Glass; `expo-glass-effect` GlassView/GlassContainer (iOS 26+, falls back); `@expo/ui` SwiftUI views. Known flicker bug with glass header buttons in dark mode. | Best possible; free Liquid Glass. | Weakest for iOS 26 feel today. |
| Testability | Maestro (free CLI; EAS Workflows runs Maestro at $0.05/job + minutes), Detox (v20.51.3 May 2026), Jest/RNTL. | XCUITest, Xcode Cloud 25 free compute hrs/mo. | Flutter integration tests; Maestro. |
| OTA updates | EAS Update: free to 1,000 MAU, 100 GiB bandwidth. | None (App Store review). | No first-party OTA. |
| Android later | Same codebase; EAS builds it. | Second codebase. | Same codebase. |
| Cost to build binaries without a Mac | EAS Free: 15 iOS + 15 Android builds/mo, low-priority queue, 45-min timeout. Starter $19 (+$45 credit, high priority, 3,000 MAU). | GitHub macOS runners $0.062/min; Xcode Cloud 25 hrs free then $49.99/100 hrs. | Codemagic/GitHub macOS. |

**Recommendation: Expo.** It is the only option where Claude Code has first-party, vendor-maintained agent tooling, where builds/signing/submission run in the cloud (no Mac dependency), where OTA fixes avoid review cycles, and where Android is free later. Pay for the iOS feel by using native primitives (native stack, NativeTabs, `@expo/ui`, glass effects) rather than custom-drawn chrome, and use development builds, not Expo Go (Expo Go now requires login and lacks native modules). Go native SwiftUI only if the founder has a Mac, is iOS-only for 2+ years, and accepts no OTA. Note Expo wound down its own "Expo Agent" product (Jul 20, 2026); the supported path is third-party agents (Claude Code) + Expo MCP/Skills.

### 2. Backend / database

| Option | Free tier | ~0–1k users | ~10k users | Realtime | Auth | Row-level authz | MCP / Claude | Lock-in |
|---|---|---|---|---|---|---|---|---|
| **Supabase** | 2 projects, 500 MB DB, 1 GB storage, 50k MAU, 200 realtime conns, 5 GB egress; pauses after 1 wk idle | $0 dev; **Pro $25/org** (100k MAU, 8 GB disk, 100 GB storage, 250 GB egress, 7-day backups, no pausing) | $25–45 | Postgres Changes + Broadcast/Presence | Built in (Apple, Google, phone, email OTP) | Postgres RLS | Official hosted MCP (mcp.supabase.com) and official Claude connector (Feb 2026) | Low-medium (Postgres; OSS) |
| **Convex** | 1M function calls, 0.5 GB DB, 1 GB files | $0 → Pro $25/dev/mo* | ~$25–60 | Reactive queries (best-in-class) | Convex Auth / Clerk / Better Auth | Function-level (no RLS) | Official MCP + Claude Code plugin | High (proprietary model) |
| **Firebase** | Firestore 50k reads/20k writes per day, 1 GiB; Auth 50k MAU | $0 (Blaze PAYG) | ~$20–60* | Firestore listeners | Built in | Security Rules | Firebase MCP exists | High (NoSQL) |
| **Neon + Hono on Cloudflare Workers** | Neon 100 CU-hr, 1 GB, 10 branches; Workers 100k req/day | ~$4–77 + Workers $5 | ~$30–90 + auth + realtime you build | None built in | Bring your own | You write it | Neon MCP | Low |
| **InstantDB** | 1 GB, never paused | $0 → Pro $30 | $30+ | Built in (local-first) | Built in | Permissions language | Not verified | High; small vendor |
| **PowerSync / ElectricSQL** (local-first layer on Postgres) | PowerSync 2 GB synced, 50 peak clients | Pro $49 | $49–100+ | Yes (offline writes) | Supabase's | Sync rules | — | Medium |
| **Railway / Render / Fly** | Railway $1/mo credit; Render free web (sleeps); Fly no free tier | ~$10–15 always-on | $20–50 | DIY | DIY | DIY | — | Low |
| **Keep AWS, serverless** | Lambda 1M req free; DynamoDB ≈$0 idle | ~$0–10 | $20–80 | AppSync (extra) | Cognito | IAM | Generic | High-ish, most Claude friction |

*third-party figure; see (f).

**Recommendation: Supabase.** Pool's core data (ledger entries, balances, settlements) is relational and auditable; RLS gives per-group isolation enforced in the database rather than in every function; Realtime covers "everyone sees the new expense"; Auth/Storage/Edge Functions remove three vendors; and the official Claude connector/MCP (use read-only mode against prod; the server runs with service-role privileges per third-party reports) keeps Claude Code productive. Convex is the runner-up if you value reactive ergonomics over SQL. Local-first (PowerSync) is a later add-on if offline trip usage matters.

**Staging:** pre-launch, none that runs 24/7. Dev = local Supabase CLI + dev build. "Staging" = the second Free project ($0, pauses when idle) or, once on Pro, a branch at $0.01344/hr. App binaries: internal-distribution/TestFlight builds; JS: EAS Update `preview` vs `production` channels. The two always-on AWS environments are the main thing to eliminate.

### 3. Auth

| | Supabase Auth | Clerk | Better Auth | Firebase Auth |
|---|---|---|---|---|
| Price | Included: 50k MAU Free / 100k Pro, then $0.00325/MAU | Free 50k MRU; Pro $25/mo | OSS free; Infra Pro $20/mo | 50k MAU free |
| Sign in with Apple (native) | Yes: `expo-apple-authentication` + `signInWithIdToken` | Native Apple for Expo since Nov 2025 | Yes; nonce bug fixed in PR #8870 | Yes |
| Phone / SMS OTP | Built-in Twilio/MessageBird/Vonage or "Send SMS" hook; you pay carrier | $0.01/SMS US, not on free plan | Phone plugin or Infra SMS $0.09/msg | Per SMS, Blaze required |
| Gotchas | RLS is your authorization layer; MCP has admin privileges | Clerk's FAQ steers free consumer apps to Supabase/Firebase | You host the auth server | Ecosystem lock-in |

Apple guideline 4.8 (fetched today): an app using a third-party/social login "must also offer as an equivalent option another login service" meeting Apple's criteria; exempt if "your app exclusively uses your company's own account setup and sign-in systems." So: email/phone-only → no Apple button needed; add Google → Apple required. **Recommendation: Supabase Auth** with native Apple + Google + email OTP; add phone OTP later (A2P 10DLC registration adds setup fees and days of carrier approval).

### 4. Money movement

**(a) Deep links / settle-up (no money transmission).**

| Rail | What exists | Status |
|---|---|---|
| Venmo | Web: `https://venmo.com/<user>?txn=pay&amount=9.34&note=pizza`; app: `venmo://paycharge?txn=pay&recipients=...&amount=...&note=...` | Undocumented/reverse-engineered; public API closed; breakage reported Mar 2024; Splitwise's Android Venmo integration broken as of 7/2/26. Venmo's "payment links" page is business-only. |
| Cash App | `cash.app/$cashtag` profile link; consumer Payment Links with prefilled amount/note (Feb 10, 2026) | No public URL parameters documented |
| PayPal | `paypal.me/<name>/<amount>` prefills; one-to-one payment links (Sep 2025); Pool Money relaunched Nov 2024 | PayPal.Me documented |
| Zelle | No shareable link, no API; share phone/email | — |
| Splitwise (comparable) | "Settle up → Send via Venmo/PayPal" is a redirect with recipient prefilled; no in-app requests | — |

Legal: control of funds, not technology, triggers money-transmitter status (31 CFR 1010.100(ff)(5)); "pools user funds, holds float… frequently falls outside" the exemptions (Astraea, Jul 1, 2026). Ledger + deep links never controls funds → no MTL/BSA program.

**(b) Holding and moving money.**

| Provider | Access | Published pricing (US) | Fit for a tiny startup |
|---|---|---|---|
| Stripe Treasury (own business) | US public preview | No monthly fees | Only for Pool's own operating funds |
| Stripe Treasury **for platforms** (hold funds for your users) | **US private preview, contact sales**; includes a "closed-loop respend wallet for marketplace consumers" example, the exact Pool pattern | Connect: $2/active account/mo + 0.25% + 25¢ per payout | The only turnkey consumer-wallet path found, but gated |
| Stripe Connect (organizer = connected account) | Self-serve | 2.9% + 30¢ card; Express onboarding KYC; instant payout 1% | Viable "pay the organizer" without custody; fees ~3% |
| Stripe Issuing | Self-serve apply | $0.10 virtual card, $3.50 physical, $15 dispute; interchange share | Needed for agent spend |
| Stripe Financial Connections | Self-serve | $1.50/verified account | Bank linking |
| Increase | Self-serve signup; customer-funds programs → sales | ACH $0.50/$2, virtual card $0.25 | Developer-friendly, sales-gated for customer funds |
| Moov | Self-serve, **$500/mo minimum** | ACH 25¢/40¢, wallet 50¢/active/mo, KYC $2.50 | Minimum exceeds the rest of the stack |
| Unit, Lithic, Dwolla, Column | Sales-led; no public pricing | — | Program approval + compliance expectations |
| Plaid | Pay-as-you-go; Limited Production 200 calls free | Not public | Fine for bank linking at Stage 2 |

Regulatory climate: FDIC's post-Synapse custodial-recordkeeping rule is still a proposal; 17 bank-level enforcement packages Mar 2023–Sep 2026; sponsor banks under orders need regulator non-objection for new partners. Expect KYC per member, a BSA/AML program, and months of onboarding before any pooled balance exists.

**(c) Agentic commerce rails, Oct 2026.**

| Rail | Status | Usable by a small startup? |
|---|---|---|
| Stripe Shared Payment Tokens + Machine Payments Protocol | Available now (Apr 29, 2026); Visa/Mastercard token support | Yes, via PaymentIntents |
| Stripe Issuing for agents | Docs live: single-use virtual cards, spend controls, real-time authorization webhooks; "apply in Dashboard"; Q4 2026 private preview for agents with spending policies | **Yes (apply)**: the realistic path |
| Stripe Link agent wallet | Available; every spend needs consumer approval | Consumer-side, not pool funds |
| Visa Intelligent Commerce / Connect | Pilot since Apr 2026 | Not self-serve |
| Mastercard Agent Pay | Europe test Mar 2026 "not a commercial rollout" | Not self-serve |
| OpenAI ACP / Instant Checkout | Instant Checkout scaled back Mar 6, 2026 | Irrelevant unless selling inside ChatGPT |
| Google AP2 | Spec + reference, early adoption | Not a rail you can call |
| Coinbase x402 | Real but small; crypto-only | Wrong for group dinners |
| Anthropic Claude Commerce Agents (Sep 2, 2026) | Apache-2.0 reference blueprint; "nothing places an order, charges a card" | Patterns, not a rail |

### 5. Supporting services

| Service | Pick | Free tier | Paid step |
|---|---|---|---|
| CI/CD | GitHub Actions (Linux) for lint/typecheck/tests; EAS for binaries | 2,000 min/mo private; Linux $0.006/min after | None needed pre-launch; drop the paid GitHub plan |
| Errors | Sentry Developer (or PostHog error tracking) | 1 user, 5k errors, 50 replays | Team $26/mo |
| Analytics / flags / replay | PostHog (Expo one-command setup, Sep 9, 2026) | 1M events, 5k replays, 1M flag requests | $0.00005/event after |
| Email | Resend | 3,000/mo, 100/day | Pro $20 |
| Push | Expo Push | Free; 600/s | OneSignal only for journeys |
| SMS OTP | Twilio Verify (if needed) | — | $0.05/success + $0.0083/SMS + carrier + 10DLC fees |
| Marketing site | Astro on Cloudflare Pages | 500 builds/mo, unlimited static | Vercel Hobby is non-commercial; Pro $20/seat |
| AI | Claude Haiku 5.5 for receipt OCR/categorization; Sonnet/Opus 5.5 for the agent | — | Haiku 5.5 $0.10/$0.50; Sonnet 5.5 $2/$10; Opus 5.5 $4/$20; Batch −50% |
| Apple | Developer Program | — | $99/yr (incl. 25 Xcode Cloud hrs/mo) |

## (c) Staged money-movement plan

1. **Ship: ledger-only.** Pools, expenses, shares, minimal-transfer settle-up. "Pay via Venmo / Cash App / PayPal" buttons open prefilled links with a copy-amount fallback and "mark as paid / confirm received." Zero fees, zero licensing. Treat links as best-effort (Venmo changed behavior in Jul 2026); watch Venmo Groups as the incumbent competitor.
2. **After traction: "pay the organizer" via Stripe Connect.** Organizer onboards as an Express account; members pay with cards/Apple Pay; funds settle to the organizer, never to Pool. Cost ≈2.9% + 30¢. Confirm with Stripe that friends-collecting-for-a-trip is not a restricted category before building (unverified).
3. **Funded stage: real pooled balances.** Apply for Stripe Treasury for platforms or an Increase/Unit FBO program; add Plaid/Financial Connections for funding; budget for per-user KYC, a BSA/AML program and a compliance advisor. Do not attempt this as a solo pre-revenue founder.
4. **Agent spending.** Design the agent as "proposes, human pays" first (agent builds the cart, emits a checkout link to the organizer), shippable at stage 2 with no custody. Once stage 3 exists, use Stripe Issuing for agents: one single-use virtual card per purchase funded from the pool's financial account, spend controls = approved budget/MCC, real-time authorization webhook enforcing group approval, every authorization posted to the ledger.

## (d) Monthly cost table: "lean but quality"

Assumptions: Expo Free until MAU > 1,000; Supabase Pro from TestFlight; email OTP + Apple/Google by default (SMS optional); ~5 receipts/user/mo parsed by Haiku 5.5 (≈$0.0004 each); ~100 events/user/mo.

| Item | 0 users (dev) | 1k users | 10k users |
|---|---|---|---|
| Expo EAS | $0 | $19 (Starter) | ≈$54 |
| Supabase | $0 (Free) | $25 (Pro) | $25–45 |
| Auth | $0 | $0 | $0 |
| SMS OTP (optional) | $0 | ≈$23 | ≈$190 |
| Sentry | $0 | $0 | $0–26 |
| PostHog | $0 | $0 | $0–30 |
| Resend | $0 | $0 | $0–20 |
| Push (Expo) | $0 | $0 | $0 |
| CI | $0 | $0 | $0–10 |
| Website (Cloudflare Pages + Astro) | $0 | $0 | $0 |
| Claude API | ≈$5 | ≈$5 | ≈$20 (Haiku) to $100+ (agent features) |
| Apple Developer (amortized) | $8.25 | $8.25 | $8.25 |
| Domain/DNS | ≈$2 | ≈$2 | ≈$2 |
| **Total** | **≈$10–15** | **≈$60–90** | **≈$170–330** (without SMS ≈$130–320) |

Current spend for comparison: ~$150–170/mo with zero users, plus paid GitHub Actions and Vercel.

## (e) Sources (fetched/searched 2026-10-09 unless a page date is given)

Mobile: https://expo.dev/changelog/sdk-57 (Jun 30, 2026) · https://expo.dev/changelog/sdk-58-beta (Sep 15, 2026) · https://expo.dev/changelog · https://expo.dev/pricing · https://docs.expo.dev/agents/ · https://docs.expo.dev/agents/claude/ · https://docs.expo.dev/mcp/ · https://docs.expo.dev/versions/latest/sdk/glass-effect/ · https://docs.expo.dev/router/advanced/native-tabs/ · https://www.apple.com/newsroom/2026/02/xcode-26-point-3-unlocks-the-power-of-agentic-coding/ (Feb 3, 2026) · https://developer.apple.com/xcode-cloud/ · https://developer.apple.com/programs/ · https://github.com/xtool-org/xtool · https://flutter.dev/blog/flutter-darts-2026-roadmap · https://github.com/flutter/flutter/issues/170310 · https://github.com/wix/Detox
Backend: https://supabase.com/pricing · https://supabase.com/docs/guides/ai-tools/mcp · https://supabase.com/blog/supabase-is-now-an-official-claude-connector (Feb 2026) · https://docs.convex.dev/production/state/limits · https://docs.convex.dev/ai/convex-mcp-server · https://firebase.google.com/pricing · https://neon.com/pricing · https://www.instantdb.com/pricing · https://powersync.com/pricing · https://railway.com/pricing · https://planetscale.com/pricing · https://developers.cloudflare.com/workers/platform/pricing/
Auth: https://clerk.com/pricing · https://clerk.com/changelog/2025-11-13-native-sign-in-with-apple-expo · https://better-auth.com/pricing · https://better-auth.com/docs/integrations/expo · https://supabase.com/docs/guides/auth/social-login/auth-apple · https://docs.expo.dev/develop/authentication/ · https://developer.apple.com/app-store/review/guidelines/ · https://www.twilio.com/en-us/verify/pricing
Money: https://goleary.com/posts/2020-07-29-venmo-deeplinking-including-from-web-apps · https://venmo.com/paymentlinks/ · https://cash.app/press/cash-app-launches-payment-links (Feb 10, 2026) · https://techcrunch.com/2025/09/15/paypal-adds-new-one-to-one-payment-links-that-will-soon-support-crypto · https://kb.splitwise.com/payment-integrations/how-do-i-send-money-via-paypal-or-venmo · https://astraea.law/insights/agentic-payments-money-transmitter-license (Jul 1, 2026) · https://docs.stripe.com/treasury · https://docs.stripe.com/treasury/connect · https://stripe.com/pricing · https://stripe.com/connect/pricing · https://docs.stripe.com/issuing/agents · https://stripe.com/blog/everything-we-announced-at-sessions-2026 (Apr 29, 2026) · https://increase.com/pricing · https://moov.io/pricing · https://plaid.com/pricing/ · https://thepaypers.com/payments/news/visa-launches-intelligent-commerce-connect-for-agentic-payments (Apr 22, 2026) · https://www.digitalcommerce360.com/2026/03/06/openai-shifts-checkout-plans-agentic-commerce-strategy/ · https://github.com/anthropics/commerce-agents
Supporting: https://docs.github.com/en/billing/managing-billing-for-your-products/about-billing-for-github-actions · https://sentry.io/pricing/ · https://posthog.com/pricing.md · https://resend.com/pricing · https://onesignal.com/pricing · https://docs.expo.dev/push-notifications/faq/ · https://vercel.com/pricing · https://platform.claude.com/docs/en/about-claude/pricing

## (f) Unverified / conflicting

- Expo SDK 58 stable date: not on the changelog as of Oct 7, 2026; third parties expected ~second week of October.
- GitHub Actions macOS/Windows multiplier against included minutes.
- Firestore Blaze per-operation rates (third-party).
- Convex Pro price ($25/developer/mo) is from third-party pages.
- Lithic, Dwolla, Unit: sales-led, no published pricing.
- Venmo URL parameters and the `venmo://paycharge` scheme are reverse-engineered; breakage reports (Mar 2024, Jul 2026).
- PayPal Pool Money's current (2026) availability.
- Whether Stripe treats friends-pooling/personal collections as a restricted business under Connect: not checked.
- Mastercard Agent Pay developer onboarding.
- Supabase MCP running with service-role privileges: third-party claim.
- EAS Observe (GA Aug 20, 2026) pricing: not researched; could replace Sentry.
- Google Play one-time $25 fee: general knowledge.
