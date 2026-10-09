# Open questions for the founder

Answer these in any order, as briefly as you like. "Go with your recommendation" is a complete answer. Paste the answers into your first Claude Code message along with the master prompt, or answer them in this chat and I'll fold them in.

## A. Product and positioning

**1. Who do we market to first?**
Options: (a) organizers of recurring groups, teams/clubs first and households second, with trip pools as the seasonal hook; (b) trips and bachelor/bachelorette first; (c) a community you personally have reach into.
*Recommendation: (a).* Braid's own data says trips churn; teams have the clearest treasurer and the biggest groups per organizer; households retain. If you have real reach into one community, that beats the analysis.

**2. Is stage 1 right: a pool that holds no money?**
Ledger + join links + settle through Venmo/Cash App/PayPal/Zelle + automatic reminders + the AI treasurer. Holding money (stage 3) and the agent spending (stage 4) come after traction and a banking partner.
*Recommendation: yes.* It keeps you out of money-transmitter territory and lets you launch in weeks.

**3. How far should the AI go in stage 1?**
*Recommendation:* it can read, answer, summarize, propose and draft anything; nothing writes to the ledger without a human tap. "Agent proposes, a human pays" arrives at stage 2.

**4. The name.**
"Pool" conflicts with Pool United (poolmoney.com, same category, funded Oct 2025), Cash App Pools and PayPal Pools. Candidates from the research, all needing a trademark search: Ante, Potluck, Pile, Dibs, Cahoots, Kitty, Tally.
*Recommendation: rename now, before any code or domain carries it.* Which domain(s) do you own today, and is there any existing trademark filing for "Pool" by you or your ex-co-founder?

**5. Monetization at launch.**
*Recommendation:* free, fully instrumented; organizer-side paid tier later. Is there any reason revenue must exist at launch?

## B. Platform, scope, launch

**6. iOS first, Android later from the same codebase, US only at launch?**
*Recommendation: yes.*

**7. Do you have a Mac?**
Decides whether Claude Code can drive the iOS Simulator for you (fastest) or whether you test on a physical iPhone with cloud builds (works, slower).

**8. Who are the first 5–10 real groups for TestFlight?**
A league you play in, roommates, a friend group with a trip coming up. Names not needed, just the types and whether you can get them.

**9. Launch window and the one metric.**
No day-by-day plan, but a target window helps prioritize (e.g. TestFlight before the holiday-trip season, App Store after). And the one number that would prove the wedge works.

## C. Stack and accounts

**10. Stack sign-off.**
Expo + Supabase + Claude API + Astro on Cloudflare Pages (free), with GitHub Actions free tier and EAS for builds.
*Recommendation: yes.* Alternatives considered and rejected in the plan: Convex (runner-up), native SwiftUI, Flutter, staying on AWS. Website on Vercel instead of Cloudflare is fine if you prefer; it's $20/month for commercial use versus $0.

**11. Accounts and billing.**
Which of these do you own today, and is the AWS bill on your card: Expo/EAS, Supabase, Sentry, Resend, PostHog, Cloudflare, AWS? Anything not yours gets recreated under you.

**12. Budget guardrail.**
*Recommendation:* infrastructure ceiling of $50/month pre-launch, plus your Claude plan and Apple's $99/year.

## D. Tooling

**13. Claude plan.**
*Recommendation:* Max 5x ($100) now; Max 20x ($200) the first week `/usage` shows you hitting the weekly cap. Fable 5.1 is available on Max for the hardest problems (50% of the weekly limit).

**14. Surfaces.**
*Recommendation:* desktop app as the daily cockpit (parallel sessions, worktrees, simulator pane), terminal for scripting, cloud sessions for long background tasks. Do you have the desktop app installed?

**15. A second vendor?**
"Astra 6" is OpenAI's GPT-6 Astra; it's not in Claude Code and not needed. A $20 ChatGPT Plus seat for second-opinion code reviews in Codex is optional.
*Recommendation: skip for now.*

## E. Context I don't have

**16. The old brainstorm and the Replit mockups.**
This session has no memory of earlier conversations. Share the Replit project (or screenshots), any notes from the previous brainstorm, the logo/brand assets, and a short list of what you liked and hated about the old app. These go straight into Claude Code's first message.

**17. Legal status (not blocking the build).**
Founder agreement and IP assignment: did one exist? Entity type? Do you have a lawyer? This only affects how carefully to treat the old name and any old assets.
