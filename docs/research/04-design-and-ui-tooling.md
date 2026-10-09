# Research: design inspiration, group-money UX, naming, UI tooling, launch assets (2026-10-09)

Produced by a research agent with web search. Sources are cited by number; full list in (g). Items that could not be confirmed are marked [unverified] and collected in (h).

## (a) 10-rule design manifesto (with the source behind each rule)

1. **Content is the app; chrome floats above it.** Apple's design system defines Liquid Glass as "a new functional layer in the UI, floating above your content… without ever stealing focus," and says "hierarchy should be expressed through layout and grouping" rather than decoration [1]. For us: balances, receipts and avatars are the content; tab bar/toolbars are glass; never put glass on cards or list rows [2].
2. **One idea per screen, one headline.** Apple product/launch pages carry one product, one headline, one sub-head, one CTA; Apple's marketing guidance says "your headline and copy should focus on your app" [3][4]. Every Pool screen gets a single sentence-level job ("Who's in?", "Who paid?", "Settle up").
3. **Don't compete for attention you haven't earned.** Linear's March 2026 refresh: "Structure should be felt, not seen"; dimmer nav, fewer dividers, warmer grays; "If most people don't immediately notice what changed, that's probably a good sign" [5]. Apple's scroll-edge effects likewise "replace hard dividers with subtle blur" [1].
4. **Speed is perceived, so be local-first and optimistic.** Linear's felt speed comes from local data, optimistic writes, animating only transform/opacity, ~150 ms dismissals and instant appears [6]. Adding an expense must render instantly and sync later.
5. **Dark-first canvas, one signature color used sparingly.** Spotify's #121212 base with green reserved for state/brand, pill buttons, bold proprietary type [7]; Cash App's "Hyper Neon Green" against black with custom Cash Sans (rounded punctuation for warmth) [8][9]. Pick one accent and ration it to money-positive states.
6. **Shareable moments are designed in.** Spotify Wrapped cards are "optimized for screenshots" (aspect ratio, type, contrast); 2025 used a stripped black-and-white "visual mixtape" [10][11]. Pool should auto-generate a trip "Wrapped" card (total spent, MVP payer, biggest splurge).
7. **The link is the onboarding.** Partiful lets hosts "post your event link or DM it"; guests RSVP with a phone-verified code, see who else is going, and get text blasts [12][13]. Cash App Pools and Monzo Split both let non-users pay via Apple/Google Pay from a link [14][15]. A pool must be viewable and payable before any account exists.
8. **The app does the nagging, not you.** Monzo Split exists because "over a third have fallen out with friends or family over repayment requests"; Monzo "takes care of the tracking, the maths, and even the nudging, so you don't have to" [15]. Monobank's group expenses: "the app is the one nagging, not you" [16].
9. **Straightforward kindness in every word.** Monzo's tone guide: "no room at all for unexplained financial jargon"; in notifications "we're happy to sacrifice wit to get the job done"; handle money shame/stress with care [17]. Fintech trust comes from behaviour (clear confirmation, honest errors, knowing when money will arrive) more than badges [18][19].
10. **Rename only once and slowly; a one-letter/one-word brand is a trademark trap.** The X rebrand drew "pure comic book" reviews, changed its logo within a week, was criticised for "six days" instead of six months of planning, and has been "entangled in lawsuits, USPTO rejections" because X is ubiquitous [20][21][22]. "Pool" is a dictionary word with the same crowding problem (see (d)).

## (b) Per-inspiration: what to borrow / what not to copy

