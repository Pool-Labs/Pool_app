# Drippy: where agent commerce is heading, what it can earn, and what makes it trusted

*Research brief for Pool, 31 October 2026. "Unverified" means one secondary source, or sources that disagree. The search budget ran out before I could check OpenTable's partner API terms, group-booking fees and rent by card; those points are flagged.*

## Insights

1. **Owning the card beats owning the checkout.** OpenAI wound down ChatGPT's in-chat checkout in March 2026, after only about 30 Shopify merchants went live and Walmart's in-chat sales converted at a third of its site's rate ([CNBC](https://www.cnbc.com/2026/03/20/open-ai-agentic-shopping-etsy-shopify-walmart-amazon.html), [MarTech](https://martech.org/walmart-says-chatgpt-checkout-converted-3x-worse-than-its-own-website/)). Drippy needs no merchant integration: it pays with the group's card wherever cards work.
2. **The payment rails are converging on what Pool would build anyway.** Visa lets consumers "set spending limits and conditions" on tokenised cards ([Visa](https://usa.visa.com/about-visa/newsroom/press-releases.releaseId.21361.html)), and Stripe, Ramp, Lithic and Crossmint issue capped or single-use agent cards ([Stripe](https://docs.stripe.com/issuing/agents.md)). For Drippy: one locked card per plan, funded from the pool.
3. **Group approval is open territory.** Every scheme reviewed (Google's AP2, Stripe Link, Ramp) assumes one approver. None handles "the host plus three of five said yes," which could be Pool's moat (based on these sources, not a full market scan).
4. **Trust stops at "you propose, I approve."** Only 9% would let an agent buy on its own, but 32% would let it choose within limits if they approve before paying ([Accenture via AI News](https://www.artificialintelligence-news.com/news/ai-shopping-agents-consumer-trust-accenture-report/)). Just 13% of Gen Z would give AI full control ([NMI](https://www.nmi.com/about-us/news/nmi-research-consumers-want-ai-to-help-them-shop-not-control-their-spending/)). Design for the 32%.
5. **Pool will own Drippy's mistakes.** Consumers open to shopping agents most often blame "the company offering the AI service" when one buys wrong ([YouGov](https://yougov.com/en-us/articles/53060-reality-checks-talkshow-agentic-ai-shopping-agents-michael-nevski)). OpenAI's Operator once bought $31.43 of eggs without the confirmation it was supposed to request ([Washington Post via NZ Herald](https://nzherald.co.nz/business/i-let-chatgpts-new-agent-manage-my-life-it-spent-55-on-a-dozen-eggs/YZB6UAFYIVCNBBFCN3ANROIV5U)). Enforce limits on the card, not in the prompt.
6. **Commissions are thinnest where students spend most.** Restaurants and courts pay affiliates little or nothing, and Ticketmaster pays nothing on presales or an on-sale's first 24 hours ([Ticketmaster](https://developer.ticketmaster.com/support/faq/)). Under the assumptions below, a group yields roughly $90 to $140 a year before costs. Drippy's real money job is moving group spending onto the pool card.
7. **Picking a bank is a revenue decision.** In 2024 debit interchange averaged 1.21% at banks exempt from the Durbin cap (under $10 billion in assets) against 0.47% at capped banks ([Federal Reserve](https://www.federalreserve.gov/paymentsystems/regii-average-interchange-fee.htm)). That gap is why fintechs use small banks; Chime relies on its partner banks' exemption ([S-1](https://www.sec.gov/Archives/edgar/data/1795586/000162828025025059/chimefinancialinc-sx1wq1da.htm)). The cap itself is under legal challenge ([Consumer Finance Monitor](https://www.consumerfinancemonitor.com/2025/08/14/nd-district-court-invalidates-longstanding-debit-card-interchange-rule/)).
8. **Paid placement would break the promise.** 75% of Americans would trust AI agents less if brand money swayed their recommendations ([Harris Poll for Quad](https://www.prnewswire.com/news-releases/75-of-americans-say-they-would-lose-trust-in-ai-shopping-if-results-were-sponsored-302739901.html)). Even OpenAI labels its new ads and pledges they won't change answers ([MacRumors](https://www.macrumors.com/2026/01/16/chatgpt-go-now-available-worldwide/)).
9. **Use approved routes, because bots attract lawsuits.** Amazon sued Perplexity over its shopping agent; an appeals court lifted the injunction in August 2026 ([Retail Insight Network](https://www.retail-insight-network.com/newsletters/us-court-overturns-amazon-injunction-perplexity)). The BOTS Act bans getting around ticket-purchase controls ([PYMNTS](https://www.pymnts.com/legal/2025/trump-signs-executive-order-targeting-ticket-scalpers-and-their-bots/)). New York fines unauthorised listings of restaurant reservations ([Holland & Knight](https://hklaw.com/en/insights/publications/2025/02/new-york-curbs-scalping-of-restaurant-reservations)).

## 1. Agentic commerce, 2025 to 2026

Direction of travel: chat apps keep discovery, merchants keep checkout, and safety moves into the card.

| Player | What and when | How payment works | Status, Oct 2026 |
|---|---|---|---|
| OpenAI and Stripe | Instant Checkout on the Agentic Commerce Protocol, Sept 2025 | A token limited to one seller, amount and expiry; merchant stays merchant of record ([explainer](https://www.eesel.ai/blog/agentic-commerce-protocol-stripe)) | In-chat checkout ended March 2026; buyers now finish on retailer sites and apps ([CNBC](https://www.cnbc.com/2026/03/20/open-ai-agentic-shopping-etsy-shopify-walmart-amazon.html)) |
| Google | AP2, Sept 2025, more than 60 partners ([Google](https://cloud.google.com/blog/products/ai-machine-learning/announcing-agents-to-payments-ap2-protocol)); Universal Commerce Protocol (UCP), Jan 2026 ([American Banker](https://www.americanbanker.com/payments/news/google-shopify-unveil-new-agentic-protocol-for-retailers)) | Signed "mandates" record rules, price caps and the approved cart; card, bank or stablecoin | UCP checkout live for eligible US retailers in Gemini and AI Mode |
| Visa | Intelligent Commerce, April 2025; Trusted Agent Protocol, Oct 2025 | Tokenised cards with consumer-set limits; merchants can tell agents from bots | "Hundreds" of live agent purchases by Dec 2025; Visa forecasts "millions of consumers" by the 2026 holidays ([Visa](https://investor.visa.com/news/news-details/2025/Visa-and-Partners-Complete-Secure-AI-Transactions-Setting-the-Stage-for-Mainstream-Adoption-in-2026/)) |
| Mastercard | Agent Pay: payment tokens tied to registered agents | Promised every US cardholder by the 2025 holidays ([American Banker](https://www.americanbanker.com/payments/news/mastercard-adds-agentic-ai-technology-ahead-of-black-friday)); completion unverified | Its product chief doesn't expect "a huge revenue driver" next year ([Fortune](https://fortune.com/2026/06/10/mastercard-ai-payments-protocol-launch-agentic-finance/)) |
| PayPal and Perplexity | Instant Buy, Nov 2025 | PayPal checkout inside the chat; the retailer stays merchant of record ([PayPal](https://newsroom.paypal-corp.com/2025-11-PayPal-and-Perplexity-Launch-Instant-Buy)) | Free for US users |
| Amazon | Buy for Me beta, April 2025 | Agent checks out on brand sites; no Amazon cut at launch ([TechCrunch](https://techcrunch.com/2025/04/03/amazons-new-ai-agent-will-shop-third-party-stores-for-you)) | Still in beta; some brands say they never opted in ([Modern Retail](https://www.modernretail.co/technology/brands-are-upset-that-buy-for-me-is-featuring-their-products-on-amazon-without-permission/)) |
| Klarna | AI assistant: 2.3 million support chats in month one, 2024 ([Klarna](https://www.klarna.com/international/press/klarna-ai-assistant-handles-two-thirds-of-customer-service-chats-in-its-first-month/)); product protocol for agents, Dec 2025 ([American Banker](https://www.americanbanker.com/payments/news/inside-klarnas-agentic-product-protocol)) | Agents search Klarna's product feed | Resumed hiring human support staff in 2025 ([Entrepreneur](https://www.entrepreneur.com/business-news/klarna-ceo-reverses-course-by-hiring-more-humans-not-ai/491396)) |
| Agent cards | Stripe Issuing for agents and Link agent wallet, April 2026 ([TechCrunch](https://techcrunch.com/2026/04/30/stripe-link-digital-wallet-ai-agents-shopping/)); [Ramp](https://agents.ramp.com/docs/agent-cards/overview); [Lithic](https://www.lithic.com/blog/arcade-e-commerce-agents); [Crossmint](https://crossmint.com/announcement/agentic-cards-api-launch-visa-basistheory), June 2026 | Single-use or merchant-locked virtual cards, with each charge approved as it happens | Link needs approval for every purchase, for now |

**How agents are kept safe today:**
- **Narrow credentials:** one merchant, one amount, a short window, or a single use.
- **Limits checked on every charge,** in real time.
- **Signed records** of what the user approved (AP2).
- **Verified agent identity** for merchants (Visa).
- **A human yes** before paying (Stripe Link, Ramp).

## 2. Monetisation

| Revenue stream | Typical rate (source) | Fit with Pool's rules | Main risk |
|---|---|---|---|
| Debit interchange on the pool card | 1.21% ($0.51 a purchase) at exempt banks, 0.47% ($0.23) at capped banks, 2024 ([Fed](https://www.federalreserve.gov/paymentsystems/regii-average-interchange-fee.htm)) | Fits: a merchant-side fee, not interest | Pool's share is negotiated (unknown); the cap is in court |
| Stays | Booking.com: 25 to 40% of its own commission (third-party, unverified) ([Track360](https://track360.io/blog/booking-com-affiliate-partner-program-operator-teardown-2026)). Booking Holdings' 2025 revenue was about 14.5% of gross bookings, my calculation ([results](https://www.sec.gov/Archives/edgar/data/1075531/000107553126000008/q4-25bkngearningsrelease.htm)). Expedia: "up to 4%" for Travel Shops ([Expedia](https://creator.expediagroup.com/)). Airbnb: no open programme since 2021 ([CNBC](https://www.cnbc.com/2021/03/01/airbnb-ends-affiliate-program-as-it-ramps-up-host-recruitment-campaign.html)) | Fits | Paid after the stay; a cancellation voids it |
| Activities | Viator 8% ([Viator](https://partnerresources.viator.com/)); GetYourGuide about 8%, though third-party listings range from 5 to 8% ([Lasso](https://getlasso.co/affiliate/get-your-guide/)) | Fits | Students book these rarely |
| Event tickets | Ticketmaster varies by country, e.g. 1% in the UK (unverified) ([Travelpayouts](https://www.travelpayouts.com/en/offers/ticketmaster-affiliate-program)), and pays nothing on presales or the first 24 hours ([Ticketmaster](https://developer.ticketmaster.com/support/faq/)). Resale sites: 0.4 to 9% (listings conflict) | Fits | Hot drops excluded; affiliates usually can't sell in their own checkout |
| Restaurants | No verified affiliate rate. Restaurants pay OpenTable about $1 to $1.50 per network diner (third-party) ([Eat App](https://restaurant.eatapp.co/blog/opentable-pricing)); Resy charges no per-cover fee ([Resy](https://resy.com/join/plans-pricing/)) | Fits | Probably $0 without direct deals |
| Sports courts | No affiliate model found; CourtReserve's API is only on its top plans ([CourtReserve](https://intercom.help/courtreserve/en/articles/12771256-understanding-the-courtreserve-api)) | Fits | Deals happen club by club |
| Subscription ("Drippy+") | Monthly: ChatGPT Go $8, Plus $20 ([MacRumors](https://www.macrumors.com/2026/01/16/chatgpt-go-now-available-worldwide/)); Duolingo Max about $29.99 (third-party) ([Mindomax](https://www.mindomax.com/duolingo-cost)); Klarna memberships $4.99 to $44.99 ([FF News](https://ffnews.com/newsarticle/paytech/klarna-launches-premium-and-max-memberships-in-the-u-s-offering-lounge-access-and-premium-perks-without-spending-requirements-as-americans-face-1-23-trillion-in-credit-card-balances/)) | Fits if no perk involves chance and Droplets keep no cash value | Charging for safety features would backfire |
| Group-booking fee or premium | No benchmark found; Resy charges restaurants 2 to 3% on prepayments ([Resy](https://resy.com/join/plans-pricing/)) | Fits if shown up front | The FTC requires all-in prices for tickets and lodging ([FTC](https://www.ftc.gov/news-events/news/press-releases/2024/12/federal-trade-commission-announces-bipartisan-rule-banning-junk-ticket-hotel-fees)) |
| Merchant-paid placement | No benchmark gathered | Legal, but strains "Honest by default" | 75% would trust AI agents less ([Harris](https://www.prnewswire.com/news-releases/75-of-americans-say-they-would-lose-trust-in-ai-shopping-if-results-were-sponsored-302739901.html)) |
| Float or interest on balances | Not modelled | Conflicts: PRODUCT.md says "No interest anywhere," not only for users | Undercuts the brand; pooled ledgers are risky too (Synapse's collapse left a $65 to $95 million shortfall) ([Business Journalism](https://businessjournalism.org/2025/02/synapse/)) |

**On float:** of these streams, only float involves interest. If the bank offers any balance-linked payment, write the no-interest rule into the contract.

### Per-group economics (illustrative only)

All inputs except cited rates are assumptions:
- A group of six spends $3,600 a year on the pool card ($50 per member per month).
- That total includes one trip Drippy books: $1,200 of lodging on Booking.com, $300 of activities on Viator and $400 of concert tickets.
- Booking.com's commission on the stay matches Booking Holdings' 2025 average of 14.5%.

| Line | Exempt bank | Capped bank |
|---|---|---|
| Interchange on $3,600 (1.21% or 0.47%) | $43.56 | $16.92 |
| Lodging: $1,200 × 14.5% × 25 to 40% | $43.50 to $69.60 | $43.50 to $69.60 |
| Activities: $300 × 8% | $24.00 | $24.00 |
| Tickets: $400 × 1% (zero if bought at the on-sale) | $4.00 | $4.00 |
| Restaurants and courts | $0 | $0 |
| **Gross per group per year** | **$115 to $141** | **$88 to $115** |

That is roughly $15 to $24 per member a year, gross: Pool keeps only part of the interchange, and costs (card issuing, identity checks, AI, support, disputes) aren't deducted. Subscriptions would add revenue, but take-up is unknown. Chime reported $251 average revenue per active member in Q1 2025, mostly from payments ([S-1](https://www.sec.gov/Archives/edgar/data/1795586/000162828025025059/chimefinancialinc-sx1wq1da.htm)), but Chime is people's main account and a pool card is a second card. Revenue grows with groups and their pool spending.

## 3. Trust

**What the surveys say:**
- **Forrester (March 2025):** 24% of US online adults trust agents with routine purchases ([Forrester](https://www.forrester.com/report/many-us-consumers-believe-in-agentic-commerce-but-few-trust-it-to-make-purchases/RES188737)).
- **YouGov (Sept 2025, 1,000 adults):** 42% would likely let AI buy for them, rising to 48% among Gen Z and Millennials ([YouGov](https://yougov.com/en-us/articles/53060-reality-checks-talkshow-agentic-ai-shopping-agents-michael-nevski)).
- **Harris Poll for Quad (Feb 2026, 2,180 adults):** 39% trust agents with everyday purchases, and 54% of Gen Z trust AI tools over store staff for unbiased advice ([Harris](https://www.prnewswire.com/news-releases/75-of-americans-say-they-would-lose-trust-in-ai-shopping-if-results-were-sponsored-302739901.html)).
- **Accenture (2026, 25,590 people, 16 countries):** 32% would let an agent decide within limits if they approve before payment; 9% would let it shop alone ([AI News](https://www.artificialintelligence-news.com/news/ai-shopping-agents-consumer-trust-accenture-report/)).
- **NMI (Aug 2026, 1,000 US adults):** 11% have bought something with AI, 70% want the power to review or override, and 69% don't trust AI to handle payments securely ([NMI](https://www.nmi.com/about-us/news/nmi-research-consumers-want-ai-to-help-them-shop-not-control-their-spending/)).

**Design patterns, adapted for a group:**
1. **Confirm before paying.** Show the merchant, the all-in total, each person's share and the balance left, then wait for "book it." Operator's confirmation step failed, so the card should also decline anything the group didn't confirm.
2. **Caps the card enforces.** Each plan gets its own card, limited to the approved amount, the merchant type and a short expiry.
3. **Host rules and a quorum.** The host picks who can say "book it." Above a set amount, Drippy waits for a quorum, such as the host plus two (my proposal, not from a source).
4. **Show the reasoning:** price per head against the budget, distance, ratings, and what got ruled out. Accenture lists perceived neutrality as a trust condition.
5. **Undo.** Prefer refundable options, post the cancel-by time, and offer one-tap cancel while it's free.
6. **Receipts to everyone,** instantly. Flag any gap between the approved and final amount (an added tip, say) and open a dispute when needed.
7. **A freeze button** for any admin.

## 4. Drippy feature roadmap

Wow and feasibility (1 to 5) are judgment calls; score is wow times feasibility.

| Rank | Feature | Wow | Feasible now | Score | What makes it possible, and what to watch |
|---|---|---|---|---|---|
| 1 | "Book it": confirm, single-use card, group receipt | 4 | 5 | 20 | Agent-card APIs exist ([Stripe](https://docs.stripe.com/issuing/agents.md)); everything else depends on it |
| 2 | Group Wrapped (semester and year recaps) | 5 | 4 | 20 | Spotify Wrapped 2025 hit 200 million engaged users in a day, with a multiplayer mode ([TechCrunch](https://techcrunch.com/2025/12/04/spotify-says-wrapped-2025-is-its-biggest-yet-with-200m-users-in-its-first-day)). Needs months of data; no chance mechanics |
| 3 | Budget-fit finder ("$25 a head, 8 of us, Friday") | 4 | 4 | 16 | Pool knows the balance; recheck live prices before asking |
| 4 | Best-time finder | 4 | 4 | 16 | Google Calendar's free/busy API checks up to 50 calendars per request ([Google](https://developers.google.com/workspace/calendar/api/v3/reference/freebusy/query)); polls cover the rest |
| 5 | Group taste memory (diets, vibes, price comfort) | 4 | 4 | 16 | Opt-in and deletable; 54% find AI access to shopping history unappealing ([Harris](https://www.prnewswire.com/news-releases/75-of-americans-say-they-would-lose-trust-in-ai-shopping-if-results-were-sponsored-302739901.html)) |
| 6 | Auto-book once everyone has chipped in | 5 | 3 | 15 | Like AP2's pre-signed mandate; needs holds or price locks, as slots can sell out mid-collection |
| 7 | Chip-in nudges and low-balance warnings | 3 | 5 | 15 | Frame them as "who's in," never as debt |
| 8 | Cheapest-date finder for trips | 4 | 3 | 12 | Flight APIs like Duffel, now powering Meta's Muse agent ([Duffel](https://duffel.com/blog/millions-of-users-can-now-use-duffel-to-search-book-and-manage-holidays-on-muse-the-new-personal-ai-agent-from-meta)); lodging date prices vary by partner |
| 9 | Fair-share chip-in suggestions | 2 | 5 | 10 | Before the plan only, so Pool never reads like bill-splitting |
| 10 | Recurring plans (weekly court, monthly dinner) | 3 | 3 | 9 | Card limits can reset monthly; rent often needs a bank transfer (unverified) |
| 11 | Group deals | 4 | 2 | 8 | Needs merchant partners; label deals, keep them out of ranking |

**What other AI planners teach:**
- **Mindtrip** has had a group chat with its AI since 2024 ([Globetrender](https://globetrender.com/2024/09/24/mindtrip-launches-group-chat-feature/)). Put Drippy in the group chat.
- **Duffel** counts AI platforms among its fastest-growing customers ([Duffel](https://duffel.com/blog/millions-of-users-can-now-use-duffel-to-search-book-and-manage-holidays-on-muse-the-new-personal-ai-agent-from-meta)). Book through APIs, not scraping.
- **Navan's** blog says AI assistants "guide decisions before transactions occur" to prevent policy breaches ([Navan](https://navan.com/blog/ai-travel-assistants-compared)). Host rules can work that way.
- **Layla**, a free trip planner, earns from transactions and licensing, per third-party profiles ([Dealroom](https://app.dealroom.co/companies/layla_1)).
- **Clockwise** shut in March 2026 when Salesforce hired its team, per a competitor's blog ([Doodle](https://doodle.com/en/clockwise-is-shutting-down-what-to-do-next-in-2026/)). Scheduling is a feature, not a business.
- **Partiful:** I found no AI features, and Snapchat Plans now competes for invites ([TechCrunch](https://techcrunch.com/2026/09/10/snapchat-takes-aim-at-partiful-with-new-event-planning-features/)). Pool's edge is the money.
- **Rodeo** (founded by former Hinge executives, $8.5 million raised in March 2026) turns screenshots into plans and doesn't market itself as AI ([Global Dating Insights](https://www.globaldatinginsights.com/featured/former-hinge-execs-raise-8-5m-for-rodeo-social-app/)). Lead with the outcome.
- **Howdy and Boardwalk** didn't turn up; nearest matches: [Cobble](https://apps.apple.com/us/app/cobble-ai-group-planner/id1472811526), Planloop, Digipals and Shapes.

## 5. Risks

- **The law that bites is money law, not AI law.** Regulations E (debit) and Z (credit) protect people from unauthorised charges, but not always once they've handed their card or login to someone else. The Consumer Bankers Association says it is "unclear, at best" whether that exception covers AI agents ([CBA](https://consumerbankers.com/wp-content/uploads/2026/01/CBA-Agentic-Symposium-White-Paper-2026-01v2.pdf)). Ask counsel and the bank who counts as "the consumer" on a group card, and whether state money-transmission rules apply to how group funds are held.
- **AI-specific rules are in flux.** Enforcement of Colorado's AI Act was stayed in 2026 ([Privacy World](https://www.privacyworld.blog/2026/05/the-colorado-ai-act-hits-a-wall-litigation-legislative-uncertainty-and-an-enforcement-standstill/)), and the CBA expects no quick federal action.
- **Chargebacks.** The CBA warns that agent errors could swamp dispute systems built for people, and that merchants may bear chargebacks even when the agent was authorised. Pool needs a group dispute policy: who can file, and how refunds return to the pool.
- **Liability and invented bookings.** A Canadian tribunal held Air Canada liable for its chatbot's advice ([CBS](https://www.cbsnews.com/news/aircanada-chatbot-discount-customer)). Instant Checkout's scraped stock and prices went stale (CNBC), and AI planners have reportedly sent hikers to a canyon that doesn't exist ([OECD](https://oecd.ai/en/incidents/2025-09-29-8b4f)). Drippy should say "booked" only once the merchant issues a confirmation number, and should always quote all-in prices.
- **Platform rules.** Use official APIs and hand-offs, never bots in ticket queues. The FTC is suing Live Nation and Ticketmaster over hidden fees and ticket-limit evasion ([ABC7](https://abc7news.com/post/ftc-lawsuit-federal-trade-commission-sues-live-nation-ticketmaster-saying-forces-fans-pay-more-concerts-events/17844152/)).

## 6. Five website lines for Drippy

No stats. Each line is honest only once the feature ships as described.

1. **"Drippy plans it. You tap yes. Done."** (Needs the confirm step.)
2. **"Tell Drippy the vibe and the budget. It does the scrolling."**
3. **"Nothing gets booked without a yes from your group."** (Needs approval enforced on the card.)
4. **"Every booking, every receipt, in front of everyone."** (Needs instant group receipts.)
5. **"Drippy works for your group, not for advertisers."** (Only if there is no paid ranking.)
