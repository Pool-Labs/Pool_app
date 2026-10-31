# What the research found, and what v12 does about it

The full version, with every source, is the research page: `insights/index.html`, built by `python3 insights/fill.py`. The three briefs it draws on are in `insights/research/`:
- `psychology.md`: money between friends.
- `landscape.md`: fintech and social apps, what worked and what died.
- `agent.md`: AI agents that pay, how Drippy earns and keeps trust.

## The big idea: Pool is the map

Uber's map didn't shorten the wait. It took away not knowing where the car was. With friends and money, the amount isn't what people dread. They dread not knowing who's in, who's paid, who's holding the money, whether they'll get it back and what it went on.

Pool's map is one screen everyone can see: faces in a ring that fills as each friend chips in, what happens next, what Drippy is doing, and where every dollar went. v12 shows it in:
- the hero chip;
- the Tahoe chat;
- Drippy's steps;
- the receipts.

Evidence:
- **Uncertainty is the stressor.** A 50% chance of a shock was more stressful than a certain one (de Berker et al. 2016). Maister: uncertain waits feel longer than known ones.
- **Contributions are contagious.** About half of people give when they see others give (Fischbacher, Gächter and Fehr 2001).
- **Visible work builds trust.** Buell and Norton's labor illusion, and Buell, Kim and Tsay's cooks and diners.

## Psychology: ten findings

| Finding | What v12 does |
|---|---|
| Friendship runs on not keeping score (Clark 1984) | "Friends start keeping score" names the problem; status words are "in" and "Booked", never "owes" |
| Being owed is an open loop (PayPal 2024, Zelle 2026) | The "Always know who's in" section; Drippy sends the reminders |
| Paying first makes the fun feel free (Prelec and Loewenstein 1998) | "The money's already in. Nobody reaches for their own card." |
| A chip-in is an RSVP that means it (Givi and Kirk 2023) | "Money in means you're in"; no claim that Pool ends flaking |
| People chip in when they see friends chip in (Kast, Meier and Pomeranz 2018) | The filling ring and the pool filling in the chat; private nudges |
| Showing the work builds trust (Buell and Norton 2011) | Drippy's steps tick over; "Shows its work" is one of its six jobs |
| The planner ends up being the bank (Klook 2026, Zelle) | "The planner stops being the bank"; "Stop being the bank" headline option |
| Close friends take 200+ hours (Hall 2018) | The groups section opens with it, cited |
| Gen Z wants openness without exposure (Bankrate 2025) | Agree the amount once in the builder; FAQ on plans that cost too much; "so nobody gets priced out" |
| Trust the rules, not the treasurer (Ostrom) | "No one person holds the money" fact and FAQ line |

Droplet rules from the same brief:
- Count streaks in weeks, let any chip-in count, give the group a freeze, and never name who broke a streak.
- Never take droplets away.
- Rank groups, not friends.
- Show progress toward the plan.
- Let the group pick the card look together.

## Market: twelve lessons

1. Paying in first is common now (Cash App Pools, PayPal Pool Money). Nobody holding the money is Pool's edge.
2. Weekly groups keep an app alive, and trips churn (Braid, Locket).
3. The link is the growth loop: chip in from a link with no app (Cash App: 19% first-time connections).
4. Bringing friends should be a group goal, never a gate (Lapse vs Robinhood and Monzo).
5. Launch campus by campus, and show the value in three seconds (Bier).
6. The card is the icon (Nubank, Monzo, Cash App).
7. A year recap is the share moment, with earned awards only (Spotify Wrapped, Partiful).
8. Drippy's personality is opt-in, and every claim is true (Cleo and the FTC).
9. Say where the money will live, and never imply FDIC insurance (Synapse; 12 CFR 328.102).
10. Real numbers or none (IRL; the FTC's fake-review rule).
11. Collect less, and say why you ask (Tea's leak).
12. Big players are coming, so win where they can't follow fast.

## Drippy: earning and trust

- **Owning the card beats owning the checkout.** OpenAI ended ChatGPT's in-chat checkout in March 2026. Drippy pays with the pool's card anywhere.
- **Trust stops at "you suggest, I approve".** Agent permissions split like this (Accenture):

  | What people would let an agent do | Share |
  |---|---|
  | Choose within limits, if they approve before payment | 32% |
  | Shop alone | 9% |

  v12's demo: one friend has said yes, and your yes books it.
- **Group approval is open territory.** Every agent payment scheme reviewed assumes one approver.
- **The money is the card.** Debit fees average 1.21% at banks exempt from the Durbin cap and 0.47% at capped banks (Federal Reserve, 2024). A group of six spending $3,600 a year yields roughly $88 to $141 gross, including one trip's commissions. Drippy's job is moving more of the group's spending onto the card.
- **No paid placement.** 75% would trust AI shopping less if brands paid to sway it (Harris Poll).
- **Seven trust rules:**
  1. Ask before paying.
  2. Caps the card enforces.
  3. Host rules and a group yes.
  4. Show the reasoning.
  5. Easy undo.
  6. Receipts to everyone.
  7. A freeze button.

## Calls for the founder

1. **Pick the headline.** Recommended: "Nobody fronts. Nobody chases."
2. **Decide who can say yes for the group.** Recommended: the host picks the approvers, and Drippy needs two yeses above an amount the host sets.
3. **Confirm the promises now on the page:**
   - private nudges;
   - nobody can move pool money to themselves;
   - sit a round out privately;
   - a leaver gets their share of what's left;
   - "booked" only with a confirmation number;
   - the year recap.
4. **Chip in from a link with no app.** Recommended: build it.
5. **No paid placement.** Recommended: commit to it.
6. **Choose the bank with revenue in mind,** and write "no interest anywhere" into the contract.
7. **Launch campus by campus,** with real counts and no invite gates.
8. **Set the droplet rules** listed above.
