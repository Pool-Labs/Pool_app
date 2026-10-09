# Research: market, competitors, target user, AI-agent angle, GTM (as of 2026-10-09)

Produced by a research agent (~45 web searches + ~40 page fetches). Direct Reddit fetches were blocked, so "what users hate" comes from App Store/Trustpilot/OzBargain threads and secondary write-ups. Some sources (Revolut help, CNBC, BusinessWire, Frommers, Financial Brand) returned 403; facts from those are cited via mirrors or marked.

## (a) Bottom line

There is a real gap, but it is **not** "another ledger" and it is **not** "AI books the Airbnb for the group." Ledgers are commoditized (Splitwise, Venmo Groups, Tricount "free, no ads, no limits", open-source Spliit) and the big wallets have all shipped **collect-in-advance pools** in the last 20 months (PayPal Pools Nov 2024, Cash App Pools Jul 2025, Apple Cash receipt-split in iOS 27). The hole the incumbents leave is the **persistent, multi-person spending account with roles and cards**, exactly what Braid proved demand for (5%/week volume growth for 22 weeks in 2022, 50K users) before its sponsor bank pulled out, and exactly what Braid's founder relaunched as **Pool United (poolmoney.com) in Oct 2025 with $4.5M, a Visa debit card and First Internet Bank**: a funded competitor with your name. Braid's post-mortem is blunt that trips/bachelor parties were "a red herring… massive churn, low relative volume," while households, coparents, teams, churches and clubs retained. The AI-agent angle is a genuine white space (nobody ships group-authorized agent spend; a16z and Rye's 2026 landscapes list no shared/group wallets), but consumer trust is at 8% for AI completing a booking and liability rules for agent errors are unsettled, so it should be a v2 layer on top of a pool that already holds money, not the wedge. A solo founder with no budget should **not** start by holding money (Braid: "for every hour on engineering… another hour on compliance, and a third on fraud"); start as a non-custodial ledger + collect-via-link for one recurring, organizer-led group type, settle through Venmo/Cash App/Apple Cash, and earn the right to custody via a BaaS partner later.

## (b) Competitor table

| Name | What it does | Holds money? | Pricing | Top complaint | Status (2026) |
|---|---|---|---|---|---|
| **Splitwise** | Ledger; settle via Venmo/PayPal (US), Tink pay-by-bank (UK/DE/AT) | No | Free: ~3–4 expenses/day + 10-s ad since late 2023; Pro $2.99–4.99/mo, $29.99–39.99/yr (per-user) | Daily cap + upsell ads; Trustpilot 2.0/5 (64% one-star); App Store 4.0/29K | Alive, organic growth; tens of millions registered |
| **Venmo Groups** | In-app ledger, auto equal split, settle in Venmo | Venmo balance, but Groups is a ledger | Free | Lump-sum only, no receipts/itemization; all members need Venmo | Launched Nov 14 2023; ≤30 members |
| **PayPal Pools** | Collect-in-advance pool via link; non-PayPal users pay by card | Yes (pool → organizer balance) | Free to create; card/intl fees | Organizer must have verified PayPal Balance; conflicting reports on availability | Relaunched Nov 2024; official page live Oct 2026 |
| **Cash App Pools** | Goal-based pool; non-users pay via Apple/Google Pay | Yes, until organizer closes | Free from balance; 3% on credit card | Contributions "at your own risk"; GA unconfirmed | Launched Jul 29 2025 to select users |
| **Apple Cash Split Bill (iOS 27)** | Receipt scan → per-item requests in Messages/Wallet/Camera | No (P2P requests) | Free | US-only, Apple Intelligence devices, Apple Cash users only | Announced WWDC Jun 8 2026 |
| **Zelle** | Bank-app split request ≤10 recipients | No | Free | No ledger/tracking | Live via banks |
| **Tricount (bunq)** | Ledger, multi-currency, offline, imports Splitwise | No | "Free. No ads. No limits." | bunq-tied signup, exports removed (vendor claims) | 20M+ users claim; EU-strong |
| **Settle Up** | Ledger, web+iOS+Android | No | Free w/ ads; Premium ~$3.49/mo | Ads | Alive |
| **Splid** | Offline, no-account ledger | No | One-time ~$4.99 | Minimal | Alive |
| **Spliit** | Open-source Splitwise clone (MIT, PWA) | No | Free/self-host | No native apps, no payments | Alive |
| **Kittysplit** | No-signup event splitter | No | Free basic | Paid multi-currency | Native apps Aug/Sep 2025 |
| **Tab / Plates** | Restaurant receipt splitting; Tab hands off to Venmo | No | Free | Collection manual | Alive (Plates = Splitwise) |
| **Revolut Group Bills / Monzo Split** | Bank-native ledgers; guests via link | Bank accounts | Free | Amount-only splits; UK/EU | Monzo Mar 2025; Revolut ~Jul 2026 |
| **Honeydue** | Couples budgeting | No | Free | Not for groups | Alive |
| **Cheddar Up** | Organizer collection for teams/PTAs; payers need no app | Yes until withdrawal | Free plan; 3.95%+$0.95 card fee passed to payer; Pro $15/mo | Fees; B2B feel | Alive |
| **LeagueSafe** | Fantasy-league dues escrow; funds locked all season; **member vote on payouts** | Yes | No rake | — | Alive, all 50 states |
| **Braid** | FDIC multi-user "money pool" | Yes | — | Sponsor bank exit | Shut Sep 2023 |
| **Pool United (Peyton)** | Multi-user account; admin/spender/viewer; free Visa debit cards; interchange revenue | Yes (First Internet Bank, FDIC pass-through) | Free; interchange + instant-transfer fees | Early (alpha Oct 2025) | **Live, $4.5M seed, same name/category as yours** |
| **Bach** | Bachelorette planning + bookings + expense split + chat | No | Free | — | $17M raised (2022–23) |
| **Troupe (JetBlue)** | Group-trip polls/voting/RSVP | No | Free | No money | No news since 2022 |
| **AI splitters** (SplitterUp, AiMoola, Split Circle, Splitting-AI, Paysplit/Splito) | Receipt OCR / NL entry | No | Free/freemium | Thin, SEO-driven | 2025–26 launches |

## (c) Failure lessons

1. **Braid (2019–Sep 2023, $10M):** 2.5 yrs to PMF; early adopters were fraudsters ("fake PMF"); spent "millions" on compliance; sponsor bank went dark Jul 2022–Jan 2023 and left fintech sponsorship; third-party stack ate margin. Product lesson: **episodic social money (trips, bachelor parties) churned; recurring n-person entities (households, coparents, teams, churches, firehouses) stuck.** "Split payments with friends" = "red herring… just use Venmo."
2. **PayPal Money Pools (2017–Nov 2021):** competitors didn't force every contributor to have a PayPal account. Relaunch (2024) fixed exactly that. Lesson: **the non-user payer link is table stakes.**
3. **Tilt/Crowdtilt (2012–2017):** campus-driven group collection, $375M valuation, dropped organizer fees to zero, acqui-hired by Airbnb. Lesson: **episodic collection + zero fees is not a business; interchange or a recurring entity is needed.**
4. **OpenAI Instant Checkout (Sep 2025 → Mar 2026 retreat):** conversion ~1/3 of click-out; merchants resisted ceding the customer. Lesson for an agent-pays product: **merchants and users both want to keep control of the transaction.**
5. **Growth stories:** Splitwise began as SplitTheRent (Feb 2011, roommates) and grew organically with no paid spend; Venmo spread via public social feed + college campuses. **What people use for trips today:** Splitwise/Settle Up + Venmo, Venmo Groups, or a Google Sheet.

## (d) Target user and ranked wedges

Data points: 32% of US adults paid a group expense expecting repayment; 55% of those had a bad outcome (42% lost money, 24% hurt a relationship; millennials 62%), Bankrate Aug 2024, n=2,502. Group-trip organizers: 38% never fully repaid, 29% fought with a friend, 52% fronted $500+, 22% maxed a card, Airbnb Nov 2017, n=2,000. 31% of Americans are owed money by friends/family (median $400; Gen Z 46%); 60% who asked weren't repaid, LendingTree Nov 2021. 56% of Gen Z/millennials feel obligated to attend weddings/bach trips despite strain; 38% took on debt, Credit Karma via Fortune Jul 2025.

**Recommendation: the "treasurer" of a recurring, organizer-led small group (roommates/household first; rec-sports team, supper club, fantasy league second).** Reasoning: (1) Braid's retention data and Pool United's and Venmo's stated use cases all converge on recurring groups; (2) the organizer is a single, highly motivated buyer who recruits the rest (Partiful/Luma host-loop pattern); (3) it is reachable for free: one treasurer posts in a campus/rec-league/neighborhood group chat, whereas trips are seasonal, churn, and are now owned by Cash App/PayPal/Apple at zero price.

Ranked wedges (solo founder, $0 budget):
1. **Roommates/households (rent, utilities, groceries)**: recurring monthly, Splitwise's origin, Braid's best cohort; pain = Splitwise daily cap + per-person Pro.
2. **Rec-sports teams / club dues**: organizer collects in advance; Cheddar Up charges 3.95%+$0.95; recurring seasons.
3. **Fantasy leagues / office pools**: LeagueSafe proves people will let a third party hold money for a season with a payout vote; mind gambling-law lines.
4. **Bachelor/bachelorette & group trips**: biggest emotional pain and best survey stats, but episodic, crowded (Bach $17M, Troupe, Wanderlog), and now free in Cash App/PayPal; use as a seasonal acquisition hook, not the core.
5. **Group gifts / tailgates**: pure collection; already solved by PayPal/Cash App pools.
6. **Couples**: Honeydue territory; low willingness to pay.

## (e) AI-agent assessment

- **Nobody ships "group-authorized agent spend."** a16z's May 2025 stack piece uses a group holiday as the example yet lists no shared wallets; Rye's Mar 2026 landscape has none. Closest: Troupe (voting, no money), LeagueSafe (money + payout vote, no agent), Pool United (roles + cards, no agent).
- **Rails exist but are pilot-stage:** Google AP2 (Sep 2025) donated to FIDO Apr 28 2026 with v0.2 "Human Not Present" mandates; Mastercard Agent Pay (US rollout Nov 2025), Visa Trusted Agent Protocol (Oct 2025); Amex "Agent Purchase Protection" announced Apr 14 2026. Stripe Shared Payment Tokens are single-merchant, single-amount, single-user.
- **Trust is the blocker:** only 8% of travelers are comfortable letting AI complete a booking (53% OK with suggestions; 66% won't let it buy), Expedia/YouGov n=5,700, Mar 2026. OpenAI's checkout retreat (Mar 2026) and Amazon blocking agents show platform hostility.
- **Unsolved problems for a group:** (1) authorization: whose card/mandate, what scope (AP2 mandates are per-person, not per-group); (2) consensus: quorum/veto/spend caps per member (LeagueSafe vote, Pool spender limits are the precedents); (3) refunds/disputes: no agent-error reason code, merchants eat losses by default, 93% of merchants want agent providers liable (PYMNTS Sep 2026), a pooled refund must be re-split.
- **Verdict:** real gap, wrong first move. Sequence: ledger → collect-via-link → (BaaS) pooled balance with roles/cards → agent that *proposes* and executes only after a group vote with a hard cap, starting with low-regret, refundable purchases (food delivery, tickets with resale) rather than lodging.

## (f) GTM playbook, ranked by cost-effectiveness

1. **Organizer-share links that work for non-users (free).** Partiful: invite link = landing page, RSVP with phone/email, no install; 5M new users H1 2025 on reportedly no marketing spend. Yope: 70–80% of users arrive via invites, 40% D7 (TechCrunch Feb 2025). Cash App/PayPal/Monzo/Revolut all added non-user payer links in 2024–26. Build this first.
2. **Founder-on-camera TikTok/IG organic (time, $0).** Cal AI grew primarily via creators showing the "magic moment". For Pool the demo is "treasurer collects $600 for the team in one link."
3. **Campus / rec-league ambassadors ($100/mo stipends).** Partiful paid ambassadors $100/mo. Retention after install is the known failure mode.
4. **Micro-creator payouts per post.** Works but needs cash; do after organic formats are proven.
5. **ASO + long-tail SEO.** US App Store page-view→install averages 8.56% (AppTweak). "Splitwise alternative" SEO is crowded; target narrower queries ("team dues app," "roommate rent tracker").
6. **Waitlist with referral position.** Fine as a pre-launch list, not a growth engine.
7. **Product Hunt / HN.** One-day spike.
8. **Paid UA.** ~$2–10/install utility, $20+ finance: not viable at $0.

## (g) Website verdict

A brochure site barely matters; **web pool pages matter a lot.** Every incumbent's 2024–26 feature is "non-user pays via link," and Partiful's loop is literally a web page per event. Ship: (1) a public/share page per pool (view balance, pay your share, "open in app" Smart App Banner via `apple-itunes-app` meta tag with `app-argument` deep link); (2) universal links so iMessage shares open the right pool; (3) a minimal landing page for ASO backlinks and a few long-tail SEO pages. App Clips can let a non-user pay without installing. Expect single-digit-percent web-share→install conversion.

**Name risk:** "Pool/Pools" is now used by Pool United (poolmoney.com, Oct 2025), Cash App Pools and PayPal Pools; expect ASO collisions and possible trademark friction; check USPTO before investing in the brand.

## (h) Sources (URL, date)

- Splitwise App Store listing: https://apps.apple.com/us/app/splitwise/id458023433
- TechCrunch, Splitwise $20M (2021-04-28): https://techcrunch.com/2021/04/28/splitwise-raises-20m-series-a-to-help-everyone-in-the-world-divvy-expenses
- Wikipedia Splitwise: https://en.wikipedia.org/wiki/Splitwise
- ITVoice, Splitwise limits (2023-12-30): https://www.itvoice.in/splitwise-has-introduced-restrictions-on-the-number-of-free-expenses-users-can-add
- OzBargain thread (2023-11-30): https://www.ozbargain.com.au/node/817343
- Trustpilot Splitwise: https://www.trustpilot.com/review/splitwise.com
- it-finanzmagazin, Splitwise pay-by-bank (2025-10-28): https://www.it-finanzmagazin.de/splitwise-kann-jetzt-in-app-zahlungen-dank-pay-by-bank-von-tink-234989/
- PayPal newsroom, Venmo Groups (2023-11-14): https://newsroom.paypal-corp.com/2023-11-14-Introducing-Venmo-Groups
- Venmo help: https://help.venmo.com/cs/articles/setting-up-a-group-vhel106
- TechCrunch, PayPal revives pools (2024-11-19): https://techcrunch.com/2024/11/19/paypal-revives-its-money-pooling-feature/
- PayPal Pools page: https://www.paypal.com/us/digital-wallet/send-receive-money/pool-money
- TechCrunch, Cash App Pools (2025-07-29): https://techcrunch.com/2025/07/29/cash-app-users-can-now-pool-money-for-group-payments-even-with-non-users/
- Cash App Pools: https://cash.app/send/pools ; https://cash.app/legal/pools-contributors-no-account-tos
- Apple Support, Split the bill with Apple Cash: https://support.apple.com/en-us/127565
- TechCrunch, Apple bill splitting (2026-06-08): https://techcrunch.com/2026/06/08/apple-is-fixing-the-headache-of-splitting-the-bill-with-its-new-siri-in-camera-feature/
- Bank of America Zelle split: https://www.bankofamerica.com/online-banking/zelle-faqs/
- Tricount: https://www.tricount.com/en ; Settle Up: https://settleup.io/ ; Spliit: https://github.com/spliit-app/spliit
- Kittysplit blog (Sep 2025): https://blog.kittysplit.com/mobile-app-release/
- Monzo Split (2025-03-24): https://community.monzo.com/t/bill-splitting-and-shared-tabs-are-now-monzo-split-and-even-better/176914
- Revolut Group Bills: https://ffnews.com/news/revolut-launches-group-bills ; https://help.revolut.com/en-US/help/transfers/internal-transfers/groups/
- TechCrunch, Lydia/Sumeria (2024-05-15): https://techcrunch.com/2024/05/15/lydia-the-french-social-payment-app-with-8-million-users-launches-mobile-banking-app-sumeria/
- Amanda Peyton, Braid post-mortem (2023-10-06): https://amandapeyton.com/blog/2023/10/braid-is-dead-long-live-braid/
- Upstarts, Pool launch (2025-10-06): https://www.upstartsmedia.com/p/braid-founder-launches-new-startup-pool
- PYMNTS, Pool United (2025-10-06): https://www.pymnts.com/consumer-finance/2025/pool-united-unveils-multi-user-financial-account-consumers/
- Pool United: https://poolmoney.com/
- Tilt: https://en.wikipedia.org/wiki/Tilt.com ; https://www.fintechfutures.com/paytech/payments-firm-tilt-wilts
- PayPal 2021 shutdown context: https://techcrunch.com/2024/11/14/paypals-new-feature-will-let-you-easily-split-expenses-with-family-and-friends/
- Cheddar Up pricing: https://www.cheddarup.com/pricing/
- LeagueSafe: https://www.leaguesafe.com/blog/collect-fantasy-league-dues-online
- TechCrunch, Bach $8M (2022-04-20): https://techcrunch.com/2022/04/20/bach-8m-travel-app-planning-bachelor-bachelorette-trips
- JetBlue Troupe (2022-09-21): https://ir.jetblue.com/news/news-details/2022/nbspJetBlue-Travel-Products-Launches-New-Travel-App-Troupe-09-21-2022/default.aspx
- Bankrate Financial Taboos (Aug 2024): https://www.bankrate.com/banking/financial-taboos-survey-2024
- Airbnb split payments survey (2017-11-28): https://news.airbnb.com/airbnb-makes-group-travel-easy-with-global-launch-of-split-payments/
- LendingTree owed-money survey (2021-11-11): https://www.lendingtree.com/personal/friend-or-family-owes-money-survey/
- Fortune, Gen Z group-trip debt (2025-07-08): https://fortune.com/2025/07/08/gen-z-millennials-debt-group-trips
- Expedia AI Trust Gap (2026-04-14): https://ir.expediagroup.com/news-and-events/news/news-details/2026/Expedia-Group-Reveals-The-AI-Trust-Gap-Travelers-Embrace-AI-for-Planning-but-Rely-on-Trusted-Brands-to-Book/default.aspx
- Modern Retail, Instant Checkout post-mortem (2026-03-27): https://www.modernretail.co/technology/what-went-wrong-with-chatgpts-instant-checkout/
- Google, AP2 to FIDO (2026-04-28): https://blog.google/products-and-platforms/platforms/google-pay/agent-payments-protocol-fido-alliance/
- Coincub, agent chargebacks (2026-08-28): https://coincub.com/blog/ai-agent-chargebacks-liability-risks-for-merchants/
- Forkast, liability gap (2026-10-06): https://forkast.news/the-agentic-commerce-liability-gap-who-pays-when-the-agent-buys-wrong/
- a16z, agent payments stack (2025-05-29): https://a16z.com/newsletter/agent-payments-stack/
- Rye, agentic commerce landscape (2026-03-12): https://rye.com/blog/agentic-commerce-startups
- OAG, Sabre/PayPal/Mindtrip (2026-03-05): https://www.oag.com/blog/march-2026-the-month-agentic-travel-gets-real
- PYMNTS, Amazon v Perplexity appeal (Aug 2026): https://www.pymnts.com/news/retail/2026/appeals-court-overturns-ban-on-perplexity-ai-shopping-agents-on-amazon/
- TechCrunch, Yope (2025-02-24): https://techcrunch.com/2025/02/24/yope-is-sparking-genz-and-vc-interest-with-an-instagram-like-app-for-private-groups
- Sacra Partiful: https://sacra.com/c/partiful/ ; DailyDropout Partiful: https://www.dailydropout.fyi/startup/partiful
- TechCrunch Locket (2025-11-03): https://techcrunch.com/2025/11/03/lockets-social-app-is-picking-up-steam-with-gen-alpha/
- NGL: https://en.wikipedia.org/wiki/NGL_(app)
- Allen Yao, consumer app growth playbook: https://getresidualthoughts.substack.com/p/the-consumer-app-growth-playbook
- Cal AI playbook (vendor): https://growthcurve.co/three-engines-and-an-exit-the-cal-ai-growth-playbook
- AppTweak conversion benchmarks (2026-05-18): https://www.apptweak.com/en/aso-blog/average-app-conversion-rate-per-category
- Apple Smart App Banners: https://developer.apple.com/documentation/webkit/promoting-apps-with-smart-app-banners
- Venmo growth (academic): https://www.sciencedirect.com/science/article/pii/S0736585320300885

## (i) Unverified or conflicting

- Splitwise exact free cap (3 vs 4/day) and a claimed Jul 2026 Pro increase to $49.99/yr (single vendor blog).
- Venmo Groups "20 groups per user," no-itemization claim, adoption figures (none published).
- Whether PayPal Pools is still available in 2026 (official page says yes; some vendor blogs say no).
- Cash App Pools general availability.
- iOS 26 Apple Cash "group chat" split (single source); iOS 27 ship date.
- Tricount/bunq details; Settle Up/Splid prices (vendor blogs).
- Mindtrip in-chat flight booking live May 2026 (affiliate reviews).
- Mastercard Agent Pay US rollout dates, Visa TAP dates, "CFPB Jan 2026 advisory" (single vendor blog).
- Partiful 5M new users / "no marketing spend"; Cal AI creator counts; campus-ambassador cost figures (vendor/secondary).
- Reddit-specific sentiment: not directly retrievable in this session.