| Inspiration | Borrow (concrete) | Don't copy | Sources |
|---|---|---|---|
| **Apple / iOS 26 Liquid Glass** | Glass only for nav/control layer; inset capsule tab bar that minimizes on scroll; dedicated Search tab; action sheets that "spring from the action itself"; concentric corner radii; bolder left-aligned type in alerts/onboarding; "a text label is always the better choice" when no obvious symbol; remove custom bar backgrounds | Glass on content cards/rows (clutter, legibility complaints forced Apple to add opacity controls in 26.1); custom blur tab bars (one dev measured ~45 fps vs 60 fps native) | [1][2][23][24] |
| **Apple launch pages** | One product, one headline, one CTA; big type, wide margins; keynote slide language mirrored on web | Copy that lists every feature | [3][4] |
| **Instagram** | "Famously short" onboarding (username, password, in); home = the social surface, not settings; 2025 nav rebuilt around what drives growth (DMs, Reels, recs); Aug 2026 refresh: gradient used "more subtly," "more room to breathe," community content carries the energy | Algorithmic Reels-first feed (fine for IG, wrong for money); frequent tab reshuffles that confuse users | [25][26][27] |
| **Spotify** | Dark-first (#121212 → #181818 elevation), green reserved for active/brand, pill buttons; Encore's "system of systems" built on shared tokens; Jam: invite by tap/QR/link, see who added each item, host toggle "Let others change what's playing," session ends when host leaves; Wrapped screenshot-ready cards | Proprietary font dependence; Jam's premium-gated hosting | [7][10][28][29][30] |
| **X rebrand** | Monochrome, single-glyph app icon works in Liquid Glass tinted/clear modes | Rushed rename, iterating logo in public, name with no meaning transfer, generic single-letter mark | [20][21][22] |
| **Cash App** | Black + one neon accent; custom type with rounded punctuation; micro-animations + haptics on money actions; 3D collectible-style icons; Pools: organizer sets target, invite by $cashtag/text/link, outsiders pay via Apple/Google Pay, funds held separately until organizer closes | Maximalist 3D everywhere (binary size, inconsistency) | [8][9][14] |
| **Venmo** | Feed with larger visuals, reactions, quick actions ("Pay Again," "Say Thanks"); frequent contacts as avatar row; Groups up to 30 people surfaced from Send tab; redesign driven by "a year of user research… customers often don't know many app features exist" | Public-by-default feed (privacy backlash); feed stuffed with cashback/merchant promos | [31][32] |
| **Monzo** | Split = one object with two modes (Single / Running); guests via link pay by Apple Pay/Google Pay/debit card; partial payments; "mark as paid outside"; net settlement reduced to minimum transfers; tone-of-voice doc | Hard caps (9 people/£500/10 requests a day) | [15][16][17][33] |
| **Revolut** | Swipe a transaction → split | Long linear flows; split only by % or equal; "best only when the group already uses Revolut" | [34][35] |
| **Partiful** | Link-first invites; phone-code RSVP (no password); guest list visible = social proof; text blasts; culturally current flyer/GIF aesthetic; built in React Native | Phone-number gate for *viewing* (friction); novelty templates that date fast | [12][13][36][37] |
| **Linear** | Calm refresh principles; local-first + optimistic UI; animate only composited props | Desktop density on a phone | [5][6] |
| **Arc** | Spatial organization, tinted washes instead of borders | Craft without focus: Arc development stopped May 2025; company sold to Atlassian (Sept 2025) | [38] |
| **Airbnb (May 2025)** | Playful 3D "Lava" icons to warm up a transactional app | Icons so realistic they lose meaning | [39] |

## (c) Group-money UX patterns (with sources)

**Who-owes-who visualization that works**
- Two-layer model: a per-person *net* list ("you owe / you are owed / total", the Splitwise home praised in critiques) on top, "who pays whom" rows beneath, each tied to a settle action with amount pre-filled; show "Settled" explicitly, never an empty list [40][41][42].
- Simplified vs. raw debts must be a visible toggle with payment counts, not a buried group setting. Splitwise users call the Simplify Debts placement "ridiculous… buried in Advanced Settings"; support admits the toggle confuses people. Splitwise's rules are useful copy: "Everyone owes the same net amount at the end… No one owes more money in total than they did before" [40][43].
- Node-and-arrow debt graphs only for ≤6–7 people [42][44].
- Sort balances by amount so the next payer is on top; show group total and per-person spend first (users wanted totals, not just the expense list) [40][41].

**Trust signals**
- Receipts/audit trail: every expense shows payer, participants, timestamp, who edited; Tricount separates "expenses" from "balances" [45]. Cash App Pools keeps pooled money separate from personal balance and shows who paid/what's outstanding [14]. Pool United's shared account uses explicit roles (Spenders/Viewers) [46].
- Say when money arrives: "Users don't fear fees. They fear not knowing when they'll show up"; show fee breakdown before confirming [18][19].

**Onboarding without an account (view a pool via link)**
- Pattern: link/QR → view-first → name-only placeholder participants → limited guest permissions → account upsell. Security: link is a bearer credential, so group-scoped token, rate limits, owner can rotate/revoke [47]. Tricount, Splid, Settle Up guests, Monzo guests, Cash App Pools and PayPal pools all allow no-account participation [14][15][45][48].

**Settle-up flows**
- Pick rails the group already uses (Venmo/PayPal/Cash App/Zelle/cash) and hand off with deep links (Halfsie pre-fills Venmo amounts) [49][50]. Both parties get a confirmation when settled; allow partial payments and "mark as paid outside" [33][51].

**Notifications tone**
- Reminders are the product (Monzo, Monobank). Let the sender choose tone; Splitup offers Friendly/Neutral/Firm/Rude [51]. Copy per Monzo: lead with impact, active voice, apologize once, no jargon [17].

**Empty states**
- 1–2 sentences explaining why it's empty and one next step (Atlassian); treat first-run, no-results and error states separately; reframe zero balance as an invitation [52][53].

**Make money calm**
- Linear-style restraint (fewer dividers, lower-contrast chrome), one accent for positive money states, Monzo-style kindness, no shame framing [5][17][19].

**Reference libraries**: Mobbin has Splitwise onboarding and Pro-paywall flows, Revolut onboarding; Pageflows has Venmo "Requesting payment" (7 screens), Cash App settings, Revolut "Sending currency" (9 screens) [54][55].

## (d) Brand and naming

**"Pool" conflicts (verified unless marked):**
- **Pool United, Inc. (poolmoney.com)**: live US fintech: "An account with a purpose. Share access, on your terms," shared account with Spender/Viewer roles, Visa debit cards, FDIC via First Internet Bank. braid.co now 301-redirects there (Braid, a money-pool app, shut down mid-2023). This is the direct category conflict [46][56].
- **joinpool.app**: "Pool — split AI like Netflix" (subscription-splitting product), a second live "Pool" in an adjacent category.
- **Cash App "pools"** (July 2025) and **PayPal pools** are feature names from the two biggest US P2P brands [14][57]. **Pool Money** (India, 2025), Moneypool (Mexico), MyPoolin (India), ChipInPool also exist [58].
- PayPal challenged an Australian startup's "PayPool" mark; the word attracts opposition [59].
- Trademark: file Class 36 (financial services) + Class 9 (app) + 42 (platform); descriptive finance names risk refusal. No USPTO record check was possible from here [unverified] [60][61].
- Naming lessons: Venmo = short, verb-able, intuitively spelled; Zelle = a "zag" from bank surnames; X = ubiquitous character → lawsuits and USPTO rejections [21][62][63].

**Candidates (quick checks; all trademark statuses unverified; domain signal = whether an HTTPS site answered on 2026-10-09):**

| Name | Rationale | Conflict signal | Domain signal |
|---|---|---|---|
| Pool | Keep | Pool United, joinpool.app, Cash App/PayPal "pools": high | pool.app live (untitled page); pool.money live |
| Kitty | "The kitty" = shared pot | Santander KiTTi (UK), Kittysplit, KttiPay (AU): medium-high | kitty.app "premium domain for sale" |
| Cahoots | "In cahoots": fun, group conspiracy | Cahoots coworking app; cahoots.app is an office-space product: medium | taken |
| Ante | "Ante up": verb-able, contributes to the pot | No fintech "Ante" found: low | ante.app answers (untitled) [unverified] |
| Potluck | Everyone brings something | Potluck.us (events sign-ups): medium | potluck.app answers (untitled) |
| Pile | "Pile in" | Pile Capital (B2B treasury): low-medium | pile.app answers (untitled) |
| Whip | UK "whip-round" | Whip App (money pooling + prepaid card): medium-high | whip.app for sale |
| Dibs | "Call dibs" | Dibs debt tracker, DIBS Payment Services (Nordic B2B): medium | dibs.app answers (untitled) |
| Halfsies | Gen-Z playful | Halfsie (iOS), Halfsies (receipt splitter): high | halfsies.app live |
| Evenly / Tally | Descriptive | Evenly (Crunchbase), Tally Technologies (shut 2024): medium | evenly.app registered (no site) |

Recommendation: if keeping "Pool," expect to own it only as a compound (e.g., "Pool by X") and plan for Class 36 opposition; otherwise **Ante** is the cleanest of these at first pass, pending a real USPTO/EUIPO clearance search. getpool.app, usepool.app, pooled.app, getcahoots.app, whipround.app returned no response (possibly unregistered) [unverified].

## (e) Implementation tooling recommendation (Expo/RN, AI-coded workflow)

**Recommended stack**: Expo SDK 57 (June 30 2026; RN 0.86, Reanimated 4.5, Gesture Handler 2.32) + Expo Router with **NativeTabs** (`expo-router/native-tabs` on SDK 58+, `unstable-native-tabs` on 54–57; Liquid Glass applied automatically on iOS 26, `minimizeBehavior="onScrollDown"`, SF Symbols, `role="search"`) + **NativeWind v4.1** (stable; v5 still preview) + **react-native-reusables** (copy-in shadcn port; agent-friendly because the source lives in your repo) + **Reanimated 4 / Gesture Handler** + **expo-haptics** + **@gorhom/bottom-sheet** for in-screen sheets and Expo Router `presentation: "formSheet"` for screen-level native sheets + **expo-glass-effect** (GlassView/GlassContainer; iOS 26-only, falls back to View; gate with `isLiquidGlassAvailable`) + **@expo/ui** (stable since SDK 56, May 26 2026) only for native controls (pickers, menus, glassEffect modifiers) [23][64][65][66][67][68][69].

**Why**: most native-feeling iOS UI comes from real UIKit/SwiftUI surfaces (native tabs, native sheets, Expo UI) rather than JS re-creations; a native glass tab bar held 60 fps where custom blur dropped to ~45 fps [24]. NativeWind is "the default… because everything else grew on top of it" (reusables and gluestack assume it), which also means Claude Code sees the most training-data-like code [70][71]. Tamagui gives web parity but "the heaviest setup"; gluestack v5 is alpha (Mar 2026) with stale docs [70][72]. Skip Moti (no release since Jan 2025). Skia only for custom charts/shaders (+4–6 MB); Lottie for designer clips; Rive for state-machine assets [73].

**Caveats**: NativeTabs is buggy on Android, can't nest, max 5 tabs on Android, no custom tab bar [24][64]; reusables CLI had an `add` failure with Yarn (issue #509) [74]; Expo UI remains "platform-divergent by design" [70].

**Claude Code setup**: `claude plugin install expo@claude-plugins-official` (official Expo Skills + Expo MCP: expo-router, expo-ui, expo-design-system, expo-animation, eas-app-stores, etc.; load `expo-overview` first) [75]; Anthropic's **frontend-design** plugin (forces an aesthetic direction before coding) [76]; community **ui-ux-pro-max** (style/palette/type databases; good for greenfield) and **animate-expo** recipes [77][78]. Experience reports: Claude Code scaffolds Expo Router structure correctly without being told conventions, but "defaults to a generic look, so you'll need to supply design direction", hence write a DESIGN.md with tokens and rules from (a) [79][80].

**Design-to-code tools**: Figma Dev Mode MCP via `claude plugin install figma@claude-plugins-official` (needs Dev/Full seat; one frame per call) [81]. **Claude Design** (Anthropic Labs, launched Apr 17 2026; merged into Claude on Sept 16 2026; exports HTML/PPTX and "Claude Code handoff") for quick mock iterations [82][83]. **Google Stitch 2.0** (Mar 2026, free beta) is mobile-first but inconsistent beyond simple screens [84]. **Play** is shutting down; **Paper** is alpha, code-native, MCP-first [85][86]. v0/Lovable are web-only; **Replit** can preview Expo in a simulator/Expo Go [87]. **Mobbin/Pageflows** for references [54][55].

## (f) Launch/marketing asset checklist

- **App Store screenshots** (Apple spec): required iPhone "Dynamic Island (medium)" 1179×2556 or 1206×2622; optional 6.9" 1320×2868; iPad 13" 2064×2752 if iPad; PNG/JPEG, no alpha; ≤10 per size; first 2–3 carry search-result weight; must show real shipping UI (§2.3.3) [88][89].
- **App previews**: up to 3, 15–30 s [89].
- **App icon**: 1024×1024 master in **Icon Composer** (Xcode 26), layered for Default/Dark/Clear Light/Clear Dark/Tinted Light/Tinted Dark; bold, well-separated shapes; test on multiple wallpapers; glass is now native, so skip faux-glass [90][91].
- **Landing page**: hero with one headline + store badges, 3–5 device screens, "how it works" in three steps, social proof, FAQ; Framer "App Landing"/"Capable"/"Appit" templates; **Rotato** (3D device renders), **Screenshots.pro**, **AppMockUp Studio** (free) [92][93].
- **Share assets**: pool invite OG image, "trip Wrapped" card at Stories ratio (9:16), monochrome glyph for tinted icons, Partiful-style invite templates.
- **Copy system**: tone-of-voice page modeled on Monzo's; notification templates (new expense, nudge tiers, settled, pool closed).

## (g) Sources (URL, date)

1. Apple WWDC25 session 356 "Get to know the new design system": https://developer.apple.com/videos/play/wwdc2025/356/ (June 2025)
2. Create with Swift, Liquid Glass hierarchy: https://www.createwithswift.com/liquid-glass-redefining-design-through-hierarchy-harmony-and-consistency/ (Oct 30 2025)
3. DBS "How to design a website like Apple's": https://www.dbswebsite.com/blog/how-to-design-a-website-like-apples/
4. Apple App Store marketing guidelines: https://developer.apple.com/app-store/marketing/guidelines/
5. Linear, "A calmer interface for a product in motion": https://linear.app/now/behind-the-latest-design-refresh (Mar 12 2026)
6. performance.dev, "How's Linear so fast?": https://performance.dev/how-is-linear-so-fast-a-technical-breakdown ; https://dev.to/0xgosu/why-linear-feels-fast-local-data-small-updates-and-product-discipline-1m53
7. Spotify tokens (third-party): https://designmd.cc/benchmarks/spotify ; https://blakecrosley.com/guides/design/spotify
8. Abduzeedo, Cash App new design language: https://abduzeedo.com/node/88974 (Nov 13 2025)
9. designyourway, Cash App font: https://www.designyourway.net/blog/what-font-does-cash-app-use/
10. UX analysis of Wrapped 2025: https://uxchrisnguyen.medium.com/inside-spotify-wrapped-2025-data-culture-and-emotional-design-fdd18605c237 (Dec 2025)
11. Spotify newsroom Wrapped 2025: https://newsroom.spotify.com/2025-12-03/wrapped-for-artists-songwriters-creators-authors-advertisers/ (Dec 3 2025)
12. Partiful help: https://help.partiful.com/en-us/articles/15525325-do-i-need-to-have-my-guests-phone-numbers-or-emails-in-order-to-invite-them-to-a-partiful-event
13. Partiful: https://en.wikipedia.org/wiki/Partiful ; https://joinmyevent.co/blog/partiful-alternative (2026)
14. Cash App Pools: https://cash.app/press/cash-app-launches-pools-for-group-payments ; https://techcrunch.com/2025/07/29/cash-app-users-can-now-pool-money-for-group-payments-even-with-non-users/ (Jul 29 2025)
15. PYMNTS on Monzo Split: https://www.pymnts.com/digital-payments/2025/monzo-debuts-tool-ease-shared-expense-awkwardness/ (Mar 24 2025)
16. Flatstudio, Neobank UX patterns: https://www.flatstudio.co/blog/neobank-ux-patterns-daily-banking (Aug 14 2026)
17. Monzo tone of voice: https://monzo.com/tone-of-voice
18. Mind the Product, "UX that builds trust": https://www.mindtheproduct.com/ux-that-builds-trust-what-top-fintechs-get-right/
19. Eleken fintech design guide: https://www.eleken.co/blog-posts/modern-fintech-design-guide (2026)
20. The Drum, designers react to X: https://www.thedrum.com/news/appalling-instinct-branding-designers-react-twitters-x-rebrand (Jul 2023)
21. Isaboke Law, X trademark turmoil: https://www.isabokelaw.com/blog/from-twitter-to-x-lessons-from-the-one-letter-rebrand-that-sparked-trademark-turmoil
22. Forbes, Marcus Collins: https://www.forbes.com/sites/marcuscollins/2023/07/30/the-real-lesson-to-be-learned-from-twitters-rebrand/ (Jul 30 2023)
23. Expo GlassEffect docs: https://docs.expo.dev/versions/latest/sdk/glass-effect/ ; Expo SDK 54 changelog: https://expo.dev/changelog/sdk-54
24. amillionmonkeys, Liquid Glass tab bar in Expo: https://www.amillionmonkeys.co.uk/blog/expo-liquid-glass-tab-bar-ios (Oct 21 2025)
25. Instagram nav redesign: https://storrito.com/resources/what-instagrams-navigation-redesign-actually-changed/ ; https://www.inro.social/blog/instagram-tabs-new-layout-2025
26. Meta, new Instagram brand identity: https://www.meta.com/design-at-meta/blog/the-new-instagram-brand-identity/ (Aug 13 2026)
27. UXCam onboarding examples: https://uxcam.com/blog/10-apps-with-great-user-onboarding/ (2026)
28. Figma blog, Spotify Encore: https://www.figma.com/blog/creating-coherence-how-spotifys-design-system-goes-beyond-platforms/
29. Spotify Jam launch: https://9to5google.com/2023/09/26/spotify-jam-music-queue/ (Sept 26 2023)
30. Pocket-lint Jam how-to: https://www.pocket-lint.com/apps/news/spotify/153146-spotify-group-session-how-to-turn-on-spotify-s-listening-party-mode/
31. TechCrunch, Venmo Groups: https://techcrunch.com/2023/11/14/venmo-gets-a-new-way-to-split-expenses-among-groups-like-clubs-teams-trip-buddies-and-more (Nov 14 2023)
32. TechCrunch, Venmo makeover: https://techcrunch.com/2026/05/11/venmos-biggest-makeover-in-years-comes-at-a-very-interesting-time/ (May 11 2026)
33. Monzo community, Split: https://community.monzo.com/t/bill-splitting-and-shared-tabs-are-now-monzo-split-and-even-better/176914
34. UX Tree, Revolut group bill study: https://ux-tree.com/improving-the-group-bill-experience-for-revolut (Jan 2024)
35. SplitMyExpenses roundup: https://www.splitmyexpenses.com/articles/best-bill-splitting-apps (2026)
36. CNBC on Partiful: https://www.cnbc.com/2025/04/19/meet-partiful-the-gen-z-party-planning-staple-thats-taking-on-apple.html (Apr 19 2025)
37. Software Mansion Partiful case study: https://swmansion.com/case-studies/partiful/
38. heise, Atlassian acquires The Browser Company: https://heise.de/-10632710 (Sept 2025)
39. Airbnb Lava icons: https://medium.com/@waldobear002/airbnbs-new-lava-icon-format-a-technical-deep-dive-b2604626c7e0
40. uxdesign.cc Splitwise case study: https://uxdesign.cc/splitwise-a-ux-case-study-dc2581971226
41. Pratt design critique: https://ixd.prattsi.org/2017/09/design-critique-splitwise-ios-app/ ; https://medium.com/@nidhibhat.1098/evaluating-splitwises-interface-and-its-influence-on-group-dynamics-f6f1f3ef1355
42. mergepay debt-graph spec: https://github.com/mergepay/mergepay-web/issues/223
43. Splitwise "Debts Made Simple": https://blog.splitwise.com/2012/09/14/debts-made-simple/ ; https://feedback.splitwise.com/forums/162446-general/suggestions/9376035-make-simplify-debts-more-accessible
44. SplitMyExpenses visualization: https://www.splitmyexpenses.com/articles/visualize-spending-and-group-debts
45. Tricount vs Splitwise 2026: https://hipposplit.com/blog/splitwise-vs-tricount-vs-settle-up/ ; https://www.bananasplitapp.com/blog/tricount-vs-splitwise/
46. Pool United: https://poolmoney.com/ (fetched Oct 9 2026)
47. Guest-link patterns: https://splitterup.app/support ; https://splitceipt.com/blog/split-bill-with-friends-no-app/
48. Splid: https://apps.apple.com/gb/app/splid-split-group-bills/id991473495
49. Halfsie App Store: https://apps.apple.com/br/app/halfsie/id6758622876
50. SplitMyExpenses settlement rails: https://www.splitmyexpenses.com/
51. Splitup (tone selector): https://apps.apple.com/us/app/splitup-group-expenses/id6744556329 ; Settle Up: https://apps.apple.com/us/app/settle-up-group-expenses/id737534985
52. Atlassian empty-state guidance: https://atlassian.design/foundations/content/designing-messages/empty-state
53. JPN Fintech empty states: https://www.jpnfintech.com/how-to-design-better-empty-states-for-fintech-products/
54. Mobbin Splitwise: https://mobbin.com/explore/flows/e87bd50c-e9be-4f65-ba5c-8878345a7895
55. Pageflows: https://pageflows.com/post/ios/requesting-payment/venmo/ ; https://pageflows.com/cash-app ; https://pageflows.com/post/ios/sending-currency/revolut/
56. Collctiv on Braid shutdown: https://collctiv.com/blog/the-best-alternative-to-braid-money-pool (2023)
57. TechCrunch PayPal pools: https://techcrunch.com/?p=2918019
58. Inc42, Pool Money (India): https://inc42.com/company/pool-money/ ; Moneypool: https://apps.apple.com/us/app/moneypool-payments-w-friends/id1050027253
59. ChannelNews, PayPal vs PayPool: https://www.channelnews.com.au/paypal-targets-aussie-start-up-over-paypool-feature/
60. Pacaud, fintech trademark classes: https://www.pacaud-avocat.fr/en/blog/fintech-trademark-classes
61. Legal Trunk, classes 9/36/42: https://legaltrunk.com/trademark-classes-for-nigerian-fintech-and-tech-startups-classes-9-36-and-42-explained/
62. Catchword, Zelle name review: https://catchwordbranding.com/catchthis/money-zelle-app-name-review-2/
63. Quora, Venmo name origin: https://www.quora.com/Where-does-the-name-Venmo-the-mobile-payment-app-come-from-What-does-it-mean
64. Expo Router native tabs docs: https://docs.expo.dev/router/advanced/native-tabs/
65. Expo SDK 57 changelog: https://expo.dev/changelog/sdk-57 (Jun 30 2026)
66. Expo UI stable: https://expo.dev/blog/expo-ui-stable-sdk-56 (May 26 2026)
67. Expo blog, Liquid Glass with Expo UI: https://expo.dev/blog/liquid-glass-app-with-expo-ui-and-swiftui (Sept 12 2025)
68. PkgPulse bottom-sheet comparison: https://www.pkgpulse.com/guides/gorhom-bottom-sheet-vs-expo-bottom-sheet-vs-rnsbs-2026 ; https://gorhom.dev/react-native-bottom-sheet/
69. Expo haptics docs: https://docs.expo.dev/versions/v56.0.0/sdk/haptics.md
70. Motionary, best RN UI libraries 2026: https://motionary.dev/blog/best-react-native-ui-libraries-2026 (Aug 15 2026)
71. PkgPulse NativeWind vs Tamagui: https://www.pkgpulse.com/guides/nativewind-vs-tamagui-vs-twrnc-react-native-styling-2026
72. gluestack v5 alpha: https://github.com/gluestack/gluestack-ui/discussions/3366 ; NativeWind 4.1: https://nativewind.dev/blog/announcement-nativewind-v4-1
73. PkgPulse Reanimated vs Moti vs Skia: https://www.pkgpulse.com/guides/react-native-reanimated-vs-moti-vs-skia-animation-2026 ; https://results.stateofreactnative.com/en-US/animations/
74. react-native-reusables: https://reactnativereusables.com/docs ; https://github.com/founded-labs/react-native-reusables/issues/509
75. Expo Skills: https://docs.expo.dev/skills/
76. Anthropic frontend-design plugin: https://github.com/anthropics/claude-code/tree/main/plugins/frontend-design
77. ui-ux-pro-max reviews: https://superdesign.dev/blog/design-skills-reviewed ; https://claudemarketplaces.com/skills/davila7/claude-code-templates/ui-ux-pro-max
78. animate-expo recipes: https://github.com/emilkowalski/skills/blob/main/skills/animate-expo/RECIPES.md
79. Expo blog, web to native in one week: https://expo.dev/blog/from-react-web-to-native-in-one-week (2026)
80. vp0, Claude Code Expo workflow: https://vp0.com/blogs/can-claude-code-build-mobile-apps (2026)
81. Figma help, Claude Code MCP: https://help.figma.com/hc/en-us/articles/39888612464151-Claude-Code-and-Figma-Set-up-the-MCP-server
82. VentureBeat, Claude Design launch: https://venturebeat.com/technology/anthropic-just-launched-claude-design-an-ai-tool-that-turns-prompts-into-prototypes-and-challenges-figma (Apr 17 2026)
83. Magic Patterns, Claude Design merged into Claude: https://www.magicpatterns.com/blog/claude-design-now-lives-inside-claude (Sept 2026)
84. Google Stitch 2.0 review: https://muratesmer.com/blog/google-stitch-review-2026/
85. Play wind-down: https://createwithplay.com/ ; https://korben.info/en/play-apple-acquires-swiftui-prototyping-tool.html
86. Paper: https://paper.design/ ; https://www.banani.co/blog/paper-design-mcp-review
87. Replit Expo docs: https://docs.replit.com/tutorials/expo-on-replit
88. Apple screenshot specifications: https://developer.apple.com/help/app-store-connect/reference/screenshot-specifications
89. App Launchpad screenshot guidelines: https://theapplaunchpad.com/blog/app-store-screenshot-guidelines/ (2026)
90. Offform, Icon Composer guide: https://www.offform.design/how-to-create-ios-26-icon-with-icon-composer/ ; https://appcherish.com/blog/icon-composer-and-liquid-glass-what-changed-for-app-icons-in-ios-26/
91. Iconikai icon trends 2026: https://www.iconikai.com/blog/app-icon-design-trends-2026
92. Framer App Landing template: https://www.framer.com/marketplace/templates/app-landing/ ; https://www.framer.com/marketplace/templates/capable/
93. ScreenFast generator roundup: https://screenfast.app/blog/best-app-store-screenshot-generators-2026 ; https://app-mockup.com/
94. 9to5Mac, Apple spotlights apps adopting Liquid Glass: https://9to5mac.com/2025/11/06/apple-spotlights-third-party-apps-adopting-liquid-glass-in-ios-26-and-more/ (Nov 6 2025)

## (h) Unverified items

- Monzo being featured in Apple's Liquid Glass gallery comes from a search summary; the fetched gallery page did not list Monzo.
- iOS 27 changes (search re-integrated into tabs): secondary blogs only.
- All trademark statuses (Pool United's marks, "Ante," etc.): no USPTO/EUIPO database access; run a clearance search in Class 9/36/42.
- Domain availability: a non-responding `.app` domain is only a weak hint that it is unregistered.
- Pool United, Inc. being the same team as Braid: inferred from the braid.co → poolmoney.com redirect, not confirmed.
- Spotify/Cash App hex values and font names from third-party sites conflict; treat as approximate.
- Splitwise free-tier limits (3 vs 4 expenses/day): competitor blogs disagree.
- Claude Design "merged into Claude on Sept 16 2026" and Stitch paid plans: single-source each.
- Apple acquiring Play: reported by Korben/TechCrunch, not confirmed on Play's own site.
- iPhone "Duo" screenshot requirement (April 2027): verify in App Store Connect.
- Venmo Groups caps and May 2026 redesign details rely on TechCrunch.
- Monzo Split limits (9 participants/£500/10 per day): Flatstudio article, not Monzo docs.
