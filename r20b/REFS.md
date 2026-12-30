# Round 20a · references

Familiar patterns from shipped apps. Each one is named in r20.js where it's used. Mobbin links are the screens I looked at on 29 Dec. Where the brief named an app and Mobbin had no screen for it, the pattern comes from the platform's own convention, and the entry says so.

| Where in R20 | The pattern | Reference |
|---|---|---|
| 3 · Withdraw keypad | One big amount, the locked keypad, one action under it | Cash App's amount keypad ([Mobbin](https://mobbin.com/screens/f9cec454-e8b9-4ee5-aede-9ee842863eb9)). Pool keeps its own locked keypad from R18 |
| 3 · Withdraw confirm | From, To, Amount, Fee, You'll receive, Arrives by, then one action | Wealthsimple's "Confirm transfer details" ([Mobbin](https://mobbin.com/screens/6a1665df-2a62-4ee1-aa04-10eb6e80a815)); Trust Wallet's Review Send, with its fee on a row of its own ([Mobbin](https://mobbin.com/screens/19e93363-b128-4275-8148-964463bfc3b6)) |
| 3 · Face ID before money leaves | A short Face ID check, then done | Apple Pay's and Cash App's confirm step (Cash App's PIN screen: [Mobbin](https://mobbin.com/screens/6e872b07-ead8-406e-9200-3fd773c71349)). The scrim is R19's |
| 1 · Spending, option 1 | One rule, then "where it works" as iOS switches, then exceptions | Neo Financial's Spend Controls switches ([Mobbin](https://mobbin.com/screens/baead6aa-6ee0-496d-9bb3-51802367c1ba)); Apple Screen Time's App Limits (one limit, then exceptions; iOS Settings, not on Mobbin) |
| 1 · Spending, option 2 | Each person's card, its own limit and where it works | Step's and Greenlight's per-card controls (per child, per card; named in the brief, no Mobbin screen found); N26's per-card limits sheet ([Mobbin](https://mobbin.com/screens/2847b8e9-8033-4684-b4ff-717ccdc13854)) |
| 1 and 7 · "$32 of $50 left this week" | The amount left, then a thin bar | Aave's limits, "remaining" above a bar ([Mobbin](https://mobbin.com/screens/a55f7c94-6084-4b41-b1de-df9df0a57176)) |
| 2 · The declined notification | An iOS Lock Screen notification that says where, how much and why, with nothing else | Apple Card's declined-transaction notification (iOS Wallet, not on Mobbin). The banner is R17's iOS banner |
| 2 · The card screen's decline row | One quiet row at the top with one action | Apple Card's card screen, which shows a latest-transaction row over the card. It's R15's locked card screen in Pool |
| 7 · Lock (option b) | A padlock closes over the card, with no ice | Apple Card's "Lock card" in its card settings (Wallet), and Neo's "Freeze card" tile ([Mobbin](https://mobbin.com/screens/baead6aa-6ee0-496d-9bb3-51802367c1ba)) |
| 5 · Recap, option 2 | Story pages: a progress bar, tap right for next and left for back, hold to pause | Instagram stories ([Mobbin](https://mobbin.com/screens/fddf9dc1-da81-48eb-8d60-35cb904756b0)); Spotify Wrapped ([Mobbin](https://mobbin.com/screens/ffe8b065-1f3c-4cc2-99dc-b669366b7ec3)) |
| 5 · Recap Save and Share | Save as a picture, and iOS's own share sheet | Spotify's share sheet for a playlist card ([Mobbin](https://mobbin.com/screens/f19fe4c3-cd4f-47d1-a112-7047c47e3d23)); on the phone, Share opens iOS's real share sheet (navigator.share) |
| 5 · Recap, the photos and the faces | The event's photos and who came, after it ends | Partiful's after-party photo recap (named in the brief; Clubhouse's "Your recap is ready" row shows the same idea, [Mobbin](https://mobbin.com/screens/8fea31c0-7781-42a8-b758-1d6a6e1e04fc)) |
| Pool settings | Tap the group's name in the header to open its details | iMessage's group details (iOS convention) |
| 4 · Hand it on before you leave | A group's admin picks the next admin before leaving | WhatsApp's and iMessage's group admin rules (convention) |
